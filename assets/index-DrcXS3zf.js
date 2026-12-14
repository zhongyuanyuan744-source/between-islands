(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const du="182",cm=0,vh=1,um=2,Pr=1,hm=2,Da=3,rs=0,Mn=1,Ht=2,bi=0,zr=1,Vs=2,Gh=3,_h=4,dm=5,Xs=100,fm=101,pm=102,mm=103,gm=104,Rm=200,Zm=201,xm=202,km=203,ec=204,tc=205,Mm=206,vm=207,Gm=208,_m=209,Em=210,ym=211,wm=212,bm=213,Sm=214,nc=0,ic=1,sc=2,Wr=3,rc=4,ac=5,oc=6,Ac=7,Ef=0,Tm=1,Vm=2,Si=0,fu=1,pu=2,mu=3,BA=4,gu=5,Ru=6,Zu=7,Eh="attached",Dm="detached",yf=300,nr=301,Hr=302,lc=303,cc=304,go=306,as=1e3,$n=1001,Ka=1002,tn=1003,wf=1004,Na=1005,Vt=1006,uA=1007,fi=1008,On=1009,bf=1010,Sf=1011,$a=1012,xu=1013,Di=1014,bn=1015,cn=1016,ku=1017,Mu=1018,eo=1020,Tf=35902,Vf=35899,Df=1021,Nf=1022,ei=1023,os=1026,Ks=1027,Ro=1028,vu=1029,ir=1030,Gu=1031,_u=1033,hA=33776,dA=33777,fA=33778,pA=33779,uc=35840,hc=35841,dc=35842,fc=35843,pc=36196,mc=37492,gc=37496,Rc=37488,Zc=37489,xc=37490,kc=37491,Mc=37808,vc=37809,Gc=37810,_c=37811,Ec=37812,yc=37813,wc=37814,bc=37815,Sc=37816,Tc=37817,Vc=37818,Dc=37819,Nc=37820,Cc=37821,Ic=36492,Bc=36494,Fc=36495,qc=36283,Uc=36284,Pc=36285,zc=36286,Nm=2200,Cm=2201,Im=2202,to=2300,no=2301,al=2302,Br=2400,Fr=2401,kA=2402,Eu=2500,Bm=2501,Fm=0,Cf=1,Lc=2,qm=3200,If=0,Um=1,vs="",en="srgb",vn="srgb-linear",MA="linear",kt="srgb",dr=7680,yh=519,Pm=512,zm=513,Lm=514,yu=515,Qm=516,Om=517,wu=518,Wm=519,Qc=35044,vA=35048,wh="300 es",yi=2e3,GA=2001;function Bf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Hm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ym(){const i=io("canvas");return i.style.display="block",i}const bh={};function _A(...i){const e="THREE."+i.shift();console.log(e,...i)}function Le(...i){const e="THREE."+i.shift();console.warn(e,...i)}function je(...i){const e="THREE."+i.shift();console.error(e,...i)}function so(...i){const e=i.join(" ");e in bh||(bh[e]=!0,Le(...i))}function Xm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}class Ar{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sh=1234567;const Ua=Math.PI/180,Yr=180/Math.PI;function ti(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function bu(i,e){return(i%e+e)%e}function Jm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function jm(i,e,t){return i!==e?(t-i)/(e-i):0}function Pa(i,e,t){return(1-t)*i+t*e}function Km(i,e,t,n){return Pa(i,e,1-Math.exp(-t*n))}function $m(i,e=1){return e-Math.abs(bu(i,e*2)-e)}function e0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function t0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function n0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function i0(i,e){return i+Math.random()*(e-i)}function s0(i){return i*(.5-Math.random())}function r0(i){i!==void 0&&(Sh=i);let e=Sh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function a0(i){return i*Ua}function o0(i){return i*Yr}function A0(i){return(i&i-1)===0&&i!==0}function l0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function c0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function u0(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),A=a(t/2),l=r((e+n)/2),c=a((e+n)/2),u=r((e-n)/2),h=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*c,A*u,A*h,o*l);break;case"YZY":i.set(A*h,o*c,A*u,o*l);break;case"ZXZ":i.set(A*u,A*h,o*c,o*l);break;case"XZX":i.set(o*c,A*p,A*d,o*l);break;case"YXY":i.set(A*d,o*c,A*p,o*l);break;case"ZYZ":i.set(A*p,A*d,o*c,o*l);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const nt={DEG2RAD:Ua,RAD2DEG:Yr,generateUUID:ti,clamp:rt,euclideanModulo:bu,mapLinear:Jm,inverseLerp:jm,lerp:Pa,damp:Km,pingpong:$m,smoothstep:e0,smootherstep:t0,randInt:n0,randFloat:i0,randFloatSpread:s0,seededRandom:r0,degToRad:a0,radToDeg:o0,isPowerOfTwo:A0,ceilPowerOfTwo:l0,floorPowerOfTwo:c0,setQuaternionFromProperEuler:u0,normalize:Et,denormalize:hi};class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class In{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let A=n[s+0],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a+0],d=r[a+1],p=r[a+2],g=r[a+3];if(o<=0){e[t+0]=A,e[t+1]=l,e[t+2]=c,e[t+3]=u;return}if(o>=1){e[t+0]=h,e[t+1]=d,e[t+2]=p,e[t+3]=g;return}if(u!==g||A!==h||l!==d||c!==p){let m=A*h+l*d+c*p+u*g;m<0&&(h=-h,d=-d,p=-p,g=-g,m=-m);let f=1-o;if(m<.9995){const R=Math.acos(m),Z=Math.sin(R);f=Math.sin(f*R)/Z,o=Math.sin(o*R)/Z,A=A*f+h*o,l=l*f+d*o,c=c*f+p*o,u=u*f+g*o}else{A=A*f+h*o,l=l*f+d*o,c=c*f+p*o,u=u*f+g*o;const R=1/Math.sqrt(A*A+l*l+c*c+u*u);A*=R,l*=R,c*=R,u*=R}}e[t]=A,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],A=n[s+1],l=n[s+2],c=n[s+3],u=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+c*u+A*d-l*h,e[t+1]=A*p+c*h+l*u-o*d,e[t+2]=l*p+c*d+o*h-A*u,e[t+3]=c*p-o*u-A*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,A=Math.sin,l=o(n/2),c=o(s/2),u=o(r/2),h=A(n/2),d=A(s/2),p=A(r/2);switch(a){case"XYZ":this._x=h*c*u+l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u-h*d*p;break;case"YXZ":this._x=h*c*u+l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u+h*d*p;break;case"ZXY":this._x=h*c*u-l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u-h*d*p;break;case"ZYX":this._x=h*c*u-l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u+h*d*p;break;case"YZX":this._x=h*c*u+l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u-h*d*p;break;case"XZY":this._x=h*c*u-l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u+h*d*p;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],A=t[9],l=t[2],c=t[6],u=t[10],h=n+o+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-A)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(c-A)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(A+c)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(A+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,A=t._y,l=t._z,c=t._w;return this._x=n*c+a*o+s*l-r*A,this._y=s*c+a*A+r*o-n*l,this._z=r*c+a*l+n*A-s*o,this._w=a*c-n*o-s*A-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let A=1-t;if(o<.9995){const l=Math.acos(o),c=Math.sin(l);A=Math.sin(A*l)/c,t=Math.sin(t*l)/c,this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+a*t,this._onChangeCallback()}else this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,n=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Th.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,A=e.w,l=2*(a*s-o*n),c=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+A*l+a*u-o*c,this.y=n+A*c+o*l-r*u,this.z=s+A*u+r*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,A=t.z;return this.x=s*A-r*o,this.y=r*a-n*A,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ol.copy(this).projectOnVector(e),this.sub(ol)}reflect(e){return this.sub(ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ol=new N,Th=new In;class st{constructor(e,t,n,s,r,a,o,A,l){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,A,l)}set(e,t,n,s,r,a,o,A,l){const c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=A,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],A=n[6],l=n[1],c=n[4],u=n[7],h=n[2],d=n[5],p=n[8],g=s[0],m=s[3],f=s[6],R=s[1],Z=s[4],x=s[7],G=s[2],v=s[5],E=s[8];return r[0]=a*g+o*R+A*G,r[3]=a*m+o*Z+A*v,r[6]=a*f+o*x+A*E,r[1]=l*g+c*R+u*G,r[4]=l*m+c*Z+u*v,r[7]=l*f+c*x+u*E,r[2]=h*g+d*R+p*G,r[5]=h*m+d*Z+p*v,r[8]=h*f+d*x+p*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],A=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-n*r*c+n*o*A+s*r*l-s*a*A}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],A=e[6],l=e[7],c=e[8],u=c*a-o*l,h=o*A-c*r,d=l*r-a*A,p=t*u+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/p;return e[0]=u*g,e[1]=(s*l-c*n)*g,e[2]=(o*n-s*a)*g,e[3]=h*g,e[4]=(c*t-s*A)*g,e[5]=(s*r-o*t)*g,e[6]=d*g,e[7]=(n*A-l*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const A=Math.cos(r),l=Math.sin(r);return this.set(n*A,n*l,-n*(A*a+l*o)+a+e,-s*l,s*A,-s*(-l*a+A*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Al.makeScale(e,t)),this}rotate(e){return this.premultiply(Al.makeRotation(-e)),this}translate(e,t){return this.premultiply(Al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Al=new st,Vh=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dh=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function h0(){const i={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?MA:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return so("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return so("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vn]:{primaries:e,whitePoint:n,transfer:MA,toXYZ:Vh,fromXYZ:Dh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:Vh,fromXYZ:Dh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}const pt=h0();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let fr;class d0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fr===void 0&&(fr=io("canvas")),fr.width=e.width,fr.height=e.height;const s=fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=io("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ts(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ts(t[n]/255)*255):t[n]=ts(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let f0=0;class Su{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ll(s[a].image)):r.push(ll(s[a]))}else r=ll(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?d0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}let p0=0;const cl=new N;class nn extends Ar{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,n=$n,s=$n,r=Vt,a=fi,o=ei,A=On,l=nn.DEFAULT_ANISOTROPY,c=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=ti(),this.name="",this.source=new Su(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=A,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case as:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case as:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=yf;nn.DEFAULT_ANISOTROPY=1;class Ct{constructor(e=0,t=0,n=0,s=1){Ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const A=e.elements,l=A[0],c=A[4],u=A[8],h=A[1],d=A[5],p=A[9],g=A[2],m=A[6],f=A[10];if(Math.abs(c-h)<.01&&Math.abs(u-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+g)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const Z=(l+1)/2,x=(d+1)/2,G=(f+1)/2,v=(c+h)/4,E=(u+g)/4,y=(p+m)/4;return Z>x&&Z>G?Z<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(Z),s=v/n,r=E/n):x>G?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=v/s,r=y/s):G<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(G),n=E/r,s=y/r),this.set(n,s,r,t),this}let R=Math.sqrt((m-p)*(m-p)+(u-g)*(u-g)+(h-c)*(h-c));return Math.abs(R)<.001&&(R=1),this.x=(m-p)/R,this.y=(u-g)/R,this.z=(h-c)/R,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class m0 extends Ar{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new nn(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Su(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sn extends m0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ff extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qf extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fn{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),yo.subVectors(this.max,ga),pr.subVectors(e.a,ga),mr.subVectors(e.b,ga),gr.subVectors(e.c,ga),us.subVectors(mr,pr),hs.subVectors(gr,mr),Ps.subVectors(pr,gr);let t=[0,-us.z,us.y,0,-hs.z,hs.y,0,-Ps.z,Ps.y,us.z,0,-us.x,hs.z,0,-hs.x,Ps.z,0,-Ps.x,-us.y,us.x,0,-hs.y,hs.x,0,-Ps.y,Ps.x,0];return!ul(t,pr,mr,gr,yo)||(t=[1,0,0,0,1,0,0,0,1],!ul(t,pr,mr,gr,yo))?!1:(wo.crossVectors(us,hs),t=[wo.x,wo.y,wo.z],ul(t,pr,mr,gr,yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Li=[new N,new N,new N,new N,new N,new N,new N,new N],oi=new N,Eo=new Fn,pr=new N,mr=new N,gr=new N,us=new N,hs=new N,Ps=new N,ga=new N,yo=new N,wo=new N,zs=new N;function ul(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zs.fromArray(i,r);const o=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),A=e.dot(zs),l=t.dot(zs),c=n.dot(zs);if(Math.max(-Math.max(A,l,c),Math.min(A,l,c))>o)return!1}return!0}const g0=new Fn,Ra=new N,hl=new N;class Zi{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):g0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ra.subVectors(e,this.center);const t=Ra.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ra,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ra.copy(e.center).add(hl)),this.expandByPoint(Ra.copy(e.center).sub(hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Qi=new N,dl=new N,bo=new N,ds=new N,fl=new N,So=new N,pl=new N;class Zo{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dl.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),ds.copy(this.origin).sub(dl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(bo),o=ds.dot(this.direction),A=-ds.dot(bo),l=ds.lengthSq(),c=Math.abs(1-a*a);let u,h,d,p;if(c>0)if(u=a*A-o,h=a*o-A,p=r*c,u>=0)if(h>=-p)if(h<=p){const g=1/c;u*=g,h*=g,d=u*(u+a*h+2*o)+h*(a*u+h+2*A)+l}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*A)+l;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*A)+l;else h<=-p?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-A),r),d=-u*u+h*(h+2*A)+l):h<=p?(u=0,h=Math.min(Math.max(-r,-A),r),d=h*(h+2*A)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-A),r),d=-u*u+h*(h+2*A)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*A)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(dl).addScaledVector(bo,h),d}intersectSphere(e,t){Qi.subVectors(e.center,this.origin);const n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,A=n+a;return A<0?null:o<0?this.at(A,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,A;const l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),c>=0?(r=(e.min.y-h.y)*c,a=(e.max.y-h.y)*c):(r=(e.max.y-h.y)*c,a=(e.min.y-h.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,A=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,A=(e.min.z-h.z)*u),n>A||o>s)||((o>n||n!==n)&&(n=o),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,s,r){fl.subVectors(t,e),So.subVectors(n,e),pl.crossVectors(fl,So);let a=this.direction.dot(pl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ds.subVectors(this.origin,e);const A=o*this.direction.dot(So.crossVectors(ds,So));if(A<0)return null;const l=o*this.direction.dot(fl.cross(ds));if(l<0||A+l>a)return null;const c=-o*ds.dot(pl);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tt{constructor(e,t,n,s,r,a,o,A,l,c,u,h,d,p,g,m){tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,A,l,c,u,h,d,p,g,m)}set(e,t,n,s,r,a,o,A,l,c,u,h,d,p,g,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=A,f[2]=l,f[6]=c,f[10]=u,f[14]=h,f[3]=d,f[7]=p,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Rr.setFromMatrixColumn(e,0).length(),r=1/Rr.setFromMatrixColumn(e,1).length(),a=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),A=Math.cos(s),l=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=a*c,d=a*u,p=o*c,g=o*u;t[0]=A*c,t[4]=-A*u,t[8]=l,t[1]=d+p*l,t[5]=h-g*l,t[9]=-o*A,t[2]=g-h*l,t[6]=p+d*l,t[10]=a*A}else if(e.order==="YXZ"){const h=A*c,d=A*u,p=l*c,g=l*u;t[0]=h+g*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=d*o-p,t[6]=g+h*o,t[10]=a*A}else if(e.order==="ZXY"){const h=A*c,d=A*u,p=l*c,g=l*u;t[0]=h-g*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*c,t[9]=g-h*o,t[2]=-a*l,t[6]=o,t[10]=a*A}else if(e.order==="ZYX"){const h=a*c,d=a*u,p=o*c,g=o*u;t[0]=A*c,t[4]=p*l-d,t[8]=h*l+g,t[1]=A*u,t[5]=g*l+h,t[9]=d*l-p,t[2]=-l,t[6]=o*A,t[10]=a*A}else if(e.order==="YZX"){const h=a*A,d=a*l,p=o*A,g=o*l;t[0]=A*c,t[4]=g-h*u,t[8]=p*u+d,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=d*u+p,t[10]=h-g*u}else if(e.order==="XZY"){const h=a*A,d=a*l,p=o*A,g=o*l;t[0]=A*c,t[4]=-u,t[8]=l*c,t[1]=h*u+g,t[5]=a*c,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*c,t[10]=g*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(R0,e,Z0)}lookAt(e,t,n){const s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),fs.crossVectors(n,Pn),fs.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),fs.crossVectors(n,Pn)),fs.normalize(),To.crossVectors(Pn,fs),s[0]=fs.x,s[4]=To.x,s[8]=Pn.x,s[1]=fs.y,s[5]=To.y,s[9]=Pn.y,s[2]=fs.z,s[6]=To.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],A=n[8],l=n[12],c=n[1],u=n[5],h=n[9],d=n[13],p=n[2],g=n[6],m=n[10],f=n[14],R=n[3],Z=n[7],x=n[11],G=n[15],v=s[0],E=s[4],y=s[8],k=s[12],M=s[1],b=s[5],w=s[9],S=s[13],C=s[2],B=s[6],I=s[10],q=s[14],P=s[3],W=s[7],H=s[11],Q=s[15];return r[0]=a*v+o*M+A*C+l*P,r[4]=a*E+o*b+A*B+l*W,r[8]=a*y+o*w+A*I+l*H,r[12]=a*k+o*S+A*q+l*Q,r[1]=c*v+u*M+h*C+d*P,r[5]=c*E+u*b+h*B+d*W,r[9]=c*y+u*w+h*I+d*H,r[13]=c*k+u*S+h*q+d*Q,r[2]=p*v+g*M+m*C+f*P,r[6]=p*E+g*b+m*B+f*W,r[10]=p*y+g*w+m*I+f*H,r[14]=p*k+g*S+m*q+f*Q,r[3]=R*v+Z*M+x*C+G*P,r[7]=R*E+Z*b+x*B+G*W,r[11]=R*y+Z*w+x*I+G*H,r[15]=R*k+Z*S+x*q+G*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],A=e[9],l=e[13],c=e[2],u=e[6],h=e[10],d=e[14],p=e[3],g=e[7],m=e[11],f=e[15],R=A*d-l*h,Z=o*d-l*u,x=o*h-A*u,G=a*d-l*c,v=a*h-A*c,E=a*u-o*c;return t*(g*R-m*Z+f*x)-n*(p*R-m*G+f*v)+s*(p*Z-g*G+f*E)-r*(p*x-g*v+m*E)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],A=e[6],l=e[7],c=e[8],u=e[9],h=e[10],d=e[11],p=e[12],g=e[13],m=e[14],f=e[15],R=u*m*l-g*h*l+g*A*d-o*m*d-u*A*f+o*h*f,Z=p*h*l-c*m*l-p*A*d+a*m*d+c*A*f-a*h*f,x=c*g*l-p*u*l+p*o*d-a*g*d-c*o*f+a*u*f,G=p*u*A-c*g*A-p*o*h+a*g*h+c*o*m-a*u*m,v=t*R+n*Z+s*x+r*G;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/v;return e[0]=R*E,e[1]=(g*h*r-u*m*r-g*s*d+n*m*d+u*s*f-n*h*f)*E,e[2]=(o*m*r-g*A*r+g*s*l-n*m*l-o*s*f+n*A*f)*E,e[3]=(u*A*r-o*h*r-u*s*l+n*h*l+o*s*d-n*A*d)*E,e[4]=Z*E,e[5]=(c*m*r-p*h*r+p*s*d-t*m*d-c*s*f+t*h*f)*E,e[6]=(p*A*r-a*m*r-p*s*l+t*m*l+a*s*f-t*A*f)*E,e[7]=(a*h*r-c*A*r+c*s*l-t*h*l-a*s*d+t*A*d)*E,e[8]=x*E,e[9]=(p*u*r-c*g*r-p*n*d+t*g*d+c*n*f-t*u*f)*E,e[10]=(a*g*r-p*o*r+p*n*l-t*g*l-a*n*f+t*o*f)*E,e[11]=(c*o*r-a*u*r-c*n*l+t*u*l+a*n*d-t*o*d)*E,e[12]=G*E,e[13]=(c*g*s-p*u*s+p*n*h-t*g*h-c*n*m+t*u*m)*E,e[14]=(p*o*s-a*g*s-p*n*A+t*g*A+a*n*m-t*o*m)*E,e[15]=(a*u*s-c*o*s+c*n*A-t*u*A-a*n*h+t*o*h)*E,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,A=e.z,l=r*a,c=r*o;return this.set(l*a+n,l*o-s*A,l*A+s*o,0,l*o+s*A,c*o+n,c*A-s*a,0,l*A-s*o,c*A+s*a,r*A*A+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,A=t._w,l=r+r,c=a+a,u=o+o,h=r*l,d=r*c,p=r*u,g=a*c,m=a*u,f=o*u,R=A*l,Z=A*c,x=A*u,G=n.x,v=n.y,E=n.z;return s[0]=(1-(g+f))*G,s[1]=(d+x)*G,s[2]=(p-Z)*G,s[3]=0,s[4]=(d-x)*v,s[5]=(1-(h+f))*v,s[6]=(m+R)*v,s[7]=0,s[8]=(p+Z)*E,s[9]=(m-R)*E,s[10]=(1-(h+g))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;if(e.x=s[12],e.y=s[13],e.z=s[14],this.determinant()===0)return n.set(1,1,1),t.identity(),this;let r=Rr.set(s[0],s[1],s[2]).length();const a=Rr.set(s[4],s[5],s[6]).length(),o=Rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),Ai.copy(this);const l=1/r,c=1/a,u=1/o;return Ai.elements[0]*=l,Ai.elements[1]*=l,Ai.elements[2]*=l,Ai.elements[4]*=c,Ai.elements[5]*=c,Ai.elements[6]*=c,Ai.elements[8]*=u,Ai.elements[9]*=u,Ai.elements[10]*=u,t.setFromRotationMatrix(Ai),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=yi,A=!1){const l=this.elements,c=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s);let p,g;if(A)p=r/(a-r),g=a*r/(a-r);else if(o===yi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===GA)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=yi,A=!1){const l=this.elements,c=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,g;if(A)p=1/(a-r),g=a/(a-r);else if(o===yi)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===GA)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Rr=new N,Ai=new tt,R0=new N(0,0,0),Z0=new N(1,1,1),fs=new N,To=new N,Pn=new N,Nh=new tt,Ch=new In;class Ni{constructor(e=0,t=0,n=0,s=Ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],A=s[1],l=s[5],c=s[9],u=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(A,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(rt(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ni.DEFAULT_ORDER="XYZ";class Tu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let x0=0;const Ih=new N,Zr=new In,Oi=new tt,Vo=new N,Za=new N,k0=new N,M0=new In,Bh=new N(1,0,0),Fh=new N(0,1,0),qh=new N(0,0,1),Uh={type:"added"},v0={type:"removed"},xr={type:"childadded",child:null},ml={type:"childremoved",child:null};class Rt extends Ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new N,t=new Ni,n=new In,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new st}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(Bh,e)}rotateY(e){return this.rotateOnAxis(Fh,e)}rotateZ(e){return this.rotateOnAxis(qh,e)}translateOnAxis(e,t){return Ih.copy(e).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bh,e)}translateY(e){return this.translateOnAxis(Fh,e)}translateZ(e){return this.translateOnAxis(qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vo.copy(e):Vo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Za,Vo,this.up):Oi.lookAt(Vo,Za,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix(Oi),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uh),xr.child=e,this.dispatchEvent(xr),xr.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(v0),ml.child=e,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uh),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,e,k0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,M0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,A){return o[A.uuid]===void 0&&(o[A.uuid]=A.toJSON(e)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const A=o.shapes;if(Array.isArray(A))for(let l=0,c=A.length;l<c;l++){const u=A[l];r(e.shapes,u)}else r(e.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let A=0,l=this.material.length;A<l;A++)o.push(r(e.materials,this.material[A]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const A=this.animations[o];s.animations.push(r(e.animations,A))}}if(t){const o=a(e.geometries),A=a(e.materials),l=a(e.textures),c=a(e.images),u=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),A.length>0&&(n.materials=A),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const A=[];for(const l in o){const c=o[l];delete c.metadata,A.push(c)}return A}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Rt.DEFAULT_UP=new N(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const li=new N,Wi=new N,gl=new N,Hi=new N,kr=new N,Mr=new N,Ph=new N,Rl=new N,Zl=new N,xl=new N,kl=new Ct,Ml=new Ct,vl=new Ct;class di{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),li.subVectors(e,t),s.cross(li);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){li.subVectors(s,t),Wi.subVectors(n,t),gl.subVectors(e,t);const a=li.dot(li),o=li.dot(Wi),A=li.dot(gl),l=Wi.dot(Wi),c=Wi.dot(gl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,d=(l*A-o*c)*h,p=(a*c-o*A)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,n,s,r,a,o,A){return this.getBarycoord(e,t,n,s,Hi)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,Hi.x),A.addScaledVector(a,Hi.y),A.addScaledVector(o,Hi.z),A)}static getInterpolatedAttribute(e,t,n,s,r,a){return kl.setScalar(0),Ml.setScalar(0),vl.setScalar(0),kl.fromBufferAttribute(e,t),Ml.fromBufferAttribute(e,n),vl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(kl,r.x),a.addScaledVector(Ml,r.y),a.addScaledVector(vl,r.z),a}static isFrontFacing(e,t,n,s){return li.subVectors(n,t),Wi.subVectors(e,t),li.cross(Wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),li.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return di.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return di.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;kr.subVectors(s,n),Mr.subVectors(r,n),Rl.subVectors(e,n);const A=kr.dot(Rl),l=Mr.dot(Rl);if(A<=0&&l<=0)return t.copy(n);Zl.subVectors(e,s);const c=kr.dot(Zl),u=Mr.dot(Zl);if(c>=0&&u<=c)return t.copy(s);const h=A*u-c*l;if(h<=0&&A>=0&&c<=0)return a=A/(A-c),t.copy(n).addScaledVector(kr,a);xl.subVectors(e,r);const d=kr.dot(xl),p=Mr.dot(xl);if(p>=0&&d<=p)return t.copy(r);const g=d*l-A*p;if(g<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(Mr,o);const m=c*p-d*u;if(m<=0&&u-c>=0&&d-p>=0)return Ph.subVectors(r,s),o=(u-c)/(u-c+(d-p)),t.copy(s).addScaledVector(Ph,o);const f=1/(m+g+h);return a=g*f,o=h*f,t.copy(n).addScaledVector(kr,a).addScaledVector(Mr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},Do={h:0,s:0,l:0};function Gl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Me{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=bu(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Gl(a,r,e+1/3),this.g=Gl(a,r,e),this.b=Gl(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){const n=Uf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return pt.workingToColorSpace(pn.copy(this),e),Math.round(rt(pn.r*255,0,255))*65536+Math.round(rt(pn.g*255,0,255))*256+Math.round(rt(pn.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(pn.copy(this),t);const n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let A,l;const c=(o+a)/2;if(o===a)A=0,l=0;else{const u=a-o;switch(l=c<=.5?u/(a+o):u/(2-a-o),a){case n:A=(s-r)/u+(s<r?6:0);break;case s:A=(r-n)/u+2;break;case r:A=(n-s)/u+4;break}A/=6}return e.h=A,e.s=l,e.l=c,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=en){pt.workingToColorSpace(pn.copy(this),e);const t=pn.r,n=pn.g,s=pn.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ps),this.setHSL(ps.h+e,ps.s+t,ps.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ps),e.getHSL(Do);const n=Pa(ps.h,Do.h,t),s=Pa(ps.s,Do.s,t),r=Pa(ps.l,Do.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new Me;Me.NAMES=Uf;let G0=0;class Ti extends Ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=zr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=tc,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zr&&(n.blending=this.blending),this.side!==rs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ec&&(n.blendSrc=this.blendSrc),this.blendDst!==tc&&(n.blendDst=this.blendDst),this.blendEquation!==Xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const A=r[o];delete A.metadata,a.push(A)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Bt extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ji=_0();function _0(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let A=0;A<256;++A){const l=A-127;l<-27?(n[A]=0,n[A|256]=32768,s[A]=24,s[A|256]=24):l<-14?(n[A]=1024>>-l-14,n[A|256]=1024>>-l-14|32768,s[A]=-l-1,s[A|256]=-l-1):l<=15?(n[A]=l+15<<10,n[A|256]=l+15<<10|32768,s[A]=13,s[A|256]=13):l<128?(n[A]=31744,n[A|256]=64512,s[A]=24,s[A|256]=24):(n[A]=31744,n[A|256]=64512,s[A]=13,s[A|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let A=1;A<1024;++A){let l=A<<13,c=0;for(;(l&8388608)===0;)l<<=1,c-=8388608;l&=-8388609,c+=947912704,r[A]=l|c}for(let A=1024;A<2048;++A)r[A]=939524096+(A-1024<<13);for(let A=1;A<31;++A)a[A]=A<<23;a[31]=1199570944,a[32]=2147483648;for(let A=33;A<63;++A)a[A]=2147483648+(A-32<<23);a[63]=3347054592;for(let A=1;A<64;++A)A!==32&&(o[A]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function E0(i){Math.abs(i)>65504&&Le("DataUtils.toHalfFloat(): Value out of range."),i=rt(i,-65504,65504),ji.floatView[0]=i;const e=ji.uint32View[0],t=e>>23&511;return ji.baseTable[t]+((e&8388607)>>ji.shiftTable[t])}function y0(i){const e=i>>10;return ji.uint32View[0]=ji.mantissaTable[ji.offsetTable[e]+(i&1023)]+ji.exponentTable[e],ji.floatView[0]}class No{static toHalfFloat(e){return E0(e)}static fromHalfFloat(e){return y0(e)}}const Kt=new N,Co=new ge;let w0=0;class Yt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:w0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qc&&(e.usage=this.usage),e}}class Pf extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class zf extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Pe extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let b0=0;const Xn=new tt,_l=new Rt,vr=new N,zn=new Fn,xa=new Fn,on=new N;class ct extends Ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bf(e)?zf:Pf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return _l.lookAt(e),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(zn.min,xa.min),zn.expandByPoint(on),on.addVectors(zn.max,xa.max),zn.expandByPoint(on)):(zn.expandByPoint(xa.min),zn.expandByPoint(xa.max))}zn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)on.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(on));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],A=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)on.fromBufferAttribute(o,l),A&&(vr.fromBufferAttribute(e,l),on.add(vr)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],A=[];for(let y=0;y<n.count;y++)o[y]=new N,A[y]=new N;const l=new N,c=new N,u=new N,h=new ge,d=new ge,p=new ge,g=new N,m=new N;function f(y,k,M){l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,k),u.fromBufferAttribute(n,M),h.fromBufferAttribute(r,y),d.fromBufferAttribute(r,k),p.fromBufferAttribute(r,M),c.sub(l),u.sub(l),d.sub(h),p.sub(h);const b=1/(d.x*p.y-p.x*d.y);isFinite(b)&&(g.copy(c).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(b),m.copy(u).multiplyScalar(d.x).addScaledVector(c,-p.x).multiplyScalar(b),o[y].add(g),o[k].add(g),o[M].add(g),A[y].add(m),A[k].add(m),A[M].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let y=0,k=R.length;y<k;++y){const M=R[y],b=M.start,w=M.count;for(let S=b,C=b+w;S<C;S+=3)f(e.getX(S+0),e.getX(S+1),e.getX(S+2))}const Z=new N,x=new N,G=new N,v=new N;function E(y){G.fromBufferAttribute(s,y),v.copy(G);const k=o[y];Z.copy(k),Z.sub(G.multiplyScalar(G.dot(k))).normalize(),x.crossVectors(v,k);const b=x.dot(A[y])<0?-1:1;a.setXYZW(y,Z.x,Z.y,Z.z,b)}for(let y=0,k=R.length;y<k;++y){const M=R[y],b=M.start,w=M.count;for(let S=b,C=b+w;S<C;S+=3)E(e.getX(S+0)),E(e.getX(S+1)),E(e.getX(S+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const s=new N,r=new N,a=new N,o=new N,A=new N,l=new N,c=new N,u=new N;if(e)for(let h=0,d=e.count;h<d;h+=3){const p=e.getX(h+0),g=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),o.fromBufferAttribute(n,p),A.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),o.add(c),A.add(c),l.add(c),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,A.x,A.y,A.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(o,A){const l=o.array,c=o.itemSize,u=o.normalized,h=new l.constructor(A.length*c);let d=0,p=0;for(let g=0,m=A.length;g<m;g++){o.isInterleavedBufferAttribute?d=A[g]*o.data.stride+o.offset:d=A[g]*c;for(let f=0;f<c;f++)h[p++]=l[d++]}return new Yt(h,c,u)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ct,n=this.index.array,s=this.attributes;for(const o in s){const A=s[o],l=e(A,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const A=[],l=r[o];for(let c=0,u=l.length;c<u;c++){const h=l[c],d=e(h,n);A.push(d)}t.morphAttributes[o]=A}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,A=a.length;o<A;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const A=this.parameters;for(const l in A)A[l]!==void 0&&(e[l]=A[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const A in n){const l=n[A];e.data.attributes[A]=l.toJSON(e.data)}const s={};let r=!1;for(const A in this.morphAttributes){const l=this.morphAttributes[A],c=[];for(let u=0,h=l.length;u<h;u++){const d=l[u];c.push(d.toJSON(e.data))}c.length>0&&(s[A]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const c=s[l];this.setAttribute(l,c.clone(t))}const r=e.morphAttributes;for(const l in r){const c=[],u=r[l];for(let h=0,d=u.length;h<d;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,c=a.length;l<c;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const A=e.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zh=new tt,Ls=new Zo,Io=new Zi,Lh=new N,Bo=new N,Fo=new N,qo=new N,El=new N,Uo=new N,Qh=new N,Po=new N;class Ue extends Rt{constructor(e=new ct,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Uo.set(0,0,0);for(let A=0,l=r.length;A<l;A++){const c=o[A],u=r[A];c!==0&&(El.fromBufferAttribute(u,e),a?Uo.addScaledVector(El,c):Uo.addScaledVector(El.sub(t),c))}t.add(Uo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(Io.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Io,Lh)===null||Ls.origin.distanceToSquared(Lh)>(e.far-e.near)**2))&&(zh.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(zh),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,A=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=h.length;p<g;p++){const m=h[p],f=a[m.materialIndex],R=Math.max(m.start,d.start),Z=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=R,G=Z;x<G;x+=3){const v=o.getX(x),E=o.getX(x+1),y=o.getX(x+2);s=zo(this,f,e,n,l,c,u,v,E,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=p,f=g;m<f;m+=3){const R=o.getX(m),Z=o.getX(m+1),x=o.getX(m+2);s=zo(this,a,e,n,l,c,u,R,Z,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(A!==void 0)if(Array.isArray(a))for(let p=0,g=h.length;p<g;p++){const m=h[p],f=a[m.materialIndex],R=Math.max(m.start,d.start),Z=Math.min(A.count,Math.min(m.start+m.count,d.start+d.count));for(let x=R,G=Z;x<G;x+=3){const v=x,E=x+1,y=x+2;s=zo(this,f,e,n,l,c,u,v,E,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),g=Math.min(A.count,d.start+d.count);for(let m=p,f=g;m<f;m+=3){const R=m,Z=m+1,x=m+2;s=zo(this,a,e,n,l,c,u,R,Z,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function S0(i,e,t,n,s,r,a,o){let A;if(e.side===Mn?A=n.intersectTriangle(a,r,s,!0,o):A=n.intersectTriangle(s,r,a,e.side===rs,o),A===null)return null;Po.copy(o),Po.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Po);return l<t.near||l>t.far?null:{distance:l,point:Po.clone(),object:i}}function zo(i,e,t,n,s,r,a,o,A,l){i.getVertexPosition(o,Bo),i.getVertexPosition(A,Fo),i.getVertexPosition(l,qo);const c=S0(i,e,t,n,Bo,Fo,qo,Qh);if(c){const u=new N;di.getBarycoord(Qh,Bo,Fo,qo,u),s&&(c.uv=di.getInterpolatedAttribute(s,o,A,l,u,new ge)),r&&(c.uv1=di.getInterpolatedAttribute(r,o,A,l,u,new ge)),a&&(c.normal=di.getInterpolatedAttribute(a,o,A,l,u,new N),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const h={a:o,b:A,c:l,normal:new N,materialIndex:0};di.getNormal(Bo,Fo,qo,h.normal),c.face=h,c.barycoord=u}return c}class ls extends ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const A=[],l=[],c=[],u=[];let h=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(u,2));function p(g,m,f,R,Z,x,G,v,E,y,k){const M=x/E,b=G/y,w=x/2,S=G/2,C=v/2,B=E+1,I=y+1;let q=0,P=0;const W=new N;for(let H=0;H<I;H++){const Q=H*b-S;for(let te=0;te<B;te++){const ae=te*M-w;W[g]=ae*R,W[m]=Q*Z,W[f]=C,l.push(W.x,W.y,W.z),W[g]=0,W[m]=0,W[f]=v>0?1:-1,c.push(W.x,W.y,W.z),u.push(te/E),u.push(1-H/y),q+=1}}for(let H=0;H<y;H++)for(let Q=0;Q<E;Q++){const te=h+Q+B*H,ae=h+Q+B*(H+1),Ee=h+(Q+1)+B*(H+1),ke=h+(Q+1)+B*H;A.push(te,ae,ke),A.push(ae,Ee,ke),P+=6}o.addGroup(d,P,k),d+=P,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Xr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function En(i){const e={};for(let t=0;t<i.length;t++){const n=Xr(i[t]);for(const s in n)e[s]=n[s]}return e}function T0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Lf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const ro={clone:Xr,merge:En};var V0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dt extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V0,this.fragmentShader=D0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xr(e.uniforms),this.uniformsGroups=T0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Qf extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ms=new N,Oh=new ge,Wh=new ge;class yn extends Qf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,Oh,Wh),t.subVectors(Wh,Oh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ua*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const A=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/A,t-=a.offsetY*n/l,s*=a.width/A,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Gr=-90,_r=1;class N0 extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(Gr,_r,e,t);s.layers=this.layers,this.add(s);const r=new yn(Gr,_r,e,t);r.layers=this.layers,this.add(r);const a=new yn(Gr,_r,e,t);a.layers=this.layers,this.add(a);const o=new yn(Gr,_r,e,t);o.layers=this.layers,this.add(o);const A=new yn(Gr,_r,e,t);A.layers=this.layers,this.add(A);const l=new yn(Gr,_r,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,A]=t;for(const l of t)this.remove(l);if(e===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(e===GA)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,A,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,A),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,c),e.setRenderTarget(u,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Of extends nn{constructor(e=[],t=nr,n,s,r,a,o,A,l,c){super(e,t,n,s,r,a,o,A,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Wf extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Of(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ls(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:Xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:bi});r.uniforms.tEquirect.value=t;const a=new Ue(s,r),o=t.minFilter;return t.minFilter===fi&&(t.minFilter=Vt),new N0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class at extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const C0={type:"move"};class yl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,A=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else A!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.rotation,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(C0)))}return o!==null&&(o.visible=s!==null),A!==null&&(A.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new at;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Vu{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=n}clone(){return new Vu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Hf extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class I0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qc,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const _n=new N;class Du{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){_A("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Du(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_A("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Hh=new N,Yh=new Ct,Xh=new Ct,B0=new N,Jh=new tt,Lo=new N,wl=new Zi,jh=new tt,bl=new Zo;class F0 extends Ue{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Eh,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lo),this.boundingBox.expandByPoint(Lo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lo),this.boundingSphere.expandByPoint(Lo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wl.copy(this.boundingSphere),wl.applyMatrix4(s),e.ray.intersectsSphere(wl)!==!1&&(jh.copy(s).invert(),bl.copy(e.ray).applyMatrix4(jh),!(this.boundingBox!==null&&bl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Eh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Dm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Yh.fromBufferAttribute(s.attributes.skinIndex,e),Xh.fromBufferAttribute(s.attributes.skinWeight,e),Hh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Xh.getComponent(r);if(a!==0){const o=Yh.getComponent(r);Jh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(B0.copy(Hh).applyMatrix4(Jh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Yf extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class oa extends nn{constructor(e=null,t=1,n=1,s,r,a,o,A,l=tn,c=tn,u,h){super(null,a,o,A,l,c,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Kh=new tt,q0=new tt;class Nu{constructor(e=[],t=[]){this.uuid=ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:q0;Kh.multiplyMatrices(o,t[r]),Kh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Nu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new oa(t,e,e,ei,bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Le("Skeleton: No bone found with UUID:",r),a=new Yf),this.bones.push(a),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Ci extends Yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Er=new tt,$h=new tt,Qo=[],ed=new Fn,U0=new tt,ka=new Ue,Ma=new Zi;class ni extends Ue{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,U0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),ed.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(ed)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),Ma.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ka.geometry=this.geometry,ka.material=this.material,ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(n),e.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),$h.multiplyMatrices(n,Er),ka.matrixWorld=$h,ka.raycast(e,Qo);for(let a=0,o=Qo.length;a<o;a++){const A=Qo[a];A.instanceId=r,A.object=this,t.push(A)}Qo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oa(new Float32Array(s*this.count),s,this.count,Ro,bn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,A=s*e;r[A]=o,r.set(n,A+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Sl=new N,P0=new N,z0=new st;class ks{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Sl.subVectors(n,t).cross(P0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Sl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||z0.getNormalMatrix(e),s=this.coplanarPoint(Sl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qs=new Zi,L0=new ge(.5,.5),Oo=new N;class Cu{constructor(e=new ks,t=new ks,n=new ks,s=new ks,r=new ks,a=new ks){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],A=r[2],l=r[3],c=r[4],u=r[5],h=r[6],d=r[7],p=r[8],g=r[9],m=r[10],f=r[11],R=r[12],Z=r[13],x=r[14],G=r[15];if(s[0].setComponents(l-a,d-c,f-p,G-R).normalize(),s[1].setComponents(l+a,d+c,f+p,G+R).normalize(),s[2].setComponents(l+o,d+u,f+g,G+Z).normalize(),s[3].setComponents(l-o,d-u,f-g,G-Z).normalize(),n)s[4].setComponents(A,h,m,x).normalize(),s[5].setComponents(l-A,d-h,f-m,G-x).normalize();else if(s[4].setComponents(l-A,d-h,f-m,G-x).normalize(),t===yi)s[5].setComponents(l+A,d+h,f+m,G+x).normalize();else if(t===GA)s[5].setComponents(A,h,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(e){Qs.center.set(0,0,0);const t=L0.distanceTo(e.center);return Qs.radius=.7071067811865476+t,Qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Oo.x=s.normal.x>0?e.max.x:e.min.x,Oo.y=s.normal.y>0?e.max.y:e.min.y,Oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Iu extends Ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const EA=new N,yA=new N,td=new tt,va=new Zo,Wo=new Zi,Tl=new N,nd=new N;class FA extends Rt{constructor(e=new ct,t=new Iu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)EA.fromBufferAttribute(t,s-1),yA.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=EA.distanceTo(yA);e.setAttribute("lineDistance",new Pe(n,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,e.ray.intersectsSphere(Wo)===!1)return;td.copy(s).invert(),va.copy(e.ray).applyMatrix4(td);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),A=o*o,l=this.isLineSegments?2:1,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,m=p-1;g<m;g+=l){const f=c.getX(g),R=c.getX(g+1),Z=Ho(this,e,va,A,f,R,g);Z&&t.push(Z)}if(this.isLineLoop){const g=c.getX(p-1),m=c.getX(d),f=Ho(this,e,va,A,g,m,p-1);f&&t.push(f)}}else{const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,m=p-1;g<m;g+=l){const f=Ho(this,e,va,A,g,g+1,g);f&&t.push(f)}if(this.isLineLoop){const g=Ho(this,e,va,A,p-1,d,p-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ho(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(EA.fromBufferAttribute(o,s),yA.fromBufferAttribute(o,r),t.distanceSqToSegment(EA,yA,Tl,nd)>n)return;Tl.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Tl);if(!(l<e.near||l>e.far))return{distance:l,point:nd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const id=new N,sd=new N;class Q0 extends FA{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)id.fromBufferAttribute(t,s),sd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+id.distanceTo(sd);e.setAttribute("lineDistance",new Pe(n,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class O0 extends FA{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class sr extends Ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const rd=new tt,Oc=new Zo,Yo=new Zi,Xo=new N;class rr extends Rt{constructor(e=new ct,t=new sr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,e.ray.intersectsSphere(Yo)===!1)return;rd.copy(s).invert(),Oc.copy(e.ray).applyMatrix4(rd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),A=o*o,l=n.index,u=n.attributes.position;if(l!==null){const h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=h,g=d;p<g;p++){const m=l.getX(p);Xo.fromBufferAttribute(u,m),ad(Xo,m,A,s,e,t,this)}}else{const h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=h,g=d;p<g;p++)Xo.fromBufferAttribute(u,p),ad(Xo,p,A,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ad(i,e,t,n,s,r,a){const o=Oc.distanceSqToPoint(i);if(o<t){const A=new N;Oc.closestPointToPoint(i,A),A.applyMatrix4(n);const l=s.ray.origin.distanceTo(A);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:A,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class qA extends nn{constructor(e,t,n,s,r,a,o,A,l){super(e,t,n,s,r,a,o,A,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ao extends nn{constructor(e,t,n=Di,s,r,a,o=tn,A=tn,l,c=os,u=1){if(c!==os&&c!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,s,r,a,o,A,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Su(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class W0 extends ao{constructor(e,t=Di,n=nr,s,r,a=tn,o=tn,A,l=os){const c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,s,r,a,o,A,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Xf extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class UA extends ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],A=[],l=new N,c=new ge;a.push(0,0,0),o.push(0,0,1),A.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){const d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(a[h]/e+1)/2,c.y=(a[h+1]/e+1)/2,A.push(c.x,c.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(o,3)),this.setAttribute("uv",new Pe(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new UA(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Tn extends ct{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:A};const l=this;s=Math.floor(s),r=Math.floor(r);const c=[],u=[],h=[],d=[];let p=0;const g=[],m=n/2;let f=0;R(),a===!1&&(e>0&&Z(!0),t>0&&Z(!1)),this.setIndex(c),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(d,2));function R(){const x=new N,G=new N;let v=0;const E=(t-e)/n;for(let y=0;y<=r;y++){const k=[],M=y/r,b=M*(t-e)+e;for(let w=0;w<=s;w++){const S=w/s,C=S*A+o,B=Math.sin(C),I=Math.cos(C);G.x=b*B,G.y=-M*n+m,G.z=b*I,u.push(G.x,G.y,G.z),x.set(B,E,I).normalize(),h.push(x.x,x.y,x.z),d.push(S,1-M),k.push(p++)}g.push(k)}for(let y=0;y<s;y++)for(let k=0;k<r;k++){const M=g[k][y],b=g[k+1][y],w=g[k+1][y+1],S=g[k][y+1];(e>0||k!==0)&&(c.push(M,b,S),v+=3),(t>0||k!==r-1)&&(c.push(b,w,S),v+=3)}l.addGroup(f,v,0),f+=v}function Z(x){const G=p,v=new ge,E=new N;let y=0;const k=x===!0?e:t,M=x===!0?1:-1;for(let w=1;w<=s;w++)u.push(0,m*M,0),h.push(0,M,0),d.push(.5,.5),p++;const b=p;for(let w=0;w<=s;w++){const C=w/s*A+o,B=Math.cos(C),I=Math.sin(C);E.x=k*I,E.y=m*M,E.z=k*B,u.push(E.x,E.y,E.z),h.push(0,M,0),v.x=B*.5+.5,v.y=I*.5*M+.5,d.push(v.x,v.y),p++}for(let w=0;w<s;w++){const S=G+w,C=b+w;x===!0?c.push(C,C+1,S):c.push(C+1,C,S),y+=3}l.addGroup(f,y,x===!0?1:2),f+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xo extends ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),c(),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(r.slice(),3)),this.setAttribute("uv",new Pe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(R){const Z=new N,x=new N,G=new N;for(let v=0;v<t.length;v+=3)d(t[v+0],Z),d(t[v+1],x),d(t[v+2],G),A(Z,x,G,R)}function A(R,Z,x,G){const v=G+1,E=[];for(let y=0;y<=v;y++){E[y]=[];const k=R.clone().lerp(x,y/v),M=Z.clone().lerp(x,y/v),b=v-y;for(let w=0;w<=b;w++)w===0&&y===v?E[y][w]=k:E[y][w]=k.clone().lerp(M,w/b)}for(let y=0;y<v;y++)for(let k=0;k<2*(v-y)-1;k++){const M=Math.floor(k/2);k%2===0?(h(E[y][M+1]),h(E[y+1][M]),h(E[y][M])):(h(E[y][M+1]),h(E[y+1][M+1]),h(E[y+1][M]))}}function l(R){const Z=new N;for(let x=0;x<r.length;x+=3)Z.x=r[x+0],Z.y=r[x+1],Z.z=r[x+2],Z.normalize().multiplyScalar(R),r[x+0]=Z.x,r[x+1]=Z.y,r[x+2]=Z.z}function c(){const R=new N;for(let Z=0;Z<r.length;Z+=3){R.x=r[Z+0],R.y=r[Z+1],R.z=r[Z+2];const x=m(R)/2/Math.PI+.5,G=f(R)/Math.PI+.5;a.push(x,1-G)}p(),u()}function u(){for(let R=0;R<a.length;R+=6){const Z=a[R+0],x=a[R+2],G=a[R+4],v=Math.max(Z,x,G),E=Math.min(Z,x,G);v>.9&&E<.1&&(Z<.2&&(a[R+0]+=1),x<.2&&(a[R+2]+=1),G<.2&&(a[R+4]+=1))}}function h(R){r.push(R.x,R.y,R.z)}function d(R,Z){const x=R*3;Z.x=e[x+0],Z.y=e[x+1],Z.z=e[x+2]}function p(){const R=new N,Z=new N,x=new N,G=new N,v=new ge,E=new ge,y=new ge;for(let k=0,M=0;k<r.length;k+=9,M+=6){R.set(r[k+0],r[k+1],r[k+2]),Z.set(r[k+3],r[k+4],r[k+5]),x.set(r[k+6],r[k+7],r[k+8]),v.set(a[M+0],a[M+1]),E.set(a[M+2],a[M+3]),y.set(a[M+4],a[M+5]),G.copy(R).add(Z).add(x).divideScalar(3);const b=m(G);g(v,M+0,R,b),g(E,M+2,Z,b),g(y,M+4,x,b)}}function g(R,Z,x,G){G<0&&R.x===1&&(a[Z]=R.x-1),x.x===0&&x.z===0&&(a[Z]=G/2/Math.PI+.5)}function m(R){return Math.atan2(R.z,-R.x)}function f(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xo(e.vertices,e.indices,e.radius,e.detail)}}class Bu extends xo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Bu(e.radius,e.detail)}}class Ui{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Le("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,A=r-1,l;for(;o<=A;)if(s=Math.floor(o+(A-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)A=s-1;else{A=s;break}if(s=A,n[s]===a)return s/(r-1);const c=n[s],h=n[s+1]-c,d=(a-c)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),A=t||(a.isVector2?new ge:new N);return A.copy(o).sub(a).normalize(),A}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new N,s=[],r=[],a=[],o=new N,A=new tt;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE;const c=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);c<=l&&(l=c,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(rt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(A.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(rt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(A.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Fu extends Ui{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,A=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=A}getPoint(e,t=new ge){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let A=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=A-this.aX,d=l-this.aY;A=h*c-d*u+this.aX,l=h*u+d*c+this.aY}return n.set(A,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class H0 extends Fu{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function qu(){let i=0,e=0,t=0,n=0;function s(r,a,o,A){i=r,e=o,t=-3*r+3*a-2*o-A,n=2*r-2*a+o+A}return{initCatmullRom:function(r,a,o,A,l){s(a,o,l*(o-r),l*(A-a))},initNonuniformCatmullRom:function(r,a,o,A,l,c,u){let h=(a-r)/l-(o-r)/(l+c)+(o-a)/c,d=(o-a)/c-(A-a)/(c+u)+(A-o)/u;h*=c,d*=c,s(a,o,h,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Jo=new N,Vl=new qu,Dl=new qu,Nl=new qu;class ri extends Ui{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),A=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:A===0&&o===r-1&&(o=r-2,A=1);let l,c;this.closed||o>0?l=s[(o-1)%r]:(Jo.subVectors(s[0],s[1]).add(s[0]),l=Jo);const u=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(Jo.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Jo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(c),d);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Vl.initNonuniformCatmullRom(l.x,u.x,h.x,c.x,p,g,m),Dl.initNonuniformCatmullRom(l.y,u.y,h.y,c.y,p,g,m),Nl.initNonuniformCatmullRom(l.z,u.z,h.z,c.z,p,g,m)}else this.curveType==="catmullrom"&&(Vl.initCatmullRom(l.x,u.x,h.x,c.x,this.tension),Dl.initCatmullRom(l.y,u.y,h.y,c.y,this.tension),Nl.initCatmullRom(l.z,u.z,h.z,c.z,this.tension));return n.set(Vl.calc(A),Dl.calc(A),Nl.calc(A)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function od(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,A=i*o;return(2*t-2*n+r+a)*A+(-3*t+3*n-2*r-a)*o+r*i+t}function Y0(i,e){const t=1-i;return t*t*e}function X0(i,e){return 2*(1-i)*i*e}function J0(i,e){return i*i*e}function za(i,e,t,n){return Y0(i,e)+X0(i,t)+J0(i,n)}function j0(i,e){const t=1-i;return t*t*t*e}function K0(i,e){const t=1-i;return 3*t*t*i*e}function $0(i,e){return 3*(1-i)*i*i*e}function eg(i,e){return i*i*i*e}function La(i,e,t,n,s){return j0(i,e)+K0(i,t)+$0(i,n)+eg(i,s)}class Jf extends Ui{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(La(e,s.x,r.x,a.x,o.x),La(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class tg extends Ui{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(La(e,s.x,r.x,a.x,o.x),La(e,s.y,r.y,a.y,o.y),La(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jf extends Ui{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ng extends Ui{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kf extends Ui{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(za(e,s.x,r.x,a.x),za(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uu extends Ui{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(za(e,s.x,r.x,a.x),za(e,s.y,r.y,a.y),za(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $f extends Ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,A=s[a===0?a:a-1],l=s[a],c=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(od(o,A.x,l.x,c.x,u.x),od(o,A.y,l.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ge().fromArray(s))}return this}}var Wc=Object.freeze({__proto__:null,ArcCurve:H0,CatmullRomCurve3:ri,CubicBezierCurve:Jf,CubicBezierCurve3:tg,EllipseCurve:Fu,LineCurve:jf,LineCurve3:ng,QuadraticBezierCurve:Kf,QuadraticBezierCurve3:Uu,SplineCurve:$f});class ig extends Ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],A=o.getLength(),l=A===0?0:1-a/A;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,A=a.getPoints(o);for(let l=0;l<A.length;l++){const c=A[l];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Wc[s.type]().fromJSON(s))}return this}}class Ad extends ig{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new jf(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Kf(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Jf(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new $f(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,A=this.currentPoint.y;return this.absarc(e+o,t+A,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,A){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,s,r,a,o,A),this}absellipse(e,t,n,s,r,a,o,A){const l=new Fu(e,t,n,s,r,a,o,A);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ep extends Ad{constructor(e){super(e),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Ad().fromJSON(s))}return this}}function sg(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=tp(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,A,l;if(n&&(r=lg(i,e,r,t)),i.length>80*t){o=i[0],A=i[1];let c=o,u=A;for(let h=t;h<s;h+=t){const d=i[h],p=i[h+1];d<o&&(o=d),p<A&&(A=p),d>c&&(c=d),p>u&&(u=p)}l=Math.max(c-o,u-A),l=l!==0?32767/l:0}return oo(r,a,t,o,A,l,0),a}function tp(i,e,t,n,s){let r;if(s===xg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=ld(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=ld(a/n|0,i[a],i[a+1],r);return r&&Jr(r,r.next)&&(lo(r),r=r.next),r}function ar(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Jr(t,t.next)||zt(t.prev,t,t.next)===0)){if(lo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function oo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&fg(i,n,s,r);let o=i;for(;i.prev!==i.next;){const A=i.prev,l=i.next;if(r?ag(i,n,s,r):rg(i)){e.push(A.i,i.i,l.i),lo(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=og(ar(i),e),oo(i,e,t,n,s,r,2)):a===2&&Ag(i,e,t,n,s,r):oo(ar(i),e,t,n,s,r,1);break}}}function rg(i){const e=i.prev,t=i,n=i.next;if(zt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,A=t.y,l=n.y,c=Math.min(s,r,a),u=Math.min(o,A,l),h=Math.max(s,r,a),d=Math.max(o,A,l);let p=n.next;for(;p!==e;){if(p.x>=c&&p.x<=h&&p.y>=u&&p.y<=d&&Ca(s,o,r,A,a,l,p.x,p.y)&&zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ag(i,e,t,n){const s=i.prev,r=i,a=i.next;if(zt(s,r,a)>=0)return!1;const o=s.x,A=r.x,l=a.x,c=s.y,u=r.y,h=a.y,d=Math.min(o,A,l),p=Math.min(c,u,h),g=Math.max(o,A,l),m=Math.max(c,u,h),f=Hc(d,p,e,t,n),R=Hc(g,m,e,t,n);let Z=i.prevZ,x=i.nextZ;for(;Z&&Z.z>=f&&x&&x.z<=R;){if(Z.x>=d&&Z.x<=g&&Z.y>=p&&Z.y<=m&&Z!==s&&Z!==a&&Ca(o,c,A,u,l,h,Z.x,Z.y)&&zt(Z.prev,Z,Z.next)>=0||(Z=Z.prevZ,x.x>=d&&x.x<=g&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&Ca(o,c,A,u,l,h,x.x,x.y)&&zt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;Z&&Z.z>=f;){if(Z.x>=d&&Z.x<=g&&Z.y>=p&&Z.y<=m&&Z!==s&&Z!==a&&Ca(o,c,A,u,l,h,Z.x,Z.y)&&zt(Z.prev,Z,Z.next)>=0)return!1;Z=Z.prevZ}for(;x&&x.z<=R;){if(x.x>=d&&x.x<=g&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&Ca(o,c,A,u,l,h,x.x,x.y)&&zt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function og(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Jr(n,s)&&ip(n,t,t.next,s)&&Ao(n,s)&&Ao(s,n)&&(e.push(n.i,t.i,s.i),lo(t),lo(t.next),t=i=s),t=t.next}while(t!==i);return ar(t)}function Ag(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gg(a,o)){let A=sp(a,o);a=ar(a,a.next),A=ar(A,A.next),oo(a,e,t,n,s,r,0),oo(A,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function lg(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,A=r<a-1?e[r+1]*n:i.length,l=tp(i,o,A,n,!1);l===l.next&&(l.steiner=!0),s.push(mg(l))}s.sort(cg);for(let r=0;r<s.length;r++)t=ug(s[r],t);return t}function cg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ug(i,e){const t=hg(i,e);if(!t)return e;const n=sp(t,i);return ar(n,n.next),ar(t,t.next)}function hg(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Jr(i,t))return t;do{if(Jr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,A=a.x,l=a.y;let c=1/0;t=a;do{if(n>=t.x&&t.x>=A&&n!==t.x&&np(s<l?n:r,s,A,l,s<l?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);Ao(t,i)&&(u<c||u===c&&(t.x>a.x||t.x===a.x&&dg(a,t)))&&(a=t,c=u)}t=t.next}while(t!==o);return a}function dg(i,e){return zt(i.prev,i,e.prev)<0&&zt(e.next,i,i.next)<0}function fg(i,e,t,n){let s=i;do s.z===0&&(s.z=Hc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pg(s)}function pg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let A=t;for(;o>0||A>0&&a;)o!==0&&(A===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,A--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Hc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function mg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function np(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ca(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&np(i,e,t,n,s,r,a,o)}function gg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Rg(i,e)&&(Ao(i,e)&&Ao(e,i)&&Zg(i,e)&&(zt(i.prev,i,e.prev)||zt(i,e.prev,e))||Jr(i,e)&&zt(i.prev,i,i.next)>0&&zt(e.prev,e,e.next)>0)}function zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Jr(i,e){return i.x===e.x&&i.y===e.y}function ip(i,e,t,n){const s=Ko(zt(i,e,t)),r=Ko(zt(i,e,n)),a=Ko(zt(t,n,i)),o=Ko(zt(t,n,e));return!!(s!==r&&a!==o||s===0&&jo(i,t,e)||r===0&&jo(i,n,e)||a===0&&jo(t,i,n)||o===0&&jo(t,e,n))}function jo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ko(i){return i>0?1:i<0?-1:0}function Rg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ip(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ao(i,e){return zt(i.prev,i,i.next)<0?zt(i,e,i.next)>=0&&zt(i,i.prev,e)>=0:zt(i,e,i.prev)<0||zt(i,i.next,e)<0}function Zg(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function sp(i,e){const t=Yc(i.i,i.x,i.y),n=Yc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ld(i,e,t,n){const s=Yc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class kg{static triangulate(e,t,n=2){return sg(e,t,n)}}class Qa{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Qa.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];cd(e),ud(n,e);let a=e.length;t.forEach(cd);for(let A=0;A<t.length;A++)s.push(a),a+=t[A].length,ud(n,t[A]);const o=kg.triangulate(n,s);for(let A=0;A<o.length;A+=3)r.push(o.slice(A,A+3));return r}}function cd(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ud(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Aa extends xo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Aa(e.radius,e.detail)}}class jr extends ct{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=rt(s,0,Math.PI*2);const r=[],a=[],o=[],A=[],l=[],c=1/t,u=new N,h=new ge,d=new N,p=new N,g=new N;let m=0,f=0;for(let R=0;R<=e.length-1;R++)switch(R){case 0:m=e[R+1].x-e[R].x,f=e[R+1].y-e[R].y,d.x=f*1,d.y=-m,d.z=f*0,g.copy(d),d.normalize(),A.push(d.x,d.y,d.z);break;case e.length-1:A.push(g.x,g.y,g.z);break;default:m=e[R+1].x-e[R].x,f=e[R+1].y-e[R].y,d.x=f*1,d.y=-m,d.z=f*0,p.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),A.push(d.x,d.y,d.z),g.copy(p)}for(let R=0;R<=t;R++){const Z=n+R*c*s,x=Math.sin(Z),G=Math.cos(Z);for(let v=0;v<=e.length-1;v++){u.x=e[v].x*x,u.y=e[v].y,u.z=e[v].x*G,a.push(u.x,u.y,u.z),h.x=R/t,h.y=v/(e.length-1),o.push(h.x,h.y);const E=A[3*v+0]*x,y=A[3*v+1],k=A[3*v+0]*G;l.push(E,y,k)}}for(let R=0;R<t;R++)for(let Z=0;Z<e.length-1;Z++){const x=Z+R*e.length,G=x,v=x+e.length,E=x+e.length+1,y=x+1;r.push(G,v,y),r.push(E,y,v)}this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("uv",new Pe(o,2)),this.setAttribute("normal",new Pe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jr(e.points,e.segments,e.phiStart,e.phiLength)}}class ws extends xo{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ws(e.radius,e.detail)}}class Hn extends ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),A=Math.floor(s),l=o+1,c=A+1,u=e/o,h=t/A,d=[],p=[],g=[],m=[];for(let f=0;f<c;f++){const R=f*h-a;for(let Z=0;Z<l;Z++){const x=Z*u-r;p.push(x,-R,0),g.push(0,0,1),m.push(Z/o),m.push(1-f/A)}}for(let f=0;f<A;f++)for(let R=0;R<o;R++){const Z=R+l*f,x=R+l*(f+1),G=R+1+l*(f+1),v=R+1+l*f;d.push(Z,x,v),d.push(x,G,v)}this.setIndex(d),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(g,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Pu extends ct{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],A=[],l=[],c=[];let u=e;const h=(t-e)/s,d=new N,p=new ge;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){const f=r+m/n*a;d.x=u*Math.cos(f),d.y=u*Math.sin(f),A.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,c.push(p.x,p.y)}u+=h}for(let g=0;g<s;g++){const m=g*(n+1);for(let f=0;f<n;f++){const R=f+m,Z=R,x=R+n+1,G=R+n+2,v=R+1;o.push(Z,x,v),o.push(x,G,v)}}this.setIndex(o),this.setAttribute("position",new Pe(A,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class zu extends ct{constructor(e=new ep([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,A=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(o,A,c),o+=A,A=0;this.setIndex(n),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(r,3)),this.setAttribute("uv",new Pe(a,2));function l(c){const u=s.length/3,h=c.extractPoints(t);let d=h.shape;const p=h.holes;Qa.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,f=p.length;m<f;m++){const R=p[m];Qa.isClockWise(R)===!0&&(p[m]=R.reverse())}const g=Qa.triangulateShape(d,p);for(let m=0,f=p.length;m<f;m++){const R=p[m];d=d.concat(R)}for(let m=0,f=d.length;m<f;m++){const R=d[m];s.push(R.x,R.y,0),r.push(0,0,1),a.push(R.x,R.y)}for(let m=0,f=g.length;m<f;m++){const R=g[m],Z=R[0]+u,x=R[1]+u,G=R[2]+u;n.push(Z,x,G),A+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Mg(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new zu(n,e.curveSegments)}}function Mg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class qt extends ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const A=Math.min(a+o,Math.PI);let l=0;const c=[],u=new N,h=new N,d=[],p=[],g=[],m=[];for(let f=0;f<=n;f++){const R=[],Z=f/n;let x=0;f===0&&a===0?x=.5/t:f===n&&A===Math.PI&&(x=-.5/t);for(let G=0;G<=t;G++){const v=G/t;u.x=-e*Math.cos(s+v*r)*Math.sin(a+Z*o),u.y=e*Math.cos(a+Z*o),u.z=e*Math.sin(s+v*r)*Math.sin(a+Z*o),p.push(u.x,u.y,u.z),h.copy(u).normalize(),g.push(h.x,h.y,h.z),m.push(v+x,1-Z),R.push(l++)}c.push(R)}for(let f=0;f<n;f++)for(let R=0;R<t;R++){const Z=c[f][R+1],x=c[f][R],G=c[f+1][R],v=c[f+1][R+1];(f!==0||a>0)&&d.push(Z,x,v),(f!==n-1||A<Math.PI)&&d.push(x,G,v)}this.setIndex(d),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(g,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wn extends ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],A=[],l=[],c=new N,u=new N,h=new N;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const g=p/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),c.x=e*Math.cos(g),c.y=e*Math.sin(g),h.subVectors(u,c).normalize(),A.push(h.x,h.y,h.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const g=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,f=(s+1)*(d-1)+p,R=(s+1)*d+p;a.push(g,m,R),a.push(m,f,R)}this.setIndex(a),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(A,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ai extends ct{constructor(e=new Uu(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new N,A=new N,l=new ge;let c=new N;const u=[],h=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(d,2));function g(){for(let Z=0;Z<t;Z++)m(Z);m(r===!1?t:0),R(),f()}function m(Z){c=e.getPointAt(Z/t,c);const x=a.normals[Z],G=a.binormals[Z];for(let v=0;v<=s;v++){const E=v/s*Math.PI*2,y=Math.sin(E),k=-Math.cos(E);A.x=k*x.x+y*G.x,A.y=k*x.y+y*G.y,A.z=k*x.z+y*G.z,A.normalize(),h.push(A.x,A.y,A.z),o.x=c.x+n*A.x,o.y=c.y+n*A.y,o.z=c.z+n*A.z,u.push(o.x,o.y,o.z)}}function f(){for(let Z=1;Z<=t;Z++)for(let x=1;x<=s;x++){const G=(s+1)*(Z-1)+(x-1),v=(s+1)*Z+(x-1),E=(s+1)*Z+x,y=(s+1)*(Z-1)+x;p.push(G,v,y),p.push(v,E,y)}}function R(){for(let Z=0;Z<=t;Z++)for(let x=0;x<=s;x++)l.x=Z/t,l.y=x/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ai(new Wc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class rp extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ye extends Ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=If,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pi extends Ye{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class vg extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Gg extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function $o(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _g(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function hd(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let A=0;A!==e;++A)s[a++]=i[o+A]}return s}function ap(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class ko{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Eg extends ko{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Br,endingEnd:Br}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],A=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fr:r=e,o=2*t-n;break;case kA:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(A===void 0)switch(this.getSettings_().endingEnd){case Fr:a=e,A=2*n-t;break;case kA:a=1,A=n+s[1]-s[0];break;default:a=e-1,A=t}const l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(A-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,l=A-o,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),g=p*p,m=g*p,f=-h*m+2*h*g-h*p,R=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*p+1,Z=(-1-d)*m+(1.5+d)*g+.5*p,x=d*m-d*g;for(let G=0;G!==o;++G)r[G]=f*a[c+G]+R*a[l+G]+Z*a[A+G]+x*a[u+G];return r}}class op extends ko{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,l=A-o,c=(n-t)/(s-t),u=1-c;for(let h=0;h!==o;++h)r[h]=a[l+h]*u+a[A+h]*c;return r}}class yg extends ko{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class xi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$o(t,this.TimeBufferType),this.values=$o(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$o(e.times,Array),values:$o(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new op(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eg(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case to:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case al:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return al}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const A=n[o];if(typeof A=="number"&&isNaN(A)){je("KeyframeTrack: Time is not a valid number.",this,o,A),e=!1;break}if(a!==null&&a>A){je("KeyframeTrack: Out of order keys.",this,o,A,a),e=!1;break}a=A}if(s!==void 0&&Hm(s))for(let o=0,A=s.length;o!==A;++o){const l=s[o];if(isNaN(l)){je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===al,r=e.length-1;let a=1;for(let o=1;o<r;++o){let A=!1;const l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(s)A=!0;else{const u=o*n,h=u-n,d=u+n;for(let p=0;p!==n;++p){const g=t[u+p];if(g!==t[h+p]||g!==t[d+p]){A=!0;break}}}if(A){if(o!==a){e[a]=e[o];const u=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,A=a*n,l=0;l!==n;++l)t[A+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=no;class la extends xi{constructor(e,t,n){super(e,t,n)}}la.prototype.ValueTypeName="bool";la.prototype.ValueBufferType=Array;la.prototype.DefaultInterpolation=to;la.prototype.InterpolantFactoryMethodLinear=void 0;la.prototype.InterpolantFactoryMethodSmooth=void 0;class Ap extends xi{constructor(e,t,n,s){super(e,t,n,s)}}Ap.prototype.ValueTypeName="color";class Kr extends xi{constructor(e,t,n,s){super(e,t,n,s)}}Kr.prototype.ValueTypeName="number";class wg extends ko{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=(n-t)/(s-t);let l=e*o;for(let c=l+o;l!==c;l+=4)In.slerpFlat(r,0,a,l-o,a,l,A);return r}}class $r extends xi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new wg(this.times,this.values,this.getValueSize(),e)}}$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;class ca extends xi{constructor(e,t,n){super(e,t,n)}}ca.prototype.ValueTypeName="string";ca.prototype.ValueBufferType=Array;ca.prototype.DefaultInterpolation=to;ca.prototype.InterpolantFactoryMethodLinear=void 0;ca.prototype.InterpolantFactoryMethodSmooth=void 0;class ea extends xi{constructor(e,t,n,s){super(e,t,n,s)}}ea.prototype.ValueTypeName="vector";class Xc{constructor(e="",t=-1,n=[],s=Eu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Sg(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(xi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let A=[],l=[];A.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const c=_g(A);A=hd(A,1,c),l=hd(l,1,c),!s&&A[0]===0&&(A.push(r),l.push(l[0])),a.push(new Kr(".morphTargetInfluences["+t[o].name+"]",A,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,A=e.length;o<A;o++){const l=e[o],c=l.name.match(r);if(c&&c.length>1){const u=c[1];let h=s[u];h||(s[u]=h=[]),h.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(Le("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return je("AnimationClip: No animation in JSONLoader data."),null;const n=function(u,h,d,p,g){if(d.length!==0){const m=[],f=[];ap(d,m,f,p),m.length!==0&&g.push(new u(h,m,f))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let A=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const h=l[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const d={};let p;for(p=0;p<h.length;p++)if(h[p].morphTargets)for(let g=0;g<h[p].morphTargets.length;g++)d[h[p].morphTargets[g]]=-1;for(const g in d){const m=[],f=[];for(let R=0;R!==h[p].morphTargets.length;++R){const Z=h[p];m.push(Z.time),f.push(Z.morphTarget===g?1:0)}s.push(new Kr(".morphTargetInfluence["+g+"]",m,f))}A=d.length*a}else{const d=".bones["+t[u].name+"]";n(ea,d+".position",h,"pos",s),n($r,d+".quaternion",h,"rot",s),n(ea,d+".scale",h,"scl",s)}}return s.length===0?null:new this(r,A,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function bg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Kr;case"vector":case"vector2":case"vector3":case"vector4":return ea;case"color":return Ap;case"quaternion":return $r;case"bool":case"boolean":return la;case"string":return ca}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Sg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=bg(i.type);if(i.times===void 0){const t=[],n=[];ap(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const es={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Tg{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,A;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return A?A(c):c},this.setURLModifier=function(c){return A=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){const u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){const d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Vg=new Tg;class lr{constructor(e){this.manager=e!==void 0?e:Vg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}lr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Yi={};class Dg extends Error{constructor(e,t){super(e),this.response=t}}class PA extends lr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=es.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Yi[e]!==void 0){Yi[e].push({onLoad:t,onProgress:n,onError:s});return}Yi[e]=[],Yi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,A=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const c=Yi[e],u=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0;let g=0;const m=new ReadableStream({start(f){R();function R(){u.read().then(({done:Z,value:x})=>{if(Z)f.close();else{g+=x.byteLength;const G=new ProgressEvent("progress",{lengthComputable:p,loaded:g,total:d});for(let v=0,E=c.length;v<E;v++){const y=c[v];y.onProgress&&y.onProgress(G)}f.enqueue(x),R()}},Z=>{f.error(Z)})}}});return new Response(m)}else throw new Dg(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(A){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return l.json();default:if(o==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),h=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{es.add(`file:${e}`,l);const c=Yi[e];delete Yi[e];for(let u=0,h=c.length;u<h;u++){const d=c[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const c=Yi[e];if(c===void 0)throw this.manager.itemError(e),l;delete Yi[e];for(let u=0,h=c.length;u<h;u++){const d=c[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const yr=new WeakMap;class Ng extends lr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=es.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=yr.get(a);u===void 0&&(u=[],yr.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=io("img");function A(){c(),t&&t(this);const u=yr.get(this)||[];for(let h=0;h<u.length;h++){const d=u[h];d.onLoad&&d.onLoad(this)}yr.delete(this),r.manager.itemEnd(e)}function l(u){c(),s&&s(u),es.remove(`image:${e}`);const h=yr.get(this)||[];for(let d=0;d<h.length;d++){const p=h[d];p.onError&&p.onError(u)}yr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){o.removeEventListener("load",A,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",A,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),es.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Cg extends lr{constructor(e){super(e)}load(e,t,n,s){const r=this,a=new oa,o=new PA(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(A){let l;try{l=r.parse(A)}catch(c){if(s!==void 0)s(c);else{c(c);return}}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:$n,a.wrapT=l.wrapT!==void 0?l.wrapT:$n,a.magFilter=l.magFilter!==void 0?l.magFilter:Vt,a.minFilter=l.minFilter!==void 0?l.minFilter:Vt,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=fi),l.mipmapCount===1&&(a.minFilter=Vt),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,t&&t(a,l)},n,s),a}}class Lu extends lr{constructor(e){super(e)}load(e,t,n,s){const r=new nn,a=new Ng(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class zA extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ig extends zA{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Cl=new tt,dd=new N,fd=new N;class Qu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cu,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(dd),fd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fd),t.updateMatrixWorld(),Cl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Bg extends Qu{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Yr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Fg extends zA{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Bg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class qg extends Qu{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}}class Bs extends zA{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Mo extends Qf{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,A=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,A=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ug extends Qu{constructor(){super(new Mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ou extends zA{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Ug}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Oa{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class LA extends ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Il=new WeakMap;class Pg extends lr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Le("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Le("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=es.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(Il.has(a)===!0)s&&s(Il.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const A=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return es.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Il.set(A,l),es.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});es.add(`image-bitmap:${e}`,A),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class zg extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class lp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class Lg{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const A=t*this._origIndex;this._mixBufferRegion(n,s,A,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let A=t,l=t+t;A!==l;++A)if(n[A]!==n[A+t]){o.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){In.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const a=this._workIndex*r;In.multiplyQuaternionsFlat(e,a,e,t,e,n),In.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){const a=1-s;for(let o=0;o!==r;++o){const A=t+o;e[A]=e[A]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*s}}}const Wu="\\[\\]\\.:\\/",Qg=new RegExp("["+Wu+"]","g"),Hu="[^"+Wu+"]",Og="[^"+Wu.replace("\\.","")+"]",Wg=/((?:WC+[\/:])*)/.source.replace("WC",Hu),Hg=/(WCOD+)?/.source.replace("WCOD",Og),Yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),Xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),Jg=new RegExp("^"+Wg+Hg+Yg+Xg+"$"),jg=["material","materials","bones","map"];class Kg{constructor(e,t,n){const s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Mt{constructor(e,t,n){this.path=t,this.parsedPath=n||Mt.parseTrackName(t),this.node=Mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Mt.Composite(e,t,n):new Mt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qg,"")}static parseTrackName(e){const t=Jg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const A=n(o.children);if(A)return A}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}A=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(A=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Mt.Composite=Kg;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class $g{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,a=r.length,o=new Array(a),A={endingStart:Br,endingEnd:Br};for(let l=0;l!==a;++l){const c=r[l].createInterpolant(null);o[l]=c,c.settings=A}this._interpolantSettings=A,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Cm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const A=o.parameterPositions,l=o.sampleValues;return A[0]=r,A[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const A=(e-r)*n;A<0||n===0?t=0:(this._startTime=null,t=n*A)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const A=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Bm:for(let c=0,u=A.length;c!==u;++c)A[c].evaluate(a),l[c].accumulateAdditive(o);break;case Eu:default:for(let c=0,u=A.length;c!==u;++c)A[c].evaluate(a),l[c].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const a=n===Im;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Nm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);const A=this.repetitions-r;if(A<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(A===1){const l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=Fr,s.endingEnd=Fr):(e?s.endingStart=this.zeroSlopeAtStart?Fr:Br:s.endingStart=kA,t?s.endingEnd=this.zeroSlopeAtEnd?Fr:Br:s.endingEnd=kA)}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,A=a.sampleValues;return o[0]=r,A[0]=t,o[1]=r+e,A[1]=n,this}}const eR=new Float32Array(1);class cp extends Ar{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,A=n.uuid,l=this._bindingsByRootAndName;let c=l[A];c===void 0&&(c={},l[A]=c);for(let u=0;u!==r;++u){const h=s[u],d=h.name;let p=c[d];if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,A,d));continue}const g=t&&t._propertyBindings[u].binding.parsedPath;p=new Lg(Mt.create(n,d,g),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,A,d),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],A=o.knownActions,l=A[A.length-1],c=e._byClipCacheIndex;l._byClipCacheIndex=c,A[c]=l,A.pop(),e._byClipCacheIndex=null;const u=o.actionByRoot,h=(e._localRoot||this._root).uuid;delete u[h],A.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],A=t[t.length-1],l=e._cacheIndex;A._cacheIndex=l,t[l]=A,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new op(new Float32Array(2),new Float32Array(2),1,eR),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let a=typeof e=="string"?Xc.findByName(s,e):e;const o=a!==null?a.uuid:e,A=this._actionsByClip[o];let l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Eu),A!==void 0){const u=A.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=A.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;const c=new $g(this,a,t,n);return this._bindAction(c,l),this._addInactiveAction(c,o,r),c}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?Xc.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);const o=this._bindings,A=this._nActiveBindings;for(let l=0;l!==A;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const a=r.knownActions;for(let o=0,A=a.length;o!==A;++o){const l=a[o];this._deactivateAction(l);const c=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=c,t[c]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,A=o[t];A!==void 0&&(this._deactivateAction(A),this._removeInactiveAction(A))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const pd=new tt;class up{constructor(e,t,n=0,s=1/0){this.ray=new Zo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Tu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return pd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pd),this}intersectObject(e,t=!0,n=[]){return Jc(e,this,n,t),n.sort(md),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Jc(e[s],this,n,t);return n.sort(md),n}}function md(i,e){return i.distance-e.distance}function Jc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Jc(r[a],e,t,!0)}}function gd(i,e,t,n){const s=tR(n);switch(t){case Df:return i*e;case Ro:return i*e/s.components*s.byteLength;case vu:return i*e/s.components*s.byteLength;case ir:return i*e*2/s.components*s.byteLength;case Gu:return i*e*2/s.components*s.byteLength;case Nf:return i*e*3/s.components*s.byteLength;case ei:return i*e*4/s.components*s.byteLength;case _u:return i*e*4/s.components*s.byteLength;case hA:case dA:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fA:case pA:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:case fc:return Math.max(i,16)*Math.max(e,8)/4;case uc:case dc:return Math.max(i,8)*Math.max(e,8)/2;case pc:case mc:case Rc:case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gc:case xc:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ic:case Bc:case Fc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case qc:case Uc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pc:case zc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tR(i){switch(i){case On:case bf:return{byteLength:1,components:1};case $a:case Sf:case cn:return{byteLength:2,components:1};case ku:case Mu:return{byteLength:2,components:4};case Di:case xu:case bn:return{byteLength:4,components:1};case Tf:case Vf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:du}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=du);function hp(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function nR(i){const e=new WeakMap;function t(o,A){const l=o.array,c=o.usage,u=l.byteLength,h=i.createBuffer();i.bindBuffer(A,h),i.bufferData(A,l,c),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,A,l){const c=A.array,u=A.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,c);else{u.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<u.length;d++){const p=u[h],g=u[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++h,u[h]=g)}u.length=h+1;for(let d=0,p=u.length;d<p;d++){const g=u[d];i.bufferSubData(l,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}A.clearUpdateRanges()}A.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const A=e.get(o);A&&(i.deleteBuffer(A.buffer),e.delete(o))}function a(o,A){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,A));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,A),l.version=o.version}}return{get:s,remove:r,update:a}}var iR=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sR=`#ifdef USE_ALPHAHASH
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
#endif`,rR=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,aR=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oR=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,AR=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lR=`#ifdef USE_AOMAP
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
#endif`,cR=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uR=`#ifdef USE_BATCHING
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
#endif`,hR=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dR=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fR=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pR=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mR=`#ifdef USE_IRIDESCENCE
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
#endif`,gR=`#ifdef USE_BUMPMAP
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
#endif`,RR=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ZR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kR=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,MR=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vR=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,GR=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_R=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ER=`#define PI 3.141592653589793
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
} // validated`,yR=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wR=`vec3 transformedNormal = objectNormal;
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
#endif`,bR=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,SR=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,TR=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,VR=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,DR="gl_FragColor = linearToOutputTexel( gl_FragColor );",NR=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,CR=`#ifdef USE_ENVMAP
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
#endif`,IR=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,BR=`#ifdef USE_ENVMAP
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
#endif`,FR=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qR=`#ifdef USE_ENVMAP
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
#endif`,UR=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,PR=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zR=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,LR=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,QR=`#ifdef USE_GRADIENTMAP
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
}`,OR=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,WR=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,HR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,YR=`uniform bool receiveShadow;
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
#endif`,XR=`#ifdef USE_ENVMAP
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
#endif`,JR=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,KR=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$R=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eZ=`PhysicalMaterial material;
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
#endif`,tZ=`uniform sampler2D dfgLUT;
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
}`,nZ=`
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
#endif`,iZ=`#if defined( RE_IndirectDiffuse )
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
#endif`,sZ=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rZ=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,aZ=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oZ=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AZ=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lZ=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cZ=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uZ=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hZ=`#if defined( USE_POINTS_UV )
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
#endif`,dZ=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fZ=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pZ=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mZ=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gZ=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RZ=`#ifdef USE_MORPHTARGETS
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
#endif`,ZZ=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xZ=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kZ=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,MZ=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vZ=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GZ=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_Z=`#ifdef USE_NORMALMAP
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
#endif`,EZ=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yZ=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wZ=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bZ=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,SZ=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,TZ=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,VZ=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,DZ=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,NZ=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,CZ=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,IZ=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,BZ=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,FZ=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qZ=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UZ=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,PZ=`float getShadowMask() {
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
}`,zZ=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LZ=`#ifdef USE_SKINNING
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
#endif`,QZ=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,OZ=`#ifdef USE_SKINNING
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
#endif`,WZ=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,HZ=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,YZ=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,XZ=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,JZ=`#ifdef USE_TRANSMISSION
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
#endif`,jZ=`#ifdef USE_TRANSMISSION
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
#endif`,KZ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$Z=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const n1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i1=`uniform sampler2D t2D;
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`#include <common>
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
}`,l1=`#if DEPTH_PACKING == 3200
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
}`,c1=`#define DISTANCE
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
}`,u1=`#define DISTANCE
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`uniform float scale;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 diffuse;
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
}`,R1=`#define LAMBERT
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
}`,Z1=`#define LAMBERT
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
}`,x1=`#define MATCAP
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
}`,k1=`#define MATCAP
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
}`,M1=`#define NORMAL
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
}`,v1=`#define NORMAL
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
}`,G1=`#define PHONG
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
}`,_1=`#define PHONG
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
}`,E1=`#define STANDARD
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
}`,y1=`#define STANDARD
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
}`,w1=`#define TOON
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
}`,b1=`#define TOON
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
}`,S1=`uniform float size;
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
}`,T1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,D1=`uniform vec3 color;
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
}`,N1=`uniform float rotation;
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
}`,C1=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:iR,alphahash_pars_fragment:sR,alphamap_fragment:rR,alphamap_pars_fragment:aR,alphatest_fragment:oR,alphatest_pars_fragment:AR,aomap_fragment:lR,aomap_pars_fragment:cR,batching_pars_vertex:uR,batching_vertex:hR,begin_vertex:dR,beginnormal_vertex:fR,bsdfs:pR,iridescence_fragment:mR,bumpmap_pars_fragment:gR,clipping_planes_fragment:RR,clipping_planes_pars_fragment:ZR,clipping_planes_pars_vertex:xR,clipping_planes_vertex:kR,color_fragment:MR,color_pars_fragment:vR,color_pars_vertex:GR,color_vertex:_R,common:ER,cube_uv_reflection_fragment:yR,defaultnormal_vertex:wR,displacementmap_pars_vertex:bR,displacementmap_vertex:SR,emissivemap_fragment:TR,emissivemap_pars_fragment:VR,colorspace_fragment:DR,colorspace_pars_fragment:NR,envmap_fragment:CR,envmap_common_pars_fragment:IR,envmap_pars_fragment:BR,envmap_pars_vertex:FR,envmap_physical_pars_fragment:XR,envmap_vertex:qR,fog_vertex:UR,fog_pars_vertex:PR,fog_fragment:zR,fog_pars_fragment:LR,gradientmap_pars_fragment:QR,lightmap_pars_fragment:OR,lights_lambert_fragment:WR,lights_lambert_pars_fragment:HR,lights_pars_begin:YR,lights_toon_fragment:JR,lights_toon_pars_fragment:jR,lights_phong_fragment:KR,lights_phong_pars_fragment:$R,lights_physical_fragment:eZ,lights_physical_pars_fragment:tZ,lights_fragment_begin:nZ,lights_fragment_maps:iZ,lights_fragment_end:sZ,logdepthbuf_fragment:rZ,logdepthbuf_pars_fragment:aZ,logdepthbuf_pars_vertex:oZ,logdepthbuf_vertex:AZ,map_fragment:lZ,map_pars_fragment:cZ,map_particle_fragment:uZ,map_particle_pars_fragment:hZ,metalnessmap_fragment:dZ,metalnessmap_pars_fragment:fZ,morphinstance_vertex:pZ,morphcolor_vertex:mZ,morphnormal_vertex:gZ,morphtarget_pars_vertex:RZ,morphtarget_vertex:ZZ,normal_fragment_begin:xZ,normal_fragment_maps:kZ,normal_pars_fragment:MZ,normal_pars_vertex:vZ,normal_vertex:GZ,normalmap_pars_fragment:_Z,clearcoat_normal_fragment_begin:EZ,clearcoat_normal_fragment_maps:yZ,clearcoat_pars_fragment:wZ,iridescence_pars_fragment:bZ,opaque_fragment:SZ,packing:TZ,premultiplied_alpha_fragment:VZ,project_vertex:DZ,dithering_fragment:NZ,dithering_pars_fragment:CZ,roughnessmap_fragment:IZ,roughnessmap_pars_fragment:BZ,shadowmap_pars_fragment:FZ,shadowmap_pars_vertex:qZ,shadowmap_vertex:UZ,shadowmask_pars_fragment:PZ,skinbase_vertex:zZ,skinning_pars_vertex:LZ,skinning_vertex:QZ,skinnormal_vertex:OZ,specularmap_fragment:WZ,specularmap_pars_fragment:HZ,tonemapping_fragment:YZ,tonemapping_pars_fragment:XZ,transmission_fragment:JZ,transmission_pars_fragment:jZ,uv_pars_fragment:KZ,uv_pars_vertex:$Z,uv_vertex:e1,worldpos_vertex:t1,background_vert:n1,background_frag:i1,backgroundCube_vert:s1,backgroundCube_frag:r1,cube_vert:a1,cube_frag:o1,depth_vert:A1,depth_frag:l1,distance_vert:c1,distance_frag:u1,equirect_vert:h1,equirect_frag:d1,linedashed_vert:f1,linedashed_frag:p1,meshbasic_vert:m1,meshbasic_frag:g1,meshlambert_vert:R1,meshlambert_frag:Z1,meshmatcap_vert:x1,meshmatcap_frag:k1,meshnormal_vert:M1,meshnormal_frag:v1,meshphong_vert:G1,meshphong_frag:_1,meshphysical_vert:E1,meshphysical_frag:y1,meshtoon_vert:w1,meshtoon_frag:b1,points_vert:S1,points_frag:T1,shadow_vert:V1,shadow_frag:D1,sprite_vert:N1,sprite_frag:C1},Ve={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},_i={basic:{uniforms:En([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:En([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Me(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:En([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:En([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:En([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Me(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:En([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:En([Ve.points,Ve.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:En([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:En([Ve.common,Ve.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:En([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:En([Ve.sprite,Ve.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:En([Ve.common,Ve.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:En([Ve.lights,Ve.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};_i.physical={uniforms:En([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const eA={r:0,b:0,g:0},Os=new Ni,I1=new tt;function B1(i,e,t,n,s,r,a){const o=new Me(0);let A=r===!0?0:1,l,c,u=null,h=0,d=null;function p(Z){let x=Z.isScene===!0?Z.background:null;return x&&x.isTexture&&(x=(Z.backgroundBlurriness>0?t:e).get(x)),x}function g(Z){let x=!1;const G=p(Z);G===null?f(o,A):G&&G.isColor&&(f(G,1),x=!0);const v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(Z,x){const G=p(x);G&&(G.isCubeTexture||G.mapping===go)?(c===void 0&&(c=new Ue(new ls(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Xr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Os.copy(x.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),c.material.uniforms.envMap.value=G,c.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(I1.makeRotationFromEuler(Os)),c.material.toneMapped=pt.getTransfer(G.colorSpace)!==kt,(u!==G||h!==G.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=G,h=G.version,d=i.toneMapping),c.layers.enableAll(),Z.unshift(c,c.geometry,c.material,0,0,null)):G&&G.isTexture&&(l===void 0&&(l=new Ue(new Hn(2,2),new Dt({name:"BackgroundMaterial",uniforms:Xr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=G,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=pt.getTransfer(G.colorSpace)!==kt,G.matrixAutoUpdate===!0&&G.updateMatrix(),l.material.uniforms.uvTransform.value.copy(G.matrix),(u!==G||h!==G.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=G,h=G.version,d=i.toneMapping),l.layers.enableAll(),Z.unshift(l,l.geometry,l.material,0,0,null))}function f(Z,x){Z.getRGB(eA,Lf(i)),n.buffers.color.setClear(eA.r,eA.g,eA.b,x,a)}function R(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(Z,x=1){o.set(Z),A=x,f(o,A)},getClearAlpha:function(){return A},setClearAlpha:function(Z){A=Z,f(o,A)},render:g,addToRenderList:m,dispose:R}}function F1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(M,b,w,S,C){let B=!1;const I=u(S,w,b);r!==I&&(r=I,l(r.object)),B=d(M,S,w,C),B&&p(M,S,w,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,x(M,b,w,S),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function A(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function c(M){return i.deleteVertexArray(M)}function u(M,b,w){const S=w.wireframe===!0;let C=n[M.id];C===void 0&&(C={},n[M.id]=C);let B=C[b.id];B===void 0&&(B={},C[b.id]=B);let I=B[S];return I===void 0&&(I=h(A()),B[S]=I),I}function h(M){const b=[],w=[],S=[];for(let C=0;C<t;C++)b[C]=0,w[C]=0,S[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:w,attributeDivisors:S,object:M,attributes:{},index:null}}function d(M,b,w,S){const C=r.attributes,B=b.attributes;let I=0;const q=w.getAttributes();for(const P in q)if(q[P].location>=0){const H=C[P];let Q=B[P];if(Q===void 0&&(P==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),P==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),H===void 0||H.attribute!==Q||Q&&H.data!==Q.data)return!0;I++}return r.attributesNum!==I||r.index!==S}function p(M,b,w,S){const C={},B=b.attributes;let I=0;const q=w.getAttributes();for(const P in q)if(q[P].location>=0){let H=B[P];H===void 0&&(P==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),P==="instanceColor"&&M.instanceColor&&(H=M.instanceColor));const Q={};Q.attribute=H,H&&H.data&&(Q.data=H.data),C[P]=Q,I++}r.attributes=C,r.attributesNum=I,r.index=S}function g(){const M=r.newAttributes;for(let b=0,w=M.length;b<w;b++)M[b]=0}function m(M){f(M,0)}function f(M,b){const w=r.newAttributes,S=r.enabledAttributes,C=r.attributeDivisors;w[M]=1,S[M]===0&&(i.enableVertexAttribArray(M),S[M]=1),C[M]!==b&&(i.vertexAttribDivisor(M,b),C[M]=b)}function R(){const M=r.newAttributes,b=r.enabledAttributes;for(let w=0,S=b.length;w<S;w++)b[w]!==M[w]&&(i.disableVertexAttribArray(w),b[w]=0)}function Z(M,b,w,S,C,B,I){I===!0?i.vertexAttribIPointer(M,b,w,C,B):i.vertexAttribPointer(M,b,w,S,C,B)}function x(M,b,w,S){g();const C=S.attributes,B=w.getAttributes(),I=b.defaultAttributeValues;for(const q in B){const P=B[q];if(P.location>=0){let W=C[q];if(W===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),W!==void 0){const H=W.normalized,Q=W.itemSize,te=e.get(W);if(te===void 0)continue;const ae=te.buffer,Ee=te.type,ke=te.bytesPerElement,F=Ee===i.INT||Ee===i.UNSIGNED_INT||W.gpuType===xu;if(W.isInterleavedBufferAttribute){const z=W.data,X=z.stride,oe=W.offset;if(z.isInstancedInterleavedBuffer){for(let Ze=0;Ze<P.locationSize;Ze++)f(P.location+Ze,z.meshPerAttribute);M.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Ze=0;Ze<P.locationSize;Ze++)m(P.location+Ze);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Ze=0;Ze<P.locationSize;Ze++)Z(P.location+Ze,Q/P.locationSize,Ee,H,X*ke,(oe+Q/P.locationSize*Ze)*ke,F)}else{if(W.isInstancedBufferAttribute){for(let z=0;z<P.locationSize;z++)f(P.location+z,W.meshPerAttribute);M.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let z=0;z<P.locationSize;z++)m(P.location+z);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let z=0;z<P.locationSize;z++)Z(P.location+z,Q/P.locationSize,Ee,H,Q*ke,Q/P.locationSize*z*ke,F)}}else if(I!==void 0){const H=I[q];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(P.location,H);break;case 3:i.vertexAttrib3fv(P.location,H);break;case 4:i.vertexAttrib4fv(P.location,H);break;default:i.vertexAttrib1fv(P.location,H)}}}}R()}function G(){y();for(const M in n){const b=n[M];for(const w in b){const S=b[w];for(const C in S)c(S[C].object),delete S[C];delete b[w]}delete n[M]}}function v(M){if(n[M.id]===void 0)return;const b=n[M.id];for(const w in b){const S=b[w];for(const C in S)c(S[C].object),delete S[C];delete b[w]}delete n[M.id]}function E(M){for(const b in n){const w=n[b];if(w[M.id]===void 0)continue;const S=w[M.id];for(const C in S)c(S[C].object),delete S[C];delete w[M.id]}}function y(){k(),a=!0,r!==s&&(r=s,l(r.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:y,resetDefaultState:k,dispose:G,releaseStatesOfGeometry:v,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:R}}function q1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];t.update(d,n,1)}function A(l,c,u,h){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)a(l[p],c[p],h[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=c[g]*h[g];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=A}function U1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==ei&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const y=E===cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==On&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==bn&&!y)}function A(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const c=A(l);c!==l&&(Le("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);const u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),Z=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),G=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:R,maxVaryings:Z,maxFragmentUniforms:x,maxSamples:G,samples:v}}function P1(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ks,o=new st,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||n!==0||s;return s=h,n=u.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,d){const p=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?c(null):l();else{const R=r?0:n,Z=R*4;let x=f.clippingState||null;A.value=x,x=c(p,h,Z,d);for(let G=0;G!==Z;++G)x[G]=t[G];f.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=R}};function l(){A.value!==t&&(A.value=t,A.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,h,d,p){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=A.value,p!==!0||m===null){const f=d+g*4,R=h.matrixWorldInverse;o.getNormalMatrix(R),(m===null||m.length<f)&&(m=new Float32Array(f));for(let Z=0,x=d;Z!==g;++Z,x+=4)a.copy(u[Z]).applyMatrix4(R,o),a.normal.toArray(m,x),m[x+3]=a.constant}A.value=m,A.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function z1(i){let e=new WeakMap;function t(a,o){return o===lc?a.mapping=nr:o===cc&&(a.mapping=Hr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===lc||o===cc)if(e.has(a)){const A=e.get(a).texture;return t(A,a.mapping)}else{const A=a.image;if(A&&A.height>0){const l=new Wf(A.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const A=e.get(o);A!==void 0&&(e.delete(o),A.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Gs=4,Rd=[.125,.215,.35,.446,.526,.582],Js=20,L1=256,Ga=new Mo,Zd=new Me;let Bl=null,Fl=0,ql=0,Ul=!1;const Q1=new N;class jc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Q1}=r;Bl=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const A=this._allocateTargets();return A.depthBuffer=!0,this._sceneToCubeUV(e,n,s,A,o),t>0&&this._blur(A,0,0,t),this._applyPMREM(A),this._cleanup(A),A}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Bl,Fl,ql),this._renderer.xr.enabled=Ul,e.scissorTest=!1,wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===nr||e.mapping===Hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bl=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:cn,format:ei,colorSpace:vn,depthBuffer:!1},s=xd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xd(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=O1(r)),this._blurMaterial=H1(r,e,t),this._ggxMaterial=W1(r,e,t)}return s}_compileMaterial(e){const t=new Ue(new ct,e);this._renderer.compile(t,Ga)}_sceneToCubeUV(e,t,n,s,r){const A=new yn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Zd),u.toneMapping=Si,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ue(new ls,new Bt({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,m=g.material;let f=!1;const R=e.background;R?R.isColor&&(m.color.copy(R),e.background=null,f=!0):(m.color.copy(Zd),f=!0);for(let Z=0;Z<6;Z++){const x=Z%3;x===0?(A.up.set(0,l[Z],0),A.position.set(r.x,r.y,r.z),A.lookAt(r.x+c[Z],r.y,r.z)):x===1?(A.up.set(0,0,l[Z]),A.position.set(r.x,r.y,r.z),A.lookAt(r.x,r.y+c[Z],r.z)):(A.up.set(0,l[Z],0),A.position.set(r.x,r.y,r.z),A.lookAt(r.x,r.y,r.z+c[Z]));const G=this._cubeSize;wr(s,x*G,Z>2?G:0,G,G),u.setRenderTarget(s),f&&u.render(g,A),u.render(e,A)}u.toneMapping=d,u.autoClear=h,e.background=R}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===nr||e.mapping===Hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kd());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const A=this._cubeSize;wr(t,0,0,3*A,2*A),n.setRenderTarget(t),n.render(a,Ga)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const A=a.uniforms,l=n/(this._lodMeshes.length-1),c=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-c*c),h=0+l*1.25,d=u*h,{_lodMax:p}=this,g=this._sizeLods[n],m=3*g*(n>p-Gs?n-p+Gs:0),f=4*(this._cubeSize-g);A.envMap.value=e.texture,A.roughness.value=d,A.mipInt.value=p-t,wr(r,m,f,3*g,2*g),s.setRenderTarget(r),s.render(o,Ga),A.envMap.value=r.texture,A.roughness.value=0,A.mipInt.value=p-n,wr(e,m,f,3*g,2*g),s.setRenderTarget(e),s.render(o,Ga)}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const A=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&je("blur direction must be either latitudinal or longitudinal!");const c=3,u=this._lodMeshes[s];u.material=l;const h=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Js-1),g=r/p,m=isFinite(r)?1+Math.floor(c*g):Js;m>Js&&Le(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Js}`);const f=[];let R=0;for(let E=0;E<Js;++E){const y=E/g,k=Math.exp(-y*y/2);f.push(k),E===0?R+=k:E<m&&(R+=2*k)}for(let E=0;E<f.length;E++)f[E]=f[E]/R;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:Z}=this;h.dTheta.value=p,h.mipInt.value=Z-n;const x=this._sizeLods[s],G=3*x*(s>Z-Gs?s-Z+Gs:0),v=4*(this._cubeSize-x);wr(t,G,v,3*x,2*x),A.setRenderTarget(t),A.render(u,Ga)}}function O1(i){const e=[],t=[],n=[];let s=i;const r=i-Gs+1+Rd.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let A=1/o;a>i-Gs?A=Rd[a-i+Gs-1]:a===0&&(A=0),t.push(A);const l=1/(o-2),c=-l,u=1+l,h=[c,c,u,c,u,u,c,c,u,u,c,u],d=6,p=6,g=3,m=2,f=1,R=new Float32Array(g*p*d),Z=new Float32Array(m*p*d),x=new Float32Array(f*p*d);for(let v=0;v<d;v++){const E=v%3*2/3-1,y=v>2?0:-1,k=[E,y,0,E+2/3,y,0,E+2/3,y+1,0,E,y,0,E+2/3,y+1,0,E,y+1,0];R.set(k,g*p*v),Z.set(h,m*p*v);const M=[v,v,v,v,v,v];x.set(M,f*p*v)}const G=new ct;G.setAttribute("position",new Yt(R,g)),G.setAttribute("uv",new Yt(Z,m)),G.setAttribute("faceIndex",new Yt(x,f)),n.push(new Ue(G,null)),s>Gs&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function xd(i,e,t){const n=new Sn(i,e,t);return n.texture.mapping=go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function W1(i,e,t){return new Dt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:L1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:QA(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function H1(i,e,t){const n=new Float32Array(Js),s=new N(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:QA(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function kd(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:QA(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Md(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:QA(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function QA(){return`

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
	`}function Y1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const A=o.mapping,l=A===lc||A===cc,c=A===nr||A===Hr;if(l||c){let u=e.get(o);const h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new jc(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||c&&d&&s(d)?(t===null&&(t=new jc(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let A=0;const l=6;for(let c=0;c<l;c++)o[c]!==void 0&&A++;return A===l}function r(o){const A=o.target;A.removeEventListener("dispose",r);const l=e.get(A);l!==void 0&&(e.delete(A),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function X1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&so("WebGLRenderer: "+n+" extension not supported."),s}}}function J1(i,e,t,n){const s={},r=new WeakMap;function a(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",a),delete s[h.id];const d=r.get(h);d&&(e.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function A(u){const h=u.attributes;for(const d in h)e.update(h[d],i.ARRAY_BUFFER)}function l(u){const h=[],d=u.index,p=u.attributes.position;let g=0;if(d!==null){const R=d.array;g=d.version;for(let Z=0,x=R.length;Z<x;Z+=3){const G=R[Z+0],v=R[Z+1],E=R[Z+2];h.push(G,v,v,E,E,G)}}else if(p!==void 0){const R=p.array;g=p.version;for(let Z=0,x=R.length/3-1;Z<x;Z+=3){const G=Z+0,v=Z+1,E=Z+2;h.push(G,v,v,E,E,G)}}else return;const m=new(Bf(h)?zf:Pf)(h,1);m.version=g;const f=r.get(u);f&&e.remove(f),r.set(u,m)}function c(u){const h=r.get(u);if(h){const d=u.index;d!==null&&h.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:A,getWireframeAttribute:c}}function j1(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function A(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function l(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*a,p),t.update(d,n,p))}function c(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let m=0;for(let f=0;f<p;f++)m+=d[f];t.update(m,n,1)}function u(h,d,p,g){if(p===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)l(h[f]/a,d[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,g,0,p);let f=0;for(let R=0;R<p;R++)f+=d[R]*g[R];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=A,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function K1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $1(i,e,t){const n=new WeakMap,s=new Ct;function r(a,o,A){const l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0;let h=n.get(o);if(h===void 0||h.count!==u){let k=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",k)};h!==void 0&&h.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],R=o.morphAttributes.color||[];let Z=0;d===!0&&(Z=1),p===!0&&(Z=2),g===!0&&(Z=3);let x=o.attributes.position.count*Z,G=1;x>e.maxTextureSize&&(G=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const v=new Float32Array(x*G*4*u),E=new Ff(v,x,G,u);E.type=bn,E.needsUpdate=!0;const y=Z*4;for(let M=0;M<u;M++){const b=m[M],w=f[M],S=R[M],C=x*G*4*M;for(let B=0;B<b.count;B++){const I=B*y;d===!0&&(s.fromBufferAttribute(b,B),v[C+I+0]=s.x,v[C+I+1]=s.y,v[C+I+2]=s.z,v[C+I+3]=0),p===!0&&(s.fromBufferAttribute(w,B),v[C+I+4]=s.x,v[C+I+5]=s.y,v[C+I+6]=s.z,v[C+I+7]=0),g===!0&&(s.fromBufferAttribute(S,B),v[C+I+8]=s.x,v[C+I+9]=s.y,v[C+I+10]=s.z,v[C+I+11]=S.itemSize===4?s.w:1)}}h={count:u,texture:E,size:new ge(x,G)},n.set(o,h),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];const p=o.morphTargetsRelative?1:1-d;A.getUniforms().setValue(i,"morphTargetBaseInfluence",p),A.getUniforms().setValue(i,"morphTargetInfluences",l)}A.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),A.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function ex(i,e,t,n){let s=new WeakMap;function r(A){const l=n.render.frame,c=A.geometry,u=e.get(A,c);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),A.isInstancedMesh&&(A.hasEventListener("dispose",o)===!1&&A.addEventListener("dispose",o),s.get(A)!==l&&(t.update(A.instanceMatrix,i.ARRAY_BUFFER),A.instanceColor!==null&&t.update(A.instanceColor,i.ARRAY_BUFFER),s.set(A,l))),A.isSkinnedMesh){const h=A.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return u}function a(){s=new WeakMap}function o(A){const l=A.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const tx={[fu]:"LINEAR_TONE_MAPPING",[pu]:"REINHARD_TONE_MAPPING",[mu]:"CINEON_TONE_MAPPING",[BA]:"ACES_FILMIC_TONE_MAPPING",[Ru]:"AGX_TONE_MAPPING",[Zu]:"NEUTRAL_TONE_MAPPING",[gu]:"CUSTOM_TONE_MAPPING"};function nx(i,e,t,n,s){const r=new Sn(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),a=new Sn(e,t,{type:cn,depthBuffer:!1,stencilBuffer:!1}),o=new ct;o.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Pe([0,2,0,0,2,0],2));const A=new rp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new Ue(o,A),c=new Mo(-1,1,1,-1,0,1);let u=null,h=null,d=!1,p,g=null,m=[],f=!1;this.setSize=function(R,Z){r.setSize(R,Z),a.setSize(R,Z);for(let x=0;x<m.length;x++){const G=m[x];G.setSize&&G.setSize(R,Z)}},this.setEffects=function(R){m=R,f=m.length>0&&m[0].isRenderPass===!0;const Z=r.width,x=r.height;for(let G=0;G<m.length;G++){const v=m[G];v.setSize&&v.setSize(Z,x)}},this.begin=function(R,Z){if(d||R.toneMapping===Si&&m.length===0)return!1;if(g=Z,Z!==null){const x=Z.width,G=Z.height;(r.width!==x||r.height!==G)&&this.setSize(x,G)}return f===!1&&R.setRenderTarget(r),p=R.toneMapping,R.toneMapping=Si,!0},this.hasRenderPass=function(){return f},this.end=function(R,Z){R.toneMapping=p,d=!0;let x=r,G=a;for(let v=0;v<m.length;v++){const E=m[v];if(E.enabled!==!1&&(E.render(R,G,x,Z),E.needsSwap!==!1)){const y=x;x=G,G=y}}if(u!==R.outputColorSpace||h!==R.toneMapping){u=R.outputColorSpace,h=R.toneMapping,A.defines={},pt.getTransfer(u)===kt&&(A.defines.SRGB_TRANSFER="");const v=tx[h];v&&(A.defines[v]=""),A.needsUpdate=!0}A.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(g),R.render(l,c),g=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),A.dispose()}}const dp=new nn,Kc=new ao(1,1),fp=new Ff,pp=new qf,mp=new Of,vd=[],Gd=[],_d=new Float32Array(16),Ed=new Float32Array(9),yd=new Float32Array(4);function ua(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=vd[s];if(r===void 0&&(r=new Float32Array(s),vd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function OA(i,e){let t=Gd[e];t===void 0&&(t=new Int32Array(e),Gd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ix(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function sx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function rx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function ax(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function ox(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;yd.set(n),i.uniformMatrix2fv(this.addr,!1,yd),an(t,n)}}function Ax(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;Ed.set(n),i.uniformMatrix3fv(this.addr,!1,Ed),an(t,n)}}function lx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;_d.set(n),i.uniformMatrix4fv(this.addr,!1,_d),an(t,n)}}function cx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ux(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function hx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function dx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function fx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function px(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function mx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function gx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function Rx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Kc.compareFunction=t.isReversedDepthBuffer()?wu:yu,r=Kc):r=dp,t.setTexture2D(e||r,s)}function Zx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pp,s)}function xx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||mp,s)}function kx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fp,s)}function Mx(i){switch(i){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ax;case 35674:return ox;case 35675:return Ax;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return ux;case 35668:case 35672:return hx;case 35669:case 35673:return dx;case 5125:return fx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return kx}}function vx(i,e){i.uniform1fv(this.addr,e)}function Gx(i,e){const t=ua(e,this.size,2);i.uniform2fv(this.addr,t)}function _x(i,e){const t=ua(e,this.size,3);i.uniform3fv(this.addr,t)}function Ex(i,e){const t=ua(e,this.size,4);i.uniform4fv(this.addr,t)}function yx(i,e){const t=ua(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function wx(i,e){const t=ua(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function bx(i,e){const t=ua(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Sx(i,e){i.uniform1iv(this.addr,e)}function Tx(i,e){i.uniform2iv(this.addr,e)}function Vx(i,e){i.uniform3iv(this.addr,e)}function Dx(i,e){i.uniform4iv(this.addr,e)}function Nx(i,e){i.uniform1uiv(this.addr,e)}function Cx(i,e){i.uniform2uiv(this.addr,e)}function Ix(i,e){i.uniform3uiv(this.addr,e)}function Bx(i,e){i.uniform4uiv(this.addr,e)}function Fx(i,e,t){const n=this.cache,s=e.length,r=OA(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Kc:a=dp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function qx(i,e,t){const n=this.cache,s=e.length,r=OA(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pp,r[a])}function Ux(i,e,t){const n=this.cache,s=e.length,r=OA(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||mp,r[a])}function Px(i,e,t){const n=this.cache,s=e.length,r=OA(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fp,r[a])}function zx(i){switch(i){case 5126:return vx;case 35664:return Gx;case 35665:return _x;case 35666:return Ex;case 35674:return yx;case 35675:return wx;case 35676:return bx;case 5124:case 35670:return Sx;case 35667:case 35671:return Tx;case 35668:case 35672:return Vx;case 35669:case 35673:return Dx;case 5125:return Nx;case 36294:return Cx;case 36295:return Ix;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Px}}class Lx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mx(t.type)}}class Qx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zx(t.type)}}class Ox{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Pl=/(\w+)(\])?(\[|\.)?/g;function wd(i,e){i.seq.push(e),i.map[e.id]=e}function Wx(i,e,t){const n=i.name,s=n.length;for(Pl.lastIndex=0;;){const r=Pl.exec(n),a=Pl.lastIndex;let o=r[1];const A=r[2]==="]",l=r[3];if(A&&(o=o|0),l===void 0||l==="["&&a+2===s){wd(t,l===void 0?new Lx(o,i,e):new Qx(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ox(o),wd(t,u)),t=u}}}class mA{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),A=e.getUniformLocation(t,o.name);Wx(o,A,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],A=n[o.id];A.needsUpdate!==!1&&o.setValue(e,A.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function bd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Hx=37297;let Yx=0;function Xx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Sd=new st;function Jx(i){pt._getMatrix(Sd,pt.workingColorSpace,i);const e=`mat3( ${Sd.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case MA:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Td(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Xx(i.getShaderSource(e),o)}else return r}function jx(i,e){const t=Jx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Kx={[fu]:"Linear",[pu]:"Reinhard",[mu]:"Cineon",[BA]:"ACESFilmic",[Ru]:"AgX",[Zu]:"Neutral",[gu]:"Custom"};function $x(i,e){const t=Kx[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const tA=new N;function ek(){pt.getLuminanceCoefficients(tA);const i=tA.x.toFixed(4),e=tA.y.toFixed(4),t=tA.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tk(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function nk(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ik(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ia(i){return i!==""}function Vd(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sk=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(i){return i.replace(sk,ak)}const rk=new Map;function ak(i,e){let t=ot[e];if(t===void 0){const n=rk.get(e);if(n!==void 0)t=ot[n],Le('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $c(t)}const ok=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(i){return i.replace(ok,Ak)}function Ak(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const lk={[Pr]:"SHADOWMAP_TYPE_PCF",[Da]:"SHADOWMAP_TYPE_VSM"};function ck(i){return lk[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const uk={[nr]:"ENVMAP_TYPE_CUBE",[Hr]:"ENVMAP_TYPE_CUBE",[go]:"ENVMAP_TYPE_CUBE_UV"};function hk(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":uk[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const dk={[Hr]:"ENVMAP_MODE_REFRACTION"};function fk(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dk[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const pk={[Ef]:"ENVMAP_BLENDING_MULTIPLY",[Tm]:"ENVMAP_BLENDING_MIX",[Vm]:"ENVMAP_BLENDING_ADD"};function mk(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pk[i.combine]||"ENVMAP_BLENDING_NONE"}function gk(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Rk(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const A=ck(t),l=hk(t),c=fk(t),u=mk(t),h=gk(t),d=tk(t),p=nk(r),g=s.createProgram();let m,f,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ia).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ia).join(`
`),f.length>0&&(f+=`
`)):(m=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),f=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?ot.tonemapping_pars_fragment:"",t.toneMapping!==Si?$x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,jx("linearToOutputTexel",t.outputColorSpace),ek(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ia).join(`
`)),a=$c(a),a=Vd(a,t),a=Dd(a,t),o=$c(o),o=Vd(o,t),o=Dd(o,t),a=Nd(a),o=Nd(o),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const Z=R+m+a,x=R+f+o,G=bd(s,s.VERTEX_SHADER,Z),v=bd(s,s.FRAGMENT_SHADER,x);s.attachShader(g,G),s.attachShader(g,v),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(b){if(i.debug.checkShaderErrors){const w=s.getProgramInfoLog(g)||"",S=s.getShaderInfoLog(G)||"",C=s.getShaderInfoLog(v)||"",B=w.trim(),I=S.trim(),q=C.trim();let P=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,G,v);else{const H=Td(s,G,"vertex"),Q=Td(s,v,"fragment");je("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+B+`
`+H+`
`+Q)}else B!==""?Le("WebGLProgram: Program Info Log:",B):(I===""||q==="")&&(W=!1);W&&(b.diagnostics={runnable:P,programLog:B,vertexShader:{log:I,prefix:m},fragmentShader:{log:q,prefix:f}})}s.deleteShader(G),s.deleteShader(v),y=new mA(s,g),k=ik(s,g)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let k;this.getAttributes=function(){return k===void 0&&E(this),k};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,Hx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=G,this.fragmentShader=v,this}let Zk=0;class xk{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new kk(e),t.set(e,n)),n}}class kk{constructor(e){this.id=Zk++,this.code=e,this.usedTimes=0}}function Mk(i,e,t,n,s,r,a){const o=new Tu,A=new xk,l=new Set,c=[],u=new Map,h=s.logarithmicDepthBuffer;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(k){return l.add(k),k===0?"uv":`uv${k}`}function m(k,M,b,w,S){const C=w.fog,B=S.geometry,I=k.isMeshStandardMaterial?w.environment:null,q=(k.isMeshStandardMaterial?t:e).get(k.envMap||I),P=q&&q.mapping===go?q.image.height:null,W=p[k.type];k.precision!==null&&(d=s.getMaxPrecision(k.precision),d!==k.precision&&Le("WebGLProgram.getParameters:",k.precision,"not supported, using",d,"instead."));const H=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Q=H!==void 0?H.length:0;let te=0;B.morphAttributes.position!==void 0&&(te=1),B.morphAttributes.normal!==void 0&&(te=2),B.morphAttributes.color!==void 0&&(te=3);let ae,Ee,ke,F;if(W){const Gt=_i[W];ae=Gt.vertexShader,Ee=Gt.fragmentShader}else ae=k.vertexShader,Ee=k.fragmentShader,A.update(k),ke=A.getVertexShaderID(k),F=A.getFragmentShaderID(k);const z=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),oe=S.isInstancedMesh===!0,Ze=S.isBatchedMesh===!0,he=!!k.map,ze=!!k.matcap,Ce=!!q,Oe=!!k.aoMap,ie=!!k.lightMap,me=!!k.bumpMap,Re=!!k.normalMap,D=!!k.displacementMap,Ae=!!k.emissiveMap,xe=!!k.metalnessMap,ce=!!k.roughnessMap,ne=k.anisotropy>0,V=k.clearcoat>0,_=k.dispersion>0,U=k.iridescence>0,J=k.sheen>0,ee=k.transmission>0,j=ne&&!!k.anisotropyMap,ve=V&&!!k.clearcoatMap,pe=V&&!!k.clearcoatNormalMap,Ne=V&&!!k.clearcoatRoughnessMap,Xe=U&&!!k.iridescenceMap,fe=U&&!!k.iridescenceThicknessMap,Ge=J&&!!k.sheenColorMap,Be=J&&!!k.sheenRoughnessMap,Fe=!!k.specularMap,ye=!!k.specularColorMap,et=!!k.specularIntensityMap,L=ee&&!!k.transmissionMap,de=ee&&!!k.thicknessMap,le=!!k.gradientMap,be=!!k.alphaMap,ue=k.alphaTest>0,se=!!k.alphaHash,_e=!!k.extensions;let $e=Si;k.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&($e=i.toneMapping);const vt={shaderID:W,shaderType:k.type,shaderName:k.name,vertexShader:ae,fragmentShader:Ee,defines:k.defines,customVertexShaderID:ke,customFragmentShaderID:F,isRawShaderMaterial:k.isRawShaderMaterial===!0,glslVersion:k.glslVersion,precision:d,batching:Ze,batchingColor:Ze&&S._colorsTexture!==null,instancing:oe,instancingColor:oe&&S.instanceColor!==null,instancingMorph:oe&&S.morphTexture!==null,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:vn,alphaToCoverage:!!k.alphaToCoverage,map:he,matcap:ze,envMap:Ce,envMapMode:Ce&&q.mapping,envMapCubeUVHeight:P,aoMap:Oe,lightMap:ie,bumpMap:me,normalMap:Re,displacementMap:D,emissiveMap:Ae,normalMapObjectSpace:Re&&k.normalMapType===Um,normalMapTangentSpace:Re&&k.normalMapType===If,metalnessMap:xe,roughnessMap:ce,anisotropy:ne,anisotropyMap:j,clearcoat:V,clearcoatMap:ve,clearcoatNormalMap:pe,clearcoatRoughnessMap:Ne,dispersion:_,iridescence:U,iridescenceMap:Xe,iridescenceThicknessMap:fe,sheen:J,sheenColorMap:Ge,sheenRoughnessMap:Be,specularMap:Fe,specularColorMap:ye,specularIntensityMap:et,transmission:ee,transmissionMap:L,thicknessMap:de,gradientMap:le,opaque:k.transparent===!1&&k.blending===zr&&k.alphaToCoverage===!1,alphaMap:be,alphaTest:ue,alphaHash:se,combine:k.combine,mapUv:he&&g(k.map.channel),aoMapUv:Oe&&g(k.aoMap.channel),lightMapUv:ie&&g(k.lightMap.channel),bumpMapUv:me&&g(k.bumpMap.channel),normalMapUv:Re&&g(k.normalMap.channel),displacementMapUv:D&&g(k.displacementMap.channel),emissiveMapUv:Ae&&g(k.emissiveMap.channel),metalnessMapUv:xe&&g(k.metalnessMap.channel),roughnessMapUv:ce&&g(k.roughnessMap.channel),anisotropyMapUv:j&&g(k.anisotropyMap.channel),clearcoatMapUv:ve&&g(k.clearcoatMap.channel),clearcoatNormalMapUv:pe&&g(k.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&g(k.clearcoatRoughnessMap.channel),iridescenceMapUv:Xe&&g(k.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&g(k.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&g(k.sheenColorMap.channel),sheenRoughnessMapUv:Be&&g(k.sheenRoughnessMap.channel),specularMapUv:Fe&&g(k.specularMap.channel),specularColorMapUv:ye&&g(k.specularColorMap.channel),specularIntensityMapUv:et&&g(k.specularIntensityMap.channel),transmissionMapUv:L&&g(k.transmissionMap.channel),thicknessMapUv:de&&g(k.thicknessMap.channel),alphaMapUv:be&&g(k.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Re||ne),vertexColors:k.vertexColors,vertexAlphas:k.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!B.attributes.uv&&(he||be),fog:!!C,useFog:k.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:k.flatShading===!0&&k.wireframe===!1,sizeAttenuation:k.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:X,skinning:S.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:te,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:k.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:he&&k.map.isVideoTexture===!0&&pt.getTransfer(k.map.colorSpace)===kt,decodeVideoTextureEmissive:Ae&&k.emissiveMap.isVideoTexture===!0&&pt.getTransfer(k.emissiveMap.colorSpace)===kt,premultipliedAlpha:k.premultipliedAlpha,doubleSided:k.side===Ht,flipSided:k.side===Mn,useDepthPacking:k.depthPacking>=0,depthPacking:k.depthPacking||0,index0AttributeName:k.index0AttributeName,extensionClipCullDistance:_e&&k.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&k.extensions.multiDraw===!0||Ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:k.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function f(k){const M=[];if(k.shaderID?M.push(k.shaderID):(M.push(k.customVertexShaderID),M.push(k.customFragmentShaderID)),k.defines!==void 0)for(const b in k.defines)M.push(b),M.push(k.defines[b]);return k.isRawShaderMaterial===!1&&(R(M,k),Z(M,k),M.push(i.outputColorSpace)),M.push(k.customProgramCacheKey),M.join()}function R(k,M){k.push(M.precision),k.push(M.outputColorSpace),k.push(M.envMapMode),k.push(M.envMapCubeUVHeight),k.push(M.mapUv),k.push(M.alphaMapUv),k.push(M.lightMapUv),k.push(M.aoMapUv),k.push(M.bumpMapUv),k.push(M.normalMapUv),k.push(M.displacementMapUv),k.push(M.emissiveMapUv),k.push(M.metalnessMapUv),k.push(M.roughnessMapUv),k.push(M.anisotropyMapUv),k.push(M.clearcoatMapUv),k.push(M.clearcoatNormalMapUv),k.push(M.clearcoatRoughnessMapUv),k.push(M.iridescenceMapUv),k.push(M.iridescenceThicknessMapUv),k.push(M.sheenColorMapUv),k.push(M.sheenRoughnessMapUv),k.push(M.specularMapUv),k.push(M.specularColorMapUv),k.push(M.specularIntensityMapUv),k.push(M.transmissionMapUv),k.push(M.thicknessMapUv),k.push(M.combine),k.push(M.fogExp2),k.push(M.sizeAttenuation),k.push(M.morphTargetsCount),k.push(M.morphAttributeCount),k.push(M.numDirLights),k.push(M.numPointLights),k.push(M.numSpotLights),k.push(M.numSpotLightMaps),k.push(M.numHemiLights),k.push(M.numRectAreaLights),k.push(M.numDirLightShadows),k.push(M.numPointLightShadows),k.push(M.numSpotLightShadows),k.push(M.numSpotLightShadowsWithMaps),k.push(M.numLightProbes),k.push(M.shadowMapType),k.push(M.toneMapping),k.push(M.numClippingPlanes),k.push(M.numClipIntersection),k.push(M.depthPacking)}function Z(k,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),k.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),k.push(o.mask)}function x(k){const M=p[k.type];let b;if(M){const w=_i[M];b=ro.clone(w.uniforms)}else b=k.uniforms;return b}function G(k,M){let b=u.get(M);return b!==void 0?++b.usedTimes:(b=new Rk(i,M,k,r),c.push(b),u.set(M,b)),b}function v(k){if(--k.usedTimes===0){const M=c.indexOf(k);c[M]=c[c.length-1],c.pop(),u.delete(k.cacheKey),k.destroy()}}function E(k){A.remove(k)}function y(){A.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:G,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:y}}function vk(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,A){i.get(a)[o]=A}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gk(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Id(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bd(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,h,d,p,g,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:h,material:d,groupOrder:p,renderOrder:u.renderOrder,z:g,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=h,f.material=d,f.groupOrder=p,f.renderOrder=u.renderOrder,f.z=g,f.group=m),e++,f}function o(u,h,d,p,g,m){const f=a(u,h,d,p,g,m);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):t.push(f)}function A(u,h,d,p,g,m){const f=a(u,h,d,p,g,m);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,h){t.length>1&&t.sort(u||Gk),n.length>1&&n.sort(h||Id),s.length>1&&s.sort(h||Id)}function c(){for(let u=e,h=i.length;u<h;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:A,finish:c,sort:l}}function _k(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Bd,i.set(n,[a])):s>=r.length?(a=new Bd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ek(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Me};break;case"SpotLight":t={position:new N,direction:new N,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function yk(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let wk=0;function bk(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Sk(i){const e=new Ek,t=yk(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const s=new N,r=new tt,a=new tt;function o(l){let c=0,u=0,h=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let d=0,p=0,g=0,m=0,f=0,R=0,Z=0,x=0,G=0,v=0,E=0;l.sort(bk);for(let k=0,M=l.length;k<M;k++){const b=l[k],w=b.color,S=b.intensity,C=b.distance;let B=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===ir?B=b.shadow.map.texture:B=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)c+=w.r*S,u+=w.g*S,h+=w.b*S;else if(b.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(b.sh.coefficients[I],S);E++}else if(b.isDirectionalLight){const I=e.get(b);if(I.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const q=b.shadow,P=t.get(b);P.shadowIntensity=q.intensity,P.shadowBias=q.bias,P.shadowNormalBias=q.normalBias,P.shadowRadius=q.radius,P.shadowMapSize=q.mapSize,n.directionalShadow[d]=P,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=b.shadow.matrix,R++}n.directional[d]=I,d++}else if(b.isSpotLight){const I=e.get(b);I.position.setFromMatrixPosition(b.matrixWorld),I.color.copy(w).multiplyScalar(S),I.distance=C,I.coneCos=Math.cos(b.angle),I.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),I.decay=b.decay,n.spot[g]=I;const q=b.shadow;if(b.map&&(n.spotLightMap[G]=b.map,G++,q.updateMatrices(b),b.castShadow&&v++),n.spotLightMatrix[g]=q.matrix,b.castShadow){const P=t.get(b);P.shadowIntensity=q.intensity,P.shadowBias=q.bias,P.shadowNormalBias=q.normalBias,P.shadowRadius=q.radius,P.shadowMapSize=q.mapSize,n.spotShadow[g]=P,n.spotShadowMap[g]=B,x++}g++}else if(b.isRectAreaLight){const I=e.get(b);I.color.copy(w).multiplyScalar(S),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),n.rectArea[m]=I,m++}else if(b.isPointLight){const I=e.get(b);if(I.color.copy(b.color).multiplyScalar(b.intensity),I.distance=b.distance,I.decay=b.decay,b.castShadow){const q=b.shadow,P=t.get(b);P.shadowIntensity=q.intensity,P.shadowBias=q.bias,P.shadowNormalBias=q.normalBias,P.shadowRadius=q.radius,P.shadowMapSize=q.mapSize,P.shadowCameraNear=q.camera.near,P.shadowCameraFar=q.camera.far,n.pointShadow[p]=P,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=b.shadow.matrix,Z++}n.point[p]=I,p++}else if(b.isHemisphereLight){const I=e.get(b);I.skyColor.copy(b.color).multiplyScalar(S),I.groundColor.copy(b.groundColor).multiplyScalar(S),n.hemi[f]=I,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=h;const y=n.hash;(y.directionalLength!==d||y.pointLength!==p||y.spotLength!==g||y.rectAreaLength!==m||y.hemiLength!==f||y.numDirectionalShadows!==R||y.numPointShadows!==Z||y.numSpotShadows!==x||y.numSpotMaps!==G||y.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=p,n.hemi.length=f,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=Z,n.pointShadowMap.length=Z,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=Z,n.spotLightMatrix.length=x+G-v,n.spotLightMap.length=G,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=E,y.directionalLength=d,y.pointLength=p,y.spotLength=g,y.rectAreaLength=m,y.hemiLength=f,y.numDirectionalShadows=R,y.numPointShadows=Z,y.numSpotShadows=x,y.numSpotMaps=G,y.numLightProbes=E,n.version=wk++)}function A(l,c){let u=0,h=0,d=0,p=0,g=0;const m=c.matrixWorldInverse;for(let f=0,R=l.length;f<R;f++){const Z=l[f];if(Z.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(Z.matrixWorld),s.setFromMatrixPosition(Z.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(Z.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(Z.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(Z.matrixWorld),s.setFromMatrixPosition(Z.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(Z.isRectAreaLight){const x=n.rectArea[p];x.position.setFromMatrixPosition(Z.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(Z.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(Z.width*.5,0,0),x.halfHeight.set(0,Z.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),p++}else if(Z.isPointLight){const x=n.point[h];x.position.setFromMatrixPosition(Z.matrixWorld),x.position.applyMatrix4(m),h++}else if(Z.isHemisphereLight){const x=n.hemi[g];x.direction.setFromMatrixPosition(Z.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:o,setupView:A,state:n}}function Fd(i){const e=new Sk(i),t=[],n=[];function s(c){l.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function a(c){n.push(c)}function o(){e.setup(t)}function A(c){e.setupView(t,c)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:A,pushLight:r,pushShadow:a}}function Tk(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Fd(i),e.set(s,[o])):r>=a.length?(o=new Fd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Vk=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dk=`uniform sampler2D shadow_pass;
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
}`,Nk=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Ck=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],qd=new tt,_a=new N,zl=new N;function Ik(i,e,t){let n=new Cu;const s=new ge,r=new ge,a=new Ct,o=new vg,A=new Gg,l={},c=t.maxTextureSize,u={[rs]:Mn,[Mn]:rs,[Ht]:Ht},h=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:Vk,fragmentShader:Dk}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const p=new ct;p.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ue(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let f=this.type;this.render=function(v,E,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;v.type===hm&&(Le("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),v.type=Pr);const k=i.getRenderTarget(),M=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),w=i.state;w.setBlending(bi),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);const S=f!==this.type;S&&E.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(B=>B.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,B=v.length;C<B;C++){const I=v[C],q=I.shadow;if(q===void 0){Le("WebGLShadowMap:",I,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const P=q.getFrameExtents();if(s.multiply(P),r.copy(q.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/P.x),s.x=r.x*P.x,q.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/P.y),s.y=r.y*P.y,q.mapSize.y=r.y)),q.map===null||S===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Da){if(I.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Sn(s.x,s.y,{format:ir,type:cn,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),q.map.texture.name=I.name+".shadowMap",q.map.depthTexture=new ao(s.x,s.y,bn),q.map.depthTexture.name=I.name+".shadowMapDepth",q.map.depthTexture.format=os,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=tn,q.map.depthTexture.magFilter=tn}else{I.isPointLight?(q.map=new Wf(s.x),q.map.depthTexture=new W0(s.x,Di)):(q.map=new Sn(s.x,s.y),q.map.depthTexture=new ao(s.x,s.y,Di)),q.map.depthTexture.name=I.name+".shadowMap",q.map.depthTexture.format=os;const H=i.state.buffers.depth.getReversed();this.type===Pr?(q.map.depthTexture.compareFunction=H?wu:yu,q.map.depthTexture.minFilter=Vt,q.map.depthTexture.magFilter=Vt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=tn,q.map.depthTexture.magFilter=tn)}q.camera.updateProjectionMatrix()}const W=q.map.isWebGLCubeRenderTarget?6:1;for(let H=0;H<W;H++){if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,H),i.clear();else{H===0&&(i.setRenderTarget(q.map),i.clear());const Q=q.getViewport(H);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),w.viewport(a)}if(I.isPointLight){const Q=q.camera,te=q.matrix,ae=I.distance||Q.far;ae!==Q.far&&(Q.far=ae,Q.updateProjectionMatrix()),_a.setFromMatrixPosition(I.matrixWorld),Q.position.copy(_a),zl.copy(Q.position),zl.add(Nk[H]),Q.up.copy(Ck[H]),Q.lookAt(zl),Q.updateMatrixWorld(),te.makeTranslation(-_a.x,-_a.y,-_a.z),qd.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),q._frustum.setFromProjectionMatrix(qd,Q.coordinateSystem,Q.reversedDepth)}else q.updateMatrices(I);n=q.getFrustum(),x(E,y,q.camera,I,this.type)}q.isPointLightShadow!==!0&&this.type===Da&&R(q,y),q.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(k,M,b)};function R(v,E){const y=e.update(g);h.defines.VSM_SAMPLES!==v.blurSamples&&(h.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Sn(s.x,s.y,{format:ir,type:cn})),h.uniforms.shadow_pass.value=v.map.depthTexture,h.uniforms.resolution.value=v.mapSize,h.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(E,null,y,h,g,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(E,null,y,d,g,null)}function Z(v,E,y,k){let M=null;const b=y.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(b!==void 0)M=b;else if(M=y.isPointLight===!0?A:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const w=M.uuid,S=E.uuid;let C=l[w];C===void 0&&(C={},l[w]=C);let B=C[S];B===void 0&&(B=M.clone(),C[S]=B,E.addEventListener("dispose",G)),M=B}if(M.visible=E.visible,M.wireframe=E.wireframe,k===Da?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,y.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const w=i.properties.get(M);w.light=y}return M}function x(v,E,y,k,M){if(v.visible===!1)return;if(v.layers.test(E.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&M===Da)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,v.matrixWorld);const S=e.update(v),C=v.material;if(Array.isArray(C)){const B=S.groups;for(let I=0,q=B.length;I<q;I++){const P=B[I],W=C[P.materialIndex];if(W&&W.visible){const H=Z(v,W,k,M);v.onBeforeShadow(i,v,E,y,S,H,P),i.renderBufferDirect(y,null,S,H,v,P),v.onAfterShadow(i,v,E,y,S,H,P)}}}else if(C.visible){const B=Z(v,C,k,M);v.onBeforeShadow(i,v,E,y,S,B,null),i.renderBufferDirect(y,null,S,B,v,null),v.onAfterShadow(i,v,E,y,S,B,null)}}const w=v.children;for(let S=0,C=w.length;S<C;S++)x(w[S],E,y,k,M)}function G(v){v.target.removeEventListener("dispose",G);for(const y in l){const k=l[y],M=v.target.uuid;M in k&&(k[M].dispose(),delete k[M])}}}const Bk={[nc]:ic,[sc]:oc,[rc]:Ac,[Wr]:ac,[ic]:nc,[oc]:sc,[Ac]:rc,[ac]:Wr};function Fk(i,e){function t(){let L=!1;const de=new Ct;let le=null;const be=new Ct(0,0,0,0);return{setMask:function(ue){le!==ue&&!L&&(i.colorMask(ue,ue,ue,ue),le=ue)},setLocked:function(ue){L=ue},setClear:function(ue,se,_e,$e,vt){vt===!0&&(ue*=$e,se*=$e,_e*=$e),de.set(ue,se,_e,$e),be.equals(de)===!1&&(i.clearColor(ue,se,_e,$e),be.copy(de))},reset:function(){L=!1,le=null,be.set(-1,0,0,0)}}}function n(){let L=!1,de=!1,le=null,be=null,ue=null;return{setReversed:function(se){if(de!==se){const _e=e.get("EXT_clip_control");se?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),de=se;const $e=ue;ue=null,this.setClear($e)}},getReversed:function(){return de},setTest:function(se){se?z(i.DEPTH_TEST):X(i.DEPTH_TEST)},setMask:function(se){le!==se&&!L&&(i.depthMask(se),le=se)},setFunc:function(se){if(de&&(se=Bk[se]),be!==se){switch(se){case nc:i.depthFunc(i.NEVER);break;case ic:i.depthFunc(i.ALWAYS);break;case sc:i.depthFunc(i.LESS);break;case Wr:i.depthFunc(i.LEQUAL);break;case rc:i.depthFunc(i.EQUAL);break;case ac:i.depthFunc(i.GEQUAL);break;case oc:i.depthFunc(i.GREATER);break;case Ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=se}},setLocked:function(se){L=se},setClear:function(se){ue!==se&&(de&&(se=1-se),i.clearDepth(se),ue=se)},reset:function(){L=!1,le=null,be=null,ue=null,de=!1}}}function s(){let L=!1,de=null,le=null,be=null,ue=null,se=null,_e=null,$e=null,vt=null;return{setTest:function(Gt){L||(Gt?z(i.STENCIL_TEST):X(i.STENCIL_TEST))},setMask:function(Gt){de!==Gt&&!L&&(i.stencilMask(Gt),de=Gt)},setFunc:function(Gt,ki,zi){(le!==Gt||be!==ki||ue!==zi)&&(i.stencilFunc(Gt,ki,zi),le=Gt,be=ki,ue=zi)},setOp:function(Gt,ki,zi){(se!==Gt||_e!==ki||$e!==zi)&&(i.stencilOp(Gt,ki,zi),se=Gt,_e=ki,$e=zi)},setLocked:function(Gt){L=Gt},setClear:function(Gt){vt!==Gt&&(i.clearStencil(Gt),vt=Gt)},reset:function(){L=!1,de=null,le=null,be=null,ue=null,se=null,_e=null,$e=null,vt=null}}}const r=new t,a=new n,o=new s,A=new WeakMap,l=new WeakMap;let c={},u={},h=new WeakMap,d=[],p=null,g=!1,m=null,f=null,R=null,Z=null,x=null,G=null,v=null,E=new Me(0,0,0),y=0,k=!1,M=null,b=null,w=null,S=null,C=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,q=0;const P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(P)[1]),I=q>=1):P.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),I=q>=2);let W=null,H={};const Q=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),ae=new Ct().fromArray(Q),Ee=new Ct().fromArray(te);function ke(L,de,le,be){const ue=new Uint8Array(4),se=i.createTexture();i.bindTexture(L,se),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _e=0;_e<le;_e++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(de+_e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return se}const F={};F[i.TEXTURE_2D]=ke(i.TEXTURE_2D,i.TEXTURE_2D,1),F[i.TEXTURE_CUBE_MAP]=ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[i.TEXTURE_2D_ARRAY]=ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),F[i.TEXTURE_3D]=ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),z(i.DEPTH_TEST),a.setFunc(Wr),me(!1),Re(vh),z(i.CULL_FACE),Oe(bi);function z(L){c[L]!==!0&&(i.enable(L),c[L]=!0)}function X(L){c[L]!==!1&&(i.disable(L),c[L]=!1)}function oe(L,de){return u[L]!==de?(i.bindFramebuffer(L,de),u[L]=de,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=de),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=de),!0):!1}function Ze(L,de){let le=d,be=!1;if(L){le=h.get(de),le===void 0&&(le=[],h.set(de,le));const ue=L.textures;if(le.length!==ue.length||le[0]!==i.COLOR_ATTACHMENT0){for(let se=0,_e=ue.length;se<_e;se++)le[se]=i.COLOR_ATTACHMENT0+se;le.length=ue.length,be=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,be=!0);be&&i.drawBuffers(le)}function he(L){return p!==L?(i.useProgram(L),p=L,!0):!1}const ze={[Xs]:i.FUNC_ADD,[fm]:i.FUNC_SUBTRACT,[pm]:i.FUNC_REVERSE_SUBTRACT};ze[mm]=i.MIN,ze[gm]=i.MAX;const Ce={[Rm]:i.ZERO,[Zm]:i.ONE,[xm]:i.SRC_COLOR,[ec]:i.SRC_ALPHA,[Em]:i.SRC_ALPHA_SATURATE,[Gm]:i.DST_COLOR,[Mm]:i.DST_ALPHA,[km]:i.ONE_MINUS_SRC_COLOR,[tc]:i.ONE_MINUS_SRC_ALPHA,[_m]:i.ONE_MINUS_DST_COLOR,[vm]:i.ONE_MINUS_DST_ALPHA,[ym]:i.CONSTANT_COLOR,[wm]:i.ONE_MINUS_CONSTANT_COLOR,[bm]:i.CONSTANT_ALPHA,[Sm]:i.ONE_MINUS_CONSTANT_ALPHA};function Oe(L,de,le,be,ue,se,_e,$e,vt,Gt){if(L===bi){g===!0&&(X(i.BLEND),g=!1);return}if(g===!1&&(z(i.BLEND),g=!0),L!==dm){if(L!==m||Gt!==k){if((f!==Xs||x!==Xs)&&(i.blendEquation(i.FUNC_ADD),f=Xs,x=Xs),Gt)switch(L){case zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vs:i.blendFunc(i.ONE,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _h:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",L);break}else switch(L){case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gh:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",L);break}R=null,Z=null,G=null,v=null,E.set(0,0,0),y=0,m=L,k=Gt}return}ue=ue||de,se=se||le,_e=_e||be,(de!==f||ue!==x)&&(i.blendEquationSeparate(ze[de],ze[ue]),f=de,x=ue),(le!==R||be!==Z||se!==G||_e!==v)&&(i.blendFuncSeparate(Ce[le],Ce[be],Ce[se],Ce[_e]),R=le,Z=be,G=se,v=_e),($e.equals(E)===!1||vt!==y)&&(i.blendColor($e.r,$e.g,$e.b,vt),E.copy($e),y=vt),m=L,k=!1}function ie(L,de){L.side===Ht?X(i.CULL_FACE):z(i.CULL_FACE);let le=L.side===Mn;de&&(le=!le),me(le),L.blending===zr&&L.transparent===!1?Oe(bi):Oe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const be=L.stencilWrite;o.setTest(be),be&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ae(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):X(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(L){M!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),M=L)}function Re(L){L!==cm?(z(i.CULL_FACE),L!==b&&(L===vh?i.cullFace(i.BACK):L===um?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):X(i.CULL_FACE),b=L}function D(L){L!==w&&(I&&i.lineWidth(L),w=L)}function Ae(L,de,le){L?(z(i.POLYGON_OFFSET_FILL),(S!==de||C!==le)&&(i.polygonOffset(de,le),S=de,C=le)):X(i.POLYGON_OFFSET_FILL)}function xe(L){L?z(i.SCISSOR_TEST):X(i.SCISSOR_TEST)}function ce(L){L===void 0&&(L=i.TEXTURE0+B-1),W!==L&&(i.activeTexture(L),W=L)}function ne(L,de,le){le===void 0&&(W===null?le=i.TEXTURE0+B-1:le=W);let be=H[le];be===void 0&&(be={type:void 0,texture:void 0},H[le]=be),(be.type!==L||be.texture!==de)&&(W!==le&&(i.activeTexture(le),W=le),i.bindTexture(L,de||F[L]),be.type=L,be.texture=de)}function V(){const L=H[W];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function U(){try{i.compressedTexImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function J(){try{i.texSubImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function ee(){try{i.texSubImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function pe(){try{i.texStorage2D(...arguments)}catch(L){je("WebGLState:",L)}}function Ne(){try{i.texStorage3D(...arguments)}catch(L){je("WebGLState:",L)}}function Xe(){try{i.texImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function fe(){try{i.texImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function Ge(L){ae.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ae.copy(L))}function Be(L){Ee.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Ee.copy(L))}function Fe(L,de){let le=l.get(de);le===void 0&&(le=new WeakMap,l.set(de,le));let be=le.get(L);be===void 0&&(be=i.getUniformBlockIndex(de,L.name),le.set(L,be))}function ye(L,de){const be=l.get(de).get(L);A.get(de)!==be&&(i.uniformBlockBinding(de,be,L.__bindingPointIndex),A.set(de,be))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},W=null,H={},u={},h=new WeakMap,d=[],p=null,g=!1,m=null,f=null,R=null,Z=null,x=null,G=null,v=null,E=new Me(0,0,0),y=0,k=!1,M=null,b=null,w=null,S=null,C=null,ae.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:z,disable:X,bindFramebuffer:oe,drawBuffers:Ze,useProgram:he,setBlending:Oe,setMaterial:ie,setFlipSided:me,setCullFace:Re,setLineWidth:D,setPolygonOffset:Ae,setScissorTest:xe,activeTexture:ce,bindTexture:ne,unbindTexture:V,compressedTexImage2D:_,compressedTexImage3D:U,texImage2D:Xe,texImage3D:fe,updateUBOMapping:Fe,uniformBlockBinding:ye,texStorage2D:pe,texStorage3D:Ne,texSubImage2D:J,texSubImage3D:ee,compressedTexSubImage2D:j,compressedTexSubImage3D:ve,scissor:Ge,viewport:Be,reset:et}}function qk(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ge,c=new WeakMap;let u;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(V,_){return d?new OffscreenCanvas(V,_):io("canvas")}function g(V,_,U){let J=1;const ee=ne(V);if((ee.width>U||ee.height>U)&&(J=U/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){const j=Math.floor(J*ee.width),ve=Math.floor(J*ee.height);u===void 0&&(u=p(j,ve));const pe=_?p(j,ve):u;return pe.width=j,pe.height=ve,pe.getContext("2d").drawImage(V,0,0,j,ve),Le("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+j+"x"+ve+")."),pe}else return"data"in V&&Le("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),V;return V}function m(V){return V.generateMipmaps}function f(V){i.generateMipmap(V)}function R(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function Z(V,_,U,J,ee=!1){if(V!==null){if(i[V]!==void 0)return i[V];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let j=_;if(_===i.RED&&(U===i.FLOAT&&(j=i.R32F),U===i.HALF_FLOAT&&(j=i.R16F),U===i.UNSIGNED_BYTE&&(j=i.R8)),_===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(j=i.R8UI),U===i.UNSIGNED_SHORT&&(j=i.R16UI),U===i.UNSIGNED_INT&&(j=i.R32UI),U===i.BYTE&&(j=i.R8I),U===i.SHORT&&(j=i.R16I),U===i.INT&&(j=i.R32I)),_===i.RG&&(U===i.FLOAT&&(j=i.RG32F),U===i.HALF_FLOAT&&(j=i.RG16F),U===i.UNSIGNED_BYTE&&(j=i.RG8)),_===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(j=i.RG8UI),U===i.UNSIGNED_SHORT&&(j=i.RG16UI),U===i.UNSIGNED_INT&&(j=i.RG32UI),U===i.BYTE&&(j=i.RG8I),U===i.SHORT&&(j=i.RG16I),U===i.INT&&(j=i.RG32I)),_===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(j=i.RGB8UI),U===i.UNSIGNED_SHORT&&(j=i.RGB16UI),U===i.UNSIGNED_INT&&(j=i.RGB32UI),U===i.BYTE&&(j=i.RGB8I),U===i.SHORT&&(j=i.RGB16I),U===i.INT&&(j=i.RGB32I)),_===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),U===i.UNSIGNED_INT&&(j=i.RGBA32UI),U===i.BYTE&&(j=i.RGBA8I),U===i.SHORT&&(j=i.RGBA16I),U===i.INT&&(j=i.RGBA32I)),_===i.RGB&&(U===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),_===i.RGBA){const ve=ee?MA:pt.getTransfer(J);U===i.FLOAT&&(j=i.RGBA32F),U===i.HALF_FLOAT&&(j=i.RGBA16F),U===i.UNSIGNED_BYTE&&(j=ve===kt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(V,_){let U;return V?_===null||_===Di||_===eo?U=i.DEPTH24_STENCIL8:_===bn?U=i.DEPTH32F_STENCIL8:_===$a&&(U=i.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Di||_===eo?U=i.DEPTH_COMPONENT24:_===bn?U=i.DEPTH_COMPONENT32F:_===$a&&(U=i.DEPTH_COMPONENT16),U}function G(V,_){return m(V)===!0||V.isFramebufferTexture&&V.minFilter!==tn&&V.minFilter!==Vt?Math.log2(Math.max(_.width,_.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?_.mipmaps.length:1}function v(V){const _=V.target;_.removeEventListener("dispose",v),y(_),_.isVideoTexture&&c.delete(_)}function E(V){const _=V.target;_.removeEventListener("dispose",E),M(_)}function y(V){const _=n.get(V);if(_.__webglInit===void 0)return;const U=V.source,J=h.get(U);if(J){const ee=J[_.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&k(V),Object.keys(J).length===0&&h.delete(U)}n.remove(V)}function k(V){const _=n.get(V);i.deleteTexture(_.__webglTexture);const U=V.source,J=h.get(U);delete J[_.__cacheKey],a.memory.textures--}function M(V){const _=n.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),n.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let ee=0;ee<_.__webglFramebuffer[J].length;ee++)i.deleteFramebuffer(_.__webglFramebuffer[J][ee]);else i.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)i.deleteFramebuffer(_.__webglFramebuffer[J]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const U=V.textures;for(let J=0,ee=U.length;J<ee;J++){const j=n.get(U[J]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(U[J])}n.remove(V)}let b=0;function w(){b=0}function S(){const V=b;return V>=s.maxTextures&&Le("WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+s.maxTextures),b+=1,V}function C(V){const _=[];return _.push(V.wrapS),_.push(V.wrapT),_.push(V.wrapR||0),_.push(V.magFilter),_.push(V.minFilter),_.push(V.anisotropy),_.push(V.internalFormat),_.push(V.format),_.push(V.type),_.push(V.generateMipmaps),_.push(V.premultiplyAlpha),_.push(V.flipY),_.push(V.unpackAlignment),_.push(V.colorSpace),_.join()}function B(V,_){const U=n.get(V);if(V.isVideoTexture&&xe(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&U.__version!==V.version){const J=V.image;if(J===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{F(U,V,_);return}}else V.isExternalTexture&&(U.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+_)}function I(V,_){const U=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&U.__version!==V.version){F(U,V,_);return}else V.isExternalTexture&&(U.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+_)}function q(V,_){const U=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&U.__version!==V.version){F(U,V,_);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+_)}function P(V,_){const U=n.get(V);if(V.isCubeDepthTexture!==!0&&V.version>0&&U.__version!==V.version){z(U,V,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+_)}const W={[as]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},H={[tn]:i.NEAREST,[wf]:i.NEAREST_MIPMAP_NEAREST,[Na]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[uA]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},Q={[Pm]:i.NEVER,[Wm]:i.ALWAYS,[zm]:i.LESS,[yu]:i.LEQUAL,[Lm]:i.EQUAL,[wu]:i.GEQUAL,[Qm]:i.GREATER,[Om]:i.NOTEQUAL};function te(V,_){if(_.type===bn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Vt||_.magFilter===uA||_.magFilter===Na||_.magFilter===fi||_.minFilter===Vt||_.minFilter===uA||_.minFilter===Na||_.minFilter===fi)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,W[_.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,W[_.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,W[_.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,H[_.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,H[_.minFilter]),_.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,Q[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===tn||_.minFilter!==Na&&_.minFilter!==fi||_.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(V,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ae(V,_){let U=!1;V.__webglInit===void 0&&(V.__webglInit=!0,_.addEventListener("dispose",v));const J=_.source;let ee=h.get(J);ee===void 0&&(ee={},h.set(J,ee));const j=C(_);if(j!==V.__cacheKey){ee[j]===void 0&&(ee[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),ee[j].usedTimes++;const ve=ee[V.__cacheKey];ve!==void 0&&(ee[V.__cacheKey].usedTimes--,ve.usedTimes===0&&k(_)),V.__cacheKey=j,V.__webglTexture=ee[j].texture}return U}function Ee(V,_,U){return Math.floor(Math.floor(V/U)/_)}function ke(V,_,U,J){const j=V.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,U,J,_.data);else{j.sort((fe,Ge)=>fe.start-Ge.start);let ve=0;for(let fe=1;fe<j.length;fe++){const Ge=j[ve],Be=j[fe],Fe=Ge.start+Ge.count,ye=Ee(Be.start,_.width,4),et=Ee(Ge.start,_.width,4);Be.start<=Fe+1&&ye===et&&Ee(Be.start+Be.count-1,_.width,4)===ye?Ge.count=Math.max(Ge.count,Be.start+Be.count-Ge.start):(++ve,j[ve]=Be)}j.length=ve+1;const pe=i.getParameter(i.UNPACK_ROW_LENGTH),Ne=i.getParameter(i.UNPACK_SKIP_PIXELS),Xe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let fe=0,Ge=j.length;fe<Ge;fe++){const Be=j[fe],Fe=Math.floor(Be.start/4),ye=Math.ceil(Be.count/4),et=Fe%_.width,L=Math.floor(Fe/_.width),de=ye,le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,et),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,et,L,de,le,U,J,_.data)}V.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,Xe)}}function F(V,_,U){let J=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=i.TEXTURE_3D);const ee=ae(V,_),j=_.source;t.bindTexture(J,V.__webglTexture,i.TEXTURE0+U);const ve=n.get(j);if(j.version!==ve.__version||ee===!0){t.activeTexture(i.TEXTURE0+U);const pe=pt.getPrimaries(pt.workingColorSpace),Ne=_.colorSpace===vs?null:pt.getPrimaries(_.colorSpace),Xe=_.colorSpace===vs||pe===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let fe=g(_.image,!1,s.maxTextureSize);fe=ce(_,fe);const Ge=r.convert(_.format,_.colorSpace),Be=r.convert(_.type);let Fe=Z(_.internalFormat,Ge,Be,_.colorSpace,_.isVideoTexture);te(J,_);let ye;const et=_.mipmaps,L=_.isVideoTexture!==!0,de=ve.__version===void 0||ee===!0,le=j.dataReady,be=G(_,fe);if(_.isDepthTexture)Fe=x(_.format===Ks,_.type),de&&(L?t.texStorage2D(i.TEXTURE_2D,1,Fe,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Fe,fe.width,fe.height,0,Ge,Be,null));else if(_.isDataTexture)if(et.length>0){L&&de&&t.texStorage2D(i.TEXTURE_2D,be,Fe,et[0].width,et[0].height);for(let ue=0,se=et.length;ue<se;ue++)ye=et[ue],L?le&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ye.width,ye.height,Ge,Be,ye.data):t.texImage2D(i.TEXTURE_2D,ue,Fe,ye.width,ye.height,0,Ge,Be,ye.data);_.generateMipmaps=!1}else L?(de&&t.texStorage2D(i.TEXTURE_2D,be,Fe,fe.width,fe.height),le&&ke(_,fe,Ge,Be)):t.texImage2D(i.TEXTURE_2D,0,Fe,fe.width,fe.height,0,Ge,Be,fe.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){L&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Fe,et[0].width,et[0].height,fe.depth);for(let ue=0,se=et.length;ue<se;ue++)if(ye=et[ue],_.format!==ei)if(Ge!==null)if(L){if(le)if(_.layerUpdates.size>0){const _e=gd(ye.width,ye.height,_.format,_.type);for(const $e of _.layerUpdates){const vt=ye.data.subarray($e*_e/ye.data.BYTES_PER_ELEMENT,($e+1)*_e/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,$e,ye.width,ye.height,1,Ge,vt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ye.width,ye.height,fe.depth,Ge,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,Fe,ye.width,ye.height,fe.depth,0,ye.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ye.width,ye.height,fe.depth,Ge,Be,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,Fe,ye.width,ye.height,fe.depth,0,Ge,Be,ye.data)}else{L&&de&&t.texStorage2D(i.TEXTURE_2D,be,Fe,et[0].width,et[0].height);for(let ue=0,se=et.length;ue<se;ue++)ye=et[ue],_.format!==ei?Ge!==null?L?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,ye.width,ye.height,Ge,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,Fe,ye.width,ye.height,0,ye.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?le&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ye.width,ye.height,Ge,Be,ye.data):t.texImage2D(i.TEXTURE_2D,ue,Fe,ye.width,ye.height,0,Ge,Be,ye.data)}else if(_.isDataArrayTexture)if(L){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Fe,fe.width,fe.height,fe.depth),le)if(_.layerUpdates.size>0){const ue=gd(fe.width,fe.height,_.format,_.type);for(const se of _.layerUpdates){const _e=fe.data.subarray(se*ue/fe.data.BYTES_PER_ELEMENT,(se+1)*ue/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,fe.width,fe.height,1,Ge,Be,_e)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ge,Be,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,fe.width,fe.height,fe.depth,0,Ge,Be,fe.data);else if(_.isData3DTexture)L?(de&&t.texStorage3D(i.TEXTURE_3D,be,Fe,fe.width,fe.height,fe.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ge,Be,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,fe.width,fe.height,fe.depth,0,Ge,Be,fe.data);else if(_.isFramebufferTexture){if(de)if(L)t.texStorage2D(i.TEXTURE_2D,be,Fe,fe.width,fe.height);else{let ue=fe.width,se=fe.height;for(let _e=0;_e<be;_e++)t.texImage2D(i.TEXTURE_2D,_e,Fe,ue,se,0,Ge,Be,null),ue>>=1,se>>=1}}else if(et.length>0){if(L&&de){const ue=ne(et[0]);t.texStorage2D(i.TEXTURE_2D,be,Fe,ue.width,ue.height)}for(let ue=0,se=et.length;ue<se;ue++)ye=et[ue],L?le&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ge,Be,ye):t.texImage2D(i.TEXTURE_2D,ue,Fe,Ge,Be,ye);_.generateMipmaps=!1}else if(L){if(de){const ue=ne(fe);t.texStorage2D(i.TEXTURE_2D,be,Fe,ue.width,ue.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ge,Be,fe)}else t.texImage2D(i.TEXTURE_2D,0,Fe,Ge,Be,fe);m(_)&&f(J),ve.__version=j.version,_.onUpdate&&_.onUpdate(_)}V.__version=_.version}function z(V,_,U){if(_.image.length!==6)return;const J=ae(V,_),ee=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+U);const j=n.get(ee);if(ee.version!==j.__version||J===!0){t.activeTexture(i.TEXTURE0+U);const ve=pt.getPrimaries(pt.workingColorSpace),pe=_.colorSpace===vs?null:pt.getPrimaries(_.colorSpace),Ne=_.colorSpace===vs||ve===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const Xe=_.isCompressedTexture||_.image[0].isCompressedTexture,fe=_.image[0]&&_.image[0].isDataTexture,Ge=[];for(let se=0;se<6;se++)!Xe&&!fe?Ge[se]=g(_.image[se],!0,s.maxCubemapSize):Ge[se]=fe?_.image[se].image:_.image[se],Ge[se]=ce(_,Ge[se]);const Be=Ge[0],Fe=r.convert(_.format,_.colorSpace),ye=r.convert(_.type),et=Z(_.internalFormat,Fe,ye,_.colorSpace),L=_.isVideoTexture!==!0,de=j.__version===void 0||J===!0,le=ee.dataReady;let be=G(_,Be);te(i.TEXTURE_CUBE_MAP,_);let ue;if(Xe){L&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,et,Be.width,Be.height);for(let se=0;se<6;se++){ue=Ge[se].mipmaps;for(let _e=0;_e<ue.length;_e++){const $e=ue[_e];_.format!==ei?Fe!==null?L?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e,0,0,$e.width,$e.height,Fe,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e,et,$e.width,$e.height,0,$e.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e,0,0,$e.width,$e.height,Fe,ye,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e,et,$e.width,$e.height,0,Fe,ye,$e.data)}}}else{if(ue=_.mipmaps,L&&de){ue.length>0&&be++;const se=ne(Ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,et,se.width,se.height)}for(let se=0;se<6;se++)if(fe){L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ge[se].width,Ge[se].height,Fe,ye,Ge[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,et,Ge[se].width,Ge[se].height,0,Fe,ye,Ge[se].data);for(let _e=0;_e<ue.length;_e++){const vt=ue[_e].image[se].image;L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e+1,0,0,vt.width,vt.height,Fe,ye,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e+1,et,vt.width,vt.height,0,Fe,ye,vt.data)}}else{L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Fe,ye,Ge[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,et,Fe,ye,Ge[se]);for(let _e=0;_e<ue.length;_e++){const $e=ue[_e];L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e+1,0,0,Fe,ye,$e.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e+1,et,Fe,ye,$e.image[se])}}}m(_)&&f(i.TEXTURE_CUBE_MAP),j.__version=ee.version,_.onUpdate&&_.onUpdate(_)}V.__version=_.version}function X(V,_,U,J,ee,j){const ve=r.convert(U.format,U.colorSpace),pe=r.convert(U.type),Ne=Z(U.internalFormat,ve,pe,U.colorSpace),Xe=n.get(_),fe=n.get(U);if(fe.__renderTarget=_,!Xe.__hasExternalTextures){const Ge=Math.max(1,_.width>>j),Be=Math.max(1,_.height>>j);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,j,Ne,Ge,Be,_.depth,0,ve,pe,null):t.texImage2D(ee,j,Ne,Ge,Be,0,ve,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,V),Ae(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ee,fe.__webglTexture,0,D(_)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ee,fe.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(V,_,U){if(i.bindRenderbuffer(i.RENDERBUFFER,V),_.depthBuffer){const J=_.depthTexture,ee=J&&J.isDepthTexture?J.type:null,j=x(_.stencilBuffer,ee),ve=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,D(_),j,_.width,_.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,D(_),j,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,j,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,V)}else{const J=_.textures;for(let ee=0;ee<J.length;ee++){const j=J[ee],ve=r.convert(j.format,j.colorSpace),pe=r.convert(j.type),Ne=Z(j.internalFormat,ve,pe,j.colorSpace);Ae(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,D(_),Ne,_.width,_.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,D(_),Ne,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ze(V,_,U){const J=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,V),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(_.depthTexture);if(ee.__renderTarget=_,(!ee.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),J){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,_.depthTexture.addEventListener("dispose",v)),ee.__webglTexture===void 0){ee.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),te(i.TEXTURE_CUBE_MAP,_.depthTexture);const Xe=r.convert(_.depthTexture.format),fe=r.convert(_.depthTexture.type);let Ge;_.depthTexture.format===os?Ge=i.DEPTH_COMPONENT24:_.depthTexture.format===Ks&&(Ge=i.DEPTH24_STENCIL8);for(let Be=0;Be<6;Be++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ge,_.width,_.height,0,Xe,fe,null)}}else B(_.depthTexture,0);const j=ee.__webglTexture,ve=D(_),pe=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,Ne=_.depthTexture.format===Ks?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===os)Ae(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,pe,j,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,pe,j,0);else if(_.depthTexture.format===Ks)Ae(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,pe,j,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,pe,j,0);else throw new Error("Unknown depthTexture format")}function he(V){const _=n.get(V),U=V.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==V.depthTexture){const J=V.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),J){const ee=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),_.__depthDisposeCallback=ee}_.__boundDepthTexture=J}if(V.depthTexture&&!_.__autoAllocateDepthBuffer)if(U)for(let J=0;J<6;J++)Ze(_.__webglFramebuffer[J],V,J);else{const J=V.texture.mipmaps;J&&J.length>0?Ze(_.__webglFramebuffer[0],V,0):Ze(_.__webglFramebuffer,V,0)}else if(U){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]===void 0)_.__webglDepthbuffer[J]=i.createRenderbuffer(),oe(_.__webglDepthbuffer[J],V,!1);else{const ee=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,j)}}else{const J=V.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),oe(_.__webglDepthbuffer,V,!1);else{const ee=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(V,_,U){const J=n.get(V);_!==void 0&&X(J.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&he(V)}function Ce(V){const _=V.texture,U=n.get(V),J=n.get(_);V.addEventListener("dispose",E);const ee=V.textures,j=V.isWebGLCubeRenderTarget===!0,ve=ee.length>1;if(ve||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=_.version,a.memory.textures++),j){U.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer[pe]=[];for(let Ne=0;Ne<_.mipmaps.length;Ne++)U.__webglFramebuffer[pe][Ne]=i.createFramebuffer()}else U.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer=[];for(let pe=0;pe<_.mipmaps.length;pe++)U.__webglFramebuffer[pe]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(ve)for(let pe=0,Ne=ee.length;pe<Ne;pe++){const Xe=n.get(ee[pe]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(V.samples>0&&Ae(V)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let pe=0;pe<ee.length;pe++){const Ne=ee[pe];U.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[pe]);const Xe=r.convert(Ne.format,Ne.colorSpace),fe=r.convert(Ne.type),Ge=Z(Ne.internalFormat,Xe,fe,Ne.colorSpace,V.isXRRenderTarget===!0),Be=D(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Ge,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,U.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(U.__webglDepthRenderbuffer,V,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),te(i.TEXTURE_CUBE_MAP,_);for(let pe=0;pe<6;pe++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ne=0;Ne<_.mipmaps.length;Ne++)X(U.__webglFramebuffer[pe][Ne],V,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne);else X(U.__webglFramebuffer[pe],V,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(_)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let pe=0,Ne=ee.length;pe<Ne;pe++){const Xe=ee[pe],fe=n.get(Xe);let Ge=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Ge=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ge,fe.__webglTexture),te(Ge,Xe),X(U.__webglFramebuffer,V,Xe,i.COLOR_ATTACHMENT0+pe,Ge,0),m(Xe)&&f(Ge)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(pe=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,J.__webglTexture),te(pe,_),_.mipmaps&&_.mipmaps.length>0)for(let Ne=0;Ne<_.mipmaps.length;Ne++)X(U.__webglFramebuffer[Ne],V,_,i.COLOR_ATTACHMENT0,pe,Ne);else X(U.__webglFramebuffer,V,_,i.COLOR_ATTACHMENT0,pe,0);m(_)&&f(pe),t.unbindTexture()}V.depthBuffer&&he(V)}function Oe(V){const _=V.textures;for(let U=0,J=_.length;U<J;U++){const ee=_[U];if(m(ee)){const j=R(V),ve=n.get(ee).__webglTexture;t.bindTexture(j,ve),f(j),t.unbindTexture()}}}const ie=[],me=[];function Re(V){if(V.samples>0){if(Ae(V)===!1){const _=V.textures,U=V.width,J=V.height;let ee=i.COLOR_BUFFER_BIT;const j=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(V),pe=_.length>1;if(pe)for(let Xe=0;Xe<_.length;Xe++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);const Ne=V.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Xe=0;Xe<_.length;Xe++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Xe]);const fe=n.get(_[Xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,U,J,0,0,U,J,ee,i.NEAREST),A===!0&&(ie.length=0,me.length=0,ie.push(i.COLOR_ATTACHMENT0+Xe),V.depthBuffer&&V.resolveDepthBuffer===!1&&(ie.push(j),me.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,me)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Xe=0;Xe<_.length;Xe++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Xe]);const fe=n.get(_[Xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.TEXTURE_2D,fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&A){const _=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function D(V){return Math.min(s.maxSamples,V.samples)}function Ae(V){const _=n.get(V);return V.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function xe(V){const _=a.render.frame;c.get(V)!==_&&(c.set(V,_),V.update())}function ce(V,_){const U=V.colorSpace,J=V.format,ee=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||U!==vn&&U!==vs&&(pt.getTransfer(U)===kt?(J!==ei||ee!==On)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",U)),_}function ne(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(l.width=V.naturalWidth||V.width,l.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(l.width=V.displayWidth,l.height=V.displayHeight):(l.width=V.width,l.height=V.height),l}this.allocateTextureUnit=S,this.resetTextureUnits=w,this.setTexture2D=B,this.setTexture2DArray=I,this.setTexture3D=q,this.setTextureCube=P,this.rebindTextures=ze,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=X,this.useMultisampledRTT=Ae,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Uk(i,e){function t(n,s=vs){let r;const a=pt.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===ku)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bf)return i.BYTE;if(n===Sf)return i.SHORT;if(n===$a)return i.UNSIGNED_SHORT;if(n===xu)return i.INT;if(n===Di)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===cn)return i.HALF_FLOAT;if(n===Df)return i.ALPHA;if(n===Nf)return i.RGB;if(n===ei)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===Ks)return i.DEPTH_STENCIL;if(n===Ro)return i.RED;if(n===vu)return i.RED_INTEGER;if(n===ir)return i.RG;if(n===Gu)return i.RG_INTEGER;if(n===_u)return i.RGBA_INTEGER;if(n===hA||n===dA||n===fA||n===pA)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hA)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dA)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fA)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pA)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hA)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dA)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fA)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pA)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uc||n===hc||n===dc||n===fc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pc||n===mc||n===gc||n===Rc||n===Zc||n===xc||n===kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pc||n===mc)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rc)return r.COMPRESSED_R11_EAC;if(n===Zc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xc)return r.COMPRESSED_RG11_EAC;if(n===kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mc||n===vc||n===Gc||n===_c||n===Ec||n===yc||n===wc||n===bc||n===Sc||n===Tc||n===Vc||n===Dc||n===Nc||n===Cc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_c)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ec)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===Bc||n===Fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ic)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qc||n===Uc||n===Pc||n===zc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===eo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Pk=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zk=`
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

}`;class Lk{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Xf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Dt({vertexShader:Pk,fragmentShader:zk,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qk extends Ar{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",A=1,l=null,c=null,u=null,h=null,d=null,p=null;const g=typeof XRWebGLBinding<"u",m=new Lk,f={},R=t.getContextAttributes();let Z=null,x=null;const G=[],v=[],E=new ge;let y=null;const k=new yn;k.viewport=new Ct;const M=new yn;M.viewport=new Ct;const b=[k,M],w=new zg;let S=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let z=G[F];return z===void 0&&(z=new yl,G[F]=z),z.getTargetRaySpace()},this.getControllerGrip=function(F){let z=G[F];return z===void 0&&(z=new yl,G[F]=z),z.getGripSpace()},this.getHand=function(F){let z=G[F];return z===void 0&&(z=new yl,G[F]=z),z.getHandSpace()};function B(F){const z=v.indexOf(F.inputSource);if(z===-1)return;const X=G[z];X!==void 0&&(X.update(F.inputSource,F.frame,l||a),X.dispatchEvent({type:F.type,data:F.inputSource}))}function I(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",q);for(let F=0;F<G.length;F++){const z=v[F];z!==null&&(v[F]=null,G[F].disconnect(z))}S=null,C=null,m.reset();for(const F in f)delete f[F];e.setRenderTarget(Z),d=null,h=null,u=null,s=null,x=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(Z=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",I),s.addEventListener("inputsourceschange",q),R.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,oe=null,Ze=null;R.depth&&(Ze=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=R.stencil?Ks:os,oe=R.stencil?eo:Di);const he={colorFormat:t.RGBA8,depthFormat:Ze,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(he),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Sn(h.textureWidth,h.textureHeight,{format:ei,type:On,depthTexture:new ao(h.textureWidth,h.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const X={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Sn(d.framebufferWidth,d.framebufferHeight,{format:ei,type:On,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(A),l=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(F){for(let z=0;z<F.removed.length;z++){const X=F.removed[z],oe=v.indexOf(X);oe>=0&&(v[oe]=null,G[oe].disconnect(X))}for(let z=0;z<F.added.length;z++){const X=F.added[z];let oe=v.indexOf(X);if(oe===-1){for(let he=0;he<G.length;he++)if(he>=v.length){v.push(X),oe=he;break}else if(v[he]===null){v[he]=X,oe=he;break}if(oe===-1)break}const Ze=G[oe];Ze&&Ze.connect(X)}}const P=new N,W=new N;function H(F,z,X){P.setFromMatrixPosition(z.matrixWorld),W.setFromMatrixPosition(X.matrixWorld);const oe=P.distanceTo(W),Ze=z.projectionMatrix.elements,he=X.projectionMatrix.elements,ze=Ze[14]/(Ze[10]-1),Ce=Ze[14]/(Ze[10]+1),Oe=(Ze[9]+1)/Ze[5],ie=(Ze[9]-1)/Ze[5],me=(Ze[8]-1)/Ze[0],Re=(he[8]+1)/he[0],D=ze*me,Ae=ze*Re,xe=oe/(-me+Re),ce=xe*-me;if(z.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(ce),F.translateZ(xe),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),Ze[10]===-1)F.projectionMatrix.copy(z.projectionMatrix),F.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{const ne=ze+xe,V=Ce+xe,_=D-ce,U=Ae+(oe-ce),J=Oe*Ce/V*ne,ee=ie*Ce/V*ne;F.projectionMatrix.makePerspective(_,U,J,ee,ne,V),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function Q(F,z){z===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(z.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let z=F.near,X=F.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(X=m.depthFar)),w.near=M.near=k.near=z,w.far=M.far=k.far=X,(S!==w.near||C!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),S=w.near,C=w.far),w.layers.mask=F.layers.mask|6,k.layers.mask=w.layers.mask&3,M.layers.mask=w.layers.mask&5;const oe=F.parent,Ze=w.cameras;Q(w,oe);for(let he=0;he<Ze.length;he++)Q(Ze[he],oe);Ze.length===2?H(w,k,M):w.projectionMatrix.copy(k.projectionMatrix),te(F,w,oe)};function te(F,z,X){X===null?F.matrix.copy(z.matrixWorld):(F.matrix.copy(X.matrixWorld),F.matrix.invert(),F.matrix.multiply(z.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(z.projectionMatrix),F.projectionMatrixInverse.copy(z.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Yr*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(h===null&&d===null))return A},this.setFoveation=function(F){A=F,h!==null&&(h.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(w)},this.getCameraTexture=function(F){return f[F]};let ae=null;function Ee(F,z){if(c=z.getViewerPose(l||a),p=z,c!==null){const X=c.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let oe=!1;X.length!==w.cameras.length&&(w.cameras.length=0,oe=!0);for(let Ce=0;Ce<X.length;Ce++){const Oe=X[Ce];let ie=null;if(d!==null)ie=d.getViewport(Oe);else{const Re=u.getViewSubImage(h,Oe);ie=Re.viewport,Ce===0&&(e.setRenderTargetTextures(x,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(x))}let me=b[Ce];me===void 0&&(me=new yn,me.layers.enable(Ce),me.viewport=new Ct,b[Ce]=me),me.matrix.fromArray(Oe.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Oe.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(ie.x,ie.y,ie.width,ie.height),Ce===0&&(w.matrix.copy(me.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),oe===!0&&w.cameras.push(me)}const Ze=s.enabledFeatures;if(Ze&&Ze.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const Ce=u.getDepthInformation(X[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,s.renderState)}if(Ze&&Ze.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let Ce=0;Ce<X.length;Ce++){const Oe=X[Ce].camera;if(Oe){let ie=f[Oe];ie||(ie=new Xf,f[Oe]=ie);const me=u.getCameraImage(Oe);ie.sourceTexture=me}}}}for(let X=0;X<G.length;X++){const oe=v[X],Ze=G[X];oe!==null&&Ze!==void 0&&Ze.update(oe,z,l||a)}ae&&ae(F,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),p=null}const ke=new hp;ke.setAnimationLoop(Ee),this.setAnimationLoop=function(F){ae=F},this.dispose=function(){}}}const Ws=new Ni,Ok=new tt;function Wk(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Lf(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,R,Z,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),c(m,f)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&d(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),p(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?A(m,f,R,Z):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Mn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Mn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const R=e.get(f),Z=R.envMap,x=R.envMapRotation;Z&&(m.envMap.value=Z,Ws.copy(x),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,Z.isCubeTexture&&Z.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),m.envMapRotation.value.setFromMatrix4(Ok.makeRotationFromEuler(Ws)),m.flipEnvMap.value=Z.isCubeTexture&&Z.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function A(m,f,R,Z){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*R,m.scale.value=Z*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,R){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Mn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=R.texture,m.transmissionSamplerSize.value.set(R.width,R.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){const R=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(R.matrixWorld),m.nearDistance.value=R.shadow.camera.near,m.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hk(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function A(R,Z){const x=Z.program;n.uniformBlockBinding(R,x)}function l(R,Z){let x=s[R.id];x===void 0&&(p(R),x=c(R),s[R.id]=x,R.addEventListener("dispose",m));const G=Z.program;n.updateUBOMapping(R,G);const v=e.render.frame;r[R.id]!==v&&(h(R),r[R.id]=v)}function c(R){const Z=u();R.__bindingPointIndex=Z;const x=i.createBuffer(),G=R.__size,v=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,G,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,Z,x),x}function u(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(R){const Z=s[R.id],x=R.uniforms,G=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,Z);for(let v=0,E=x.length;v<E;v++){const y=Array.isArray(x[v])?x[v]:[x[v]];for(let k=0,M=y.length;k<M;k++){const b=y[k];if(d(b,v,k,G)===!0){const w=b.__offset,S=Array.isArray(b.value)?b.value:[b.value];let C=0;for(let B=0;B<S.length;B++){const I=S[B],q=g(I);typeof I=="number"||typeof I=="boolean"?(b.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,w+C,b.__data)):I.isMatrix3?(b.__data[0]=I.elements[0],b.__data[1]=I.elements[1],b.__data[2]=I.elements[2],b.__data[3]=0,b.__data[4]=I.elements[3],b.__data[5]=I.elements[4],b.__data[6]=I.elements[5],b.__data[7]=0,b.__data[8]=I.elements[6],b.__data[9]=I.elements[7],b.__data[10]=I.elements[8],b.__data[11]=0):(I.toArray(b.__data,C),C+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,w,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(R,Z,x,G){const v=R.value,E=Z+"_"+x;if(G[E]===void 0)return typeof v=="number"||typeof v=="boolean"?G[E]=v:G[E]=v.clone(),!0;{const y=G[E];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return G[E]=v,!0}else if(y.equals(v)===!1)return y.copy(v),!0}return!1}function p(R){const Z=R.uniforms;let x=0;const G=16;for(let E=0,y=Z.length;E<y;E++){const k=Array.isArray(Z[E])?Z[E]:[Z[E]];for(let M=0,b=k.length;M<b;M++){const w=k[M],S=Array.isArray(w.value)?w.value:[w.value];for(let C=0,B=S.length;C<B;C++){const I=S[C],q=g(I),P=x%G,W=P%q.boundary,H=P+W;x+=W,H!==0&&G-H<q.storage&&(x+=G-H),w.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=x,x+=q.storage}}}const v=x%G;return v>0&&(x+=G-v),R.__size=x,R.__cache={},this}function g(R){const Z={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(Z.boundary=4,Z.storage=4):R.isVector2?(Z.boundary=8,Z.storage=8):R.isVector3||R.isColor?(Z.boundary=16,Z.storage=12):R.isVector4?(Z.boundary=16,Z.storage=16):R.isMatrix3?(Z.boundary=48,Z.storage=48):R.isMatrix4?(Z.boundary=64,Z.storage=64):R.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Le("WebGLRenderer: Unsupported uniform value type.",R),Z}function m(R){const Z=R.target;Z.removeEventListener("dispose",m);const x=a.indexOf(Z.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[Z.id]),delete s[Z.id],delete r[Z.id]}function f(){for(const R in s)i.deleteBuffer(s[R]);a=[],s={},r={}}return{bind:A,update:l,dispose:f}}const Yk=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mi=null;function Xk(){return Mi===null&&(Mi=new oa(Yk,16,16,ir,cn),Mi.name="DFG_LUT",Mi.minFilter=Vt,Mi.magFilter=Vt,Mi.wrapS=$n,Mi.wrapT=$n,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}class Jk{constructor(e={}){const{canvas:t=Ym(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=On}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=d,m=new Set([_u,Gu,vu]),f=new Set([On,Di,$a,eo,ku,Mu]),R=new Uint32Array(4),Z=new Int32Array(4);let x=null,G=null;const v=[],E=[];let y=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const k=this;let M=!1;this._outputColorSpace=en;let b=0,w=0,S=null,C=-1,B=null;const I=new Ct,q=new Ct;let P=null;const W=new Me(0);let H=0,Q=t.width,te=t.height,ae=1,Ee=null,ke=null;const F=new Ct(0,0,Q,te),z=new Ct(0,0,Q,te);let X=!1;const oe=new Cu;let Ze=!1,he=!1;const ze=new tt,Ce=new N,Oe=new Ct,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let me=!1;function Re(){return S===null?ae:1}let D=n;function Ae(T,O){return t.getContext(T,O)}try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:A,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${du}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",Gt,!1),D===null){const O="webgl2";if(D=Ae(O,T),D===null)throw Ae(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw je("WebGLRenderer: "+T.message),T}let xe,ce,ne,V,_,U,J,ee,j,ve,pe,Ne,Xe,fe,Ge,Be,Fe,ye,et,L,de,le,be,ue;function se(){xe=new X1(D),xe.init(),le=new Uk(D,xe),ce=new U1(D,xe,e,le),ne=new Fk(D,xe),ce.reversedDepthBuffer&&h&&ne.buffers.depth.setReversed(!0),V=new K1(D),_=new vk,U=new qk(D,xe,ne,_,ce,le,V),J=new z1(k),ee=new Y1(k),j=new nR(D),be=new F1(D,j),ve=new J1(D,j,V,be),pe=new ex(D,ve,j,V),et=new $1(D,ce,U),Be=new P1(_),Ne=new Mk(k,J,ee,xe,ce,be,Be),Xe=new Wk(k,_),fe=new _k,Ge=new Tk(xe),ye=new B1(k,J,ee,ne,pe,p,A),Fe=new Ik(k,pe,ce),ue=new Hk(D,V,ce,ne),L=new q1(D,xe,V),de=new j1(D,xe,V),V.programs=Ne.programs,k.capabilities=ce,k.extensions=xe,k.properties=_,k.renderLists=fe,k.shadowMap=Fe,k.state=ne,k.info=V}se(),g!==On&&(y=new nx(g,t.width,t.height,s,r));const _e=new Qk(k,D);this.xr=_e,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=xe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=xe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(T){T!==void 0&&(ae=T,this.setSize(Q,te,!1))},this.getSize=function(T){return T.set(Q,te)},this.setSize=function(T,O,$=!0){if(_e.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=T,te=O,t.width=Math.floor(T*ae),t.height=Math.floor(O*ae),$===!0&&(t.style.width=T+"px",t.style.height=O+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Q*ae,te*ae).floor()},this.setDrawingBufferSize=function(T,O,$){Q=T,te=O,ae=$,t.width=Math.floor(T*$),t.height=Math.floor(O*$),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(g===On){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(F)},this.setViewport=function(T,O,$,K){T.isVector4?F.set(T.x,T.y,T.z,T.w):F.set(T,O,$,K),ne.viewport(I.copy(F).multiplyScalar(ae).round())},this.getScissor=function(T){return T.copy(z)},this.setScissor=function(T,O,$,K){T.isVector4?z.set(T.x,T.y,T.z,T.w):z.set(T,O,$,K),ne.scissor(q.copy(z).multiplyScalar(ae).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(T){ne.setScissorTest(X=T)},this.setOpaqueSort=function(T){Ee=T},this.setTransparentSort=function(T){ke=T},this.getClearColor=function(T){return T.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,$=!0){let K=0;if(T){let Y=!1;if(S!==null){const Te=S.texture.format;Y=m.has(Te)}if(Y){const Te=S.texture.type,Ie=f.has(Te),De=ye.getClearColor(),qe=ye.getClearAlpha(),Qe=De.r,Ke=De.g,We=De.b;Ie?(R[0]=Qe,R[1]=Ke,R[2]=We,R[3]=qe,D.clearBufferuiv(D.COLOR,0,R)):(Z[0]=Qe,Z[1]=Ke,Z[2]=We,Z[3]=qe,D.clearBufferiv(D.COLOR,0,Z))}else K|=D.COLOR_BUFFER_BIT}O&&(K|=D.DEPTH_BUFFER_BIT),$&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",Gt,!1),ye.dispose(),fe.dispose(),Ge.dispose(),_.dispose(),J.dispose(),ee.dispose(),pe.dispose(),be.dispose(),ue.dispose(),Ne.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",mh),_e.removeEventListener("sessionend",gh),qs.stop()};function $e(T){T.preventDefault(),_A("WebGLRenderer: Context Lost."),M=!0}function vt(){_A("WebGLRenderer: Context Restored."),M=!1;const T=V.autoReset,O=Fe.enabled,$=Fe.autoUpdate,K=Fe.needsUpdate,Y=Fe.type;se(),V.autoReset=T,Fe.enabled=O,Fe.autoUpdate=$,Fe.needsUpdate=K,Fe.type=Y}function Gt(T){je("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ki(T){const O=T.target;O.removeEventListener("dispose",ki),zi(O)}function zi(T){nm(T),_.remove(T)}function nm(T){const O=_.get(T).programs;O!==void 0&&(O.forEach(function($){Ne.releaseProgram($)}),T.isShaderMaterial&&Ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,$,K,Y,Te){O===null&&(O=ie);const Ie=Y.isMesh&&Y.matrixWorld.determinant()<0,De=sm(T,O,$,K,Y);ne.setMaterial(K,Ie);let qe=$.index,Qe=1;if(K.wireframe===!0){if(qe=ve.getWireframeAttribute($),qe===void 0)return;Qe=2}const Ke=$.drawRange,We=$.attributes.position;let ut=Ke.start*Qe,wt=(Ke.start+Ke.count)*Qe;Te!==null&&(ut=Math.max(ut,Te.start*Qe),wt=Math.min(wt,(Te.start+Te.count)*Qe)),qe!==null?(ut=Math.max(ut,0),wt=Math.min(wt,qe.count)):We!=null&&(ut=Math.max(ut,0),wt=Math.min(wt,We.count));const Qt=wt-ut;if(Qt<0||Qt===1/0)return;be.setup(Y,K,De,$,qe);let Ot,bt=L;if(qe!==null&&(Ot=j.get(qe),bt=de,bt.setIndex(Ot)),Y.isMesh)K.wireframe===!0?(ne.setLineWidth(K.wireframeLinewidth*Re()),bt.setMode(D.LINES)):bt.setMode(D.TRIANGLES);else if(Y.isLine){let He=K.linewidth;He===void 0&&(He=1),ne.setLineWidth(He*Re()),Y.isLineSegments?bt.setMode(D.LINES):Y.isLineLoop?bt.setMode(D.LINE_LOOP):bt.setMode(D.LINE_STRIP)}else Y.isPoints?bt.setMode(D.POINTS):Y.isSprite&&bt.setMode(D.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)so("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))bt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const He=Y._multiDrawStarts,_t=Y._multiDrawCounts,gt=Y._multiDrawCount,qn=qe?j.get(qe).bytesPerElement:1,hr=_.get(K).currentProgram.getUniforms();for(let Un=0;Un<gt;Un++)hr.setValue(D,"_gl_DrawID",Un),bt.render(He[Un]/qn,_t[Un])}else if(Y.isInstancedMesh)bt.renderInstances(ut,Qt,Y.count);else if($.isInstancedBufferGeometry){const He=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,_t=Math.min($.instanceCount,He);bt.renderInstances(ut,Qt,_t)}else bt.render(ut,Qt)};function ph(T,O,$){T.transparent===!0&&T.side===Ht&&T.forceSinglePass===!1?(T.side=Mn,T.needsUpdate=!0,_o(T,O,$),T.side=rs,T.needsUpdate=!0,_o(T,O,$),T.side=Ht):_o(T,O,$)}this.compile=function(T,O,$=null){$===null&&($=T),G=Ge.get($),G.init(O),E.push(G),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(G.pushLight(Y),Y.castShadow&&G.pushShadow(Y))}),T!==$&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(G.pushLight(Y),Y.castShadow&&G.pushShadow(Y))}),G.setupLights();const K=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Te=Y.material;if(Te)if(Array.isArray(Te))for(let Ie=0;Ie<Te.length;Ie++){const De=Te[Ie];ph(De,$,Y),K.add(De)}else ph(Te,$,Y),K.add(Te)}),G=E.pop(),K},this.compileAsync=function(T,O,$=null){const K=this.compile(T,O,$);return new Promise(Y=>{function Te(){if(K.forEach(function(Ie){_.get(Ie).currentProgram.isReady()&&K.delete(Ie)}),K.size===0){Y(T);return}setTimeout(Te,10)}xe.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let il=null;function im(T){il&&il(T)}function mh(){qs.stop()}function gh(){qs.start()}const qs=new hp;qs.setAnimationLoop(im),typeof self<"u"&&qs.setContext(self),this.setAnimationLoop=function(T){il=T,_e.setAnimationLoop(T),T===null?qs.stop():qs.start()},_e.addEventListener("sessionstart",mh),_e.addEventListener("sessionend",gh),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;const $=_e.enabled===!0&&_e.isPresenting===!0,K=y!==null&&(S===null||$)&&y.begin(k,S);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(O),O=_e.getCamera()),T.isScene===!0&&T.onBeforeRender(k,T,O,S),G=Ge.get(T,E.length),G.init(O),E.push(G),ze.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),oe.setFromProjectionMatrix(ze,yi,O.reversedDepth),he=this.localClippingEnabled,Ze=Be.init(this.clippingPlanes,he),x=fe.get(T,v.length),x.init(),v.push(x),_e.enabled===!0&&_e.isPresenting===!0){const Ie=k.xr.getDepthSensingMesh();Ie!==null&&sl(Ie,O,-1/0,k.sortObjects)}sl(T,O,0,k.sortObjects),x.finish(),k.sortObjects===!0&&x.sort(Ee,ke),me=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,me&&ye.addToRenderList(x,T),this.info.render.frame++,Ze===!0&&Be.beginShadows();const Y=G.state.shadowsArray;if(Fe.render(Y,T,O),Ze===!0&&Be.endShadows(),this.info.autoReset===!0&&this.info.reset(),(K&&y.hasRenderPass())===!1){const Ie=x.opaque,De=x.transmissive;if(G.setupLights(),O.isArrayCamera){const qe=O.cameras;if(De.length>0)for(let Qe=0,Ke=qe.length;Qe<Ke;Qe++){const We=qe[Qe];Zh(Ie,De,T,We)}me&&ye.render(T);for(let Qe=0,Ke=qe.length;Qe<Ke;Qe++){const We=qe[Qe];Rh(x,T,We,We.viewport)}}else De.length>0&&Zh(Ie,De,T,O),me&&ye.render(T),Rh(x,T,O)}S!==null&&w===0&&(U.updateMultisampleRenderTarget(S),U.updateRenderTargetMipmap(S)),K&&y.end(k),T.isScene===!0&&T.onAfterRender(k,T,O),be.resetDefaultState(),C=-1,B=null,E.pop(),E.length>0?(G=E[E.length-1],Ze===!0&&Be.setGlobalState(k.clippingPlanes,G.state.camera)):G=null,v.pop(),v.length>0?x=v[v.length-1]:x=null};function sl(T,O,$,K){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)G.pushLight(T),T.castShadow&&G.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||oe.intersectsSprite(T)){K&&Oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ze);const Ie=pe.update(T),De=T.material;De.visible&&x.push(T,Ie,De,$,Oe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||oe.intersectsObject(T))){const Ie=pe.update(T),De=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Oe.copy(T.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Oe.copy(Ie.boundingSphere.center)),Oe.applyMatrix4(T.matrixWorld).applyMatrix4(ze)),Array.isArray(De)){const qe=Ie.groups;for(let Qe=0,Ke=qe.length;Qe<Ke;Qe++){const We=qe[Qe],ut=De[We.materialIndex];ut&&ut.visible&&x.push(T,Ie,ut,$,Oe.z,We)}}else De.visible&&x.push(T,Ie,De,$,Oe.z,null)}}const Te=T.children;for(let Ie=0,De=Te.length;Ie<De;Ie++)sl(Te[Ie],O,$,K)}function Rh(T,O,$,K){const{opaque:Y,transmissive:Te,transparent:Ie}=T;G.setupLightsView($),Ze===!0&&Be.setGlobalState(k.clippingPlanes,$),K&&ne.viewport(I.copy(K)),Y.length>0&&Go(Y,O,$),Te.length>0&&Go(Te,O,$),Ie.length>0&&Go(Ie,O,$),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Zh(T,O,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(G.state.transmissionRenderTarget[K.id]===void 0){const ut=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");G.state.transmissionRenderTarget[K.id]=new Sn(1,1,{generateMipmaps:!0,type:ut?cn:On,minFilter:fi,samples:ce.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const Te=G.state.transmissionRenderTarget[K.id],Ie=K.viewport||I;Te.setSize(Ie.z*k.transmissionResolutionScale,Ie.w*k.transmissionResolutionScale);const De=k.getRenderTarget(),qe=k.getActiveCubeFace(),Qe=k.getActiveMipmapLevel();k.setRenderTarget(Te),k.getClearColor(W),H=k.getClearAlpha(),H<1&&k.setClearColor(16777215,.5),k.clear(),me&&ye.render($);const Ke=k.toneMapping;k.toneMapping=Si;const We=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),G.setupLightsView(K),Ze===!0&&Be.setGlobalState(k.clippingPlanes,K),Go(T,$,K),U.updateMultisampleRenderTarget(Te),U.updateRenderTargetMipmap(Te),xe.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let wt=0,Qt=O.length;wt<Qt;wt++){const Ot=O[wt],{object:bt,geometry:He,material:_t,group:gt}=Ot;if(_t.side===Ht&&bt.layers.test(K.layers)){const qn=_t.side;_t.side=Mn,_t.needsUpdate=!0,xh(bt,$,K,He,_t,gt),_t.side=qn,_t.needsUpdate=!0,ut=!0}}ut===!0&&(U.updateMultisampleRenderTarget(Te),U.updateRenderTargetMipmap(Te))}k.setRenderTarget(De,qe,Qe),k.setClearColor(W,H),We!==void 0&&(K.viewport=We),k.toneMapping=Ke}function Go(T,O,$){const K=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,Te=T.length;Y<Te;Y++){const Ie=T[Y],{object:De,geometry:qe,group:Qe}=Ie;let Ke=Ie.material;Ke.allowOverride===!0&&K!==null&&(Ke=K),De.layers.test($.layers)&&xh(De,O,$,qe,Ke,Qe)}}function xh(T,O,$,K,Y,Te){T.onBeforeRender(k,O,$,K,Y,Te),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(k,O,$,K,T,Te),Y.transparent===!0&&Y.side===Ht&&Y.forceSinglePass===!1?(Y.side=Mn,Y.needsUpdate=!0,k.renderBufferDirect($,O,K,Y,T,Te),Y.side=rs,Y.needsUpdate=!0,k.renderBufferDirect($,O,K,Y,T,Te),Y.side=Ht):k.renderBufferDirect($,O,K,Y,T,Te),T.onAfterRender(k,O,$,K,Y,Te)}function _o(T,O,$){O.isScene!==!0&&(O=ie);const K=_.get(T),Y=G.state.lights,Te=G.state.shadowsArray,Ie=Y.state.version,De=Ne.getParameters(T,Y.state,Te,O,$),qe=Ne.getProgramCacheKey(De);let Qe=K.programs;K.environment=T.isMeshStandardMaterial?O.environment:null,K.fog=O.fog,K.envMap=(T.isMeshStandardMaterial?ee:J).get(T.envMap||K.environment),K.envMapRotation=K.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Qe===void 0&&(T.addEventListener("dispose",ki),Qe=new Map,K.programs=Qe);let Ke=Qe.get(qe);if(Ke!==void 0){if(K.currentProgram===Ke&&K.lightsStateVersion===Ie)return Mh(T,De),Ke}else De.uniforms=Ne.getUniforms(T),T.onBeforeCompile(De,k),Ke=Ne.acquireProgram(De,qe),Qe.set(qe,Ke),K.uniforms=De.uniforms;const We=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(We.clippingPlanes=Be.uniform),Mh(T,De),K.needsLights=am(T),K.lightsStateVersion=Ie,K.needsLights&&(We.ambientLightColor.value=Y.state.ambient,We.lightProbe.value=Y.state.probe,We.directionalLights.value=Y.state.directional,We.directionalLightShadows.value=Y.state.directionalShadow,We.spotLights.value=Y.state.spot,We.spotLightShadows.value=Y.state.spotShadow,We.rectAreaLights.value=Y.state.rectArea,We.ltc_1.value=Y.state.rectAreaLTC1,We.ltc_2.value=Y.state.rectAreaLTC2,We.pointLights.value=Y.state.point,We.pointLightShadows.value=Y.state.pointShadow,We.hemisphereLights.value=Y.state.hemi,We.directionalShadowMap.value=Y.state.directionalShadowMap,We.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,We.spotShadowMap.value=Y.state.spotShadowMap,We.spotLightMatrix.value=Y.state.spotLightMatrix,We.spotLightMap.value=Y.state.spotLightMap,We.pointShadowMap.value=Y.state.pointShadowMap,We.pointShadowMatrix.value=Y.state.pointShadowMatrix),K.currentProgram=Ke,K.uniformsList=null,Ke}function kh(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=mA.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Mh(T,O){const $=_.get(T);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function sm(T,O,$,K,Y){O.isScene!==!0&&(O=ie),U.resetTextureUnits();const Te=O.fog,Ie=K.isMeshStandardMaterial?O.environment:null,De=S===null?k.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:vn,qe=(K.isMeshStandardMaterial?ee:J).get(K.envMap||Ie),Qe=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ke=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),We=!!$.morphAttributes.position,ut=!!$.morphAttributes.normal,wt=!!$.morphAttributes.color;let Qt=Si;K.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Qt=k.toneMapping);const Ot=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,bt=Ot!==void 0?Ot.length:0,He=_.get(K),_t=G.state.lights;if(Ze===!0&&(he===!0||T!==B)){const Gn=T===B&&K.id===C;Be.setState(K,T,Gn)}let gt=!1;K.version===He.__version?(He.needsLights&&He.lightsStateVersion!==_t.state.version||He.outputColorSpace!==De||Y.isBatchedMesh&&He.batching===!1||!Y.isBatchedMesh&&He.batching===!0||Y.isBatchedMesh&&He.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&He.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&He.instancing===!1||!Y.isInstancedMesh&&He.instancing===!0||Y.isSkinnedMesh&&He.skinning===!1||!Y.isSkinnedMesh&&He.skinning===!0||Y.isInstancedMesh&&He.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&He.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&He.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&He.instancingMorph===!1&&Y.morphTexture!==null||He.envMap!==qe||K.fog===!0&&He.fog!==Te||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Be.numPlanes||He.numIntersection!==Be.numIntersection)||He.vertexAlphas!==Qe||He.vertexTangents!==Ke||He.morphTargets!==We||He.morphNormals!==ut||He.morphColors!==wt||He.toneMapping!==Qt||He.morphTargetsCount!==bt)&&(gt=!0):(gt=!0,He.__version=K.version);let qn=He.currentProgram;gt===!0&&(qn=_o(K,O,Y));let hr=!1,Un=!1,ma=!1;const Nt=qn.getUniforms(),Vn=He.uniforms;if(ne.useProgram(qn.program)&&(hr=!0,Un=!0,ma=!0),K.id!==C&&(C=K.id,Un=!0),hr||B!==T){ne.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Nt.setValue(D,"projectionMatrix",T.projectionMatrix),Nt.setValue(D,"viewMatrix",T.matrixWorldInverse);const Dn=Nt.map.cameraPosition;Dn!==void 0&&Dn.setValue(D,Ce.setFromMatrixPosition(T.matrixWorld)),ce.logarithmicDepthBuffer&&Nt.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Nt.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),B!==T&&(B=T,Un=!0,ma=!0)}if(He.needsLights&&(_t.state.directionalShadowMap.length>0&&Nt.setValue(D,"directionalShadowMap",_t.state.directionalShadowMap,U),_t.state.spotShadowMap.length>0&&Nt.setValue(D,"spotShadowMap",_t.state.spotShadowMap,U),_t.state.pointShadowMap.length>0&&Nt.setValue(D,"pointShadowMap",_t.state.pointShadowMap,U)),Y.isSkinnedMesh){Nt.setOptional(D,Y,"bindMatrix"),Nt.setOptional(D,Y,"bindMatrixInverse");const Gn=Y.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),Nt.setValue(D,"boneTexture",Gn.boneTexture,U))}Y.isBatchedMesh&&(Nt.setOptional(D,Y,"batchingTexture"),Nt.setValue(D,"batchingTexture",Y._matricesTexture,U),Nt.setOptional(D,Y,"batchingIdTexture"),Nt.setValue(D,"batchingIdTexture",Y._indirectTexture,U),Nt.setOptional(D,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Nt.setValue(D,"batchingColorTexture",Y._colorsTexture,U));const Yn=$.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&et.update(Y,$,qn),(Un||He.receiveShadow!==Y.receiveShadow)&&(He.receiveShadow=Y.receiveShadow,Nt.setValue(D,"receiveShadow",Y.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Vn.envMap.value=qe,Vn.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&O.environment!==null&&(Vn.envMapIntensity.value=O.environmentIntensity),Vn.dfgLUT!==void 0&&(Vn.dfgLUT.value=Xk()),Un&&(Nt.setValue(D,"toneMappingExposure",k.toneMappingExposure),He.needsLights&&rm(Vn,ma),Te&&K.fog===!0&&Xe.refreshFogUniforms(Vn,Te),Xe.refreshMaterialUniforms(Vn,K,ae,te,G.state.transmissionRenderTarget[T.id]),mA.upload(D,kh(He),Vn,U)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(mA.upload(D,kh(He),Vn,U),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Nt.setValue(D,"center",Y.center),Nt.setValue(D,"modelViewMatrix",Y.modelViewMatrix),Nt.setValue(D,"normalMatrix",Y.normalMatrix),Nt.setValue(D,"modelMatrix",Y.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Gn=K.uniformsGroups;for(let Dn=0,rl=Gn.length;Dn<rl;Dn++){const Us=Gn[Dn];ue.update(Us,qn),ue.bind(Us,qn)}}return qn}function rm(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function am(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(T,O,$){const K=_.get(T);K.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),_.get(T.texture).__webglTexture=O,_.get(T.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:$,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){const $=_.get(T);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0};const om=D.createFramebuffer();this.setRenderTarget=function(T,O=0,$=0){S=T,b=O,w=$;let K=null,Y=!1,Te=!1;if(T){const De=_.get(T);if(De.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer(D.FRAMEBUFFER,De.__webglFramebuffer),I.copy(T.viewport),q.copy(T.scissor),P=T.scissorTest,ne.viewport(I),ne.scissor(q),ne.setScissorTest(P),C=-1;return}else if(De.__webglFramebuffer===void 0)U.setupRenderTarget(T);else if(De.__hasExternalTextures)U.rebindTextures(T,_.get(T.texture).__webglTexture,_.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ke=T.depthTexture;if(De.__boundDepthTexture!==Ke){if(Ke!==null&&_.has(Ke)&&(T.width!==Ke.image.width||T.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(T)}}const qe=T.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Te=!0);const Qe=_.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Qe[O])?K=Qe[O][$]:K=Qe[O],Y=!0):T.samples>0&&U.useMultisampledRTT(T)===!1?K=_.get(T).__webglMultisampledFramebuffer:Array.isArray(Qe)?K=Qe[$]:K=Qe,I.copy(T.viewport),q.copy(T.scissor),P=T.scissorTest}else I.copy(F).multiplyScalar(ae).floor(),q.copy(z).multiplyScalar(ae).floor(),P=X;if($!==0&&(K=om),ne.bindFramebuffer(D.FRAMEBUFFER,K)&&ne.drawBuffers(T,K),ne.viewport(I),ne.scissor(q),ne.setScissorTest(P),Y){const De=_.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,De.__webglTexture,$)}else if(Te){const De=O;for(let qe=0;qe<T.textures.length;qe++){const Qe=_.get(T.textures[qe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+qe,Qe.__webglTexture,$,De)}}else if(T!==null&&$!==0){const De=_.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,De.__webglTexture,$)}C=-1},this.readRenderTargetPixels=function(T,O,$,K,Y,Te,Ie,De=0){if(!(T&&T.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=_.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(qe=qe[Ie]),qe){ne.bindFramebuffer(D.FRAMEBUFFER,qe);try{const Qe=T.textures[De],Ke=Qe.format,We=Qe.type;if(!ce.textureFormatReadable(Ke)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ce.textureTypeReadable(We)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-K&&$>=0&&$<=T.height-Y&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+De),D.readPixels(O,$,K,Y,le.convert(Ke),le.convert(We),Te))}finally{const Qe=S!==null?_.get(S).__webglFramebuffer:null;ne.bindFramebuffer(D.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(T,O,$,K,Y,Te,Ie,De=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=_.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(qe=qe[Ie]),qe)if(O>=0&&O<=T.width-K&&$>=0&&$<=T.height-Y){ne.bindFramebuffer(D.FRAMEBUFFER,qe);const Qe=T.textures[De],Ke=Qe.format,We=Qe.type;if(!ce.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ut),D.bufferData(D.PIXEL_PACK_BUFFER,Te.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+De),D.readPixels(O,$,K,Y,le.convert(Ke),le.convert(We),0);const wt=S!==null?_.get(S).__webglFramebuffer:null;ne.bindFramebuffer(D.FRAMEBUFFER,wt);const Qt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Xm(D,Qt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ut),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Te),D.deleteBuffer(ut),D.deleteSync(Qt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,$=0){const K=Math.pow(2,-$),Y=Math.floor(T.image.width*K),Te=Math.floor(T.image.height*K),Ie=O!==null?O.x:0,De=O!==null?O.y:0;U.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,Ie,De,Y,Te),ne.unbindTexture()};const Am=D.createFramebuffer(),lm=D.createFramebuffer();this.copyTextureToTexture=function(T,O,$=null,K=null,Y=0,Te=null){Te===null&&(Y!==0?(so("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=Y,Y=0):Te=0);let Ie,De,qe,Qe,Ke,We,ut,wt,Qt;const Ot=T.isCompressedTexture?T.mipmaps[Te]:T.image;if($!==null)Ie=$.max.x-$.min.x,De=$.max.y-$.min.y,qe=$.isBox3?$.max.z-$.min.z:1,Qe=$.min.x,Ke=$.min.y,We=$.isBox3?$.min.z:0;else{const Yn=Math.pow(2,-Y);Ie=Math.floor(Ot.width*Yn),De=Math.floor(Ot.height*Yn),T.isDataArrayTexture?qe=Ot.depth:T.isData3DTexture?qe=Math.floor(Ot.depth*Yn):qe=1,Qe=0,Ke=0,We=0}K!==null?(ut=K.x,wt=K.y,Qt=K.z):(ut=0,wt=0,Qt=0);const bt=le.convert(O.format),He=le.convert(O.type);let _t;O.isData3DTexture?(U.setTexture3D(O,0),_t=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(U.setTexture2DArray(O,0),_t=D.TEXTURE_2D_ARRAY):(U.setTexture2D(O,0),_t=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);const gt=D.getParameter(D.UNPACK_ROW_LENGTH),qn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),hr=D.getParameter(D.UNPACK_SKIP_PIXELS),Un=D.getParameter(D.UNPACK_SKIP_ROWS),ma=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ot.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ot.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Qe),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ke),D.pixelStorei(D.UNPACK_SKIP_IMAGES,We);const Nt=T.isDataArrayTexture||T.isData3DTexture,Vn=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const Yn=_.get(T),Gn=_.get(O),Dn=_.get(Yn.__renderTarget),rl=_.get(Gn.__renderTarget);ne.bindFramebuffer(D.READ_FRAMEBUFFER,Dn.__webglFramebuffer),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,rl.__webglFramebuffer);for(let Us=0;Us<qe;Us++)Nt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_.get(T).__webglTexture,Y,We+Us),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_.get(O).__webglTexture,Te,Qt+Us)),D.blitFramebuffer(Qe,Ke,Ie,De,ut,wt,Ie,De,D.DEPTH_BUFFER_BIT,D.NEAREST);ne.bindFramebuffer(D.READ_FRAMEBUFFER,null),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||_.has(T)){const Yn=_.get(T),Gn=_.get(O);ne.bindFramebuffer(D.READ_FRAMEBUFFER,Am),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,lm);for(let Dn=0;Dn<qe;Dn++)Nt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Yn.__webglTexture,Y,We+Dn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Yn.__webglTexture,Y),Vn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Gn.__webglTexture,Te,Qt+Dn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Gn.__webglTexture,Te),Y!==0?D.blitFramebuffer(Qe,Ke,Ie,De,ut,wt,Ie,De,D.COLOR_BUFFER_BIT,D.NEAREST):Vn?D.copyTexSubImage3D(_t,Te,ut,wt,Qt+Dn,Qe,Ke,Ie,De):D.copyTexSubImage2D(_t,Te,ut,wt,Qe,Ke,Ie,De);ne.bindFramebuffer(D.READ_FRAMEBUFFER,null),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Vn?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(_t,Te,ut,wt,Qt,Ie,De,qe,bt,He,Ot.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(_t,Te,ut,wt,Qt,Ie,De,qe,bt,Ot.data):D.texSubImage3D(_t,Te,ut,wt,Qt,Ie,De,qe,bt,He,Ot):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Te,ut,wt,Ie,De,bt,He,Ot.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Te,ut,wt,Ot.width,Ot.height,bt,Ot.data):D.texSubImage2D(D.TEXTURE_2D,Te,ut,wt,Ie,De,bt,He,Ot);D.pixelStorei(D.UNPACK_ROW_LENGTH,gt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,qn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,hr),D.pixelStorei(D.UNPACK_SKIP_ROWS,Un),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ma),Te===0&&O.generateMipmaps&&D.generateMipmap(_t),ne.unbindTexture()},this.initRenderTarget=function(T){_.get(T).__webglFramebuffer===void 0&&U.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?U.setTextureCube(T,0):T.isData3DTexture?U.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?U.setTexture2DArray(T,0):U.setTexture2D(T,0),ne.unbindTexture()},this.resetState=function(){b=0,w=0,S=null,ne.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}function jk(){const i=[],e=[],t=[];function n(a,o,A,l,c,u){i.push(a,o,A),e.push(l,c,u)}let s=0;for(const[a,o,A,l,c,u]of[[-.077,.009,0,.84,.19,.012],[-.044,.049,0,1.35,.46,.029],[.012,.068,0,1.68,.81,.087],[.057,.056,.004,1.72,.96,.22],[.094,.029,.013,1.82,1.08,.29],[.135,.002,.039,2.02,1.26,.42]]){for(let h=0;h<12;h++){const d=h*Math.PI/6;if(n(A+Math.sin(d)*o,a,Math.cos(d)*o,l,c,u),s){const p=s+h,g=s+(h+1)%12;t.push(p-12,g-12,g,g,p,p-12)}}s+=12}for(let a=0;a<6;a++){const o=a*Math.PI/3,A=Math.sin(o),l=Math.cos(o),c=a%2;for(let u=0;u<=6;u++){const h=u/6,d=Math.sin(h*Math.PI)**.73;for(let p=-2;p<=2;p++){const g=p*.5,m=Math.abs(g),f=.055*g*d,R=.016+(.146-.038*c)*h,Z=-.098+(.142+.047*c)*h-.039*d+.017*d*m,x=1-.37*m+.19*(p===0);n(A*R+l*f,Z,l*R-A*f,(.67+.87*h)*x,(.13+.61*h)*x,.012+.092*h*h),u&&p>-2&&t.push(s-6,s-5,s,s,s-1,s-6),s++}}}const r=new ct;return r.setAttribute("position",new Pe(i,3)),r.setAttribute("color",new Pe(e,3)),r.setIndex(t),r.computeVertexNormals(),r}function Kk(i,e){const t=new LA;t.setAttribute("position",new Pe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,2,3,0]),t.instanceCount=0;function n(c,u){const h=new Ci(new Float32Array(e*u),u);return h.setUsage(vA),t.setAttribute(c,h),h}const s=n("centre",3),r=n("tint",4),a=n("form",3),o=new Dt({transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec3 centre;
      attribute vec4 tint;
      attribute vec3 form;
      varying vec2 st;
      varying vec4 shade;
      varying float kind;
      void main(){
        vec4 mv=modelViewMatrix*vec4(centre,1.);
        float c=cos(form.y),s=sin(form.y);
        mv.xy+=mat2(c,s,-s,c)*position.xy*form.x;
        st=position.xy;kind=form.z;shade=tint;
        gl_Position=projectionMatrix*mv;
      }
    `,fragmentShader:`
      varying vec2 st;
      varying vec4 shade;
      varying float kind;
      void main(){
        vec2 p=abs(st);
        float r=dot(p,p);
        float fade=max(0.,1.-r);
        float opacity;
        if(kind<.5){
          opacity=fade*fade*exp(-1.42*r);
        }else if(kind<1.5){
          float star=sqrt(p.x)+sqrt(.77*p.y);
          opacity=.22*fade*fade+.78*(1.-smoothstep(.73,1.07,star));
        }else{
          opacity=1.-smoothstep(.65,1.,3.15*p.x+p.y*p.y);
        }
        gl_FragColor=vec4(shade.rgb,shade.a*opacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),A=new Ue(t,o);A.name="Pollen and footfalls",A.frustumCulled=!1,A.visible=!1,A.raycast=()=>{},i.add(A);let l=0;return{put(c,u,h,d,p,g,m,f,R,Z){l>=e||Z<.004||(s.setXYZ(l,c,u,h),r.setXYZW(l,m,f,R,Z),a.setXYZ(l,d,p,g),l++)},flush(){A.visible=l>0,t.instanceCount=l,l&&(s.needsUpdate=r.needsUpdate=a.needsUpdate=!0),l=0}}}const $k=nt.clamp,Ud=[[[.26,.36,.064],[.71,.57,.17],[.49,.56,.12]],[[.49,.91,.85],[.31,.78,.84],[.91,.77,.42]],[[1.41,.32,.038],[1.05,.49,.136],[.51,.22,.092]]];function eM(i,e,t){const n=jk(),s=new Bt({vertexColors:!0,side:Ht});for(const f of e)f.geometry=n,f.material=s;const r=Array.from({length:6},()=>({start:new N,age:1})),a=Array.from({length:8},()=>({start:new N,age:1})),{put:o,flush:A}=Kk(i,e.length*4+r.length*14+a.length*5),l=new N;let c,u=0,h=0,d=0;function p(f){const R=r[u++%r.length];R.start.copy(f),R.age=0}function g(f=0){const R=a[h++%a.length],Z=t.rotation.y,x=h%2?.132:-.132;R.start.copy(t.position),R.start.x+=Math.cos(Z)*x-.047*Math.sin(Z),R.start.z-=Math.sin(Z)*x+.047*Math.cos(Z),R.level=f,R.phase=h*2.4,R.yaw=Z,R.age=0}function m(f,R,Z="high",x=!1){if(x||f<=0){for(const y of r)y.age=1;for(const y of a)y.age=1;if(x){A();return}}f>0&&(d=R*.001);const G=Z==="low",v=Z==="high";for(let y=0;y<e.length;y++){const k=e[y];if(!k.visible)continue;const M=k.position,b=d+y*2.4,w=M.distanceToSquared(t.position);if(w>260)continue;const S=.5+.5*Math.sin(b*2.31);o(M.x,M.y,M.z,.4+.033*S,0,0,1.63,.73,.089,.3+.083*S);const C=G||w>108?1:v?3:2;for(let B=0;B<C;B++){const I=b*(.94+.17*B)+B*2.46,q=.133+.045*(1+Math.sin(I)),P=.5+.5*Math.sin(b*2.08+B*1.72);o(M.x+q*Math.sin(I),M.y+.115+.128*Math.sin(I*1.33),M.z+q*Math.cos(I),.028+.027*P,.19*Math.cos(I),1,1.86,1.01,.24,.38+.57*P)}}let E=!1;for(const y of r){if(y.age>=.4)continue;E||(c??=t.getObjectByName("mixamorigRightHand"),c?(c.getWorldPosition(l),l.y-=.17):l.set(-.38,.29,.14).applyMatrix4(t.matrixWorld),E=!0);const{start:k}=y;if(k.distanceToSquared(l)>9){y.age=1;continue}const M=G?6:12,b=y.age/.4;for(let w=0;w<M;w++){const S=w/(M-1),C=$k((b-.23*S)/.77,0,1);if(C===0&&w)continue;const B=C*C*(3-2*C),I=Math.sin(Math.PI*C),q=t.rotation.y,P=k.x+(l.x-k.x)*B-I*(.27*Math.cos(q)+.047*Math.sin(w*1.4)),W=k.y+(l.y-k.y)*B+I*(.32+.04*Math.cos(w*2.4)),H=k.z+(l.z-k.z)*B+I*(.26*Math.sin(q)+.043*Math.cos(w)),Q=(1-.65*S)*(1-nt.smoothstep(b,.76,1));w||o(P,W,H,.176,0,0,1.74,.68,.064,.57*Q),o(P,W,H,w?.062-.035*S:.099,I*.43,1,1.96,1.09,.23,Q)}y.age+=f}for(const y of a){if(y.age>=.52)continue;const k=Ud[y.level]??Ud[0],M=y.age/.52;for(let b=0;b<(G?2:v?5:3);b++){const w=y.phase+b*2.38,S=M*(.16+.04*b),C=y.start.x+Math.sin(w)*S-.145*M*Math.sin(y.yaw),B=y.start.y+.018+4*M*(1-M)*(.08+.021*b),I=y.start.z+Math.cos(w)*S-.145*M*Math.cos(y.yaw),q=k[b%3];o(C,B,I,.018+.004*(b%3),w+M*3.3,y.level===0?2:1,q[0],q[1],q[2],.78*(1-M*M))}y.age+=f}A()}return{tick:m,attract:p,foot:g}}const{clamp:Ji,lerp:eu,smoothstep:qr,damp:Ea}=nt,Pd=2*Math.PI,Fs=(...i)=>new N(...i),Ba=Fs(1,0,0),tu=Fs(0,1,0),zd=Fs(0,0,1),ta=new In,tM=new In,Pt=Fs(),Ld=Fs(),nM=Fs(),gp=Fs(),ya=(i,e,t,n)=>qr(i,0,e)*(1-qr(i,t,n)),Qd=(i,e)=>i===!0?.34:typeof i=="number"&&i>0?(e-i)*.001:1e6;function iM(i){const e={value:1};return i.roughness=.91,i.metalness=0,i.color.setRGB(.89,.93,.96),i.normalScale?.set(.22,.22),i.onBeforeCompile=t=>{t.uniforms.openEye=e,t.vertexShader=`varying vec3 restPoint;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
restPoint=position;`),t.fragmentShader=`varying vec3 restPoint; uniform float openEye;
`+t.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        vec3 rp=restPoint;
        vec2 eye=vec2((abs(rp.x)-.104)/.022,(rp.y-.594)/.026);
        float front=smoothstep(.18,.211,rp.z);
        float patchFace=front*(1.-smoothstep(1.18,1.83,length(eye)));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.852,.733,.561),patchFace);
        eye.y=(eye.y-.12*(1.-openEye)*eye.x*eye.x)/max(.095,openEye);
        float edge=length(eye);
        float aa=min(.39,max(.03,.68*fwidth(edge)));
        float bead=front*(1.-smoothstep(1.-aa,1.+aa,edge));
        vec3 cocoa=mix(vec3(.042,.019,.011),vec3(.15,.070,.027),clamp(.6-.55*eye.y,0.,1.));
        float glint=1.-smoothstep(.13,.27,length(eye-vec2(-.29*sign(rp.x),.32)));
        diffuseColor.rgb=mix(diffuseColor.rgb,cocoa+vec3(.8,.69,.56)*glint*openEye,bead);
        vec2 cheek=(vec2(abs(rp.x),rp.y)-vec2(.142,.555))/vec2(.042,.021);
        diffuseColor.rgb*=mix(vec3(1.),vec3(1.08,.79,.74),.56*front*exp(-dot(cheek,cheek)));
        float fuzz=fract(sin(dot(floor(rp*565.),vec3(71.17,22.19,16.7)))*311.17);
        float fade=1.-smoothstep(.001,.005,length(fwidth(rp)));
        diffuseColor.rgb*=1.+(fuzz-.5)*fade*.048;
      `).replace("#include <opaque_fragment>",`
        float edgeWrap=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
        outgoingLight+=vec3(.30,.19,.088)*edgeWrap*(1.-bead);
        #include <opaque_fragment>
      `)},i.customProgramCacheKey=()=>"resident-felt-1",i.needsUpdate=!0,e}function vi(i,e,t,n){t&&(i.parent.getWorldQuaternion(ta).invert().multiply(n.quaternion),Pt.copy(e).applyQuaternion(ta),i.quaternion.premultiply(tM.setFromAxisAngle(Pt,t)))}function Od(i,e,t){const n=i.parent;Pt.copy(t),n.worldToLocal(Pt),Pt.sub(i.position).normalize(),Ld.copy(e.position).applyQuaternion(i.quaternion).normalize(),i.quaternion.premultiply(ta.setFromUnitVectors(Ld,Pt))}function Wd([i,e,t],n,s,r,a,o,A){const l=gp.set(n,s,r).applyMatrix4(o.matrixWorld),c=nM.set(n*.44+a*.179,s*.5+.235,r*.45).applyMatrix4(o.matrixWorld);A>.001&&(Pt.set(a<0?-.38:.29,a<0?.291:.188,a<0?.12:-.204).applyMatrix4(o.matrixWorld),c.lerp(Pt,A)),Od(i,e,c),Od(e,t,l)}function sM(i,e,t,n,s,r,a,o,A){i.getWorldPosition(Pt),e.worldToLocal(Pt),Pt.x=eu(Pt.x,o>0?.382-.27*A:-.032-.136*A,a),Pt.z=s-.008+a*(o>0?.132+.224*A:.357),e.localToWorld(Pt);const l=Ji(t(Pt.x,Pt.z)-e.position.y,-.075,.075);Pt.y=e.position.y+.023+l+n+.043*a,i.parent.worldToLocal(Pt),i.position.copy(Pt),i.quaternion.copy(i.parent.getWorldQuaternion(ta).invert()).multiply(e.quaternion).multiply(r),vi(i,Ba,-.79*a,e),vi(i,tu,(.67-.65*A+o*.27)*a,e)}function Rp({resident:i,actor:e,mixer:t,walk:n,hand:s,held:r,carryLight:a}){const o=i.getObjectByProperty("isSkinnedMesh",!0),A=iM(o.material),l=o.skeleton.bones,c=Q=>i.getObjectByName("mixamorig"+Q),u=c("Spine1"),h=c("Spine2"),d=c("Head"),p=c("Hips"),g=["Right","Left"].map(Q=>["Arm","ForeArm","Hand","UpLeg","Leg","Foot"].map(te=>c(Q+te))),m=g.map(Q=>{const te=o.skeleton.boneInverses[l.indexOf(Q[5])].clone().invert();return new In().setFromRotationMatrix(new tt().extractRotation(te))}),f=l.map(Q=>({p:Q.position.clone(),q:Q.quaternion.clone(),s:Q.scale.clone()})),R=n.getClip();n.paused=!0;const Z=R.tracks.map(Q=>{const[te,ae]=Q.name.split("."),Ee=i.getObjectByName(te);return!Ee||ae!=="quaternion"?null:{bone:Ee,sampler:Q.createInterpolant(),rest:Ee.quaternion.clone()}}).filter(Boolean);let x=.55/R.duration,G=0,v=0,E=0,y=0,k=0,M=e.rotation.y,b=0,w=0,S=1.65,C=1,B=!1;const I=e.position.clone(),q=Fs(),P=r.children.find(Q=>Q.isGroup)?.scale.x??.63,W=r.children.find(Q=>Q.isGroup);o.castShadow=!0,o.receiveShadow=!0;function H({dt:Q,at:te,speed:ae=0,moving:Ee,gesture:ke,rest:F=!1,wave:z=0,pickup:X=0,floorAt:oe,ambient:Ze=!0}){Q=Ji(Q,0,.055),Ze&&(b+=Q);const he=I.distanceToSquared(e.position)>1,ze=!!F&&!Ee&&!ke,Ce=Ee?Ji(Number.isFinite(ae)&&ae>0?ae:2.8,0,4.5):0;Ee&&(S=G<.03?Ce:Ea(S,Ce,11,Q));const Oe=qr(S,1.8,4.1),ie=1.05+.35*S,me=e.rotation.y-M,Re=Math.atan2(Math.sin(me),Math.cos(me));E=he?0:Ea(E,Ji(Re/Math.max(Q,.01),-3,3),9,Q),M=e.rotation.y,I.copy(e.position),G=he?0:Ea(G,Ee?1:0,Ee?15:12,Q),v=he?0:Ea(v,ze?1:0,ze?4.7:9,Q),(Ee||G>.025)&&(x=(x+Q*ie*.5*(Ee?1:G))%1);const D=x*Pd*2,Ae=Math.sin(D);ke?.point||(ke=null);const xe=ke?Ji((te-ke.start)*.001,0,1):0,ce=ke?.type==="place",ne=ke?.type==="renew",V=ke?ya(xe,.5,.65,1):0,_=ne?V:0,U=_?Ji(oe(...ke.point)-e.position.y,-.07,.07):0,J=Qd(z,te),ee=ke?0:ya(J,.33,1.34,1.72),j=Qd(X,te),ve=ke?0:ya(j,.17,.25,.57),pe=Math.sin(b*1.74),Ne=(1-G)*(1-ee)*(1-V),Xe=Ne*(.13*Math.sin(b*.75)+.09*Math.sin(b*1.12)),fe=(b+2)%4.87;A.value=1-.94*(ya(fe,.08,.11,.21)+ya(fe-3.52,.066,.08,.16));for(let de=0;de<l.length;de++){const le=l[de],be=f[de];le.position.copy(be.p),le.quaternion.copy(be.q),le.scale.copy(be.s)}for(const{bone:de,sampler:le,rest:be}of Z){const ue=le.evaluate(x*R.duration);de.quaternion.copy(be).slerp(ta.fromArray(ue),G*.78)}p.position.z=.0019,p.position.y+=(-v*.079+G*(.019+.023*Oe)*(1-Ae*Ae)-.014*V)/i.scale.x,u.position.y-=.018*v,h.position.y-=.035*v,g[0][0].position.y+=.018*v;let Ge=0;v>.001&&(Pt.set(.353,0,.135).applyQuaternion(e.quaternion).add(e.position),Ge=qr(Math.abs(oe(Pt.x,Pt.z)-e.position.y),.055,.185)),p.position.x-=.053*Ge*v/i.scale.x,vi(p,tu,(.67-.55*Ge)*v,e);const Be=1+.012*pe*Ne-.022*V;if(u.scale.y*=Be,vi(u,zd,-.028*E+.086*v,e),vi(u,Ba,(ne?.37-1.9*Math.min(0,U):.28)*V+.09*ve+.09*Oe*G-.21*v,e),vi(d,tu,Xe+.043*E-.24*v,e),vi(d,Ba,.032*pe*Ne+.115*V+.14*ve-.068*ee+.045*v,e),vi(d,zd,.027*Math.sin(b*1.27)*Ne-.092*ee+.09*v,e),ke){const[de,le]=ke.point,ue=Math.atan2(de-e.position.x,le-e.position.z)+(ce?.86:-.86)-e.rotation.y;e.rotation.y+=Math.atan2(Math.sin(ue),Math.cos(ue))*(1-Math.exp(-Q*14))}e.updateMatrixWorld(!0);for(let de=0;de<2;de++){const[,,,le,be,ue]=g[de],se=(de?1:-1)*Math.cos(D),_e=.16+.28*Oe,$e=G*(.064+.026*Oe)*Math.max(0,((de?1:-1)*Ae+_e)/(1+_e)),vt=-G*Math.tanh(1.19*se)*S/(1.19*Pd*ie);vi(le,Ba,-.382*v-vt*1.8,e),vi(be,Ba,.34*v,e),sM(ue,e,oe,$e,vt,m[de],v,de?1:-1,Ge)}const Fe=ce?V:0;if(Wd(g[0],-.416-.054*Fe-.039*v,.399+.029*G*Ae-.08*v+.09*Fe+.008*pe,.168+.034*G*Ae+.16*Fe+.04*ne*V-.104*v,-1,e,v),Wd(g[1],.332+.172*ee+.069*_-.015*v,.327-.226*v+.35*ee+.044*Math.sin(16*J)*ee+.09*ve+(U-.005)*_,.092+G*.103*Ae+.18*ve+.215*_-.357*v,1,e,v),s.getWorldPosition(q),v>.48){const de=oe(q.x,q.z),le=qr(v,.48,.995);q.y+=Ji(de+.313-q.y,-.046,.046)*le,s.position.copy(s.parent.worldToLocal(gp.copy(q)))}r.position.copy(q),r.visible=!0;const ye=(Ce-w)/Math.max(Q,.01);w=Ce,k+=Q*(-43*y-8*k+G*Ae*5+Ji(ye,-13,13)*.43),y=he?0:Ji(y+k*Q,-.29,.29),r.rotation.set(y*(1-V),e.rotation.y,(-.08-.027*E)*(1-v),"YXZ");const et=ce?qr(xe,.36,.77):0;if(ce){const[de,le]=ke.point;r.position.lerp(Pt.set(de,oe(de,le)+.55,le),et),r.quaternion.slerp(ta.identity(),et),C=1,B=!0}else B&&(C=0,B=!1),C=he?1:Ea(C,1,8,Q);if(W){const de=eu(P,1,et)*C;W.scale.setScalar(de),W.position.y=-.49*de,a.position.y=-.31*de}const L=oe(r.position.x,r.position.z);Math.abs(L-e.position.y)<.25&&(r.position.y=Math.max(r.position.y,L+eu(.313,.5,et))),a.intensity=(.31+.015*pe+.2*ve+.22*V)*C}return{update:H}}function rM(i){const e=new Map,t=new Map,n=i.clone();return Zp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(A){return t.get(A)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Zp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Zp(i.children[n],e.children[n],t)}function Hd(i,e,t,n,s){const r=new Hf;r.environment=i.environment,r.fog=i.fog;const a=o=>{if(!o.isLight)return;const A=o.clone(!1);n&&o.parent===i&&(A.castShadow=!1),A.castShadow&&(A.shadow.map=s),r.add(A)};i.children.forEach(a);for(const o of[e,...t])o?.traverse(a);return r}const aM=()=>new Promise(i=>{const e=()=>{cancelAnimationFrame(t),clearTimeout(n),i()},t=requestAnimationFrame(e),n=setTimeout(e,80)});async function oM(i,e,t,n,{renderer:s,camera:r,actor:a,held:o,arch:A,companion:l,models:c}={}){if(!s?.compileAsync||!r||document.hidden)return;const u=i.children.find(w=>w.isDirectionalLight&&w.castShadow)?.shadow.map;if(!u||s.shadowMap.autoUpdate)return;const h=r.clone(!1),d=[o,A],p=Hd(i,e,d,!1,u),g=Hd(i,t,[...d,l?.held],!0,u),m=c?.slice(0,4).map(w=>w.parent)??[],f=[a,o,A,l?.group,c?.[4],...c?.far??[],...m],R=i.children.filter(w=>w.material?.isShaderMaterial),Z=new Sn(4,4,{type:cn});let x=0,G;const v=[];function E(w){const S=s.getRenderTarget(),C=s.shadowMap.needsUpdate;try{return s.shadowMap.needsUpdate=!1,s.setRenderTarget(Z),w()}finally{s.setRenderTarget(S),s.shadowMap.needsUpdate=C}}function y(w,S,C){const B=[];for(const q of S)q?.traverse(P=>{if(!P.material)return;const W=P.clone(!1);W.visible=!0,W.frustumCulled=!1,W.isInstancedMesh&&v.push(W),B.push(W)});const I=[];for(;B.length;){const q=new at;q.add(...B.splice(0,C)),I.push({rig:w,group:q})}return I}const k=[...y(p,[e],3),...y(g,[...R,t,n,...f],4)],M=[],b=performance.now()+1100;try{for(;k.length||x||M.length;){if(await aM(),G)throw G;if(document.hidden||performance.now()>b||s.getContext().isContextLost())return;if(k.length){const w=k.shift(),{rig:S,group:C}=w,B=E(()=>s.compileAsync(C,h,S));x++,B.then(()=>{x--,M.push(w)},I=>{x--,G=I})}if(M.length){const{rig:w,group:S}=M.shift();w.add(S),E(()=>s.render(w,h)),w.remove(S)}}}finally{Z.dispose();for(const w of v)w.dispose()}}let Ll;function xp(){if(!Ll){const i=new Lu;Ll=Array.from({length:4},(e,t)=>{const n=i.load("./clouds/bank-"+t+".png");return n.colorSpace=en,n})}return Ll}function kp(i,e,t,n=null){const s=new LA,r=new Hn(1,1);s.setIndex(r.index),s.setAttribute("position",r.getAttribute("position")),s.setAttribute("uv",r.getAttribute("uv"));const a=new Ci(new Float32Array(t*4),4).setUsage(vA),o=new Ci(new Float32Array(t*3),3).setUsage(vA);s.setAttribute("bounds",a),s.setAttribute("layer",o);const A=new Me,l={value:0},c={tint:{value:A},unlocked:l};e.forEach((p,g)=>{c["field"+g]={value:p}}),n&&(c.road={value:n.map(([p,g])=>new Ct(...p,...g))});const u=new Dt({uniforms:c,defines:n?{COAST:1}:{},transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
   attribute vec4 bounds;
   attribute vec3 layer;
   varying vec4 bank;
   #ifdef COAST
    varying vec3 mistRay;
   #endif
   void main(){
     vec4 view=modelViewMatrix*vec4(bounds.xyz,1.);
     view.xy+=position.xy*vec2(bounds.w,layer.x);
     #ifdef COAST
      mistRay=view.xyz*mat3(viewMatrix);
     #endif
     gl_Position=projectionMatrix*view;
     bank=vec4(uv,layer.yz);
   }`,fragmentShader:`
   varying vec4 bank;
   uniform vec3 tint;
   uniform sampler2D field0,field1,field2,field3;
   #ifdef COAST
    varying vec3 mistRay;
    uniform vec4 road[2];
    uniform float unlocked;
   #endif
   void main(){
     vec4 c;
     if(bank.w<.5)c=texture2D(field0,bank.xy);
     else if(bank.w<1.5)c=texture2D(field1,bank.xy);
     else if(bank.w<2.5)c=texture2D(field2,bank.xy);
     else c=texture2D(field3,bank.xy);
     if(c.a<.002)discard;
     // Reconstruct the directional component of the old scattering bake.
     // The sunward cap is warm and each base gathers the blue of the sky.
     float sun=smoothstep(.464,.997,c.r);
     float rim=smoothstep(.85,.998,c.r)*(1.-smoothstep(.07,.55,c.a));
     c.rgb=mix(vec3(.244,.279,.512),vec3(1.24,.959,.911),sun);
     c.rgb+=rim*vec3(.24,.19,.145);
     c*=vec4(tint,bank.z);
     #ifdef COAST
     // Preserve the projected walking lane when viewing a newly lit bridge.
     if(mistRay.y<-.001&&unlocked>0.){
       vec2 p=cameraPosition.xz+mistRay.xz*((-.97-cameraPosition.y)/mistRay.y);
       for(int i=0;i<2;i++){
         if(float(i)>=unlocked)break;
         vec2 a=road[i].xy,v=road[i].zw-a;
         float u=clamp(dot(p-a,v)/dot(v,v),0.,1.);
         c.a*=mix(.025,1.,smoothstep(.92,2.6,length(p-a-v*u)));
       }
     }
     #endif
     gl_FragColor=c;
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`}),h=new Ue(s,u);h.renderOrder=n?-54:-55,h.frustumCulled=!1,h.name=n?"Clouds • passing headlands":"Clouds • far squalls",h.visible=!1,i.add(h);let d=0;return{begin(p,g=1,m=0){d=0,A.copy(p).multiplyScalar(g),l.value=m},append(p,g,m,f,R,Z,x){a.setXYZW(d,g,m,f,R),o.setXYZ(d,Z,x,p%4),d++},commit(){h.visible=d>0,s.instanceCount=d,d>0&&(a.needsUpdate=o.needsUpdate=!0)}}}const AM=["ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIFkZGRkZGRkZGRtZmRkWFhkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHp8e2RkZGRkZGRkeXd3dXJtZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIOCgX98d3NkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIF/enh2cG1lUmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRndmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkjWRkjHdqVmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHR7f2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHBlZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkgmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkcmdkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR5ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHhzb3BzhIWAcGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR9ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSHgnl9fYpkZHd6dmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkioKHi2RkZGRkZIFuZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRka2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIV7iYNkZGRkZGSGaWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR2en1kZGRkZGRkinZmZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR+gXxkZGRkZGRkZGSHcmZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSKdoGEgGRkZGRkZGRkiXZsQmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRvZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSNZHZzdWRkZGRkZGRkZIx5cWlkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkjWSNc2RkZGRkZGRkZGSHfIB1b2xlZFdRZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHdkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRki3JzZGRkZGRkZGRkg4eFenh2dIGChmtTZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGd9ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR0ZGRkZGRkZGR5cnJkZGRkZGRkZIaEZGRkZGRkZI5kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSOgWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkcXlxemRkZGRkZItkZGRkZGRkZGRkZGRkY2RkZGRkZGRkZGRkZGRkZGRkZGRkimRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSCcGRkZGSKgHBwcHd1gGRkZGRkZGRkZGRkZGRkZGRkZIZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkjG2IioSBa21vbnBzd3ZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRsa2pqaWlqa21vcnh2imRkZGRkZGRkZGRkZGRkZGRkjXZkZGRkZGRkZGRkZGRkZGRkZGRJZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRka2ppaGhoaWprbnF1e3yHZGRkZGRkZGRkZGRkZGRkZGR/cGRkZGRkZGRkZGRkZGRkZGRkWWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkhWpqaWhoZ2hpamxwc3d/ZGRkZGRkZGRkZGRkZGRkZGRkg3pkZGRkZGRkZGRkZGRkZGRkRmJ+ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkiGRkZGRkim1ramloZ2doaGprbnJ1d2RkZGRkZGRkZGRkZGRkZGRkZIKAdmRkZGRkZGRkZGRkZGRkZFdkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZH94dGSJiYaFa2ppaGdnZ2hpa21wc3VkZGRkZGRkZGRkZGRkZGRkZGSCgYB3a2RkZGRkZGRkZGRkZGRidWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR6dXKKZI2KZHtraWhnZ2doaWpsb3J0ZGRkZGRkZGRkZGRkZGRkZGRkgoKCjol7OWRkZGRkZGRkZGRLbmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkeXWJZGRkZGRkbWpoZ2dnaGlqbG9xdGRkZGRkZGRkZGRkZGRkZGRkZIKFjWRkZH81ZGRkZGRkZGRkXHNkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZINqaGhnZ2hpa2xvcXNkZGRkZGRkZGRkZGRkZGRkZIGCh2RkZGSLgmRkZGRkZGRkZGlzZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSJa2hoZ2doamttcXJ0d2RkZGRkZGRkZGRkZGRkZGSBg2RkZGRkZI2CZGRkZGRkZGRtc39kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHFoaGhoamttb3NzdXZkZGRkZGRkZGRkZGRkZGSBgmRkZGRkZGRkjWRkZGRkZGRka3J6ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHdpZ2hpamtsbm9ubW90dmRkZGRkZGRkZGRkZGSBZGRkZGRkZGRkZGSJZGRkZGRkZFhve4hkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSJZGRkZGRkZGRkZGRkg4d+aGdoampra29xcXN0dXd4ZGRkZGRkZGRkZGSCZGRkZGRkZGRkZGRkZGRkhV5kZGRkbXqEjmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkenqAh2RkZGRkZGRkZGRkZG5vaGZmaGhnbW9wcnR0dXZ3eHl7ZGRkZGRkZIB+ZGRkZGRkZGRkZGRkZGRkZGRkY2RkZGRrfWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHx7e3p6eohkZGRkZGRkZGRkbm1raGZmZ2VibG5vcHJ0dHZ3eHl6e3x8ZH5+f3+AgWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkYWRkZGRkZGRkZGRkZGRkhWRkZGRkZGRkZGR/fX19e3t6enpvhYJkZGRkZGRubWtrb2hmZmVqbGxucHFydHV3eHl6e3t8fX1+fn+AgYFkZGRkZGRkZGRkZGRkZGRkZGRkZGRkU2RkZGRkZGRkZGRkZGRkgX9kZGRkZGRkgoF/fX59fX17e3t6a2tvcHBkZGRra2tpaWhnY2Zpa2xtb3BxcnR2d3h5e3t8fH19fn9/gIFkZGRkZGRkZGRkZGRkZGRkZGRkZIFkZFV2ZGRkZGRkZGRkZGRkZGR8ZGRkZGR4goKAgH9+fX19e3t7e2tqamtsbW1sa2ppaGZkYF1oamtsbm9wcnN1dnZ5ent7fHx9fX5/gICAZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRQc2RkZGRkZGRkZGRkZGRkiYZkZHh6enyBgH9/fH18fHt7enpqcW9uZGdoaGhmZGJmaGhoZ2prbG5vcHJ0dXZ1eHp8fXx7enZ+f3+AgYFkZGRkZGRkZGRkZGRkZGRkZGRkimRkZGWJZGRkZGRkZGRkZGRkZGR4d3V6e3t5gYB/fn59fXx8e3t2c3FwbmxtampoZmdnZmhoaGhqa2xub3Fyc3Z5e3t8fX5/f2Rkf35/gIGAZGRkZGRkZGRkZGRkZGRkZGRkZGlkZGRYgWRkZGRkZGRkZGRkZGSNdnR4eXp6eniAf39+fX19fXx6dXRycG9ta2ppaGdnaGZnZ2hoaWtsbm9wc3Z4eXp7fH1kZGRkZGRkZGR/gGRkZGRkZGRkZGRkZGSCi2Rkc2xoZGRkWHF7ZGRkZGRkZGRkZGRkh3J3eHh4eXl5dn6Af319fX12d3VzcnBvbGtqaWdpaGhnZ2dnaGlrbG1vcnN1d3l6fH1kZGRkZGRkZGRkZICAZGRkZGRkZGRkZGSJg316dG9raWRkZGtyeoBkZGRkZGRkZGRkhXJ2dXd3eHh4eHh3b3x9fHl4d3d1c3FwbWxramlmaWdnaGdnaGhpY2dtb3FydHZ4en1kZGRkZGRkZGRkZGRkgIBkZGRkZGRkZGRkg357dnBqaWZkZGSCiXhkZHd1dmRkZGR1dHN1dXV0d3d3d3d3dXt6e3t6e3l2c3Jxb21sa2ppZmhnZ2hmZ2hoaGpqbG5vcXN2eHpkZGRkZGRkZGRkZGRkZGR/gIBkZGRkZGSJhH57d3FuamZkZGRaZGRkZGRkZIpkZGRzeXR0dXV0dHR1dnd1d3h6eXl4d3l2dnRyb2lsbGtqaGZoaGhoYGVmaGlpamxtbnBzdnt8ZGRkZGRkZGRkZGRkZGRkf39/gICAgIGDhYOEeXNtbGhkZGRkZGRkZGRkZGRkZGRkgnNwdHR0dHN1dXJzd3d1dXV1dHNzcnJ0cW9ubWxqaGdmZWZnZ2dnZ2dnaGprbW5wcnV5ZGRkZGRkZGRkZGRkZGRkZGR9fX5+f3+Af4KCgXNsaFdkZGRkSYNkZGRkZGRkZGRkZIpxcHNzc3Nzc3RydXV0c3JycnFxcG9vb25ubWxra2pqaWhoZ2ZmZmZnZ2hpa2xucHJ1eGRkZGRkZGRkZGRkZGRkZGRkfX19fn5+f31/fnlzcGRkZGRkZGRkZGRkZGRki2RkZGSJb21wcnJycnJxc3RycXBwcHBvb25tbW1sa2tqaWloaGZmZWVlZWZmZ2doaWpsbW9xdXZkZGRkZGRkZGRkZGRkZGRkZHx8fH19fX12fYaAdHI5ZGRkZGSIZGRkZGRkgXuOZGSMc29ycnBvcXJycXJwcG9ubm5ubWxsa2tqaWloaGdnZmZlZWRlZWVlZmdnaGlqa21ucHJ0eGRkZGRkZGRkZGRkZGRkZH56ent7fHx9fHuDdnJxQWRkZGRkZE2JimRkZGRkdoSDdnBxcXBwcHBvanFvbm1tbGxsbGtqamlpaWhnZ2dmZmZlZGRkZGRlZWVmZ2hpamtsbW9xcntkZGRkZGRkZGRkZGRkZGR+enp6e3t7fHx5eHNwbTVkZGRkZGRkgYRkZGRkeG93dHFucHBvbm5ub2xvbGxra2pqamlpaWhoaGdnZmZlZWVlZGRkZGRkZGRlZmdnaGlrbG1ub3ByZGRkZGRkZGRkZGRkZGRkenh4eXl6enp7eHh0bmFkZGRkZGRkZGR4ZGRke3Jqd3Z2bHBvbm1tbGxsa2ppaWloaGhoaGdnZmZmZmVlZGRkZGRjY2NkZGRkZWVmZ2hpamtsbW5vcHBkZGRkZGRkZGRkZGRkdXh2dnd4eHl5eXeHhHlRZGRkZGRkZGRkTV10Y2JkZ25sc2tvbm5sbGtrampnaGdnZ2dnZmZmZmVlZWRkZGRjY2NjY2NjY2RkZGVlZmdnaGlqa2xsbW5ubmRkZGRkZGRkZGRkcnR2c3V2d3d3eHZ/iIV4ZGRkZGRkZGRkZGRcYmJiZGhpam1qbGxqamlpYGhqZWVlZWVlZWVlZGRkZGNjY2NjY2NjY2NjY2NjY2RkZWVmZ2doaWpqa2tsbGxsbGRkZGRkZGRkb3Fzc3J0dHZ2dndweoB/aj1kZGRkZGRkZGRkZFxifYFra2tsaWxramppaGNmaWRjY2NjY2NjY2NjY2JiYmJiYmJiYmJiYmJjY2NjY2RkZWZmZ2doaWlqampqampqa2tra2xsbW5vcXByc3R1dXNtcXFxbWhWZGRkZGRkZGRkZGRWgGRkh2R/bGlramppaGdlZGNiYWFiYmJiYmJiYmJhYWJiYmFhYWFhYWFhYmJiY2NjZGRlZWZmZmdnaGhoaWlpaWlpaWpqa2xtb3BwcXJzdHV1dHNycGtnTmRkZGRkZGRkZGRkVIZkZGRkhmxpamlpaGdnZmJiYWBgYGBgYWFhYWFhYWFhYWFhYWBgYGBgYGFhYWJiYmNjZGRkZWVlZmZnZ2dnZ2dnaGhpaWprbG1tcHBxcnN0dHFycm9pZ1hkZGRkZGRkZGRkZGSHZGRkZIiBa2lpaGhnZmZgYWBfX19fX19fX2BgYGBgYGBgYF9fX19fX19gYGBhYWFiYmJjY2NkZGRlZWVlZWZmZmZnZ2hoamxtam9vcHFyc3NxcnFuaGZTZGRkZGRkZGRkZFJnZGRkZGSJgWtnaGdmZmRiXWFfXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl9fX2BgYGFhYWJiYmNjY2RkZGRkZGVlZWZmZ2lra21tb29wcXJwc39/eGdlN2RkZGRkZGRkZGRkb3eIZGRkZHtpZ2RmZWRkY2JeXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXl5eX19fYGBgYWFhYmJiYmNjY2NjZGRlZWdoaGxsbW5ub3Bxc4ZkZH9yX2RkZGRkZGRkZGRkZF99g2RkZGR6ZmdnZmVkY2JiXVxcXFtbXFxcXFxcXFxcXFxcXFxcXFxbW1xcXFxdXV1dXl5fX19gYGBhYWFhYWJiYmNjZGRmZ2hrbGxtbm9ia4VkZGRkgmhkZGRkZGRkZGRkZGRkZF6BgoR+ZGVmZmVkY2JiYlthW1tbW1tbW1tbW1tbW1tbW1tbW1paWlpaWlpbW1tcXFxdXV1eXl5fX19gYGBgYWFhYmNkZmRoaWprbG1uZ4OLjmRkZIiFZGRkZGRkZGRkZGRkZGRkYWx8dWllbGRkY2JiYWFeXFtbWlpcW1paWlpaWVlZWVlZWVlZWVlZWVlZWVpaWlpaW1tcXFxdXV5eXl5fX19gYGFiY2JfZ2hpamtsbGeEi2RkZGSIbmRkZGRkZGRkZGRkZGRkVHaGjY2FcnBkZGNiYWBfX1lbW1xbW1tbWltZWFhYWFhYWFhXV1dXV1dXV1hYWFhYWVlaWltbW1xcXF1dXV5eX2RkYmFlZmZnaGlqamVqhGRkZGRkf3JkZGRkZGRkZGRkZGRkZHOJZGRkZIVzbGJiYF9gYF9dWmBcXW9xcFtZWFdXVlZWVlZWVlZVVVVVVlZWVlZWV1dYWFlZWVpaWltbW1xcXV1fYWBhZGVnZ2VoaWhnaoRkZGRkZH1eZGRkZGRkZGRkZGRkZGR5ZGRkZGSOcXFhYWFgX19eXVhcbHJzh4ZzcmpYVlVVVFRUVFRUVFRUVFRVVVVVVVVWVldXWFhYWFlZWlpaW1xdXl5eYmNkZWZnYGBjZHd5hYZkZIByZGRkZGRkZGRkZGRkZGRkeGRkZGRkZHRvZGBhX15dXVxbV219f4Vkjnd0V1VUVFNTU1NTU1JSUlNTU1NTVFZWVFVVVlZWV1dXWFlZWlpdYV1aYWFiY2RlZmZhY2JxaGd8aX9sY2RkZGRkZGRkZGRkZGRkZHdkZGRkZIdsbGRfYF9eXVxbWFRrfn9kZIiHd3BTUlJRUVFRUVFRUVFRUlNZX1pVU1NTVFRVVVZcVldXWFlaW1xZW2FgYWFjZGRfYWFgYGJmcm97dGVkZGRkZGRkZGRkZGRkZGRkgWRkZIh0dHZiX11eXVxbWVlYWH1+h4hkhHhqUlNVWFBPT09PT09PUFBdZ2pnWVJSUlNTVFRVVVVVVldYWVlZXl5dX2BhYmNeYmFweHlzY3Bydm9UZGRkZGRkZGRkZGRkZGRkZGSFZIt3Znl/dW5dXFxaW1lYV1dmeYJkZIV4amRfUVdOTU1NTU1OTk9RYmloaF1TU1NSU1JTU1RUVFRWWFhWXF1dXl5fYGFfXl9yfoSKh3ZcYWZaZGRkZGRkZGRkZGRkZGRkZGRkT3BtjohkjHVzXVtWW1pZWFdWVnSEg4B8cmlta19PTUxMTExMTE1OW1tmZmNVbF9cU1JRUVFSUlNUVVdUWVtcXV1dXVxaXV1dfIaJZGSFcUxkZGRkZGRkZGRkZGRkZGRkZGRkZGRkbmSKi4mDgm5aWVpZWFdWVlVSUmVTVV9oa2tiTUxKSkpKSkpLTFZVWVJodHRnZGFYUlBRUVFTU1RXWllaW1xcXF1dXV5dX32LZGRkZHpIZGRkZGRkZGRkZGRkZGRkZGRkZGRkRHZ3fIqOgId/WVhWWFdWVlVTU1JQTlZgYGdkV1hNSUhISUlJSUpKS0xaaGhzeGZjYVxXUFBRUlJWWFlaWVtcXFxcXGF+f4J/iGRkZIdwZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRVfX6AfouKfVtXVFNXVlVUU1JQT1BOT2BlYV5UUVFHR0dHR0hISUlKZ2tzc3dwZF1bUVFRUFBVVldYWVlZW1tcWXR6f45kjH2HZGR5ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHyCgXyDgVFZWVJTUVJTUlJRUE9PTkRMT1pcUktIRkZGRkZGR09ISktfa36CdWRQUU5NUlNQVFVWV1hYWFlZVml+ZIiKZI6Je39sPWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkYmNYa2pTVFNSUlFPU1JRUVBPTkxMTEhNTElIRkVFRUVFRUZGRkhJWFt3bGFOSEtQUVJTU1NUVVZWV1hOU1dugGSLZGSDgExENWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRTUmJRVGpaaGZRT05SUVFQT0tNTEtKR0hLSEVFRUVERUZFRUVHSUpKSUlMTkxOT1BRUlJRVFRVVVZUUlJUbXNkiGRkhH5JZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEBMUFlteXhpY09OTFBQUExMTExLSklJQ0VFRURFRUVGR0dMRkZGREtNTU1NTk5PUVJSUlNUVVVQUFFRVVOAZGSKjIJoWWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkR01qbnx1a2dOUE1NS0pNTExLS0pJSDxGR0hHREFCQkFDR0lKSkhLTExNTU1OT1BRUVJRUlBQUlBQVVFRZHJ2b253YENkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZERMZ4R2doNnW1dLUEtKTExLSkpKR0RISEhISEhIRzxHSEhJSkpKSkxMTE1OTk9QUVFSTE5QU1pRX1BQUFBPbGZjYkxkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkSGFzd4d1a1NUUUtLSUpMS0lJSElGSUlISEdHR0dHRkdISElJSUlLS0xMTUtOT09PS0xMTU9kYm1tU1JPTUtGSGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRWXHR9cGJna2phTE5HR0pJR0hIR0dISEdHR0dHR0RHR0hJSUlISktLTExNR0lKSkxVV05MYndqYVZSTktkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZExjZWJqdXVyb15WUUVDQkhHR0dGR0dHR0dHR0dISEdISElJSUhLS0xLSEpUU1JjbGtlVE5namBPSElkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRIUFxPbXx3c3JnUVJIREBIR0dGRkVGRkZHR0dHSEhFSEhISUlCRUZGR0lKS05jcG9ycmdMT00+ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkPGh9d3V0ZURDQ0VARkdHRkZGR0dHR0VHR0dIQ0hISEVERUxPTkdIV1xaaXZzdHVxV1NAZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRdend1bltDQkJDRUdHRkZER0dGR0dGR0dHR0dBQUJDQUFDSk9PWWpyamh4eHd3d1tQOGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkUGNxaGNhZV5CQkVGRkVFRUZGRkZGRUdHR0dGQkJBQEA/QEJEQV5wbHd0dnl5e2tDN2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEdVWFR0bWJbQkFDRkZFRUVFRUVFRUVGRkZFPkFBQEA/QlNfYl1ccmtra2dsZlxCZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ6VFdSbWdhVFRCQEZGRkVFREVFRkRGRkZFRT5CTU9QQFRiamhoYktreWtrZWNZRWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZE5baGdkYFpeU0BGRkZGRkVFRUZFRkZGRUU/Q1NhcFdZZ21oaWlaWlltX1teUztkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ5Q0NHX1NnZmNLQEdFRUVFRUVGRUVGRkU+QVVfbmNZXGxwaWlrXEg9QUNCSUNkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ1UVRNPkA/RERERUVFRUVFRkY+QUtZXWpiXFpoc25rbVdIZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZDc9PUVIPz5ERUVGRkZFREI7Q01dV11wZV9eV2ZwbmpUNmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkNz1FSD0+PT5BRUVFRD88OklWXlNMZWRZS0lYZ2pYZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkPD1APD0+Pz8+PT06Ojg4SltQPzxPUEtFST5kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ8Pz8/PkdMTD07PkA/NDU1Qzg3ZGQ9ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZDU7Pz9NV1U/OTVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ4S1VTPzZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRJSmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZA==","ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkUWV1aWNTZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRbZHd8h4R5dWBkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRLX2VueYN8ind9eE9VXGJmZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRCSEpKTl9ma4J/d4d0X2FVWGtvd3ZvY19kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkSEpLS0tLSkthYWtvd3tudFxaWWFudnt8d3NpXkxkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRMTEtLSkhISEZDREdJTWd9b2RuYE9RUWZ2eW1uYV1RQ2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZElNTEpHRERGX2BfXUlKSkpLYXl4g3p3T09PT09kYF9YTkhZZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVVdTUktNTEdFU2BhYWFhYWBfYWFNb4mKhn9keE9PT09PT09RUUtfamZVZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkYHRuamVPSkZJX2BhYWFhYWFhYGFhYWV8iYWBeXhPT09PT09PT0lZZ3CEdFdkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZDdSaHKBhX1oRkhOX19hYmJiYWFiYWFiYmN5f32Fi39rT09PT09PT09TYG9vh3VtTGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkXWZnZl5vgmxyZU5PXmBhYWJiYmFhYWNjYmNkc31/fn15T09PT09PT09PWGR+fXJ9hlNRQmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRze3pxdGpibmlscWBPX2BhYWFiYmJjY2RkZGRkZWVmfXlQT09PT09PT09PT1Bmbol9eXFYWE9kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR/imRkgnlmUlJcWnBMTmFhYWJiYmNjY2NkZGRkZWVlZWRWUFBPT09PT05OT09NZGRkZGRwVlZYV1NMVWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSGZGRkZI17T09QYllPTV9hYWJlYmNiY2NkZGRlZWZmZWZnUE9QT09PT09OT01OUFFabWNpWE9PUGJud3pzZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR6ZGRkZGSKT05OUWd7dE5pZ2FlZWVjZWVlZWVlZWVmZmZmZ1FPT09PT09PT09PUFBPUE9QT0xKT09ldGaHiYFyZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEVzgWRkZGRPT09OT1V9enpRaWlpZWVlZWZmZmZmZmdnZ2dnZmZVT09PT09PT09PT09PT09PT05JS09QZHWDiHNkiHhbZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRvdYdkZGRkT09PTlBxeIV2bGppaWVlZmZmZmZmZ2hoaGdnZ2hWU09OSEZGRkZGRkdKTE5OTk5OT09KT1RjgmRkZI2DbVpkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRgZ3h/ZGRkZE9PT09Ucn56eHpqamllZWdmZmZmZmdnaGhoaGloUE5GRENCQkJCQkNDREVGR0hNTk5LT09PUE+LZI1kg3VhZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVm57jWRkcWRkZGRkZE9PUWx8cHp2amlpaWlpZ2dnaGhpaWhpaWlpaklDQT8+Ozs6Ojo7Oz5BQkNFRkhMTk9PT09PT4qLf35sZmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZG97ZIxkZGRkZGRkZGRPhmSKbm5gUlJpaWlpaGdnZ2lpamppamppampAPDg3NjY3Nzc1NmQ2Nzc8P0RERklNT09PT09senpvZWdsZmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGN1hmR9ZGRkZGRkZGRkZGRkZGSOXFJQamppaGhoaGhpaWpqampqa2pqNzc5NzY4Nzc3ODg1NTY1Nzs+PkNGSEpNT09PUFJbZnSJi3uCW2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRniIuBf2RkZGRkZGRkZGRkeHRkZE9PT1BoaGhoaWlpaWlqampqbGxtNjc2NTU3Nzk5ODg4NzU2NjY3PDk8PkVGSEpNT09PUGt+hmSNZGtkZGRkZGRkZGRkZGRkZGRkZGRkZGRjZ2h4dm5kZGRkZGRkZGRkZGRkiolPT05PUWdoaWlqampqampqa2xtbTg5NTU1ZDc6Ojk4ODk3Nzc2ODk2ODg3QEVHSEpNT1lojWRkZIZ/ZGRkZGRkZGRkZGRkZGRkZGRkZGRLZmZmXlBkZGRkZGRkZGRkZH5keIiNT09PT09RaGhpampra2ppamtsbTc3NjRkZDQ1Njc5OTo5ODc3Njk6ODg4Njc5REZISk1RZnyAh2RkZIpkZGRkZGRkZGRkZGRkZGRkZGRncWpdV1FsZWR3e2RkZGRkZH5+endQT09PT09PTkdHamtra2tra2tqa2s3NjVkZGRkZGRkNDc4ODg3ODk6PDc3NjY1NThER0hPbWxsjoyAhYOBjmRkZGRkZGRkZGRkZGRkZGRxeYF4aU9pbm9rf3VkZGRkZGSAgX5QVk9PT09OREE9ODhqa2tra2tra2tsNTU1ZGRkZGRkZGQ1Njg5OTg3OTdkZGQ2NTRkNkNrbmxtbVB5fG+JhGRkZGRkZGRkZGRkZGRkZGReZGRkgmdOZWtxc356ZGRkZGR+f4B9T09PT09GQDw5ZGQ0PGtqampra2xsbDU2NWRkZGRkZGQ1NjY6QTs4Njg3NTVkZGRkZGQ2bW1tbW1uT3OIZGR9cmRkZGRkZGRkZGRkZGRkZGRkZGRshGRkc3B2fHVkZGR4e3t8T09PT09FPzo4NTU2NzY4amtra2xsbW01NjQ0NGQ0ZGQ0NzY3Nzk2NjY3NjRkZGRkZGRkZEdtbW1tbm9QZGRkZIVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHN9almOeHRwT09PT09CPzw5OTc4ODc3OWpra2xsbG1qNzZkNTU0ZGRkZDY2NjU3NGQ1NjVkNGRkZGRkZGRMTmxtbW9whoGOiYiGV2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkaE9YYmxbUE9PT09CPzw4Ojk5ODY4OTpqa2tsbG1tOTY1ZGQ2NWRkZDU2Oz83NmRkZGRkZGRkZGRkZGQ8TE1ObW1ub25+ZIyNbGtdZGRkZGRkZGRkZIpkZGRkZGRkZGRkZGRkZGRba3V7Y1FPT09EPjk2Njs5ODg1OTw8amtsbG1tbTo3NjU0Njc2NDQ2RkpKSDY0ZGRkZGRkNDRkZDVDVWZVVk5ub29tbnZ5ZmdxaVpkZGRkZGRkZGR/hYdkZGRkZGRkZGRkZGRkZG+Ed2thT09NQDo2Njg7OTU2Njk9PWlra2ttbW06Nzc1NDU2NTU1NkRKSkpEQWRkZGRkZGRkZGRAVmJwfmRca29vbW5uZlVccW9jZGRkZGRkZHWEg29kZGRkZGRkZGRkZGRkZGRwe4J3Uk9PQz45NzY5PDo3Njc4Ojtra2xsbG1sOzY2NTVkZDU0ZDQ/SUpGRkJkZGRkZGRkZGRMWF1ugXdza01tbm5ub01UZGBtZWRkZGRkZIZkZGRkZGRkZGRkZGRkZGRkZGRke3V/Z2NPTD48PDo5Oz07NWQ0NTY8a2tsbGxtbD03NTY2ZGRkZGRkOz9BQkVAZGRkZGRkZDdOVV1gfnR4dHVyZW5ubm9vc3ZnZWBFZGRkZH5kZGRkZGRkZGRkZGRkZGRkZGRkZF9mcnZQT0E7Ojs5Nzg7OTk3NTU3PmtrbGxsbGxRNjU1NWRkZGRkZGQ4PT8/NmRkZGQ1ZDlRXlpSWWZ8c2p3b21Tb29wcXBscl5aTWRkZGSJZGRkZGRkZGRkZGRkZGRkZGRkZE9RZFleT049PTw5ODc2Nzg5NjY4OT9ra2trbGxsVjU2NGQ1ZGRkZGRkZDU2NjRkZGRkNz9cWFxVXF1cXl1eb3xuZG9wcHBuanJhWGRkZGRkiGRkZGRkZGRkZGRkZGRkZGRkZGROTkxOT09CPj03NjY2NjU1NWRkOTo9ampra2tra1w2NzVkNGRkZGRkZGRkNTRkZGRkOlheZWFOXVxdXF1dXl5oYXJwcG9ubl1lZFZkZGRkZINkZGRkZGRkZGRkZGRkZGRkZGRkT05OT09PQj07NzY4OTc0NmQ0Njg4Pmpra2tsbGtqNzc2NTVkZGRkZGRkZGRkZGQ2OllYW2NeXl5cV1dXV1deXV1wZ29vbW1mZ29lTWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkT09PT09PTT89PDo7PTo2NzY2Njg6Oz5ra2trbGxsazk0NDQ1NGRkZGRkZGRkZDU6OE9eVF9aXV1XV1dXV1dXV1tdZWtgbm1tbXpsdV1kZGR3ZGRkZH9kZGRkZGRkZGRkZGRkZE9PTk9PT0I8PDw8PD04NDU1OTk5Ozs8a2tra2xsbGtRZGRkZDRkZGRkZGRkZGRkOztOR1dVXV5XV1dXV1dXV1dXXF1dUW1tbm5tbm5dZGRkgWRkZGR+iGRkZGRkZGRkZGRkZE9PT09PT08/OTw9Pj04NmQ2ODg2Nzo6PWpqamtsa2traGRkZGRkZGRkZGQ1NWRkZDlNU09PXV1ZV1dXWFhYWFhXV1ddXVFtbW1udH97YEVkZH5kZGRkjWRkZGRkZGRkZGRkZGRPT09PT09LPDc5Oj09NjRkODc3NTc9Ojxpampra2tqampQZGRkZGRkZGRkZGRkZGQ5UFRYZF5eV1dXWFhYWFhYV1dXVl1ebW1sa19yYVZLO2SHZGRkZGRkZGRkZGRkZGRkZGRkWVVPT09OQj83OTk7Pzo2NTg2Njg5OTY7ampra2trampqaTxkZGRkZGRkZGRkZGRkO0Z6ZF1eV1dXWFhYWFhYWFhXV1deX2hramloWl1bTGRkhGRkZGRkZGRkZGRkZGRkZGRkcmpjT09PRUJAOTk5Oj04ZDU4ODk7Ozc4PGhra2tra2ppaWhXNWRkZGRkZGRkZGRkZDtMUU1eXVdXWFhYWFhYWFhYWFdXXl9baGdnZ1NgY1ZkZIBkZGRkZGRkZGRkZGRkZGRkeHlxZlBPREFAPzY2OTk8OTQ3ODo6Ozw5OTtVa2tra2tqampoaGM2ZGRkZGRkZGRkZGRUXVlNX15XV1hYWFhYWVlYWFhXV1dfVWdnZ2dFZm5oZGR5i4uKb2RkZGRkZGRkfnV6bHFyeWZKQEFCPjs2NTk5Ozc2ODk5PD88PDw7VGpqampqampqaWhnUDlkZGRkZGRkZGREXmNhW19XV1dYWFhYWVlZWVhYWFdXX15mZmZmRnN5dGdkaYWFi4VzZGRkZGRkZGRkdnNwfWddOTc8Pjw4NTU3ODk1NTg2OEBAPD0+PFNfa2tqamppamhpZ2ZiTDVkZGRkZGRkRFpiYGBgV1dYWFhYWVlZWVlYWFhXV19eZWVlZEaCjH5sZG5kZGRkZGRkZGRkZGRkZGxwbGRTO2Q0Nz07ODY2Njg3Nzg4ODg8QDw9PDY4VWxrampqaWlpaGdmZmVLN2RkZGRkZDZMWFlgYFdYWFhYWVlZWVlZWFhYWFtgXmRjY2NGjoqDbGR6ZGRkZGRkZGRkZGRkZHB6eXVuY0dkZDY5Ojk3OTo5OTk5OTg5QD48Ozs3O1RVampqamlpaGdmZmZlZF01ZGRkQEJNREpHYGBYWFhYWFlZWVlZWVhYWFhfX19iY2NfdIyOgGtkZGRkZGRkZGRkZGSEdGJ1fnxbamI+ZGQ1OTo6ODg5ODo5OTg5OkE/PDo9Ojw9VWhqamppaGhnZmZlZWRjYkBkZEFLVVBSTV1gWFhYWFlZWVlZWVhYWFhYX19fYWFiW32OjIZ3ZIxkZGRkZGSNZGRkXmxyent4b2lVNTU1NTY2OTk5ODk5OTg4OTg9Q0M8Pzk2N1ZUamppaWdoZmZlZGRkY2JhR2RATVJkVUxOYF9ZWVlZWVlZWVlYWFhYWF9fX2BgYVGNZI5kemRkZGRkZGSHiWRkZHR4dHZzZGFVODU1ODc2Njc5OTk4OTk5OTo/SE5OS0VBOTo7VlNpaGhoZ2ZlZGJjY2JhYWBHSFdPXmRhUGBgWVlZWVlZWVlZWFhYV15eSF9fYF9+ZGSMhnlkaWRkZGRkY3KBZGSMiX1sZGQ5ODY1NTU5NTY3ODc2ODg4OTo5PElPT09JRDw5NzpWVGdoaGdmZGNiYmJhYWBgX0ZOV2NpZVJgYGBZWVlYWVlZWFhYV19fX11eX19QcImFZIuHZGSEZGRkZHtjZGRkZGR3TmRkNTU1NWQ2Ozg2OzY1Nzk4Njk7Ojw/TFBPSkg4Nzg6O1dVVGhmZWNjYmJiYGBgYGBfR1tgZV9JT2BgXlhYWVlZWVhYV15eX1tdXV5fUWh8foCKZGRkZGRkZGRkZGRkZGRkZktkZDU4Njc4OTk4NTg3Nzc4ODc6Ozo8S0tOTkhAOTk6ODc6PlZTZWViY2NjYmFgYGBfXl5cXlNMcXJkYWFgWVhZWVlZWF5eXk9cXV1eTE5iZm9wXmRkZGRkZGRkZGRkZGRkZENkZGQ2ODc2OTg3Nzc3Nzc2Nzg6ODw8P0tMSERDPTc3ODc2Nzg6VFJOYmNjY2JhYGBgYWJiX2JlcXN/b2NgYWFeWVlZXV5eXltbXFxdXD5UcHJ8d2pkZGRkZGRkZGRkZGRkZGRkZGQ2Nzk6ODk3NjY0NTc2NTY4Nzc9PEFDRj9EOTc3Njc3Nzc3ODg6UU1iYmNiX19gYGFhYWBfZ3OAeXxyYWFhYGBfX19eXltcXFxcXTY6bX6EhH1xZGRqZGRkZGRkZGRkZGRkZGRkZDc5Ojw7Ojc2ZGQ2NzU1ODg5Ojk6OTk3NzY2NzY3Nzc3Nzc3NzhKTWFhYGBfX2FhYWFhXF5ygIl9bWJSWWBgYF9dXFtcXFxcXTY4OXiGioeAcmRkZGRkZGRkZGRkZGRkZGRkZGQ2ODo8PDs2NWRkNzg2Nzg4ODg6ODg4ODk4ODg5OTg3ODg3NmQ2Nz5MYGFhYF9gYWFhYVdcc354gHVMS11dXV1dXFxcXFxcXDQ3OWaAiIp4gG1kZGRkZGRkZGRkZGRkZGRkZGQ0Njk5OTo5ODZkNTc3NTY4ODc2Njg4Nzg4Ojk4ODg4Nzg4OTg2NWQ1SFBhYWBfYGFhYWFeTnd/b4JLX15eXl1dXV1dXV1cTDRkNztzhImIe31kZGRkZGmFZGRkZGRkZGQ0NGRkNjc3ODk5OTk5NzY3NjU0Nzk5Nzc3NjY4OTk5Ojk4ODc3ODg3NjVkZDdNYGFgX11hYWBgX09PSkhfXl9fXl5eXV1dXV1aSTZkZDdHc36FhYB1ZGRkZGRkeHtkZGRkZGRGQj5kZDc4Ojo5ODc4OTg2Nzg3Nzc4OTc4Nzc3OTk4Nzg4Nzc3OD5BODo3ZGQ2OU5fX2BhYWBgYGBPSkdgX15fX19eXl1dV01JNjY2NzQ4TW10el1xVmRkZGRkZHWKZGRkZGRkbEpEOzo4OTk5Ojo3ODk4ODg5OTo6Ojk3Nzc2Nzg4NzY2Nzg4OFBXV0tPSD01NDVOXl9gYWFgYWBgTUhgYF9fX19KR0VAOTc2NjY3Nzg4PExhbGxoYWRkZGRkZGRxiGRkZGRkin5jSEFBOjk4OTo4Nzc4ODc5OTs8Ozo8PTw7ODg4ODY2NTc4OD5YXlxZUk1DNmRkNlVfYGBgYGFhYFpcYGBgX0w2ZGQ0NTVkNTc4ODc2Oz9cZm9jWWRkZGRkZGRkaohkemRkZGSGa0hAQDs2NjY5ODg3Nzc3OTo5ODg4Ozs7Ojs8PTs5Ozk4ODhAWl9gXVRKQjQ0NTdLX2BgYGFgYGBeYGBfYEo1ZGRkNTU1NTU2ODk4Oz5SgX56cF5kZGRkZGRkZGCFZGRkZGRkZFBAP0E6NTY3OjY1Nzc2ODo6Nzc4OTg5ODc5OTk3Nzo7OTg4PFhbXF1USDZkNTQ1Sl9gYGFhXV9gX19gX0w2NWQ1NzY2NTY2Njo8O0FJYW55enFrZGRkZGRkZGRkgWRkZGRkZGRBQEA/N2Q2ODk1ZDU2Njg5NzY3ODg4ODc3ODY2NzY4ODg3NjlDT1hUSkk1ZDU1ZDheX15eXl9fYGBgYFk3NzY3Nzc3NjY1NTY9Pj9BTmJ6eXJ4Z2RkZGRkZGRkZGSKZGRkZGRkPj4+ODc1Nzo4NmQ0Njc4ODc3NzY4Nzc3ODc3NjY2ODg5Njc4PD9JTUxENjU2NWQ1W15eXl5fX2BgYGFENzc3Nzg4ODc1NGRkO0BNU1FdVm9wfFZkZGRkZGRkZGRkc2RkZGRkZDk1NTc5ODc5ODZkNDY4ODg4NzU3ODc3ODk4NzU3Nzc3ODY3OTk6Pz8+OzRkNjVkN1deXl5fXl9gYGFfNzc3ODg3Nzk4NWRkOj49VlpWW1xeX2RkZGRkZGRkZGRkZGRkZGRkZGQ2ZDQ3Nzc4ODg4NTU2Nzg5OTY2NzY3ODg5OTk4ODg3Nzg3OkJQUktBODhkNDU1ZDVJXl5eX19fYGBgTDc1Njg4ODc7Ozg1ZDw9OlJXWWRkYFxkZGRkZGRkZGRkZGRkZF+HZGR0Pjo1NjY3Ojo3ODc3NzY2Nzg6ODg4OTg4OTk4Nzg3Nzc4OT9KVFVPS0Y4NDU2NjQ3Sl5eXl9cX19gYD43Njc4ODg4PEJAOENAPzpBTmRgYV5YZGRkZGRkZGRkZGRkZGRVanJ2Zko/OTg3OTg5Nzk4NjY2Nzc2OTw5Nzg3Nzg4NjY3NTY2ODg8RE9RS0xIODU1NzdkN0hdXl5eX19gYWA6Nzc3ODk3OD5MTUdQTT45SmReYExQZGRkZGRkZGRkZGRkZGRkZFxoaVRQZVg7OzY2NDU4NzU1Nzc4ODg4Nzk4Nzc4ODc2NjQ2NTc3ODk8PEZEQDc0ZDY2NThIXV1eXl9fYGFfNzY1NDU3ODlATU5NUE08P11iYF9PR2RkZGRkZGRkZGRkZGRkZGRKaHV7fn1uPTw2NWRkODk3Njc4Ojo5ODg6Ojg4OTg4ODg2ODc4Nzc2Njc7Ojc2ZDU2NjY5SV1dXl5fYGBhTDg3NjU2NTg6P0pNTkZCPmxpZ2FcTmRkZGRkZGRkZGRkZGRkZGRkPGh4gYWEfzo4NzY1NTo6ODc2Njg4NjY3ODg4ODg4OTk3ODk4ODc3Nzc2NjY3NTU2Njc4OUhdXV5eX19gYEs4ODY3NzY3OUFESkhFRHx6cmpiZGRkZGRkZGRkZGRkZGRkZGRkZGRhd4NxeINDODY2Nzg5Ojg5ODg4Nzc2NTY2Njc3Nzc3Njg3Nzc3NjY3Nzc3NjY1NjY3ODpIXFxdXVpeX19GNzc1ZGQ2NTY4P0VCd4GDgHhrZGRkZGRkZGRkZGRkZGRkZGRkZGRkZG5/foN+UD07Ojk4Oj9AQT5BQkI9ODc1Njg2NTU2ODk4Nzc3NjY2NjY2NjY2NTY3Nzc7SFxdXV1dXl9gQzY2NzZkNTQ1ZGQ1OH2BhIJwZ2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkb3t/enBRPDo7ODxAR0dDTlVTTkQ5Ojg3NWQ0Njc4ODg3NjU1NTU1NTU1NTU2Nzc2OkhcXV1dXV5gYEA2Njc1NWRkZGQ1TnN8gIJ+bmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZDZsYU87ODo9P0hJQ1FZXVRORUhGOjY1NTY2Nzc3NjU1NTU1NjY1NTU1NjY2NztHXF1dXl1eYGBDNzY1Njg0ZGRkQFRudXt4UlVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkQldPWFxhWkZHSU5YhVxaUklIRj84NzU2Nzc3NzY2NjY1NjY2NjU1NTY2NjhDRlxdXV1dX19fSzY2Nzc3NTRkUWRkYmtwb1FkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ/VGtwcmpIQkVfimRaWEZLSUM2Nzc1Njc2NjY2NjY2NTY2NjY1NTU2Njc5R1lbXFxdWF1dXVo2NjY3Nzc4QmNrbGZjZV1CZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFRtdHdEPD1kfGRHREZFQDw2NTU1NjU2NTY2NjY2NTY3Nzc2NjY2Njc3N0ZaW1xdXV1dXV1dNjU2Nzg7PElja2xmY1tPZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZnJ6UFBlZ2RZQEA+PThkZGRkNDU1NjY3NTY2Nzc4OTk4NzY2Njc3NjVGW1xcXl5dXV1dXElkNDY5PT89VmNkZ25fTmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEtxfXdYaVBnc3JsRDg3ZGRkNTU1NjY2NWQ1Nzc3ODk4Nzc2NjY2NzU5RFtbXF1dXF1dXFxaR2Q0ODw+OFVUYWhnZj1kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkXXp4amhPeoKDdEM5NzRkZGRkNDY3NTU0NDY1Njc3NzY1NjU1Njc3O0RaW1tcXFxcXFxbW0pIOTk/RV1RTE1ZTkVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRqdnh1bH6KjIg8PDk3NGRkNDU1NjU0NDU1NTY3ODk2NjY0NTY3NkZGW1tbXFxcXFxbXFtbSkpKSllnZlZNTWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHV7eHJpjGSNgT05NzVkZDQ1NjU0ZGRkNTY3Nzk5NzY2ZDU2NjVGWltbW1xcXFxcW1tbW1tLS1BodGpjTWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkdnmBhomNjX9AOjZkZDU2NTU3ZGRkZGQ1Nzk4NzY3Njc2NjY8RlpaW1tbW1tcXFtbW1tbW1hbZW11a2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR7g4eAdYh+ZVVGZGQ1NTU0ZGRkNjU1NTY3Nzc3NzU3NjU6RkZXWltbW1tbW1tbW1taW1paWltlZVdkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHKDjIuFeWlaSTc2NjY1ZGRkNElUVVE4NjY3Nzc2NTVkPUZGWlpaWltbWltbW1tbW1taWltbWllkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR+fXVsYU9LOzk4NjZbYWNcX2JhXldCNjc2NzY0ZEZGSVpaWlpbW1tbW1taW1paWVpaW1tkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRQUlNOSUs+cHBqZGRnaGhmW0M2Nzg1ZERHR1hZWlpaW1tbW1taWlpaWlhaWlpaZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFRXTlVrdXN8dGGKZGtmaWBFODc5N0ZHSElYWVlZWVlbW1taWlpaWlpaWVpaZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRKV1habXR4hX9kZGZmal5APjw4OkpITFBTWFhZWVlXWltaWlpaWlpZWllkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZDdZXm90gnlkbnN3dW5fQEFASUpKTV90b2FXWFhYWVlaWlpaWVlZWFlYZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZElPbHV8aWxyenp1ZV1UR0pJSlNrdHhtVlZXWFlZWlpZWVlYWFhUZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRIS1pncXh5cGhhS0tLS01aaGxscFZWWFhYWVlZWVhYV1RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkRktMVmRrY29VVVhZWFhYWFdXVTlkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkSE9kSU1YWFdXVldVZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZA==","ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRQVFRUVFRUVFNkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkU1RUg4WGhoWFhFRUVFRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVFRUVYKEhISFhISFhVRUVFRSZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVFRXW1t9g4ODhIODhIWFg1ZVVFRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVFRbW1tcW1xcW1xcXIOFhYZlXVtgZmVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVVRbW1tcXFtcXFxcXFtbW4SHh2JjZmZkZWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVFVZW1xcXFxbXFxcXFxbW1tbh4hzfINkZHFkXGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVFpcXFxcXFxcXFxcW1tcXFxcXHV5eIuJZHNxfGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVFlbXFxbXFxcW1xcXFxcXFxcXF1dYn5kZGR5amZsbGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFJSVFRcW1xcXFxcXFxcXFxcXFxcXFxdW2J3hYiGfGZmbG1sZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUf1VXXFxcXFxcXF1dXF1dXV1dXV1cXVtiZG5udXNmZmlsamtrZ2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUgYODXV1dXV1dXV1dXV1dXV1dXV1dXV5dYX1xZmZmZWVmZmlqa2ttbmlkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRPVIOEhHtdXV1dXV1dXV1eXF1dXV1dXV1eXmBueGZsZmZmZWZmaWpqbW5uZ2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkU4CCg4NdXV1cXV1eXV5eXl1eXl5eXl1eXl5gZG5lZWZmZmZnbHZ4dG1sbWlhYGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkUFSCgoJeXV1dXlteXl5eXl5eXl5eXl5eXl5eYGNkZWVmaGZncopkZGRkhm9hYmJiYWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFRUg4ODXl5eXl5dXl5eXl5fXl5eXV5eXl5eX2FkZGVmZnBmaIxkZGRkZGSIa2BhYWJlZWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVYODgl9eXl9fXl5eXl9fX15eXl5eXl9fX19iZGVlZmxwZm5kZGRkZGRkjWtjaXBjZWlnZWJkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRTVFiDg35fX19dXV9fX19cXl9dX19fX19fX19dYmRlZmt4em55ZGRkZGRkZIdnZHJ1bXyAfnpyZmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVVdcg4NfX19fX19fX19fX19gYF9gX19fX19gX2NkZWVncHRwemRkZGRkZGR/bWVpbGuAgYKAZGR8YmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRMVlpfX4ODgV9fX19fX19fX19gYGBeYGBgYGBgYGBjZGVmZmd+g4FkZGRkZGSIbG9pd3lte36AZGRxdWZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVl1wcWOCg4NgYGBfX2BgYGBgYGBgYGBgYGBgYGBgYmVlZmZofYODhGRkZGRkeGhnZm1yanqBgXxsbWhnaWlpZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRka2p/hoSAfYSEYWBgYGBgYGBgYGBgYWFfYGBgYGFhYWJlZWZmZnF1b3aDZGRkfWdmZmZpdXhwbnZwcGhoa3p7dGlnZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZG1xh2SOioGFhHtgYGBgYGBgYGFgYWFhXmBhYWFhYWBhZWVmZmZnZ3F3cH+DcWdnZmZmeIlkh3lraXBqaHyLZId4Z2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHBvdYdkZIp9bXxiYWBgYWFhYWFgYGFhYWBcYWFhYWFhYGVlZmZngHNtbWxmZmdnZmZnZ3tkZIuCa2p5amuFZGRkhXNkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGdxcnKDh4mDcmVjYmJgYWFhYWFhYWFhYWFhYWFhYWJiYmFkZmZnhYmGhHFmZmZmZmdnZ2d1ZGSKgmt3fXp0hYpkZGR+ZWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRucnp0eX9/dH14ZWRjY2FhYWFhYWFhYWFhYWFiYmJiYmJiYmVmZ4qGhoZvZmZnZmZnZ2eCZGRki3lndXx3cIOGi2SNd2VkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRtcXJ0c3Jyb2p8eWV7dWVsZGJiYmFgX2FhYWFiYmJiYmJiYl9kZn2Gg4OEZmZmZmZmZmZnZGRkdHZrZ2doaWqBhY2JfmdmWWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkcXJzdHN3b21pZ2VleHR2enVkZGRkY2JiYmJiYmJiYmJiYmJjY2Rle4SDfWZmZmdmZmZmZ2RkeGdnZ2dnaGdoan9/eGRlYlRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkb3J6d3VzendpZmRjZGRldHt3aWVlZWRkYWJiYmNjY2NjY2JjY2RiYmVmdWdmZmZnZ2dnZ2tzdGdnZ2dnZmVkZWVmaG5mY15cXF1kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkaG9yc3h8cWxmYl9dXV9iY2NpZ2ZmZmVqbGhiYmNjY15iY2NjYmNkZGRiZWZmZmZmZ2d3hYh6fmdmZ2ZmZWdnZ2dnZmZoZ2ZlYl1dWGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhucXNxb2lqa2pqaWddXFxhY2RkiYtwgX96bGBjY2RkZGRkZGRkZGRkY2BlZ2ZmZ2dvjIuLfWhnZ2dlZ2dnZ2dnZ2dlZ2hnZmVjXV1kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRla25tbW9ubWxra2pqaWhoZV1iZGRucYOAem9jZGRkZGRkZGRkY2VlZWVlZGVmZ2Znc4mLi3lnZ2dkZ2dnZ2dnZ2dnZmRoZ2dmZF5dZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZWdocXBwb25tbGxramppaWhoZ2RgY2V7fnhsZGJlZWVjZGRkZGRlZWVlZWVkZWZmZ2d+iYh4ZmZhZ2dnZ2dnZ2dnZ2dnZmdnZmReXVxkZGRkZGRkZGRkZGRkZGRkZGRkZGReZGdzc3JxcXBvb25tbGxrampqaWlpaWhfZWhmbHFiZGRkZGVkZGVlZGVlZWVlZWNmbnNnaHR4aWVmZmdnZ2dnZ2dnZ2dnZ2dnZ2eAeFxaZGRkZGRkZGRkZGRkZGRkZGRkZGRkY2R0dXRzc3JxamhoaGlpbGxra2tramtra2hhZWZzZWFkZGRlZWVlZWVlZWVmZmZiZmdwdGhnZ2RnZ2dmZ2dnZ2dnZ2dnZ2dnZmd/d3ZcXWRkZGRkZGRkZGRkZGRkZGRkZGRkX2B3eHR0dHNsbm9vb21tbGpoZ2tsbGxsbGxsbGNkb2ZjZWVlZWVlZWVkZWVlZWZmZmNndnhyZmRmZ2dnZ2ZmZ2dnZ2ZnZ2dnZ2VnZ2ZjXl1kZGRkZGRkZGRkZGRkZGRkZGRkZGBgeXh1dHFzdHR0dHNycHNybmxta2hsbW1sbW1sa2RnZmRlZWVlZWVlZWNmZmVmZmZmZXR2aGRnZ2dnZ2dmZmZmZ2VnZ2dnZ2ZmZmdlY2BfXWRkZGRkZGRkZGRkZGRkZGRkZF9genp1dXN3eXp7e3iIdHN4eHl2dHFwdGtsbm5tbW1tZmdjZmZmZmZmZmZmZmZmZmZmZmNnZ2ZmZ2dnaGdnZ2ZmZmdnZ2ZnZ2dnZ2VnZWRhYV9kZGRkZGRkZGRkZGRkZGRkZGRgeHp1dXV5e3xkfX18iXyEhoKMioh+fHt2cGxvbm5ubW1mZWZmZmZmZmZmZmZmZmdnZmZkZ2hlZ2dnZ2hnZ2dnZWhnZ2dnZWdnZ2dlZ2d2YGFkZGRkZGRkZGRkZGRkZGRkZGRfYHt5dnV7fmRkZIV+fYaNZGRkZGRkZGRkhYR9bmxvb29ubmdjZmZmZmZmZmdnZ2dnZ2ZmZWZtZGdnZ2dnZ2dnZGdnZ2dnZ2dnZ2dnZWdwcWJiYGRkZGRkZGRkZGRkZGRkZGRkYHt7d3Z6foCAZIKKiGRkZGRkZGRkZGRkZGRkiX6Gf29wcG5uZmBmZmZmZWVmZ2dnZ2dnZ2dqdGVnZ2dnZ2dmZ2dnZ2dnZ2dnZ2dnZ2Vnb3FqY2RkZGRkZGRkZGRkZGRkZGRkYGB8eHd2fohkZGSOZGRkZGRkZGRkZGRkZGRkZGRkjYpwbnBwb25lZ2ZmZ2ZnZmZnZWZnZ2dnZWtmZ2dnZ2dlZmdnZ2dnZ2dnZ2dnZ2dmcoJ+Z2JkZGRkZGRkZGRkZGRkZGRkZGF7fHd2fIBkZIGIZGRkZGRkZGRkZGRkZGRkZGRkZGSMgnFucG9vb2dnZ2dnZ2ZmZ2dmZ2dnZ2RnZmdnZ2dnaGdnZ2dmZ2dnZ2dnZ2dnZXeCgmhhYWRkZGRkZGRkZGRkZGRkZF9hfXx3d39kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZH91dG1wb29uaGdoaGdnZ2dnZ2dnaGdkZ2dlZ2dnZ2dnZ2dnZmdnZ2hnZ2hnZ2N0gX5pYmJkZGRkZGRkZGRkZGRkZGRhYXx3d3xkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkenRsb3BubmdnaGhnZ2dnZ2dlaGdnZmdnZmVnZ2dnZ2dnZ2dmZ2dnZ2dnZ2dlZWhsZGJiZGRkZGRkZGRkZGRkZGRkYmJ8d3dkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIZybWtwb25uZ2hnZ2dnZ2dnaGhnZ2hlZ2dnZ2dnZ2dnZ2dnZmVnZ2dnZ2dnZ2VmZ2RiYmRkZGRkZGRkZGRkZGRkZGN5fHh5gWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSJcm9taW9vb2lnZ2dnZ2dnZ2doaGhoZWdnZ2dnZ2dnZ2dnZ2doZ2dnZ2dnZ2dlZ29kY2NeZGRkZGRkZGRkZGRkZGRkeHt4fWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkjX1xdWlvb29vZ2dnZ2doaGdnaGhoaGdnZ2VnZ2dnZ2dnZ2dnZ2dnZmdnZ2dnZWd1ZGRlYWRkZGRkZGRkZGRkZGReZGV5eGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZI18cnd2bG9vb2hoZ2dnaGhoaGhoaGhnZ2dlZ2dnZ2dnZ2doZ2dnZmdnZ2dnZmRnbmNlZWRkZGRkZGRkZGRkZGRkZHN2eXeAZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkdnNxb2twcG9tZ2dnZ2hoZ2hoaGhoZ2VnZ2doZ2dnZ2NnZ2dnZ2ZnZ2dnZ2dlZ3VyZGRkZGRkZGRkZGRkZGRkZHJ2dnZ4ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIJ+b29ubmVnZ2dnZGdoaGhoaGdjZ2dkZ2dnZ2hoZWZmZ2ZjZ2dnZ2dnZmdyb2RkZGRkZGRkZGRkZGRkZGR0dnZ2emRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSLZGSEgXBvb25kaGhoZ2dmZ2dnZ2hoaGdoZ2VlZ2dnZ2dmZmdnZ2dnZ2dnZmhnZGJjYltkZGRkZGRkZGRkZGRkdHZ2dnxkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkg3V4g39ub29uY2hoZ2doaGhoaGhoaGhlZ2dnZWhoaGdnZmdnZ2dnZ2hnZ2doZmRiY2FgZGRkZGRkZGRkZGRkZHR1dnV9ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHZycHlzbW9ubmVoaGdoaGhoaGdoaGhoZWdnZ2VnZ2hlZ2dnZ2dnZ2dnZ2VnaGZkYmJgX2RkZGRkZGRkZGRkZGR1dXZ2ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRzZGRkZGdubW1nZ2hnaGhoaGhnZ2hoZ2dmZ2dkZ2dnZ2doZ2dnZ2dnaGdoaGdmZWRiX2BkZGRkZGRkZGRkZGRkdXZ3d2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR6ZGSDZGRtbm1tZ2RmZ2doZ2dnZ2dnZ2dnZWdnZ2ZnZ2dnaGhnZ2dnZ2VoaGhnZ2ZlZGBhZGRkZGRkZGRkZGRkZHZ2d3hkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkd2RkhomKgG1tbHFzZ2hoaGdnZ2dnaGdnZ2RmZmdlZ2dnZ2dnZ2dnZ2dnaGdoZ2dnZmZhYGRkZGRkZGRkZGRkZGR1d3d4fWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIuNZIptbGxoZWhoaGhnZ2dnZ2dnZ2diZWZnZmZnZ2dnZ2dnZ2dnaGhnZ2ZuaXp+YWBkZGRkZGRkZGRkZGRkbnd3dn5kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSJjmSMbWxsaGVoaGdnZmdnZ2dmZ2dmZmJmZ2dmZmZnZ2dnZ2ZnaGloaGZxdHJ6eGFgZGRkZGRkZGRkZGRkZGR1enqBZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIxkiIaFbmxsbGhnZ2hoZ2dmZ2dnZ2VjZ2ZmY2ZnZ2dmZWZmZmdoaWloZ2dmc3R6gmdjYGRkZGRkZGRkZGRkZGRkeXt7fWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRxcGhob25sbGtoaGRoaGdoZ2dnZ2ZmZWZmZmFlZ2dnaGhoaWlpaWloaGZma3SGiYSBZGBkZGRkZGRkZGRkZGRkZHp7e3xkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRzc3Ntb29tbGxocXVuYmdnZ2dnZ2ZmZmZmZWVkZGZmZ2hpcndzbWlogIplZWhzgIODf3ZkZGRkZGRkZGRkZGRkZGR6e3x7ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkcnJycnBvbWtsaGhyZmJnZ2dnZmZmZmZlZWVkZGFlZmZnhGRkZImMiIV8ZG1pZoWEg4dnZGRkZGRkZGRkZGRkZGRke3x9fGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHJycnJvbm1saWloZ2djZ2ZmZmZmZWVlZWVkZGRiY3B2Zo1kZGSLh45kjHFycm10cXpnZGRkZGRkZGRkZGRkZGRkZHx9f31kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRycnJxb21tbGloaGdmZWZmZmZmZWVlZWVkZGRjXV5weG1kZGRkjYZkbWNxc3JzdHBmZ2RkZGRkZGRkZGRkZGRkZGR+f4B8ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkc3Jyb29tbGlpaGhnZ2ZlZWZmZWVlZGRkX2NjYmJiX2pwZGRkZGSCZmNiYWJicnVwZ2dkZGRkZGRkZGRkZGRkZGRkfX5/fIxkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkcnJxb29ubWtpaGhoZ2doZWVlZWVlZGRjZGNjYmJiYWFha4pkZGSMfWViYmFgYGFvamdnZGRkZGRkZGRkZGRkZGRkZG14fXiNZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHppcG9ubW1qaWhoZ2dmeHRlZWVlZGRkY2NjYmJiYWFgX2JwfoR+emhlYmFhYF9wc3NyZGRkZGRkZGRkZGRkZGRkZGRkZmp1fGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR9cG9vbm5qamlpaGdnZ2hmZGVkZGRkY2FjYmJiYWFgYGBdYmVsZ25lZGJhYGRfc3R0c3BkZGRkZGRkZGRkZGRkZGRkZGdodXlkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHiFiHBvb25ramppaGhoaHaIi21jZGRkZGNjYmJiYWFgYF9fXl5tbW5tYmJhX2hoYXd2dHNxZGRkZGRkZGRkZGRkZGRkZGRoaXN4f2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZI5zfXBvb25ua2pqaWhoa4tkZGSDZGRjY2NjYmJhYWFgYF9fXl5cXWBwbV9fX15lZ2J5d3Z0cGRkZGRkZGRkZGRkZGRkZGRkaGlvdXuBZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkbYBxcG9ua2pzbmlsaIZkZGRkjWNjY2NjY2JhYWBgYF9fX15eXVtdXl5eXl1daGFfeXl3dXNkZGRkZGRkZGRkZGRkZGRkZGRoaXh3fYVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHFqcHBvbmpqcWlwbmpkZGRkZGRlY2NjYmJiYGBgYF9fXl5eXl1dW11dXVxcb3RxYXx7eXZyZGRkZGRkZGRkZGRkZGRkZGRkZGJ5eXh6foxkZGRkZGRkZGRkZGRkZGSAhmRkZGSAbW9vbm5paWhzdnKAZGRkZGR+ZmFiYmJhYWBgYF9fXl5eXV1dXF1aXFxcW210c2F9e3p2ZGRkZGRkZGRkZGRkZGRkZGRkZGRkd3p5eHl7imSCiYCBiGRkZGRkhot4dXWMZGRkb21vbm1saGhoZ2htgGRkZGRka2ZiYmJgYWBgX19fXl5dXVxdXFxcVVlbW1paaGJrb25kTEZkZGRkZGRkZGRkZGRkZGRkZGRkZGR2fHx7fX+Af314eYGBf4KCf315fnRvcG9ra2trb21tbGdnZ2dnaX2NjmRkhWdmZFthYWFgX19eXl5dXV1bW1lbW1tbV1laWVtrd3h0aE1HZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGdrfoB+fn18eHh9f32CgGRkZISEcXJvaWxraW5tbGtmZWVmZ36Gf4KFf2tlZmVgYGBgX19fXl5dXFxcXFxbW1taWlpVWH14c3l4dWxLSGRkZGRkZGRkZGRkZGRkZGRkZGRkZF1lZG+EhIODgXt5eX19gX9kZGSFg3Fxbm9vbmptbGtqZWVlZX+KioSHZWVlZWVleINgX19eXlhcXVxcXFxbW1taWllZWXlqb3Z4eXVjS0lkZGRkZGRkZGRkZGRkZGRkZGRkZGRkYWFiYmJie2h9enl3d318gXh1cm5wcXFxcG9rbGtpaWZkZWaJi4OEg3Jvb2Vkhop2X19eXV1cXFxcXFtbW1paWllZWVlZV193enl0ZGNKZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGREYmJiYF1jan16eHd2dXRzc3NzcnJycnNuamtqaWhnY2Rmf4eBhH5kb3FiX3eNfl9eXl1cXFxcXFtbW1paWlpZWVlYWFZWcXh0anBqVmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRiX1xcXmN+fXl4eHd3dnV1dXRzcoSFfGhlamlmZ2ZhY2mBg4F2Yl9dYWFhfWBdXl1cXFxcXFtbW1paWVlZWVhYWFhTVVpmX3Fqal5kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFJVXXx9e3h4eHh3dnZ1c3ODhYBneYtoZmVlZF5edWByYWJhYWJhYGBgYF5aXFxbW1tbWlpaWVlZWFhYWFhWV1ZWVlRoZmdLZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFxcfH19fn5+eHd3dnV1eH1wZYiFZ2ZlZGRjY2NiYmJiYWFhYGBgX19fWVxbW1tbWlpaWVlYWFhYWFhWV1dWV1ZWVlhGZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkWVlYV3t9fn5+eXd6endiYWZxaWVlZWRjY2JiYmJiYmFhYGBgX19eXl1bWlpaWlpZWVlYWFhYV1dTVldXV1dWVldWPmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRVVlVSUE9SdFZ8fHZeX15gYWFhYGRkYmNiYWFhYWFhYWBfX19fXl1dV1paWlpaWVlYWFhWVldXV1dWVlZWV1dXV0lkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkTExLTVBRU1VXWlxbW1xfYGFgX2FiYWBgYGBhYFlYWFdWV11ybldYWllZWVlYWFhYVFdXV1dXVlZWV1dXV1c8ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRJS01RUFFSVF5dXFxcXFtaWltbW1xdXl1cXFtZWVdXVldgdWx0WFhZWVlYWFhXV1dXV1dXV1dXV1dXV1ZXOWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRLUlJRUlJjYmBdXV1cXFxcXFxcXF1dXFtaYWptamRbe2VucXJVWFhYWFdXVldXV1ZWV1dXV1dXV1dWOGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZE1TUk5OUGNiYWJfXV1dXV1dUlZlZ2dmZXR8enNtaGBnbm5xZlRXV1dXVVNXV1dWVldWV1dXV1dXV2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkSElKSmBjY2NfYWJhTFBUZmhoZ3F9goJ8dG9eVXBwcldbVlZVVlZXVldXVlZXVlVXV1ZXV1ZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ6Oz0/QUNERkpRZGlpaWZseYKEgn5xVlNpaldXWFdUVldXVlZXVlZXV1dXV1ZWV1ZWZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZDc7Oz5AQUNNUFFkZ2JdY2l/hoSCaVBQUlJUU1VXVFZXVlZWV1dXU1dXV1dXV1dVOWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ/QUJEPE5OTk5QUVtiboSDfGFMTF9UT19nW0xXV1dXVldWV1dXV1dXV1dXVmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEhNTGRPVGBucGZNSU97bFlpZmVQV1dXV1dXV1dXV1dXV1dXV1ZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZD1NTkxLSUZ0W2RqaWZmUlZXV1dXV1dXV1ZXV1ZWVldkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRLS0hFV19cV1xkZVZXV1dXV1dWV1dVVlZWVlZVZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEpJRkVHRkdIUE5XV1dXVlZWVldXVlZWVlZVZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRER0RHSEtMV1dXV1ZWVlZXV1ZWVlZQZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEZLNjtUV1dWZFFXVlZkNjVkZGRkZGRkZGRkZGRkZGRkZA=="],lM="////////////////////////////////////////////////////////////////////////////////////5///////////////////////////////+Af///////////////////////////////AB//////////////////////////////+AAf//////////////////////////////AAH9/////////////////////////////gAAAAf///////////////////////////AAAAAAf/////////////////////////4AAAAAAAf////////////////////////wAAAAAAAB////////////////////////gAAAAAAAAP///////////////////////AAAAAAAAAB///////////////////////AAAAAAAAAAP//////////////////////gAAAAAAAAAD//////////////////////gAAAAAAAAAAB/////////////////////wAAAAAAAAAAAP///////////////////+AAAAAAAAAAAAD///////////////////AAAAAAAAAAAAAAf//////////////////wAAAAAAAAAAAAAD//////////////////4AAAAAAAAAAAAAAP/////////////////wAAAAAAAAAAAAAAD/////////////////gAAAAAAAAAAAAAADv////////////////AAAAAAAAAAAAAAAA4////////////////AAAAAAAAAAAAAAAOOP///////////////gADgAAAAAAAAAAADuD///////////////gAA4AAAAAAAAAAAD/g///////////////wAAOAAAAAAAAAAAA/4AB/////////////4AAAAAAAAAAAAAAAP8AAP////////////8AAAAAAAAAAAAAAAAfAAB////////////+AAAAAAAAAAAAAAAABwAAH////////////AAAAAAAAAAAAAAAAAAAAA////////////gAAAAAAAAAAAAAAAAAAAAD///////////gAAAAAAAAAAAAf//wAAAAAH//////////wAAAAAAAAAAAA////4AAAAA//////////8AAAAAAAAAAAA/////wAAAAP//////////AAAAAAAAAAAA//////AAAAB//////////AAAAAAAAAAAAf/////+AAAAf/////////gAAAAAAAAAAAH//////4AAAD/////////wAAAAAAAAAAAB///////gAAA/////////gAAAAAOAAAAAA///////+AAAH////////4OAAAADgAAAAAP///////4AAA////////+DgA4AA4AAAAAH////////gAAP////////A4AOAAAAAAAAB////////+AAAf///////gAADgAAAAAAAAf////////wAAH///////wAAAAAAAAAAAAP/////////AAB///////8AAAAAAAAAAAAD/////////8AAP//////+AAAAAAAAAAAAB//////////gAB///////gABwAAAAAAAAAf/////////8AAP//////gAAcAAAAA/AAAH//////////AAD//////gAAHAAAAA/4AAD//////////wAAP/////4AAAAAAAA//AAA//////////8AAB/////8AAAAAAAA//8AAP/////////8AAA/////+AAAAAAAAf//gAD/////////+AAAP/////AAAAAAAAP//8AA//////////gAAD/////gAfAAAAAH///AAP/////////8AAAP////wD//AAAAD///wAD//////////AAAD////8D//8AAAB///8AA//////////wAAA////+B///wAAA////AAf/////////4AAAD////g///+AAAf///wAH/////////+AAAA////wf///wAAP///8AB//////////AAA4H///8H///+AAH////AAf/////////wAAOA////D////gAD////wAH/////////4AADwH///g////4AA////8AB/////////4AAAcA///4f////AAf////AAf////////8AAAHAP//8P////wAP////wAH/////////AAAAAB//+D////8AD////8AB/////////AAAAAAf/+B/////AB/////AAf////////gAAAAAH//gf////wAf////wAH////////4AAAAAB//wH////8AH////8AB////////4AAAAAAP/gB/////AD/////AAf///////8AAAAAAH/4A//5//wA/////wAH///////+AAAAAAB//AP/4f/8Af////8AB////////gAAAAAA//wD/8H/+AH/////AAf///////AAAAAAAP/8A/+A//gB/////wAH///////gAAAAAAD//AP/gP/wA/////8AB///////AAAAAAAAf/wD/4H/8AP/////AAP//////gAAAAAAAH/4B/+B/+AD/////wAD//////wAAAAAAAB/+Af4Af/gB/////8AA//////8AAAAAAAAf/AH+AH/4Af/////AAP/////8AAAAAAAAH/wB/AB/8AH/////wAB//////AAAAAAAAB/4APwAf/AD/////8AAf/////wAAAAAAAAf+AD8AH/wA//////AAH/////4AAAAAAAAH/gA/gAf4Af/////wAA/////+AAAAAAAAB/4AH8AAeAH/////8AAP/////gAAAAAAAAB+AAPAAHAD//////AAB/////+AAAAAAAAA/gABwABwA//////wAAf/////gAAAAAAAAP4AAAAAcAf/////8AAD/////4AAAAAAAAD+AAAADgAP//////AAA/////8AAAAAAAAA/AAAAA4AH//////wAAH/////AAAAAAAAAPwAAAAOAH//////+AAA////+AAAAAAAAAB8AAHAAAD///////gAAH////AAAAAAAAAAfAABwAAD///////4AAAf///wAAAAAAAAADwAAcAAH///////+AAAH///4AAAAAAAAAA8AAAAAB////////wAAA////AAAAAAAAAAPAAAAAAf///////8AAAD///4AAAAAAAAABwAAAAAH////////AAAAP///AAAAAAAAAA8AAAAAAf///////4AAAB///4AAAAAAAAAPAAAAAAH///////+AAAAP//+AAAAAAAAADwAAAHAB////////wAAAA//zgAAAAAAAAA+AAABwAf///////8AAAAH/wAAAAAAAAAAPgAAAcAP////////gAAAA/8AAAAAAAAAAH4AAAAAH////////8AAAAD/AAAAAAAAAAB+AAAAAH/////////gAAAAfwBwAAAAAAAAf4AAAB//////////4AAAAD8AcAAAAAADgD+AAAA///////////gAAAAfgHAAAAAAB4A/gAAAP//////////8AAAAD8AAAAAAAAeAfwAAAD///////////gAAAAfAAAAAAAAPgH+AAAA///////////8AAAADwAAAAAAADwB/gAAAP///////////wAAAAcAAAAAAAB8A/4AAAH////////////AAAAHAAAAAAAA/AP+AAAP////////////4AAAAAAAAAAAAPwD/gAAD/////////////gAAAAAAAAAAAH8A/8AAA/////////////8AAAAAAAAAAAD+AP/AAAf/////////////wAAAAAAAAAAB/gB/wAAH/////////////+AAAAAAAAAAA/wA/4AAB//////////////wAAAAAAAAAAf8AP+AAA///////////////AAAAAAAAAAP/AD/4AAP//////////////4AAAAAAAAAH/wA/+4AD//////////////+AAAAAAAAAH/4Af/+Ac///////////////wAAAAAAAAH/+AH//gHv//////////////+AAAAAAAAD//AD//wB////////////////wAAAAAAAD//wA//wAf///////////////8AAAAAAAP//4AP/+AAf///////////////gAAAAAP///+AH//gAH///////////////4AAAAAf////gB//4AA////////////////AAAAAf////4Af/+AAH///////////+H//wAAAAf////+Af//gAA////////////gP/8AAAAP/////AH//4AAP///////////wD//gAAAH/////wB//+AAD///////////8B//4AAAD/////8A///gAB////////////Af/+AAAB//////AP//8AAf///////////8P//gAAA//////gD///AAH////////////j//8AAAf/////wA///4AB////////////////AAAH/////+AH///AA////////////////wAAD//////gD///wAP///////////////8AAA//////45////wD////////////////AAAP/////8P////8A////////////////wAAH//////D/////AP///////////////+AAB//////wH////+f////////////n///gAAf/////8D/////v////////////x///4AAP//////A//////////////////8f//+AAD//////gf////5/////////////n///gAA//////wH////+ff///////////////4AAP/////wB/////wf///////////////+AAD/////4A/////+P7///////////////gAB/////8Af/////j8f//////////////4AAf/////AP/////4/H//////////////+AAH/////gP//////AB///////////////gAB/////wH//////wAf//////////////4AAf////4D//////+AH//////////////+AAH////8B///////wB///////////////AAB////8Af//////+Af//////////////wAAf///+AP///////gH//////////////8AAH////AD///////+B///////////////AAB////wB////////wD//////////////wAAf///4Af////////8//////////////8AAH///8AP/////////n//////////////AAB////AH/////////4f/////////////wAAf///gB//////////Dz////////////8AAH///AA//////////8AP////////////AAB///gAP//////////Af/f//////////gAAP//wAP//////////4H/v//////////4AAD//8AD//////////+B/j//////////+AAA///AA///////////wfz///////////gAAH//wAP//////////+D5///////////4AAB//+AD///////////g9///////////+AAAP//gB///////////8P/D//////////AAAB//4D////////////h/gf/////////wAAAf/8A////////////8D4H/////////8AAAB/+Af////////////g+B//////////AAAAP/HH////////////8Pgf/////////gAAAAABz/////////////g4H/////////4AAAAAAd/////////////4AB/////////+AAAAAAA//////////////AAP/////////gAAAAAAf/////////////4AD/////////wAAAAAAP//////////////AA/////////8AAAAAAD//////////////4AP////////+AAAAAAB///////////////AAH////////gAAAAAA///////////////+AB////////wAAAAAAf///////////////8Af//+B///8AAAAAAH////////////////8D//+AH//+AAAAAAB//////////////////H/4AAf//AAAAAAA//////////////////4P+AAB//wAAAAAAP//////////////////APAAAP/4AAAAAAH//////////////////wHAAAP/8AAAAAAD//////////////////+BwAAP/+AAAAAAH///////////////////wcAAH/+AAAAAAB////////////////////OAAB//AAAAAAA////////////////////7gAAf/AAAAAAAf////////////////////+AAD/gAAAAAAP//////////////////////AAAAAAAAAAP//////////////////////4AAAAAAAAAH///////////////////////AAAAAAAAAH//////////////////////////4AAAAAH////////////////////////////jgAAH/////////////////////////////+AAH//////////////////////////////+D////////////////////////////////////////////8=",cM=["AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHBYMAAAAAAAAADAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABIWIyQtHx0aCQlBQT5AQDs7OQkIBwgGBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB0gIiYwMjIoJhtBRkdHSkpFRUNBDAwLCgkHBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACImSlNcXWNjWFc4Sk5OT2RkXV1GRC8cHBwXCwsIBwQDAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANZY2VlcHFybGxgSUtoamlqam5ubE1KLSclIyAQExMQDw8NBQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFCQpeXmlzdHV/f3t6bWplb3Byc35+f3BwZDo1LispIBMaHR8gHRkQAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIDExLixVdHaBgXeAgoGHh4d/cHF/goSEgIGBdG5rODIxLiccHyEjJCIeGw8EAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABxAuS01ZWUhaZnd4g4N7gISDh4eHf3V3gYKEhICBgYB/bTYyMTAqISQmKCgoIh8ZBwYEBQwMDQwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACCEwO2FiXl5ebW57e4KDfX6EhYaHh352eIGCgoKIiYmCgHZhMTAwKyQpLCwpKScjHA4MCgoOFRYWCQcCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABMtOFZjZGRkZW97fYKCgIJ9hIWDg4V6dnuHio2NiomJhYB2ck09MComKy4tKCcnIxwQDhAQISEXFxQUCgQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzOlVkZW1tbGZse32CgoOCgISEhIODfHl7h4mNjYqKhoV0dHBUUkxBJisuLCcoKCEZDxAQFCUkKSkXFA4FAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzNj9XZmdtbWxlbHF2eoCCgX+AhIWEfXt5e4KGjIuJiYeEfm5cXFpSRTIoKyonKCcfFw0QJSYmLy0rIyMPBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAtND5XXGdobWpqa2tvdnp/fn9+dn9/fXtud3qChIyLh4eFhX5ta2taV05FJSoqKCgiGxYLFiUnLS8tKyUlEA4FAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDs+V1xnaG5qa2traWpwcHR4eXp7enp6eHV4gYKCh4eAhoZ8bmxsaFlORyIjIycmHRgMDhcnLC0tKyolJRoPCgMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAATE7P0VcX2BtaG1oaF9geHp9fn+AgICAgH99e3eBgYaHgIOCbm5ycWpnTjwjIR0eHhQRCw4YJy0uKioqKhwcGQgFAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8zSktFWl9faWhvbmh2en1/gYOEhIWFhYSEgn98gYF9fn5tbW9rc3JpZk00IyEfIB8SEhAIGBknJCsqKiohHRAJCAYDAgAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGMkxOVVpdXmhoaGh4fH+ChIaHiImJiYmJiIaEgHx8eHhmbG9vbXFualdKOR4fICAfHx4QEBcjKiwoJyMjIRYODw0JCAcLDAwNAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACU5RVVZXUVZlZWV4fH+DhoiKi4yMjY2NjIuKh4SAe3Zxa2JtbWtuaWpeRhseHx0eHR8eEAkGISosKCYjIRcWDlljY2VlX10XEhQVEwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEw5OUFRWVlVWVl53fICDhomLjY6PkJCQkI+OjIqHg396dW9oaGdma2phXUMTHBweHiAgFRMJCRAgIiQlIR4VE25xdXZ2d3d3bWEXFxcAAAAAAAAAAAAAAAAAAAAAAAAAAA0WGiIkQU9RUlNVVlt2e3+DhomMjpCRkpKTkpKRkI+MiYaCfnlybFxiZmpoUEggFBMbHh4hIBMRCQkJFBYXGRkYZm50d3iHiH18e3dzaRgYDQAAAAAAAAAAAAAAAAAAAAAAAAAWHiQrKydGUlJXVlVzeX6ChomMj5GTk5SUlJSUk5KQjouIhIB7dW5lWl5bVEoqIR0QEh0dHBsPCwYFCAgPERUXWXF2eYiPkpSTk41+eXJmGRgAAAAAAAAAAAAAAAAAAAAAAAAAFx4pLS8wM1BRVlVbd3uAhIiLjpGTlJWVlpaVlZSTkY+NiYaCfXdwZ1NTUU0rKyEdGQ4PFQ0MAwYEBQYICBEVF3F1hZCVmJubm5iVkIl6dGQYBwAAAAAAAAAAAAAAAAAAAAAAABcoLy4wMDRFRkVQcXh9goaKjZCSlJaWl5eWlpWUk5KQjYqHg354cWk4KS0tKikgIh8DAwUEAwIDAwQGCAkOE2h3h5CXnp+io6OjnZaSiHhwEgsDAAAAAAAAAAAAAAAAAAAAAAAUKDA8Pj45Oz0/VHV6foOHi46RlJWXl5eXl5aWlZSTkY6Lh4N+eHFpXSAnLi0jICEeAwQEAgICAgMEBQcJDGNxeI2XnKGkpqmppKGalo57dWENCAAAAAAAAAAAAAAAAAAAAAAACS4xPj8/Oz09Qld1en+DiIyPkpWWmJiYmJiXlpWVk5GOi4eDfnhxaVwgJCwrIyEdDQMCAgIBAgIDAwQGCAtodHuRnqKlqKqrq6aknpaPhHdiDQsGAAAAAAAAAAAAAAAAAAAAASo/QUtMRkdHQUNYdnt/hIiMkJOVl5iZmpqamZiXlZORjouHg354cWlbHh8dHh8XDw0DBAIBAQECAgMEBQcHa3R8lp+kp6urrKuppqCakYR5agwMCwcAAAAAAAAAAAAAAAAAACQsP0FLTEpGRkFDWHZ7f4SIjJCelZeZmpubm5uZmJaUkY6Kh4J9d3BoLgsIFBYWEBAQCQMCAgEBAgIDBAUGB212hpWepaiqq6yrqaeimpGHeWsMDBAQDggAAAAAAAAAAAAAAAMuNDlBSkpJUExIQFZ2e3+EiJ2lp6aXmJqbnJybm5mWlJCNioaBfHZuZiUJBxIZGxsYGRcDAgIBAQICAgMEBQZtdoaVnaOnqaurqailopmPh3ZqDRASEhQSCgAAAAAAAAAAAAAFLjA6OkdHSE9MSD9Rcnt/hJqlp6iplpiam5ubm5uZlpSQjYmFgHp0bWQyMzMwJR0cHhoXDAICAQECAgMDBAUGbXaGkpyipqqqqqino5+Vi3p2VxARFxcVFQ8LAAAAAAAAAAAABi0wPkdJSEpKSEk/S1l6f46ZoKipqZWXmJmampuamZaTkIyIg354cWpfOzo5NzQuGx0aFw4DAgEBAgIDBAUFBl91fJGZnaSoqKempKKZk4h5dAwOFhgaGhcSEAoAAAAAAAAAAwYLMj9BQUNJSUhJPkRRXX6PmqClp6aYlZaXmJmZmZiWk5CLh4J7dW9mOzs7OTg0MCodGxoUBQIBAgIDAwQGBwcIdXiMkpefpKSko6CZlot6dnNhZmpqamNgFxMQAAAAAAAAAAMGDDI2QEdJSUhEQ0E/SVWKjJqfo6OhoJ+UlJWWlpeWlJGOiYR/eXNrOjktHyMuMjArHB0bEwUCAgIDBAQFBgYHB3N1fIqTlpydl5WVlY18eXNqbnB0dHRzcmpeEg4AAAAAAAACBQgmKzxFRkREQzw9PEJOio6Zm6GgoKGgkJGSkpOTkpGOioaBfHVrNSwsLB8XGSMrKiEaEwwCAQIDAwQEBQUGBgcHa3R4jI2Uk5OPjod2d3VtfIKFiIiIhH5ybhUeGxoMAAAAAAQJDhIvMTM5Ozs6OTguSVKNjpucnqGgoJORj46Ojo6MioaCfXItMC4tLCofGisqJCUgDw4LAgIDAwMEBQYGBgcHBwhidXeBgoWEgnVzcGlwfoSJjpGRjIuHdXJiIR4cGRIAAAAECQwcLjc7PDw7Ojk2KS82OIuQmpudn56VkpKIiYmIh4SACQkOKCkpKigjHR0rKx0fGwYGAQECAgMEBAUGBgcHCAgICQlvcHBvc3JvbAxucoWJkpWZmJaTjIVzbSgoJBoVFQAAAAAQIy43PT08Ozk4NyokIjOKjY6RkpqUlJGRhYKBfwoJCQkJDhccGRodHh4dHBcUBAYFAgEBAgMDBAUFBgYHBwgICQkJCgpaWgoLCwsMbYGHkpaYnJyYlZGJgW5eKCQkIxgWAAAAFSIsNT09PDk4ODcpIR8dFoWJkZKSk5GKg4ALCgoKCgkJCQkNDRkZHB4eHRwGAwMGBQIBAgMDBAQFBQYGBwgICAkJCQoKCgoLCwsLWHCBiZOXmpycmZeSioRwaiYkJCMaFwAAABUgKzU8PDk3ODc0KykeGRUeH3SJin5+DAsLCwoKCgoJCQkJAwQFBgQdHRoDBgMDAgIBAgIDAwQEBQUGBwcICAkJCQoKCgoLCwsLC1txgImTl5qbm5qXk4uEcWomJSEhExEAAAIUHikzOzs5ODc0KywqJhoUFR0gHxULDAwLCwsLCgoKCQkJCQUFBQQDBAQEBAMCAgICAgICAwMEBAUGBgcHCAgJCQkKCgoKCwsLCwtacX6IkpeZmpqZl5KKg3FkJCMhHRMRAAACEx0oMTk6OTgxLzAvLS4lGBIXFwwJCQwMCwsLCgoKCgoJCQkGBQUEBAMDAgIBAQECAgICAgMDBAQFBgYHCAkKCQoLCwsLXl8LCwsLDG50h4+Xl5iXlpOOiHVuXSAgIRsTEAAAAA4YJzAyNDczLy8wLy0uJBgLCAkJCQkMDAsLCwsKCgoKCgkHBgYFBAQDAwICAQEBAQICAgIDAwQEBQYHCAkJCgoKC3Byc3Rzc3NyaQxpc4CIjJSUk5KPiIJyaVkeHRwbEQIAAAAKFBojKy4tJCQvLi0tJiIQCAgICQkJCQsMCwsLCgoKCgoJBwYGBQQEAwICAgICAgEBAQICAwMEBQUGBwgJCgoKb3V3g4SHh4R2d3VtC250goiMjYmKh4FzcGEPGxoTBgMCAAACBgsRFRcVICcnMDAvLSIbDggICAgICAgICgsLCwoKCgoICAcGBQUEAwMCAgICAgICAQECAgMDBAUGBgcICAkKanN3iY2Oj5CPjot7dW1gbXR8gYSEgnV0cGIRDQoJBgQDAgAACw4OERIUExcnJy0tLSYiDQcHCAgICAgICAgJCQoKCgkJCQgHBgUFBAMDAgICAgEBAgECAgICAgQEBQcGBwgJXHR2jJCTl5iYmJGPioJ0Z2RwcXFxcW9vbV8UDAoJBwUDAgEAAA8REhwcFxcTFhcXFw8JBwcHBwcHBwgICAgICQoJCgkKCQgIBwYFBAQDAwICAgIBAgIBAgICAgMEBAQFBgcKCml1iY+Ym5ycnp2al46Gdm4LC2pqYGZmXVkQDQ0JCAUEAgEAABUXFx4fHxcXFBUUFBMLCQcHBwcHBwcHBwcICAgLCAkICQgHCAcGBQQEAwMCAgICAQICAQICAgMCAwQEBQYHCldud4yVmZ2fn5+enJqQi3lyYgsLCwsLDAwPDw4NCQYDAwIAAAAVFx8fHx8cGxUVFBMSDwYGBgYGBgcHBwcICAgHBwcHBgYGBgYHBQUEBAQDAwMCAgICAQIBAwECAgMDBAUGBwhgcoeNl5ufoKCgoJ+blo16dWIKCgoLCwsLDAwNDAYFAgAAAAAAFRYfHh4bHBsVFRMSEg8FBgYGBgYGBwcHCAcGBgYGBgUFBQUFBAQEBAMDAwMDAgICAgIBAQEBAgIDAwQEBQcIYnOHjpebn6ChoaCempaPhXZgCgoKCgsLCwsODgsGBgAAAAAADxUVHB0dHRobFBUUEhIPBgYGBgYGBgYGCAcGBQUFBQUFBAQEBAMDAwMCAgICAQECAQEBAQEBAQICAgMEBAUGCGJzgI6YnJ+foaGfnJqSjnp2YAoKCgoKCgoKDg4MBgYAAAAAAA0SFB8gHh0eFRMUFBIQBgYGBgUFBgYFBgYFBQQEBAQEBAMDAwMCAgICAgEBAQEAAAAAAAABAQEBAgIDAwQFBgYJcHmLkZydn5+fn5uYkI14cWAJCQkKCgoKCgoNBwYFAAAAAAAAAA8PFhYbGxQTDA4MBwUFBQUFBQUFBQcEBAQEAwMDAwMDAgICAgIBAQEBAQEAAAAAAAAAAAEBAQICAwMEBAYGCW51io+Vm5ubm5qZko+Fd24KCQkJCQkJCgoJCAYFBAAAAAAAAAALDRUVGhcTCAkICQYFBQUEBAQEBAQFAwMDAwMCAgICAgICAQEBAQEBAAAAAAAAAAAAAAABAQECAgMDAwQFBQUGbYKHj5KXl5eSkI6HeXVkCggICAkJCQkJDg4LCAAAAAAAAAAAAAcREhgWCQYJCAoIBQUFBAQDAwQEAwQEAgICAgICAQEBAQEBAQAAAAAAAAAAAAAAAAAAAQEBAQICAwMEBAQFBWhwgIeKi42MjIuFendoCAgHCAgICAgJCw4PDgkAAAAAAAAAAAAAAAYGAAADBAUIBgQEBAQDAwMDBQUDAwEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAABAQECAgIDAwMEBAQEaHJ0fn6BgX9+eHJnBwgHBwcHCAgICAoPEA0IAAAAAAAAAAAAAAAAAAkLDAMDBAQEBAMDAwICAQQEAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQICAgIDAwMDAwMDcHFvb3NxcGplBQcHBgYHBwcHCAgGCwsLAwAAAAAAAAAAAAAAAAsWFxYVFQoEAwMDAwICAgECAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQICAgICAgIDAwMDAwMDAwMEBAUFBgYGBgcHBwcGBgUFBAIAAAAAAAAAAAAAAAANFhcZGRcOAwMDAgICAgEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQECAgICAgICAgICAgMDAwQFBQUFBQYGBwcHBgYHBQMBAAAAAAAAAAAAAAAADhcXGRkXDwsDAgICAgEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAgICAgMEBAUFBQUGBgYGBgYGBwUCAQAAAAAAAAAAAAAAABAYGxsYFw8MAwICAgEBAQEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQICAwQEBAUFBQYGBgYGCwoHAgEAAAAAAAAAAAAAAAQREhsbHB0TDAMCAgEBAQAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAwMDBAQEBAUFBgYHDhMTCgEAAAAAAAAAAAAAAAAEChIYGhobEwkCAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQICAwMDBAQEBQUMDxoVGhkJAgAAAAAAAAAAAAAAAAkNFxkYGREJAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgMDAwQEBAQEDxAcHBsaDg0AAAAAAAAAAAAAAAAAAAsMDQ0FAgQDAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQICAwMDBAQEDA8XHBwbGQ8OAAAAAAAAAAAAAAAAAAAFDA8QEAwFBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAEAAAEBAgICAwMDAwwXHBwcGBYTBwAAAAAAAAAAAAAAAAAEDRIUFBQSDAYDAAAAAAAAAAAAAAAEBQUFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAABAQECAgICAwIMGBwdHBsVCwYAAAAAAAAAAAAAAAAABxEVFRQUExAGBQAAAAAAAAAAAAAGBg4ODgYFAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQICAgIHDBUcHRwVFAoAAAAAAAAAAAAAAAAAAAcSFhYUFBQRBgUCAAAAAAAAAAADDgsODhIRBwYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQAACAgNDhcVFQoGAAAAAAAAAAAAAAAAAAAHEhYVExQUEgYEAAAAAAAAAAAAAw4OExMTEg4HBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAABAQEAAAYGAQkKCwsGAQAAAAAAAAAAAAAAAAAABhEVFRQUFA4GBwIAAAAAAAAAAAINEBMUFxcOCAUAAAAAAAAAAAAAAAAAAAECAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgYHBwQGBgkLBgEAAAAAAAAAAAAAAAAAAAAKFRUUEw4ICwsAAAAAAAAAAAAACg4RFRgYDwgDAAAAAAAAAAAAAAAAAAACAwMCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwoMDg8NBwYHCQUAAAAAAAAAAAAAAAAAAAAAAAoTExEQExMQBwYAAAAAAAAAAAAIEBUVEw0JAwQCAAAAAAAAAAAAAAAAAgICAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgNDxETEg0FAwAAAAAAAAAAAAAAAAAAAAAAAAAABwUSEhMTEQ4MBAAAAAAAAAAABg0OEAsKBgQEAwAAAAAAAAAAAAAAAAEBAgIHBwIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJEBAUFBMRCQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHERIPERENEQQAAAAAAAAAAAAAAQIAAAEDAwMAAAAAAAAAAAAAAAAAAAICBwgIAQAAAAAAAAAAAAAAAAAAAAAAAAAACgsMDBATFRQTEgkAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwoKEBERERIOAAAAAAAAAAAAAAAAAAAAAgEAAAAAAAAAAAAAAAAAAAEDBwoJCAUAAAAAAAAAAAAAAAAAAAAAAAAGCQsQEREOEhQUEw4FAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALCwwMEhMQCgAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAABAwcKCw0HAAAAAAAAAAAAAAAAAAAAAAABChESEREREQ8TExIJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgsMDAwRDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECwsMBwAAAAAAAAAAAAAAAAAAAAAAAgsUFRMSEhEPDQsDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgDAwICAgECAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgIBAAAAAAAAAAAAAAAAAAAAAAAAAQMExQXGBMNCwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAcKCAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADBhQVFhcSDQoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgQJDAsCAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUSFBMQEAwCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIMDgoODgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQ4OBAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABDQ8ODg0GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBQMAAAADAwIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYHDw4HAwICAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICQcEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwsKBQYHBwUEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIDAgAACAkDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMJCggGBgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQFBQYFAAEDAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACCwsHBwYBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEHBwYHBwUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsLCAcGAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBgYDCAgIBwgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICggHBAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgcICAgJCQkKCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUGBwcEAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgKCAgICAkJCgMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcHBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICAgIGCAkJBAMEAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIEBAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQFAAAEAwICAgIJCQQDAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAwEAAgICAAAAAAAAAAAAAAAAAAAAAAAAAAUEBQACBgQCAwMAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECAgAAAAAAAAAAAAAAAAAAAAAAAAAFBQEAAgcGBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwUCAAEGBgUEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcFAQAAAAUFBAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAABAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==","AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwcCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHCQ8NDgcHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADBwoQDw8QDQsGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQQIEA0QEQ0NCQACBQcHBgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIEDhELDxAIAAAABAcJCgkIBgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgUECwoIBwQAAAQHCQoKCAYCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQoKCA0NCQgAAAcICQUEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPEA8OFBQIAAAAAAEAAAAAAAAFBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGBgQCAAAAAAAAAAAAAAAAAAAAAAAADxAQDhgaFwUAAAAAAAAAAAEEBg0GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGCw4PCwIAAAAAAAAAAAAAAAAAAAAAAgsRDw8PCwgAAAAAAAAAAAAEBA8QDwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEDBgwPEAwBAAAAAAAAAAAAAAAAAAAAAAgLCw4TEgsDAAAAAAAAAAAABQoPEA8OAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQgICAoHAwUODAYGAQAAAAAAAAAAAAAAAAAAAAAGCgsLCgsJAAAAAAAAAAAAAAsQDwoODgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA4PFBQLCAIEBQMGBgAAAAAAAAAAAAAAAAAAAAAAAAEKCggAAAAAAAAAAAAAABkaISIeHAYCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACxETFxgXEAkBAAAABQUAAAAAAQAAAAAAAAAAAAABAQEBAQMAAAAAAAAAAAAAAAAZGyIjHhsFAAAAAwYICAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBAUFRQZGBEJAAABCQsGAgIAAQEAAAAAAAAAAAAAAQEBAQEBAAAAAAAAAAAAAAAAAAADBAMCAAAAAAYIDg8ODAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAwSGBoWFRUPAAAACgoLCQICAgIBAQEBAQEBAQEBAQEBAgEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHDA8QEREOBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkNFBobSBUAAAAAAQoODgkDAgICAQEBAQEBAQEBAgIBAQICAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAABg0REhQTEAwDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAULDT0/Tk9PMgAAAAcKDg0JCQMCAgEBAQEBAQEBAQICAgECAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKERMUFBENBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECRIvNjdCRFJTUj86AAAFCw0MDAkDAgICAgIBAQECAgICAgICAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASExIRDAcBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECAoSOD5BRFBUVFNDPQAPDwoLCgoJAgICAgICAQECAgICAgICAgICAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADRAQDQsDAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACw8UFFFTVVRPVFRTRD0hIR4aFhAAAAICAgICAgICAgICAgICAgMDAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQHCgkHDhAPCgYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQgQEhNSV1lZWFFRUEQkIyIfGhYTAAACAgICAgICAgICAgIDAgMDAwQDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECg4YGRISAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAEPEBAQUVdZWVhTVU9BJSMgFBQTEgAAAAICAgICAgICAgICAwMDAwQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABRASGBkTEwoAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQgINEJGV1dVVFJFQzkXFxYWExIAAAAAAQICAgMDAwMDAwMDAwMEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEPEhYXGRkVEAAAAAAAAAAAAAAAAAAAAAAAAAMFAQEBBDJARUdHTkhHREI6FBQUDhIRAAAAAAABAgIDAwMDAwMDAwMDBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQECQsREhkZFhARAAAAAAAAAAAAAAAAAAAAAAkKDggBAgUFCAsLREhIR0E/NwsLCwgAAAAAAAAAAAACAwMDAwMDAwMDAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQRERANDg8ZFgAAAAAAAAAAAAAAAAAAABcYHR0MAwIJCQoNDEFGRkQYMRUMDAsAAAAAAAAAAAAAAAIDAwMDAwMDAwMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBBAKDhAcFxgGAAAAAAAAAAAAAAAAABwcIiIdEw8NBQcKCw4RQkM/GBcLDAwKAAAAAAAAAAAAAAAAAgMDAwMDAwMEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADBAQEBAQFCBUVHh4TCAAAAAAAAAAAAAAAAA4cIyMjJiouLy8vLiojCzo6FRQJCQsKAAAAAAAAAAAAAAAAAAACAwMDAwMEBAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMEBAQEBQ4UFB4eEw8CAAAAAAAAAAAAAAAWHSMjLDE0Nzg5OTg2MSsKAxARCAcHAAAAAAAAAAAAAAAAAAAAAgMDAwMDAwQCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwQEBAUNEBQWFhAOAgAAAAAAAAAAAAAPFBgbLjQ4PD9AQUFAPTo1LAEHCgkAAAAAAAAAAAAAAAAAAAAAAAIDAwMDBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADBAQFBAsVFxYTBwUCAAAAAAAAAAAADxETGjU7P0JFRkZGRUNBOzQpDQ0JAwAAAAAAAAAAAAAAAAAAAAACAwMDBAQEAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAoLAAQFBQUEBAkUEQYGBQAAAAAAAAAAEA8NDzY8QUVJSktLS0lIRT85MA0NCQkAAAAAAAAAAAAAAAAAAAAAAwMDAwMEAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAwNCwYDBAQEBAUFAgAFBgUBAAAAAAAMExcWFCI7QUdMT1BQUFBNS0hDPTQKDw8IAAAAAAAAAAAAAAAAAAAAAAMDAwMDAwMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoMDAsHBwcEBAQEBQUGCAQEAQAAAAADEx0dJCQ3P0VKUFNUWFhUUlBMR0A3CQwLCAAAAAAAAAAAAAAAAAAAAAADAwMDAwMDAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKCwoMDAcGBAQEBQUGBwgIAQAAAAAADhodHSQjOUFIT1JZXV1cVlRSTklCOQQFCAgAAAAAAAAAAAAAAAAAAAAAAwMDAwMDAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoLBwkLCwQFBQUFBgkICAAAAAAAAA4bHR4eGztCSlBYW11eXVtVVE9JQwAAAQAAAAAAAAAAAAAAAAAAAAAAAAMDAwMDAwMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGBQsHCAUFBQUECAYAAAAAAAANHR4fHhs7Q0pPWFthYmFcVlNQSkMAAAAAAAAAAAAAAAAAAAAAAAAAAAACAwMDAwMDAwIAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAAAAAAAAAAMCBwcFBQQEBAEGBQEAAAAAERsdHBsbOkJLVFlcW2FeXlZST0o2AAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMDAwMDAwMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcHBAQEBAQKCgcIAAAAABYaHB4cGzhESlNXWltgYF1UUU1GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDAwMDAwMDAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBAMEBAQECgoICAQAAAAWGhwdHBo0QUpOV1heYGBVUU1KRAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAwMDAwMDAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAABAQEBAcLDQoAAAAKFhoeHhsWMD5GTVRUWVpWU1BOSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgIDAwMDAwMDAwAAAAAAAAAAAAAAAAAAAAAAABEWEAAAAAAAAAAAAAAAAAAAAAQEBAQHCwwKAgAADBYaHh4bGRU7P2trYl9VU1NPTkcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICAwMDAwMDAwMCAAAAAAAAAAAAAAAAAAAAABUWFwAAAAAAAAAAAAAAAAAAAAADBAQDAwkGAAAAAA0WGRsbVlpbWG5wcGhkUlBPTklCAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAwMDAwMDAwICAgAAAAAAAAAAAAAAAAAAABAWFQAAAAAAAAAAAAAAAAAAAAAAAAMDAwICAQAAAAAMFRYYGVtfYWFyc3JsZEtMTEtFCgkBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDAwMDAwICAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgEBAQADBAEAChARFRVcYWNscnNybCMlJSUTCQoKAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAwMDAwMCAgICAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEECAgGAAEPERAPWmF0dHJycGliXlYKBwoLCgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMDAwMDAgICAgIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBDBESDQMAFRkZcHV4eXl2bnFlZGBYCwsJCwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAwMDAwICAgICAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAChAUExAEBxodHXB2eXp5d3FyZGRfWAkIBwQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMDAgICAgICAgEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAARFRIMBBonKVJdYnd5eHVyYWFhWgoKCgcFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAgMDAgICAgEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIEBERDgcbJypOWl9iYmFjY2ENBwkKCgoEAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIDAwICAgIBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBkaFxcMExwiMS8mIRlfYmJgCAkJCgkIBQIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgICAgIBAQEAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABEZGRcXCxMbIjAtJh8TWl5eWw8OCgcGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICAgICAQEAAAAAAAAAAAAAAAAAAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsWFxQWEQ8AExkaJSYiCRBWVRcYEwsDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQICAQEBAAAAAAAAAAAAAAAAAAIDAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEDxAVFhEOABkbIiIfIRcbHB4eHhkIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAAAAAAAAAAAAAAAAAAAAAAUFCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkMDBEQAAAcIyIkJCAaLjgjIyMdAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAABAQUGCwsKAAAAAAAAAAAAAAAAAAAAAAAAAAQGCQkIAgAAHyMkIyMjLD85JiYlHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEGDA4LCwUAAAAAAAAAAAAAAAAAAAAAAAIIDA0MCgUAAB0jJSMiIz4/JicmJB0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBhAQEBAGAgAAAAAAAAAAAAAAAAAAAAAGDQ8PDgsGAAAdIyUjJD9AIycnJCMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcOEA8PBwAAAAAAAAAAAAAAAAAAAAAACg8QEA4MBgAAERofHyQ/PyMlJSQhAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJDAwNDQcAAAAAAAAAAAAAAAAAAAAABAwPEA8MCwQAAAAXHh4XNh4hIiIiHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwwLDA0AAAAAAAAAAAAAAAAAAAAAAAUNDw8ODAoAAAAAAA0REhMaHR0dHxQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFCw0ODQsHAAAAAAAHDxISExoaGxsKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgYJCQYGAAAAAAAABQ8TFBMWFxcWCgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKBAQCAAAAAAAAAAMOExQTISEaFA0DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYMDAwFAAAAAAAAAAABDhIaICEjJBwUBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDA0NDQMAAAAAAAAAAA0SGiAnKiYmIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQ4REAkDAAAAAAAAAAAFEhsjKCklJiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkKDQ0LBgAAAAAAAAAAAA4bIyYmKCkeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAUNDAAAAAAAAAAAAAAEFRwfJicnJQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGGhcUAAAAAAAAAAAAAAAAABEcHSMiIyIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAbHCAbDAAAAAAAAAAAAAAAAAAAAA4ZGBEGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAaICEeAAAAAAAAAAAAAAAAAAAAAAACBgkIAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGxcAAAAAAAAAAAAAAAAAAAAAAAAAAAEGCAkKCQIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgIBAAAAAAAAAAAAAAAAAAAAAAAAAAABBwsNDg0LAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJCQgFAgAAAAAAAAAAAAAAAAAAAAAAAAAAAQgMDg4NDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALDAwLCAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAHDA0LDQwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKDA0NDAgDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwoMDQ0LBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFCgwNDQwGAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAADCQsLCQUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQkLDAwLBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQDAAAAAAAAAAAAAAgSDgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMHCQkJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBQUFAgAAAA4bGgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwQDAwQFBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwYHBwMAAAkcHBsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMEBAICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMGCQkAAAEVHR0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBAQFBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgoKCAICGBcFBAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBQUDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQKCgkDAgcLDAsIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMDAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQkJBwYJDxAQDgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEHCQkICRAREREAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwgIBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQkKCw0QERERDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIICAcEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHCQ0ODw8REAsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAcIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgMDhEREA4KAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQwQERANCAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoLCgcDAAAAAAAAAAQFBQQFAQIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQcHCQoIBRgaAwMCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMHDQwPICQiGgMDAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFCAwMEiYlHAcGAwAAAAAAAAAABwcFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwcNDSMkBwkJCQcCAAAAAAAAAwcKCQMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADCQoiAwUJCQkHAgAAAAAAAAIICgkFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFCAkIBgIAAAAAAAACCAgLCQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQECAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==","AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwNDQ4ODQ0LAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDQ0ODg0NDQ0NAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACw0NDQ0NDQ0NDQ0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDA0NDQ0NDQ0ODgAAAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgAAAAAADA0NDg4OAAABGBcKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADQ4ODgcTIyUXFhgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAODw4PDyUmHhYYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAw4JERMgHQgQDAMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACRETIBwJAwMEBAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcNDg8OCQQDBAQDAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoMDQwAAAAAAAAAAAAAAAAAAAAAAAAAAAAACwoHCAcBAgMDAwMDAwQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANDQ0NDAAAAAAAAAAAAAAAAAAAAAAAAAAABQ0LAgQBAQEBAgMDBAQEBQQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADQ0NDQkAAAAAAAAAAAAAAAAAAAAAAAAAAAQJCgIEAgEBAQMFBgYGBAQEAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAwMDQ0AAAAAAAAAAAAAAAAAAAAAAAAAAAAABQQBAgEBAQMNEhMUExELBAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwNDQwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQEGBgENFxsdHh4cFg0EAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDQ0MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBBQUFEhocHiAgIBgRBAAEAwABAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAwMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBCAkJBRQZGxweICAbEAMFCAcICgoKCA0WFgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA0MDAoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQgJCQcUFxgZHB8fHQ8DBQcHCwwMDAsfGBUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANDA0LAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEECQ0NEhYWFxodHhYLBQcJCAoMDBgYHBcNDQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQQDDAwNDQAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQoNDRAVFhcYGxoPBAUHCQgJDAwYGBQNDQICAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICCg0NDAwNDQ0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEJDA0NEBUXGBgTCAICAwYHCAwMDAoLDwcHCAgFAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBA0REREPDQ0NCwAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQECBQcHCAwSFhYUCgIBAQcPEREOBwcFBwIIDxAQDQcCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAYNEhIRDw0NDQkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQwKBAcHCg0MBQECAQEIERMSEAwECAcEDBEUFBQNBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQYGDREREQ8KCgkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQoQEg8MBQYBAgECAQECCBEUExAMBwwKCg0RExUVEQoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwUICgwODw8MCggAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQkSEhEREQUBAQEBAgIBDgkXFBQQDAcKCgoNDxETExMKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgUGBwoHCwsLCgoJCQkGAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAEKEBEOEA8JAQIBAQECDRobFxkSEAgGCQoIDA0QERERCAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABMTBg8RBwcGBgoKCAoKCAkJBgAAAAAAAAAAAAAAAAAAAAAAAAABCg8REBAPAQEBAQEBARgXICAbBwcEAQQCAgsNEBEPCgEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQSEg0PDgkKCAUCAQEICQcKCQgCAAAAAAAAAAAAAAAAAAAAAAAAAAEEDQ4NCgEBAQEBAQICFCEhCQECAQEBAQECCgsLCAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEEhELDAoJCQcCAQAAAAAFCQkIAgEBAgICAQAAAAAAAAAAAAAAAAAAAAEHBwEBAQEBBQsODQwMEAEBAQEBAQEBAQECBQUBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAYRERARDAMCAgIBAAAAAAEDCxcREQoMCwkDAAAAAAAAAAAAAAAAAAABAQEBAQEBAg4REBAOEQYBAQEBAQEBAQEBAQICAQIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQFEhESEQQEAwMDAgICAgEAABQVFRANDQsJBAAAAAAAAAAAAAAAAAAAAAABAQEBAQUQERAQCgUBAQEBAQEBAQEBAQEBAgICAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECBAUFBQUEBAMDAwMDAgICAgIVExgNDQ0LCQQAAAAAAAAAAAAAAAAAAAABAQEBAQEEDhAQDwgBAQEBAQEBAQEBAQEBAQECAQEGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBAYGBgUFBQQEBAQDAwMCAgICAgIKCgkLCggGBQAAAAAAAAAAAAAAAAABAQEBAQEGBQoODw8IAQEBAQEBAQEBAQEBAQEBAQIBDgwKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgcHBgYGBgUFBQQEBAMDAwMDAwMDAwMDAQIBBgUDAAAAAAAAAAAAAAAAAQEBAQEDBwcHBggIAgEBAQEBAQEBAQEBAQEBAQEBCg0NCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgIBwYGBgYFBAQEBAMDAwMDAwMDAwMDAwMDAQcHAwAAAAAAAAAAAAAAAAEBAQEBAQYICQYBAQEBAQEBAQEBAQEBAQEBAQEBAQwMDgoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgJCAcGBgYGBgYGBgUFBgUEAwMDBAQEAwMDAwMEBgEBAQEAAQEBAQEAAAEBAQEBAQEHCAgGAQEBAQEBAQEBAQEBAQEBAQEBAQECBQYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkJCQgHBwgJCQkJCA8GCAgIBwYGBQYFBAQEBAQEBAMCAQEBAQEBAQEBAQEBAQEBAQEBBgcHAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYJCQkHCAkUCh8KChMRCwwMDg8ODgkJCQcEBAQEBAQEBAEBAQEBAQEBAQEBAQEBAQEBAQECAgEBAQEBAQEBAQEBAgEBAQEBAQEBAQEBCggAAAAAAAAAAAAAAAAAAAAAAAAAAAAJCQkHCQokJB0fDgoREBQUFBkZFxUTExENDAkEBAQEBAQEAQEBAQEBAQEBAQEBAQEBAQEBAgEBAQEBAQEBAQIBAgIBAQEBAQEBAQEBCAkIAAAAAAAAAAAAAAAAAAAAAAAAAAAICgkICAoLIyQfHBAOFxsbHB0eHh4eHhwYFhMODQ0JBQUFBAQBAQEBAQEBAQEBAQEBAQEBAQcHAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQUHBgIAAAAAAAAAAAAAAAAAAAAAAAAACQoJCAocFh0dLREVGyEnJyQmJycnIyMhHx4bExAQDwUFBQUEBAEBAQEBAQEBAQEBAQEBAQEHBwEBAQEBAQEBAQEBAQEBAQEBAQEBAQMMDAkCAAAAAAAAAAAAAAAAAAAAAAAABAoKCAkLHBofHS0sHSQsLi8vMDEwLysqJyUfHRoYFBAMBQUFBAQEAQEBAQEBAQEBAQEBAQEBBAMBAQEBAQICAQEBAQEBAQEBAQEBAQEHDA0MBAAAAAAAAAAAAAAAAAAAAAAAAAoKCggKGhseLjIyLy4zNDQ0NDQ1NTQzMCwqJCEhHRgTDAcGBQUEBAQBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBBwwNDAMAAAAAAAAAAAAAAAAAAAAAAAAKCgoJHR8gLC0zMzg4LzY2NjU1NTU1NDQyLSgoJyEcGBMIBwUFBQQEAgIBAQEBAQEBAgIBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQUMDAsCAAAAAAAAAAAAAAAAAAAAAAAACgoICh0nKSsxLTI3Ojs9QUFAOz8+OTc0MzExMC0lIR0XDQcEBQUEBAQCAgEBAQEBAQECAQECAgICAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgMDAAAAAAAAAAAAAAAAAAAAAAAAAQoKCCEgJiYrMTQ8QkVGSEhJSEhIREE9Ojc5OTYvKyUjGhEFBAUFBQQEAQEBAQEBAQEBAgIBAgIBAgEBAQEBAQEBAQEBAQEBAQEBAQEBAQEEBAEBAAAAAAAAAAAAAAAAAAAAAAcKCgkYGh8rMzs+QExNTU1KSk1OTk1NRj44Ojo4Ly8rJRoQCgcGBQUFBQQBAQEBAQEBAQEBAgICAgIBAQEBAQEBAQEBAQEBAQEBAQEBAQEBBwcAAAAAAAAAAAAAAAAAAAAAAAAFCgkUGxwnMTxAR0xOTk5OTUtQUFBPTk1BQDw5OTcwKyUZEAoICQcFBQUEAgIBAQICAgECAgICAgECAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQcHAAEBAAAAAAAAAAAAAAAAAAAEBwkJGRseKzdBSU9QUE9PT05PUFFRUVBOTUdBPzw8Ni4mHBIKDwgHBQUFBAMCAQECAgICAgICAgIBAgIBAQEBAQEBAQEBAQEBAQEBAQEBAQEHCAYAAAAAAAAAAAAAAAAAAAADBwcJCQ4eKjM7SVBRUVFRUVJUVVVVVFJRUVFRSUhBPDkwJR0THBwWCwoFBQQEAQEBAQEBAgICAgEBAQICAQEBAQECAgIBAQEBAQEBAQEBAQEBBwgGAAAAAAAAAAAAAAAAAAAABQcHCAgWJTI9P0pRUVJUWFxeXF1dXVtYVVJSUklJRjw5LichGRsbFw0MBQUEBAICAgIBAQECAgIBAgIBAgIBAQEBAgICAQEBAQEBAQEBAQECAgYHBQAAAAAAAAAAAAAAAAAAAAUHBwcJGio4Pj9GUVJSWWBmaGhnaGZkYVxXU1JKSUM+NjApJhoYGBgNDAUFBAQCAgICAgICAgICAgICAgICAQEBAgIBAQEBAQEBAQEBAQEBAgIBAAAAAAAAAAAAAAAAAAAAAAAGBwcHCR0uPD8+QUlSWV5obGxub25ta2pjW1dOSkpJRDwxKSYaGRANDQsFBAQEAgICAQICAgIBAQICAgIBAgIBAQICAgEBAQEBAQEBAQEBAQICAQAAAAAAAAAAAAAAAAAAAAAABgcHBxAfLjxAQEZPWGFpbG5wcG9ubmxramJYUU1KSUU8MysjFAceHhsHBAQEBAICAQECAgICAQECAgICAQICAgEBAQEBAQEBAQEBAQEBAgICAQEAAAAAAAAAAAAAAAAAAAAAAAcHBwgTIy8/QEFIU11mb3BxcXBtY2Zqa2poXVROSUlFPjYrGxIgIB4bFQQEBAQBAgIBAgEBAgEBAQICAQECAwIBAQEBAQEBAQEBAQECAgIDAwEBAQAAAAAAAAAAAAAAAAAAAAAHBwgIEyQvP0BBS1VfaXBwcXFpX1xcX2lqaWFVUklIRj0wJhkeICAUFhYLBAQDBwYCAgIBAQEBAQEBAQEBAgMBAQEBAQEBAQEBAQECAQICAgICAQEMAAAAAAAAAAAAAAAAAAAABwcICBAjLz9AQExWYGlxcXBvYV5bWlphaWljVlJNSEA2MzIuJiAZEBERDQQEBAcGAgICAgEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQICAgECAwMMDAwAAAAAAAAAAAAAAAAAAAYHCAgKHjI8QEBLVmBpcXFwZ15cW1pYXmhoZFZSTUU7Ozs6OC8eGRESEhEEAwMCAgICAgIBAQEBAQEBAQEAAQEBAQEBAQEBAQEBAQICAgICBAcGDQsLAAAAAAAAAAAAAAAAAAABBwkJCiE2PD0/RFFcZWpwcGZdW1paWF5oaGNXUEpEP0BAQD00GxcREhIQBAMDAgECAQECAgEBAQEBAQEBAQEBAgECAQEBAQEBAQICAgICAQYHBwwLCAAAAAAAAAAAAAAAAAAAAAgJCQogNjw9P0ROVV5sb29sXlpaWFtkZ2dgVk1FQ0NEREM/NRcWDw4RBAMDAwIBAgICAgIBAQEBAQEBAQEBAQICAgIBAgICAgICAgMCAQEGDg4QDgwAAAAAAAAAAAAAAAAAAAAJCQoKHTM8PUNETFllbW5ubWVeW1xjZ2dmX1VMRUVFRkZFQDUGBgQFBQQDAwQHBwQCAgEBAQEBAQEBAQEBAQABAQICAgMGBgQDAhUREQEBBw8QEA4NBwAAAAAAAAAAAAAAAAAACQkKChYvQkZGRU5ZZGxtbW1raWRnZ2dmY2FUSkhISElJRUAGBgYGBQQEAwMEBwgEAQEBAQEBAQEBAQEBAQEAAQEBAgoRExIRDg4VERAJAgYPEBAPDgcAAAAAAAAAAAAAAAAAAAkKCgohNkZHRkZNWWFqbW1sa2ppZ2dnZGJgVEdJSktLSUQ/BgYGBgUEBAMDAgcHAQEBAQEBAQEBAQEAAAAAAAAFDQYOGBgWExISGR4VFAYFCQ4PDg4BAAAAAAAAAAAAAAAAAAAJCgsLIzdGR0dGS1dbZGtsaWlpaGdmZGRiVU1ISktMTEpDPQYGBgYFBAQDAgICAQEBAQEBAQEBAQEBAAAAAAAABQ0KEhgYFhMQFxgdEgYGBgcJCQkBAAAAAAAAAAAAAAAAAAAACgsLCx8yQ0dHR0hOVlxiZWhoZ2VkY2NjXlBBRkpLTE5LQDoGBgYFBQQEAwICAgEBAQEBAQEBAQAAAAAAAAAAAAYKBBQZGRcVFBcWCwUHBgYHBwUBAQAAAAAAAAAAAAAAAAAAAAoLCwsWKz1HR0dGSVBTVV1iZWVkZGNiV1VKQUVIS0xOSzszBgYGBQQEAwICAgIBAQIBAQEBAQAAAAAAAAAAAAAAAwMTGBkYFRQMBQAAAAEFBwcFAQEAAAAAAAAAAAAAAAAAAAAKCgsLDyE0PkBFRUZISE1UVFhZXVxdW0dHQUFCRUlMS0k1CgYFBQQEBAMDAgICAQwLCQEBAAAAAAAAAAAAAAAAAAABDxIYGBMQCgEAAAAAAwYGBgUBAAAAAAAAAAAAAAAAAAAAAggKCg8YMT4/RUZGRkZHTFBRT09SUU1CQj4+Oz49Pz44KwkFBQUEBAQDAwICAQEJDAsAAAAAAAAAAAAAAAAAAAAAAAQKDg0KCQIAAAAAAAYGBgYGBAAAAAAAAAAAAAAAAAAAAAABAgcJGC0+Pz9ERD4+QURGRENFSUNCQkBDNi8wMDAuIBYPBQUEBAQDAwICAgICDA0NAAAAAAAAAAAAAAAAAAAAAAAABAYFBQQAAAABAgIHBwcHBgUAAAAAAAAAAAAAAAAAAAAAAQIGCA4gMD0/Pz8+PTg8PTU3OjwvQ0NARTYoHR8fGwoRDgUEBAQDAwMCAgINFhoaFQwAAAAAAAAAAAAAAAAAAAAAAAMGBQcFAAAAAQICCAgIBwYFAAAAAAAAAAAAAAAAAAAAAAICBggKFCMtOz9APzk3NjUwMTEvLS08PC8nHxsaGREMDAUFBQQEBQYCAwMKGBoaGhgQAAAAAAAAAAAAAAAAAAAAAAAAAAUGBAAAAAACAQkJCAgHBgAAAAAAAAAAAAAAAAAAAAABAgMHCQsUIyk1Nzo6ODY1LjEwLy4tOzsqJxgaGhkRCwwFBQUEAwcHBQUFExgZGRoaFQIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIHBwUJCQkIBwYAAAAAAAAAAAAAAAAAAAAAAAECCAkJDRchJSU0ODg2Li0wMC8uLSonJR8XGhkYFAoFBQUEBAMEBgcICBQVFhgaGhUBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBwcGCgoKCQgGAAAAAAAAAAAAAAAAAAAAAAAAAAgJCQgKDhcZIykxJCoqJSsuLiQcGxkMFRgZGRUMBQUEBAQCAgUHCAoTExQVGBgKAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgcHBgoKCgkHAAAAAAAAAAAAAAAAAAAAAAAAAAAGCQoKCQoOFBYPDwwOEhMYHB0WDxAIBxASFRURBAUEBAQDAgIBAQMKERISExUTAwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAgcICAYCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUKCgoLCwsLCwoIDAwMDA0dHRgZDg0GBgUGBwMEBAQDAwEBAQEKCxARERISDQIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAQODQsICAgHBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQMLDQ0NDAwMCQoLCwwMGBsgHg4NBgYEBAQEBAQEAwMBAQECEhAQDw8NCwMBAQkIDQAAAAAAAAAAAAAAAAAAAAAAAAALCxELCQgIBwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQ0NDQ0NDAoJCgoMDBoYISAODQUFBQUFBAQEAwMDAQABDhEREBAPBgUEAQAVEQ4AAAAAAAAAAAAAAAAAAAAAAAAACgoRBwkICAcIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJCgoKCgkICgoOEhUKBgYGBQYFBQQDAwMCAgEAARAREA4PDwYGBgISERgXBAAAAAAAAAAAAAAAAAAAAAAAAAAGAAcKCQkICAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABCgoKCQgICAcHBwcHBgYLDg0JAgMDAgIBAQEKEBAPDgkEBgUACBQTDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECAgHCA4DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoKCgoICAgICAcHBwcGDQ8NCwoQEQIBAQEAAA0ODg4HAAAAAAAUCgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABCAcFAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgoKCgoKCgoICAgHBwsODQsUERAMAQEAAAAHBwYGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQDAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJCgoKCgsLCgoIBwkJCwoKDxYVAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAoLCwsKCQoKCQcBAA8JAgEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFCAgKCgcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAQGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMBwkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAwMBAAsKEhEHAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEFCQoJBgMLCgkGBgYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgIECQwMDAkGBAALBgYGAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgICBQoMDQ0MCgcABQYGBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgICAgMIDA0ODQwFAAICBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgAAAQoODg0MAgAAAAAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADDQ0NCgAADQoEAgIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQFBQIABgwKBAQDAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgHAAMEAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="],Tt=28,ha=[0,0,6.5],WA=[2.9,2.17,2.86],yt=([i,e],t)=>[i+ha[t],e+t*Tt],Ii=i=>Math.min(2,Math.max(0,Math.round(i/Tt))),Mp=[2,7.18],An=[{home:[-2.6,-1.55],friend:[-1.55,5.7],yaw:[-1.56,.24],center:[0,1],arch:[-5.75,1.1],gate:[-1.55,7.65],names:["Garden","Garden"],lamps:[[1.2,1.1],[2.32,1.1]],points:[[-1.25,-.7],[-.1,-1.37],[1.62,-1.43],[-2.45,1.5],[.35,2.7],[-1.94,4.03],[-4.82,-.7],[-.86,1.13]]},{home:[-2.22,-5.87],friend:[3,3.97],yaw:[-2.64,.28],center:[-.65,-3.55],arch:[3.03,6.68],gate:[3.48,8.46],entry:[-1.48,-7.55],names:["Coral","Inlet","Cove"],lamps:[[5.63,-1.21],[2.78,1.74],[-1.62,-6.4]],points:[[-.98,-5.38],[-.68,-3.15],[-.45,-1.18],[1.15,.51],[2.78,2.46],[3.18,4.1],[-1.9,-6.75],[4.19,2.65],[6.45,2.08],[7.8,.28],[7.33,1.68],[3.05,5.43]]},{home:[.08,-1.96],friend:[-3.6,-5.2],yaw:[2.87,-2.78],center:[-2.2,-2.65],arch:[.06,4.99],entry:[-5.68,-8.04],names:["Basalt","Ridge","Bend","Pass"],lamps:[[-5.8,.42],[-.9,3.35],[-.25,-2.14],[-4.9,-6.9]],points:[[-1.65,-1.15],[-2.37,1.04],[-1.23,2.64],[-3.31,-3.83],[-4.4,-6],[-2.65,-3.5],[-.32,-1.33],[-3.1,-.84],[-4.11,-.66],[-5.7,1.66],[-2.14,.16],[.2,3.55],[-.7,4.7],[-3.85,-5.17],[-4.99,.68],[-1.9,1.93]]}],vp=([i,e])=>[i-.21,e+.52],cs=An.slice(0,2).map(({gate:i},e)=>[yt(i,e),yt(An[e+1].entry,e+1)]),uM=AM.map(Yu),hM=cM.map(Yu);function dM(i,e,t,n,s){const r=Ii(e),a=r===2?-1:1,o=Math.sin(t),A=Math.cos(t);for(let l=.85;l<n+.32;l+=.12){const c=Math.floor((10+a*(i-ha[r]+o*l))*5),u=Math.floor((10+a*(e-r*Tt+A*l))*5);if(!(c<0||u<0||c>=100||u>=100)&&hM[r][u*100+c]/40>.82+(s-.94)*l/n)return Math.max(1.65,l-.34)}return n}function Yu(i){return Uint8Array.from(atob(i),e=>e.charCodeAt(0))}const fM=Yu(lM);function js(i,e){const t=Math.round((e+10)*10)*200+Math.round((i+10)*10);return!!(fM[t>>3]&128>>t%8)}function Dr(i,e,t){const n=(s,r,a)=>Math.exp(-((e-s)**2+(t-r)**2)/(a*a));return i===2?.91*n(-5.6,.2,2.68)+.51*n(-1.6,2.75,1.72)+.43*n(-3.5,-4.3,1.71):i===0?.18*n(1.65,1,2.1)+.105*n(-2.9,3.9,1.75):0}function Gp(i,e,t){const n=i===2?-1:1,s=(n*e+10)*5,r=(n*t+10)*5,a=Math.floor(s),o=Math.floor(r),A=a+o*100,l=s-a,c=r-o,u=uM[i];return a<0||o<0||a>98||o>98?0:((1-c)*((1-l)*u[A]+l*u[A+1])+c*((1-l)*u[A+100]+l*u[A+101])-100)/100+Dr(i,e,t)}const _p=i=>cs[i].map(([e,t],n)=>Gp(i+n,e-ha[i+n],t-(i+n)*Tt)+.055),Yd=cs.map((i,e)=>_p(e));function Bn(i,e){for(let n=0;n<2;n++){const[[s,r],[a,o]]=cs[n],A=(e-r)/(o-r);if(A>=0&&A<=1&&Math.abs(i-s-(a-s)*A)<1.35)return Yd[n][0]*(1-A)+Yd[n][1]*A}const t=Ii(e);return Gp(t,i-ha[t],e-t*Tt)}const gA=[[[-1.55,7.65],[-1.6,5.2],[-1.3,2.5],[0,1],[-2,-1],[-5.75,1.1],[1.9,1.8]],[[-1.48,-7.55],[-.76,-5.4],[-.68,-2],[-.36,-.66],[.26,.05],[1.65,.78],[2.47,1.64],[2.9,2.78],[3.04,4.95],[3.48,8.46]],[[-5.68,-8.04],[-4.4,-6],[-3.08,-4.36],[-2,-1.5],[-1.43,1.38],[-.47,3.58],[.32,5.12]]],nu=[[],[[[2.92,3.5],[3.67,3.1],[4.34,2.64],[5.28,2.31],[6.47,2.09],[7.34,1.68],[7.85,.95],[7.9,.15],[7.18,-.48],[6.14,-.48]],[[-.76,-5.4],[-2.22,-5.87]]],[[[-1.95,-1.35],[-.15,-1.56],[.08,-1.96]],[[-2.1,-1],[-4.6,-.65],[-5.18,.8]],[[-5.18,.8],[-4.9,1.55],[-3.77,.64],[-3.5,-.8]]]];function Nr(i,e,t,n,s){const r=n[0]-t[0],a=n[1]-t[1],o=i-t[0],A=e-t[1],l=Math.max(0,Math.min(1,(o*r+A*a)/(r*r+a*a||1)));return(o-r*l)**2+(A-a*l)**2<=s*s}const nA=(i,e,t,n)=>t.some((s,r)=>r&&Nr(i,e,t[r-1],s,n));function co(i,e,t,n=!1){for(let r=0;r<t;r++)if(Nr(i,e,...cs[r],.83))return!0;const s=Ii(e);return s>t?!1:(i-=ha[s],e-=s*Tt,s===0?Math.hypot((i+.42)/6.19,(e-.86)/5.36)<1&&e>=-2.18&&Math.hypot(i-4.54,e-.02)>1.86&&Math.hypot(i+3.94,e-3.68)>.83&&Math.hypot(i-.36,e-3.96)>.58||Nr(i,e,[-1.55,4.9],gA[0][0],.99)||Nr(i,e,[-4.1,.85],An[0].arch,.75):s===1?js(i,e)?!1:nA(i,e,gA[1],.53)||nA(i,e,nu[1][0],.36)||Math.hypot(i+1.32,e+6.65)<1.55||Math.hypot(i-6.12,e+.54)<1.57||Nr(i,e,[3,7.3],[3.5,8.46],.79):nA(i,e,gA[2],1.05)||nu[2].some(r=>nA(i,e,r,.65))||Math.hypot((i+5.16)/1.62,(e-.81)/2.45)<1||n&&(Nr(i,e,[.32,5.12],Mp,1.03)||Math.hypot(i-2,e-7.18)<1.61))}function Xd(i,e,t,n=!1){const s=Math.ceil(Math.hypot(e[0]-i[0],e[1]-i[1])/.05);for(let r=1;r<=s;r++)if(!co(i[0]+(e[0]-i[0])*r/s,i[1]+(e[1]-i[1])*r/s,t,n))return!1;return!0}const pM=gA.map((i,e)=>[...i,...nu[e].flat(),An[e].center,An[e].arch].map(t=>yt(t,e))),mM=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1]);function gM(i,e,t,n=!1){const s=Ii(i[1]),r=Ii(e[1]);if(s===r||Math.abs(i[1]-s*Tt)>8.45)return Ql(i,e,t,n);const a=[],o=Math.sign(r-s);for(let l=s;l!==r;l+=o){const c=cs[Math.min(l,l+o)];if(!c||Math.max(l,l+o)>t)return[];const[u,h]=o===1?c:[c[1],c[0]],d=Ql(i,u,t,n);if(!d.length)return[];a.push(...d,h),i=h}const A=Ql(i,e,t,n);return A.length?[...a,...A]:[]}function Ql(i,e,t,n){if(!co(...e,t,n))return[];if(Xd(i,e,t,n))return[e];const s=[i,e,...pM.slice(0,t+1).flat()],r=s.map(()=>1/0),a=[],o=new Set;for(r[0]=0;;){let l=-1;for(let c=0;c<s.length;c++)!o.has(c)&&Number.isFinite(r[c])&&(l<0||r[c]<r[l])&&(l=c);if(l<0)return[];if(l===1)break;o.add(l);for(let c=1;c<s.length;c++){const u=r[l]+mM(s[l],s[c]);!o.has(c)&&u<r[c]&&Xd(s[l],s[c],t,n)&&(r[c]=u,a[c]=l)}}const A=[];for(let l=1;l;l=a[l])A.unshift(s[l]);return A}const Ds=[-76,28],ns=5.4;function Xu(i,e){const t=e-Ds[1],n=Ds[0]-i;return(t/4.19)**2+((n-.05)/2.29)**2<=1||Math.abs(t)<1.06&&n>=0&&n<=3.45}const RM=`
varying vec3 v;
void main(){
 v=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,ZM=`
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
float mesa(float x,float width){
 float t=x/width;
 return 1./(1.+t*t*t*t);
}

// A hollow beside the right ridge keeps the disc clear, even when the
// camera moves away from the arch. Ridges drift by depth as the player walks.
vec3 cliffs(vec3 sky,vec3 d,float a,float sunward){
 float h=d.y;
 for(int i=0;i<3;i++){
   float k=float(i);
   float x=a+(cameraPosition.z-28.)*(.0027+k*.0012);
   float base=-.061-.031*k;
   float shoulder=.061*bell(x+.34,.19)+.048*bell(x-.435,.184);
   float peaks=.105*mesa(x+.253-.044*k,.058)+.047*mesa(x+.17-.028*k,.041)
              +.069*mesa(x+.455-.02*k,.063)+.091*mesa(x-.432-.026*k,.067);
   vec2 grid=vec2(31.*x+15.*k,3.*k);
   float small=mist(grid);
   float ridge=base+shoulder+peaks+.05*(small-.42)+.012*noise(grid*6.);
   float y=ridge-h;
   if(y<-.004)continue;
   // Terraced glass-blue faces, with gold on sun-facing edges.
   float fold=x-.21*h*sign(x-.215)+.003*noise(vec2(x*97.,h*57.));
   float ledge=noise(vec2(fold*93.,k+h*9.));
   float face=smoothstep(.32,.82,ledge+.23*(noise(vec2(fold*281.,h*39.))-.5));
   float shoulderLight=smoothstep(.34,.78,small);
   vec3 stone=mix(vec3(.086,.197,.306),vec3(.43,.398,.412),face);
   stone+=vec3(.72,.32,.096)*(.36+.64*shoulderLight)*bell(y,.006)*face;
   stone+=vec3(.19,.105,.034)*shoulderLight*face;
   float vapour=.026+.57*smoothstep(.008,.133,y)+.14*noise(vec2(x*21.,h*153.+clock*.017));
   vec3 haze=mix(vec3(.29,.382,.553),vec3(1.18,.565,.275),sunward);
   vec3 rock=mix(stone,haze,vapour);
   float fogRibbon=bell(h+.004+.009*k+.011*sin(22.*x),.012);
   rock=mix(rock,haze,fogRibbon*.34);
   sky=mix(sky,rock,smoothstep(-.0012,.0012,y)*(.833+.08*k));
 }
 return sky;
}
void main(){
 vec3 d=normalize(v),sun=normalize(vec3(1.,.006,.218));
 float h=d.y,a=atan(d.z,d.x);
 float mu=clamp(dot(d,sun),-1.,1.),dist=length(d-sun);
 float sunward=bell(dist,.292);
 vec3 apricot=mix(vec3(1.19,.311,.19),vec3(1.54,.475,.106),sunward);
 vec3 c=mix(apricot,vec3(.083,.205,.438),smoothstep(-.025,.153,h));
 c+=vec3(.281,.072,.039)*bell(h-.066,.041);
 c+=vec3(.172,.046,.009)*phase(mu,.66)+vec3(.009,.004,.001)*phase(mu,.91);
 // The disc eases into a thin veil of luminous clouds at the horizon.
 float disc=1.-smoothstep(.024,.026,dist);
 c+=vec3(3.8,3.25,1.19)*disc;
 if(h<.39&&h>-.04){
   vec2 p=vec2(a*5.8+clock*.006,h*69.);
   float w=mist(p+1.5*noise(p*.42));
   float streak=smoothstep(.50,.75,w)*smoothstep(-.04,.052,h)*(1.-smoothstep(.14,.36,h));
   vec3 edge=vec3(1.45,.643,.379)+vec3(.87,.52,.202)*phase(mu,.65);
   c=mix(c,edge,streak*.59);
   float ribbon=bell(h-.006-.004*sin(13.*a),.0021)+.51*bell(h-.023-.003*sin(21.*a),.0016);
   c+=ribbon*vec3(.274,.173,.069)*smoothstep(.29,.63,w);
 }
 if(h<.186&&h>-.245)c=cliffs(c,d,a,sunward);
 if(h<.019){
   // Compressed cloud shelves meet the far side of the valley. Closer
   // billows are world-space meshes, so the islands can pass behind them.
   vec2 bank=vec2(25.*a+clock*.009,152.*h);
   float w=mist(bank+1.7*noise(bank*.34));
   float line=-.002+.008*(noise(vec2(a*34.+clock*.011,0.))-.5);
   float edge=smoothstep(.21,.70,w);
   vec3 shade=mix(vec3(.246,.25,.424),vec3(.85,.34,.102),sunward);
   vec3 rim=mix(vec3(1.25,.633,.41),vec3(1.83,.841,.239),sunward);
   vec3 floorSky=mix(shade,rim,edge*.87);
   floorSky+=vec3(.364,.193,.081)*bell(h-line,.004);
   c=mix(c,floorSky,smoothstep(-.003,.012,line-h)*(.33+.67*smoothstep(.0,.104,-h)));
   c=mix(c,shade,smoothstep(.16,.34,-h));
 }
 // Subtle stationary dither prevents bands across the wide warm gradient.
 c+=(hash(gl_FragCoord.xy)-.5)*.0025;
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,xM=`
attribute vec4 placement;
attribute vec4 bankData;
uniform float clock,arrival;
varying vec2 bankUv;
varying vec3 palette;
void main(){
  vec3 p=placement.xyz;
  float id=placement.w;
  p.y+=sin(clock*.112+id)*.13+bankData.w*(1.-smoothstep(.19,1.,arrival));
  p.z+=sin(.066*clock+1.66*id)*.71;
  vec4 view=modelViewMatrix*vec4(p,1.);
  view.xy+=position.xy*bankData.xy;
  bankUv=uv;
  if(mod(id,5.)<2.)bankUv.x=1.-bankUv.x;
  float sunward=dot(normalize(p-cameraPosition),normalize(vec3(1.,.006,.218)));
  palette=vec3(mod(id,4.),bankData.z,pow(max(.0,sunward),26.));
  gl_Position=projectionMatrix*view;
}`,kM=`
uniform sampler2D bank0,bank1,bank2,bank3;
varying vec2 bankUv;
varying vec3 palette;
void main(){
  vec4 texel;
  if(palette.x<.5)texel=texture2D(bank0,bankUv);
  else if(palette.x<1.5)texel=texture2D(bank1,bankUv);
  else if(palette.x<2.5)texel=texture2D(bank2,bankUv);
  else texel=texture2D(bank3,bankUv);
  if(texel.a<.015)discard;
  float back=palette.z,farBank=smoothstep(25.,111.,palette.y);
  float grade=dot(texel.rgb,vec3(.24,.68,.08));
  float light=smoothstep(.454,.922,grade*.76+.24*bankUv.y);
  vec3 base=mix(vec3(.188,.205,.375),vec3(.449,.31,.414),farBank);
  vec3 top=mix(vec3(1.15,.551,.39),vec3(1.256,.529,.213),back);
  float rim=smoothstep(.63,.95,grade)*smoothstep(.55,.96,bankUv.y);
  vec3 color=mix(base,top,light)+vec3(.584,.302,.092)*rim*(.7+.65*back);
  color+=vec3(.093,.024,.002)*back;
  float alpha=(.94-.18*farBank)*texel.a*smoothstep(.035,.47,bankUv.y);
  gl_FragColor=vec4(color,alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Bi(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,A=new ct;let l=0;for(let c=0;c<i.length;++c){const u=i[c];let h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;A.addGroup(l,d,c),l+=d}}if(t){let c=0;const u=[];for(let h=0;h<i.length;++h){const d=i[h].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+c);c+=i[h].attributes.position.count}A.setIndex(u)}for(const c in r){const u=Jd(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;A.setAttribute(c,u)}for(const c in a){const u=a[c][0].length;if(u===0)break;A.morphAttributes=A.morphAttributes||{},A.morphAttributes[c]=[];for(let h=0;h<u;++h){const d=[];for(let g=0;g<a[c].length;++g)d.push(a[c][g][h]);const p=Jd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;A.morphAttributes[c].push(p)}}return A}function Jd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const c=i[l];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}const a=new e(r),o=new Yt(a,t,n);let A=0;for(let l=0;l<i.length;++l){const c=i[l];if(c.isInterleavedBufferAttribute){const u=A/t;for(let h=0,d=c.count;h<d;h++)for(let p=0;p<t;p++){const g=c.getComponent(h,p);o.setComponent(h+u,p,g)}}else a.set(c.array,A);A+=c.count*t}return s!==void 0&&(o.gpuType=s),o}function jd(i,e){if(e===Fm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Lc||e===Cf){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let A=0;A<o.count;A++)a.push(A);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Lc)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function MM(i,e){const t=[[],[],[]],n=new Ye({color:16761182,metalness:.57,roughness:.33,emissive:6828033,envMapIntensity:.93}),s=new Ye({color:9721642,roughness:.57,metalness:.32}),r=new Bt({color:new Me(3.4,1.58,.38)}),a=(...u)=>new N(...u);function o(u,h,d,p,g,m=0,f=[1,1,1]){u.scale(...f),u.rotateZ(m),u.translate(d,p,g),t[h].push(u)}const A=(u,h,d=0)=>t[d].push(new ai(new ri(u),32,h,8,!1));function l(u,h,d,p,g,m=0,f=0){const R=new ws(1);o(R,f,u,h,d,m,[p,g,p*.66])}function c(u,h,d,p,g){const m=Ep();m.deleteAttribute("color"),o(m,0,u,h,d,g,[p*.64,p,p*.37]);const f=[0,.34,.62,.83].map(R=>a(u-Math.sin(g)*p*R,h+Math.cos(g)*p*R,d+.006+p*.37*(.132*Math.sin(Math.PI*R)-.178*R*R)));t[0].push(new ai(new ri(f),8,p*.023,5))}for(const u of[-1,1]){const h=u*(e?3.89:1.584),d=e?1.512:1.037,p=e?.569:.593;for(const[m,f,R]of[[.274,.048,1],[.3,.019,0],[.227,.023,0],[.178,.018,0]])o(new Wn(m,f,8,48),R,h,d,p);o(new qt(1,24,16),2,h,d,p,0,[.165,.165,.087]);for(let m=0;m<12;m++){const f=m*Math.PI/6;l(h+.254*Math.cos(f),d+.254*Math.sin(f),p+.045,.023,.043,f-Math.PI/2,m%3?0:2)}if(!e){A([[1.56,1.32],[1.62,1.95],[1.53,2.47],[1.21,2.94],[.76,3.24],[.21,3.37]].map(([m,f])=>a(m*u,f,.58)),.016);for(const[m,f,R]of[[.79,3.216,-.11],[1.31,2.81,.96],[1.59,2.2,.71]])c(m*u,f,.593,.208,u*R);l(u*.115,3.36,.59,.042,.085,Math.PI/2),l(0,3.36+u*.119,.59,.044,.086);continue}A([[3.91,1.8],[3.75,2.23],[3.77,2.64],[3.94,3.04],[3.91,3.43],[3.62,3.83],[3.42,3.98]].map(([m,f])=>a(m*u,f,.543)),.021);for(const[m,f,R]of[[3.747,2.28,-.76],[3.828,2.79,.74],[3.939,3.34,.97],[3.576,3.868,-.44]])c(m*u,f,.556,.348,u*R);A([[3.92,1.22,.54],[3.8,.96,.58],[3.75,.58,.666],[3.75,.25,.67]].map(([m,f,R])=>a(m*u,f,R)),.022),A([[.29,4.96],[.75,4.98],[1.4,4.86],[2.03,4.64],[2.42,4.48]].map(([m,f])=>a(m*u,f,.548)),.019),c(u*.036,4.965,.571,.218,-u*Math.PI/2),c(0,4.965+u*.036,.571,.218,u>0?0:Math.PI);for(let m=0;m<2;m++){const f=u*(2.18+m*.32),R=4.04-m*.4;A([a(f,4.47,.06),a(f,R+.18,.06),a(f,R,.06)],.009),o(new Wn(.095,.012,6,20),0,f,R-.09,.06),l(f,R-.09,.06,.04,.094,0,2),l(f,R-.27,.06,.037,.072,0,0)}}e&&l(0,4.965,.582,.058,.058,0,2);for(const[u,h]of[n,s,r].entries()){const d=Bi(t[u].map(p=>p.index?p.toNonIndexed():p));i.add(new Ue(d,h))}return(u,h=!0)=>{if(!h){r.color.setHex(12423767);return}r.color.setRGB(3.1+.33*Math.sin(u*1.7),1.42+.19*Math.sin(u*1.7),.32)}}function vM(i){const e=new ri([[1.584,1.04,.8],[1.56,1.32,.74],[1.62,1.95,.7],[1.53,2.47,.69],[1.21,2.94,.69],[.76,3.24,.69],[.21,3.37,.69],[0,3.37,.7]].map(r=>new N(...r))),t=64,n=new ni(new qt(1,8,6),new Bt({color:new Me(6,3.2,.76)}),2*t);n.frustumCulled=!1,n.visible=!1,i.add(n);const s=new Rt;return r=>{if(n.visible=r>0,!n.visible)return;const a=nt.smootherstep(r,0,.68);for(let o=0;o<t;o++){const A=o/(t-1),l=a-.53*A;e.getPointAt(Math.max(0,l),s.position);const c=o===0?.071+.071*a**8:.028*(1-A)**.85;s.scale.setScalar(l<0?0:c);for(let u=0;u<2;u++)s.updateMatrix(),n.setMatrixAt(2*o+u,s.matrix),s.position.x*=-1}n.instanceMatrix.needsUpdate=!0}}function Kd(i,e=!1){i.traverse(t=>{if(!t.isMesh)return;const n=t.material;for(const s of[n.map,n.normalMap,n.roughnessMap])s&&(s.anisotropy=4,s.needsUpdate=!0);n.normalScale?.multiplyScalar(e?.72:.91),n.envMapIntensity=.54,n.customProgramCacheKey=()=>e?"terraceStone01":"archStone01",n.onBeforeCompile=s=>{s.vertexShader=`varying vec3 stoneBase;
`+s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
stoneBase=(modelMatrix*vec4(transformed,1.)).xyz;`),s.fragmentShader=`varying vec3 stoneBase;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          float grain=max(0.,1.-smoothstep(.013,.038,length(fwidth(stoneBase))));
          vec3 stoneCell=floor(stoneBase*68.);
          vec3 bits=fract(stoneCell*vec3(.1031,.11369,.13787));
          bits+=dot(bits,bits.yzx+19.19);
          float speck=fract((bits.x+bits.y)*bits.z);
          float limestone=grain*(.35-speck);
          roughnessFactor=clamp(roughnessFactor+.064*limestone,${e?".55":".61"},.96);
          diffuseColor.rgb*=vec3(1.03,1.025,1.055)+limestone*.079;
        `).replace("#include <opaque_fragment>",`// Warm reflected light from the opposite edge of the arch.
          float bounce=smoothstep(.06,.82,abs(normal.x))*.098+.036;
          outgoingLight+=diffuseColor.rgb*vec3(1.16,.791,.454)*bounce;
          #include <opaque_fragment>`)}})}function Ep(){const i=[],e=[],t=[],n=[];for(let r=0;r<=6;r++){const a=r/6,o=.008+.475*Math.sin(Math.PI*a)**.76*(1.17-.43*a);for(let A=0;A<5;A++){const l=A*.5-1,c=.132*Math.sin(Math.PI*a)*(1-Math.abs(l))-.178*a*a;i.push(l*o+.037*a*a,a,c+.026*l);const u=(.51+.51*a)*(A===2?1.19:.94);if(e.push(u,u,Math.min(1,u*.93)),t.push(l*.5+.5,a),r&&A){const h=r*5+A;n.push(h-6,h-5,h-1,h-1,h-5,h)}}}const s=new ct;return s.setAttribute("position",new Pe(i,3)),s.setAttribute("color",new Pe(e,3)),s.setAttribute("uv",new Pe(t,2)),s.setIndex(n),s.computeVertexNormals(),s}function GM(i){const e=[],t=[],n=new at;n.name="Summer jasmine • arch",i.add(n);let s=14491;const r=()=>((s=s*16807%2147483647)-1)/2147483646,a=[9873489,6718524,6459729,9808727,7376968,10137170],o=(f,R,Z,x,G,v,E,y=0,k=0)=>e.push([f,R,Z,x,G,G,y,k,v,E]);function A(f,R,Z,x){const G=r()*1.9;for(let v=0;v<5;v++)o(f,R,Z,x*.77,x,G+v*Math.PI*.4,v%2?16776159:16772811,.02,.13);t.push([f,R,Z+.009,x*.29,x*.29,x*.25,0,0,0,16759104])}function l(f,R,Z,x,G,v){for(let E=0;E<v;E++){const y=G+(r()-.5)*3.7,k=x*(.56+.6*r()),M=a[Math.floor(r()*a.length)];o(f+(r()-.5)*x*.36,R+(r()-.5)*x*.27,Z+.062*r(),k*(.61+.33*r()),k,y,M,.68*r()-.27,(r()-.5)*1.67)}}const c=[];for(const f of[-1,1]){for(let Z=0;Z<8;Z++){const x=f*(1.84+Z*.562);t.push([x,-1.11+.06*r(),.09,1.13,1.131,1.62,0,.11*r(),0,13085324])}for(let Z=0;Z<22;Z++){const x=f*(2.62+.144*Z),G=.01+.046*r(),v=.864+.123*r();t.push([x,G-.089,v,.36,.29,.358,0,r(),0,6518338]),l(x,G+.091,v+.093,.26+.169*r(),0,6),Z%4===1&&A(x,G+.137+.077*r(),v+.26,.072+.031*r())}for(let Z=0;Z<33;Z++){const x=f*(1.52+.138*Z),G=.061+.087*r(),v=1.07+.22*r();t.push([x,G-.17,v,.38,.264,.49,0,r(),0,6583101]),l(x,G,v+.262,.29+.156*r(),0,6),Z%3===1&&A(x,G+.13+.06*r(),v+.437,.058+.037*r())}const R=new ri([[1.72,5.42],[2.37,5.18],[3.17,4.91],[3.93,4.42],[4.33,3.84],[4.54,3.22],[4.48,2.62],[4.6,1.97]].map(([Z,x],G)=>new N(f*Z,x,.535+.052*Math.sin(G))));c.push(new ai(R,48,.026,6,!1));for(let Z=0;Z<29;Z++){const x=Z/28,G=R.getPointAt(x),v=.49-.216*x+.082*r();x>.67&&(G.x+=.047*f*Math.sin(2.1*Z)),l(G.x,G.y,G.z+.026,v,Math.PI-1.28*f*(1-x),x>.81?3:7),Z%4===1&&A(G.x-.085*f,G.y-.084,G.z+.311,.104+.028*r())}for(const[Z,x,G,v]of[[3.81,4.48,1.12,-.16],[3.13,4.94,.57,-.11],[4.65,3.85,.84,.18],[2.74,4.91,.84,-.18]]){const E=new ri([0,.24,.47,.73,1].map(y=>new N(f*(Z+y*v+.037*Math.sin(y*6.17)),x-y*G,.54+.11*y)));c.push(new ai(E,18,.013,5,!1));for(let y=0;y<9;y++){const k=E.getPointAt(y/9),M=.26-.012*y;o(k.x,k.y,k.z,M*.72,M,Math.PI+(y%2?.71:-.71),a[y%6],.15+.4*r(),r()*.8-.44)}}}for(const f of[-1,1])for(let R=0;R<11;R++){const Z=f*(2.176+.13*R),x=.103+.059*r(),G=.55+.178*r();t.push([Z,-.12,G,.313,.29,.389,0,r(),0,7177276]),l(Z,x,G+.081,.324+.126*r(),0,7),R%4===2&&A(Z,x+.15,G+.327,.112)}const u=new Ue(Bi(c),new Ye({color:5468728,roughness:.86}));n.add(u);const h={value:0},d=new Ye({roughness:.78,side:Ht,vertexColors:!0,envMapIntensity:.43});d.onBeforeCompile=f=>{f.uniforms.windPhase=h,f.vertexShader=`uniform float windPhase;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float hue=instanceMatrix[3].x*1.9+instanceMatrix[3].y*3.4;
      float gust=sin(windPhase*.87+hue)+.29*cos(windPhase*2.1+hue*1.7);
      transformed.x+=uv.y*uv.y*.039*gust;
      transformed.z+=uv.y*.043*gust;`),f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
      float translucent=1.-abs(dot(normal,normalize(vViewPosition)));
      outgoingLight+=diffuseColor.rgb*vec3(.47,.32,.125)*(.32+translucent*.76);
      #include <opaque_fragment>`)};const p=new Rt,g=new Me;function m(f,R,Z){const x=new ni(R,Z,f.length);f.forEach(([G,v,E,y,k,M,b,w,S,C],B)=>{p.position.set(G,v,E),p.scale.set(y,k,M),p.rotation.set(b,w,S,"ZXY"),p.updateMatrix(),x.setMatrixAt(B,p.matrix),x.setColorAt(B,g.setHex(C))}),x.receiveShadow=!0,x.castShadow=!1,n.add(x)}return m(e,Ep(),d),m(t,new qt(1,10,7),new Ye({roughness:.94})),f=>{h.value=f}}const Kn=yt(Mp,2),_M=yt([1.29,6.23],2),ii=[Ds[0]-3.33,Ds[1]];function $d(i,e){const t=new at,n=e?[11.8,7,4.7]:[4.8,4.8,4.8];i.scale.set(...n),t.add(i);const s=MM(t,e),r=[-1,1].map((g,m)=>{const f=new Ue(new UA(e?.213:.15,32),new Bt({color:9992266}));return f.position.set(g*n[0]*.33,n[1]*.216,n[2]*(m?.12:.111)),t.add(f),f}),a=new ep;a.moveTo(-1.54,0),a.lineTo(-1.54,2.04),a.bezierCurveTo(-1.54,3.84,1.54,3.84,1.54,2.04),a.lineTo(1.54,0);const o=new Ue(new zu(a),new Bt({color:16772307,transparent:!0,opacity:.86,side:Ht,depthWrite:!1})),A={value:0},l={value:0};o.material.forceSinglePass=!0,o.material.onBeforeCompile=g=>{g.uniforms.breath=A,g.uniforms.awakening=l,g.vertexShader=`varying vec2 curtain;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
curtain=position.xy;`),g.fragmentShader=`varying vec2 curtain;uniform float breath,awakening;
`+g.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 arc=vec2(curtain.x,max(curtain.y-1.93,0.));
        float rim=length(arc);
        float wave=sin(curtain.y*5.8+sin(curtain.x*3.24+breath*.31)+breath*.47);
        float ribbon=1.-smoothstep(.0,.047,abs(rim-.99-.098*sin(breath*.73+curtain.y*2.)+.57*awakening));
        float border=smoothstep(.69,1.31,rim);
        diffuseColor.a*=smoothstep(.035,.5,curtain.y)*(.42+border*.69+wave*.14+ribbon*.21+awakening*.44);
        outgoingLight=mix(vec3(1.31,.97,.734),vec3(2.33,1.18,.299),border*.63);
        outgoingLight+=vec3(.961,.398,.042)*(ribbon*.53+awakening);
        #include <opaque_fragment>`)};const c=Array.from({length:96},(g,m)=>new N(1.03*Math.cos(m*17.3),.14+m%25*.112,.47*Math.sin(m*2.4))),u=new rr(new ct().setFromPoints(c),new sr({color:new Me(4.1,2.55,.55),size:.023,transparent:!0,opacity:.86,depthWrite:!1}));e||t.add(o,u);const h=new Bs(16758371,0,5);h.position.set(0,2,1),t.add(h);let d=e?4:0;function p(g,m,f=0){d=g?Math.min(4,d+m):0,r.forEach((R,Z)=>R.material.color.setRGB(...d>.1+Z*.42?[3.6,1.7,.5]:[.38,.28,.14])),o.material.opacity=.86-.65*nt.smoothstep(d,.52,2.65),e||(g&&m<1&&(A.value+=m),l.value=f,s(d,g),u.visible=g,g&&m<1&&(u.rotation.y+=m*.29)),h.intensity=(d>.5?1.24:.05)+f*5.4,u.scale.setScalar(1+f*.58),u.position.y=f*.28,o.material.opacity+=f*.59}return p(e,0),{root:t,update:p,shine:s}}async function EM(i,e,t,n){const[s,r]=await Promise.all(["12_Quiet_Gate_30k_2K","13_Cloudrest_Terrace_80k_4K"].map(w=>i.loadAsync("./craft/"+w+".glb"))),a=$d(s.scene,!1),o=$d(s.scene.clone(),!0),A=vM(a.root);a.root.position.set(Kn[0],t+Bn(...Kn)-.09,Kn[1]),a.root.rotation.y=Math.PI+.62;const l=new at;l.position.set(Ds[0],ns,Ds[1]),l.rotation.y=-Math.PI/2,r.scene.scale.setScalar(12),r.scene.position.y=-2.18,o.root.position.set(0,-.08,3.1),l.add(r.scene,o.root),r.scene.traverse(w=>{w.isMesh&&(w.receiveShadow=!0)}),o.root.traverse(w=>{w.isMesh&&(w.castShadow=!0,w.receiveShadow=!0)});const c=new Ou(16762500,2.95);c.position.set(4.2,5.3,-9),c.castShadow=!0,Object.assign(c.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.5,far:27}),c.shadow.camera.updateProjectionMatrix(),c.shadow.mapSize.set(1024,1024),c.shadow.bias=-28e-5,c.shadow.normalBias=.021,c.shadow.radius=3,l.add(c,c.target);const u=GM(o.root);Kd(r.scene,!0),Kd(s.scene,!1);const h=new Ue(new qt(132,48,28),new Dt({uniforms:{clock:{value:0}},vertexShader:RM,fragmentShader:ZM,side:Mn,depthWrite:!1}));h.renderOrder=450;const d=new at;d.add(h);const p=yM(d),g=document.createElement("canvas");g.width=g.height=96;const m=g.getContext("2d"),f=m.createRadialGradient(48,48,0,48,48,48);f.addColorStop(0,"#fff7d9"),f.addColorStop(.15,"#ffcb77c0"),f.addColorStop(.48,"#ffac4933"),f.addColorStop(1,"#fa813000"),m.fillStyle=f,m.fillRect(0,0,96,96);const R=new Bt({map:new qA(g),depthWrite:!1,transparent:!0,blending:Vs,fog:!1}),Z=[],x=[],G=new ni(new qt(.186,8,6),new Bt({color:new Me(5.21,1.54,.097)}),22),v=new ni(new Hn,R,27);v.instanceMatrix.setUsage(vA),v.frustumCulled=!1,v.renderOrder=3,d.add(G,v);const E=new Rt;for(const[w,S]of[[[-1.55,7.65],[-1.48,20.45]],[[3.48,36.46],[.82,47.96]]]){let C=function(q){const P=nt.lerp(w[0],S[0],q);return new N(P-.8,.28-1.3*Math.sin(Math.PI*q)+.14*P,3.55+.91*nt.lerp(w[1],S[1],q))};const B=new ri([-.13,0,.25,.5,.75,1,1.13].map(C)),I=new Ue(new ai(B,48,.081,6,!1),new Bt({color:12613947}));d.add(I);for(let q=0;q<=10;q++){const P=q/10,W=C(P);W.y-=.232,E.position.copy(W),E.updateMatrix(),G.setMatrixAt(Z.length,E.matrix),W.x-=.23,Z.push(W)}}for(const[w,S,C]of[[-6,.86,-1.25],[-6.1,.54,.1],[.15,.72,24.9],[.1,.5,31],[2,1.2,56]])x.push(new N(w,S,3.55+.91*C));const y=Z.concat(x),k=[];for(let w=0;w<88;w++)k.push(new N(7*Math.sin(15.2*w),.45+3*(w%27)/27,6*Math.sin(w*4.31)));const M=new rr(new ct().setFromPoints(k),new sr({color:new Me(2.3,1.32,.43),map:R.map,size:.078,transparent:!0,opacity:.76,depthWrite:!1}));l.add(M),e.add(a.root,l,d),a.root.visible=l.visible=d.visible=!1,await oM(e,a.root,l,d,n).catch(w=>console.warn("Terrace preloading skipped",w));let b=0;return{setView(w){l.visible=d.visible=w},update(w,S,C,B,I,q){const P=q?.approach??0;if(A(P),a.update(C,I?B:4,P),a.root.visible=C&&!l.visible&&!(S.position.z<Kn[1]&&w.position.z>Kn[1]&&Math.abs(w.position.x-Kn[0])<4),!l.visible)return;h.position.copy(w.position),I&&(b+=B),h.material.uniforms.clock.value=b,o.shine(b),M.rotation.y=.021*b;const W=q?.arrival??1;E.quaternion.copy(w.quaternion),y.forEach((H,Q)=>{const te=(W-.23)*1.86-Math.abs(Q-10.5)/10.5,ae=1+2.25*Math.exp(-te*te*70);E.position.copy(H),E.scale.setScalar(Q>=Z.length?2.64:(1.53+.28*Math.sin(Q*.55-b*1.45))*ae),E.updateMatrix(),v.setMatrixAt(Q,E.matrix)}),v.instanceMatrix.needsUpdate=!0,u(b),p(b,W),o.root.visible=S.position.x<ii[0]+1.5||w.position.x>S.position.x}}}function yM(i){const e=[];let t=17711;const n=()=>((t=t*16807%2147483647)-1)/2147483646;function s(h,d,p,g,m,f=0){const R=Math.hypot(h,p);e.push({placement:[Ds[0]+h,ns+d,Ds[1]+p,e.length],data:[g,m,R,f]})}for(const[h,d,p]of[[106,29,-.139],[57,20,-.218],[28,16,-.275],[14,14,-.42]])for(let g=0;g<d;g++){const m=(g+.86*n())*Math.PI*2/d,f=h*Math.cos(m),R=h*(.49+.32*n()),Z=R*(.31+.15*n());s(f,(p+.052*n())*h-.31*Z,h*Math.sin(m),R,Z)}const r=(h,d,p,g,m,f=0)=>{const R=h+9.8;s(h,3.22+p*R-.41*m,d*R,g,m,f)};for(const h of[-1,1])for(let d=0;d<8;d++){const p=104+8*n(),g=h*(.16+.044*d),m=.006+.011*Math.cos(3.1*d)+.021*n()-(h===1?.035:0);r(p,g,m,10+13*n(),3+3*n())}for(let h=0;h<21;h++){const d=-.64+h*.064,p=-.042+.024*n()+.05*Math.min(1,Math.abs(d-.16));r(98+5*n(),d,p,9.1+11*n(),4.5+3.8*n())}for(let h=0;h<22;h++)r(86+4*n(),-.64+h*.062,-.105+.045*n(),11+9*n(),6.8+3.6*n());for(let h=0;h<20;h++){const d=-.64+h*.069;r(47+10*n(),d,-.17+.034*n()+.026*Math.abs(d)+.023*Math.exp(-(((d-.306)/.069)**2)),8.2+5*n(),4.5+2.6*n())}for(let h=0;h<4;h++)r(66-n()*7,.271+h*.033,-.134+.012*n(),5.66+.57*n(),2.79+.57*n());for(let h=0;h<23;h++){const d=-.67+h*.061;r(24+7*n(),d,-.239+.046*n()+.052*Math.abs(d),4.9+4*n(),2.85+1.48*n(),2.95)}e.sort((h,d)=>d.data[2]-h.data[2]);const a=new LA,o=new Hn;a.setAttribute("position",o.getAttribute("position")),a.setAttribute("uv",o.getAttribute("uv")),a.setIndex(o.index),a.setAttribute("placement",new Ci(new Float32Array(e.flatMap(h=>h.placement)),4)),a.setAttribute("bankData",new Ci(new Float32Array(e.flatMap(h=>h.data)),4)),a.instanceCount=e.length;const A=xp(),l={clock:{value:0},arrival:{value:1}};A.forEach((h,d)=>l["bank"+d]={value:h});const c=new Dt({uniforms:l,vertexShader:xM,fragmentShader:kM,transparent:!0,depthWrite:!1,fog:!1}),u=new Ue(a,c);return u.name="Cloudrest • sunset banks",u.renderOrder=-2,u.frustumCulled=!1,i.add(u),(h,d)=>{l.clock.value=h,l.arrival.value=d}}function wM({scene:i,resident:e,walk:t,lampModel:n,contact:s}){const r=new at,a=new at,o=new at;r.name="Terrace companion · local simulation",a.name="Friend resident";const A=rM(e);A.traverse(m=>{m.isMesh&&(m.material=Array.isArray(m.material)?m.material.map(f=>f.clone()):m.material.clone(),m.castShadow=m.receiveShadow=!0)}),a.add(A);const l=new Bs(16765587,.31,3),c=n.clone(!0);c.position.y=-.315,o.add(c,l);const u=s.clone();u.material=s.material.clone(),u.material.opacity=.7,r.add(a,o,u),i.add(r),r.visible=!1,a.position.set(ii[0]+.08,ns,ii[1]+.65),a.rotation.y=Math.PI/2;const h=new cp(A),d=h.clipAction(t.getClip()),p=Rp({resident:A,actor:a,mixer:h,walk:d,hand:A.getObjectByName("mixamorigRightHand"),held:o,carryLight:l}),g=()=>ns;return p.update({dt:.016,at:0,moving:!1,floorAt:g,ambient:!1}),u.position.set(a.position.x,ns+.045,a.position.z),{group:r,actor:a,held:o,setVisible(m){r.visible=m},near(m){return a.position.distanceToSquared(m.position)<5.3},update({dt:m,at:f,player:R,rest:Z,ambient:x}){r.visible&&p.update({dt:m,at:f,moving:!1,rest:Z&&this.near(R),floorAt:g,ambient:x})}}}const bM=[.2583384,.2844431,.3048082,.3208451,.3323951,.342129,.3482285,.351586,.3526159,.3503435,.3459861,.3382989,.3273153,.3100342,.2933962,.2668484];function SM(){const i=bM.map((e,t)=>new ge(e*.94,.12+t*.028));return i.map((e,t)=>e.clone().multiplyScalar(.5).addScaledVector(i[Math.max(0,t-1)],.25).addScaledVector(i[Math.min(t+1,15)],.25))}function TM(){const i=new at,e=[],t=SM();i.name="Evening primrose";const n=new Me(10049080),s=new Me(15114834),r=new Me(16767125);function a(p,g){const m=p.index?p.toNonIndexed():p,f=new Float32Array(m.attributes.position.count*3);for(let R=0;R<f.length;R+=3)g.toArray(f,R);m.setAttribute("color",new Yt(f,3)),e.push(m)}const o=(p,g=24)=>new jr(p.map(m=>new ge(...m)),g),A=(p,g,m,f)=>a(new Wn(p,m,6,32).rotateX(.5*Math.PI).translate(0,g,0),f),l=(p,g=s)=>a(p,g);l(o([[0,.002],[.222,.002],[.245,.017],[.245,.055],[.231,.067],[.229,.104],[.265,.13],[.252,.153],[0,.153]]),n),A(.24,.024,.013,s),A(.239,.061,.008,r),A(.256,.131,.014,s),l(o([[0,.51],[.257,.51],[.28,.537],[.278,.552],[.232,.57],[.186,.614],[.153,.665],[.113,.673],[.078,.705],[0,.706]]),n),A(.275,.544,.012,s),A(.224,.578,.009,r),A(.148,.661,.012,s);const c=new ri([[-.255,.55,0],[-.242,.82,0],[-.152,.95,0],[0,.976,0],[.152,.95,0],[.242,.82,0],[.255,.55,0]].map(p=>new N(...p)));l(new ai(c,30,.019,7,!1)),l(new Tn(.024,.024,.183,10).rotateZ(Math.PI*.5).translate(0,.976,0),n);for(const p of[-1,1])l(new qt(.042,10,7).translate(.26*p,.548,0)),l(new Wn(.026,.008,5,12).rotateY(Math.PI*.5).translate(p*.296,.548,0),r);for(let p=0;p<6;p++){const g=Math.PI*(p+.5)/3,m=new ri(t.map(({x:f,y:R})=>new N(f*Math.sin(g),R,f*Math.cos(g))));l(new ai(m,12,.009,5,!1)),l(new ws(.023).scale(.74,1.8,.81).translate(0,.594,.221).rotateY(g),r)}l(new Tn(.025,.038,.168,8).translate(0,.212,0),n);const u=new Ue(Bi(e),new Ye({vertexColors:!0,metalness:.53,roughness:.35,emissive:1903875})),h=new Ue(new jr(t,32),new Ye({color:16764800,metalness:.09,roughness:.19,transparent:!0,opacity:.31,depthWrite:!1,emissive:16753484,emissiveIntensity:.38})),d=new Ue(o([[0,.174],[.065,.18],[.12,.208],[.152,.266],[.155,.298],[.137,.34],[.08,.396],[.04,.431],[0,.496]],18),new Ye({color:16766566,emissive:16758604,emissiveIntensity:1.5,roughness:.62}));for(const p of[d,h])p.userData.luminous=!0;u.castShadow=!0,u.receiveShadow=!0,u.name="Hammered brass",d.name="Honey flame",h.name="Blown glass";for(const p of[u,h,d])p.scale.setScalar(.5),i.add(p);return i}const wa=(i,e,t)=>Math.max(e,Math.min(t,i)),Nn=(i,e)=>i+Math.random()*(e-i),Xi=[293.665,329.628,369.994,440,493.883,587.33,659.255,739.989],VM=["meadow","coast","caldera","cloudrest"],DM=(i,e,t)=>t?"marble":cs.some(([[,n],[,s]])=>i.z>n&&i.z<s)?"wood":e===2?"basalt":e===1?"sand":Math.abs(i.x+1.55)<.58&&i.z>3.1||Math.abs(i.z-1.1)<.43&&i.x>0?"stone":"grass";function NM(){let i,e,t,n,s,r,a,o,A=.6,l=!1,c=!1,u=!!globalThis.document?.hidden,h=0,d=!1,p=!1,g=!1,m=0,f=0,R=3,Z=7,x=2,G=10,v=0,E=0,y="grass",k=0,M=null;const b=new Set,w=new Map,S={x:0,y:0,z:0,rx:1,rz:0},C=()=>u||l||!A,B=(ie,me,Re,D=.06)=>ie.setTargetAtTime(me,Re,D),I=()=>{i&&e&&B(e.gain,C()?0:A**1.25,i.currentTime,.024)},q=()=>{u=!!globalThis.document?.hidden,I()},P=()=>VM[d?3:h];function W(){if(c)return;const ie=globalThis.AudioContext??globalThis.webkitAudioContext;if(ie)try{if(i||(i=new ie({latencyHint:"interactive"}),H(),globalThis.document?.addEventListener("visibilitychange",q)),i.state!=="running")return i.resume()?.catch(()=>{})}catch{c=!0,i?.close?.().catch(()=>{})}}function H(){e=i.createGain(),e.gain.value=0;const ie=i.createDynamicsCompressor();ie.threshold.value=-13,ie.knee.value=8,ie.ratio.value=4,ie.attack.value=.004,ie.release.value=.23,e.connect(ie),ie.connect(i.destination),n=i.createGain(),n.gain.value=.15;for(const[Re,D]of[[.133,-.61],[.209,.61]]){const Ae=i.createDelay(.4),xe=i.createBiquadFilter();Ae.delayTime.value=Re,xe.type="lowpass",xe.frequency.value=1750,n.connect(Ae),Ae.connect(xe);const ce=Q(D);xe.connect(ce),ce.connect(e)}t=i.createBuffer(1,Math.floor(i.sampleRate*4.47),i.sampleRate);const me=t.getChannelData(0);for(let Re=0;Re<me.length;Re++)me[Re]=Math.random()*2-1;s=ae(418,.49,-.33,.84),o=ae(2340,.46,.49,1.14),r=ae(880,.37,.26,.76),a=ae(87,1.12,-.18,.61),I()}function Q(ie){if(!i.createStereoPanner)return i.createGain();const me=i.createStereoPanner();return me.pan.value=wa(ie,-1,1),me}function te(ie,me,Re){const D=i.createBufferSource(),Ae=i.createBiquadFilter();return D.buffer=t,D.loop=!0,D.playbackRate.value=Re,Ae.type="bandpass",Ae.frequency.value=ie,Ae.Q.value=me,D.connect(Ae),{src:D,filter:Ae}}function ae(ie,me,Re,D){const{src:Ae,filter:xe}=te(ie,me,D),ce=i.createGain(),ne=Q(Re);return ce.gain.value=0,xe.connect(ce),ce.connect(ne),ne.connect(e),Ae.start(i.currentTime,Nn(0,3)),{gain:ce.gain,freq:xe.frequency}}function Ee(ie,me,Re){const{point:D,bus:Ae,stereo:xe,gain:ce}=ie,ne=D.x-S.x,V=D.z-S.z,_=Math.hypot(ne,V,.35*((D.y??S.y)-S.y)),U=.84*wa((ne*S.rx+V*S.rz)/Math.max(1.42,_),-1,1),J=ce/(1+.095*Math.max(0,_-1.12)**2);Re?(Ae.gain.value=J,xe.pan&&(xe.pan.value=U)):(B(Ae.gain,J,me),xe.pan&&B(xe.pan,U,me))}function ke(ie,me=1,Re=0,D=!0){const Ae=Array.isArray(ie)?{x:ie[0],z:ie[1]}:ie,xe=i.createGain(),ce=Q(Re);xe.gain.value=me,xe.connect(ce),ce.connect(e),D&&ce.connect(n);const ne={point:Ae,bus:xe,stereo:ce,gain:me,count:0};return Ae&&Number.isFinite(Ae.x)&&Number.isFinite(Ae.z)&&(Ee(ne,i.currentTime,!0),b.add(ne)),ne}function F(ie,me,Re,D,Ae,xe,ce){const ne=i.createGain(),V=ne.gain;V.value=0,V.setValueAtTime(0,D),V.linearRampToValueAtTime(xe,D+ce),V.exponentialRampToValueAtTime(12e-6,D+Ae),V.linearRampToValueAtTime(0,D+Ae+.012),Re.connect(ne),ne.connect(ie.bus),k++,ie.count++,me.onended=()=>{k--,--ie.count||(b.delete(ie),ie.stereo.disconnect(),ie.bus.disconnect())},me.start(D),me.stop(D+Ae+.02)}function z(ie,me,Re,D,Ae,xe=.014,ce=Re,ne=.12){const V=i.createOscillator();V.frequency.setValueAtTime(Re,me),Re!==ce&&V.frequency.exponentialRampToValueAtTime(ce,me+ne),F(ie,V,V,me,D,Ae,xe)}function X(ie,me,Re,D,Ae,xe=.012,ce=.65){const{src:ne,filter:V}=te(Re,ce,Nn(.81,1.17));F(ie,ne,V,me,D,Ae,xe)}function oe(ie,me,Re,D,Ae=2.5){z(ie,me,Re,Ae,D,.017),z(ie,me,Re*2.011,Ae*.58,D*.26,.01),z(ie,me,Re*3.042,Ae*.21,D*.078,.006)}function Ze(ie,me,Re){m++;const Ae=ke(Re,me?1.18:.88,(m%2?1:-1)*.08,!1),xe=y==="wood",ce=y==="grass"||y==="sand",ne=Nn(.92,1.09);z(Ae,ie,(xe?202:132)*ne,.22,.073,.013,xe?128:66,.11),ce?(X(Ae,ie,450,.21,.23,.014),X(Ae,ie+.022,y==="grass"?2520:1340,.26,.095,.031)):(z(Ae,ie+.013,(xe?416:570)*ne,.136,.026,.004),X(Ae,ie+.006,y==="basalt"?1540:870,.17,.136)),m%(me?5:7)===0&&(z(Ae,ie+.065,1260*ne,.27,.014,.005),z(Ae,ie+.076,1968*ne,.17,.005,.007))}function he(ie,me,Re=0){if(!i||c||C()||i.state==="closed"||k>68)return;const D=i.currentTime+.016,Ae=ie==="step"||ie==="run",xe=Ae?"foot":ie;if((w.get(xe)??0)>D)return;if(w.set(xe,D+(Ae?.11:ie==="chime"?.056:ie==="collect"?.065:.25)),M=ie,Ae){Ze(D,ie==="run",me);return}const ce=ke(me);switch(ie){case"collect":{const ne=Xi[[0,1,3,2,4,3,5,4][f++%8]];oe(ce,D,1.5*ne,.087,1.31),z(ce,D+.084,2*ne,1.36,.046,.032);break}case"place":X(ce,D+.27,410,.63,.14,.12),z(ce,D+.65,179,.285,.094,.012,96,.12),oe(ce,D+.676,440,.097,2.12);break;case"renew":oe(ce,D+.37,440,.083),oe(ce,D+.565,659.255,.078),z(ce,D+.76,880,2.82,.049,.063);break;case"ash":X(ce,D,772,1.64,.19,.121),z(ce,D,369.99,1.76,.058,.064,246.94,.52);break;case"wave":case"pet":z(ce,D,494,.64,.047,.033,620,.18),z(ce,D+.152,590,.75,.052,.043,ie==="pet"?493.88:739.99,.21);break;case"rest":X(ce,D,930,.82,.123,.13),z(ce,D+.18,220,3.9,.061,.32);break;case"chime":oe(ce,D,Xi[wa(Math.trunc(Re)||0,0,7)]*1.5,.112,3.02);break;case"visit":X(ce,D,578,1.42,.18,.32),oe(ce,D+.18,493.88,.062),oe(ce,D+.536,587.33,.066);break;case"bridge":case"gate":case"finish":{const ne=ie==="bridge"?[0,2,3,5]:ie==="gate"?[3,2,4,5,7]:[0,3,2,5,6,4,5],V=ie==="bridge"?.238:.397;z(ce,D,146.83,4.38,.078,.39),z(ce,D+.22,220,4.24,.057,.42),X(ce,D,723,2.77,.139,.48),ne.forEach((_,U)=>oe(ce,D+.17+U*V,Xi[_],.083,3.42)),Z=D+18;break}default:b.delete(ce),ce.bus.disconnect(),ce.stereo.disconnect();break}}function ze(ie){const me=[[0,3,4],[4,2,5],[3,1,2],[0,2,3]],[Re,D,Ae]=me[(v+++(d?3:h))%me.length],xe=ke(null,g?.71:.91,Nn(-.24,.24));z(xe,ie,Xi[Re]*.5,10.5,.036,1.62),z(xe,ie+.13,Xi[D],9.32,.024,1.86),z(xe,ie+.44,Xi[Ae],8.2,.019,1.58),z(xe,ie+2.26,Xi[Ae]*1.002,7,.011,1.46),(d||p)&&oe(xe,ie+3.73,Xi[D]*1.5,.024,4.11)}function Ce({actor:ie,camera:me,level:Re=0,view:D=!1,moving:Ae=!1,rest:xe=!1}){h=wa(Math.trunc(Re)||0,0,2),d=!!D,p=!!xe,g=!!Ae,ie?.position&&(S.x=ie.position.x,S.y=ie.position.y,S.z=ie.position.z,y=DM(S,h,d));const ce=me?.matrixWorld?.elements;if(ce&&(S.rx=ce[0],S.rz=ce[2]),!i||c||C()||i.state!=="running")return;const ne=i.currentTime;if(E>ne)return;E=ne+.071;for(const j of b)Ee(j,ne,!1);const V=!d&&h===1,_=!d&&h===0,U=!d&&h===2,J=.92+.26*Math.sin(ne*.51)+.12*Math.sin(ne*1.26);B(s.gain,(d?.136:.096)*J,ne,.72),B(s.freq,298+108*J,ne,.58),B(o.gain,_?(g?.025:.016)*J:.002,ne,.62);const ee=(.5+.5*Math.sin(ne*.85+.53*Math.sin(ne*.73)))**1.55;if(B(r.gain,V?.05+.111*ee:0,ne,.45),B(r.freq,472+877*ee,ne,.45),B(a.gain,U?.32*J:0,ne,.79),!(k>30)){if(ne>=Z&&(ze(ne+.034),Z=ne+(p?Nn(27,49):Nn(21,38))),ne>=R&&_){const j=ke(null,1,Nn(-.77,.77)),ve=Nn(1300,1810);z(j,ne+.024,ve,.47,.014,.043,ve*1.36,.111),z(j,ne+.24,ve*1.23,.57,.013,.049,ve*.91,.164),R=ne+Nn(13,33)}if(ne>=x&&V){const j=ke({x:2.88,z:Tt-1.91},1);for(let ve=0;ve<3;ve++){const pe=Nn(276,525);z(j,ne+.032+ve*.126,pe,.224,.044,.014,pe*1.67,.064)}x=ne+Nn(4.5,10.8)}if(ne>=G){const j=ke(null,.29,Nn(-.68,.68));oe(j,ne+.02,Xi[Math.floor(Nn(1,6))]*1.5,.057,3.92),G=ne+Nn(24,52)}}}return{start:W,event:he,update:Ce,status:()=>({state:c?"unavailable":i?.state??"waiting",volume:A,muted:l,island:P(),surface:y,voices:k,positions:b.size,lastEvent:M}),volume(ie){Number.isFinite(ie)&&(A=wa(ie,0,1),I())},mute(ie){l=!!ie,I()},dispose(){globalThis.document?.removeEventListener("visibilitychange",q),i?.close?.().catch(()=>{})}}}const Ju=2,CM=6e4,IM=18e4,na={normal:{bright:1440*6e4,life:2880*6e4},demo:{bright:CM,life:IM}},HA=[[-.8,4.4],[-2.4,3.8],[1.8,3.6],[-4.6,1.8],[.3,5.7],[0,11]],sn=[4.8,1],bs=[-.4,6.2],kn=i=>i==="A"?"B":"A";function uo(i="normal"){return{version:Ju,mode:i,players:{A:{balance:0,collected:[]},B:{balance:0,collected:[]}},lamps:[],memories:[],growth:0,offset:0,round:1}}function jt(i,e){const t=na[i.mode||"demo"],n=Math.max(0,e-i.lastLitAt);return n>=t.life?"ash":n>=t.bright?"dim":"bright"}function wA(i,e){const t=na[i.mode||"demo"],n=Math.max(0,e-i.lastLitAt);return n>=t.life?0:n<t.bright?1-.55*(n/t.bright):.45*(1-(n-t.bright)/(t.life-t.bright))}function BM(i,e,t=Date.now()){const n=structuredClone(i),s=o=>({ok:!1,state:i,message:o}),r=e.player,a=n.players[r];if(!a)return s("This resident is unavailable.");if(e.type==="collect")return e.island!==r?s("Gather glows on your own island."):!Number.isInteger(e.index)||e.index<0||e.index>=HA.length?s("This glow is unavailable."):e.index===5&&n.growth<1?s("The grove opens when a friend tends your lantern."):a.collected.includes(e.index)?s("You have already gathered this glow."):a.balance>=6?s("Your lantern holds enough light for now."):(a.collected.push(e.index),a.balance++,{ok:!0,state:n,message:a.balance===3?"Enough light for a visit. Follow the small arch by the path.":"A little glow, found."});if(e.type==="place")return e.island!==kn(r)?s("Leave your lantern on your friend’s island."):n.lamps.some(o=>o.island===e.island)?s("A lantern is already waiting here."):a.balance<3?s(`Gather ${3-a.balance} more ${3-a.balance===1?"glow":"glows"} at home first.`):(a.balance-=3,n.lamps.push({id:`lamp-${e.island}-${n.round}`,mode:n.mode,island:e.island,sender:r,recipient:kn(r),createdAt:t,lastLitAt:t,respondedAt:null,growthGranted:!1}),{ok:!0,state:n,message:"Your light is here for them. You can return home whenever you like."});if(e.type==="renew"){const o=n.lamps.find(A=>A.id===e.lampId);return!o||e.island!==o.island?s("No lantern is waiting here."):o.recipient!==r||e.island!==r?s("This light is waiting for your friend."):o.growthGranted?s("You have already tended this light. The memory stays."):jt(o,t)==="ash"?s("The light rests. A trace of their visit remains."):a.balance<1?s("Find one glow at home to tend this light."):(a.balance--,o.respondedAt=t,o.lastLitAt=t,o.growthGranted=!0,n.growth++,{ok:!0,state:n,message:n.growth===1?"A light, returned. Your shared path has opened.":"A light, returned. Another light joins your shared path.",milestone:n.growth===1})}if(e.type==="nextVisit"){if(e.island!==r)return s("Return home before preparing another visit.");if(!n.lamps.length||n.lamps.some(o=>!o.growthGranted&&jt(o,t)!=="ash"))return s("A light is still waiting. You can explore or return later.");n.memories.push(...n.lamps),n.lamps=[],n.round++;for(const o of Object.values(n.players))o.collected=[];return{ok:!0,state:n,message:"Fresh glows along the path. Your shared memories stay."}}return s("This action is unavailable.")}function ju(i){if(!i||i.version!==Ju||!na[i.mode]||!i.players||!Array.isArray(i.lamps)||i.lamps.length>2||!Array.isArray(i.memories)||!Number.isSafeInteger(i.round)||i.round<1||!Number.isSafeInteger(i.growth)||i.growth<0||!Number.isFinite(i.offset)||i.offset<0||i.mode==="normal"&&i.offset!==0)return!1;for(const n of["A","B"]){const s=i.players[n];if(!s||!Number.isInteger(s.balance)||s.balance<0||s.balance>6||!Array.isArray(s.collected)||new Set(s.collected).size!==s.collected.length||s.collected.some(r=>!Number.isInteger(r)||r<0||r>=6))return!1}const e=new Set,t=new Set;for(const n of[...i.lamps,...i.memories]){if(!n||e.has(n.id)||typeof n.id!="string"||!["A","B"].includes(n.sender)||n.recipient!==kn(n.sender)||n.island!==n.recipient||!na[n.mode]||n.mode!==i.mode||typeof n.growthGranted!="boolean"||!Number.isFinite(n.createdAt)||!Number.isFinite(n.lastLitAt)||n.lastLitAt<n.createdAt||(n.growthGranted?!Number.isFinite(n.respondedAt)||n.respondedAt<n.createdAt||n.respondedAt!==n.lastLitAt:n.respondedAt!==null))return!1;e.add(n.id)}for(const n of i.lamps){if(t.has(n.island))return!1;t.add(n.island)}return i.growth===[...i.lamps,...i.memories].filter(n=>n.growthGranted).length}function FM(i){if(!i||i.version!==1)return null;const e={...uo("demo"),...i,version:Ju,mode:"demo",memories:[],round:1};return e.lamps=(i.lamps||[]).map(t=>({...t,mode:"demo"})),ju(e)?e:null}const RA={normal:"between-islands-v3-normal",demo:"between-islands-v3-challenge"},qM=35e3,At=["Doorstep","Seabreeze Atoll","Ember Caldera"].map((i,e)=>{const t=An[e],n=t.lamps.length,s=4*n,r=[qM,45e3,55e3][e];return{name:i,target:n,capacity:s,refillMs:r,pickupAmount:1,...t}}),Ku=At.at(-1).lamps;function ef(){return{balance:0,collected:[],placed:0}}function $u(i,e=0,t="demo"){return{version:5,mode:t,level:e,phase:"playing",startedAt:i,refillAt:i+At[e].refillMs,endingReward:null,echoes:{},clearedAt:null,id:"A",island:"A",offset:0,growth:0,serial:0,players:{A:ef(),B:ef()},lamps:[],archive:[],results:[]}}function UM(i,e,t,n,s){if(e){const o={...structuredClone(e),mode:e.mode??"demo"};if(o.mode!==i||!PM(o))throw new Error("Invalid island save");const A=s+o.offset;if(o.version===3&&zM(o,A),o.version<5){for(const l of o.lamps){const c=o.archive.find(u=>u.level===o.level&&u.slot===l.slot&&u.island===l.island&&u.growthGranted&&u.createdAt>=o.startedAt);!l.growthGranted&&c&&(l.growthGranted=!0,l.respondedAt=c.respondedAt)}o.version=5,o.phase==="playing"&&eh(o,A)}return o.endingReward??=null,o.echoes=XA(o.echoes),o.phase==="finished"?yp(o):th(o,A)}const r=ju(t)&&t.mode===i?t:null,a=$u(s+(r?.offset??0),0,i);if(!r)return a;n?.mode===i&&["A","B"].includes(n.id)&&["A","B"].includes(n.island)&&(a.id=n.id,a.island=n.island),a.offset=r.offset,a.growth=r.growth,a.archive=r.memories.slice();for(const o of["A","B"])a.players[o].balance=r.players[o].balance,a.players[o].collected=r.players[o].collected.slice();for(const o of r.lamps)a.lamps.push({...o,level:0,slot:0,id:++a.serial}),a.players[o.sender].placed++;return a}function YA(i,e){const t=i.clearedAt??e,n=At[i.level].target,s=i.lamps.filter(A=>jt(A,t)!=="ash"),r={A:0,B:0},a={A:0,B:0};for(const A of i.lamps)s.includes(A)&&r[A.sender]++,A.growthGranted&&a[A.island]++;const o=["A","B"].every(A=>r[A]===n&&a[A]===n);return{lit:s,counts:r,tended:a,target:n,complete:o}}function tf(i,e){return YA(i,e).lit.length}function PM(i){if(!i||!["normal","demo"].includes(i.mode)||i.mode==="normal"&&i.offset!==0||![3,4,5].includes(i.version)||!Number.isInteger(i.level)||!At[i.level]||!["playing","cleared","finished"].includes(i.phase)||!["A","B"].includes(i.id)||!["A","B"].includes(i.island)||![i.offset,i.startedAt,i.refillAt,i.serial,i.growth].every(r=>Number.isSafeInteger(r)&&r>=0)||!Array.isArray(i.lamps)||!Array.isArray(i.archive)||!Array.isArray(i.results)||i.endingReward&&(i.endingReward.journeyId!==i.mode||i.endingReward.version!==1||i.endingReward.unlocked!==!0||!Number.isFinite(i.endingReward.unlockedAt)))return!1;const e=At[i.level],t=i.version===3,n=i.phase!=="playing";if(n!==Number.isFinite(i.clearedAt)||i.phase==="finished"&&i.level!==2||i.results.length!==i.level+Number(n)||!i.results.every((r,a)=>r?.level===a&&r.live>=At[a].target&&Number.isFinite(r.seconds)))return!1;for(const r of["A","B"]){const a=i.players?.[r];if(!a||!Number.isInteger(a.balance)||a.balance<0||a.balance>(t?9:Math.max(9,e.capacity))||!Number.isInteger(a.placed)||!Array.isArray(a.collected)||new Set(a.collected).size!==a.collected.length||a.collected.some(o=>!Number.isInteger(o)||!(e.points[o]||t&&i.level===0&&o===7)))return!1}const s=new Set;for(const r of i.lamps){const a=r?.island+"-"+r?.slot;if(!r||s.has(a)||r.level!==i.level||!Number.isInteger(r.slot)||!(t?Ku:e.lamps)[r.slot]||!["A","B"].includes(r.sender)||r.island!==kn(r.sender)||r.mode!==i.mode||!Number.isFinite(r.lastLitAt)||typeof r.growthGranted!="boolean")return!1;s.add(a)}return!0}function zM(i,e){const t=At[i.level],n=i.clearedAt??e;i.version=4;const s=[];for(const r of["A","B"]){i.players[r].collected=[];const a=new Set(t.lamps.keys()),o=l=>jt(l,n)==="ash"?2:Number(l.growthGranted),A=i.lamps.filter(l=>l.island===r).sort((l,c)=>o(l)-o(c)||c.lastLitAt-l.lastLitAt);for(const l of A){if(!a.size){i.archive.push(l);continue}a.has(l.slot)||(l.slot=a.values().next().value),a.delete(l.slot),s.push(l)}}i.lamps=s,i.phase==="playing"&&eh(i,e)}function eh(i,e){const{lit:t,complete:n}=YA(i,e);if(n){const s=i.level,r=t.length;i.phase="cleared",i.clearedAt=e,i.results.push({level:s,live:r,seconds:Math.max(0,Math.round((e-i.startedAt)/1e3))})}}function yp(i){return i.endingReward||i.results.length!==3||i.results[2].live<At[2].target?i:{...i,endingReward:{version:1,journeyId:i.mode,unlocked:!0,unlockedAt:i.clearedAt,lastVisitedAt:null,revealSeen:!1}}}function LM(i,e){return{...$u(e,0,i.mode),growth:i.growth,serial:i.serial,archive:i.archive.concat(i.lamps),echoes:XA(i.echoes),endingReward:i.endingReward}}function wp(i,e,t){const n=$u(e,t,i.mode);return n.archive=i.archive.concat(i.lamps),n.results=i.results,n.echoes=XA(i.echoes),n.growth=i.growth,n.offset=i.offset,n.serial=i.serial,n.endingReward=i.endingReward,n}function th(i,e){if(i.phase==="cleared"&&e>=i.clearedAt+2e3)return i.level===At.length-1?yp({...i,phase:"finished"}):wp(i,e,i.level+1);if(i.phase!=="playing"||e<i.refillAt)return i;const t={};for(const s of["A","B"])t[s]={...i.players[s],collected:[]};const n=At[i.level].refillMs;return{...i,players:t,refillAt:e+n-(e-i.refillAt)%n}}function nf(i,e,t){const n=th(i,t),s=g=>({ok:!1,state:n,message:g});if(i.phase!=="playing")return s("Stage complete.");if(e.type==="retry")return{ok:!0,state:wp(n,t,n.level),message:"Stage restarted."};const r=structuredClone(n),{id:a,island:o,level:A,players:l,lamps:c}=r,u=a===o,h=l[a],d=At[A];let p="";switch(e.type){case"echo":{const m=e.notes;if(u||!bp(m))return s("Only a visitor can leave a rhythm.");r.echoes={...XA(r.echoes),[A+o]:m.slice()};break}case"switch":r.id=kn(a),r.island=r.id;break;case"travel":r.island=kn(o);break;case"collect":if(!u||!Number.isInteger(e.index)||!d.points[e.index]||h.collected.includes(e.index))return s("That glow is unavailable.");if(h.balance>=d.capacity)return s("Your lantern is full.");h.collected.push(e.index);const g=Math.min(d.pickupAmount,d.capacity-h.balance);h.balance+=g,p="+"+g+(g===1?" glow":" glows");break;case"place":case"relight":case"renew":{const m=e.slot;if(!Number.isInteger(m)||!d.lamps[m])return s("Choose a lantern circle.");const f=c.find(Z=>Z.island===o&&Z.slot===m),R=f&&jt(f,t)!=="ash";if(e.type==="place"){if(u||f)return s("Choose an open circle on your friend’s island.");if(h.balance<3)return s("Gather three glows at home.");h.balance-=3,h.placed++,c.push({level:A,slot:m,id:++r.serial,mode:i.mode,island:o,sender:a,recipient:o,createdAt:t,lastLitAt:t,respondedAt:null,growthGranted:!1}),p="Placed at "+o+"’s home · +1 lit lantern"}else if(e.type==="relight"){if(!f||f.id!==e.lampId||jt(f,t)==="bright")return s("Choose a dim or unlit lantern.");f.lastLitAt=t,p="Lantern relit · free · completed replies stay"}else{if(!u||!R||f.id!==e.lampId||f.growthGranted)return s("This lantern cannot be tended.");if(!h.balance)return s("Gather one glow first.");h.balance--,f.lastLitAt=f.respondedAt=t,f.growthGranted=!0,r.growth++,p=a+" tended "+f.sender+"’s light · +1 shared growth"}break}default:return s("Action unavailable.")}return eh(r,t),{ok:!0,state:r,message:p}}function bp(i){return Array.isArray(i)&&i.length>0&&i.length<=8&&Array.from(i).every(e=>Number.isInteger(e)&&e>=0&&e<=7)}function XA(i){const e={};for(const t of[0,1,2])for(const n of["A","B"]){const s=i?.[t+n];bp(s)&&(e[t+n]=s.slice())}return e}function QM(i){const e=At.map(t=>t.lamps.map(()=>({visits:0,replies:0})));for(const t of[i.archive,i.lamps])for(const n of t){if(!n||n.island!==i.island)continue;const s=n.level??0,r=n.slot??0;if(!Number.isInteger(s)||!Number.isInteger(r)||typeof n.growthGranted!="boolean"||n.mode&&n.mode!==i.mode)continue;const a=e[s]?.[r];a&&(a.visits++,n.growthGranted&&a.replies++)}return e}const sf=i=>document.getElementById(i),OM=[[[-.68,4.16],[-1.68,-.57]],[[3.24,3.24],[-.84,-5.12]],[[-3.26,-4.32],[-1.32,-1.62]]];function WM(i,e,t){const[n,s]=e,r=new at;i.add(r),r.position.set(n,Bn(n,s),s);const a=[],o=[],A=[];for(let l=0;l<21;l++){const c=l*2.399+t,u=.46*Math.sqrt(l/21),h=u*Math.sin(c),d=u*Math.cos(c),p=Bn(n+h,s+d)-r.position.y,g=.18+.13*(.5+.5*Math.sin(7*c));a.push(new Tn(.005,.011,g,4).translate(0,g*.47,0).rotateZ(.27).rotateY(c).translate(h,p,d));for(const R of[-1,1])a.push(new qt(1,4,3).scale(.022,g*.42,.011).translate(0,g*.36,0).rotateZ(R*.64).rotateY(c).translate(h,p,d));const m=h-g*.267*Math.cos(c),f=d+g*.267*Math.sin(c);o.push(new jr([[.003,.04],[.024,.026],[.029,.005],[.038,-.017]].map(R=>new ge(...R)),7).translate(m,p+g*.94,f)),A.push(new ws(.016).translate(m,p+g*.94-.019,f))}for(const[l,c]of[[a,new Ye({color:7443794})],[o,new Ye({color:12577279,emissive:7191788,emissiveIntensity:.12,side:Ht})],[A,new Bt({color:new Me(2,1,.45)})]]){const u=new Ue(Bi(l),c);u.receiveShadow=!0,r.add(u)}return r.name="Bellflowers",r.userData.swing=0,r}function HM({trail:i,actor:e,sound:t,record:n,say:s,burst:r}){const a=OM.map((w,S)=>w.map((C,B)=>WM(i.root,yt(C,S),S+B)));let o,A,l=[],c=-1,u=0,h=0,d=0,p,g,m,f=0;const R=new N,Z=()=>Ii(e.position.z);let x=[],G=[0,0,0];function v(w){w!==o&&(o=w,x=QM(o),G=x.map(S=>S.reduce((C,B)=>C+B.replies,0)),i.water.memory([...w.lamps,...w.archive].filter(S=>S?.level===1&&S.growthGranted).length))}function E(w){g.userData.swing=1,g.getWorldPosition(R),R.y+=.25,t.event("chime",R,w)}function y(){g&&(m?.length?(c=0,u=d):E((f++*3+1)%8))}function k(){const w=i.pet(e.position);if(w)return t.event("pet",w),r(w),w}function M(){if(!g||!o||o.id===o.island||o.level!==Z()||o.phase!=="playing"||Math.hypot(g.position.x-e.position.x,g.position.z-e.position.z)>1.22)return;const w=d-h;(!h||w>1800)&&(l=[]),h=d;const S=l.length?Math.max(0,Math.min(7,Math.round((w-155)/55))):2;l=[...l,S].slice(-8),n(l),E((S+l.length*2)%8),l.length===2&&s("The bellflowers will remember your steps.",3)}function b(w,S,C,B){d=S;const I=Z(),q=o?.id===o?.island,P=o&&C?o.id+o.island+I+"-"+o.level:null;P!==A&&(A=P,c=-1,l=[],h=0,g=P?a[I][q?1:0]:null,m=q?o?.echoes?.[I+o?.id]:null,P&&m?.length&&(c=0,u=S+680)),c>=0&&S>=u&&g&&(E((m[c]+(c+1)*2)%8),c++,c>=m.length?c=-1:u=S+155+55*m[c]);for(const[ae,Ee]of a.entries())for(const ke of Ee){if(ke.visible=ae===I&&C,!ke.visible)continue;const F=ke.userData.swing=Math.max(0,ke.userData.swing-w*1.18);ke.rotation.z=.085*Math.sin(S*.0018+ae)+F*.37*Math.sin(14*F),ke.children[1].material.emissiveIntensity=.21+1.4*F}if(!o)return;p=C&&i.near(e.position);const W=g&&Math.hypot(e.position.x-g.position.x,e.position.z-g.position.z)<1.63,H=sf("chime"),Q=sf("interact");H.hidden=!W,Q.hidden=!p;const te=q&&m?.length?"Listen":"Chime";H.textContent!==te&&(H.textContent=te),p&&Q.title!==p&&(Q.title=p)}return{get rows(){return x},get counts(){return G},remember:v,step:M,tick:b,play:y,animal:k}}const{lerp:Hs}=nt,mn=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let i=0;i<256;i++)mn[256+i]=mn[i];function Ol(i){return i*i*i*(i*(i*6-15)+10)}function gs(i,e,t,n){const s=i&15,r=s<8?e:t,a=s<4?t:s==12||s==14?e:n;return((s&1)==0?r:-r)+((s&2)==0?a:-a)}class YM{noise(e,t,n){const s=Math.floor(e),r=Math.floor(t),a=Math.floor(n),o=s&255,A=r&255,l=a&255;e-=s,t-=r,n-=a;const c=e-1,u=t-1,h=n-1,d=Ol(e),p=Ol(t),g=Ol(n),m=mn[o]+A,f=mn[m]+l,R=mn[m+1]+l,Z=mn[o+1]+A,x=mn[Z]+l,G=mn[Z+1]+l;return Hs(Hs(Hs(gs(mn[f],e,t,n),gs(mn[x],c,t,n),d),Hs(gs(mn[R],e,u,n),gs(mn[G],c,u,n),d),p),Hs(Hs(gs(mn[f+1],e,t,h),gs(mn[x+1],c,t,h),d),Hs(gs(mn[R+1],e,u,h),gs(mn[G+1],c,u,h),d),p),g)}}const xs=(i,e,t)=>new N(i,e,t),Cr=2*Math.PI,XM=[[4.18,-3.59,2.16,.63,.92],[5.51,-3.66,2.16,.56,1.14],[6.69,-2.13,1.91,.62,.97],[5.87,-.08,2.14,.59,.86],[4.31,-.04,2.11,.6,.86],[3.31,-.31,1.87,.5,.6],[6.17,.77,1.35,.59,.89],[3.46,.92,1.24,.56,1.02],[2.74,.51,1.07,.53,.81],[3.95,1.9,.7,.5,.78],[3.36,-4.25,1.2,.57,.91],[4.76,-4.98,.81,.53,.82]],JM=[[-7.25,-2.57,.98],[-7.28,1.75,.65],[-6.14,3.78,.62],[-3.08,5.09,.83],[.88,-6.92,.76],[2.84,-6.26,.71],[5.89,3.57,.61],[3.03,-5.55,.53],[-.94,-5.48,.41],[-7.52,-.35,.51],[-.93,5.81,.41]],jM=[[[-6.57,-7.5],[-6.19,-6.78],[-5.65,-5.71],[-5.18,-4.98]],[[-4.65,-4.1],[-4.26,-3.54],[-3.97,-2.87],[-3.63,-2.12]],[[-3.06,-.27],[-2.72,.34],[-2.62,.98],[-2.37,1.68]],[[-2.14,2.27],[-1.73,2.93],[-1.55,3.6],[-1.16,4.29]]];function KM(i,e,t,n,s){const r=[],a=[],o=[],A=[9661014,9464409,9137246,9728610,8874070,9598055],l=[11766380,11769449,12748112,12363911],c=Z=>new Me(Z[Math.floor(n()*Z.length)]);function u(Z,x,G,v,E=0){for(const y of[Z,x,G])r.push(y.x,y.y,y.z),a.push(v.r,v.g,v.b),o.push(E)}function h(Z,x,G,v,E,y){u(Z,x,G,E,y),u(Z,G,v,E,y)}function d(Z,x,G,v,E,y=0,k=!1){const M=k?5:6,b=n()*.76,w=(k?.25:.18)*G,S=k?[[0,.86],[.7,1],[.96,.23],[1,.09]]:[[0,1.04],[.54,1],[.9,.84],[1,.66]],C=Array.from({length:M},()=>.89+n()*.23),B=Array.from({length:M},()=>n()*.096),I=S.map(([W,H])=>C.map((Q,te)=>{const ae=b-te*Cr/M;return xs(Z.x+Math.cos(ae)*x*H*Q+Math.cos(v)*W*w,Z.y+G*(W-B[te]*W),Z.z+Math.sin(ae)*x*H*Q+Math.sin(v)*W*w)})),q=I[3].reduce((W,H)=>W.add(H),xs(0,0,0)).multiplyScalar(1/M),P=E.clone().multiplyScalar(k?1.44:1.21);for(let W=0;W<M;W++){const H=(W+1)%M,Q=E.clone().multiplyScalar(.89+n()*.21);for(let te=0;te<3;te++){const ae=Q.clone().multiplyScalar([.86,1,1.1][te]);h(I[te][W],I[te][H],I[te+1][H],I[te+1][W],ae,k?y:0)}if(u(I[3][W],I[3][H],q,P,k?y:0),!k&&y&&W%2===0){const te=(Ee,ke)=>I[Ee][W].clone().lerp(I[Ee][H],ke).lerp(Z,-.012);let ae=.24+n()*.45;for(let Ee=0;Ee<3;Ee++){const ke=nt.clamp(ae+n()*.44-.24,.12,.85),F=Ee===1?.055:.025;h(te(Ee,ae-F),te(Ee,ae+F),te(Ee+1,ke+F),te(Ee+1,ke-F),E,y),ae=ke}}}}function p(Z,x,G,v,E,y){const k=n()*Cr;for(let M=0;M<8;M++){const b=k+M*Cr/7,w=M===7?0:v*(.5+.41*n()),S=(M===7?.61:.2+.25*n())*E,C=(M===7?.68:.31+.2*n())*v,B=E*.83;d(xs(Z+Math.cos(b)*w,x-B,G+Math.sin(b)*w),C,S+B,b,c(A),M%3===1?y:0)}}function g(Z,x,G,v,E,y=5){for(let k=0;k<y;k++){const M=k*2.4+n()*.43,b=(.055+.048*n())*v,w=v*.102*(k?1:0),S=(k?.18+n()*.12:.39)*v;d(xs(Z+w*Math.cos(M),x-.08*v,G+w*Math.sin(M)),b,S+.08*v,M,c(l),E,!0)}}XM.forEach(([Z,x,G,v,E])=>p(Z,G,x,v,E,-1));for(const[Z,x,G]of JM){const v=e(Z,x);!Number.isFinite(v)||v<-.64||co(...yt([Z,x],2),2,!0)||(p(Z,v,x,.6*G,G,-1),g(Z+.29*G,v+.21*G,x-.41*G,G,-1))}for(let Z=0;Z<10;Z++){const x=2.24+Z*.183,G=-5.22+2.14*Math.cos(x),v=.51+2.69*Math.sin(x),E=e(G,v);if(!Number.isFinite(E)||E<-.56||co(...yt([G,v],2),2,!0))continue;const y=.21+.35*Math.abs(Z-4.5)/4.5;d(xs(G,E-.22,v),.32+n()*.06,y+.22,x,c(A),Z%4===1?-1:0)}for(const[Z,x]of jM.entries())for(const[G,v]of x){const E=e(G,v);if(!Number.isFinite(E)||E<-.45||t.some(([b,w])=>Math.hypot(G-b,v-w)<.58))continue;const y=Z+1,k=n()*.13-.065;g(G+k,E-.016,v+.046,.22+n()*.15,y,3);const M=.072+n()*.042;d(xs(G+k+.033,E-.107,v+.047),M,.119,n()*Cr,c(A)),d(xs(G+k-.093,E-.081,v+.052),M*.68,.099,n()*Cr,c(A))}const m=new ct;m.setAttribute("position",new Pe(r,3)),m.setAttribute("color",new Pe(a,3)),m.setAttribute("heat",new Pe(o,1)),m.computeVertexNormals();const f=new Ye({roughness:.89,metalness:.045,vertexColors:!0});f.onBeforeCompile=Z=>{Object.assign(Z.uniforms,s),Z.vertexShader=`attribute float heat; varying float mineral; varying vec3 cliff;
`+Z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 mineral=heat;cliff=position;`),Z.fragmentShader=`uniform float basaltTime,answers; varying float mineral; varying vec3 cliff;
`+Z.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     vec3 p=cliff;
     float grain=sin(dot(p,vec3(72.7,22.,-24.4))+sin(66.*p.y+22.*p.x));
     float sediment=sin(p.y*26.+1.3*sin(p.z*4.7+p.x*2.2)+.18*grain);
     diffuseColor.rgb*=.986+.058*grain+.083*sediment;
     float vein=min(1.,abs(mineral));
     float response=mineral<0.?.41+.068*answers:smoothstep(mineral-.9,mineral,answers);
     float pulse=.88+.118*sin(basaltTime*1.61+p.x*1.36+p.z*1.64);
     totalEmissiveRadiance+=vec3(1.26,.31,.058)*response*vein*pulse*(.69+.31*max(0.,-mineral));
     `)},f.customProgramCacheKey=()=>"ember-rocks-v1";const R=new Ue(m,f);R.name="Ember • columnar basalt, calcite and answering veins",R.castShadow=R.receiveShadow=!0,i.add(R)}function $M(i,e,t){const n=new YM,s=96,r=new Uint8Array(s*s);for(let h=0;h<s;h++)for(let d=0;d<s;d++){const p=d/s*2,g=h/s*2,m=n.noise(p,g,3.4)+.47*n.noise(2.13*p,2.13*g,1.3)+.27*n.noise(p*5,g*5,1);r[h*s+d]=Math.round(nt.clamp(.5+.56*m,0,1)*255)}const a=new oa(r,s,s,Ro);a.minFilter=a.magFilter=Vt,a.wrapS=a.wrapT=Ka,a.needsUpdate=!0;const o=[[4.96,2.45,-1.9,1.28],[3.55,1.74,-3.65,.41],[3.8,1.28,1.2,.38],[6,1.13,1.26,.47],[5.26,1.3,-4.56,.56]];function A(){const h=new Hn(1,1),d=new LA;d.setIndex(h.index),d.setAttribute("position",h.getAttribute("position"));const p=[],g=[];for(let R=0;R<36;R++){const Z=R%2===0?0:1+(R-1)/2%4;p.push(...o[Z]),g.push(R*.618%1,e()*Cr,.086+e()*.054)}d.instanceCount=36,d.setAttribute("vent",new Ci(new Float32Array(p),4)),d.setAttribute("seed",new Ci(new Float32Array(g),3));const m=new Dt({uniforms:{...t,noiseField:{value:a}},transparent:!0,depthWrite:!1,vertexShader:`
   attribute vec4 vent;attribute vec3 seed;
   uniform float basaltTime;
   varying vec2 uvVent;varying vec3 flume;
   void main(){
      float t=fract(seed.x+basaltTime*seed.z);
      float a=seed.y+t*1.6;
      vec3 p=vent.xyz+vent.w*vec3(.15*cos(a)-t*t*1.26,t*2.44,.13*sin(a)+.4*t);
      vec4 mv=modelViewMatrix*vec4(p,1.);
      mv.xy+=position.xy*(.77+1.62*t)*vent.w;
      gl_Position=projectionMatrix*mv;
      uvVent=position.xy;
      flume=vec3(t,seed.y,smoothstep(0.,.18,t)*(1.-smoothstep(.36,1.,t)));
   }`,fragmentShader:`
   uniform sampler2D noiseField;
   uniform float basaltTime;
   varying vec2 uvVent;varying vec3 flume;
   void main(){
     vec2 uv=uvVent+vec2(flume.y*.53+basaltTime*.034,-basaltTime*.038);
     float n=texture2D(noiseField,uv).r;
     float r=length(uvVent)+(.5-n)*.17;
     float alpha=(1.-smoothstep(.07,.5,r))*(.37+.68*n)*flume.z;
     vec3 c=mix(vec3(1.39,.681,.337),vec3(1.26,1.11,1.21),smoothstep(.08,.39,flume.x));
     gl_FragColor=vec4(c,alpha*.285);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`}),f=new Ue(d,m);return f.name="Ember • geothermic steam",d.boundingSphere=new Zi(xs(4.4,3,-1.6),5.4),i.add(f),d}function l(){const h=[],d=[];for(let f=0;f<87;f++){const R=o[f%o.length],Z=f*2.39996;h.push(R[0]+e()*.91*Math.cos(Z),R[1],R[2]+e()*.85*Math.sin(Z)),d.push(e(),e()*.15+.11,e()*.66+.41)}const p=new ct;p.setAttribute("position",new Pe(h,3)),p.setAttribute("seed",new Pe(d,3));const g=new Dt({uniforms:t,transparent:!0,blending:Vs,depthWrite:!1,vertexShader:`
    attribute vec3 seed;uniform float basaltTime;varying float opacity;
    void main(){
      float life=fract(seed.x+basaltTime*seed.y);
      float a=life*4.1+seed.x*9.;
      vec3 p=position+vec3(.18*cos(a)-.99*life*life,life*(1.02+2.14*seed.z),.14*sin(a)+life*.55);
      vec4 eye=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*eye;
      gl_PointSize=clamp(44.*seed.z/(-eye.z),1.1,13.);
      opacity=sin(life*3.14159);
    }`,fragmentShader:`
    varying float opacity;
    void main(){
     float v=1.-smoothstep(.0,.51,length(gl_PointCoord-.5));
     gl_FragColor=vec4(1.91,.57,.085,opacity*v*.66);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`}),m=new rr(p,g);return m.name="Ember • cinders",i.add(m),p}const c=A(),u=l();return h=>{const d=h==="low",p=h==="high";c.instanceCount=d?12:p?36:24,u.setDrawRange(0,d?21:p?87:55)}}function ev(i,e,t=[]){let n=192811;const s=()=>(n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296),r={basaltTime:{value:0},answers:{value:0}};KM(i,e,t,s,r);const a=$M(i,s,r);let o=null;return{update(A,l=0,c="medium",u=!0){i.visible=u,r.basaltTime.value+=A;const h=nt.clamp(l,0,4),d=r.answers;d.value=A?nt.damp(d.value,h,1.74,A):h,o!==c&&(a(c),o=c)}}}const St=(...i)=>new N(...i),tv=Math.PI*2;function nv(i){const e=nt.smoothstep;i.traverse(t=>{if(!t.isMesh)return;const n=t.geometry.attributes.position;for(let s=0;s<n.count;s++){const r=n.getX(s)*20;if(r<-4.62||r>-2.78)continue;const a=n.getY(s)*20-2.9,o=n.getZ(s)*20;if(a>.938&&a<1.81&&r<-3.33&&o>-4.997&&o<(r<-3.55?-4.24:-4.43)){n.setY(s,(2.9+.938+.022*(a-.938))/20);continue}if(r>-2.97&&a>1.19&&a<1.515&&o>-3.88&&o<-3.59){const l=e(o,-3.88,-3.72)*(1-e(r,-2.81,-2.78));n.setXYZ(s,(r-.078*l)/20,(a+2.9-.059*l)/20,(o-.205*l)/20);continue}if(r<-3.48||a<=1.026||a>=1.625||o<-4.52||o>-3.73)continue;const A=e(a,1.026,1.21)*(1-e(r,-2.935,-2.78))*(1-e(Math.hypot(r+3.044,o+4.14),.245,.402));A>0&&n.setXYZ(s,(r-(r+3.044)*A*.55)/20,(a+2.9-(a-1.026)*A*.64)/20,(o-(o+4.14)*A*.55)/20)}n.needsUpdate=!0})}function iv(i,e){nv(e);const t=[];function n(E,y){const k=E.index?E.toNonIndexed():E;if(k.deleteAttribute("uv"),k.attributes.normal||k.computeVertexNormals(),y!==void 0){const M=new Me(y),b=new Float32Array(k.attributes.position.count*3);for(let w=0;w<b.length;w+=3)M.toArray(b,w);k.setAttribute("color",new Yt(b,3))}t.push(k)}function s(E,y,k){const M=new ct;M.setAttribute("position",new Pe(E,3)),M.setAttribute("color",new Pe(y,3)),M.setIndex(k),M.computeVertexNormals(),n(M)}const r=(E,y,k,M,b)=>n(new ai(new ri(E),k,y,M,!1),b),a=(E,y,k,M,b,w)=>n(new Wn(M,b,6,28).rotateX(Math.PI/2).translate(E,y,k),w),o=St(0,1,0);function A(E,y){const k=[];function M(w,S){k.push(St(-3.86+.966*w+.259*y,S,-3.53-.259*w+.966*y))}const b=(w,S)=>M(w*(1.207+.065*S+E)-.014,.237+.763*S);for(let w=0;w<5;w++)b(1,w/5);for(let w=0;w<=32;w++){const S=Math.PI*w/32;M((1.272+E)*Math.cos(S)-.014,1+(1.31+E)*Math.sin(S))}for(let w=4;w>=0;w--)b(-1,w/5);return k}r(A(.015,-.071),.097,70,12,10840898),r(A(.009,.043),.082,70,12,13472348),r(A(-.012,.122),.009,70,6,16174464);for(const E of[0,42]){const{x:y,z:k}=A(.012,.032)[E];a(y,.399,k,.101,.014,9593667),a(y,.426,k,.102,.007,15187317)}function l(E,y,k,M,b,w){const S=[],C=[],B=[],I=new Me(b),q=y.clone().sub(E),P=q.clone().cross(w).normalize(),W=P.clone().cross(q).normalize();for(let H=0;H<=7;H++){const Q=H/7,te=Math.sin(Math.PI*Q),ae=k*te**.73*(1.17-.44*Q),Ee=E.clone().lerp(y,Q).addScaledVector(W,M*te);for(const ke of[-1,-.1,0,.1,1]){const F=Ee.clone().addScaledVector(P,ae*ke).addScaledVector(W,ae*.23*(1-Math.abs(ke))),z=(.66+.38*Q)*(ke===0?1.37:ke<0?.88:1.06);S.push(F.x,F.y,F.z),C.push(I.r*z,I.g*z,I.b*z);const X=S.length/3-1;H&&ke>-1&&B.push(X-6,X-1,X,X,X-5,X-6)}}s(S,C,B)}function c(E,y,k,M,b=0){for(let w=0;w<5;w++){const S=tv*w/5+b;n(new qt(1,7,4).scale(.34*M,.57*M,.17*M).translate(0,.55*M,0).rotateZ(S).rotateX(-.42).rotateY(-.58).translate(E,y,k),w%2?16772297:16774620)}n(new qt(M*.34,8,5).translate(E-.05*M,y+.06*M,k+.1*M),15969349)}const u=12351830,h=15384964;a(-3.059,.953,-4.143,.211,.033,u),a(-3.059,.972,-4.143,.218,.012,h),a(-3.059,.908,-4.143,.211,.015,14327405),n(new Tn(.198,.195,.029,28).translate(-3.059,.946,-4.143),6571314);const d=[8954462,10333792,7508308,10991985],p=St(-3.055,1.012,-4.144);[[-3.409,1.29,-4.093],[-3.223,1.58,-4.193],[-3.38,1.52,-4.4],[-3.294,1.332,-3.876],[-3.09,1.575,-3.946],[-2.862,1.68,-3.986],[-2.724,1.47,-3.693],[-2.686,1.235,-3.785],[-2.848,1.39,-4.439],[-3.07,1.712,-4.218]].forEach((E,y)=>{l(p,St(...E),.075+y%3*.017,.059+.019*(y%3),d[y%4],y%3?o:St(-.4,.7,.8))}),l(p,St(-3.331,1.557,-3.985),.118,.109,d[3],St(-.9,.26,.4)),l(p,St(-3.002,1.464,-3.825),.108,.095,d[1],St(-.54,.35,.8)),l(p,St(-2.746,1.402,-3.783),.102,.077,d[0],St(-.28,.7,.9)),l(St(-3.022,1.128,-4.12),St(-2.693,1.491,-3.721),.087,.062,d[1],St(-.51,.08,.89)),l(St(-3.022,1.128,-4.12),St(-2.723,1.286,-3.756),.068,.048,d[0],St(-.51,.08,.89));function m(E,y,k,M){const b=k.map(([w,S])=>new ge(w,S));n(new jr(b,28).translate(E,0,y),M)}m(-4.372,-4.55,[[.128,.909],[.175,.974],[.189,1.041],[.188,1.088],[.171,1.139],[.121,1.195],[.095,1.207],[.095,1.268],[.065,1.268],[.065,1.206]],12089688),a(-4.372,1.26,-4.55,.099,.012,15779987),a(-4.372,1.135,-4.55,.174,.01,15779987),m(-3.935,-4.662,[[.178,.922],[.235,1.016],[.24,1.121],[.223,1.203],[.211,1.277],[.173,1.328],[.094,1.374],[.082,1.43],[.064,1.43],[.062,1.36]],14199414),a(-3.935,1.235,-4.662,.22,.013,11827025),a(-3.935,1.202,-4.662,.224,.008,16507827),m(-3.504,-4.705,[[.125,.905],[.163,1.006],[.167,1.095],[.154,1.119],[.067,1.178],[.059,1.219],[.058,1.493],[.044,1.493],[.044,1.448]],9019001),a(-3.504,1.488,-4.705,.058,.012,15449206),a(-3.504,1.119,-4.705,.151,.009,15322006);const f=St(-.52,.18,.85).normalize(),R=[[-5.35,2.76,-2.572],[-5.49,2.48,-2.573],[-5.57,2.23,-2.594],[-5.594,2.02,-2.594],[-5.54,1.842,-2.621],[-5.55,1.64,-2.686]].map(E=>St(...E));r(R,.017,22,6,6914121);for(let E=0;E<R.length;E++){const y=R[E];for(const k of[-1,1]){const M=(1.04-.075*E)*(.91+.17*Math.cos(E*1.673+k*.97)),b=y.clone().add(St(k*(.165+.042*Math.sin(E)),k*.041-.196+.047*Math.cos(E*3.9+k),.068+k*.061).multiplyScalar(M));l(y,b,M*.103,.053,d[(E+(k===1?0:1))%4],f)}}c(-5.62,2.217,-2.543,.074,.41),c(-5.56,2.151,-2.524,.051,-.26),c(-5.564,1.805,-2.598,.042,.57),a(-.656,1.036,-3.233,.103,.015,12617568),n(new Tn(.104,.101,.014,24).translate(-.656,1.046,-3.233),9659459);for(const[E,y]of[[-.765,1.36,-3.21],[-.639,1.433,-3.241],[-.528,1.319,-3.18]].entries()){const k=St(...y),M=St(-.659,1.222,-3.22);r([St(-.652,1.015,-3.224),M,k],.008,7,5,7899467),l(M,M.clone().add(St(E===0?-.123:.115,.073,.057*E)),.038,.019,d[E],f),c(...y,.067+.008*E,E*1.1)}const Z=[2.48,2.46,2.482,2.5,2.472,2.467,2.485,2.505,2.527,2.544,2.56,2.575,2.591,2.606,2.621];function x(E,y){const k=E*(Z.length-1),M=Math.min(Z.length-2,Math.floor(k)),b=.319+.01*Math.sin(E*13)+y;return St(-1.365+.559*E,b,.006-nt.lerp(Z[M],Z[M+1],k-M))}const G=(E,y,k)=>r(Array.from({length:26},(M,b)=>x(b/25,E)),y,38,6,k);G(.031,.018,14924678),G(.071,.009,16769709);for(let E=0;E<13;E++){const y=x((E+.5)/13,.028),k=y.clone().add(St(.022*Math.sin(E*1.4),-.117-.024*Math.cos(E*3),-.004));r([y,y.clone().lerp(k,.4).add(St(.004,0,.012)),k],.012,6,5,15060903)}const v=new Ue(Bi(t),new Ye({vertexColors:!0,roughness:.78,side:Ht}));return v.name="Doorstep · maple reveal, glaze, ivy and hem",v.castShadow=v.receiveShadow=!0,i.add(v),v}const Qr=Math.PI*2,hn=(...i)=>new N(...i);function sv(i,e){let t;i.traverse(f=>{f.isMesh&&(t=f)});const n=document.createElement("canvas");n.width=n.height=512;const s=n.getContext("2d");s.drawImage(t.material.map.image,0,0,512,512);const r=s.getImageData(0,0,512,512).data,a=t.geometry,{position:o,uv:A}=a.attributes,l=a.index.array,c=hn(),u=hn(),h=hn(),d=hn(),p=hn(),g=hn(),m=[];for(let f=0;f<l.length;f+=3){const R=l[f],Z=l[f+1],x=l[f+2];if(c.fromBufferAttribute(o,R).multiplyScalar(20),c.y-=2.9,!(c.y<-.55||c.y>.68||Math.hypot(c.x,c.z)>8.15)&&(u.fromBufferAttribute(o,Z).multiplyScalar(20),u.y-=2.9,h.fromBufferAttribute(o,x).multiplyScalar(20),h.y-=2.9,d.crossVectors(p.subVectors(u,c),g.subVectors(h,c)),!(d.y<=0||d.y<d.length()*.62)))for(let G=d.y*84+e();G>1;G--){const v=Math.sqrt(e()),E=e()*v,y=v-E,k=c.x+p.x*y+g.x*E,M=c.y+p.y*y+g.y*E,b=c.z+p.z*y+g.z*E;if(Math.abs(Bn(k,b)-M)>.24)continue;const w=C=>Math.floor(511*((1-v)*C(R)+y*C(Z)+E*C(x))),S=(w(C=>A.getX(C))+w(C=>A.getY(C))*512)*4;r[S+1]>r[S]-7&&r[S+1]>r[S+2]+25&&(An[0].lamps.some(([C,B])=>Math.hypot(k-C,b-B)<.44)||m.push([k,M,b]))}}for(let f=m.length-1;f>0;f--){const R=Math.floor(e()*(f+1));[m[f],m[R]]=[m[R],m[f]]}return m}function iu(i=5){const e=new ct,t=[],n=[],s=[];function r(o,A,l,c=1,u=1,h=1){t.push(o,A,l),n.push(c,u,h)}for(let o=0;o<i;o++){const A=o*Qr/i,l=Math.sin(A),c=Math.cos(A),u=t.length/3;r(0,0,0),r(l*.58+c*.32,.14,c*.58-l*.32),r(l,.27,c),r(l*.58-c*.32,.14,c*.58+l*.32),s.push(u,u+1,u+2,u+2,u+3,u)}const a=t.length/3;r(0,.29,0,1,.54,.03);for(let o=0;o<6;o++)r(.33*Math.sin(Qr*o/6),.09,.33*Math.cos(Qr*o/6),1,.42,.01),s.push(a,a+1+o,a+1+(o+1)%6);return e.setIndex(s),e.setAttribute("position",new Pe(t,3)),e.setAttribute("color",new Pe(n,3)),e.computeVertexNormals(),e}function rv(){const i=new ct,e=[],t=[],n=[];for(let s=0;s<4;s++){const r=2.4*s,a=Math.cos(r),o=Math.sin(r),A=e.length/3,l=(c,u,h,d)=>{e.push(c*a-h*o,u,h*a+c*o),n.push(.85*d,d,.88*d)};l(-.088,-.16,.14,.36),l(.088,-.16,.14,.36),l(-.06,.45,.26,.88),l(.06,.45,.26,.88),l(.03,1-.085*s,.61,1.35),t.push(A,A+2,A+1,A+1,A+2,A+3,A+2,A+4,A+3)}return i.setIndex(t),i.setAttribute("position",new Pe(e,3)),i.setAttribute("color",new Pe(n,3)),i.computeVertexNormals(),i}function av(i,e,t,n){const s=sv(e,n),r=ov(i,e,n),a={value:new ge},o={value:0},A=new Ye({vertexColors:!0,side:Ht,roughness:.92});A.onBeforeCompile=S=>{S.uniforms.wind=o,S.uniforms.player=a,S.vertexShader=`uniform float wind;uniform vec2 player;
`+S.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     vec2 base=instanceMatrix[3].xz;
     vec2 away=base-player;
     float h=max(position.y,0.);
     float gust=.16*sin(wind*1.6+base.y*1.4+base.x*2.4)+.12*sin(wind*2.21+base.x*3.);
     vec2 bend=h*h*(vec2(gust,gust*.42)+away*2.7*(1.-smoothstep(.14,.64,length(away))));
     transformed.xz+=transpose(mat2(instanceMatrix[0].xz,instanceMatrix[2].xz))*bend/max(.01,length(instanceMatrix[0].xz));
     transformed.y-=length(bend)*.37;
   `).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=vec3(0.,1.,0.);`),S.fragmentShader=S.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal *= faceDirection;`)};const l=new Rt,c=new Me;function u(S,C,B){const I=new ni(S,C,B);return I.receiveShadow=!0,i.add(I),I}function h(S,C,B,I,q,P,W,H,Q,te=0,ae=0,Ee=0){l.position.set(B,I,q),l.rotation.set(ae,te,Ee,"YXZ"),l.scale.set(P,W,H),l.updateMatrix(),S.setMatrixAt(C,l.matrix),Q&&S.setColorAt(C,c.set(Q))}const d=Math.min(6300,s.length),p=u(rv(),A,d),g=new Ye({side:Ht,roughness:.86}),m=new Ye({vertexColors:!0,side:Ht,roughness:.84,emissive:3482636,emissiveIntensity:.52}),f=u(iu(),m,680),R=u(new qt(1,5,3),g,1060);let Z=0;for(let S=0;S<d;S++){const[C,B,I]=s[S],q=.042+.073*n();if(h(p,S,C,B,I,q,q*1.06,q,[11517015,9349453,12961893,8823881,12368990][S%5],n()*Qr),!(Z>=678||n()>.14||Math.sin(3*C+I*2)+Math.sin(-C*2+I*4)<.35))for(let P=0;P<2;P++){const W=.022+n()*.029;h(f,Z++,C+P*.05,B+.048+W*.4,I+P*.028,W,W,W,[16774882,16766842,16774611,16771548,16638354][S%5],Qr*n(),-.3+n()*.6,.65-n()*1.3)}}let x=0;for(const[S,C,B]of[[-.55,4.06,.36],[.6,4.36,.34],[-4.81,2.76,.52],[-4.04,3.33,.45],[3.28,1.35,.39],[.62,-2.35,.41],[-2.44,-2.33,.38],[-5.09,.13,.42],[-2.9,5.18,.28],[3.53,-1.03,.46],[1.59,4.29,.47]]){const I=Bn(S,C);for(let q=0;q<83;q++){const P=q/83,W=q*2.4,H=.066+B*.186*n(),Q=Math.sqrt(P)*B,te=I+.63*B*Math.sqrt(1-P),ae=S+Math.sin(W)*Q,Ee=C+Math.cos(W)*Q;h(R,x++,ae,te,Ee,.54*H,.25*H,H,[6718526,8427588,9744212,12961366,7639868][q%5],W,.08+P*.47),q%5===0&&Z<680&&h(f,Z++,ae,te+.059,Ee,.063,.063,.063,16774878,W,.41)}}f.count=Z,R.count=x;const G=iu(6),v=An[0].lamps.map(([S,C],B)=>{const I=u(G,m,39),q=u(new qt(1,6,3),g,44);t.add(q);const P=[];for(let H=0;H<39;H++){const Q=Qr*n(),te=.46+.19*n(),ae=S+te*Math.cos(Q),Ee=C+te*Math.sin(Q);P.push([ae,Bn(ae,Ee)+.047,Ee,.034+n()*.055,Q])}for(let H=0;H<44;H++){const Q=H/43,te=.96+1.34*Q;h(q,H,(B?-1:1)*(.96-.75*Q**3+.062*Math.sin(12*Q)),te-.27*Q**4,.252+.009*Math.cos(H),.047,.093,.023,7775553,0,.42,H%2?1.04:-.74)}let W=0;return(H,Q)=>{const te=Q?.replies?1:Q?.visits?.24:0;W=H?nt.damp(W,te,1.6,H):te,q.count=Math.round(W*44),I.visible=W>.008,I.visible&&(P.forEach(([ae,Ee,ke,F,z],X)=>{const oe=F*W;h(I,X,ae,Ee+oe*.6,ke,oe,oe,oe,X%3?16765553:16773064,z,.19,.54*Math.sin(z))}),I.instanceMatrix.needsUpdate=!0)}}),E=new ct,y=new Float32Array(96);E.setAttribute("position",new Yt(y,3));const k=new rr(E,new sr({color:new Me(3.2,1.8,.36),size:.035,depthWrite:!1,transparent:!0}));k.frustumCulled=!1,i.add(k);const M=Bi([new qt(1,7,4).scale(.047,.006,.032).translate(.042,0,.023),new qt(1,7,4).scale(.03,.004,.022).translate(.026,0,-.024)]),b=u(M,g,10);b.frustumCulled=!1;let w=0;return(S,C,B,I)=>{w+=S,r(w,I),o.value=w,a.value.set(C.x,C.z),p.count=Math.floor(d*(I==="high"?1:I==="medium"?.64:.31));for(let P=0;P<2;P++)v[P](S,B[P]);const q=B.reduce((P,W)=>P+(W.replies?13:W.visits?3:0),0);E.setDrawRange(0,q);for(let P=0;P<q;P++)y[P*3]=1.64+1.71*Math.sin(P*2.43+w*.26),y[P*3+1]=.37+.24*Math.sin(P*21+w*1.24),y[P*3+2]=1.21+1.35*Math.cos(P*1.65+w*.73);E.attributes.position.needsUpdate=!0;for(let P=0;P<5;P++){const W=w*.57+3.7*P,H=-1.1+3.07*Math.cos(W),Q=1.55+1.84*Math.sin(W*1.64+P);for(let te=0;te<2;te++)h(b,P*2+te,H,.59+.24*Math.sin(w*1.51+P),Q,1,1,1,[16761930,16773549,16772569][P%3],W+Math.PI*te,.07,(te?-1:1)*.05+.79*Math.sin(20*w+P))}b.instanceMatrix.needsUpdate=!0}}function ov(i,e,t){const n=[],s=[],r=[],a=[],o=(Z,x,G,v)=>{const E=new Uu(Z,x,G),y=new ai(E,6,v,6),k=y.attributes.position,M=hn();for(let b=0;b<7;b++){const w=E.getPointAt(b/6);for(let S=0;S<=6;S++){const C=b*7+S;M.fromBufferAttribute(k,C).lerp(w,.64*b/6),k.setXYZ(C,M.x,M.y,M.z)}}n.push(y)},A=(Z,x,G,v)=>{const E=hn(Z,x-.12,G),y=hn(Z+.13*v,x+v*.97,G);o(E,hn(Z-.13,x+.58*v,G-.14),y,.108*v);for(let k=0;k<7;k++){const M=2.4*k,b=k===6?1.64:1.07+t()*.42,w=k===6?.01:(.29+t()*.2)*v,S=hn(Z+w*Math.sin(M),x+b*v,G+w*Math.cos(M)),C=E.clone().lerp(y,.58+.06*k);o(C,hn(S.x,S.y-.45*v,S.z),S,.065*v),a.push(new Aa(v*.249,1).translate(S.x,S.y,S.z));for(let B=0;B<64;B++){const I=2.4*B,q=(B+1)/64,P=.275*v*Math.sqrt(1-(q*2-1)**2),W=hn(S.x+Math.sin(I)*P,S.y+v*(q-.5)*.55,S.z+Math.cos(I)*P);s.push([W,.085*v,I,.95-q*.65]),B%18===0&&r.push(W.clone().add(hn(0,.092*v,0)))}}};A(-.24,.09,-4.56,1.29),A(-6.57,-.11,3.48,.91);const l=new Ue(Bi(a),new Ye({color:7244357,roughness:.89}));l.receiveShadow=!0,l.castShadow=!0,i.add(l);const c=new Ue(Bi(n),new Ye({color:9462604,roughness:.92}));c.castShadow=!0,c.receiveShadow=!0,i.add(c),e.traverse(Z=>{if(!Z.isMesh)return;const{normal:x,position:G}=Z.geometry.attributes;for(let v=0;v<G.count;v++){const E=20*G.getX(v),y=20*G.getY(v)-2.9,k=20*G.getZ(v);if(y<1.65||E<1.18||k>1.54||x.getY(v)<-.36||t()>.205)continue;const M=Math.atan2(x.getX(v),x.getZ(v)),b=hn(E,y,k).addScaledVector(hn().fromBufferAttribute(x,v),.015);s.push([b,.081+t()*.053,M,.21+t()*.55]),t()<.019&&r.push(b.clone().add(hn(0,.113,0)))}});const u=new ct;u.setAttribute("position",new Pe([0,0,-.42,-.54,.09,.18,-.47,.06,.87,0,0,1.29,.47,.06,.87,.54,.09,.18,0,.27,.46],3)),u.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),u.computeVertexNormals();const h=new Ye({side:Ht,roughness:.86}),d={value:0};h.onBeforeCompile=Z=>{Z.uniforms.breeze=d,Z.vertexShader=`uniform float breeze;
`+Z.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec3 branchPos=instanceMatrix[3].xyz;
    transformed.y+=max(0.,position.z)*.11*sin(breeze*2.+branchPos.x*3.+branchPos.z*2.7);
   `)};const p=new ni(u,h,s.length),g=new Rt,m=new Me;p.receiveShadow=!0,s.forEach(([Z,x,G,v],E)=>{g.position.copy(Z),g.scale.setScalar(x),g.rotation.set(v,G,.41*(t()-.5),"YXZ"),g.updateMatrix(),p.setMatrixAt(E,g.matrix),p.setColorAt(E,m.set([8888391,10202453,10004041,11516515,9675332][E%5]))}),i.add(p);const f=new ni(iu(),new Ye({vertexColors:!0,side:Ht,color:16769471}),r.length);r.forEach((Z,x)=>{g.position.copy(Z),g.rotation.set(.3+t(),x*2.4,0),g.scale.setScalar(.073),g.updateMatrix(),f.setMatrixAt(x,g.matrix)}),i.add(f);const R=new ni(u,new Ye({color:15384945,side:Ht}),12);return i.add(R),R.frustumCulled=!1,(Z,x)=>{d.value=Z,p.count=x==="low"?Math.min(980,s.length):s.length;for(let G=0;G<12;G++){const v=(G*.618+Z*.09)%1;g.position.set(3.84-3.6*v+.51*Math.sin(G+Z*1.3),2.65-2.91*v,-2.31+Math.cos(4.4*G)*1.83+.77*v),g.scale.setScalar(.04*Math.sin(Math.PI*v)),g.rotation.set(G+3*Z,Z*2,.7*Math.cos(G+Z*2)),g.updateMatrix(),R.setMatrixAt(G,g.matrix)}R.instanceMatrix.needsUpdate=!0}}function Av(i,e){const t=e("forest_floor_diff",!0),n=e("forest_floor_nor_gl");i.traverse(s=>{s.isMesh&&(s.material.roughness=.92,s.material.onBeforeCompile=r=>{r.uniforms.loam={value:t},r.uniforms.fiber={value:n},r.vertexShader=`varying vec3 gardenP;
`+r.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 gardenP=(modelMatrix*vec4(transformed,1.)).xyz;`),r.fragmentShader=`varying vec3 gardenP;uniform sampler2D loam,fiber;
`+r.fragmentShader.replace("#include <map_fragment>",`
     #include <map_fragment>
     vec3 pigment=diffuseColor.rgb;
     float potLeaf=(1.-smoothstep(.31,.50,distance(gardenP.xz,vec2(-3.054,-4.144))))
       *smoothstep(.025,.12,gardenP.y)*(1.-smoothstep(.60,.74,gardenP.y));
     diffuseColor.rgb=mix(pigment,pigment.g*vec3(.58,.85,.27),potLeaf);
     float leaf=smoothstep(.015,.10,pigment.g-pigment.b)*(1.-smoothstep(.01,.12,pigment.r-pigment.g));
     float lawn=leaf*(1.-smoothstep(.55,1.2,abs(gardenP.y+.91)));
     vec2 earthUV=gardenP.xz*.62+gardenP.y*.17;
     vec3 earth=texture2D(loam,earthUV).rgb;
     diffuseColor.rgb*=mix(vec3(1.),vec3(.76,.99,1.075),leaf);
     diffuseColor.rgb*=1.+clamp((earth.g-.104)*1.47,-.11,.17)*lawn;
     float dapple=sin(gardenP.x*3.+gardenP.z*4.)*.04+sin(gardenP.x*7.-gardenP.z*2.)*.031;
     diffuseColor.rgb*=1.+dapple*lawn;
     `).replace("#include <normal_fragment_maps>",`
     #include <normal_fragment_maps>
     vec3 tuft=texture2D(fiber,earthUV*1.22).rgb*2.-1.;
     normal=normalize(normal+mat3(viewMatrix)*vec3(tuft.x,0.,tuft.y)*.28*lawn);
     `)})})}function lv(i,e,t,n){const s=new Lu,r=(x,G=!1)=>{const v=s.load("./craft/"+x+"_1k.jpg");return G&&(v.colorSpace=en),v.wrapS=v.wrapT=as,v.anisotropy=4,v};Av(e,r);const a=new at;a.name="Doorstep • Living garden",i.add(a),iv(a,e);const o=t.clone(!0);o.position.set(-3.91,1.46,-3.75),o.scale.setScalar(1.38),a.add(o);const A=new Bs(16756047,3.85,4.7);A.position.set(-3.8,1.18,-3.18),a.add(A);const l=r("mossy_rock_arm"),c=new Ye({map:r("mossy_rock_diff",!0),normalMap:r("mossy_rock_nor_gl"),aoMap:l,roughnessMap:l}),u=new Aa(1,1),h=new ni(u,c,92);a.add(h),h.receiveShadow=!0;let d=82;const p=()=>(d=Math.imul(1664525,d)+1013904223>>>0)/4294967296,g=new Rt;for(let x=0;x<92;x++){const[G,v]=[[-3.6,3.7],[-5.82,1.85],[.28,4.25],[4,1.2],[3.6,-2],[-1.13,-2.67],[-.33,-3],[-4.49,5.21]][x%8],E=G+(p()-.5)*1.28,y=v+p()-.5,k=.032+.103*p();g.position.set(E,Bn(E,y)-.021,y),g.rotation.set(.1,p()*6.28,.15),g.scale.set(k,.57*k,.84*k),g.updateMatrix(),h.setMatrixAt(x,g.matrix)}const m=cv(a),f=av(a,e,n,p),R=new Ue(new Tn(.014,.014,.98,8),new Ye({color:12615740,metalness:.38,roughness:.54}));R.position.copy(o.position),R.position.y+=1.15,a.add(R);let Z=0;return{update(x,G,v=[],E,y){if(a.visible=!y&&Math.abs(G.z)<18,!a.visible)return;f(x,G,v,E),Z+=x;const k=v.filter(M=>M.replies).length;m(x,k),A.intensity=nt.damp(A.intensity,3.85+k*1.12+.1*Math.sin(Z*2),2,x)}}}function cv(i){const e=new at,t=new Ye({color:12154183,roughness:.39,metalness:.41}),n=new Ye({color:16437913,emissive:16750881,emissiveIntensity:.13,roughness:.22}),s=new Ue(new UA(.278,32),n);e.add(s);for(let r=0;r<2;r++){const a=new Ue(new Wn(.274+r*.044,r?.016:.029,6,32),t);a.position.z=.021-r*.02,e.add(a);const o=new Ue(new Tn(.011,.013,.552,6),t);o.rotation.z=Math.PI*.5*r,o.position.z=.021,e.add(o)}return e.position.set(-6.604,1.64,-3.245),e.rotation.set(-.12,-.35,0),i.add(e),(r,a)=>{const o=.18+1.58*a;n.emissiveIntensity=r?nt.damp(n.emissiveIntensity,o,1.74,r):o}}class uv extends Cg{constructor(e){super(e),this.type=cn}parse(e){const a=function(y,k){switch(y){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(k||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(k||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(k||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(k||""))}},u=function(y,k,M){k=k||1024;let w=y.pos,S=-1,C=0,B="",I=String.fromCharCode.apply(null,new Uint16Array(y.subarray(w,w+128)));for(;0>(S=I.indexOf(`
`))&&C<k&&w<y.byteLength;)B+=I,C+=I.length,w+=128,I+=String.fromCharCode.apply(null,new Uint16Array(y.subarray(w,w+128)));return-1<S?(y.pos+=C+S+1,B+I.slice(0,S)):!1},h=function(y){const k=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,b=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,w=/^\s*FORMAT=(\S+)\s*$/,S=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,C={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let B,I;for((y.pos>=y.byteLength||!(B=u(y)))&&a(1,"no header found"),(I=B.match(k))||a(3,"bad initial token"),C.valid|=1,C.programtype=I[1],C.string+=B+`
`;B=u(y),B!==!1;){if(C.string+=B+`
`,B.charAt(0)==="#"){C.comments+=B+`
`;continue}if((I=B.match(M))&&(C.gamma=parseFloat(I[1])),(I=B.match(b))&&(C.exposure=parseFloat(I[1])),(I=B.match(w))&&(C.valid|=2,C.format=I[1]),(I=B.match(S))&&(C.valid|=4,C.height=parseInt(I[1],10),C.width=parseInt(I[2],10)),C.valid&2&&C.valid&4)break}return C.valid&2||a(3,"missing format specifier"),C.valid&4||a(3,"missing image size specifier"),C},d=function(y,k,M){const b=k;if(b<8||b>32767||y[0]!==2||y[1]!==2||y[2]&128)return new Uint8Array(y);b!==(y[2]<<8|y[3])&&a(3,"wrong scanline width");const w=new Uint8Array(4*k*M);w.length||a(4,"unable to allocate buffer space");let S=0,C=0;const B=4*b,I=new Uint8Array(4),q=new Uint8Array(B);let P=M;for(;P>0&&C<y.byteLength;){C+4>y.byteLength&&a(1),I[0]=y[C++],I[1]=y[C++],I[2]=y[C++],I[3]=y[C++],(I[0]!=2||I[1]!=2||(I[2]<<8|I[3])!=b)&&a(3,"bad rgbe scanline format");let W=0,H;for(;W<B&&C<y.byteLength;){H=y[C++];const te=H>128;if(te&&(H-=128),(H===0||W+H>B)&&a(3,"bad scanline data"),te){const ae=y[C++];for(let Ee=0;Ee<H;Ee++)q[W++]=ae}else q.set(y.subarray(C,C+H),W),W+=H,C+=H}const Q=b;for(let te=0;te<Q;te++){let ae=0;w[S]=q[te+ae],ae+=b,w[S+1]=q[te+ae],ae+=b,w[S+2]=q[te+ae],ae+=b,w[S+3]=q[te+ae],S+=4}P--}return w},p=function(y,k,M,b){const w=y[k+3],S=Math.pow(2,w-128)/255;M[b+0]=y[k+0]*S,M[b+1]=y[k+1]*S,M[b+2]=y[k+2]*S,M[b+3]=1},g=function(y,k,M,b){const w=y[k+3],S=Math.pow(2,w-128)/255;M[b+0]=No.toHalfFloat(Math.min(y[k+0]*S,65504)),M[b+1]=No.toHalfFloat(Math.min(y[k+1]*S,65504)),M[b+2]=No.toHalfFloat(Math.min(y[k+2]*S,65504)),M[b+3]=No.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const f=h(m),R=f.width,Z=f.height,x=d(m.subarray(m.pos),R,Z);let G,v,E;switch(this.type){case bn:E=x.length/4;const y=new Float32Array(E*4);for(let M=0;M<E;M++)p(x,M*4,y,M*4);G=y,v=bn;break;case cn:E=x.length/4;const k=new Uint16Array(E*4);for(let M=0;M<E;M++)g(x,M*4,k,M*4);G=k,v=cn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:R,height:Z,data:G,header:f.string,gamma:f.gamma,exposure:f.exposure,type:v}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(a,o){switch(a.type){case bn:case cn:a.colorSpace=vn,a.minFilter=Vt,a.magFilter=Vt,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,r,n,s)}}function hv(){let i=null;function e(){if(!i)return;const t=i;i=null,t.crossed||t.cross(),t.done()}return{start({through:t=!1,reduced:n=!1,cross:s,done:r}){if(i)return!1;const a=t&&!n;return i={arch:a,reduced:n,cross:s,done:r,crossed:!1,elapsed:0,before:n?.13:a?1.42:.32,after:n?.18:a?1.14:.45},!0},get active(){return!!i},skip:e,tick(t){const n=i;if(!n)return null;n.elapsed+=t,!n.crossed&&n.elapsed>=n.before-1e-6&&(n.crossed=!0,n.elapsed=n.before,n.cross());const s=n.elapsed-n.before;if(s>=n.after-1e-6)return e(),null;const r=n.crossed?s/n.after:n.elapsed/n.before,a=n.arch?.42:0,o=n.crossed?1-r:Math.max(0,(r-a)/(1-a)),A=n.reduced?nt.smoothstep(o,0,1):o*o*(1.5-.5*o);return{elapsed:n.elapsed,cover:A,reduced:n.reduced,opening:n.crossed,approach:n.arch&&!n.crossed?r:0,arrival:n.arch&&n.crossed?r:1}}}}function dv(i){const e={cover:{value:0},clock:{value:0},aspect:{value:1},opening:{value:0},still:{value:0}},t=new Ue(new Hn(2,2),new Dt({uniforms:e,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:`varying vec2 vUv;
      void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
      uniform float clock,cover,aspect,opening,still;
      varying vec2 vUv;
      float hash(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                   mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
      }
      void main(){
        vec2 p=vUv-vec2(.5,.53);
        float r=length(p*vec2(1.24,.88));
        vec2 q=p*vec2(aspect,1.)*4.-vec2(0.,clock*.42);
        float fog=noise(q)*.57+noise(q*2.2)*.3+noise(q*4.7)*.13;
        float edge=mix(r,.77-r,opening)+.16*(fog-.5);
        float a=smoothstep(-.26,.25,1.50*cover-.35-edge);
        a=mix(a,cover,still);
        float wisp=smoothstep(.24,.75,fog-.22*p.y);
        vec3 peach=mix(vec3(.48,.29,.36),vec3(.90,.45,.25),wisp);
        float light=1.-smoothstep(.02,.72,r+.22*(fog-.5));
        vec3 tint=mix(peach,vec3(1.52,.96,.55),light);
        tint+=vec3(.34,.16,.06)*4.*a*(1.-a);
        // Fine pinpoints of gold drift through the fog on the way to the terrace.
        vec2 grid=p*vec2(aspect,1.)*8.;
        grid.y-=clock*1.6;
        vec2 cell=floor(grid);
        float seed=hash(cell);
        vec2 d=fract(grid)-.15-.7*vec2(seed,hash(cell+10.));
        float sparkle=pow(max(0.,sin(seed*32.+clock*3.8)),3.);
        float star=exp(-dot(d,d)*560.)+.12*exp(-dot(d,d)*40.);
        tint+=vec3(2.8,1.4,.32)*star*sparkle*(1.-still);
        gl_FragColor=vec4(tint,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return t.frustumCulled=!1,t.visible=!1,t.renderOrder=1e4,i.add(t),(n,s)=>{t.visible=!!n&&n.cover>0,t.visible&&(e.aspect.value=s,e.cover.value=n.cover,e.clock.value=n.reduced?0:n.elapsed,e.opening.value=Number(n.opening),e.still.value=Number(n.reduced))}}const fv="d/93/3f/d/93/3f/d/93/3f/d/93/3f/d/93/3f/d/93/3f/d/93/3f/d/93/3f/d/93/3f/d1qIdwdmd5SIdwGHmHcHZXZ3AXZnd454iJh3AXiIh3cFdmZndwF2V2Znd4t4mYiIh3iIh3cFdmZndwFmZnZXZmd3iIiYmJiIh3iIdwdmZ3cBZmZmZnZWZneGiYmJmIiYdwGHmHcHZXZ3AXZmZmZmZmVmZ3eDiYmZiYmImHcBeIiHdwV2Zmd3AXZXZmZmZlZmVWd3gYmJmYmYmYiIh3iIh3cFdmZndwFmZnZXZlZmZWVlZnd/iYmZiZmJmJiIh3cBmHcHZXcCZmZmZnZWZWZlVlZWd32JiZmJmYmZiYiYdwF4iXcHVmd3AXZXZmZmZmVmVlZVZVZ3e3mZmYmZiZmYmYiJdwKJh3cFdlZ3AnVmdldmZlZmVWVWVlZWZ3d5iqmZmYmZmJmYl4mHdwF5iHcFZld3AmVndWZ2VmZlZVZWVlVlVXd5m6qpiZmYmZiYmHmIdwF4l3cFdWd3AXZldwFlZ3VmZWZWVWVlZVZVVmd3d7q7qZmYmZiYmJiIl3cBiIh3BWZmdwJWdmV3AWVnVmZVZVZlVlVVZWVnd3V4u7q6mZmYmJiYmYiIdwGIiHcFZmZ3AXZmZ1Z2ZXZWdWVVZlZVVWVlVWVnd3R6u6u6qpiYmJiZmImIdwF4l4d3A3Z1Z3cBdmZmZmdWZldlZWVWZVZVVlVlVWVnd3OLq7urupiYmJmYmYiXh3iIdwVmZ3cBZ1Z2ZmZmZWZlZWVmZUZWVWVVZVVlZ3dym6u7q7qpmJmYmZiYiHcBiIh3BWZmdwF2ZmdWdmVmZlVlZWdUZWVlVWVVZVVlZ3dxqru6u6u5qZiZmYmJiHcBiIh3BWZmdwF2ZmZmZ1ZmVmVVZXZUZmVWVVVlVWVVZWd3cKu7q7q6urmpmYmZiYh3AXiXh3cDdnVndwF2ZmZmZmZlZlVlVmZFZ1ZVVlVVZVVlVWVnd255q6u6u6qruqqZmYmYl4d4iHcFZmd3AWdWdmZmZmVlZVZWVkV2VlZVVlVVZVVlVVV3boqqururuqq7q5qJmYmIdwGIiHcFZmZ3AXZmZ1Z2ZWZWVlVlZFZmVlZWVVZVVWVVVVVWd22bq6qrq6urq7q5qYmZiHcBiIh3BWZmdwF2ZmZmZ1ZmVlVlVWVWZVZWVlZVVlVVZVRVVlZ3bLq7qqq6qruru6upmZiYdwF4l4d3A3Z1Z3cBdmZmZmZmZWVWVlVVZWZVVlZWVlVWVVVUVlVWVndqeLu6uqq6qqu6u7q6mZmIh3iIdwVmZ3cBZ1Z2ZmZmVlZWVVVlVmVWVVZWVlZVVVVVVVZVVVd3aXq7q7q5qqq7q7q7uqqYmHcBiIh3BWZmdwF2ZmdWdmVmVWVVZVZWVlVWVVZWVlZVRVVWVVVVRXdYiHcBZncOi6u7q7qpqrq7q7urupmYdwGIiHcFZmZ3AXZmZmZnVmVlZVVWVWVlZVVWVVZWVlRVZVVWVUVEV3dViIeYdwFlVncNm6u7q7uqqbq6u6u7q6mYh3iXh3cDdnVndwF2ZmZmZmZWVlVVZWVlZVVlVVZVVlZUZVVlVVRUVEV3VImYeIiGZlZWZ3cLqru6u6u6q6qrq7uru6qoh3iIdwVmZ3cBZ1Z2ZmZlZlVVZWVlVlVlVWVVVlVWRWVlVVVURUVEV3dReImJiIiIhmZVZWVndwqru6u6ururqrurq7uruqp3AYiIdwVmZncBdmZnVnZlZWVVVlZWVWVVZVVlVVZVRWVlZVRFRFRERndQeJiYmYiIiHcBZWVlVVV3CXi6u7q7qqu7q6u6u6u7q7mXiIh3BWZmdwF2ZmZmZ1ZlVVZWVlVlVWVVZVVlVVRVZWVlRURURTQ1d094mJmYmJiHmHcBZVZVVVRXdwh6q7q7q7qqu6u7q7q7ururmHiXh3cDdnVndwF2ZmZmZmZVVlZVZWVWVVVlVWVVVVVVVWVlRFRFRDNDd054mJmYmYmYeIiGZlVlVFRFdwiKururq6urq7urururu6u7qIiIdwVmZ3cBZ1Z2ZmZlVlVlZWVWVVZVVWVVZUVVVWVVZFRFRENDM2d3TZmZmJmYmYiIiIZlZVVFRURXdweburq6uqq7q7uru6u6u7q7uZiIdwVmZncBdmZnVnZWVWVlVlZVVlVWVVVlVUVWVVVlVEVEU0M0M0d3TImZmZmYmZiYh5h3AWVVVURUVEV3B7q7q7q6qqu6u7q7uru6u7q6qYh3BWZmdwF2ZmZmZmVlVlZWVVZVVlVWVVVVVVVWVVVFRFRDNDM0NndLeZmZqZiZmYmYeIl3AVZVRFRFRUVWdwV4u7q7q6qqu6u6u7q7uru6u7q5l4d3A3Z1Z3cBdmZmZmZWVlZWVVZVVlVWVVZUVVVWVVVFRURTQzQzNDV3S5qZmamZmYmZiXcBiXcBVlRURURUVVVXdwR6u6u6u6qqururu6u7q7uru6u6mHcFZmd3AWdWdmV2VlZVZVZVZVVWVVZVVFVVVUVUVEVEU0M0MzQ1d0p5qpqZmZmZmYmJh3mGVlRFRFRUVVVFdwSLq7uruqqrq6u7q7uru6u7q7urqXcFZmZ3AXZmZ1Z1ZWVlVlVlVWVVVlVVVFVUQ0RUVEVEVEM0MzQ2d0qaqampmZqZiYmJiHiGVkVEVEVVVUREZ3cDmru6u7qqq7q6u6u7q7uru6u7q7mXdwRmZncBdmZmZmZlZVZVZVVlVWVVVVVFRENDNEVEVEVEU0M0M0d3SXmqmpqpmZmpiYmJl4iGVURURUVVVFNDV3cDi6u7q7qqu6u6u7q7uru6u7q7uruYh3cCdnVndwF2ZmZmZlZWVWVVZVVlVVZURUNDQzNDREVEVEVEQ0MzZ3dJmqmpqpqpmKmJiZmIiHZUVEVEVVVUQzQ3dwN7uru6urq6u7q7uru6u7q7uru6u6qHdwNmZ3cBZ1Z2ZXZWVWVVZVVlVWVUU0NDNDM0M0NURURURUQzQ3dJeaqamqmqmpiaiZmJmHiFVEVEVGVURDQzNncDi6u7q7qqu7q7uru6u7q7uru6u7q6qHcDZmZ3AXZmZ1Z1ZWVWVVVlVWRVRDQzNDM0MzQzRFRFRFRFNDV3SZqpqaqaqaqYmpmJmYiIdUVEVEVlRTQzQzR3A5uru6u7qqu6u7q7uru6u7q7uru6u6mHdwJmZncBdmZmZmZlVlVVZVVVVERDNDM0MzQzNDNDVEVERFRERndIeaqamqmqmqmomamZmJiHdURURUVlRDNDM0NndwKbu6u7q7q6u6u7q7uru6u7q7uru6u6iHcBdnVndwF2ZmZmZWVWVVVFRVRURENDQzQzNDM0M0NURENERURXd0iaqamqmqmqmqmZmZmZmHhkVEVEVVVDM0MzQ1d3Apu7q7uru6u6u7q7uru6u7q7uru6u7qodwJmZ3cBZ1Z2VWVVZVRFRFRFRUREREQ0MzQzNDNEVEM0NDREd0h5qpqaqaqaqaqamZmamJiHVUVEVUVEM0MzQzNXdwKbu6u7q7uru6u7q7uru6u7q7uru6u7qod3AWZmdwFmZmZURUVWVERURURURURURUQzQzQzQ0VEMzQzQzV3SJqpqaqaqaqaqaqZmZqZmHcBVFRUVERDM0MzQzNXdwKbu6u7q7uru6u7q7uru6u7q7uru6u7q5l2ZmZmVlZWVERFVVZERFRFRFRFRFVFQ0Q0M0RENDQzNDM1d0d5qpqaqaqaqaqaqampmZmZdlRFRFQzQzNDNDM0R3cCqru6u6u7q7uru6u7q7uru6u7q7uru6u5dmVlVVVWVlVERFVVVUREVEVEVEVFRVRDRENDREQzNDM0NXdHmqmpqpqpqpqpqpqpqZmZqHZFRERDM0M0NDNDM0d3Aqu7q7q6u6u7q7uru6u7q7uru6u7q7uruWZVVlVFVVZWVEREVWVERURURURURUVVRDRENDREQzQzNDZ3RnmqmpqpqpqpqpqpqpqamZmodkRENDNDM0RDNDM0NncBeLq7uruqq7uru6u7q7uru6u7q7uru6u6qGVFZVZFVGVlVVNFRVZUREVEVEVEVEVVREREQ0REM0M0M0d3RoqqqaqaqaqaqaqaqamqmpiodVNDQzNDNEQzNDM0NXcBebq7uru6qruru6u7q7uru6u7q7uru6u6hmVFVWVVVFVlZVRERVVVVERFRFRFRFRVRUREQ0RENDNDM2d3RqqrmqmqmqmqmqmqmpqpqpmYdUM0MzQzQ0M0MzQzNXcBebu6u7q7q6u6u7q7uru6u7q7uru6u7q5dUVVVVVlVFVWVWVEREVlVUNURURURURUVVRDVERDQzQzQ3dGeaqrqpqpqpqpqpqpqaqaqamYZEMzQzNDNDM0MzQzNXcBebu6u7q7ururu6u7q7uru6u7q7uru6upVEVVVUZVZFVVVlVVQ1RVZUREVEVEVEVFRVVDRFRDQ0NDNXdGiqqrqqqaqaqaqaqamqmqmqmXVDM0MzQzNDM0MzQzNXcBebu6u7q7uru6u7q7uru6u7q7uru6u7qnVERVVUVWVVVFVlZVRERVVVVERFRFRFRURVVERERTQ0NDRndGqquqqrmqmqmqmqmpqpqpqpqGRDM0MzQzNDM0MzQzNXcBebu6u7q7uru6u7q7uru6u7q7uru6u7qGVUREVkVVZVVFVWVlVEREVlVURERURUVEVEVVVENERDQ0R3dFeaqrqqq6qaqaqaqamqmqmqmphTQzNDM0MzQzNDM0MzV3AXqru6u6u7q7uru6u7q7uru6u7q7uru5dVVUNFVVVVVlVFVVZWRUNUVWVERFRFRURURUVlRDREQ0NGd3RYqqq6qquqqpqpqpqaqaqaqaqHQ0MzQzNDM0MzQzNDM1dwF6u7q7q6u6u7q7uru6u7q7uru6u7q7qWRVVERFVVRVZVVUVlVlVERFVVZEREVFRFRFRFZUU0RENER3Rqqrqqq5qqq6qaqamqmqmqmqmGM0MzQzNDM0MzQzNDM1dwGLq7uruqq7uru6u7q7uru6u7q7uru6p1VFRVRERlRVVlVVRVZWVUREVGVVRERURURURUZVREQ0REZ3RXirq6qquqmquqqpqaqaqaqaqZdTNDM0MzQzNDM0MzQzNXcBm6u7q7uqq7q7uru6u7q7uru6u7q7upZERUVVQ1RVVVVWVUVVVlZURERVZURFRFRFRFRFVVVENERXd0V6q6uqqrqqqbqqqpqpqpqpqpqGQzQzNDM0MzQzNDM0MzV3AZu7q7uruqu7q7uru6u7q7uru6u7q7qERERFVUREVVVFZVVVRWVlVVNEVVZUREVEVEVEVFVVRTREd0aKurq6uaqquqqrqaqaqaqaqamEQzQzNDM0MzQzNDM0MzV3AZu7q7uruqu7q7uru6u7q7uru6u7q7l1M0RUVFVERVVFVWVVVFVlZVRERVVVVERFRFRFRFVVVERGd0aburq6uqmquqqrqqmqmqmqmqhkQzNDM0MzQzQzNDM0MzV3AZuru6u7qqu6u7q7uru6u7q7uru6u7l0NDREVFVUREVVVVVlVFVVZWVEREVlVUNURURURUVFVVRXd0a6u6u6uqqpuqqrqqqpqpqpqpdUMzQzNDM0M0NDNDM0MzV3AYuru6u6qru6u7q7uru6u7q7uru6u6p0MzRERUVUU0VVVFZVZFVGVlVVQ1RVZUREVEVEVEVFVVV3Rni7ururqqq6qquqqrqaqaqaqYZDQzNDM0MzQzREMzQzNDV3AXq7ururq7q7uru6u7q7uru6u7q7urlkNDNDVEVVRERVVUVWVVVFVlZVRERVVWRERFRFRFRUVWd3Rnq7q7q7qqq6qquqqrqqmqmqmXUzQzNDM0MzQzNEQzQzNDZ3AXqru6u6u7q7uru6u7q7uru6u7q7urlUMzQzRFRFVUREVVVVVlVFVWVWVEREVmVUQ0RURUVEV3dHi6u7q7qqq6uqq6qqq6qqmqmoY0MzQzNDM0MzQzQ0M0MzR3cBebu6u7q7uru6u7q7uru6u7q7uru6uFMzQzNERFRVVDRVVVRlZUVVVWVlRDVFdlRDRERUVEV3SJu7q7q7qqurq6qquqqquaqal1NDM0MzQzNDM0MzQzQzNEd3AXm7uru6u7q7uru6u7q7uru6u7q7uqhDQzNDNDVEVVRERVVUVWVVVFZVZlQ0RWdUU0RERURXd0i6u7q6urq6uruqqrqqqrqpqZZDQzNDM0MzQzNDM0MzQzNXdwF5u7q7uru6u7q7uru6u7q7uru6u7qnQzNDM0M0RURVVERGVFVWVVRVVmZVNEVWZURENFRFd0h4u7q7q6qrururuqqrqqq6qqmFM0MzQzNDM0MzQzNDM0MzV3cBebu6u7q7ururu6u7q7uru6u7q7urlkNDM0MzQ0RFRVVDRVVVVVZVRVVmdURERlVVRDREV3dIerururuqqruru6urqqq5uqqpdDNDM0MzQzNDM0MzQzNDM1d3AXm7uru6u6ururu6u7q7uru6u7q7upZDM0MzQzNDVEVVRERVVUVlVVVFZ2ZURERWVUU0RHdJi6u7q7qqq7q7q7urqqq6qquoVDNDM0MzQzNDM0MzQzNDM1d3AXm6u7q7uqq7q7uru6u7q7uru6u7q5VDNDM0MzQzRFRUVURFVUVVZWRUV3cBVUNDVVZUREZ3SZu6u7q7qqururu6u6qquqqrmEQzQzNDM0MzQzNDM0MzQzNXdwF4uru6u6qru6u7q7uru6u7q7uru6uVNDM0MzQzNDREVFVUREVVVVZWRFZ3AWZDQ0VVVVRXd0mruru6urq6uru6u7q6ubqqqqZTM0MzQzNDM0MzQzNDM0MzV3cCq7ururq7q7uru6u7q7uru6u7q7qUQzQzNDM0MzRERFVUREVVVFZmRUZndkRDREVlVXdJeLq7uruqq7q7q7uru6u6qquqhkMzQzNDM0MzQzNDM0MzQzNXdwKqu7q7q7uru6u7q7uru6u7q7urunU0MzQzNDM0MzRFRVRURFVVRXZURmdmVUQ0RFZnd0l5u6u7q7qqu6u7q7uru6uqq6p1QzNDM0MzQzNDM0MzQzNDM1d3Apu7q7uru6u6u7q7uru6u7q7uru5dEMzQzNDM0MzQ0RFRVVERFZFZ1RUZ2ZlVDQ0Z3dKeruru6urq6u7q7uru6u6uqupdEMzQzNDM0MzQzNDM0MzQzNXdwKbu6u7q7q6u6u7q7uru6u7q7uruXQzQzNDM0MzQzNERFRVVDRWVGZlRVZ2VWRERHdLi6u7q7qqu6u7q7uru6u7q6q5Y0MzQzNDM0MzQzNDM0MzQzNXdwKbq7uru6qruru6u7q7uru6u7q7qXRDM0MzQzNDM0M0NURVVERVVGVlVVZmVlVURndLm7q7uruqq7q7uru6u7q7urqpU0MzQzNDM0MzQzNDM0MzQzNXdwKLq7uruqq7uru6u7q7ururururqXUzQzNDM0MzQzNDNEVEVVVEVUZWVVVmZVZVV3dLq7q7urq6uru6u7q7uru6u7qoQ0MzQzNDM0MzQzNDM0MzQzNXdwJ6u7q7q6u6u6u7q7uru6urq7q6qYRDM0MzQzNDM0MzQ0RFRWVERUZVVlVlZWVmd0t4uru6u6qruru6u7q7uru6u7qnQ0MzQzNDM0MzQzNDM0MzQzNXdwJ6q7urururq7q7uru6u6q6urqqqoUzNDM0MzQzNDM0M0NURWVFREVVZVZWVWd3THm7q7uruqq7q7uru6u7q7uru5ZDQzNDM0MzQzNDM0MzQzNDM1d3Anm6u7q7uqq7q7uru6u6q6urqqqqhTQzNDM0MzQzNDM0M0RUZVRERVVVZWVnd016u6u7q6urq7uru6u7q7uru6uWM0MzQzNDM0MzQzNDM0MzQzNXdwJ4uru6u6qruru6u7q7qqurq6qqqYZEMzQzNDM0MzQzNDM0RUVVVERVVVZnd06Lq7uruqq7q7uru6u7q7uru6uVM0MzQzNDM0MzQzNDM0MzQzNXdwOruru6urq6u7q7q7qqq7qqq6qZl1M0MzQzNDM0MzQzNDNERFVUVERVd1Cbu6u6u6qruru6u7q7uru6u7qFM0MzQzNDM0MzQzNDM0MzQzNXdwOburu6u6qruru6urqqurqqq5qZmGQzQzNDM0MzQzNDNDM0NEVVRERnd1C6u7q6urq6u7q7uru6u7q7urp1M0MzQzNDM0MzQzNDM0MzQzNXdwOLq7uruqq7q7q7qqq6urqqqqmZqHQzNDM0MzQzNDNDQ0M0M0RFRUV3UHi7ururqqu6u7q7uru6u7q7urp0M0MzQzNDM0MzQzNDM0MzQzNXdwN6u6u7q6urq6u6qqurqrm6qZmqmXRDM0MzQzNDM0M0NEQzNDNERVd3UHq7q7q7qqq7q7uru6u7q7uru6pkM0MzQzNDM0MzQzNDM0MzQzNXdwN5u6u7q7qqurq6qqurqqq6mZqamnUzNDM0MzQzNDNDNERDNDM0RXdRmqu7q7qqq7q7q7uru6u7q7uruVQzQzNDM0MzQzNDM0MzQzNDM1d3A3i6u7q7qqq6uqq6q7qqqqqZmqmphTQzNDM0MzQzNDNERDNDNDQ3d1B4qqururuqq6u6u7q7uru6u7q7qUQzQzNDM0MzQzNDM0MzQzNDM1d3BKu6u6u6qquqqrq6uqqqmZqpqpqVNDM0MzQzNDM0MzRENENEQ0Z3UHqquqq6urq6uru6u7q7uru6u7qoUzNDM0MzQzNDM0MzQzNDM0MzV3cEi7ururqqq6qqurqqq6mZqaqaqpZDNDM0MzQzNDM0M0Q1RFQ0NXdQirq6qquqq7q7q7uru6u7q7uru5dTM0MzQzNDM0MzQzNDM0MzQzNXdwR7q7q7q6qqm6urqqqqqZmqmqqrlkQzNDQzNDM0MzQzRFVFRDNDd1Cqurqqq6qqu6u7q7uru6u7q7urpkMzQzNDM0MzQzNDM0MzQzQzNEd3BHm7q6urqpqrq6uqqqmampqpuqqnQ0M0NENDM0M0MzRVVURDQzNnd055qqurq5qqq7q7q7uru6u7q7uru5VDM0MzQzNDM0MzQzNDNDQzQzNHdwR4q6urq5qqq6uqq6qZmpqpqrqqmEQzQ0REQ0NDNDNEVlRTQzQzR3dNeJmpq6urqpqrq7q7uru6u7q7uru6lTNDM0MzQzNDM0MzQzNEQzQzNDZ3Baq6uqqrqqq6qqqqmZqpqqq6qZhjQzNERERTRDRDVFVVQzQzNDZ3TZmZmqqrq6qqm6ururu6u7q7uru6upUzQzNDM0MzQzNDM0M0RDM0MzQ1dwWKurqqq6qquqqqmpmpqqqquamYdDNDM0RURURERUVFVUMzQzNFd0yJmZmamqq6qquqqrq7uru6u7q7uru6hTQzNDM0MzQzNDM0M0NDNDM0MzV3BXqquqq6uqqpuqmZqaqaq6qqmZiENDM0NERUVEVFVTVVQzQzNDZ3S4mJmamZmaq6qquqqrq6u7q7uru6u7q6hTNDM0MzQzNDM0MzQzQzNDM0MzV3BXiqqrq6uqmqupmampqquqqZmZp1QzQzNERFRFRFZVNUREM0M0d3SomJmYmpmZmpqqq6uqq6q7q7uru6u7q7unQ0MzQzNDM0MzQzNDM0MzQzNDM1dwaaqrq6uaqqqpmaqaqqupqZmamGNDM0M0NURURUV1RERENDM2d3SXmZmYmZmZmZmqmqurq6qquru6u7q7uru6pkNDM0MzQzNDM0MzQzNDM0MzQzNXcGequrqqq6qZmaqaqbqqqpmZmZllM0MzQzRFRFRFZmQ0REM0N3SpqZmZmJmZqZipqpurq6qqurq7uru6u7q7lUNDM0MzQzNDM0MzQzNDM0MzQzNXcGeKurqqq6qYmpqpqrqqmpipmZl1QzNDM0NERURUZmRENFNDV3SYmZqpmJmZiZqYmqmqqrq6qqururu6u7q7upUzQzNDM0MzQzNDM0MzQzNDM0MzV3B6qrqqq5qYmqmqqrqamZmpmZmFQzQzNDNDVEVEZWVUQ0REZ3SHmZmampmZiZmKmJqaqaq6urqqq6u6u7q7urqFM0MzQzNDM0MzQzNDM0MzQzQzNEdweKqquqqpmKmqm6qqqZmZqYqZhkQzNDM0M0RURUZWVUNERXd0iKqZmaqZmZmJiaiZqpqpuqu6qqq7q7uru6u5hDNDM0MzQzNDM0MzQzNDNDQzQzNHcHeaqrqpmZmqmquqqamZmZmamYdTQzQzNDM0RFRVVVZEREd0mbqqmKmqmYmJiamZmaqaqqurqqq6u6u7q7uqZEMzQzNDM0MzQzNDM0MzREM0MzQ2d3B6qrmpmZqaqquqmZmamZmamJdVRDM0MzQzRDVEVWVVRGd0m6u6mZmpqYmJiZqZmampqqurqrm6ururu6u5ZEMzQzNDM0MzQzNDM0M0RDM0MzQ1d3B4qqqZmZqrqqqamZmamZmZmZdVVUM0MzQzNDRERVVlVXd0h4u7q6mZmqmJiZmZmZmamqmqurq6qquru6u7qmQzNDM0MzQzNDM0MzQzQ0M0M0MzRHdwd5qZmamqq6qaqZmZmZmpmZmWVlVURDM0MzQzQ0RVVmd0l6u6u6qomamZmYmZmamZmpqqqrq6qqurq7uruWNDM0MzQzNDM0MzQzNDNDNDQzQzNHdwiZmZqqqrmqmomamZmamZmoZVZVVUQzQzNDNDNERndKi6u7q7qIiqqZmZmJmpmZmqmqqruqqrqru6u6ljNDM0MzQzNDM0MzQzNDM0RDNDM0NncIeJmpq6qqmqmJqZmZmZmpqGVVVlZUQ0M0NDNDM0d3Spq7uru6mHqqupmJmZmZmZqaqaq6urqqq6u7q5UzQzNDM0MzQzNDM0MzQzREM0M0M0R3CXmqq6qaqamJqJmpmZqamGVFZVZlU0REQzQzNDZ3Souru6u6mZmruqmZiZmZqYqamqm6urqqq6urupVDM0MzQzNDM0MzQzNDM0NDQ0NDNDRndwmqq5qpqpmKmJqZmZqamHRUVWZmRURVQzNDM0V3Snq7q7q5qqqrq7mpmYmZqZmZqpqqq6uqqrq7q4VDM0MzQzNDM0MzQzNDM0M0RDQ0NDRHdwmKqqmqmZmamJqJmqmZmXVEVVZmZEVlQzQzNDZ3Sni7urqquqqruruqqZmYqZmZqaqaq6urqqq6upUzNDM0MzQzNDM0MzQzNDNERDQzQ0NGdwl5qpqamZmpmKmJqamZmYVERFZ2ZFRlREM0M0d3S7q7qqq6qru6u6urqZmZmZmaqaqbqruqqqu6hTQzNDM0MzQzNDM0MzQzQzREQ0NDQ0R3CpqpqZmZmZmpiaqZmZqFRDVFdwFlRFVVQ0MzZ3dKeJq6qqurq7q7uru6uqmZmpmZmqmqqrq6qquqlTNDM0MzQzNDM0MzQzNDNDREQ0M0NERXdwl5qZmamZmamYqaiZqphkQ0RWd1RUVVVDNDd0mIdwF4iamrurururu6u7q7qqmZqZmamqmqurq6qqqFQzNDM0MzQzNDM0MzQzQzQ0RENDQ0REZ3CpmZmpmZmZmaqYmpqZZENEVWdlRFVVRENXdIiZh3AoiZq6urq7q7uru6u7q6mpmZmaqaqaurq6qqhTNDM0MzQzNDM0MzQzNDQ0NERDQ0RDREdwp4mZmZqZmZqamJqpmIU0RERmZVVFRVVEZ3RniJiYiHdwF4mZq6uqq7uru6u7q7q6qpmpmZqpqqq6uqqoRDM0MzQzNDM0MzQzNDQ0M0NERDREQ0RFd3CnmZmamZmaqZipqJmVQ0U0VlZVRUVVVXd0aZmJmIh3cCmZqquqqruru6u7q7urupmpmZqamqqruqqnUzQzNDM0MzQzNDM0M0NDQ0NERDREQ0VEV3C4mZmZqamZmaqYmodTRTREVWVUVFVndGeamZmJh3AniJmpqqqrururu6u7q7urqamZmamqmqurq5dEM0MzQzNDM0MzQzNDQ0NDNDRERTRERFRFd3C5mZmpqZmampiamWREQ0NEVVRUV3JXiGZ3cfmqmpiZh3A4mamaqqururu6u7q7uruqqZqYqamqqqurl0NDM0MzQzNDM0MzQ0M0NDQ0NEVENERFRURXcLeJmpqZmZqpmKmphUREM0NEVUVnckeJl3AVVndx15qpqamYiHdwJ4qamZq6u6u6u7q7uru6u6mamZmaqaqquqdDM0MzQzNDM0MzQzQ0NDQ0NDVERDRFRFRURXdwt5qZmampmZmqmpdUQzQzRFVUV3I4iYmIZlZWZ3HIqqqaqZmId3A5qpiaurq6u7q7uru6u7q6mpmZmpqpqrqmQ0MzQzNDM0MzQzQ0NDNDQ0RENERFRFRFRURXcMmZmampmZqaqahlNDQ0RFZERndyF5mYmYhmVWVVd3G5urmqmqmHcDeImpmaqrq6uru6u7q7uru6qpmompqaqbqXQzQzNDM0MzQzNDNDQ0NDQ0RENEVEVEVEVFRVZ3C3iZqamZmaqaqZhURDRFVURDV3chiqmZiYZWVVRGdxu6u6qaqal3BHmaqpmqurq7q7uru6u7q7upmpmZmqmqqWRDM0MzQzNDM0M0NDQ0M0Q0RENURURURURUVVVXdwt5qZmampqpqpl1RDRVVUM0N3chqqqomXcBVWRENXcaeLu6uqqaqYd3A3iKupmaurq6u7q7uru6u7q6mpmZmpqpqWQzQzNDM0MzQzQ0M0NDQ0RENERFRFRFRFRUVVVVZ3cLmZmamqmqmqmGVFRVVDQzNncgeKurqZiGZVQzQ3caerururmqmoh3BIqqqZqqq7q6u7q7uru6u7qqmZmZqpqZY0MzQzNDM0MzQ0NDQ0NDREQ0RURURURURVVVRVVlZ3cKeJmpqaqaqaqYZUZURDNDNHcgequrqpmGVUNDM2d3GYuru6u6qaqIdwN4iZqqmpqrq6u6u7q7uru6u6qpmpmZqphUM0MzQzNDM0NDQ0M0NDRERDVEVEVEVEVFVVVFZVVVdwt5qpqaqaqaqYZWVDNDM0Nndx+aqrq6qoZEQzQzR3cZm6u7q7uqmpl3A3iImaqqmaurq6u6u7q7uru6u6mamZmpp1QzNDM0MzQzNDQ0NDQ0RENERFRFRFRFRFVVVVVVVVVWdwuaqamqmqmqmGVUMzQzNFd3Hniqqrq6uoZDNDM0NncZqruru6u6qqmHdwOJmKqqmZq6ururu6u7q7uru6qamZmal1M0MzQzNDM0NDQ0NDNERENERUVEVEVEVGVUVVVlVFVVV3cKeaqamqmqmql1RDNDM0Nndx56qrqqurqFQzQzNDV3GHiqq6u7q7qrqpeHdwKJiZmqqZqqurq7q7uru6u7q7qqmamZh0QzNDM0MzQ0M0NDQ0NERDRFRFRURURURWVFVlVVVFVVVWd3CpqpqaqaqamGQzQzQzR3H5qquqqrqoU0M0MzRHcYmZmqq6u7qqu6qYd3AXiImYmaqqmaq7q6u6u7q7uru6u6mamZhkM0MzQzNDNDQ0NDQ0NTREREVEVFRFRFRWVGVVVVVVVFVWVndwl5qpqaqaqahkNDNDM2dx54qqq6qquphENDNDM0dxd4qpmZqbq6qru6uqh3AXiImJiZq6mZq6urq7uru6u7q7urqamZhTQzNDM0M0NDQzQ0NERDRERURURUVEVEVWRWVlVFVVVFZVVVdwqaqamqmqmGRENDNDd3Hnqquqqrmql1RDNDM0NndxZ6qqqJmZm6urq7urmXdwGJmJiYqqqZqqurq6u7q7uru6u7qqmZdTNDM0MzQzQ0NDQ0NERDRFRFRFRFRURVVVRWVlRVVVVVVVVVVncJeaqamqmZhlVENDNXdx6aqrqqq6qZdUMzQzNDV3cWirq6mYmJqqq7uru6mIeJiYmJmaqqmaq6uru6u7q7uru6u6mZZEMzQzNDNDQ0NDNENERDVEVEVEVEVFRVVUVWVlRlVFVVZVRVVVd3CZqpqamYhmVUNDRndx15qpq6qquqqGUzQzNDM1d3Fqq6uqmYiKqqq7q7url4iJmJiYmaupmaurq6u7q7uru6u7q6mGQzQzNDNDQzQ0NDREQ0REVEVEVEVEVFVVVVVVZFZUVWVVVUVVVFdwl5qpqYmXcBVWRERHcemqmqqquaqqhkM0MzQzNXdxV4q6urqqh4maq7q7q7uZiImJiZiYqqqZqqq7q6u7q7uru6u7qoU0MzQzQzQ0NDQ0NERDRFRFRFRFRFRVVUVVVWVUVlRlVVVVVVRUVWdwmamZmJhlZVVEZ3HXmqmpqqq6qal1RDM0MzQ1d3FXm7q6urqIeJqrq7q7urmImYmJiYmZqqqZqrq6u6u7q7uru6u6hTNDM0M0NDQzQ0NERENURURURURURVVVRVZVVUVWRWVlVFVVRUVVVXdwh5mYmYhmVWVVd3HZqpqaqaq6qphUREM0MzQ2d3FXurururqZd5qbq6u6u6uYmJiYmYmJmrmpmrq6ururu6u7q7urhEMzQzQzQ0NDQ0RENERFRFRFRFRFRVVVVVVVVVVVRWVlRVVVRUVVVFdwmImJiGZWVmdx15qpqaqaqaqql0REM0M0M0dxaLu6u6uqqYiJqqq6u7q7qYmYmJiYmYqqqZqbq6u6u7q7uru6uoUzQzNDQ0NDQzRERDRFRFRFRFRFRUZUVVVWVFVVVFVlZUZVRFVVVFRFd3CXiZdwFVZ3cemqmpqpqpqpqoU0RDQzQzNncWq7q7q7qqqYiZmqurq7urqZiYmYmJiZmqqZqqurq7q7uru6u7qEQzNDQ0M0NDQ0RENFRFRFRFRFRFVVVFVWVVRVVVVVVWRWVFRVVUVFRFdwp4hmd3HomampqpqpqpqZdENDQ0MzQ3dxV4uru6u6qquZmJmpuqu6u7qpmYmJiZiYmaqqmaq7q6u6u7q7urqFM0M0NDQ0NDREQ0REVEVEVEVEVFVVVGVVVVVVRVVVZVRWVEVVVURUVEV3cpeZmZqaqaqaqaqXVEQzQzQzNXdxV5u6u7q7qqupmZiaqquru6u5qJiZiYmJiam6mZq6urururu6u7qEQzQ0NDQzQ0RENERFRURURURURVVVVVVlRVVVRVZVVUVWRUZVRFRFRURXcoeJmZmampqpqpqphkNEQzQzNDZ3cVeruru6urq6uqmJmZqrq6u7q6mYmJiZiYmZqqmaqrq6u6u7q7uqhTQ0M0NDQ0NERDRFRFRURFRURVVVRVVlVUVVVVVVVVVVVURWVFRFRFRURXdyZ4mJmamZmaqaqaqZdEQ0NDM0M0dxaLq7uruqq7q7qpmJmaq6u6u7qpmYmJiYmYmaqqmaq6u6u6u7q7qFM0NDQ0NDQ0RERERURURFRFRFVVVVVlVUVWRVVVZUVVVUVFZURURURUREZ3JpmZmJqZmZqaqaqadjREM0MzQzV3Fpu6u7q7qqu6u6qZiZqqq6u6u6qomJmJiYmJmrqZmrq6uru6u7qoVDQ0M0NDREQ0REVEVERENEVEVVVlVlVkVWVVVWVVRVVVRFVkVEVEVEU0RHcliZmZmZmZmZmqmqmoZTNEQzQzNDZ3Fqu6u7q6urq7urqpmYqaqruru6upmJiYmJmJiqqpmqq6urq7uruoU0NDQ0NDREQ0RUREREM0NERURVVWVWVlVlZmVmVVVVRUVVVURURURUQ0RFd3IniImJmpmJmZqZipqpqHVEQ0NDM0M0d3FXi6u7q7qqu6u7q7qqiZmaq6u6u7qpmJmJiYmJmaqqmaq6ururu6uFNDQ0M0Q0RENEU0Q0NDM0M0VFRFZVZWVlVmZ3cBZlZVVFRVVUVEVEVERDRURXcfiHcBeHmIiYmpmZmJmpiaqal1RURDNDM0M1d3FXm6u7q7uqq7q7ururmYmam6ururuqmZiYmYmJiZq6mZq6urq7urqUQ0NDQ0RDQ0RDQ0M0MzQzNDRURFVWVWVlZWdwN2ZVVFVVVEVEVEU0RERERndxqIdwKHmHcCiJiJiZmZmZmKmJqamGQ0RUQzQzNDZ3cVebu6u7q7q6u6u7q7upmYmqqrq7urupmJiYmJiZiqqpmqqrurq7uoVDQzQ0NENDNDNDNDM0MzQzNERURVVWVlZVZ3AXhniGZlZWRUVEVEVENERFNER3cYeIiYdwJ4iId3AYiImJiZmpmJiaiZqZZENERFNDNDNHcWequ7q7q7ururu6u7q6mpmZqrq6u7q6mYmJmJiYmZqqmpqrq6u6uoVDNDNDNDNDM0MzQzNDM0MzQzRUVEZVVlZWZneGiHdncBZnVURURURENEVENDRncXiImIiId3AXiIh3cBiIiYiZiZqYmJqZmZdTNERDRENDM2dxZ6u7q7q6u6u7q7uruquqqampuqu7q7qpmYmJiZiYmaqqmaurq6u5dTNDM0MzQzNDM0MzQzNDM0MzQ0VERVVlZVZmeHdwGIZoZ4dwFkVFRDRERURENDRHcWiZiImIiHdwF4iHcBeHmIiYiZmKmJiZqZl2NDNEQ0REM0N3cWi6u7q7qqu7q7q7qrqqurqqqqqrq7uruaiZiYmJiZiqqpmaurq7qWNDM0MzQzNDM0MzQzNDM0MzQzNERURVVWVlZ3A4hmh2iYdlVEQ0RURTQ0NDRndxN4iYmJiIiYdwKHmHcCiJiIiZiYmomZmZmGUzQzQ0NEQ0NXdxabq7uru6qrurq6qqqqq7urq6qrq7q7urqZiYmJmJiZmqqZqqurqoRDNDM0MzQzNDM0MzQzNDM0MzQzNFVEVVVlVncBeGeIZ3cCmYh1RENURUQ0NDQ0R3cSeJiYmYiJiJh3AniIh3cBiIiYiJiYmpmJmZl0Q0NDNDNDRDRndxabu6u7q7qrq6qpqpqru6u7q7q6u6u7q7qqmJmJiYmYmaqqmaq6uWQzQzNDM0MzQzNDM0MzQzNDM0MzQ0VEVFZVZmd4aId2dwF4iZqWRERFREQ0M0NDRncSmZmYmJiJiIiHdwF4iId3AXmIiXiYmJmpmZiXY0M0RDNDM0NEdxebu6u7q7qqqqqamqq6u7q7uru6u7q7ururqZmZiYmJiZq6mZq6qFNDM0MzQzNDM0MzQzNDM0MzQzNDM0RFRFVWVmeHdwGIZodomaqoVEVENERDQ0NDNXcRiZmZmYmYiJiIh3cCmHcCiJeJh5iZmZmZmXZDQzNFM0MzQzZ3F5uru6u7qpqqmqmqqru6u7q7uru6u7q7uru6qpmYmYmJiqqpmqqXQzNDM0MzQzNDM0MzQzNDM0MzQzNDNERURVVWdwF4Z4hmh2iqq6l1REQ0RENDNDNDdxB5mZmpmJmJiIiYdwJ4iXcCeJh5iImYmZmaiHQ0NDNFM0MzQzZ3F4uru6u6qaqaqaqbq7q7uru6u7q7uru6u7q7uqqpmJiYmZqqmZqGM0MzQzNDM0MzQzNDM0MzQzNDM0MzQzRURUVldwF4Z5hmdwF4q6u6hkRDQ0RENDNDM2d3D5qZmamZmJiJiIl3A4mHdwKYiJiJiZmJmodERENERDNDM0M1dxd6u6u6uaqaqaqaq7q7uru6u7q7uru6u7q7uru6q5mZiYiZqpmJhUMzQzNDM0MzQzNDM0MzQzNDM0MzQzNDRFRFZWeIZ5d2h3iruruYU0NDREQzQzQzR3cOeaqamZmZmZiIl4mHdwJ5iHcCiYiImJmJmZiFNDRFRUM0MzQzNXcXeLu6uqqaqaqaqrq7uru6u7q7uru6u7q7uru6u6u6qIiIiZmYmIZDNDM0MzQzNDM0MzQzNDM0MzQzNDM0M0RFRVVniHcBh3aHiaq7q7hkQzQ0REM0MzQ2dw6aqampmZqZiXiYeYh3AniXdwF4iImIiZiZiZdjQzREZVM0MzQzNXcYuruqmqmqmqm6u6u7q7uru6u7q7uru6u7q7uru6uoh3iYmJiZh0QzNDM0MzQzNDM0MzQzNDM0MzQzNDM0M0VVRWeIZ4d2iJmru6u5dTQ0NEQzQzQzNXcNeaqamqmZmamJh5iIl3cCiIh3AXiIiJiJiYmYdkQzQzRmVEM0MzQ1dxibq5qpqpqpqruru6u7q7uru6u7q7uru6u7q7uruqd4dwGZiYmJiGQzQzNDM0MzQzNDM0MzQzNDM0MzQzNDM0RkRFeIZ4hniKq7q7urhENDQ0NDQ0MzQ3cNmqmpqpqpmKmJiImIiHcCiIh3AomImIiZiYdVQ0M0NEZlQzQzNDZ3GIqqqaqaqaqru6u7q7uru6u7q7uru6u7q7uru6u6hnh4iYmJmJh1Q0MzQzNDM0MzQzNDM0MzQzNDM0MzQzQ0VDRGiHcBh3cBiqu7q7urlTQzQzRENDNDM2d3C3iqqpqpqpqYmomYiImIdwJ4l4d3AYmIiJiYmHVENEQ0REVFREM0M0d3GHmqmqmqm6q7q7uru6u7q7uru6u7q7uru6u7q7updncBeImYmJiYh0QzQzNDM0MzQzNDM0MzQzNDM0MzQzNDNFNDRYd3AYeIm6u7q7urlkM0M0REM0M0M0d3C3qquaqaqaqYmpmImIiXh3cBeIh3AXiIiYiJmIdUQzREQ0RURFRDQzNndxmaqqqqqqu7q7uru6u7q7uru6u7q7uru6u7q7qnZncBeJiYmJmJiGQ0MzQzNDM0MzQzNDM0MzQzNDM0MzQzNFNDNWdnmIm6ururu6umRDNDNERDNDM0NncLmqq6qaqaqaiZqZiJiIh3AoiIdwF4iIiYiYh2NDNDREQ0RFREVDNDdxqKurqqmrq7q7uru6u7q7uru6u7q7uru6u7q7mHVnh3AZmJiYmJmHZDQzNDM0MzQzNDM0MzQzNDM0MzQzNDNUM0NFZnmpqrqqu7q7qoQ0M0NEQzNDM0NXcKeaqauqqpqpqpmZmZiYiIdwKIiHcCiYiYiIdVMzQzRERTRDREVEQ1dxqau6uqqam7q7uru6u7q7uru6u7q7uru6u7q6h2Zmh4iYmJmJiYl1NDM0MzQzNDM0MzQzNDM0MzQzNDM0M1RDREVWepqqq6qruru6dEM0NDQzQzQzNEdwqKqqqqq5qpqpqZmZmYiYh3AniXh3cBiYiIdwFmVTQzNDNFVENENEVERncaq7q7q5qZqruru6u7q7uru6u7q7uru6u7q7qWZmZ3AXiJmJiYmJmIZTNDM0MzQzNDM0MzQzNDM0MzQzNDM0RkRFRFaJqpqpurq7urp0QzQzQzQ0M0MzR3CqqrmqqrqpqpqpmZmomIl4d3AXiIdwF4iIiGZVVlREM0M0RVQzQ0REVXdxl4uru6u6qYmruru6u7q7uru6u7q7uru6u7q6l2ZlZ3AXiYmJiZiYmJdlM0MzQzNDM0MzQzNDM0MzQzNDM0M0VVRUVFaJqaqZqrq7urp0NDNDM0RDNDM0Nndwh4q6uqmquqqpqpqamZmYiIdwKIiHcBeIiHVVRVVlRTQzQzVERDNENGdxp5u6u7q7qZmqq7q7uru6u7q7uru6u7q7urupdlZlZ4dwGZiYmJiZiYl2RDNDM0MzQzNDM0MzQzNDM0MzQzQzRWZURWZqmpqZmruru6p0QzNDNEQzNDM0NXdwh5u6uqqpqqq6qaqamZmYmIdwKIiHcCiHVERUVVVlRDQ0NDRENDQ1d3Gnq7q7urq6qamrq7uru6u7q7uru6u7q7urupdlVmZmh4iYmJmJiYmJiGRDNDM0MzQzNDM0MzQzNDM0MzQzQ0ZlVFVmaaqZmpqqu6u6ZTM0M0NDNDM0MzV3cIe6u6urmqmquqqpqamZmZiHcCeJeHdwGHU0NERUVlVkQ0RDNENDNDdxuLq7uruqq6upmruru6u7q7uru6u6u7q7urh2ZWVmZ3AXiJmJiYmJmJiYhkQzNDM0MzQzNDM0MzQzNDM0M0NERlVVVXZnqpmaqaq6u6pkQzNDNDM0M0MzRHdwiLu6u6uqmqm6qqqaqamJmXh3cBeIh3AnVDM0REVFVlZTREQzQ0NDR3G5uru6u7qqu6qaqruru6u7q7q7qru6u7q7l2ZVZmVncBeJiYmJmJiYmJmHZTQzNDM0MzQzNDM0MzQzNDM0NEVVVFVWdmeZqpqaqau6uWQzNDM0M0NDNDM0d3CKu6u6u6qqmqqrqaqaqZmJh3AoiIdwF1VDNDNDVEVVZmVURDQzNDNHcbm7uru6u6uruqmqq7uru6u6uqqqu7q7urqWVlZWZWeHcBmYmJiYmYmJiYl2UzQzNDM0MzQzNDM0MzQzNDQ0VVVUVFaGZ4mqqaqpqqupYzQzNDM0RDNDM0NncHeLq7uruqqrqpqrqqmqmpmZh3AoiIdlRDQzNDNEVEVnZ2VEQzQzNDZ3cam7uru6u6u7q6qqq6u7q7qqqaqruru6u6p2ZWVWZmaHiJiYmYmJiYmYmJdkQzQzNDM0MzQzNDM0MzQzRERWRUVEZmaHcBirqqmqmqq5UzQzNDNEQzNDM0NXcHebu6u6u6qrqqqbqqqpqpmZiHdwF4l2VDQzNDM0NERUV3AmVUMzQzNFd3Gpu7q7ururq7q7qqu6u6qpqpqqq7uru6u4dWVlZWZncBeImYmJiYmYmJiYmIZEM0MzQzNDM0MzQzNDM0NEVVVFRFRmZndwGKurqamqmqlTQzNDNDQzQzNDM1dwd7q7urq6urq6qqqqupqpqpmId3AXiGRDQzNDM0M0NURWd3AXZkM0MzQ2d3Gpu6u7q7qqu6u7q7q7q5qZmqm6u6u7q7uYZlZVZmVncBeJiYmJmJiYmJmJiYhkQzNDM0MzQzNDM0MzQ0NFVVRVRFVmVodoqquqmqqZqFM0MzQzQzNDM0MzV3B4u7q7q6qrururmqq6qpqpqZdwKHZTQzNDM0MzQzRFRmdwJkRDNDNHcbm7q7q6qqu7q7ururupqJqpqruru6u7q5dWVlZWZWeHcBmYmJiYmYmJiYmJmHZTQzNDM0MzQzNDM0M0NFVVVFRFVlZmh2iZqrqqmqmXQ0MzQzNDM0MzQzNXcHq7q7q7qqq7q7uqmquqqpqpmHdwF2RDQzNDM0MzQzNEVWdwF2ZVQ0MzZ3G6u6u6upqrq7uru6uqmZmpqquru6u7q7qGZWVlVmZmh4iYmJmJiYmJmJiYmJdlM0MzQzNDM0MzQzQ0RGVFVEVGVWZmd3AYiZq6upmqhUNDM0MzQzNDNDM0R3Bni6u7q7qqq7q7q7qqqqq5qpqYh3AVU0MzQzNDM0MzQzREZ2dwFWVUM0N3caeLq7urupmbu6u6u6qZmZmqm6u7q7uru6p2VWVlZWZncBeImYmJiYmYmJiYmYmJdlM0MzQzNDM0MzQzRFVVRVRFVWVmV3AnmYqqq6mpdTNDM0MzQzQ0M0MzR3Bnm7q7uruqq6u6u7qqqqq6qaqZd2UzQzNDM0MzQzNDNDVmZmVWVEQ1d3Gnmru6u7qoqruruqqZmYqamqu6u7q7urupZlZWVWZlZ3AXiYmJiZiYmJiZiYmJmJdlMzQzNDM0MzQzQ0VVVUVEVWVWZlaHaJiZmquqqGRDM0MzQzNEQzQzNDZ3cFeruru6urq6uru6u6upqrqqqal2VDNDM0MzQzNDM0M0RmZlVEVVREZ3caeau7q7q6mrq7qqmYmJmpqquru6u7q7uqhlVlZWVmVnh3AZmJiYmJmJiYmJiZiZmIY0MzQzNDM0M0NERlRVREVWVlZWZodoiZiZq6qoY0MzQzNDNEQzNDM0NXdwWLq7uruqq7q7q7uru6qpuqqqmHVTRDM0M0MzQzNDM0VWdlREQ0RUV3G3m7q7urupurq5iYmYmZqqqru6u7q7uruHZWVlZVZmZoeImJiZiYmJiZiYmJmJmpdTNDM0MzQzNDRFVVRUVEZWVlVmZndwGImJiZq6qFQzNDM0M0NDNDM0MzV3cFm7q7uruqq7q7uru6u6qqqrqYZWVERENDNDM0MzQzRFZ3AVRTQzQ0Rncbebq7uru6m6upiImJmZqaq7uru6u7q7qodWVWVlZWZncBeImYmJiYmYmJiYmYmZmph0QzQzNDM0NDRVVVRURVVlZWVmV3AnmYmJiqqoQ0MzQzNDNDM0MzQzNXdwWruru6urq6u7q7uru6uqqquoZUVVVURENDQ0M0M0NUV3ZFQzQzNDZ3G3i6u7q7qqq6qXcBiZiamqq6u7q7uru6u5dlZWVlVmZWdwF4mJiYmYmJiYmYmJmZmZmZZEM0MzQzNERGVFVERVZWVlVmZWh2iYmJiZmpdEMzQzNDM0MzQzNDM1d3BHi6u7q7qqu6u7q7uru6u6qqqXVFRVVUVERDREQ0M0RUZmZUQzNDM0V3HKu6u6u6qqqYeIiZqaqqu7q7uru6u7qHVlVlZWVmVnh3AZmJiYmJmJiYmJmJqZmZqYY0MzQzNDRFVVRUVEZWVWVlZWZodoiZiYmJmWNDM0MzQzNDM0MzQzNXdwR5uru6u7qqu6u7q7uru6u6uZdkVEVVVURURDRERENEVGVmRUM0MzQ2dxyLu6u6uqqqh3iJmaqbq7q7uru6u7q6dlZWVlZVZmZoeImJiZiYmJiZiYmZqZmZqqdDNDM0NDRVVUVURVVlZWVlVmZndwGImJiZiYdTQzNDM0MzQzNDM0MzV3cEebu6u7q7q6u6u7q7uru6u6p2RURURVVVRFQ0REREQ1RWVlRTQzQzR3cce6u6u6uqqXcCiaqaq7q7uru6u7q7qXVlZVZWVlZmdwF4iZiYmJiZiYmJmZmompqquFQzNDNDVFZFRURVZWVWVlZWZXcCeZiYmJiFQ0MzQzNDM0MzQzNDM1d3BHm7uru6u7q7q7uru6u7q7uodFRFRFRVVUVERENURENEVlZVRENDM2d3HHm7q6urqqhndwGamqq6u7q7uru6u7qoZWVlZWVWZlZ3AXiYmJiZiYmJiZmKmZmaqquqZDQzQ0RVVUVEVGVWVlZWVWZlaHaJiYmJl2UzQzNDM0MzQzNDM0MzV3cEequ7q7q7uru6u7q7uru6u6dVRFRFRFVVVEVEQ0RUQ0RVVVVVRDNDdx14q6ururqYZXiaqbq7q7uru6u7q7qXZlZVZWVlZlZ4dwGZiYmJiZiYmJmamZmaq6u6hTNDNEVVVFVEVVZWVlVlZWVmaHaImYmJh0QzQzNDM0MzQzNDM0MzV3cEeru6u6ururu6u7q7uru6u5dERURURUVGVFRFQ0REVERERlVVRTQ1dx6qurq6uphlaKmqu6u7q7uru6u7qZdWVlZWVlVmZmh4iYmJmJiYmJmZmpipqqu6u5ZDNDRVVVRURVZWVWVlZWVWZmd3AYiYmJiFQzNDM0MzQzNDM0MzQzNXdwSLq7uruqq7uru6u7q7uru6lURERURURUVVVFRERDVEVENFVWVUREZ3Hoq6urq5qGRpmqu6u7q7uru6u7qoh2VlZVZWVlZmdwF4iZiYmJiZiZmZmZmqqrq7q6hENERlRVRFRWVlZWVWVlZWZXcCeZiYl2RDM0MzQzNDM0MzQzNDM1d3BJuru6u7qqu6u7q7uru6u6p1RENURURURVVVRURENEVEU0RVVVVUV3ceequrqqqYZWmqurq7uru6u7q7qpeHZWVlZWVWZlZ3AXiYmJiZiYmYmamZmpq6u6u7qWNEVVVFRUVVZWVWVlZWVWZlaHaJiYmGU0MzQzNDM0MzQzNDM0MzV3cEm7uru6u6ururu6u7q7urp2VUQ0RURURUVVVFRUQ0REVEREVVVVV3H3irq6qZmGZ6q6qruru6u7q7url4hmZWVWVlZWZWeHcBmYmJiYmYmZmpmZqrq6u7q7p0RVVVRURVZVZWVlZVZWVlZmh2iJmIdUNDM0MzQzNDM0MzQzNDM1d3BJu7q7uru6u6u7q7uru6u4ZVVUNERFRFRFRVVVRFREQ0RURERWVndyCqq5qZiGeaq6qru6u7q7urupiHh2VWVlZWVWZmaHiJiYmYmJmZmZmaqquru6u7q4ZWVFVERVZWVlZVZWVlZVZmZ3cBiJiXZDNDM0MzQzNDM0MzQzNDM1d3BKq7ururu6u7q7uru6u7qoVFVURERERURUVFVVRURUQ0REU0RWd3IYqqqYmXiKq7qqu6u7q7urqpl3cBiFVlZVZWVlZmdwF4iZiYmJmJmpmZqbqru6u7q7qodVRUVEZWVWVlZWVWVlZWZXcCeZiGRDNDM0MzQzNDM0MzQzNDM1d3BKu7q7q6u6u7q7uru6u7qnRERVVENEVEVFRFVVVEVEU0RERERncieamZmJiZu6u6urururuqqpl3AXiHdFVlZWVWZlZ3AXiYmJiZiZmpmZmqurq7uru6u7mGRVRFVWVlZWVWVlZWVWZlaHaJiHVDM0MzQzNDM0MzQzNDM0MzV3cDeLq7uruqq7uru6u7q7urqWUzRVVUQ0RFRURURVZFRFREQ0VEV3cjmZiZmaq7q7ururqrqrmqiHcBeIh1RVVlZWVmVnh3AZmJiYmZmZmZqqq6u7q7uru6u5dVRFVlZWVWVlZWVWVlZWZodoiXVDQzNDM0MzQzNDNDM0MzQzNXdwN5uru6u7qqu6u7q7uru6uXZEQ0VVRTRERURURUVlRFRFRDREV3JHiJmaqru6u7q7qaq6qqmoh3Aol2REZWVlVmZmh4iYmJmYqZmZqbq6u6u7q7uru6uHRUZVZWVlZWVWVlZWVWZmd3AYh2Q0MzQzNDM0MzQzQ0M0MzQzNXdwN5u7q7ururq7q7uru6u6p2ZUQ0RGVERDVEVEVEVlRURURTREd3JXiau6u7q7uqqpq6qpqph3cCiYdDRVZWVlZmdwF4iZiYmZqZmZqrq7q7uru6u7q7uYZVVlZWVWVlZWVWVlZWZXcCeFUzNDM0MzQzNDM0M0RDM0MzQ1d3A3m7uru6u7q7q7uru6u7mGVlVUM0VVVENEVEVEVGVURURUREZ3cmm7uru6u6qamqupqpqId3AXiIl1Q0VWVWZlZ3AXiYmJmZmpipqqu6u7q7uru6u7q7l2ZWVWVlZWVWVlZWVWZlaHZ2RDM0MzQzNDM0MzQzNEQzQzNDZ3cDebu6u7q7uru6u7q7urqWVlZVU0NFVVQ0REVEVEVVVURUVEV3J5uru6u7qZmqqqqpqph3AniImGQ0RVVlZlZ4dwGZiZmZmZmqqrq7q7uru6u7q7uruXZlZWVlVlZWVlVlZWVmaGZkQzQzNDM0MzQzNDM0M0NDNDM0dwR5u7q7uru6u7q7uru6unZFVlZUQ0RVVERDVEVEVFVVRUVEV3cni6u7q7qpiauqqpqamHcDiYl0Q0RGVWZmaHiJmJmpmZmqururu6u7q7uru6u7q5d1VlZWVlZVZWVlZVZmZ3VEMzQzNDM0MzQzNDM0MzQzQzNEdwR5u7q7uru6u7q7uru6uWVFVVZVVDREVVRDRFRFRFVVVFRFdyh6u6u6uamZq6qaqamXdwOJmIVEM0VWVmZ3AXiYmZmpmZqrq6u7q7uru6u7q7uru6mGVlZVZWVlZVZWVlZldmQ0MzQzNDM0MzQzNDM0MzQzNDM1dwR5u7q7uru6u7q7uru6uFRUVGVlVTQ0VVVDRERURUVFVVRXdyh4u7q6qpmqqpqpqpqGdwJ4iJiWUzQ0VWZWeGiZmZmZmqqrq7uru6u7q7uru6u7q7qXZlZlZWVWVlZWVWZlZVM0MzQzNDM0MzQzNDM0MzQzNDM1dwR5u7q7uru6u7q7uru6p1REVFVlZURDRVVFRENEVEVFVVV3Krq7qpqaqpqpqpqpdwFndwF4iJmHY0M0RGZmaHiJmpmZqbqruru6u7q7uru6u7q7urunZmZnZlZWVlVlZWVlVEM0MzQzNDM0MzQzNDM0MzQzNDM1dwR5u7q7uru6u7q7uru6l0RERFVWVWRDREVkVENERFRUVWd3KpurmpqqmqmqmqmpdncDiYmIdDNDNGZmaHiJqZmZqrq6u7q7uru6u7q7uru6u7qXZmd3AYdlZmVlZWVWVEQzNDM0MzQzNDM0MzQzNDM0MzQzNXcEebu6u7q7uru6u7q7uoZENEVFVVZVVDNFZURTRERFRFd3K4qqqZqqqaqaqaqZZncDiZiYhENDNFZ1Z3iJqJmqqrq7uru6u7q7uru6u7q7urqHZWd4l3cBZ3ZWVlZURDQzNDM0MzQzNDM0MzQzNDM0MzQzNXcEebu6u7q7uru6u7q7uYVEQ0RFRWVWZENEVUVERDRURXcseampqqmqmqmqmph2Z3cBeIiZiYZENDRFdVd4ipiam6ururu6u7q7uru6u7q7uruqdmZmiIh3AXiHdmVVREMzQzNDM0MzQzNDM0MzQzQzNDM0MzV3BHm7uru6u7q7q7uru6p0RENERFRVZmVTQ1RURUQ0RFd3LZmqqaqaqaqaqZhmZ3cBeImJmZZERDRFVVZ4mpiaq6u6u7q7uru6u7q7uru6u7q4dWZmiIh3AYiIh4ZENDM0MzQzNDM0MzQzNDM0M0NDNDM0MzV3BHm7uru6u6ururu6u7lkNERENURVVmZkU0NFREU0RHcueKqqmqmqmqmomGZ3A4mZmZdENURERGZ4qZmaq7q7q7uru6u7q7uru6u7q7uYZmVneIh3AYiImIdEM0MzQzNDM0MzQzNDM0MzQzREMzQzNDV3BHm6u7q7uqq7q7uru6pjQ0RENEVEVnZlVENENURERncvmqmpqpqpqpiYZXcDmJmql1M0RUQ1RoiZqqqqu6u7q7uru6u7q7uru6u7q5dWZWd4l4d4mIiXZDNDM0MzQzNDM0MzQzNDM0MzREM0MzQ2dwR4uru6u6qru6u7q7upZDNERDRERUV3AWVlQzQ0RURXdy95qpqaqaqamJd1Z3cBeJiam5hEM0RFNUaImaq5q7uru6u7q7uru6u7q7uru6qGVmZmiIh3AXiYiYh1QzNDM0MzQzNDM0MzQzNDM0M0NDNDM0d3Bau7q7q6u6u7q7uruVNDNDREQ1RFZ3VlREM0REV3MZqpqaqaqZiXdWZ4eJiaq6dERDRERld4iaq5q7uru6u7q7uru6u7q7uruql1ZWZmiIh3AYiIiZiGRDNDM0MzQzNDM0MzQzNDM0MzQzQzNEd3Baq7ururu6u7q7urqUQzQzREQ0RUZnZVVUNDREd3MXmqmpqpmZmHdld3AYiZmruXRURDRGd2eHmbqqq7q7uru6u7q7uru6u7q7qHZWZlZ3iIdwGIiJiYl2QzQzNDM0MzQzNDM0MzQzNDM0MzQzNXdwWbu6u7q7ururu6uqhTQzNDRENERVZmVlVUM0N3M5qpqamZiYhmZ4iXiau6lkRFREZ4dniImaqrururu6u7q7uru6u7q7uodlZWZWd4l4d4mIiZiHVDNDM0MzQzNDM0MzQzNDNDM0MzQzNXdwWbu6u7q7q6u6u7qqhEMzQzQ1REQ1VmZVZURDV3M3mqmpmJmIhneamIeJu5hVREVWeYdnh4ipqrq7q7uru6u7q7uru6u6qXZWVWZmaIiHcBeJiJiYmGQ0MzQzNDM0MzQzNDM0M0NDNDM0MzV3cFm6u7q7uqq7q7q6qoUzQzNDNEVENFZlVlVVRGdzSamZmYmYd4mrqIdwGZuGVVVEeJiXWIdwGJqpurq7q7uru6u7q7uru6qXVlZWVmZoiIdwGIiImYmJdTNDM0MzQzNDM0MzQzNDNEQzNDM0NXdwWLq7uruqq7q7q6qqhjNDM0MzRFQ0RWVlZVVVd3NHmZmYmJiImruqiHeZdUVlRoqYlmeYd5qaqquru6u7q7uru6u7q6lmZWVWZlZ3iIdwGIiJiYmJhkNDM0MzQzNDM0MzQzNDM0RDNDM0NndwV6u6u7q6urq6qrqqlkMzQzNDQ0RENVVVZWVnc2iYmJmJiqu6uqeHh1RUZWeaqJZZmIeJqpqrq6u7q7uru6u7q7qHZWVlZWZWd4l4d4mIiZiYl1QzQzNDM0MzQzNDM0MzQzQ0M0MzR3Bnm7q7uruqq6qquqqXU0MzQzNEQ0NERFVWZ3OIiYmZqrq7upmHcBVFRWdwGImpl2iZiImZqpuqu6u7q7uru6u7mXZWVlZVZmZoiIdwF4mImJiYmHUzQzNDM0MzQzNDM0MzQzNDNDM0R3Bni6u7q7qqq6qqupqYdEMzQzREM0Q0NERXc6eJm6u6u6qYl3AUVFV5mHiql3AYmYiJmamqqrq7uru6u7q7qpZmZVZWVlZmaIiHcBiIiJmJiYmGQzQzNDM0MzQzNDM0M0MzQzNDM1dwerururuqqpuqqqmZdlM0M0NDRDRDQzRXc7erururmpiXcBVEV5qZaJmYeIiZmZmqmqq6uru6u7q7qrh2VmVlZVZmVneIh3AYiImJiYmYiFNDM0MzQzNDM0MzQzQ0M0MzQzNXcHi7ururqpqrqqmpiYdlNDNDNERTQzQzR3O3i7urqqmYl3AVRVi6mHeImHh4mpqqqqqqq6u6u7q6uqmoZWVlZWVlZlZ3iXh3iYiJmJiYmGQ0MzQzNDM0MzQzNDNEQzNDM0NXcHe6u6urmqqrqpmZmYdwFkRDQ0RUQzQzNDZ3c7uruqmZmYdwFlRpuoh3cBiYd3AZqaqqu6urqrq7urqqmpqXZWZWVlZVZmZoiIdwF4mImJiYmYl1NDM0MzQzNDM0MzQzNEQzQzNDZ3B3m7q6qquqqpqZmZl3cBdVRERUU0M0MzQ1d3O5urmpmYmIZlZpqodwF4iXcBeJqpururu6uru6u6mZqamXVlZlVlZWVmZoiIdwGIiImYmJiYmGUzNDM0MzQzNDM0M0M0NDNDM0d3B3irq6qquqmqmZmZiHcBdlREVVU0M0MzQ1d3O4qqqZiZiIZmZ5mYh3cBmHcBiKmqu6u7q7uru6uqiZqpqGVlZlZWVWZlZ3iIdwGIiJiYmJmJiXVDQzNDM0MzQzNDNDQzQzQzNEd3CKqrqqq5qpqJmpmHdwJURUVlRDNDM0Nndzt5qZmZiZh3AWVomYiHeIiHiZqru6u7q7ururqZmamql2ZWVlZWVlZlZ3iXh3iYiJmJiYmJhlM0MzQzNDM0MzQzREMzQzNDV3cIiqqrqqqaqYmpmId3AmVERWVFNDNDNHc9mZmYmJh3AWV4iZh3AXiIiIqrq6u7q7uru6qpmZmqmpdlVmVlZWVWZmaIiHcBeJiJiYmJmJiXVDQzNDM0MzQzNDM0RDNDM0Nndwh5qquqmqmpiaiZdwN1VEVVVEQ0MzZ3PXiYmJmIhmZomJh3AYeYiauqq7uru6u6uqmZiaqaqoZlZWZVZWVlZmaIiHcBiIiJmJiYmJmIdEMzQzNDM0MzQzQzQ0M0MzR3CqqrmqmqmYqYmId3AmZVVERVVEM0N3c+eImJiIZmdwGZiId4ipuruqq7q7urqqmZiZqaqqp2VWVmVlZVZmVneIh3AYiImJiYmYmJiXZDNDM0MzQzNDNDQzQzQzNEdwqKqqmqmZmamJh3A3ZWVDRVVFNDV3dAiZh3AWV4iYiHeZururq6uru6upmZiZmaqbqpZlZWVlZWVlZlZ3iXh3iYiJmJiYmJmIdEM0MzQzNDM0M0RDM0MzQ1dwp5qpqamZmpmJd3BFZUREVVRERnd0GIdwFmdwGJmHcBiqu6u7qqu6u6qomYmKmpqruYZWVWZWVlZVZmZoiIdwF4mImJiYmYmJmHVDQzQzQzNDM0M0RDNDM0NncLmqmpmZmZmYd3BGVVVERUVUV3R4h4mru6u6qru6uqmZiYmamqq6uWZWVlZlVlZWVmZoiIdwGIiImYmJiYmYmYVENDNDNDNDM0NDQ0MzQzR3cLeamZmpmZiYh3A3ZlZVVERFVXd0h4m7ururq7q7qomJmJmaqqq7mWVlVlZlZWVWZlZ3iIdwGIiJiYmJmJiZmJZENDQ0M0MzQzREM0MzQzV3cMmZmamYmYiHcDdmZVZUREVndKqru6u6u7q7mIiYmZmpqruqp2VlZWVlZWVlZlZ3iXh3iYiJmJiYmYmZiFNDQ0M0M0M0M0RDNDM0Nndwx4mZmZmJmHdwRlVlVVRGd3Spu7q7uru6uZdwGJmJqaqrq6qHZlZVZlZWVlVmZmiIh3AXiYiYmJiZiZmJmGNDQ0NDQzQ0NDQ0MzQzR3DnmZmYmJh3cEZWVlVVV3S5u7q7ururmXeIiZqaqqu6mYhWVlZWZVZWVlZmaIiHcBiIiJmJiYmZiZmZVEQ0M0NDQ0NEQzQzNDNXcPiYmJmIh3A3ZmVWVlZ3dLm7uru6u5qId4iZmqm6u6qIl2VlVmZVZWVWZlZ3iIdwGIiJiYmJmYmZmZlkRDQ0NDQzQ0REM0MzQ2dxCImJiIdwN2ZlZWZ3dMm6u7q7qpmId3AYmqmqu6upeYdlZWVmZVVlZWZWd4l4d4mIiZiYmZmKmZh1REM0NDQ0NERDNDNDNHdxF4mYd3BGVWd06Lq7urupiYdwKamqq6u6mIiHZlZVZmVlVlVmZmiIh3AXiYiYmJmYmZqZmHVFQ0NDQzQ0RENDNDM2d3EniHdwRmd096u6u6qpiXdwF4mqm6u6uZeIiFZWVmZlVWVWVmZoiIdwGIiImYmYmZmamKl0VERDQ0NDREQ0M0M0N3aXi7urqZmYd3AYipqrurqpiHiXZWVWZnVVVWVmVneJd3AYiImJmJmZmZmZqnREVEQ0M0NERDQ0NDNXdqurupmYmIdwGJqbq6uqiYiIh2ZVZWdmVVVVZmV3mIdwF4mImJmYmamZmqp0RERUNDQ0RENDNDQ0Z3apuqqYmYiHiauauqqZmIiIiGVWVWdwFlVFVldld5h3cBeYiJmJmZmpmaq5dTREREQ0NERDQ0NDRHd2qKqZmYmYeKq6qqmZmYiXiIh1VVZmdmVUVlZ1aJdwKJh5iZmZmZmqqrl0RENURENERDQzQ0NGd3anmZmYmJiJq7qpqJmYiYh4l3AXVFVmd1VkVlZmaIdwF4iXiYmJmpmZq6upZURDRFRDREQ0NDQ0R3bImJiZiYq6uaqYmJmIiIiId1VEZ3AWZWVGVWZoiHdwGYiJiYmpmZqrq6lkRUNERFREQ0M0NDRndtiJiYmquqqamJiYiJeIiHdwFTRmd2VlRVZld4h3iIiZiYmomqq6uqhkVERENURUQ0NDQ0R3dueJmquqmqmYmJh5iHiXcBh2REV3cBVlVFVmaIdwF4iYiZmKmJq6urqnZUVERDRFRFNDQ0NGd3b3qquaqZmZmJeJh3AZiHeGVTVmdlVVVVZoh3AYeYiZiZqZmrq7q5ZlRUVENERFREQ0NEd3B4qqqamZmJmIiXeJh3AXh2VEVmZWVVVVaIh3iImJmamaqquruoZVVVRFREQ0RUQ0NGd3GaqamYmZiYiYeIl3cBiXVlRFZWVWVUZniHeImYmZqaqqq7q6hVVVVFRFRDRERTREd3cXmpmZmYmYmIiHmHeIl1ZURVZVZVVVaIdwGImZmZmaqqqqu6p1VVVVRFRFNEREREZ3dymZmYmYmYiIiIiHcBmHZVVUVVZWVVVniImZqpmZmZmqqrupZVVFVkVEVERDRURXdzeJiZmJiYiYeIiHiIdlZVVFVVZWVndwF6qrmqmZmZipqrqnVVVUVlRFRFRDREV3d0eJiYmYiJiHmHeIh2ZVZVRFZWZ3cCe6u6qaqZiYmqmqdlRVZFZUVEVEU0RHd2eImJiYiIiIeHmHZVZVVVRXcEi7urqqmpiYmpmXZlVFZUZVRFRFRERnd4iZiIiIiIeIh2VlZVVVd3BKu6u6uaqYmJmYdlVWRWVFVVVEVFRFd3eYiJh4iIeIh2ZVZWVncEeLq7uruqmomIl2ZVZWVGVUVVVFRURXd7eIh5h3iIdmVlZncFeau7q7uqqZh4dmVlZWVFVVVVVUVEV3d9eIeHmHZVZ3cGeLq7uruqmoeHdmVlZWVUVVVUVVVFd4GIdmd3CKu6u6uaqYd3AmVlZVVVVVVUVVVXd4yLu6uqqal3A3VlVWVVVUVVVVZ3jXuruqmqmHcDdlVlVVZVRVVVd455urmqmZiHdwJmVlVWVVVVVWd3jniqqpqZiId3AmZlVlVWVVVXd5CaqamJmHcDdlVlVlVWVneReamZmJh3A3ZWVlVWVneTmZiZiId3AmZlVlZWd5R4iYmIh3cCZmVlZneXiZh3A3ZVZ3eZiHcDdmd3/3f/d/93cA==",Sp=1.72,su=Sp-WA[1],_s=320,Wa=nt.smoothstep;function pv(){const i=atob(fv),e=new Uint8Array(_s*_s);let t=0,n=0,s=0;function r(a){if(s===2){t=a*16,s=1;return}if(s===1)t+=a,s=0;else if(a===15){s=2;return}else t+=a-7;n<e.length&&(e[n++]=t)}for(let a=0;a<i.length;a++){const o=i.charCodeAt(a),A=o===119?i.charCodeAt(++a):1;for(let l=0;l<A;l++)r(o>>4),r(o&15)}if(n!==_s*_s)throw new Error("Incomplete lagoon distance field");return e}function Tp(i,e,t=!1){const n=new oa(i,e,e,Ro);return n.magFilter=n.minFilter=Vt,t&&(n.wrapS=n.wrapT=as),n.needsUpdate=!0,n}function mv(){const t=new Uint8Array(36864),n=Array.from({length:81},(s,r)=>[.5+.37*Math.sin(r*1547.3),.5+.34*Math.sin(r*1871.7+2.2)]);for(let s=0;s<192;s++)for(let r=0;r<192;r++){const a=r*9/192,o=s*9/192,A=Math.floor(a),l=Math.floor(o);let c=8,u=8;for(let d=l-1;d<=l+1;d++)for(let p=A-1;p<=A+1;p++){const g=n[(d+9)%9*9+(p+9)%9],m=(a-p-g[0])**2+(o-d-g[1])**2;m<c?(u=c,c=m):m<u&&(u=m)}const h=Math.sqrt(u)-Math.sqrt(c);t[s*192+r]=Math.round(255*(.21*Math.exp(-8*h)+.79*Math.exp(-190*h*h)))}return Tp(t,192,!0)}const Vp=`
 uniform float seaTime;
 uniform sampler2D lagoonCells;
 uniform float seaQuality;
 uniform vec3 seaLights[4];
 uniform float seaOrigin;
 vec2 stagger(vec2 p){
   float t=seaTime;
   return .14*vec2(sin(p.y*2.9+p.x*1.1+t*.92)+.33*sin(p.x*4.-t*.87),
                    sin(p.x*2.73+t*.71)+.29*sin(8.*p.y+t*.62));
 }
 float dappling(vec2 p){
   vec2 uv=p+stagger(p);
   float a=texture2D(lagoonCells,uv*.19+seaTime*vec2(.008,.003)).r;
   if(seaQuality<.5)return a;
   float b=texture2D(lagoonCells,uv.yx*.17-seaTime*vec2(.006,.013)).r;
   return .49*(a+b)+.91*a*b;
 }`;function rf(i,e,t,n=!1){i.traverse(s=>{if(!s.isMesh||!s.geometry?.attributes.position)return;const r=s.geometry.attributes.position,a=new Float32Array(r.count);for(let l=0;l<r.count;l++){let c=r.getY(l)*20;if(c<1.3||c>2.09)continue;const u=r.getX(l)*20,h=r.getZ(l)*20,d=t(u,h),p=Wa(d,-.19,-.035);if(!p)continue;const g=Sp-.092-.6*Wa(d,.015,2.31)+.044*Math.sin(u*3.6+h*2.7),m=1-Wa(c,1.966,2.115);n||r.setY(l,nt.lerp(c,Math.min(c,g),p*m)/20),a[l]=p*m}r.needsUpdate=!0,s.geometry.setAttribute("submerged",new Yt(a,1));const o=s.material,A=o.onBeforeCompile.bind(o);o.onBeforeCompile=(l,c)=>{A(l,c),Object.assign(l.uniforms,e,{seaDistant:{value:Number(n)}}),l.vertexShader=`attribute float submerged; varying vec4 tidalBed; uniform float seaTime;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       tidalBed=vec4(position.xz*20.,submerged,position.y*20.);
       // Two palm crowns are part of this single mesh. Fade flexibly to
       // zero at each trunk; do not let the neighboring roof move.
       vec2 xz=tidalBed.xy;
       float smallPalm=1.-smoothstep(.91,1.54,length(xz-vec2(-5.82,-5.61)));
       float highPalm=1.-smoothstep(1.15,1.59,length(xz-vec2(-8.78,-.55)));
       float wind=smallPalm*smoothstep(3.04,4.38,tidalBed.w)+highPalm*smoothstep(3.48,4.98,tidalBed.w);
       float swing=.78*sin(.82*seaTime+xz.y*.41)+.21*sin(2.67*seaTime+xz.x);
       transformed.xz+=wind*swing*vec2(.0054,.0027);
       transformed.y+=wind*.0013*sin(seaTime*1.24+xz.x*2.3);
       `),l.fragmentShader=`varying vec4 tidalBed; uniform sampler2D tidalMap; uniform float seaDistant;
`+Vp+`
`+l.fragmentShader.replace("#include <map_fragment>",`
       #include <map_fragment>
       
       // Remove ocean-coloured pixels from the fused, exposed edge of the
       // authored limestone path, without altering coral or foliage.
       if(tidalBed.w>1.68 && tidalBed.w<2.21) {
         float blue=mix(diffuseColor.b,diffuseColor.g,.68)-diffuseColor.r;
         float mask=smoothstep(.013,.114,blue)*(1.-smoothstep(2.14,2.21,tidalBed.w));
         vec3 stone=vec3(.63,.51,.364)*(.82+.33*diffuseColor.g);
         diffuseColor.rgb=mix(diffuseColor.rgb,stone,mask*.98);
       }
       if(tidalBed.w>1.72&&tidalBed.w<2.055){
         float wet=texture2D(tidalMap,tidalBed.xy*.05+.5).r;
         float edge=smoothstep(.024,.132,wet)*(1.-smoothstep(1.95,2.055,tidalBed.w));
         vec2 q=tidalBed.xy*83.;
         float grains=sin(dot(q,vec2(1.07,.74)))*sin(q.x*1.51-q.y*.48);
         diffuseColor.rgb*=1.+edge*(.093*grains-.173);
       }
       if(tidalBed.z>.0001){
         vec2 p=tidalBed.xy;
         float ripples=dappling(p);
         float flecks=.5+.29*sin(p.y*21.+p.x*7.)+.21*sin(p.x*15.+sin(8.*p.y));
         vec3 bed=mix(vec3(.121,.357,.31),vec3(.38,.65,.49),flecks);
         bed+=ripples*vec3(.22,.49,.39);
         if(seaQuality>.5){
           float warm=0.;
           for(int i=0;i<4;i++){
             vec2 ds=seaLights[i].xy-vec2(p.x,p.y+seaOrigin);
             warm+=seaLights[i].z*exp(-dot(ds,ds)*.54);
           }
           bed+=vec3(.38,.18,.03)*warm*(1.+ripples);
         }
         float bedCover=.88*(1.-smoothstep(1.66,1.8,tidalBed.w));
         if(seaDistant>.5){
           float coast=texture2D(tidalMap,p*.05+.5).r;
           float depth=smoothstep(.17,.72,coast);
           vec3 pooled=mix(vec3(.047,.483,.407),vec3(.006,.142,.231),depth);
           bed=mix(vec3(.42,.666,.58),pooled,smoothstep(.14,.32,coast));
           bed+=ripples*vec3(.047,.129,.143);
           bedCover=.96;
         }
         diffuseColor.rgb=mix(diffuseColor.rgb,bed,tidalBed.z*bedCover);
       }`)},o.customProgramCacheKey=()=>"atoll-seabed-v3",o.needsUpdate=!0})}const gv=`
 uniform float seaTime;
 varying vec3 seaWorld;
 varying vec2 coast;
 void main(){
   coast=position.xz;
   vec3 p=position;
   p.y+=.013*sin(p.x*3.1+seaTime*1.18)*cos(p.z*2.8+seaTime*.83)
       +.006*sin(p.x*5.3+p.z*3.26-seaTime*1.48);
   seaWorld=(modelMatrix*vec4(p,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(seaWorld,1.);
 }`,Rv=Vp+`
 uniform sampler2D seaRadiance;
 uniform vec3 atlasSize;
 // Reuse the world's prefiltered environment on High. The atlas dimensions
 // come from the PMREM texture, not from an assumed HDR source resolution.
 #define ENVMAP_TYPE_CUBE_UV
 #define CUBEUV_TEXEL_WIDTH atlasSize.x
 #define CUBEUV_TEXEL_HEIGHT atlasSize.y
 #define CUBEUV_MAX_MIP atlasSize.z
 #include <cube_uv_reflection_fragment>
 uniform vec3 footRipple;
 uniform sampler2D tidalMap;
 uniform float remembered;
 varying vec3 seaWorld;
 varying vec2 coast;

 float toShore(vec2 p){return (texture2D(tidalMap,p*.05+.5).r*255.-38.)/60.;}
 void main(){
   vec2 p=coast;
   float t=seaTime;
   float d=toShore(p);
   if(d<-.08)discard;
   vec3 eye=cameraPosition-seaWorld;
   float lod=1.-smoothstep(13.,28.,length(eye));
   vec3 V=normalize(eye);
   float depth=smoothstep(0.,2.15,d);
   float foamLine=.076+.046*sin(2.44*p.x+t*1.13)+.033*sin(3.23*p.y+t*1.39);
   vec2 slope=.092*vec2(cos(4.2*p.x+sin(3.1*p.y+t)+t*1.4),sin(p.y*4.1-p.x*1.81-t*1.2));
   vec2 warp=stagger(p);
   if(seaQuality>.5)slope+=.045*sin(p.yx*13.1+warp*13.+t);
   vec3 n=normalize(vec3(slope.x,1.,slope.y));
   float c=max(dot(V,n),0.);
   float fresnel=.026+.974*pow(1.-c,4.);
   vec3 R=reflect(-V,n);
   vec3 refracted=refract(-V,n,.7518);
   vec2 bed=p+refracted.xz*(.15+.55*depth)+warp*.30;
   float optical=smoothstep(.07,2.31,toShore(bed));
   float current=.5+.34*sin(4.8*bed.y+2.8*bed.x+warp.y*2.5)+.16*sin(p.y*13.+t);
   vec3 cyan=mix(vec3(.032,.53,.46),vec3(.002,.132,.215),optical);
   vec3 colour=mix(vec3(.407,.65,.554),cyan,smoothstep(.02,.63,d));
   colour*=.91+current*.14;
   if(lod>0.){
     float glints=dappling(bed)*lod;
     colour+=vec3(.082,.215,.21)*glints;
     // An analytic horizon reflection preserves the sky gradient at grazing angles.
     vec3 sky=mix(vec3(.72,.96,1.21),vec3(.11,.51,.86),smoothstep(.1,.79,R.y));
     if(seaQuality>1.5&&atlasSize.x>0.){
       vec3 reflected=textureCubeUV(seaRadiance,R,.17).rgb;
       sky=mix(sky,min(vec3(2.6),reflected*1.15+vec3(.08,.19,.24)),.49);
     }
     colour=mix(colour,sky,clamp(.082+fresnel*.76,0.,.92));
     float sun=max(0.,dot(R,normalize(vec3(-.56,.68,.49))));
     colour+=vec3(1.36,1.20,.83)*pow(sun,176.);
     float lacing=1.-smoothstep(.011,.066,abs(d-foamLine-.069*warp.y));
     float crest=1.-smoothstep(.003,.033,abs(d-.16-foamLine-.25*warp.x));
     float foam=(.77*lacing+.32*crest)*(.72+.62*glints);
     foam+=.29*(1.-smoothstep(.0,.16,abs(d)));
     colour=mix(colour,vec3(.98,1.16,1.19),clamp(foam*lod,0.,.9));
     // Moving lantern(s) leave broken gold trails. The same response carries
     // light through the transparent layer into the real PBR bed below.
     for(int i=0;i<4;i++){
       vec3 lamp=seaLights[i];
       vec2 delta=lamp.xy-seaWorld.xz+warp*.54;
       vec3 L=normalize(vec3(delta.x,.92,delta.y));
       float hit=pow(max(0.,dot(R,L)),19.);
       float glow=lamp.z*exp(-dot(delta,delta)*.38);
       float wave=sin(length(delta)*16.-t*3.8)*.5+.5;
       colour+=glow*vec3(1.,.53,.10)*(.47+hit*1.73+wave*.38);
     }
     float ring=length(footRipple.xy-seaWorld.xz);
     float wake=1.-smoothstep(.0,.065,abs(ring-.17-.74*footRipple.z+.14*warp.y));
     colour+=wake*(1.-smoothstep(.25,1.63,footRipple.z))*vec3(.35,.46,.44);
     colour+=remembered*.064*glints*vec3(1.,.74,.25);
   }
   float a=(.412+depth*.278+fresnel*.158)*smoothstep(-.08,.035,d);
   gl_FragColor=vec4(colour,clamp(a,.0,.95));
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`,ru=[[1.73,1.96,-6.93],[3.85,1.96,-6.84],[4.6,1.95,-6.44],[-2.91,1.96,-5.15],[-3.52,1.96,-4.72],[-4.06,1.96,-3.99],[6.33,1.94,-3.83],[5.75,1.93,-3.5],[-4.92,1.96,-2.63],[3.98,1.99,-1.18],[-.79,2.01,-.03],[8.67,1.93,1.98],[.55,1.97,2.83],[-8.05,1.94,3.54],[-7.57,1.97,4.61],[-4.8,1.97,7.02]];function Zv(i){const e=[],t=[],n=[];for(let l=0;l<=28;l++)for(let c=0;c<=6;c++){const u=(l/28-.5)*2.16,h=c/6,d=(.09+.91*h)*(1+.047*(l%2)),p=l%2*.064;e.push(Math.sin(u)*d,(.16+.22*Math.cos(u)+p)*Math.sin(.16+2.8*h),Math.cos(u)*d-.47);const g=(l%2?.93:.66)*(.78+.26*h);if(n.push(g,g*(.87-.23*Math.sin(4.2*h)),g*(.74-.26*Math.sin(4.2*h))),l&&c){const m=e.length/3-1,f=m-1,R=m-7,Z=R-1;t.push(Z,R,m,Z,m,f)}}const a=new ct;a.setAttribute("position",new Pe(e,3)),a.setAttribute("color",new Pe(n,3)),a.setIndex(t),a.computeVertexNormals();const o=new ni(a,new Ye({vertexColors:!0,roughness:.58}),ru.length);o.name="Seabreeze • sand fans";const A=new Rt;return ru.forEach(([l,c,u],h)=>{A.position.set(l,c-WA[1]-.01,u),A.rotation.set(.081*Math.sin(h*6.2),h*2.4,.151*Math.cos(h*3.5)),A.scale.setScalar(.092+.021*(h%4)),A.updateMatrix(),o.setMatrixAt(h,A.matrix),o.setColorAt(h,new Me([16764560,15253678,11517894,16764861][h%4]))}),o.receiveShadow=!0,o.position.z=Tt,i.add(o),o}function xv(i,e){const t=[],n=new Rt;function s(u,h,d,p,g=!1){const m=new N().subVectors(h,u);n.position.lerpVectors(u,h,.5),n.quaternion.setFromUnitVectors(new N(0,1,0),m.clone().normalize()),n.scale.set(d,m.length()*.66,d),n.updateMatrix(),t.push({matrix:n.matrix.clone(),color:p,bud:g})}const r=[[-2.23,-1.46],[1.51,-3.3],[1.68,-.93],[-4.17,.86],[-1.02,2.24],[4.22,-4.33],[-3.96,3.86],[-2.01,5.3],[-.46,5.89],[5.15,4.99],[3.97,-2.24]];for(const[u,[h,d]]of r.entries()){const p=e(h,d);if(p<.32)continue;const g=.1+.31*Wa(p,.04,1.77),m=new N(h,su-.094-.56*Wa(p,.015,2.31),d),f=[15032911,15178580,7509944,12737420][u%4];for(let R=-3;R<=3;R++){const Z=new N(.19*R*g,g*(.55-.055*Math.abs(R)),.084*Math.sin(R)*g);Z.applyAxisAngle(new N(0,1,0),u*1.68);const x=m.clone().add(Z);s(m,x,.087*g,f);for(const G of[-1,1]){const v=x.clone().addScaledVector(Z,.42);v.y=Math.min(su-.044,v.y+.09*g),v.x+=g*.077*G,s(x,v,.046*g,G===1?f:16627615,G===1)}}for(let R=0;R<8;R++)n.position.copy(m).add(new N(Math.sin(R*1.57)*g,.04,Math.cos(R*1.65)*g*.74)),n.scale.set(g*.39,g*(.2+.11*(R%3)),g*.36),n.updateMatrix(),t.push({matrix:n.matrix.clone(),color:[6593680,10074785,7911100][R%3]})}const a=Zv(i);ru.forEach(([u,h,d],p)=>{for(let g=0;g<3;g++){const m=p*1.36+g*.53+.45,f=.031+.008*((p+g)%4);n.position.set(u+.21*Math.cos(m),h-WA[1]-.024,d+.206*Math.sin(m)),n.rotation.set(.26,p+g,.15),n.scale.set(f,f*.78,f*1.28),n.updateMatrix(),t.push({matrix:n.matrix.clone(),color:[12166272,12889239,11514532,13088922][(p+g)%4]})}});const o=new ni(new qt(1,8,5),new Ye({roughness:.91}),t.length);o.name="Seabreeze • Reef garden",t.forEach((u,h)=>{o.setMatrixAt(h,u.matrix),o.setColorAt(h,new Me(u.color))}),o.position.z=Tt,i.add(o);const A=new Me(1.92,1.34,.42),l=new Me;let c=-1;return(u,h,d)=>{a.visible=h&&d>0,o.visible=h;const p=Math.round(u*40)/40;p!==c&&(c=p,t.forEach(({bud:g,color:m},f)=>{g&&o.setColorAt(f,l.setHex(m).lerp(A,p))}),o.instanceColor.needsUpdate=!0)}}function kv(i,e){const n=18.8/e,s=new Hn(18.8,18.8,e,e).rotateX(-Math.PI*.5),{array:r}=s.index,a=[];for(let o=0;o<e;o++)for(let A=0;A<e;A++){if(i((A+.5)*n-18.8*.5,(o+.5)*n-18.8*.5)<-.185-.78*n)continue;const l=(o*e+A)*6;for(let c=0;c<6;c++)a.push(r[l+c])}return s.setIndex(a),s.deleteAttribute("normal"),s.deleteAttribute("uv"),s}function Mv(i,e,t,n){const s=pv(),r=(p,g)=>(s[Math.min(_s-1,Math.max(0,Math.floor((g+10)*16)))*_s+Math.min(_s-1,Math.max(0,Math.floor((p+10)*16)))]-38)/60,a={tidalMap:{value:Tp(s,_s)},lagoonCells:{value:mv()},seaTime:t,seaQuality:{value:1},remembered:{value:0},seaRadiance:{value:null},atlasSize:{value:new N},seaOrigin:{value:Tt},seaLights:{value:Array.from({length:4},()=>new N)},footRipple:{value:new N(-100,0,2)}};rf(e,a,r),n&&rf(n,a,r,!0);const o=xv(i,r),A=[38,62,96].map(p=>kv(r,p)),l=new Ue(A[1],new Dt({uniforms:a,vertexShader:gv,fragmentShader:Rv,transparent:!0,depthWrite:!1}));l.name="Seabreeze • Waterline",l.position.set(0,su,Tt),l.renderOrder=2,i.add(l);let c=0,u=0,h=0,d=0;return{quality(p){const g={low:0,medium:1,high:2}[String(p).toLowerCase()]??1;a.seaQuality.value=g,l.geometry=A[g]},memory(p){c=nt.clamp(p/6,0,1)},lights(p){a.seaLights.value.forEach((g,m)=>{const f=p[m];g.set(f?.x??0,f?.z??0,f?.power??0)})},update(p,g){const m=g.x,f=g.z,R=a.remembered;if(R.value=p?nt.damp(R.value,c,1.6,p):c,l.visible=e.visible,o(R.value,l.visible&&Math.abs(f-Tt)<22&&Math.abs(m)<20,a.seaQuality.value),!l.visible)return;const Z=i.parent?.environment,x=Z?.mapping===go?Z:null;if(a.seaRadiance.value!==x){const v=a.atlasSize.value;x?v.set(1/x.image.width,1/x.image.height,Math.log2(x.image.height)-2):v.setScalar(0),a.seaRadiance.value=x}const G=a.footRipple.value;G.z+=p,d+=p,Math.abs(f-Tt)<9&&d>.46&&Math.hypot(m-u,f-h)>.41&&(d=0,u=m,h=f,r(m,f-Tt)>-.5&&G.set(m,f,0))}}}const vv=[{name:"Seal",island:1,at:[-2.03,-2.08],height:.36,yaw:2.44,swim:!0,route:[[-1.97,-1.3],[-1.64,-.38],[-1.45,.42],[-.53,1.4],[.45,1.99],[1.02,2.51],[1.42,2.95]]},{name:"Hermit crab",island:1,at:[3.64,3.13],height:.34,yaw:-1.08},{name:"Sea turtle",island:1,at:[1.06,-2.22],height:.335,yaw:-2.2,swim:!0,route:[[1.83,-2.31],[2.88,-1.91],[3.4,-1.67],[3.45,-1.54]]},{name:"Ember tortoise",island:2,at:[-3.04,-.05],height:.395,yaw:-2.63}],{clamp:br,damp:ba,smoothstep:Sr}=nt,af=i=>Math.atan2(Math.sin(i),Math.cos(i)),Sa=new N,Wl=new N,iA=new N,of=-.45;function Gv(i,e){return js(i,e)&&js(i+.29,e)&&js(i-.29,e)&&js(i,e+.29)&&js(i,e-.29)}function _v(i,e,t){const n=new up(new N,new N(0,-1,0)),s=new Pu(.972,1,48),r=new Hn(1,1),a=vv.map(({name:c,island:u,at:h,height:d,yaw:p,swim:g,route:m},f)=>{const R=e[f],Z=new Fn().setFromObject(R,!0),x=d/(Z.max.y-Z.min.y),[G,v]=yt(h,u),E=new at,y=Bn(G,v);let k=of;if(!g){const C=t[u];C.updateWorldMatrix(!0,!0),n.ray.origin.set(G,i.position.y+y+.56,v);const B=n.intersectObject(C,!0)[0];k=B?B.point.y-i.position.y:y}E.position.set(G,k,v),E.rotation.y=p,E.name=c,R.scale.setScalar(x),R.position.set(-(Z.max.x+Z.min.x)*.5*x,-Z.min.y*x-(g?.071:.009),-(Z.max.z+Z.min.z)*.5*x),R.traverse(C=>{C.isMesh&&(C.castShadow=C.receiveShadow=!0)}),E.add(R),i.add(E);const M=[];let b;if(g){b=new ri([h,...m].map(([C,B])=>new N(C,of,B+Tt)));for(let C=0;C<2;C++){const B=new Ue(s,new Bt({color:12713974,transparent:!0,opacity:0,depthWrite:!1,side:Ht}));B.position.copy(E.position),B.position.y+=.04,B.rotation.x=-Math.PI/2,M.push(B),i.add(B)}}else{const C=new Dt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.12,.06,.04,.37*(1.-smoothstep(.08,.5,length(p))));}"}),B=new Ue(r,C);B.scale.set((Z.max.x-Z.min.x)*x*1.22,(Z.max.z-Z.min.z)*x*1.12,1),B.position.y=.017,B.rotation.x=-Math.PI/2,E.add(B)}const w=An[u],S=[...w.points,...w.lamps,...w.lamps.map(vp),w.arch,w.friend,w.home].map(C=>yt(C,u)).filter(([C,B])=>Math.hypot(G-C,v-B)<1.24);return{name:c,island:u,model:R,pivot:E,reserved:S,x:G,y:k,z:v,ground:y,baseY:R.position.y,yaw:p,water:M,swim:g,height:d,course:b,trust:0,petAge:10,guide:-1,wait:0}});let o=0;function A(c){let u,h=1/0;for(const d of a){d.pivot.getWorldPosition(iA);const p=Math.hypot(c.x-iA.x,c.z-iA.z);p<h&&Math.abs(iA.y-c.y)<1.3&&p<(d.swim?1.64:1.26)&&(u=d,h=p)}return u}function l(c,u,h=[],d="high"){c>0&&(c=Math.min(.12,c),o+=c,a.forEach((p,g)=>{const{model:m,pivot:f,x:R,y:Z,z:x,baseY:G,ground:v,yaw:E,water:y,swim:k,course:M,island:b}=p,w=o+g*2.7,S=f.position,C=u.x-S.x,B=u.z-S.z,I=Math.hypot(C,B),q=br((h?.[b]||0)/(b===2?4:3),0,1);p.trust=ba(p.trust,q,2.1,c);const P=1-Sr(I,1.09,2.47+1.23*p.trust);p.petAge+=c;const W=1-Sr(p.petAge,.62,1.65),H=Math.max(0,Math.sin(br(p.petAge/.87,0,1)*Math.PI)),Q=Math.hypot(u.x-R,u.z-x),te=Math.atan2(C,B);let ae=E+.17*Math.sin(w*.83),Ee=P,ke=R,F=x;if(k){if(p.wait=Math.max(0,p.wait-c),p.guide<0&&!p.wait&&Q<2.21+.52*p.trust&&(p.guide=0),p.guide>=0){p.guide+=c*(1-W);const he=1.95+.65*p.trust,ze=g===0?8.6:6.4,Ce=(p.guide-he)/ze,Oe=Sr(Ce,0,1)*(1-Sr(Ce,1.17,2.17)),ie=Ce<1.08?1:-1;M.getPointAt(Oe,Sa),M.getPointAt(br(Oe+ie*.06,0,1),Wl),ke=Sa.x,F=Sa.z,ae=Math.atan2(Wl.x-Sa.x,Wl.z-Sa.z),Ee=P*(1-Sr(Ce,-.06,.07))+.08*P,Ce>=2.17&&(p.guide=-1,p.wait=4.4)}const X=(.045+.45*p.trust)*P*(p.guide<2.5?1:.35)+.11*W,oe=ke+.081*Math.sin(w*.78)+X*Math.sin(te),Ze=F+.057*Math.cos(w*.96)+X*Math.cos(te);Gv(oe,Ze-Tt)&&(ke=oe,F=Ze),S.x=ba(S.x,ke,3.62,c),S.z=ba(S.z,F,3.62,c),m.position.y=G+.018*Math.sin(w*1.96)+.073*H,y.forEach((he,ze)=>{if(he.visible=I<13&&(!ze||d==="high"||W>.05),!he.visible)return;const Ce=(w*.58+ze*.5)%1;(Ce<c*.58||!he.userData.active)&&(he.position.x=S.x,he.position.z=S.z,he.userData.active=!0),he.scale.setScalar(.215+(.29+.18*W)*Ce),he.material.opacity=(.29+.14*p.trust+.12*H)*Math.sin(Ce*Math.PI)})}else{const oe=(1-Sr(Q,.73,2.57))*br(Q-.6,-.22,p.trust*.244+.046+.08*W),Ze=Math.atan2(u.x-R,u.z-x),he=(g===1?.052:.023)*Math.sin(w*1.78)*(1-W);ke=R+oe*Math.sin(Ze)+he*Math.cos(E),F=x+oe*Math.cos(Ze)-he*Math.sin(E);for(const[ze,Ce]of p.reserved){const Oe=Math.hypot(ke-ze,F-Ce);Oe<.645&&Oe>0&&(ke=ze+(ke-ze)*.645/Oe,F=Ce+(F-Ce)*.645/Oe)}(b!==1||!js(ke,F-Tt))&&(S.x=ba(S.x,ke,3.1,c),S.z=ba(S.z,F,3.1,c)),S.y=Z+br(Bn(S.x,S.z)-v,-.07,.07),m.position.y=G+(g===1?.052:.012)*H}const z=ae+br(Math.max(W,Ee),0,1)*af(te-ae);f.rotation.y+=af(z-f.rotation.y)*(1-Math.exp(-c*(2.65+1.2*W))),m.rotation.x=.025*Math.sin(w*2.1)+P*.035*Math.sin(w*3.2)-.134*H+.058*W*Math.sin(9*p.petAge),m.rotation.z=.022*Math.cos(w*2.12)+W*.084*Math.sin(11*p.petAge)}))}return l.near=c=>A(c)?.name,l.pet=c=>{const u=A(c);if(!u)return;u.petAge=0;const h=u.pivot.getWorldPosition(new N);return h.y+=u.height*.48,h},l}const Ta=new N;function Jn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),A=Math.PI/4;Ta.copy(e),Ta[n]=0,Ta.normalize();const l=.5*a/(a+o),c=1-Ta.angleTo(i)/A;return Math.sign(Ta[t])===1?c*l:o/(a+o)+l+l*(1-c)}class JA extends ls{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const A=new N,l=new N,c=new N(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,g=new N,m=.5/a;for(let f=0,R=0;f<u.length;f+=3,R+=2)switch(A.fromArray(u,f),l.copy(A),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[f+0]=c.x*Math.sign(A.x)+l.x*r,u[f+1]=c.y*Math.sign(A.y)+l.y*r,u[f+2]=c.z*Math.sign(A.z)+l.z*r,h[f+0]=l.x,h[f+1]=l.y,h[f+2]=l.z,Math.floor(f/p)){case 0:g.set(1,0,0),d[R+0]=Jn(g,l,"z","y",r,n),d[R+1]=1-Jn(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),d[R+0]=1-Jn(g,l,"z","y",r,n),d[R+1]=1-Jn(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),d[R+0]=1-Jn(g,l,"x","z",r,e),d[R+1]=Jn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[R+0]=1-Jn(g,l,"x","z",r,e),d[R+1]=1-Jn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[R+0]=1-Jn(g,l,"x","y",r,e),d[R+1]=1-Jn(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),d[R+0]=Jn(g,l,"x","y",r,e),d[R+1]=1-Jn(g,l,"y","x",r,t);break}}static fromJSON(e){return new JA(e.width,e.height,e.depth,e.segments,e.radius)}}const Ev=["01_Tiny_Seal_2K.glb","02_Tiny_Hermit_Crab_2K.glb","03_Tiny_Sea_Turtle_2K.glb","04_Tiny_Ember_Tortoise_2K.glb","05_Coral_Entry_Arch_2K.glb","06_Basalt_Entry_Arch_2K.glb","07_Coral_Rest_Seat_2K.glb","08_Basalt_Rest_Seat_2K.glb","09_Coral_Reef_Cluster_2K.glb","10_Basalt_Mineral_Cluster_2K.glb","11_Home_Island_Refined_180k_4K.glb","Ember_Caldera_150k_4K_PBR.glb","Seabreeze_Atoll_120k_4K_Textured.glb"],yv=new Ye({color:10052930,roughness:.9}),wv=new Ye({color:12157528,roughness:.9}),nh=new Ye({color:8409142,roughness:.86}),Dp=new Ye({color:11830088,metalness:.24,roughness:.5}),bv=new Ye({color:8610884}),Np=new Bt({color:new Me(2.1,1.25,.44)}),ih=new qt(.084,12,8),Sv=new JA(2.26,.16,.465,2,.045),Cp=new Tn(.055,.078,.89,10),Tv=new Tn(.094,.094,.064,12);function is(i,e,t,n,s,r){const a=new Ue(e,t);return a.position.set(n,s,r),i.add(a),a}function Ip(i,e,t,n,s,r){const a=e.clone().lerp(t,.5);a.y-=n;const o=new ri([e,a,t]);is(i,new ai(o,14,.018,6,!1),bv,0,0,0);for(let A=1;A<=s;A++){const l=o.getPoint(A/(s+1));is(i,ih,r,l.x,l.y-.066,l.z).scale.setScalar(.74)}}function Vv(i,e,t){e.forEach((n,s)=>{is(i,Cp,nh,n.x,n.y-.38,n.z),is(i,Tv,Dp,n.x,n.y+.07,n.z),is(i,ih,t,n.x,n.y+.17,n.z),s&&Ip(i,e[s-1],n,.17,2,t)})}function Dv(i,e,t){const n=new at;i.add(n);const s=t-e,r=Math.ceil(s/.48);for(let o=0;o<r;o++){const A=e+(o+.5)*s/r;is(n,Sv,o%3===1?yv:wv,0,-.055,A)}for(const o of[-1,1]){const A=Math.ceil(s/2.7),l=Array.from({length:A+1},(c,u)=>new N(o*1.04,.83,e+s*u/A));Vv(n,l,Np),is(n,new ls(.15,.24,s),nh,o*.84,-.18,e+s/2)}const a=new Map;for(const o of n.children){o.updateMatrix(),a.has(o.material)||a.set(o.material,[]);const A=o.geometry;a.get(o.material).push((A.index?A.toNonIndexed():A.clone()).applyMatrix4(o.matrix))}n.clear();for(const[o,A]of a){const l=new Ue(Bi(A),o);l.receiveShadow=!0,n.add(l);for(const c of A)c.dispose()}return n}function Hl(i,e){if(!i||i.image.width<=e)return;const t=document.createElement("canvas");t.width=e,t.height=e,t.getContext("2d").drawImage(i.image,0,0,e,e),i.image=t,i.needsUpdate=!0}async function Nv(i){const e=[];e.far=[];async function t(s,r=!1){const a=(await i.loadAsync("./craft/"+(r?"far-":"")+Ev[s])).scene;a.traverse(o=>{if(!o.isMesh)return;const A=o.material,l=s<=3?512:s<10?1024:s===10?3072:2048;if(Hl(A.map,l),Hl(A.normalMap,l/2),Hl(A.roughnessMap,l/2),A.map&&(A.map.anisotropy=r?1:4),o.receiveShadow=!r,o.castShadow=!r,s===10||s===11){const c=o.geometry,u=c.attributes.position,h=s===10?0:2,d=h===2?-20:20;for(let m=0;m<u.count;m++)u.setY(m,u.getY(m)+Dr(h,d*u.getX(m),d*u.getZ(m))/20);u.needsUpdate=!0,c.computeBoundingSphere(),c.computeBoundingBox();const p=c.attributes.normal,g=new N;for(let m=0;m<u.count;m++){const f=u.getX(m)*d,R=u.getZ(m)*d;g.fromBufferAttribute(p,m),g.x-=g.y*(Dr(h,f+.05,R)-Dr(h,f-.05,R))*d*.5,g.z-=g.y*(Dr(h,f,R+.05)-Dr(h,f,R-.05))*d*.5,g.normalize(),p.setXYZ(m,g.x,g.y,g.z)}}}),r?e.far[[10,12,11].indexOf(s)]=a:e[s]=a}const n=[10,12,11,4,5,0,1,2,3,6,7,8,9];return await Promise.all([10,12,11].map(s=>t(s,!0)).concat(n.map(s=>t(s)))),e}function Cv(i,e){const[[t,n],[s,r]]=cs[e],[a,o]=_p(e),A=new at;i.add(A),A.position.set(t,a,n),A.rotation.y=Math.atan2(s-t,r-n);const l=Math.hypot(s-t,r-n),c=Dv(A,0,Math.hypot(l,o-a));c.rotation.x=-Math.atan2(o-a,l);const u=new at;A.add(u);for(let h=1;h<=6;h++)is(u,ih,Np,0,.15,l*h/7).scale.setScalar(2.4);return{bridge:c,plan:u}}function Iv(i,e){return i!==2?"none":e?"reward":"visit"}function Bv(i,e,t,n){const s=new at;i.add(s),s.position.y=e;const r={value:0};let a="none";const o=[t[10],t[12],t[11]];o.forEach((d,p)=>{s.add(d,t.far[p]),d.scale.setScalar(20),d.position.set(ha[p],-WA[p],Tt*p),d.rotation.y=p===2?Math.PI:0;const g=t.far[p];g.scale.copy(d.scale),g.rotation.copy(d.rotation),g.position.copy(d.position),g.visible=!1});function A(d,p,g,m,f=0,R=.025){const Z=t[d],x=new Fn().setFromObject(Z),G=m/(x.max.y-x.min.y);Z.scale.setScalar(G);const[v,E]=yt(g,p);Z.position.set(v,Bn(v,E)-x.min.y*G-R,E),Z.rotation.y=f,s.add(Z)}const l=_v(s,t,o),c=Mv(s,o[1],r,t.far[1]);A(4,1,An[1].arch,2.34,Math.PI,.095),A(5,2,An[2].arch,2.45,Math.PI+.34,.105),A(6,1,[-.36,-7.63],.71,-.25,.06),A(7,2,[3.68,4.12],.71,-1.27,.08),A(8,1,[5.05,-2.14],.63,.55,.07),A(9,2,[-6.46,2.03],.62,.95,.06),n.position.set(An[0].arch[0],e+Bn(...An[0].arch),An[0].arch[1]),n.rotation.y=1.76;const u=cs.map((d,p)=>Cv(s,p)),h=An.slice(0,2).map((d,p)=>{const g=d.gate,[m,f]=yt(g,p),R=new at;s.add(R),R.position.set(m,Bn(m,f),f);for(const Z of[-1,1])is(R,Cp,nh,Z*.94,.4,0);return Ip(R,new N(-.94,.76,0),new N(.94,.76,0),.25,4,Dp),R});return{home:o[0],water:c,root:s,near:d=>l.near?.(d),pet:d=>l.pet?.(d),get showReward(){return a==="reward"},terrace(d){s.rotation.z=d?.14:0,s.scale.z=d?.91:1,s.position.z=d?3.55:0,u.forEach(({bridge:p})=>p.parent.visible=!d),s.scale.y=d?1.23:1,s.position.y=e+(d?.35:0)},clearView(d,p){const g=d.x-p.x,m=d.z-p.z;for(const f of[n,t[4],t[5]]){if(f===t[5]&&a!=="visit"){f.visible=!1;continue}const R=f.position.x-p.x,Z=f.position.z-p.z,x=(R*g+Z*m)/(g*g+m*m||1);f.visible=!(x>.04&&x<1.21&&Math.hypot(R-x*g,Z-x*m)<1.95)}},tick(d,p,g,m,f){o.forEach((R,Z)=>{const x=!f&&Math.abs(p.z-Z*Tt)<(m==="high"?21:17);R.visible=x,t.far[Z].visible=!x});for(let R=6;R<=9;R++)t[R].visible=o[R%2?2:1].visible;r.value+=d,c.update(d,p),n.userData.pulse(r.value),l(d,p,g,m)},overview(d){d&&(n.visible=t[4].visible=!0,t[5].visible=a==="visit"),u.forEach(({bridge:p,plan:g})=>g.visible=d&&!p.visible)},update(d,p){a=Iv(d,p),t[5].visible=a==="visit",u.forEach(({bridge:g,plan:m},f)=>{g.visible=f<d,m.visible=!1}),h.forEach((g,m)=>g.visible=!p&&m===d)}}}function Fv(){const i=new at,e=new Map,t=new Ye({color:15388065,roughness:.94}),n=new Ye({color:16771266,roughness:.95}),s=new Ye({color:12880710,metalness:.28,roughness:.47}),r=new Ye({color:7439432,roughness:.9}),a=new Ye({color:9808464,roughness:.88}),o=new Bt({color:new Me(2.8,1.55,.45)}),A=new Bt({color:new Me(1.35,.78,.27)}),l=new qt(1,10,8);function c(g,m,f,R,Z,x=[1,1,1],G=0){const v=g.index?g.toNonIndexed():g.clone();v.scale(...x).rotateZ(G).translate(f,R,Z),e.has(m)||e.set(m,[]),e.get(m).push(v)}const u=(g,m,f,R,Z,x,G,v=0)=>c(l,g,m,f,R,[Z,x,G],v),h=(g,m,f,R,Z,x,G,v=.035)=>c(new JA(Z,x,G,2,v),g,m,f,R),d=(g,m,f,R)=>c(new Wn(g,m,10,48,Math.PI),f,0,1.26,R);d(.95,.185,t,0),d(1.09,.086,r,0),d(.8,.025,A,.055);for(const g of[-1,1]){const m=.95*g;h(t,m,.63,0,.34,1.4,.38,.085),h(n,m,.055,0,.59,.38,.57,.085),h(s,m,.28,0,.48,.065,.49,.02),h(n,m,1.245,0,.46,.18,.49,.05),h(s,m,1.122,0,.41,.052,.43,.018),h(A,g*.79,.62,.055,.04,1.29,.04,.015);for(const f of[-1,1])d(.945,.025,s,f*.178),h(s,m,.706,.19*f,.042,.83,.035,.01),u(s,m,.705,.203*f,.116,.152,.04),c(new ws(1),o,m,.705,.245*f,[.061,.104,.037]);for(let f=0;f<9;f++){const R=f%3;u(f%2?a:r,m+g*(.22+.078*R),.12+f%4*.05,.31-.09*f,.085,.17,.09,g*(.3+f*.09))}}for(const g of[-1,1]){const m=g===1?32:23;for(let f=0;f<m;f++){const R=f/m,Z=.28+R*1.27,x=.054*Math.sin(f*4.1),G=g*(1.065+x)*Math.cos(Z),v=1.26+(1.065+x)*Math.sin(Z);if(u(f%3?r:a,G,v,.103+.068*Math.sin(f*2.4),.112,.157,.102,g*(f%4)*.55),f%6===2){for(let E=0;E<5;E++)u(n,G+.05*Math.cos(1.257*E),v+.05*Math.sin(1.257*E),.244,.041,.044,.031);u(s,G,v,.264,.032,.032,.028)}}for(let f=0;f<2;f++)for(let R=0;R<(g===1?11:6)-f*3;R++){const Z=g*(.995-f*.225+.04*Math.sin(R)+.044*(R%2?1:-1));u(R%3?a:r,Z,1.79+.21*f-.074*R,.245,.063,.104,.04,R%2?-.68:.68)}}h(s,0,2.01,0,.039,.32,.04),c(new Wn(.174,.019,8,32),s,0,1.865,0),c(new ws(1),o,0,1.865,0,[.083,.143,.078]),c(new ws(1),o,0,1.865,0,[.13,.047,.058]);for(const[g,m]of e){i.add(new Ue(Bi(m),g));for(const f of m)f.dispose()}l.dispose();const p=new Bs(16760680,.72,2.35);return p.position.set(0,1.78,.24),i.add(p),i.userData.pulse=g=>{p.intensity=.69+.14*Math.sin(g*1.8)},i}const qv=i=>i+(i===1?" glow":" glows"),au=(i,e)=>Math.max(0,Math.ceil((i.lastLitAt+na[i.mode].life-e)/1e3));function ou(i){return i>=3600?Math.floor(i/3600)+"h "+Math.floor(i/60%60)+"m":Math.floor(i/60)+":"+String(i%60).padStart(2,"0")}function Af(i,e){const{id:t,island:n,players:s,lamps:r,level:a}=i,o=kn(t),A=t===n,l=s[t],c=s[o],u=At[a],h=u.points.length-l.collected.length,{lit:d,counts:p,tended:g,target:m}=YA(i,e),f=r.filter(q=>!d.includes(q)),R=m-r.filter(q=>q.sender===t).length,Z=m-r.filter(q=>q.sender===o).length,x=q=>d.filter(P=>P.island===q&&!P.growthGranted).sort((P,W)=>P.lastLitAt-W.lastLitAt)[0],G=x(t),v=x(o),E=q=>u.lamps.findIndex((P,W)=>!r.some(H=>H.island===q&&H.slot===W)),y=f.length?f.length+" lantern"+(f.length===1?"":"s")+" went out at "+[...new Set(f.map(q=>q.island+"’s"))].join(" & ")+" · Relight free · Replies saved":"",k=(q,P,W,H)=>({action:q,title:P,detail:W,slot:H,out:y}),M=q=>k("switch","Switch to "+o,q),b=q=>k("home","Return home as "+t,q),w=q=>h?k("collect",t+" · Gather all",q):k("wait","Wait for glows to refill",q),S=(q,P)=>q+" needs "+P+" more "+(P===1?"light":"lights")+" at "+kn(q)+"’s home.",C=f.find(q=>q.island===n);if(C)return k("relight",t+" · Relight "+(C.slot+1),"No glows needed. Completed replies stay saved.",C.slot);if(f.length)return A?k("visit",t+" · Visit "+o+"’s island","Relight the waiting lanterns for free."):b("Relight the waiting lanterns for free.");if(G&&(A||!R||l.balance<3)){const q="Tend "+o+"’s lantern at home for 1 glow.";return A?l.balance?k("renew",t+" · Tend "+(G.slot+1)+" at home","Tend "+(g[t]+1)+" of "+m+" · Spend 1 glow on "+o+"’s lantern.",G.slot):w(q):b(q)}if(v&&(!R||A||l.balance<3))return M(o+" still needs to tend "+(p[t]-g[o])+" of your lights at home.");if(!R)return M(S(o,Z));const B=E(o),I=S(t,R);return l.balance<3?A?!h&&c.balance>=3&&Z?M(S(o,Z)):w(p[t]===0&&!g[t]?"Gather "+u.capacity+" glows to place "+m+" and tend "+m+".":I):b("Gather "+qv(3-l.balance)+" to place another light at "+o+"’s."):A?k("visit",t+" · Visit "+o+"’s island",I+" Each costs 3 glows."):k("place",t+" · Place "+(B+1)+" at "+o+"’s home","Place a light for 3 glows. "+I,B)}const Wt=i=>document.getElementById(i),Uv=[["license-title",new URL(""+new URL("CormorantGaramond-OFL-pZYvpZaq.txt",import.meta.url).href,import.meta.url).href],["license-body",new URL(""+new URL("Manrope-OFL-DF84houS.txt",import.meta.url).href,import.meta.url).href]];function Pv(i,e){const t=At[i.level].target;return["A","B"].map(n=>{const s=n==="A"?"B":"A";let r=0,a=0;const o=Array.from({length:t},(A,l)=>{const c=i.lamps.find(d=>d.sender===n&&d.island===s&&d.slot===l),u=c?jt(c,i.clearedAt??e):"empty";if(!c)return{slot:l,phase:u};if(c.growthGranted&&a++,u==="ash")return{slot:l,phase:u,answered:c.growthGranted};r++;const h=au(c,i.clearedAt??e);return{slot:l,phase:u,answered:c.growthGranted,soon:h<=na[c.mode].life/6e3,left:h}});return{sender:n,recipient:s,n:t,lights:o,live:r,answers:a}})}function lf(){const i=Wt("short-clock").checked?"demo":"normal",e=Wt("resume-note");e.hidden=!0;try{const t=JSON.parse(localStorage.getItem(RA[i]));t&&At[t.level]&&(e.textContent="Continue · "+(t.phase==="finished"?"The Quiet Gate":At[t.level].name),e.hidden=!1)}catch{}}function zv(){for(const i of document.querySelectorAll(".ink symbol")){const e='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="black" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+i.innerHTML+"</svg>";document.documentElement.style.setProperty("--"+i.id,'url("data:image/svg+xml,'+encodeURIComponent(e)+'")')}}function Lv(){if(!Wt("duet")||Wt("duet").dataset.ready)return;Wt("duet").dataset.ready="1",zv();for(const[n,s]of Uv)Wt(n).href=s;const i=Wt("stage-menu"),e=Wt("preferences"),t=[i,e];for(const n of t)n.addEventListener("toggle",()=>{if(n.open){for(const s of t)s!==n&&(s.open=!1);n.querySelector(".paper").scrollTop=0}}),n.querySelector(".close-sheet").onclick=()=>{n.open=!1,n.querySelector("summary").focus({preventScroll:!0})};Wt("duet").onclick=()=>{i.open=!i.open},document.addEventListener("pointerdown",n=>{for(const s of t)s.open&&!s.contains(n.target)&&!Wt("duet").contains(n.target)&&(s.open=!1)},!0),document.addEventListener("keydown",n=>{if(n.code==="Escape")for(const s of t)s.open&&(s.open=!1,n.preventDefault(),n.stopImmediatePropagation(),s.querySelector("summary").focus({preventScroll:!0}))},!0),Wt("short-clock").addEventListener("change",lf),Wt("start-normal").addEventListener("click",()=>{e.open=!1}),Wt("find-glow").addEventListener("click",()=>{i.open=!1}),lf()}function Yl(i,e){const t=Wt(i);t.textContent!==e&&(t.textContent=e)}function cf(i,e,t,n){const s=[e.live,e.n,t.answers,n].join();if(i.dataset.key===s)return;i.dataset.key=s,i.classList.toggle("player-active",n);const r=document.createElement("b");r.textContent=e.sender;const a=document.createElement("span");for(const[o,A]of[["Place",e.live],["Tend",t.answers]]){const l=document.createElement("span");l.textContent=o+" "+A+"/"+e.n,l.classList.toggle("answered",A===e.n),a.append(l)}i.replaceChildren(r,a)}function uf(i,{sender:e,recipient:t,lights:n,n:s}){i.children.length!==s&&i.replaceChildren(...n.map(({slot:r})=>{const a=document.createElement("span");a.className="wick";const o=document.createElement("span");return o.textContent=r+1,a.append(o),a}));for(const r of n){const a=i.children[r.slot],o=r.phase==="empty"?"empty":r.phase==="ash"?"ash":r.answered?"answered":"waiting";a.dataset.light!==o&&(a.dataset.light=o),a.classList.toggle("dim",r.phase==="dim"),a.classList.toggle("soon",!!r.soon);const A=o==="waiting"?"waiting for "+t:o==="answered"?"tended by "+t:o==="ash"?r.answered?"out · reply saved":"out · relight free":"empty",l=e+" to "+t+" · "+(r.slot+1)+" · "+A+(r.left?" · "+ou(r.left)+" left":"");a.title!==l&&(a.title=l)}}let hf=-1,df,ff="",pf=0;function mf(i,e,t){if(!Wt("duet"))return;const n=Math.floor(e/1e3);if(df!==i||n!==hf){df=i,hf=n;const[o,A]=Pv(i,e);Yl("identity",i.id),Yl("island-name",At[i.level].name),Yl("where",i.id===i.island?"At home":i.island+"’s island"),cf(Wt("side-a"),o,A,i.id==="A"),cf(Wt("side-b"),A,o,i.id==="B"),uf(Wt("line-a"),o),uf(Wt("line-b"),A),Wt("duet").setAttribute("aria-label","A placed "+o.live+" and tended "+A.answers+". B placed "+A.live+" and tended "+o.answers+". Goal per player, "+o.n+" of each. Open journal."),Wt("stage-panel").classList.toggle("fading",[...o.lights,...A.lights].some(l=>l.soon))}if(!t)return;const s=Wt("stage-actions"),r=[i.id,i.island,i.level,t.action,t.slot,i.players[i.id].balance].join();ff!==r&&(ff=r,s.dataset.task=t.action,pf=performance.now()+7e3);const a=performance.now()>pf||t.action==="wait"||!!t.out;s.classList.toggle("explain",a)}const re=i=>document.getElementById(i),Rs=i=>Date.now()+i.offset,sA=(i,[e,t])=>Math.hypot(i.position.x-e,i.position.z-t);function Qv(i,e,t){return Ku.map(([n,s])=>{const r=new at;r.position.set(n,t+.06,s),i.add(r);const a=e.pad.clone(),o=e.ring.clone(),A=e.halo.clone(),l=e.ash.clone(),c=e.lantern.clone();a.visible=o.visible=A.visible=!0,a.scale.set(.64,1,.64),a.position.set(0,-.06,0),o.scale.setScalar(.73),o.position.set(0,.015,0),o.material=o.material.clone(),A.position.set(0,.025,0),A.material=A.material.clone(),a.material=a.material.clone(),a.material.color.set(10188369),a.material.roughness=.91,a.receiveShadow=!0,A.scale.setScalar(.83);const u=new Ue(new Wn(.375,.016,6,32),new Ye({color:13409125,roughness:.44,metalness:.39}));u.rotation.x=-Math.PI/2,u.position.y=.008,r.add(u),l.position.set(0,0,0);const h=[];c.traverse(p=>{!p.isMesh||!p.userData.luminous||(p.material=p.material.clone(),p.material.emissive.set(16756293),h.push(p.material))});const d=new Bs(16759906,0,2.2);return i.add(d),r.add(a,o,A,l,c),{group:r,ring:o,ash:l,lantern:c,light:d,halo:A,materials:h}})}function Ov(i){Lv();let e,t,n=!1,s=null,r=0,a=0,o="";const{actor:A,ground:l,scene:c,coins:u}=i,h=re("challenge");let d=!1,p=!1,g=!1,m=!1;async function f(F,z=!1){if(m||F===g||!e?.endingReward?.unlocked||i.busy()||F&&!z&&(!n||!i.nearGate()))return;d&&R(!1),m=!0,re("completed").inert=!0,i.stopWalk();const X=F&&!z;i.stand(),F&&i.signal("gate");const oe=()=>{m=!1,document.body.classList.remove("in-passage"),re("completed").inert=!1,re("view-controls").hidden=!g,re("skip-view").hidden=!0,re("back-view").hidden=!1};if(F&&!await i.endingReady()){oe(),e.phase==="finished"&&(n=!0,H()),i.say("The view could not load. Try again from Island trail.",6);return}document.body.classList.add("in-passage"),re("view-controls").hidden=!X||!i.ambientMotion(),re("skip-view").hidden=!1,re("back-view").hidden=!0,i.transition(X,()=>{i.setView(F),g=F,document.body.classList.toggle("cloudrest",F),F&&(e.endingReward.lastVisitedAt=Rs(e),e.endingReward.revealSeen=!0,E()),H()},oe)}re("map-view").onclick=()=>f(!0,!0),re("revisit").onclick=()=>f(!0,!0),re("end-swap").onclick=()=>{e.phase!=="finished"||m||g||(e.id=kn(e.id),e.island=e.id,i.enter(e),E(),H())},re("enter-view").onclick=()=>i.nearGate()?f(!0):i.toGrove(),re("back-view").onclick=()=>f(!1),re("skip-view").onclick=i.skip;function R(F){if(!m){S(),d=F,i.showMap(F);for(const z of u)z.layers.set(F?1:0);re("stage-menu").open=!1,h.classList.toggle("overview",F),re("trail-map").hidden=!F,F&&(Ee=-100),re("trail-toggle").textContent=F?"Back to island":"Island trail"}}const Z=At.map((F,z)=>{const X=document.createElement("button");return X.onclick=()=>{z>e.level||(R(!1),i.walk(yt(F.center,z),()=>i.say(F.name,2)))},re("trail-map").append(X),X});re("trail-toggle").onclick=()=>R(!d),window.addEventListener("keydown",F=>{if(m&&F.key==="Escape"){i.skip();return}g&&F.key==="Escape"&&f(!1),d&&F.key==="Escape"&&R(!1)});const x=Ku.map((F,z)=>{const X=document.createElement("button");return X.onclick=()=>B(z),re("circles").append(X),X}),G=x.map((F,z)=>{const X=document.createElement("span");return X.className="spot-number",X.hidden=!0,X.setAttribute("aria-hidden","true"),X.textContent=z+1,h.append(X),X}),v=u.map((F,z)=>{const X=document.createElement("button");return X.className="pin glow",X.textContent="✧",X.setAttribute("aria-label","Gather glow "+(z+1)),X.dataset.label="Gather",X.onclick=()=>w(z),h.append(X),X});function E(){try{localStorage.setItem(RA[e.mode],JSON.stringify(e))}catch{re("save-error").hidden=!1}}function y(){if(e||!i.ready())return;const F=re("short-clock").checked?"demo":"normal";try{const z=RA[F],X=localStorage.getItem(z),oe=JSON.parse(X);if(X)try{localStorage.getItem(z+"-before-craft")||localStorage.setItem(z+"-before-craft",X)}catch{}e=UM(F,oe,oe?null:i.previous(F),i.previousView(),Date.now())}catch{re("challenge-error").hidden=!1;return}re("advance").hidden=F==="normal",re("light-life").textContent=F==="normal"?"48 hours":"3 minutes",re("mode-label").textContent=F==="normal"?"48-hour light":"3-minute demo",ae(),document.body.classList.add("on-trail"),h.hidden=!1,i.enter(e),a=tf(e,Rs(e)),E(),H()}function k(F){if(!M())return;F.type!=="collect"&&S();const z=nf(e,F,Rs(e));if(e=z.state,E(),z.ok){if(["place","renew","relight"].includes(F.type)&&(s=F.slot,i.animate(F.type==="relight"?"renew":F.type,yt(At[e.level].lamps[s],e.level))),F.type==="collect"&&i.collect(u[F.index].position),F.type==="travel"&&i.signal("visit"),["switch","travel"].includes(F.type)){m=!0,re("stage-actions").inert=!0,i.stopWalk(),i.transition(!1,()=>{i.enter(e),H()},()=>{m=!1,re("stage-actions").inert=!1});return}F.type==="retry"&&i.enter(e),e.phase==="cleared"&&(i.signal(e.level===2?"finish":"bridge"),i.burst(A.position.clone().add(new N(0,1,0))),re("stage-menu").open=!1)}i.say(e.phase==="playing"?z.message:"",1.6),H()}const M=()=>!g&&!m&&e.phase==="playing"&&!i.busy()&&!d,b=F=>e.lamps.find(z=>z.slot===F&&z.island===e.island);function w(F){S();const z=At[e.level].points[F];!M()||!z||!u[F].visible||i.walk(yt(z,e.level),()=>k({type:"collect",index:F}))}function S(){p&&(p=!1,i.stopWalk(),H())}function C(){if(!M()||e.id!==e.island)return;const F=I();if(!F){p=!1,H();return}p=!0,H();const z=F.i;i.walk(yt(At[e.level].points[z],e.level),()=>{p&&(k({type:"collect",index:z}),C())})}function B(F){if(!M()||x[F].disabled||x[F].hidden)return;S();const z=e.id===e.island,X=b(F),oe=X&&jt(X,Rs(e)),he={type:X&&(oe==="ash"||oe==="dim"&&(!z||X.growthGranted))?"relight":z?"renew":"place",slot:F,lampId:X?.id},ze=vp(At[e.level].lamps[F]);i.walk(yt(ze,e.level),()=>k(he))}function I(){return At[e.level].points.map((F,z)=>({i:z,d:sA(A,yt(F,e.level))})).filter(({i:F})=>u[F].visible).sort((F,z)=>F.d-z.d)[0]}function q(){if(n&&i.nearGate())return f(!0);if(S(),!M())return;const F=I();if(F?.d<.95)return k({type:"collect",index:F.i});const z=At[e.level].lamps.map((X,oe)=>({i:oe,d:sA(A,yt(X,e.level))})).filter(({i:X,d:oe})=>oe<1.15&&!x[X].disabled&&!x[X].hidden).sort((X,oe)=>X.d-oe.d)[0];if(z)return B(z.i);if(sA(A,yt(At[e.level].arch,e.level))<1)return k({type:"travel"});i.social()||i.say("Move closer to a glow, a circle or the arch.",2)}re("gather").onclick=()=>p?S():C(),re("cross").onclick=()=>{S(),M()&&i.walk(yt(At[e.level].arch,e.level),()=>k({type:"travel"}))},re("swap").onclick=()=>k({type:"switch"}),re("retry").onclick=()=>{M()&&confirm("Restart this stage? Keep all shared growth and completed stages.")&&(re("stage-menu").open=!1,k({type:"retry"}))},re("advance").onclick=()=>{!M()||e.mode!=="demo"||(e.offset+=At[e.level].refillMs,Q(),E(),H())},re("stage-motion").onclick=i.motion,re("stage-bloom").onclick=i.bloom,re("view-grove").onclick=()=>{n=!0,H(),i.toGrove()},re("recap").onclick=()=>{R(!1),n=!1,H()},re("replay").onclick=()=>{confirm("Play all three stages again? Your shared growth will stay.")&&(e=LM(e,Date.now()),n=!1,E(),i.enter(e),H())},re("start-normal").onclick=y,re("short-clock").onchange=()=>{re("clock-note").textContent=re("short-clock").checked?"Demo · 3 minutes per lantern":"48 hours per lantern",re("challenge-error").hidden=!0},window.addEventListener("storage",F=>{e&&F.key===RA[e.mode]&&location.reload()});function P(F){const z=Af(e,F);p&&(z.title="Gathering · "+e.players[e.id].balance+" / "+At[e.level].capacity+" glows",z.detail="Following the sparks home. Stop anytime.");const X=i.busy();X?re("stage-actions").setAttribute("aria-busy","true"):re("stage-actions").removeAttribute("aria-busy");const oe=x[z.slot]??{visit:re("cross"),home:re("cross"),collect:re("gather"),switch:re("swap")}[z.action];for(const he of re("stage-actions").querySelectorAll("button"))he.classList.toggle("next",!X&&!p&&he===oe),X&&(he.disabled=!0);const Ze=(he,ze)=>{re(he).textContent!==ze&&(re(he).textContent=ze)};Ze("hint",X?i.placing()?"Placing your lantern…":"Tending the lantern…":z.title),Ze("why",X?"":z.detail),re("outage").hidden=!z.out,Ze("outage",z.out)}function W(F){mf(e,F,Af(e,F));const X="Refill "+Math.max(0,Math.ceil((e.refillAt-F)/1e3))+"s";re("refill").textContent!==X&&(re("refill").textContent=X);let oe=null;for(const he of e.lamps)jt(he,F)!=="ash"&&(!oe||he.lastLitAt<oe.lastLitAt)&&(oe=he);const Ze=re("expiry");if(Ze.hidden=!oe,oe){const he=au(oe,F),ze=oe.island+"’s home · Lantern "+(oe.slot+1)+" goes out in "+ou(he);Ze.textContent!==ze&&(Ze.textContent=ze),Ze.classList.toggle("soon",he<=30)}re("stage-menu").open&&(re("lamp-times").textContent=e.lamps.map(he=>{const ze=Math.ceil(wA(he,F)*100);return he.island+"’s home · Lantern "+(he.slot+1)+" · "+(ze?(he.growthGranted?"Tended":"Waiting")+" · "+ze+"% · "+ou(au(he,F))+" left":"Out · Relight free"+(he.growthGranted?" · Reply saved":""))}).join(`
`))}function H(){i.remember(e);const{id:F,island:z,level:X,players:oe,phase:Ze}=e,he=At[X],ze=F===z,Ce=oe[F],Oe=Rs(e),{lit:ie,counts:me,tended:Re,target:D}=YA(e,Oe),Ae=ie.length;a=Ae,o=e.lamps.map(_=>jt(_,Oe)).join();const xe=Ze==="playing",ce=Ze==="finished";re("map-view").hidden=!e.endingReward?.unlocked,re("trail-toggle").hidden=!xe&&!(ce&&n),Z.forEach((_,U)=>{_.disabled=U>X,_.textContent=At[U].name+(U>X?" · Locked":U<X||ce?" ✓":" · Active")}),t.forEach((_,U)=>{if(_.group.visible=!1,!he.lamps[U])return;const[J,ee]=yt(he.lamps[U],X);_.group.position.set(J,i.floorAt(J,ee)+.06,ee)}),re("stage-panel").hidden=!xe,re("stage-actions").hidden=!xe,re("stage-menu").hidden=!xe,re("stage-clear").hidden=Ze!=="cleared",re("completed").hidden=!ce||n,re("recap").hidden=!ce||!n,re("advance").textContent="Advance time · "+he.refillMs/1e3+"s",re("stage-name").textContent=he.name+" · "+(X+1)+" / 3",re("live-count").textContent="Lit · "+Ae+" / "+2*D;const ne=[];for(const _ of["A","B"]){for(let ee=0;ee<D;ee++){const j=document.createElement("i");_==="B"&&ee===0&&j.classList.add("second-resident"),ee<me[kn(_)]&&j.classList.add("lit"),ee<Re[_]&&j.classList.add("tended"),ne.push(j)}const U=me[_]===D&&Re[_]===D,J=re("tend-"+_);J.textContent=_+" · Place "+me[_]+"/"+D+" · Tend "+Re[_]+"/"+D+(U?" ✓":""),J.classList.toggle("done",U)}re("segments").replaceChildren(...ne),re("location").textContent="Resident "+F+" · "+(ze?"Your island":z+"’s island"),re("balance").textContent=Ce.balance,re("balance").nextElementSibling.textContent="/ "+he.capacity+" glows",re("growth").textContent=e.growth,re("objective").hidden=!xe,re("chapter").textContent=X===2?"Open the Quiet Gate":"Open the bridge to "+At[X+1].name,re("goal").textContent="Each of you must place "+D+" lanterns and tend all "+D+" at home.",re("glow-status").hidden=!0,re("swap").disabled=re("cross").disabled=!1,re("swap").textContent="Switch to "+kn(F),re("cross").textContent=ze?"Visit":"Return home",re("gather").hidden=!ze,re("stage-growth").textContent=e.growth+" shared growth",u.forEach((_,U)=>{const J=he.points[U];if(_.visible=xe&&ze&&!!J&&!Ce.collected.includes(U)&&Ce.balance<he.capacity,J){const[ee,j]=yt(J,X);_.position.set(ee,i.floorAt(ee,j)+.5,j)}v[U].hidden=!0,J&&(v[U].dataset.label="Gather +"+Math.min(he.pickupAmount,he.capacity-Ce.balance))});const V=Math.min(he.capacity-Ce.balance,u.reduce((_,U,J)=>_+(U.visible?he.pickupAmount:0),0));re("find-glow").hidden=V<=0||p,re("find-glow").textContent="✧ Find a glow · "+V+" left",re("gather").disabled=V<=0,re("gather").textContent=p?"Stop":Ce.balance>=he.capacity?"Full · "+Ce.balance:"Gather all",x.forEach((_,U)=>{if(!he.lamps[U]){_.hidden=_.disabled=!0;return}const J=b(U),ee=J&&jt(J,Oe),j=J&&ee!=="ash",ve=J&&(ee==="ash"||ee==="dim"&&(!ze||J.growthGranted)),pe=ve?"Relight ":ze?"Tend ":j?"Lit ":"Place ";if(_.hidden=!ve&&ze&&(!J||J.growthGranted),_.disabled=ve?!1:ze?!j||J.growthGranted||!Ce.balance:!!J||Ce.balance<3,_.textContent=pe+(U+1),X>0){const Ne=document.createElement("small");Ne.textContent=he.names[U],_.append(Ne)}_.setAttribute("aria-label",pe+(U+1)),_.title=ve?"Relight this lantern for free · replies stay saved":ze?"Extend a received light · 1 glow":j?"Already lit":"Add one light · 3 glows"}),re("circles").hidden=x.every(_=>_.hidden),re("stage-actions").classList.toggle("with-slots",!re("circles").hidden),xe||mf(e,Oe),xe&&(P(Oe),W(Oe)),re("stage-clear").textContent=X===2?"The Quiet Gate awaits.":"The bridge to "+At[X+1].name+" is lit.",ce&&(re("end-swap").textContent="Switch to "+kn(e.id),re("revisit").hidden=!e.endingReward?.lastVisitedAt,re("history").replaceChildren(...e.results.map(({level:_,live:U,seconds:J})=>{const ee=document.createElement("p");return ee.textContent=At[_].name+"  ·  "+U+" lights  ·  "+Math.floor(J/60)+"m "+J%60+"s",ee})),re("total-growth").textContent=e.growth+" shared growth · All three islands connected.")}function Q(){const F=Rs(e),z=a-tf(e,F),X=th(e,F);if(X!==e){const oe=e.phase==="cleared";e=X,E(),oe&&(i.enter(e,e.phase==="playing"),e.phase==="playing"&&i.say("Follow the lights to "+At[e.level].name+".",5)),H()}else(z||o!==e.lamps.map(oe=>jt(oe,F)).join())&&H();e.phase==="playing"&&(z>0&&i.signal("ash"),z>0&&i.say(z+(z===1?" lantern went out.":" lanterns went out.")+" Relight for free. Completed replies stay saved.",5),W(F))}function te(F,z){if(g){t.forEach(Re=>{Re.group.visible=!1,Re.light.intensity=0}),u.forEach(Re=>Re.visible=!1);return}const X=i.nearGate(),oe=n&&e.phase==="finished";if(re("enter-view").hidden=!oe||d,oe){const Re=X?"Enter the view":i.walking()?"Walking to the gate…":"Walk to the Quiet Gate";re("enter-view").textContent!==Re&&(re("enter-view").textContent=Re),re("enter-view").disabled=m||!X&&i.walking()}p&&!i.walking()&&S(),z-r>120&&(r=z,Q()),!i.busy()&&re("stage-actions").hasAttribute("aria-busy")&&H();const Ze=e.clearedAt??Rs(e),he=e.id===e.island;if(t.forEach(({group:Re,lantern:D,ring:Ae,ash:xe,light:ce,halo:ne,materials:V},_)=>{const U=b(_),J=U?wA(U,Ze):0;Re.visible=!!At[e.level].lamps[_]&&(!!U||!he),D.visible=!!U&&!(i.placing()&&s===_),xe.visible=!1;const ee=U?.growthGranted,j=i.ambientMotion()?Math.sin(z*.0024+_):0,ve=J*(ee?1.09:.81+.09*j);Ae.material.color.set(J?ee?16763748:16772553:13153678),ne.material.opacity=ve*.32,ce.position.copy(Re.position),ce.position.y+=.415,ce.intensity=Re.visible&&!d?ve*.65:0;for(const pe of V)pe.emissiveIntensity=ve*(pe.transparent?.47:2.1)}),i.reflections(t),re("trail-toggle").disabled=i.busy()||m,z-Ee<33)return;d&&(F.updateMatrixWorld(),Z.forEach((Re,D)=>{const[Ae,xe]=yt([0,0],D),ce=new N(Ae,l,xe).project(F);Re.style.left=(ce.x+1)*50+"%",Re.style.top=(1-ce.y)*50+"%"}));const ze=Ii(A.position.z),Ce=Math.abs(A.position.z-ze*Tt)>8.5,Oe=ze!==e.level||Ce&&A.position.z<2*Tt,ie=e.level===2&&e.phase==="playing"&&sA(A,yt(At[2].arch,2))<1;re("trail-location").hidden=!Oe&&!ie;const me=Ce?"Light bridge":At[ze].name;re("trail-location").textContent=ie?he?"E · Visit friend":"E · Return home":me+(e.phase==="playing"?"  ·  Goal on "+At[e.level].name:""),Z.forEach((Re,D)=>Re.classList.toggle("here",D===ze)),Ee=z,G.forEach((Re,D)=>{if(Re.hidden=!0,d||m||e.phase!=="playing"||x[D].hidden||!he&&t[D].lantern.visible||!he&&i.placing()&&s===D)return;const Ae=t[D].group.position.clone();Ae.y+=he?.91:.55,Ae.project(F),!(Ae.z>1||Ae.z<-1||Math.abs(Ae.x)>.95||Math.abs(Ae.y)>.75)&&(Re.style.left=(Ae.x+1)*50+"%",Re.style.top=(1-Ae.y)*50+"%",Re.hidden=!1)}),u.forEach((Re,D)=>{if(d||m||!Re.visible){v[D].hidden=!0;return}const Ae=Re.position.clone().project(F),xe=.41/(F.aspect*4.1),ce=Math.abs(Ae.x)<xe&&Ae.y>-.41&&Ae.y<.23;v[D].hidden=ce||Ae.z>1||Ae.z<-1||Math.abs(Ae.x)>.95||Math.abs(Ae.y)>.8,v[D].style.left=(Ae.x+1)*50+"%",v[D].style.top=(1-Ae.y)*50+"%"})}function ae(){if(!t){t=Qv(c,i.assets(),l);for(const F of t)F.group.visible=!1}}let Ee=0;function ke(F){if(!M())return;const z=nf(e,{type:"echo",notes:F},Rs(e));z.ok&&(e=z.state,E(),i.remember(e))}return{prepare:ae,record:ke,frame:te,interact:q,cancelHarvest:S,get unlocked(){return!!e?.endingReward?.unlocked},get active(){return!!e},get level(){return e.level},get finished(){return e?.phase==="finished"},get locked(){return m||!g&&(d||e?.phase==="cleared"||e?.phase==="finished"&&!n)}}}function Wv(i){i.traverse(e=>{if(!e.isMesh)return;const t=e.material;t.metalness=0,t.roughnessMap=null,t.roughness=.94,t.normalScale.multiplyScalar(.52)})}function Hv(i,e){i.traverse(t=>{if(!t.isMesh)return;const n=t.material;n.map.anisotropy=nt.clamp(e,1,8),n.map.needsUpdate=!0,n.onBeforeCompile=s=>{s.vertexShader=`varying vec3 lawnPosition;
`+s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
lawnPosition = (modelMatrix * vec4(transformed, 1.)).xyz;`),s.fragmentShader=`varying vec3 lawnPosition;
`+s.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
   `)}})}class Yv extends lr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $v(t)}),this.register(function(t){return new eG(t)}),this.register(function(t){return new lG(t)}),this.register(function(t){return new cG(t)}),this.register(function(t){return new uG(t)}),this.register(function(t){return new nG(t)}),this.register(function(t){return new iG(t)}),this.register(function(t){return new sG(t)}),this.register(function(t){return new rG(t)}),this.register(function(t){return new Kv(t)}),this.register(function(t){return new aG(t)}),this.register(function(t){return new tG(t)}),this.register(function(t){return new AG(t)}),this.register(function(t){return new oG(t)}),this.register(function(t){return new Jv(t)}),this.register(function(t){return new hG(t)}),this.register(function(t){return new dG(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=Oa.extractUrlBase(e);a=Oa.resolveURL(l,this.path)}else a=Oa.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},A=new PA(this.manager);A.setPath(this.path),A.setResponseType("arraybuffer"),A.setRequestHeader(this.requestHeader),A.setWithCredentials(this.withCredentials),A.load(e,function(l){try{r.parse(l,a,function(c){t(c),r.manager.itemEnd(e)},o)}catch(c){o(c)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},A=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(A.decode(new Uint8Array(e,0,4))===Bp){try{a[ft.KHR_BINARY_GLTF]=new fG(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(A.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new yG(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){const u=this.pluginCallbacks[c](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let c=0;c<r.extensionsUsed.length;++c){const u=r.extensionsUsed[c],h=r.extensionsRequired||[];switch(u){case ft.KHR_MATERIALS_UNLIT:a[u]=new jv;break;case ft.KHR_DRACO_MESH_COMPRESSION:a[u]=new pG(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:a[u]=new mG;break;case ft.KHR_MESH_QUANTIZATION:a[u]=new gG;break;default:h.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function Xv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Jv{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,A=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const c=new Me(16777215);A.color!==void 0&&c.setRGB(A.color[0],A.color[1],A.color[2],vn);const u=A.range!==void 0?A.range:0;switch(A.type){case"directional":l=new Ou(c),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Bs(c),l.distance=u;break;case"spot":l=new Fg(c),l.distance=u,A.spot=A.spot||{},A.spot.innerConeAngle=A.spot.innerConeAngle!==void 0?A.spot.innerConeAngle:0,A.spot.outerConeAngle=A.spot.outerConeAngle!==void 0?A.spot.outerConeAngle:Math.PI/4,l.angle=A.spot.outerConeAngle,l.penumbra=1-A.spot.innerConeAngle/A.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+A.type)}return l.position.set(0,0,0),Gi(l,A),A.intensity!==void 0&&(l.intensity=A.intensity),l.name=t.createUniqueName(A.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(A){return n._getNodeRef(t.cache,o,A)})}}class jv{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(e,t,n){const s=[];e.color=new Me(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],vn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,en))}return Promise.all(s)}}class Kv{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class $v{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(o,o)}return Promise.all(r)}}class eG{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class tG{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class nG{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],vn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,en)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class iG{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class sG{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(o[0],o[1],o[2],vn),Promise.all(r)}}class rG{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class aG{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(o[0],o[1],o[2],vn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,en)),Promise.all(r)}}class oG{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class AG{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class lG{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class cG{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let A=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(A=l)}return n.loadTextureImage(e,a.source,A)}}class uG{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let A=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(A=l)}return n.loadTextureImage(e,a.source,A)}}class hG{constructor(e){this.name=ft.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const A=s.byteOffset||0,l=s.byteLength||0,c=s.count,u=s.byteStride,h=new Uint8Array(o,A,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(c,u,h,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(c*u);return a.decodeGltfBuffer(new Uint8Array(d),c,u,h,s.mode,s.filter),d})})}else return null}}class dG{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==jn.TRIANGLES&&l.mode!==jn.TRIANGLE_STRIP&&l.mode!==jn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],A={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(c=>(A[l]=c,A[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const c=l.pop(),u=c.isGroup?c.children:[c],h=l[0].count,d=[];for(const p of u){const g=new tt,m=new N,f=new In,R=new N(1,1,1),Z=new ni(p.geometry,p.material,h);for(let x=0;x<h;x++)A.TRANSLATION&&m.fromBufferAttribute(A.TRANSLATION,x),A.ROTATION&&f.fromBufferAttribute(A.ROTATION,x),A.SCALE&&R.fromBufferAttribute(A.SCALE,x),Z.setMatrixAt(x,g.compose(m,f,R));for(const x in A)if(x==="_COLOR_0"){const G=A[x];Z.instanceColor=new Ci(G.array,G.itemSize,G.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&p.geometry.setAttribute(x,A[x]);Rt.prototype.copy.call(Z,p),this.parser.assignFinalMaterial(Z),d.push(Z)}return c.isGroup?(c.clear(),c.add(...d),c):d[0]}))}}const Bp="glTF",Va=12,gf={JSON:1313821514,BIN:5130562};class fG{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Va),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Bp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Va,r=new DataView(e,Va);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const A=r.getUint32(a,!0);if(a+=4,A===gf.JSON){const l=new Uint8Array(e,Va+a,o);this.content=n.decode(l)}else if(A===gf.BIN){const l=Va+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class pG{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},A={},l={};for(const c in a){const u=Au[c]||c.toLowerCase();o[u]=a[c]}for(const c in e.attributes){const u=Au[c]||c.toLowerCase();if(a[c]!==void 0){const h=n.accessors[e.attributes[c]],d=Or[h.componentType];l[u]=d.name,A[u]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(c){return new Promise(function(u,h){s.decodeDracoFile(c,function(d){for(const p in d.attributes){const g=d.attributes[p],m=A[p];m!==void 0&&(g.normalized=m)}u(d)},o,l,vn,h)})})}}class mG{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class gG{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}}class Fp extends ko{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=o*2,l=o*3,c=s-t,u=(n-t)/c,h=u*u,d=h*u,p=e*l,g=p-l,m=-2*d+3*h,f=d-h,R=1-m,Z=f-h+u;for(let x=0;x!==o;x++){const G=a[g+x+o],v=a[g+x+A]*c,E=a[p+x+o],y=a[p+x]*c;r[x]=R*G+Z*v+m*E+f*y}return r}}const RG=new In;class ZG extends Fp{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return RG.fromArray(r).normalize().toArray(r),r}}const jn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Or={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Rf={9728:tn,9729:Vt,9984:wf,9985:uA,9986:Na,9987:fi},Zf={33071:$n,33648:Ka,10497:as},Xl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Au={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},xG={CUBICSPLINE:void 0,LINEAR:no,STEP:to},Jl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function kG(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ye({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:rs})),i.DefaultMaterial}function Ys(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function MG(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,c=e.length;l<c;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],A=[];for(let l=0,c=e.length;l<c;l++){const u=e[l];if(n){const h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(h)}if(s){const h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(h)}if(r){const h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;A.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(A)]).then(function(l){const c=l[0],u=l[1],h=l[2];return n&&(i.morphAttributes.position=c),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function vG(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function GG(i){let e;const t=i.extensions&&i.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+jl(t.attributes):e=i.indices+":"+jl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+jl(i.targets[n]);return e}function jl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function lu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _G(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const EG=new tt;class yG{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Xv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const A=o.match(/Version\/(\d+)/);s=n&&A?parseInt(A[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Lu(this.options.manager):this.textureLoader=new Pg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new PA(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ys(r,o,s),Gi(o,s),Promise.all(n._invokeAll(function(A){return A.afterRoot&&A.afterRoot(o)})).then(function(){for(const A of o.scenes)A.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,A=a.length;o<A;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const A=this.associations.get(a);A!=null&&this.associations.set(o,A);for(const[l,c]of a.children.entries())r(c,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Oa.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Xl[s.type],o=Or[s.componentType],A=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Yt(l,a,A))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],A=Xl[s.type],l=Or[s.componentType],c=l.BYTES_PER_ELEMENT,u=c*A,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let g,m;if(d&&d!==u){const f=Math.floor(h/d),R="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count;let Z=t.cache.get(R);Z||(g=new l(o,f*d,s.count*d/c),Z=new I0(g,d/c),t.cache.add(R,Z)),m=new Du(Z,A,h%d/c,p)}else o===null?g=new l(s.count*A):g=new l(o,h,s.count*A),m=new Yt(g,A,p);if(s.sparse!==void 0){const f=Xl.SCALAR,R=Or[s.sparse.indices.componentType],Z=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,G=new R(a[1],Z,s.sparse.count*f),v=new l(a[2],x,s.sparse.count*A);o!==null&&(m=new Yt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,y=G.length;E<y;E++){const k=G[E];if(m.setX(k,v[E*A]),A>=2&&m.setY(k,v[E*A+1]),A>=3&&m.setZ(k,v[E*A+2]),A>=4&&m.setW(k,v[E*A+3]),A>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const A=n.manager.getHandler(a.uri);A!==null&&(o=A)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],A=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[A])return this.textureCache[A];const l=this.loadImageSource(t,n).then(function(c){c.flipY=!1,c.name=a.name||o.name||"",c.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(c.name=o.uri);const h=(r.samplers||{})[a.sampler]||{};return c.magFilter=Rf[h.magFilter]||Vt,c.minFilter=Rf[h.minFilter]||fi,c.wrapS=Zf[h.wrapS]||as,c.wrapT=Zf[h.wrapT]||as,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==tn&&c.minFilter!==Vt,s.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[A]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=s.images[e],o=self.URL||self.webkitURL;let A=a.uri||"",l=!1;if(a.bufferView!==void 0)A=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;const h=new Blob([u],{type:a.mimeType});return A=o.createObjectURL(h),A});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const c=Promise.resolve(A).then(function(u){return new Promise(function(h,d){let p=h;t.isImageBitmapLoader===!0&&(p=function(g){const m=new nn(g);m.needsUpdate=!0,h(m)}),t.load(Oa.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return l===!0&&o.revokeObjectURL(A),Gi(u,a),u.userData.mimeType=a.mimeType||_G(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",A),u});return this.sourceCache[e]=c,c}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const A=r.associations.get(a);a=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,A)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let A=this.cache.get(o);A||(A=new sr,Ti.prototype.copy.call(A,n),A.color.copy(n.color),A.map=n.map,A.sizeAttenuation=!1,this.cache.add(o,A)),n=A}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let A=this.cache.get(o);A||(A=new Iu,Ti.prototype.copy.call(A,n),A.color.copy(n.color),A.map=n.map,this.cache.add(o,A)),n=A}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let A=this.cache.get(o);A||(A=n.clone(),r&&(A.vertexColors=!0),a&&(A.flatShading=!0),s&&(A.normalScale&&(A.normalScale.y*=-1),A.clearcoatNormalScale&&(A.clearcoatNormalScale.y*=-1)),this.cache.add(o,A),this.associations.set(A,this.associations.get(n))),n=A}e.material=n}getMaterialType(){return Ye}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},A=r.extensions||{},l=[];if(A[ft.KHR_MATERIALS_UNLIT]){const u=s[ft.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new Me(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const h=u.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],vn),o.opacity=h[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,en)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ht);const c=r.alphaMode||Jl.OPAQUE;if(c===Jl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,c===Jl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Bt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Bt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Bt){const u=r.emissiveFactor;o.emissive=new Me().setRGB(u[0],u[1],u[2],vn)}return r.emissiveTexture!==void 0&&a!==Bt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,en)),Promise.all(l).then(function(){const u=new a(o);return r.name&&(u.name=r.name),Gi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ys(s,u,r),u})}createUniqueName(e){const t=Mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(A){return xf(A,o,t)})}const a=[];for(let o=0,A=e.length;o<A;o++){const l=e[o],c=GG(l),u=s[c];if(u)a.push(u.promise);else{let h;l.extensions&&l.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=xf(new ct,l,t),s[c]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let A=0,l=a.length;A<l;A++){const c=a[A].material===void 0?kG(this.cache):this.getDependency("material",a[A].material);o.push(c)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(A){const l=A.slice(0,A.length-1),c=A[A.length-1],u=[];for(let d=0,p=c.length;d<p;d++){const g=c[d],m=a[d];let f;const R=l[d];if(m.mode===jn.TRIANGLES||m.mode===jn.TRIANGLE_STRIP||m.mode===jn.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new F0(g,R):new Ue(g,R),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===jn.TRIANGLE_STRIP?f.geometry=jd(f.geometry,Cf):m.mode===jn.TRIANGLE_FAN&&(f.geometry=jd(f.geometry,Lc));else if(m.mode===jn.LINES)f=new Q0(g,R);else if(m.mode===jn.LINE_STRIP)f=new FA(g,R);else if(m.mode===jn.LINE_LOOP)f=new O0(g,R);else if(m.mode===jn.POINTS)f=new rr(g,R);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&vG(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Gi(f,r),m.extensions&&Ys(s,f,m),t.assignFinalMaterial(f),u.push(f)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ys(s,u[0],r),u[0];const h=new at;r.extensions&&Ys(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new yn(nt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Mo(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],A=[];for(let l=0,c=a.length;l<c;l++){const u=a[l];if(u){o.push(u);const h=new tt;r!==null&&h.fromArray(r.array,l*16),A.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Nu(o,A)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],A=[],l=[],c=[];for(let u=0,h=s.channels.length;u<h;u++){const d=s.channels[u],p=s.samplers[d.sampler],g=d.target,m=g.node,f=s.parameters!==void 0?s.parameters[p.input]:p.input,R=s.parameters!==void 0?s.parameters[p.output]:p.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),A.push(this.getDependency("accessor",R)),l.push(p),c.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(A),Promise.all(l),Promise.all(c)]).then(function(u){const h=u[0],d=u[1],p=u[2],g=u[3],m=u[4],f=[];for(let Z=0,x=h.length;Z<x;Z++){const G=h[Z],v=d[Z],E=p[Z],y=g[Z],k=m[Z];if(G===void 0)continue;G.updateMatrix&&G.updateMatrix();const M=n._createAnimationTracks(G,v,E,y,k);if(M)for(let b=0;b<M.length;b++)f.push(M[b])}const R=new Xc(r,void 0,f);return Gi(R,s),R})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let A=0,l=s.weights.length;A<l;A++)o.morphTargetInfluences[A]=s.weights[A]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,c=o.length;l<c;l++)a.push(n.getDependency("node",o[l]));const A=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),A]).then(function(l){const c=l[0],u=l[1],h=l[2];h!==null&&c.traverse(function(d){d.isSkinnedMesh&&d.bind(h,EG)});for(let d=0,p=u.length;d<p;d++)c.add(u[d]);return c})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],A=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return A&&o.push(A),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let c;if(r.isBone===!0?c=new Yf:l.length>1?c=new at:l.length===1?c=l[0]:c=new Rt,c!==l[0])for(let u=0,h=l.length;u<h;u++)c.add(l[u]);if(r.name&&(c.userData.name=r.name,c.name=a),Gi(c,r),r.extensions&&Ys(n,c,r),r.matrix!==void 0){const u=new tt;u.fromArray(r.matrix),c.applyMatrix4(u)}else r.translation!==void 0&&c.position.fromArray(r.translation),r.rotation!==void 0&&c.quaternion.fromArray(r.rotation),r.scale!==void 0&&c.scale.fromArray(r.scale);if(!s.associations.has(c))s.associations.set(c,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(c);s.associations.set(c,{...u})}return s.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new at;n.name&&(r.name=s.createUniqueName(n.name)),Gi(r,n),n.extensions&&Ys(t,r,n);const a=n.nodes||[],o=[];for(let A=0,l=a.length;A<l;A++)o.push(s.getDependency("node",a[A]));return Promise.all(o).then(function(A){for(let c=0,u=A.length;c<u;c++)r.add(A[c]);const l=c=>{const u=new Map;for(const[h,d]of s.associations)(h instanceof Ti||h instanceof nn)&&u.set(h,d);return c.traverse(h=>{const d=s.associations.get(h);d!=null&&u.set(h,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,A=[];Zs[r.path]===Zs.weights?e.traverse(function(h){h.morphTargetInfluences&&A.push(h.name?h.name:h.uuid)}):A.push(o);let l;switch(Zs[r.path]){case Zs.weights:l=Kr;break;case Zs.rotation:l=$r;break;case Zs.translation:case Zs.scale:l=ea;break;default:n.itemSize===1?l=Kr:l=ea;break}const c=s.interpolation!==void 0?xG[s.interpolation]:no,u=this._getArrayFromAccessor(n);for(let h=0,d=A.length;h<d;h++){const p=new l(A[h]+"."+Zs[r.path],t.array,u,c);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=lu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof $r?ZG:Fp;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function wG(i,e,t){const n=e.attributes,s=new Fn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],A=o.min,l=o.max;if(A!==void 0&&l!==void 0){if(s.set(new N(A[0],A[1],A[2]),new N(l[0],l[1],l[2])),o.normalized){const c=lu(Or[o.componentType]);s.min.multiplyScalar(c),s.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new N,A=new N;for(let l=0,c=r.length;l<c;l++){const u=r[l];if(u.POSITION!==void 0){const h=t.json.accessors[u.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(A.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),A.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),A.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){const g=lu(Or[h.componentType]);A.multiplyScalar(g)}o.max(A)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Zi;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function xf(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(A){i.setAttribute(o,A)})}for(const a in n){const o=Au[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return pt.workingColorSpace!==vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),Gi(i,e),wG(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?MG(i,e.targets,t):i})}function bG(i){const e=new at;i.add(e);for(const[t,n,s]of[[-.594,-.946,-1.439],[4.325,-.876,2.647],[-2.313,-.926,5.214]]){const r=new at;r.position.set(t,n,s),e.add(r);const a=new Ue(new qt(1,12,8),new Ye({color:9149794,roughness:1}));a.scale.set(.32,.055,.31),r.add(a);for(let o=0;o<3;o++){const A=new Ue(new qt(1,10,7),new Ye({color:o===0?10263683:8687981,roughness:1}));A.scale.set(.12+o*.025,.1+o*.025,.1),A.position.set((o-1)*.14,.09,Math.sin(o*2)*.12),r.add(A)}for(let o=0;o<7;o++){const A=new Ue(new qt(1,8,6),new Ye({color:o%2?7965778:10136944,roughness:1}));A.scale.set(.04,.19,.065),A.position.set(Math.cos(o*2.4)*.23,.15,Math.sin(o*2.4)*.23),A.rotation.z=Math.cos(o*2.4)*.4,A.rotation.x=Math.sin(o*2.4)*.4,r.add(A)}}}const SG={home:{spawn:[-2,2],yaw:-1.5,distance:4.8,height:2.1,target:1.1,fov:52},friend:{spawn:[0,3.5],yaw:.35,distance:4.6,height:2.9,target:1.1,fov:52}},cu=(i,e)=>SG[i===e?"home":"friend"],TG=`
 varying vec3 ray;
 void main(){
   ray=position;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,VG=`
 precision highp sampler3D;
 varying vec3 ray;
 uniform sampler3D vapour;
 uniform float time,atoll,dusk,mapMode;
 uniform int steps;
 uniform vec3 key;
 float ridge(vec2 a){
   return .40*sin(a.x*5.7+a.y*2.4)+.25*cos(a.x*8.9-a.y*7.1)+.14*sin(a.x*21.7-a.y*14.1)
     +.07*sin(a.x*34.1+a.y*24.)+.034*cos(a.x*85.9+a.y*47.)+.019*sin(a.x*133.+a.y*122.);
 }
 float speckle(vec2 uv){
   vec3 p=fract(uv.xyx*vec3(.0913,.0971,.0811));
   p+=dot(p,p.yxz+31.27);
   return fract((p.x+p.z)*p.y);
 }
 float rock(vec2 uv){
   vec2 p=floor(uv),t=fract(uv);
   t=t*t*(3.-2.*t);
   return mix(mix(speckle(p),speckle(p+vec2(1,0)),t.x),mix(speckle(p+vec2(0,1)),speckle(p+1.),t.x),t.y);
 }
 // Two soft mountain ranges beyond the islands. Sample a cylinder rather
 // than a planar panorama so the silhouette closes seamlessly across yaw.
 vec3 mountains(vec3 sky, vec3 d, float h, vec3 sun){
   float high=.015+.075*atoll+.132*dusk;
   vec2 a=normalize(d.xz+vec2(.00001));
   for(int i=0;i<2;i++){
     float band=float(i),depth=band*.04;
     vec2 base=a*(1.8+.48*band)+cameraPosition.xz*(.003+band*.002)+vec2(9.3,1.9)*band;
     float form=.77*ridge(base)+.30*(rock(base*9.42)-.5)+.14*(rock(base*23.5)-.5);
     float height=high*(.81+form)-depth-.015;
     float top=height-h;
     float mountain=smoothstep(-.005,.001,top)*smoothstep(-.075,.06,h);
     vec2 face=base*9.42+vec2(h*13.7+form*.15,h*4.62);
     float stratum=rock(face*2.06);
     float relief=.59*rock(face+stratum*.37)+.29*stratum+.12*rock(face*5.28);
     float light=smoothstep(.24,.74,relief);
     vec3 hill=mix(vec3(.075,.164,.32),vec3(.373,.527,.67),light);
     hill=mix(hill,vec3(.47,.28,.31),dusk*.26);
     vec3 rim=hill+sun*(.035+.14*dusk)*light*(1.-smoothstep(0.,.07,top));
     rim=mix(rim,vec3(.66,.66,.87),smoothstep(0.,.22,top)*.66);
     sky=mix(sky,rim,mountain*(.57+band*.14));
   }
   return sky;
 }

 // The overview looks obliquely through a much deeper horizon. Integrate
 // along equal height slices around a projected point on the deck. A tilted
 // local footprint limits aliasing near the horizon without screen-space
 // jitter; this avoids long transverse bands in the map's upper half.
 vec3 fromAbove(vec3 d,vec3 light,vec3 base){
   float fall=max(.016,-d.y);
   vec2 aim=cameraPosition.xz+(cameraPosition.y+4.)*d.xz/fall;
   vec2 view=d.xz/max(.71,fall);
   float wind=time*.18;
   vec2 stretch=vec2(rock((aim+wind)*.026),rock(aim*.031+13.))-.5;
   vec2 center=aim+stretch*9.1+vec2(wind,.31*wind);
   mat2 turn=mat2(.853,.522,-.522,.853);
   vec3 shade=mix(vec3(.156,.291,.624),vec3(.26,.227,.427),dusk);
   vec3 haze=mix(vec3(.335,.528,1.061),vec3(.97,.57,.476),dusk);
   vec3 sum=vec3(0.);
   float through=1.;
   float band=max(.5,1.16+dot(stretch,vec2(.6,.7)));
   float slices=float(min(steps,18));
   for(int i=0;i<18;i++){
      if(float(i)>=slices||through<.011)break;
      float t=(float(i)+.5)/slices;
      vec2 p=turn*(center+view*(t-.5)*14.)/81.;
      vec2 sampleAir=textureLod(vapour,vec3(p.x,1.-t,p.y),slices<9.?1.04:.41).rg;
      float opacity=1.-exp(-sampleAir.r*(11.34/slices)*band);
      float glow=sampleAir.g/max(.003,sampleAir.r);
      glow=smoothstep(.06,1.,glow)*(.97-.47*t);
      sum+=mix(shade,light,glow)*opacity*through;
      through*=1.-opacity;
   }
   sum+=through*base;
   vec2 island=aim-vec2(2.,-1.55);
   float nearest=min(min(length(island),length(island-vec2(0.,28.))),length(island-vec2(6.5,56.)));
   sum*=1.-.27*(1.-smoothstep(5.,14.,nearest));
   float distance=length(aim-cameraPosition.xz)/max(4.,cameraPosition.y);
   return mix(sum,haze,smoothstep(1.56,4.1,distance)*.89);
 }
 void main(){
   vec3 d=normalize(ray);
   float h=d.y;
   vec3 sun=mix(vec3(1.54,1.22,.96),vec3(1.68,.83,.46),dusk);
   vec3 horizon=mix(vec3(.53,.642,1.38),vec3(.40,.81,1.29),atoll);
   horizon=mix(horizon,vec3(1.28,.65,.47),dusk*.86);
   vec3 blue=mix(vec3(.072,.236,.862),vec3(.037,.34,.81),atoll);
   blue=mix(blue,vec3(.078,.216,.55),dusk);
   float forward=max(dot(key,d),0.);
   float scatter=pow(forward,9.)*.07+pow(forward,140.)*.18;
   vec3 sky=mix(horizon,blue,smoothstep(-.052,.232,h));
   sky+=sun*(scatter+1.15*(1.-smoothstep(.009,.028,length(key-d))));
   if(h<.34&&h>-.08)sky=mountains(sky,d,h,sun);
   vec3 shade=mix(vec3(.216,.26,.537),vec3(.175,.346,.61),atoll);
   shade=mix(shade,vec3(.257,.204,.337),dusk);
   vec3 pastel=mix(vec3(1.56,1.26,1.11),vec3(1.23,1.39,1.52),atoll*.7);
   pastel=mix(pastel,vec3(1.78,.939,.64),dusk);
   sky=mix(sky,mix(shade,pastel,.23),1.-smoothstep(-.44,.015,h));
   if(steps>0&&mapMode>.5&&cameraPosition.y>4.1&&h<-.016){
     sky=fromAbove(d,pastel,sky);
   }else if(steps>0&&h<.29){
     // Rays enter the layered deck about ten metres from the player. March
     // front to back with adaptive spacing; lighting is advected with density.
     vec3 eye=cameraPosition;
     float start=6.8;
     if(mapMode>.5)start=max(0.,(eye.y-3.8)/max(.01,-h));
     float end=min(start+51.,h<-.01?(eye.y+10.)/-h:(h>.01?(3.85-eye.y)/h:69.));
     vec3 accum=vec3(0.);
     float through=1.;
     vec3 light=pastel+sun*scatter;
     float last=start;
     // Interleaved offsets remove fixed rings when the horizon ray passes
     // almost parallel to a shelf of cloud. Deterministic at rest.
     float phase=.5+.285*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5);
     for(int i=0;i<28;i++){
       if(i>=steps||through<.025||last>=end)break;
       float u=float(i+1)/float(steps);
       float next=mix(start,end,u*(.38+.62*u));
       float distance=mix(last,next,(i%2==0?phase:1.-phase));
       vec3 p=eye+d*distance;
       vec3 uvw=vec3(p.x/35.,(p.y+10.)/13.85,p.z/35.);
       uvw.xz+=time*vec2(.0018,.00067);
       uvw.y+=.017*sin(p.x*.31+p.z*.13+time*.137);
       float coarse=clamp(log2(1.68*(next-last))*.76,0.,1.72);
       vec2 sampleAir=textureLod(vapour,uvw,coarse).rg;
       sampleAir.g/=max(.008,sampleAir.r);
       float density=sampleAir.x*smoothstep(6.8,15.,distance);
       float opacity=1.-exp(-density*(next-last)*.57);
       vec3 cloud=mix(shade,light,smoothstep(.16,.98,sampleAir.g)*.93);
       cloud=mix(cloud,horizon,.235*smoothstep(15.,58.,distance)*(1.-mapMode));
       accum+=cloud*(through*opacity);
       through*=1.-opacity;
       last=next;
     }
     sky=accum+through*sky;
   }
   gl_FragColor=vec4(sky,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`;function DG(i){const e=new qf(new Uint8Array(2),1,1,1);e.format=ir,e.minFilter=fi,e.magFilter=Vt,e.generateMipmaps=!0,e.wrapS=e.wrapR=as,e.unpackAlignment=1,e.needsUpdate=!0;const t={time:{value:0},atoll:{value:0},dusk:{value:0},mapMode:{value:0},steps:{value:0},vapour:{value:e},key:{value:new N(-.69,.42,.56).normalize()}},n=new Dt({side:Mn,depthWrite:!1,fog:!1,uniforms:t,vertexShader:TG,fragmentShader:VG}),s=new Ue(new qt(88,24,12),n);s.name="Sky • Windward banks",s.renderOrder=450,i.add(s);let r=14,a=!1;return new PA().setResponseType("arraybuffer").load(new URL(""+new URL("cumulus-CgB4i1aW.bin",import.meta.url).href,import.meta.url).href,A=>{A.byteLength===16384*40*2&&(e.dispose(),e.image={data:new Uint8Array(A),width:128,height:40,depth:128},e.needsUpdate=!0,a=!0)},void 0,()=>console.warn("Using the distant cloud layer while sky volume is unavailable.")),{quality(A){r={low:0,medium:14,high:24}[String(A).toLowerCase()]??19},update(A,l,c,u,h){return s.position.copy(A.position),t.time.value=l,t.atoll.value=c,t.dusk.value=u,t.key.value.set(-.69,.44+.29*c-.34*u,.56).normalize(),t.mapMode.value=Number(h),t.steps.value=a?h?r===0?6:r<18?12:18:r:0,t.steps.value}}}function NG(i,e,t){const n=new N(0,1,0),s=new N,r=kp(i,t,24,cs),a=new N,o=new N,A=new N,l=new N,c=nt.smoothstep,u=[0,1,2,3].map(h=>{const d=h===3,[p,g]=d?[0,0]:yt([0,0],h),m=[[.12,0,-.66,3.6,1.19,.92],[.15,-.7,-.36,1.88,.91,.93],[.16,.63,-.34,2.04,.88,.96],[.09,-.05,-.37,2.13,.78,.76],[.24,-.99,-.39,1.95,1.06,.82],[.22,.98,-.32,1.74,.86,.86]].map(([f,R,Z,x,G,v],E)=>({index:h+E,depth:f,across:R,rise:Z,width:x,height:G,alpha:v,phase:h*2.38+E*4.6}));return{guest:d,x:p,z:g,layers:m,radius:d?3.85:9.7}});return(h,d,p,g,m,f,R)=>{r.begin(f,1.11,g);for(const{guest:Z,x,z:G,layers:v,radius:E}of u){Z?l.copy(p.position):l.set(x,-.94,G),o.subVectors(e.position,l);const y=o.length();o.normalize(),A.crossVectors(n,o).normalize(),s.crossVectors(o,A);const k=m?Math.hypot(l.x-m.x,l.z-m.z):y,M=Z?p.visible&&!d?c(k,9.5,17.5):0:d?.72:c(Math.min(k,y+3),10.6,22),b=1-M;for(const w of v){if(M<=.002||R==="low"&&Math.abs(w.across)>=.84)continue;const S=h*.079+w.phase,C=w.across*(1+.6*b)+Math.sin(S)*.087,B=Math.abs(w.across)>.4,I=(Z?B?.16:.115:B?.075:-.003)-.17*b,q=d?.18:Math.max(w.depth,Math.min(.67,(E+1.83)/y))+.014*Math.cos(S),P=E*(1-q);a.copy(l).addScaledVector(o,q*y).addScaledVector(A,P*C),d?a.addScaledVector(s,P*(w.rise-.45+Math.cos(S*.71)*.045)):a.y+=P*(w.rise+I+Math.cos(S*.71)*.025),r.append(w.index,a.x,a.y,a.z,w.width*P,w.height*P,w.alpha*M)}}r.commit()}}function CG(i,e){let t=!matchMedia("(prefers-reduced-motion: reduce)").matches;const n=DG(i),s=xp(),r=[],a=kp(i,s,43);function o(M,b,w,S,C,B,I){r.push({index:M,x:b,y:w,z:S,width:C,height:B,opacity:I,phase:M*1.79})}for(let M=0;M<18;M++){const b=M*Math.PI/9;o(M,53*Math.cos(b),2+2.5*Math.sin(M*2.2),53*Math.sin(b),25+4*(M%3),9+M%6,.87)}for(let M=0;M<13;M++){const b=(M+.4)*Math.PI*2/13;o(M+18,34*Math.cos(b),-2.1+.8*Math.cos(M),34*Math.sin(b),27+M%3,11+M%4,.98)}for(let M=0;M<12;M++){const b=M*Math.PI/6;o(M+50,19*Math.cos(b),-7.8+.55*Math.sin(b*3),19*Math.sin(b),24,11.8,.91)}const A=NG(i,e,s),l=new Me(14871551),c=document.createElement("canvas");c.width=c.height=64;const u=c.getContext("2d"),h=u.createRadialGradient(32,32,0,32,32,32);h.addColorStop(0,"rgba(255,249,212,1)"),h.addColorStop(.18,"rgba(255,227,153,.7)"),h.addColorStop(1,"rgba(255,227,153,0)"),u.fillStyle=h,u.fillRect(0,0,64,64);const d=new qA(c),p=45,g=new Float32Array(p*3),m=new Float32Array(p*3);for(let M=0;M<p;M++)g[M*3]=Math.sin(M*4.7)*6.5,g[M*3+1]=-.5+M%9*.18,g[M*3+2]=Math.cos(M*3.1)*6;m.set(g);const f=new ct;f.setAttribute("position",new Yt(m,3));const R=new rr(f,new sr({map:d,color:16768927,size:.072,transparent:!0,opacity:.44,depthWrite:!1,blending:Vs}));i.add(R);let Z=0;const x=[],G=new Me(1.04,.97,1.05),v=new Me(.99,1.095,1.24),E=new Me(1.33,.862,.73),y=new Me;let k="medium";return{quality(M){k=String(M).toLowerCase(),n.quality(k)},get moving(){return t},toggle(){return t=!t,t},burst(M){if(!t)return;const b=18,w=new ct,S=new Float32Array(b*3);w.setAttribute("position",new Yt(S,3));const C=new rr(w,new sr({map:d,color:16767385,size:.13,transparent:!0,opacity:1,depthWrite:!1,blending:Vs}));C.position.copy(M),i.add(C),x.push({points:C,data:S,age:0})},update(M,b=0,w=!1,S,C=0,B){t&&(Z+=M);const I=Z,q=w?15:B?.z??b,P=nt.smoothstep(q,35,47),W=nt.smoothstep(q,7,20)*(1-P),H=n.update(e,I,W,P,w);if(y.copy(G).lerp(v,W).lerp(E,P),R.position.z=b,R.position.x=6.5*P,R.visible=!w,R.material.color.setRGB(1,.77-.35*P,.39-.26*P),A(I,w,S,C,B,y,k),a.begin(w?l:y),w){if(!H)for(let Q=0;Q<15;Q++)a.append(Q,(Q%3-1)*20,-12,Math.floor(Q/3)*18-12,36,18,.68)}else for(const Q of r){const te=Q.index<18,ae=Q.index>=50;if(k==="low"&&te&&Q.index%2)continue;const Ee=I*.047+Q.phase,ke=Q.opacity*(H?te?.49:ae?.34:.23:1);a.append(Q.index,Q.x+Math.sin(Ee)*1.66,Q.y+.34*Math.sin(Ee*.73),Q.z+b+Math.cos(Ee*.8)*.9,Q.width,Q.height,ke)}a.commit();for(let Q=0;Q<p;Q++)m[Q*3]=g[Q*3]+Math.sin(I*.16+Q)*.18,m[Q*3+1]=g[Q*3+1]+Math.sin(I*.22+Q)*.14+P*(.26+.42*Math.sin(I*.7+Q));f.attributes.position.needsUpdate=!0;for(let Q=x.length-1;Q>=0;Q--){const te=x[Q];te.age+=M;for(let ae=0;ae<18;ae++){const Ee=ae*2.39996;te.data[ae*3]=Math.cos(Ee)*te.age*.55,te.data[ae*3+1]=te.age*.55+Math.sin(ae)*te.age*.15,te.data[ae*3+2]=Math.sin(Ee)*te.age*.55}te.points.geometry.attributes.position.needsUpdate=!0,te.points.material.opacity=Math.max(0,1-te.age/1.15),te.age>1.15&&(i.remove(te.points),te.points.geometry.dispose(),te.points.material.dispose(),x.splice(Q,1))}}}}const ZA={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class da{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const IG=new Mo(-1,1,1,-1,0,1);class BG extends ct{constructor(){super(),this.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pe([0,2,0,0,2,0],2))}}const FG=new BG;class sh{constructor(e){this._mesh=new Ue(FG,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,IG)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class qp extends da{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ro.clone(e.uniforms),this.material=new Dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new sh(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class kf extends da{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class qG extends da{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class UG{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ge);this._width=n.width,this._height=n.height,t=new Sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:cn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qp(ZA),this.copyPass.material.blending=bi,this.clock=new lp}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),A=this.renderer.state.buffers.stencil;A.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),A.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}kf!==void 0&&(a instanceof kf?n=!0:a instanceof qG&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class PG extends da{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Me}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const zG={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Me(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ia extends da{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ge(e.x,e.y):new ge(256,256),this.clearColor=new Me(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Sn(r,a,{type:cn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const u=new Sn(r,a,{type:cn});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const h=new Sn(r,a,{type:cn});h.texture.name="UnrealBloomPass.v"+c,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}const o=zG;this.highPassUniforms=ro.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const A=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(A[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ge(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ro.clone(ZA.uniforms),this.blendMaterial=new Dt({uniforms:this.copyUniforms,vertexShader:ZA.vertexShader,fragmentShader:ZA.fragmentShader,premultipliedAlpha:!0,blending:Vs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Me,this._oldClearAlpha=1,this._basic=new Bt,this._fsQuad=new sh(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ge(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let A=0;A<this.nMips;A++)this._fsQuad.material=this.separableBlurMaterials[A],this.separableBlurMaterials[A].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[A].uniforms.direction.value=ia.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[A]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[A].uniforms.colorTexture.value=this.renderTargetsHorizontal[A].texture,this.separableBlurMaterials[A].uniforms.direction.value=ia.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[A]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[A];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(n*n))/n);return new Dt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ge(.5,.5)},direction:{value:new ge(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}ia.BlurDirectionX=new ge(1,0);ia.BlurDirectionY=new ge(0,1);const rA={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class LG extends da{constructor(){super(),this.isOutputPass=!0,this.uniforms=ro.clone(rA.uniforms),this.material=new rp({name:rA.name,uniforms:this.uniforms,vertexShader:rA.vertexShader,fragmentShader:rA.fragmentShader}),this._fsQuad=new sh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===kt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===BA?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ru?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Zu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===gu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const QG=`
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
 }`;function OG(i,e,t){const n=new UG(i);n.addPass(new PG(e,t));const s=new ia(new ge(innerWidth,innerHeight),.32,.7,1.15);n.addPass(s);const r=new qp(new Dt({uniforms:{tDiffuse:{value:null},sunUv:{value:new ge},strength:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:QG}));n.addPass(r),n.addPass(new LG);let a=!0,o=!1,A=0;const l=new N;return{quality(c){s.enabled=c!=="low",r.enabled=c!=="low"},get enabled(){return a},toggle(){return a=!a,a},veil(c){A=c},sunset(c){o=c,s.threshold=c?1.03:1.15},render(c){if(!a||!r.enabled){const h=[s.enabled,r.enabled];s.enabled=r.enabled=!1,n.render(c),[s.enabled,r.enabled]=h;return}let u=0;o&&(t.updateMatrixWorld(),l.set(100,.6,21.8).add(t.position).project(t),l.z<1&&l.z>0&&Math.abs(l.x)<1&&Math.abs(l.y)<1&&(r.uniforms.sunUv.value.set(.5+.5*l.x,.5+.5*l.y),u=Math.min(1,(1-Math.max(Math.abs(l.x),Math.abs(l.y)))*6))),r.uniforms.strength.value=u*(1-A)**2,s.strength=(o?.225:.195)*(1-A),n.render(c)},resize(){n.setPixelRatio(i.getPixelRatio()),n.setSize(innerWidth,innerHeight)}}}const jA=new URLSearchParams(location.search).has("record"),Se=i=>document.getElementById(i),Zt=-.94,Up="between-islands-v2-";let ln="normal",ht=uo(),Je="A",dt="A",Cn=!1;try{const i=jA?null:JSON.parse(localStorage.getItem("between-islands-view-v2"));i&&["normal","demo"].includes(i.mode)&&["A","B"].includes(i.id)&&["A","B"].includes(i.island)&&({mode:ln,id:Je,island:dt}=i)}catch{}function rh(i){if(jA)return uo(i);let e=null;try{e=JSON.parse(localStorage.getItem(Up+i)),!e&&i==="demo"&&(e=FM(JSON.parse(localStorage.getItem("between-islands-v1"))))}catch{}return ju(e)&&e.mode===i?e:uo(i)}ht=rh(ln);let ho={};try{const i=JSON.parse(localStorage.getItem("between-islands-traces-v1"));i&&typeof i=="object"&&(ho=i)}catch{}const it=new Hf;it.background=new Me("#aabec9");it.fog=new Vu("#aabec9",25,65);const xt=new yn(48,innerWidth/innerHeight,.1,120),It=new Jk({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:jA});It.setSize(innerWidth,innerHeight);It.setPixelRatio(Math.min(devicePixelRatio,1.17));It.outputColorSpace=en;It.toneMapping=BA;It.toneMappingExposure=1.08;It.domElement.setAttribute("aria-label","Island: drag to look, click to walk");document.body.prepend(It.domElement);const $s=new Ig(15199730,8227189,1.95);it.add($s);const Zn=new Ou(16771270,2.7);Zn.position.set(-10,12,8);it.add(Zn);const ah=new at;it.add(ah);const Ut=CG(ah,xt);let oh,aA,Ft=!1,oA,Ah=!1;const or=hv(),WG=dv(it);let ui=null;function Pp(){return aA||(aA=EM(Ya,it,Zt,{renderer:It,camera:xt,actor:we,held:xn,arch:tr,companion:Ss,models:hh}).then(i=>oh=i).catch(i=>(aA=null,console.warn("Cloudrest is not ready",i),null))),aA}const Ns=OG(It,it,xt);let bA,Ha,Ss,Ki,zp,Lp,Ei=!1,SA=0,Qp=0,Fa=0,AA=0;const mi=NM(),gn=new N,Op=new N(0,1,0);let ci="high",Ur=1,Ir=0,qa=0,As=0,Tr=0;function TA(i){ci=i;const e=Math.min(devicePixelRatio,{high:1.17,medium:.93,low:.78}[i],Math.sqrt(244e4/(innerWidth*innerHeight)))*Ur;It.setPixelRatio(e),Ns.quality(i),Ns.resize(),Ut.quality(i),Jt?.water.quality(i),It.shadowMap.enabled=!0,It.shadowMap.autoUpdate=!1,It.shadowMap.needsUpdate=!0,It.shadowMap.type=Pr,Zn.castShadow=!Ft}function HG(i){document.hidden||$i||or.active||(Ir=i<33?Ir+1:0,qa=i>55?qa+1:0,(Ir>=2&&Ur>.66||qa>=8&&Ur<1)&&(Ur=nt.clamp(Ur+(Ir?-.12:.06),.66,1),Ir=qa=0,TA(ci)))}function YG(){const i=Se("mute"),e=Se("volume"),t=Se("quality");let n={};try{n=JSON.parse(localStorage.getItem("islands-preferences"))||{}}catch{}["low","medium","high"].includes(n.quality)&&(t.value=n.quality),Number.isFinite(n.volume)&&(e.value=n.volume);function s(){i.setAttribute("aria-pressed",String(!!n.mute)),i.setAttribute("aria-label",n.mute?"Unmute sound":"Mute sound"),mi.mute(n.mute),mi.volume(+e.value),n.volume=+e.value,n.quality=t.value;try{localStorage.setItem("islands-preferences",JSON.stringify(n))}catch{}}i.onclick=()=>{n.mute=!n.mute,s()},e.oninput=s,t.onchange=()=>{Ur=1,Ir=qa=0,TA(t.value),s()};for(const r of["pointerdown","keydown","click"])addEventListener(r,()=>mi.start(),{capture:!0});TA(t.value),s()}function pi(){Ei&&(Ei=!1,Se("rest").textContent="Rest")}function Wp(){pi(),gn.setScalar(0),Xt=si=wn=null,As=0,we.position.set(ii[0],ns,ii[1]-.5),un=-Math.PI/2,we.rotation.y=un+Math.PI,IA()}function XG(){const i=()=>lt?.active&&!lt.locked&&!mt;Se("rest").onclick=()=>{if(i()){if(Ei){pi();return}lt.cancelHarvest(),gn.setScalar(0),Xt=si=wn=null,Ei=!0,Se("rest").textContent="Rise",mi.event("rest",we.position)}},Se("wave").onclick=()=>{i()&&(pi(),SA=performance.now(),mi.event("wave",we.position))},Se("chime").onclick=()=>{i()&&Ki.play()},Se("interact").onclick=()=>{if(!i())return;const e=Ki.animal();e&&(pi(),SA=performance.now(),we.rotation.y=Math.atan2(e.x-we.position.x,e.z-we.position.z))},Se("frame-view").onclick=()=>{i()&&Ft&&Wp()}}const we=new at;it.add(we);we.position.set(0,Zt,3);let Ts,VA,er,Es,ys,Ms,mt=null,dn=!1,un=.4,Rn=null,Xt=null,si=null,Hp=null,uu=0,Mf=0,wi=cu(Je,dt);const gi=new at;gi.position.set(16.8,.52,6.8);it.add(gi);const $t=new Set,JG=new lp,Fi=[],Yp=[],Ya=new Yv,vf=new N;function Lt(i,e=7){Se("msg").textContent=i,uu=performance.now()+e*1e3}function sa(){if(!jA)try{localStorage.setItem(Up+ln,JSON.stringify(ht)),localStorage.setItem("between-islands-view-v2",JSON.stringify({mode:ln,id:Je,island:dt})),localStorage.setItem("between-islands-traces-v1",JSON.stringify(ho))}catch{Lt("Your browser could not save this visit. Keep this tab open.")}}function Qn(){return Date.now()+(ln==="demo"?ht.offset:0)}function Cs(){return ht.lamps.find(i=>i.island===dt)}function Kl(i,e){const t=new Fn().setFromObject(i),n=t.getSize(new N);i.scale.multiplyScalar(e/Math.max(n.x,n.y,n.z));const s=new Fn().setFromObject(i),r=s.getCenter(new N);return i.position.sub(new N(r.x,s.min.y,r.z)),i}const xn=new at;it.add(xn);const KA=new Bs(16765587,1.6,3);KA.position.y=-.16;xn.add(KA);const ra=new at,cr=new at,fo=new at;it.add(ra,cr,fo);cr.position.set(sn[0],Zt+.02,sn[1]);for(let i=0;i<11;i++){const e=new Ue(new Bu(.045+i%3*.014,0),new Ye({color:i%2?7829871:5857113,roughness:1}));e.position.set(Math.cos(i*2.4)*.19,.035,Math.sin(i*2.4)*.19),e.scale.y=.4,cr.add(e)}const $A=new Bs(16762230,0,6);$A.position.set(sn[0],Zt+.28,sn[1]);it.add($A);const DA=document.createElement("canvas");DA.width=DA.height=128;const lh=DA.getContext("2d"),el=lh.createRadialGradient(64,64,0,64,64,64);el.addColorStop(0,"rgba(255,214,136,.8)");el.addColorStop(.35,"rgba(255,206,111,.35)");el.addColorStop(1,"rgba(255,206,111,0)");lh.fillStyle=el;lh.fillRect(0,0,128,128);const ss=new Ue(new Hn(1.9,1.9),new Bt({map:new qA(DA),transparent:!0,depthWrite:!1,blending:Vs,toneMapped:!1}));ss.rotation.x=-Math.PI/2;ss.position.set(sn[0],Zt+.04,sn[1]);it.add(ss);const qi=new Ue(new Wn(.55,.025,8,40),new Bt({color:15258268}));qi.rotation.x=-Math.PI/2;qi.position.set(sn[0],Zt+.025,sn[1]);it.add(qi);const fa=new Ue(new Tn(.64,.69,.12,32),new Ye({color:11973530,roughness:1}));fa.position.set(sn[0],Zt-.045,sn[1]);it.add(fa);const NA=document.createElement("canvas");NA.width=NA.height=96;const ch=NA.getContext("2d"),tl=ch.createRadialGradient(48,48,3,48,48,48);tl.addColorStop(0,"rgba(255,255,255,0.86)");tl.addColorStop(.45,"rgba(255,255,255,0.48)");tl.addColorStop(1,"rgba(255,255,255,0)");ch.fillStyle=tl;ch.fillRect(0,0,96,96);const po=new Ue(new Hn(.96,.69),new Bt({map:new qA(NA),color:4734776,transparent:!0,opacity:.42,depthWrite:!1}));po.rotation.x=-Math.PI/2;it.add(po);for(let i=0;i<Math.max(...At.map(e=>e.points.length));i++){const e=new Ue(new Aa(.11,1),new Ye({color:16773049,emissive:16762996,emissiveIntensity:2})),[t,n]=HA[i]??[0,0];e.position.set(t,Zt+.5,n),e.userData.index=i,it.add(e),Fi.push(e)}Se("challenge")||bG(it);const Is=new at,vo=new at,aa=new at;it.add(Is,vo,aa);const Xp=new Ye({color:8427386,roughness:1}),uh=new Ye({color:9607820,roughness:1}),Jp=new Ue(new Tn(2.5,1.9,.7,32),Xp);Jp.position.set(0,Zt-.35,11);Is.add(Jp);for(let i=0;i<11;i++){const e=new Ue(new ls(1.6,.15,.4),uh);e.position.set(0,Zt-.075,6.6+i*.37),vo.add(e)}for(const[i,e]of[[-1.4,10.5],[1.3,11.1],[-.9,12.4]]){const t=new Ue(new Tn(.08,.12,.8,8),new Ye({color:9142379}));t.position.set(i,Zt+.4,e),Is.add(t);for(let n=0;n<2;n++){const s=new Ue(new Aa(.65,2),Xp);s.position.set(i+(n?.13:0),Zt+1+n*.35,e),s.scale.set(1,.8,.9),Is.add(s)}}const jp=new Ue(new ls(1,.15,.35),uh);jp.position.set(.5,Zt+.25,12.3);Is.add(jp);const pa=new at;it.add(pa);for(const i of[-.9,.9]){const e=new Ue(new Tn(.045,.065,.8,8),uh);e.position.set(i,Zt+.4,6.8),pa.add(e)}const jG=new FA(new ct().setFromPoints([new N(-.9,Zt+.6,6.8),new N(0,Zt+.45,6.8),new N(.9,Zt+.6,6.8)]),new Iu({color:14208687}));pa.add(jG);const tr=Se("challenge")?Fv():new Ue(new Wn(.58,.035,8,32,Math.PI),new Ye({color:12960936,emissive:12824440,emissiveIntensity:.15}));tr.position.set(bs[0],Zt+.6,bs[1]);tr.rotation.y=Math.PI/2;it.add(tr);for(let i=0;i<12;i++){const e=i%2?.8:-.8,t=6.5+Math.floor(i/2)*.68,n=new Ue(new qt(.06,10,8),new Bt({color:16766348}));n.position.set(e,Zt+.65,t),aa.add(n)}function nl(i,e,t,n){const s=document.createElement("button");s.className="pin "+e,s.setAttribute("aria-label",i),s.textContent=e==="glow"?"✧":i,s.onclick=()=>{dn&&Cn&&!mt&&n()},Se("scene-pins").append(s);const r={button:s,pos:t,kind:e};return s.dataset.label=i,Yp.push(r),r}function Vi(i,e,t){!dn||!Cn||mt||(pi(),Xt=new N(i,Zt,e),si=t)}Se("challenge")||Fi.forEach((i,e)=>{const t=nl(`Gather glow ${e+1}`,"glow",i.position,()=>Vi(i.position.x,i.position.z,()=>mo({type:"collect",index:e})));t.coin=i});const Xa=!Se("challenge")&&nl("Leave lantern · 3 glows","place",new N(sn[0],Zt+.8,sn[1]),()=>Vi(...sn,()=>Kp())),Ja=!Se("challenge")&&nl("Visit friend","place",new N(bs[0],Zt+1.4,bs[1]),()=>Vi(...bs,dh));Ja&&Ja.button.classList.add("crossing");Xa&&Xa.button.classList.add("lantern");const lA=!Se("challenge")&&nl("A shared path","place",new N(0,Zt+1,8.8),()=>{ht.growth?Vi(0,10.3,()=>Lt("A little more room for the two of you.")):Lt("When a friend tends a lantern, this shared path will open.")});Se("find-glow").onclick=()=>{if(!Cn||!dn||mt)return;const e=Fi.filter(t=>t.visible).sort((t,n)=>t.position.distanceToSquared(we.position)-n.position.distanceToSquared(we.position))[0];e&&(Xt=null,si=null,wn=null,un=Math.atan2(we.position.x-e.position.x,we.position.z-e.position.z),Lt("Follow the gold spark. Click its star to gather it."))};let ja,hh,Jt;const Ln=(i,e)=>Ft?ns:Zt+(Jt?Bn(i,e):0);let wn=null,Vr=0,cA=0,$i=!1;function CA(i,e){if(Ft){Xu(...i)&&Vi(...i,e);return}const t=gM([we.position.x,we.position.z],i,lt.level,lt.finished);if(!t.length){Lt("Stay on the path.",1.5);return}function n(){const[s,r]=t.shift(),a=we.position.x-s,o=we.position.z-r;Math.hypot(a,o)>1.15&&(wn=Math.atan2(a,o)),Vi(s,r,t.length?n:e)}n()}function KG(i,e=!1){It.shadowMap.needsUpdate=!0,Ah=!1,pi(),As=0,gn.setScalar(0),Je=i.id,dt=i.island,Cn=!0,Se("welcome").hidden=!0,(i.level>=1||i.endingReward)&&Pp(),Jt.update(i.level,i.phase==="finished"),e?($t.clear(),CA(yt(An[i.level].center,i.level),()=>Lt("Welcome to "+At[i.level].name+" Island.",2))):ur(i.level*Tt),gi.visible=Je===dt;for(const t of[ra,qi,fa,ss,cr,fo,Is,pa,vo,aa])t.visible=!1;$A.intensity=0,Lt("",0)}const $G={mode:ln,id:Je,island:dt},lt=Se("challenge")&&Ov({previous:rh,previousView:()=>$G,actor:we,ground:Zt,floorAt:Ln,coins:Fi,scene:it,enter:KG,ready:()=>dn&&ja&&hh,assets:()=>({pad:fa,ring:qi,halo:ss,ash:cr,lantern:ja}),ambientMotion:()=>Ut.moving,busy:()=>!!mt,placing:()=>mt?.type==="place",burst:i=>Ut.burst(i),say:Lt,stand:pi,signal:i=>mi.event(i),remember:i=>Ki.remember(i),reflections:i=>{const e=[{x:xn.position.x,z:xn.position.z,power:.78}];for(const t of i)t.group.visible&&t.light.intensity&&e.push({x:t.group.position.x,z:t.group.position.z,power:Math.min(1,t.light.intensity)});Jt.water.lights(e)},collect:i=>{pi(),Qp=performance.now(),mi.event("collect",i),bA.attract(i)},social(){const i=[Se("interact"),Se("chime")].find(e=>!e.hidden);return i&&i.click(),!!i},walk:CA,walking:()=>!!Xt,stopWalk:()=>{Xt=null,si=null},animate:(i,e)=>{pi(),mi.event(i,e),wn=lt.level===2?-.98:.76,mt={type:i,point:e,start:performance.now(),from:xn.position.clone()}},showMap:i=>{$i=i,Jt.overview(i),xt.far=i?500:120,xt.updateProjectionMatrix(),$t.clear(),Rn=null,it.fog.far=i?550:58,it.fog.near=i?460:20,gi.visible=!i&&Je===dt,i||IA()},endingReady:Pp,nearGate:()=>Math.hypot(we.position.x-Kn[0],we.position.z-Kn[1])<1.8,toGrove:()=>CA(_M,()=>{wn=Math.PI+.62,Ah=!0}),transition(i,e,t){if(pi(),$t.clear(),Rn=null,wn=null,i){const n=Kn[0]-we.position.x,s=Kn[1]-we.position.z;Math.hypot(n,s)>.35&&(wn=Math.atan2(-n,-s),we.rotation.y=wn+Math.PI)}or.start({through:i,reduced:!Ut.moving,cross:e,done:t})},skip:()=>or.skip(),setView(i){i?(oA={pos:we.position.clone(),yaw:un,settings:wi},we.position.set(ii[0],ns,ii[1]-.5),un=-Math.PI/2,wi={distance:6.28,height:3.28,target:2.34}):(we.position.copy(oA.pos),un=oA.yaw,wi=oA.settings),Ft=i,Ss?.setVisible(i),wn=null,Xt=si=null,$t.clear(),Rn=null,we.rotation.y=un+Math.PI,ah.visible=!i,gi.visible=!i&&Je===dt,It.shadowMap.needsUpdate=!0,Zn.castShadow=!i,As=0,gn.setScalar(0),It.shadowMap.type=Pr,we.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),$s.color.set(i?14149119:15199730),$s.groundColor.set(i?8611192:8227189),$s.intensity=i?1.12:1.95,Zn.intensity=i?.87:2.7,Ns.sunset(i),Jt.terrace(i),oh.setView(i),Jt.update(i?2:lt.level,i||lt.finished),xt.far=i?200:120,xt.fov=i?48:wi.fov,xt.updateProjectionMatrix(),it.fog.color.set(i?16766141:11189961),it.fog.near=i?76:20,it.fog.far=i?198:58,IA(),Lt("",0)},motion:()=>{Se("stage-motion").textContent=Ut.toggle()?"Motion · on":"Motion · off"},bloom:()=>{Se("stage-bloom").textContent=Ns.toggle()?"Soft glow · on":"Soft glow · off"}});function Ri(){if(lt){gi.visible=Je===dt;return}for(const n of Fi)n.visible=n.userData.index<HA.length&&dt===Je&&!ht.players[Je].collected.includes(n.userData.index)&&(n.userData.index!==5||ht.growth>0)&&ht.players[Je].balance<6;const i=Fi.filter(n=>n.visible).length;Se("find-glow").hidden=!dn||!i,Se("find-glow").textContent="✧ Find a glow · "+i+" left",Se("glow-status").hidden=dt!==Je||i>0||!dn,Se("glow-status").textContent=ht.players[Je].balance>=6?"Your lantern is full.":"All glows on the open paths have been gathered this visit.",ra.clear();const e=Cs(),t=e?jt(e,Qn()):null;if(qi.visible=fa.visible=!!e||dt!==Je,e&&ys&&t!=="ash"&&mt?.type!=="place"){const n=ys.clone(!0);n.position.set(sn[0],Zt+.02,sn[1]),ra.add(n)}if(cr.visible=t==="ash"||!e&&ht.memories.some(n=>n.island===dt&&!n.growthGranted),fo.clear(),ho[dt])for(let n=0;n<5;n++){const s=new Ue(new qt(.035,8,6),new Bt({color:15913873}));s.position.set(-1.7+n*.13,Zt+.12+Math.sin(n)*.03,2.2),fo.add(s)}Is.visible=vo.visible=aa.visible=ht.growth>0,pa.visible=!ht.growth,aa.children.forEach((n,s)=>n.visible=s<Math.min(12,6+ht.growth*2)),it.background.set(dt==="A"?"#c6bde1":"#d6c1df"),it.fog.color.copy(it.background),it.fog.near=20,it.fog.far=58,gi.visible=dt===Je,Se("location").textContent=`Resident ${Je} · ${dt===Je?"Your island":"Friend’s island"}`,Se("balance").textContent=ht.players[Je].balance,Se("growth").textContent=ht.growth,Se("mode-label").textContent=ln==="normal"?"48-hour light":"3-minute demo",Se("time").hidden=ln!=="demo",Se("time-small").hidden=ln!=="demo",Se("mode").textContent=ln==="normal"?"Try the 3-minute demo":"Return to 48-hour mode",Se("identity").textContent=`Switch to resident ${kn(Je)}`,Se("next").hidden=!(dt===Je&&ht.lamps.length&&ht.lamps.every(n=>n.growthGranted||jt(n,Qn())==="ash")),Se("stats").textContent=`Visit ${ht.round} · ${ht.memories.length} remembered lanterns · ${ht.growth>0?"Grove open":"Grove closed"}`,Se("continue").hidden=!(ht.growth>0||ln==="demo"&&e&&e.sender===Je&&!e.growthGranted&&t!=="ash"),Se("continue").textContent=ht.growth>0?"Walk the shared path":`Demo: continue as resident ${kn(Je)}`,Hp=t,e_()}function e_(){const i=Cs(),e=i?jt(i,Qn()):null,t=ht.players[Je],n=ht.lamps.find(a=>a.sender===Je);let s,r;i&&i.recipient===Je&&e==="ash"?(s="A trace of their visit",r="Their lantern has become ash. No reply is owed. You can prepare a new visit in Help."):i&&i.growthGranted?(s="A shared path",r="The little grove is open. Follow the warm lights beyond the arch."):i&&i.recipient===Je?(s="Someone left a light",r=t.balance?"Find the warm lantern by the stone circle. Tend it with 1 glow.":"Gather one glow, then follow the warm light by the stone circle."):n?jt(n,Qn())==="ash"?(s="A quiet trace remains",r="The lantern has become ash. Return home to prepare another visit, whenever you like."):(s="A light, left for them",r=dt===Je?"Your lantern is on your friend’s island. Explore at your own pace.":"Your friend can find it later. Return home whenever you like."):dt!==Je?(s="Leave a little light",r=t.balance>=3?"Walk to the stone circle and leave your lantern · 3 glows.":"Return home and gather three glows before leaving your lantern."):(s="A little light to carry",r=t.balance>=3?"You have enough light. Find the small arch and visit your friend.":`Gather three glows along your path · ${Math.min(3,t.balance)} / 3.`),Se("chapter").textContent=s,Se("goal").textContent=r}function mo(i){if(!dn||!Cn||mt)return;const e=BM(ht,{...i,player:Je,island:dt},Qn());if(e.ok){if(ht=e.state,i.type==="collect"){const t=HA[i.index];Ut.burst(new N(t[0],Zt+.5,t[1]))}i.type==="nextVisit"&&(Xt=null,si=null),["place","renew"].includes(i.type)&&(mt={type:i.type,point:sn,start:performance.now(),from:xn.position.clone()}),sa(),Ri()}Lt(e.message)}function Kp(){const i=Cs();i?mo({type:"renew",lampId:i.id}):dt!==Je&&mo({type:"place"})}function dh(){mt||(dt=kn(dt),dt!==Je&&(ho[dt]={from:Je,visitedAt:Date.now()}),ur(),sa(),Ri(),Lt(dt===Je?ho[dt]?"Welcome home. Someone left a quiet trace by your path.":"Welcome home.":"A quiet visit. The stone circle is a place for your lantern."))}function ur(i=0){gn.setScalar(0),As=0,Xt=null,si=null,$t.clear(),wn=null;const e=Ii(i),t=An[e],n=Je===dt;wi=Jt?{...cu(Je,dt),spawn:yt(n?t.home:t.friend,e),distance:e===0?4.35:3.78,height:n?2.28:2.65,target:.94,yaw:t.yaw[n?0:1]}:cu(Je,dt),un=wi.yaw;const[s,r]=wi.spawn;we.position.set(s,Ln(s,r),r),we.rotation.y=un+Math.PI,xt.fov=wi.fov,xt.updateProjectionMatrix(),IA()}function $p(i,e=0){let{x:t,y:n,z:s}=we.position;if(Ft){const c=1-nt.smoothstep(Math.hypot(t-ii[0],s-(ii[1]-.5)),.1,2);s+=.55*c}let{height:r,target:a,distance:o}=wi;if(Ft){const c=nt.smoothstep(ii[0]+1.48-we.position.x,0,1.46);if(o=nt.lerp(4,6.64*Math.max(1,1.58/xt.aspect),c),r=nt.lerp(2.04,3.27,c),a=nt.lerp(1.28,2.45,c),ui?.opening&&!ui.reduced){const u=1-nt.smootherstep(ui.arrival,0,1);o+=.63*u,r-=.27*u,a-=.41*u}}else if((Ah||ui?.approach)&&Math.hypot(t-Kn[0],s-Kn[1])<2.8){const c=nt.smootherstep(ui?.approach??0,0,1);o=4.1-1.14*c,r=1.84-.16*c,a=1.65+.17*c}if(!Ft&&!ui){Tr=nt.damp(Tr,Ei?1:mt?.54:0,5,e),o-=Tr*.59,r+=As-Tr*.44,a-=Tr*.22;const c=(wi.fov||52)+Math.max(0,Fa-2.4)*1.8-1.4*Tr;Math.abs(xt.fov-c)>.02&&(xt.fov=nt.damp(xt.fov,c,4,e),xt.updateProjectionMatrix())}else r+=As;const A=Ft?o:Jt?dM(t,s,un,o,r):o,l=new N(t+Math.sin(un)*A,n+r,s+Math.cos(un)*A);xt.position.lerp(l,i?1:1-Math.exp(-(A<o?14:7)*e)),xt.lookAt(t,n+a,s),Jt&&Jt.clearView(xt.position,we.position)}function IA(){$p(!0)}function Gf(){mt||(Je=kn(Je),dt=Je,ur(),sa(),Ri(),Lt("Local scenario: now viewing resident "+Je+". "+(Cs()?jt(Cs(),Qn())==="ash"?"A trace of your friend’s visit remains.":"A warm light is waiting on your island.":"Explore at your own pace.")))}function $l(i){mt||(i!==ln&&(Je="A",dt="A"),ln=i,ht=rh(i),Cn=!0,Se("welcome").hidden=!0,ur(),sa(),Ri(),Lt(i==="normal"?"Your lantern can wait for them for 48 hours. Start with three glows.":"Short demo · lanterns last 3 minutes. Both residents are simulated on this device."))}if(!lt){let i=function(e){ln!=="demo"||mt||(ht.offset+=e*1e3,sa(),Ri(),Lt(`Demo only · moved ${e} seconds forward. Normal mode is unchanged.`))};Se("welcome").hidden=Cn,Se("start-normal").onclick=()=>$l("normal"),Se("start-demo").onclick=()=>$l("demo"),Se("mode").onclick=()=>$l(ln==="normal"?"demo":"normal"),Se("identity").onclick=Gf,Se("continue").onclick=()=>{ht.growth>0?(un=Math.PI,Vi(0,6.3,()=>Vi(0,10.3,()=>{Lt("The grove · a little space you opened together."),Se("continue").hidden=!0}))):Gf()},Se("visit").onclick=()=>{Vi(...bs,dh),Se("help").open=!1,Lt("Walking to the crossing.")},Se("time").onclick=()=>i(60),Se("time-small").onclick=()=>i(15),Se("soft-glow").onclick=()=>{Se("soft-glow").textContent=Ns.toggle()?"Soft glow · on":"Soft glow · off"},Se("ambient").textContent=Ut.moving?"Pause ambient motion":"Resume ambient motion",Se("ambient").onclick=()=>{Se("ambient").textContent=Ut.toggle()?"Pause ambient motion":"Resume ambient motion"},Se("next").onclick=()=>mo({type:"nextVisit"}),Se("reset").onclick=()=>{mt||confirm("Reset progress in "+(ln==="demo"?"the short demo":"48-hour mode")+"? The other mode will be kept.")&&(ht=uo(ln),ur(),sa(),Ri(),Lt("A fresh start. Gather three glows along your path."))}}function fh(){if(!dn||!Cn)return{label:"Loading your island…"};if(mt)return{label:mt.type==="place"?"Leaving a little light…":"Tending the light…"};const i=Fi.find(e=>e.visible&&Math.hypot(we.position.x-e.position.x,we.position.z-e.position.z)<.9);if(i)return{label:"Gather glow · E",run:()=>mo({type:"collect",index:i.userData.index})};if(qi.visible&&Math.hypot(we.position.x-sn[0],we.position.z-sn[1])<1){const e=Cs();return{label:e?jt(e,Qn())==="ash"?"A trace of their visit":e.growthGranted?"A shared memory":e.recipient===Je?"Tend lantern · 1 glow · E":"Your light waits for them":"Leave lantern · 3 glows · E",run:Kp}}return Math.hypot(we.position.x-bs[0],we.position.z-bs[1])<.85?{label:dt===Je?"Visit friend · E":"Return home · E",run:dh}:!ht.growth&&we.position.z>5.8&&Math.abs(we.position.x)<1.4?{label:"A shared path · not open yet",run:()=>Lt("Tending a friend’s lantern will open this path.")}:{label:"Explore at your own pace"}}lt||(Se("interact").onclick=()=>fh().run?.());addEventListener("keydown",i=>{["INPUT","SELECT","TEXTAREA"].includes(i.target.tagName)||(["KeyW","KeyA","KeyS","KeyD","KeyE","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),i.target.tagName==="BUTTON"&&i.target.blur(),$t.add(i.code),i.code==="KeyE"&&!i.repeat&&(lt?.active?lt.interact():fh().run?.()),["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&(or.active&&(or.skip(),$t.add(i.code)),Xt=null,si=null))});addEventListener("keyup",i=>$t.delete(i.code));addEventListener("blur",()=>$t.clear());document.addEventListener("visibilitychange",()=>$t.clear());const t_=[[-4.8,-1.6,1.6],[3,-4.2,1.1],[4,-1.8,.8]];function xA(i,e){if(Ft)return Xu(i,e)&&(!Ss||Math.hypot(i-Ss.actor.position.x,e-Ss.actor.position.z)>.72);if(lt?.active)return co(i,e,lt.level,lt.finished);const t=Math.hypot(i+.4,e)<6.9,n=ht.growth>0&&(Math.abs(i)<.72&&e>=6&&e<=10.6||Math.hypot(i,e-11)<2.25);return(t||n)&&!t_.some(([s,r,a])=>Math.hypot(i-s,e-r)<a)&&!(!ht.growth&&e>6.5&&Math.abs(i)<1.2)}It.domElement.addEventListener("pointerdown",i=>{$i||or.active||(Rn={x:i.clientX,y:i.clientY,moved:!1},It.domElement.setPointerCapture(i.pointerId))});It.domElement.addEventListener("pointermove",i=>{if(Rn){const e=i.clientX-Rn.x;Math.abs(e)+Math.abs(i.clientY-Rn.y)>3&&(Rn.moved=!0),Rn.moved&&(wn=null,un-=e*.006,As=nt.clamp(As+(Rn.y-i.clientY)*.006,-.89,1.44)),Rn.x=i.clientX,Rn.y=i.clientY}});It.domElement.addEventListener("pointerup",i=>{if(Rn&&!Rn.moved&&dn&&Cn&&!lt?.locked){const e=new up,t=new N;e.setFromCamera(new ge(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),xt);const n=new ks(Op,Ft?-ns:-Zt);let s=e.ray.intersectPlane(n,t);if(s&&!Ft)for(let r=0;r<4&&(n.constant=-Ln(t.x,t.z),s=e.ray.intersectPlane(n,t),!!s);r++);s&&xA(t.x,t.z)&&(lt?.active?(lt.cancelHarvest(),CA([t.x,t.z],null)):Vi(t.x,t.z,null))}Rn=null});It.domElement.addEventListener("pointercancel",()=>Rn=null);async function n_(){const i=await Nv(Ya);hh=i,Jt=Bv(it,Zt,i,tr),Jt.update(0,!1),Ms=Jt.home,ja=TM(),ys=ja.clone(!0),ys.scale.setScalar(.63);const e=ys.clone(!0);e.position.y-=.315,xn.add(e),Ss=wM({scene:it,resident:Ts,walk:Es,lampModel:ys,contact:po}),Ha=Rp({resident:Ts,actor:we,mixer:er,walk:Es,hand:VA,held:xn,carryLight:KA}),we.traverse(r=>{r.isMesh&&(r.castShadow=!0,r.receiveShadow=!0)}),tr.traverse(r=>{r.isMesh&&(r.receiveShadow=!0,r.castShadow=!0)}),Ki=HM({trail:Jt,actor:we,sound:mi,record:r=>lt.record(r),say:Lt,burst:r=>Ut.burst(r)}),bA=eM(it,Fi,we),zp=lv(Jt.root,Ms,ja,tr);const t=new at;Jt.root.add(t),t.position.set(6.5,0,Tt*2),Lp=ev(t,(r,a)=>Bn(...yt([r,a],2)),An[2].lamps),Jt.water.quality(ci);const n=i.far[0].clone(!0);n.visible=!0,n.scale.multiplyScalar(.39),n.position.set(0,-1.13,0),n.rotation.y=-1.94,n.traverse(r=>{r.isMesh&&(r.material=r.material.clone(),r.material.emissive.setRGB(.073,.07,.083))}),gi.add(n);for(const r of[ra,qi,fa,ss,cr,fo,Is,pa,vo,aa])r.visible=!1;Fi.forEach(r=>r.visible=!1),Je="A",dt="A",ur(),Ha.update({dt:.01,at:performance.now(),moving:!1,floorAt:Ln}),lt.prepare(),dn=!0,Ri(),document.body.classList.remove("loading");const s=Se("start-normal");s.textContent="Enter your island",s.disabled=!1}async function i_(){document.body.classList.add("loading");try{const i=await Ya.loadAsync(lt?"./models/resident-refined.glb":"./models/resident-walk.glb");if(Ts=Kl(i.scene,1.3),Wv(Ts),we.add(Ts),VA=i.scene.getObjectByName("mixamorigRightHand"),er=new cp(i.scene),i.animations[0]&&(Es=er.clipAction(i.animations[0]),Es.play(),er.update(.55)),Lt("Loading your island and lantern…",60),lt){await n_();return}const[e,t]=await Promise.all([Ya.loadAsync("./models/island.glb"),Ya.loadAsync("./models/lantern-original.glb")]);Ms=Kl(e.scene,20),it.add(Ms);const n=new Fn().setFromObject(Ms);Ms.position.y-=n.max.y*.55;const s=Ms.clone(!0);s.scale.multiplyScalar(.38),s.position.multiplyScalar(.38),s.rotation.y=-Math.PI/2,s.traverse(a=>{if(a.isMesh){const o=A=>{const l=A.clone();return l.color?.lerp(new Me("#e2d8dd"),.1),l};a.material=Array.isArray(a.material)?a.material.map(o):o(a.material)}}),gi.add(s),Hv(Ms,It.capabilities.getMaxAnisotropy()),ys=Kl(t.scene,.315);const r=ys.clone(!0);r.position.y-=.315,xn.add(r),dn=!0,document.body.classList.remove("loading"),Ri(),Lt("A few glows are waiting along your path.")}catch(i){if(lt){const e=Se("start-normal");e.textContent="Island unavailable · Reload",e.disabled=!1,e.onclick=()=>location.reload()}Lt("Your island could not load. Refresh the page to try again.",120),console.error(i)}}function s_(){it.add(Zn.target),Object.assign(Zn.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:38}),Zn.shadow.camera.updateProjectionMatrix(),Zn.shadow.mapSize.set(1536,1536),Zn.shadow.normalBias=.018,Zn.shadow.bias=-21e-5,Zn.shadow.radius=2.5,new uv().load("./craft/kloppenheim_06_puresky_1k.hdr",i=>{const e=new jc(It);it.environment=e.fromEquirectangular(i).texture,it.environmentIntensity=.16,i.dispose(),e.dispose()},void 0,()=>console.warn("Sky reflections unavailable"))}const r_=new Me(16769206),a_=new Me(16774105),o_=new Me(16756848);function A_(i){if(Ft){it.environmentIntensity=.075;return}const e=$i?15:i.z,t=nt.smoothstep(e,36,48),n=nt.smoothstep(e,7,20)*(1-t);Zn.color.copy(r_).lerp(a_,n).lerp(o_,t),Zn.intensity=2.15-.23*n-.53*t,it.environmentIntensity=.145+.042*n-.055*t,$s.intensity=1.5+.025*n-.43*t,$s.color.setRGB(.78-.17*t,.88-.18*t,1),$s.groundColor.setRGB(.23,.2,.155);const s=Math.round(i.x*8)/8,r=Math.round(i.z*8)/8;Zn.target.position.set(s,0,r),Zn.position.set(s-10,10.4+4*n-4.6*t,r+7.5)}let _f=0;function em(){if(lt&&!dn)return;const i=Math.min(JG.getDelta(),.05),e=performance.now();let t=!1;if(ui=or.tick(i),WG(ui,xt.aspect),Ns.veil(ui?.cover??0),dn&&Cn&&!mt&&!lt?.locked){const s=Number($t.has("KeyD")||$t.has("ArrowRight"))-Number($t.has("KeyA")||$t.has("ArrowLeft")),r=Number($t.has("KeyS")||$t.has("ArrowDown"))-Number($t.has("KeyW")||$t.has("ArrowUp")),a=new N(s,0,r);if(s||r)pi(),wn=null,lt?.active&&lt.cancelHarvest(),a.normalize().applyAxisAngle(Op,un).multiplyScalar($t.has("ShiftLeft")||$t.has("ShiftRight")?4.25:2.18);else if(Xt){a.subVectors(Xt,we.position),a.y=0;const o=a.length();if(o<.09){we.position.set(Xt.x,Ln(Xt.x,Xt.z),Xt.z);const A=si;Xt=si=null,gn.setScalar(0),a.setScalar(0),A?.()}else a.normalize().multiplyScalar(Math.min(3.22,o/Math.max(.035,i)))}if(Ft&&!Xu(we.position.x,we.position.z)&&Wp(),Xt){const o=nt.damp(gn.length(),a.length(),18,i);gn.copy(a).setLength(Math.min(o,a.length()))}else gn.lerp(a,1-Math.exp(-(a.lengthSq()?13:20)*i));if(gn.lengthSq()<.005&&gn.setScalar(0),gn.lengthSq()){const o=we.position,A=o.x+gn.x*i,l=o.z+gn.z*i,c=o.x,u=o.z;if(xA(A,l)?o.set(A,Ln(A,l),l):Xt?(Xt=si=null,Lt(Ft?"Choose a little space beside your friend.":"The path bends here. Walk around the trees.",2)):xA(A,o.z)?o.set(A,Ln(A,o.z),o.z):xA(o.x,l)&&o.set(o.x,Ln(o.x,l),l),t=Math.hypot(o.x-c,o.z-u)>6e-4,t){const h=Math.atan2(o.x-c,o.z-u)-we.rotation.y;we.rotation.y+=Math.atan2(Math.sin(h),Math.cos(h))*(1-Math.exp(-14*i))}}}else gn.setScalar(0);if(Fa=t?gn.length():0,Ha){Ha.update({dt:i,at:e,speed:Fa,moving:t,gesture:mt,rest:Ei,wave:SA,pickup:Qp,floorAt:Ln,ambient:Ut.moving}),Ss?.update({dt:i,at:e,player:we,rest:Ei,ambient:Ut.moving});const s=Ei?"Rise":Ft&&Ss?.near(we)?"Rest together":"Rest";if(Se("rest").textContent!==s&&(Se("rest").textContent=s),mt&&e-mt.start>=1e3){const[r,a]=mt.point;Ut.burst(new N(r,Ln(r,a)+.35,a)),mt=null}}else er&&Es&&(Es.paused=!1,t?er.update(i):(Es.time=.55,er.update(0),Es.paused=!0));if(!Ha&&VA&&dn)if(we.updateMatrixWorld(!0),VA.getWorldPosition(vf),xn.position.copy(vf),xn.rotation.y=we.rotation.y,xn.visible=lt?.active||!ht.lamps.some(s=>s.sender===Je),KA.intensity=xn.visible?.64*(Ut.moving?1+.035*Math.sin(e*.0018):1):0,mt){const[s,r]=mt.point??sn,a=Math.min(1,(e-mt.start)/1e3);Ts.rotation.x=-Math.sin(a*Math.PI)*.18,mt.type==="place"&&(xn.visible=!0,xn.position.lerpVectors(mt.from,new N(s,Ln(s,r)+.365,r),a*a*(3-2*a))),a>=1&&(Ut.burst(new N(s,Ln(s,r)+.35,r)),Ts.rotation.x=0,mt=null,lt?.active||Ri())}else Ts.rotation.x=0;if(Jt){const s=Ut.moving?i:0;Ki.tick(s,e,!Ft&&!$i&&Cn,ci),t?(AA+=i*(2.1+.7*Fa),AA>=1&&(AA%=1,Ki.step(),Ft||bA.foot(Ii(we.position.z)),mi.event(Fa>3?"run":"step",we.position))):AA=.72,Ft?Se("frame-view").hidden=Math.hypot(we.position.x-ii[0],we.position.z-(ii[1]-.5))<.25&&Math.abs(un+Math.PI/2)<.14&&Math.abs(As)<.12:Se("frame-view").hidden=!0;const r=Ft||$i;Jt.tick(s,we.position,Ki.counts,ci,r),zp.update(s,we.position,Ki.rows[0],ci,r),Lp.update(s,Ki.counts[2],ci,!r&&Math.abs(we.position.z-56)<22),A_(we.position);const a=t||mt||ui||Ei||SA>e-1800?{low:88,medium:32,high:0}[ci]:{low:460,medium:180,high:120}[ci];if(e-_f>=a&&(It.shadowMap.needsUpdate=!0,_f=e),mi.update({actor:we,camera:xt,level:Ii(we.position.z),view:Ft,moving:t,rest:Ei}),wn!==null){const o=wn-un;un+=Math.atan2(Math.sin(o),Math.cos(o))*(1-Math.exp(-5*i))}}if($i){const s=Math.max(42,99/xt.aspect);xt.position.lerp(new N(-s*.83,Zt+s*.65,Tt+s*.25),1-Math.exp(-7*i)),xt.lookAt(0,Zt,Tt)}else if(!Cn&&lt&&dn){const s=Ut.moving?Math.sin(e*18e-5)*.105:0;xt.position.set(-6.7,1.36+s,-1.36+s),xt.lookAt(-1.8,.08,-2.48)}else $p(!1,i);if(oh?.update(xt,we,Jt?.showReward,i,Ut.moving,ui),po.position.set(we.position.x,we.position.y+(Ft?.045:.032),we.position.z),po.material.opacity=Ft?.76:.42,Fi.forEach((s,r)=>{Ut.moving&&(s.rotation.y+=i),s.position.y=Ln(s.position.x,s.position.z)+.5+(Ut.moving?Math.sin(e*.0018+r)*.045:0),s.scale.setScalar(Ut.moving?1+Math.sin(e*.002+r)*.07:1)}),lt?.active)lt.frame(xt,e),bA.tick(Ut.moving?i:0,e,ci,$i||Ft),Vr||(Vr=e),cA++,e-Vr>=1200&&(Se("stage-menu").open&&(Se("frame-rate").textContent=Math.round(cA*1e3/(e-Vr))+" fps"),HG(cA*1e3/(e-Vr)),Vr=e,cA=0),e>uu&&(Se("msg").textContent="");else if(!lt){const s=Cs(),r=s?jt(s,Qn()):null;r!==Hp&&dn&&Ri();const a=Ut.moving?1+.035*Math.sin(e*.0017):1;$A.intensity=(s?4*wA(s,Qn())*a:0)*(mt?.type==="renew"?1+Math.sin((e-mt.start)/1e3*Math.PI):1);const o=s?wA(s,Qn()):0;if(ss.visible=!!s&&r!=="ash",ss.material.opacity=o*.8*a,ss.scale.setScalar(.5+.5*o),ra.visible=r!=="ash",qi.material.color.set(r==="ash"?8358272:15258268),e-Mf>120){Mf=e;const A=Se("lamp-test");if(A.hidden=ln!=="demo"||!s,s){const u=Math.max(0,Math.floor((Qn()-s.lastLitAt)/1e3));A.textContent=`Lantern: ${r} · ${Math.round(o*100)}% brightness · ${Math.floor(u/60)}:${String(u%60).padStart(2,"0")} elapsed`}const l=fh();Se("interact").textContent=l.label,Se("interact").disabled=!l.run||!!mt||!Cn;const c=Cs();Xa.button.textContent=c?jt(c,Qn())==="ash"?"Visit trace":c.growthGranted?"Shared memory":c.recipient===Je?"Tend · 1 glow":"A light for them":"Leave lantern · 3",Xa.button.setAttribute("aria-label",c?jt(c,Qn())==="ash"?"Visit ash":c.growthGranted?"Visit shared memory":c.recipient===Je?"Tend lantern · 1 glow":"Visit your lantern":"Leave lantern · 3 glows"),Ja.button.textContent=dt===Je?"Visit friend":"Return home",Ja.button.setAttribute("aria-label",Ja.button.textContent),lA.button.textContent=ht.growth?"Walk to the grove":"A shared path · closed",lA.button.setAttribute("aria-label",lA.button.textContent),ht.growth>0&&(Se("continue").hidden=we.position.z>9);for(const u of Yp){u.button.dataset.label=u.coin?"Gather a glow":u.button.getAttribute("aria-label").replace("Leave lantern · 3 glows","Leave a light · 3"),u.button.classList.toggle("near",Math.hypot(we.position.x-u.pos.x,we.position.z-u.pos.z)<1.3);const h=u.pos.clone().project(xt),d=(u!==Xa||qi.visible)&&!(u===lA&&we.position.z>9)&&dn&&Cn&&h.z<1&&h.z>-1&&Math.abs(h.x)<.94&&Math.abs(h.y)<.82&&(!u.coin||u.coin.visible);if(u.button.hidden=!d,u.button.disabled=!!mt,d){const p=u.button.offsetWidth/2+12;u.button.style.left=Math.max(p,Math.min(innerWidth-p,(h.x*.5+.5)*innerWidth))+"px",u.button.style.top=(-h.y*.5+.5)*innerHeight+"px"}}e>uu&&(Se("msg").textContent=Xt?"Walking… You can take over with WASD.":ht.growth>0&&we.position.z>9?"The grove · a little space you opened together.":"")}}const n=lt?.active?Math.max(0,Math.min(we.position.z-2,Tt*2)):0;gi.position.z=n+6.8,Ut.update(i,n,$i,gi,lt?.active?lt.level:0,we.position),Ns.render(i)}let hu=performance.now();function tm(i){requestAnimationFrame(tm),!document.hidden&&(hu=i,em())}requestAnimationFrame(tm);setInterval(()=>{!document.hidden&&performance.now()-hu>150&&(hu=performance.now(),em())},1e3/30);addEventListener("resize",()=>{xt.aspect=innerWidth/innerHeight,xt.updateProjectionMatrix(),It.setSize(innerWidth,innerHeight),lt?TA(ci):Ns.resize()});lt&&(YG(),XG(),s_());ur();Ri();i_();

(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const A of i)if(A.type==="childList")for(const r of A.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const A={};return i.integrity&&(A.integrity=i.integrity),i.referrerPolicy&&(A.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?A.credentials="include":i.crossOrigin==="anonymous"?A.credentials="omit":A.credentials="same-origin",A}function n(i){if(i.ep)return;i.ep=!0;const A=t(i);fetch(i.href,A)}})();const $l="182",Zf=0,hh=1,vf=2,ao=1,Mf=2,FA=3,yi=0,tn=1,On=2,ti=0,Os=1,Xs=2,uh=3,dh=4,Ef=5,As=100,yf=101,Sf=102,bf=103,wf=104,Tf=200,Cf=201,Bf=202,If=203,Qa=204,Xa=205,Df=206,Nf=207,Pf=208,Ff=209,Uf=210,Lf=211,Of=212,Vf=213,Wf=214,Ya=0,Ja=1,ja=2,Ys=3,Ka=4,qa=5,$a=6,el=7,Xu=0,Hf=1,zf=2,ni=0,ec=1,tc=2,nc=3,Io=4,ic=5,sc=6,Ac=7,fh="attached",Qf="detached",Yu=300,ls=301,Js=302,tl=303,nl=304,Do=306,js=1e3,$n=1001,Go=1002,Ft=1003,Ju=1004,UA=1005,Ut=1006,lo=1007,Gi=1008,Zn=1009,ju=1010,Ku=1011,$A=1012,rc=1013,si=1014,Bn=1015,vn=1016,oc=1017,ac=1018,er=1020,qu=35902,$u=35899,ed=1021,td=1022,In=1023,Si=1026,as=1027,lc=1028,cc=1029,Ks=1030,hc=1031,uc=1033,co=33776,ho=33777,uo=33778,fo=33779,il=35840,sl=35841,Al=35842,rl=35843,ol=36196,al=37492,ll=37496,cl=37488,hl=37489,ul=37490,dl=37491,fl=37808,pl=37809,ml=37810,gl=37811,Rl=37812,kl=37813,Gl=37814,xl=37815,_l=37816,Zl=37817,vl=37818,Ml=37819,El=37820,yl=37821,Sl=36492,bl=36494,wl=36495,Tl=36283,Cl=36284,Bl=36285,Il=36286,Xf=2200,Yf=2201,Jf=2202,tr=2300,nr=2301,$o=2302,Fs=2400,Us=2401,xo=2402,dc=2500,jf=2501,Kf=0,nd=1,Dl=2,qf=3200,id=0,$f=1,Li="",Pt="srgb",cn="srgb-linear",_o="linear",dt="srgb",ms=7680,ph=519,ep=512,tp=513,np=514,fc=515,ip=516,sp=517,pc=518,Ap=519,Nl=35044,mh="300 es",ei=2e3,Zo=2001;function sd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function rp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ir(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function op(){const s=ir("canvas");return s.style.display="block",s}const gh={};function vo(...s){const e="THREE."+s.shift();console.log(e,...s)}function Ce(...s){const e="THREE."+s.shift();console.warn(e,...s)}function Pe(...s){const e="THREE."+s.shift();console.error(e,...s)}function sr(...s){const e=s.join(" ");e in gh||(gh[e]=!0,Ce(...s))}function ap(s,e,t){return new Promise(function(n,i){function A(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(A,t);break;default:n()}}setTimeout(A,t)})}class us{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const A=i.indexOf(t);A!==-1&&i.splice(A,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let A=0,r=i.length;A<r;A++)i[A].call(this,e);e.target=null}}}const Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Rh=1234567;const VA=Math.PI/180,qs=180/Math.PI;function Nn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[s&255]+Kt[s>>8&255]+Kt[s>>16&255]+Kt[s>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function $e(s,e,t){return Math.max(e,Math.min(t,s))}function mc(s,e){return(s%e+e)%e}function lp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function cp(s,e,t){return s!==e?(t-s)/(e-s):0}function WA(s,e,t){return(1-t)*s+t*e}function hp(s,e,t,n){return WA(s,e,1-Math.exp(-t*n))}function up(s,e=1){return e-Math.abs(mc(s,e*2)-e)}function dp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function fp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function pp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function mp(s,e){return s+Math.random()*(e-s)}function gp(s){return s*(.5-Math.random())}function Rp(s){s!==void 0&&(Rh=s);let e=Rh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kp(s){return s*VA}function Gp(s){return s*qs}function xp(s){return(s&s-1)===0&&s!==0}function _p(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Zp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function vp(s,e,t,n,i){const A=Math.cos,r=Math.sin,o=A(t/2),a=r(t/2),l=A((e+n)/2),c=r((e+n)/2),h=A((e-n)/2),u=r((e-n)/2),d=A((n-e)/2),m=r((n-e)/2);switch(i){case"XYX":s.set(o*c,a*h,a*u,o*l);break;case"YZY":s.set(a*u,o*c,a*h,o*l);break;case"ZXZ":s.set(a*h,a*u,o*c,o*l);break;case"XZX":s.set(o*c,a*m,a*d,o*l);break;case"YXY":s.set(a*d,o*c,a*m,o*l);break;case"ZYZ":s.set(a*m,a*d,o*c,o*l);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Vn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function gt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const gi={DEG2RAD:VA,RAD2DEG:qs,generateUUID:Nn,clamp:$e,euclideanModulo:mc,mapLinear:lp,inverseLerp:cp,lerp:WA,damp:hp,pingpong:up,smoothstep:dp,smootherstep:fp,randInt:pp,randFloat:mp,randFloatSpread:gp,seededRandom:Rp,degToRad:kp,radToDeg:Gp,isPowerOfTwo:xp,ceilPowerOfTwo:_p,floorPowerOfTwo:Zp,setQuaternionFromProperEuler:vp,normalize:gt,denormalize:Vn};class re{constructor(e=0,t=0){re.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),A=this.x-e.x,r=this.y-e.y;return this.x=A*n-r*i+e.x,this.y=A*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,A,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=A[r+0],d=A[r+1],m=A[r+2],g=A[r+3];if(o<=0){e[t+0]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(o>=1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(h!==g||a!==u||l!==d||c!==m){let p=a*u+l*d+c*m+h*g;p<0&&(u=-u,d=-d,m=-m,g=-g,p=-p);let f=1-o;if(p<.9995){const _=Math.acos(p),x=Math.sin(_);f=Math.sin(f*_)/x,o=Math.sin(o*_)/x,a=a*f+u*o,l=l*f+d*o,c=c*f+m*o,h=h*f+g*o}else{a=a*f+u*o,l=l*f+d*o,c=c*f+m*o,h=h*f+g*o;const _=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=_,l*=_,c*=_,h*=_}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,A,r){const o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=A[r],u=A[r+1],d=A[r+2],m=A[r+3];return e[t]=o*m+c*h+a*d-l*u,e[t+1]=a*m+c*u+l*h-o*d,e[t+2]=l*m+c*d+o*u-a*h,e[t+3]=c*m-o*h-a*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,A=e._z,r=e._order,o=Math.cos,a=Math.sin,l=o(n/2),c=o(i/2),h=o(A/2),u=a(n/2),d=a(i/2),m=a(A/2);switch(r){case"XYZ":this._x=u*c*h+l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h-u*d*m;break;case"YXZ":this._x=u*c*h+l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h+u*d*m;break;case"ZXY":this._x=u*c*h-l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h-u*d*m;break;case"ZYX":this._x=u*c*h-l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h+u*d*m;break;case"YZX":this._x=u*c*h+l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h-u*d*m;break;case"XZY":this._x=u*c*h-l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h+u*d*m;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],A=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10],u=n+o+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-a)*d,this._y=(A-l)*d,this._z=(r-i)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(c-a)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(A+l)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(A-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(a+c)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(r-i)/d,this._x=(A+l)/d,this._y=(a+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,A=e._z,r=e._w,o=t._x,a=t._y,l=t._z,c=t._w;return this._x=n*c+r*o+i*l-A*a,this._y=i*c+r*a+A*o-n*l,this._z=A*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-A*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,A=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,A=-A,r=-r,o=-o);let a=1-t;if(o<.9995){const l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,t=Math.sin(t*l)/c,this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+A*t,this._w=this._w*a+r*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+A*t,this._w=this._w*a+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),A=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),A*Math.sin(t),A*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(e=0,t=0,n=0){T.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,A=e.elements;return this.x=A[0]*t+A[3]*n+A[6]*i,this.y=A[1]*t+A[4]*n+A[7]*i,this.z=A[2]*t+A[5]*n+A[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,A=e.elements,r=1/(A[3]*t+A[7]*n+A[11]*i+A[15]);return this.x=(A[0]*t+A[4]*n+A[8]*i+A[12])*r,this.y=(A[1]*t+A[5]*n+A[9]*i+A[13])*r,this.z=(A[2]*t+A[6]*n+A[10]*i+A[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,A=e.x,r=e.y,o=e.z,a=e.w,l=2*(r*i-o*n),c=2*(o*t-A*i),h=2*(A*n-r*t);return this.x=t+a*l+r*h-o*c,this.y=n+a*c+o*l-A*h,this.z=i+a*h+A*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,A=e.elements;return this.x=A[0]*t+A[4]*n+A[8]*i,this.y=A[1]*t+A[5]*n+A[9]*i,this.z=A[2]*t+A[6]*n+A[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,A=e.z,r=t.x,o=t.y,a=t.z;return this.x=i*a-A*o,this.y=A*r-n*a,this.z=n*o-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ea.copy(this).projectOnVector(e),this.sub(ea)}reflect(e){return this.sub(ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ea=new T,kh=new Wn;class Xe{constructor(e,t,n,i,A,r,o,a,l){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,A,r,o,a,l)}set(e,t,n,i,A,r,o,a,l){const c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=A,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,A=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],m=n[8],g=i[0],p=i[3],f=i[6],_=i[1],x=i[4],G=i[7],v=i[2],y=i[5],E=i[8];return A[0]=r*g+o*_+a*v,A[3]=r*p+o*x+a*y,A[6]=r*f+o*G+a*E,A[1]=l*g+c*_+h*v,A[4]=l*p+c*x+h*y,A[7]=l*f+c*G+h*E,A[2]=u*g+d*_+m*v,A[5]=u*p+d*x+m*y,A[8]=u*f+d*G+m*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],A=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*r*c-t*o*l-n*A*c+n*o*a+i*A*l-i*r*a}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],A=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=c*r-o*l,u=o*a-c*A,d=l*A-r*a,m=t*h+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=h*g,e[1]=(i*l-c*n)*g,e[2]=(o*n-i*r)*g,e[3]=u*g,e[4]=(c*t-i*a)*g,e[5]=(i*A-o*t)*g,e[6]=d*g,e[7]=(n*a-l*t)*g,e[8]=(r*t-n*A)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,A,r,o){const a=Math.cos(A),l=Math.sin(A);return this.set(n*a,n*l,-n*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ta.makeScale(e,t)),this}rotate(e){return this.premultiply(ta.makeRotation(-e)),this}translate(e,t){return this.premultiply(ta.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ta=new Xe,Gh=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xh=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mp(){const s={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(i,A,r){return this.enabled===!1||A===r||!A||!r||(this.spaces[A].transfer===dt&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b)),this.spaces[A].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[A].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===dt&&(i.r=Vs(i.r),i.g=Vs(i.g),i.b=Vs(i.b))),i},workingToColorSpace:function(i,A){return this.convert(i,this.workingColorSpace,A)},colorSpaceToWorking:function(i,A){return this.convert(i,A,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Li?_o:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,A=this.workingColorSpace){return i.fromArray(this.spaces[A].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,A,r){return i.copy(this.spaces[A].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,A){return sr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,A)},toWorkingColorSpace:function(i,A){return sr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,A)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[cn]:{primaries:e,whitePoint:n,transfer:_o,toXYZ:Gh,fromXYZ:xh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Gh,fromXYZ:xh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),s}const At=Mp();function Zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Vs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let gs;class Ep{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gs===void 0&&(gs=ir("canvas")),gs.width=e.width,gs.height=e.height;const i=gs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ir("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),A=i.data;for(let r=0;r<A.length;r++)A[r]=Zi(A[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let yp=0;class gc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let A;if(Array.isArray(i)){A=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?A.push(na(i[r].image)):A.push(na(i[r]))}else A=na(i);n.url=A}return t||(e.images[this.uuid]=n),n}}function na(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ep.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}let Sp=0;const ia=new T;class Vt extends us{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=$n,i=$n,A=Ut,r=Gi,o=In,a=Zn,l=Vt.DEFAULT_ANISOTROPY,c=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Nn(),this.name="",this.source=new gc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=A,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ia).x}get height(){return this.source.getSize(ia).y}get depth(){return this.source.getSize(ia).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case js:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case js:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Yu;Vt.DEFAULT_ANISOTROPY=1;class vt{constructor(e=0,t=0,n=0,i=1){vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,A=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*A,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*A,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*A,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*A,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,A;const a=e.elements,l=a[0],c=a[4],h=a[8],u=a[1],d=a[5],m=a[9],g=a[2],p=a[6],f=a[10];if(Math.abs(c-u)<.01&&Math.abs(h-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+g)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,G=(d+1)/2,v=(f+1)/2,y=(c+u)/4,E=(h+g)/4,S=(m+p)/4;return x>G&&x>v?x<.01?(n=0,i=.707106781,A=.707106781):(n=Math.sqrt(x),i=y/n,A=E/n):G>v?G<.01?(n=.707106781,i=0,A=.707106781):(i=Math.sqrt(G),n=y/i,A=S/i):v<.01?(n=.707106781,i=.707106781,A=0):(A=Math.sqrt(v),n=E/A,i=S/A),this.set(n,i,A,t),this}let _=Math.sqrt((p-m)*(p-m)+(h-g)*(h-g)+(u-c)*(u-c));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(h-g)/_,this.z=(u-c)/_,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bp extends us{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);const i={width:e,height:t,depth:n.depth},A=new Vt(i);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=A.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,A=this.textures.length;i<A;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new gc(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pn extends bp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ad extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wp extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class En{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const A=n.getAttribute("position");if(t===!0&&A!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=A.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Fn):Fn.fromBufferAttribute(A,r),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(e.matrixWorld),this.union(Mr)}const i=e.children;for(let A=0,r=i.length;A<r;A++)this.expandByObject(i[A],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_A),Er.subVectors(this.max,_A),Rs.subVectors(e.a,_A),ks.subVectors(e.b,_A),Gs.subVectors(e.c,_A),Ti.subVectors(ks,Rs),Ci.subVectors(Gs,ks),qi.subVectors(Rs,Gs);let t=[0,-Ti.z,Ti.y,0,-Ci.z,Ci.y,0,-qi.z,qi.y,Ti.z,0,-Ti.x,Ci.z,0,-Ci.x,qi.z,0,-qi.x,-Ti.y,Ti.x,0,-Ci.y,Ci.x,0,-qi.y,qi.x,0];return!sa(t,Rs,ks,Gs,Er)||(t=[1,0,0,0,1,0,0,0,1],!sa(t,Rs,ks,Gs,Er))?!1:(yr.crossVectors(Ti,Ci),t=[yr.x,yr.y,yr.z],sa(t,Rs,ks,Gs,Er))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const hi=[new T,new T,new T,new T,new T,new T,new T,new T],Fn=new T,Mr=new En,Rs=new T,ks=new T,Gs=new T,Ti=new T,Ci=new T,qi=new T,_A=new T,Er=new T,yr=new T,$i=new T;function sa(s,e,t,n,i){for(let A=0,r=s.length-3;A<=r;A+=3){$i.fromArray(s,A);const o=i.x*Math.abs($i.x)+i.y*Math.abs($i.y)+i.z*Math.abs($i.z),a=e.dot($i),l=t.dot($i),c=n.dot($i);if(Math.max(-Math.max(a,l,c),Math.min(a,l,c))>o)return!1}return!0}const Tp=new En,ZA=new T,Aa=new T;class oi{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Tp.setFromPoints(e).getCenter(n);let i=0;for(let A=0,r=e.length;A<r;A++)i=Math.max(i,n.distanceToSquared(e[A]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ZA.subVectors(e,this.center);const t=ZA.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ZA,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Aa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ZA.copy(e.center).add(Aa)),this.expandByPoint(ZA.copy(e.center).sub(Aa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ui=new T,ra=new T,Sr=new T,Bi=new T,oa=new T,br=new T,aa=new T;class Rr{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ra.copy(e).add(t).multiplyScalar(.5),Sr.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(ra);const A=e.distanceTo(t)*.5,r=-this.direction.dot(Sr),o=Bi.dot(this.direction),a=-Bi.dot(Sr),l=Bi.lengthSq(),c=Math.abs(1-r*r);let h,u,d,m;if(c>0)if(h=r*a-o,u=r*o-a,m=A*c,h>=0)if(u>=-m)if(u<=m){const g=1/c;h*=g,u*=g,d=h*(h+r*u+2*o)+u*(r*h+u+2*a)+l}else u=A,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else u=-A,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else u<=-m?(h=Math.max(0,-(-r*A+o)),u=h>0?-A:Math.min(Math.max(-A,-a),A),d=-h*h+u*(u+2*a)+l):u<=m?(h=0,u=Math.min(Math.max(-A,-a),A),d=u*(u+2*a)+l):(h=Math.max(0,-(r*A+o)),u=h>0?A:Math.min(Math.max(-A,-a),A),d=-h*h+u*(u+2*a)+l);else u=r>0?-A:A,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(ra).addScaledVector(Sr,u),d}intersectSphere(e,t){ui.subVectors(e.center,this.origin);const n=ui.dot(this.direction),i=ui.dot(ui)-n*n,A=e.radius*e.radius;if(i>A)return null;const r=Math.sqrt(A-i),o=n-r,a=n+r;return a<0?null:o<0?this.at(a,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,A,r,o,a;const l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),c>=0?(A=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c):(A=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c),n>r||A>i||((A>n||isNaN(n))&&(n=A),(r<i||isNaN(i))&&(i=r),h>=0?(o=(e.min.z-u.z)*h,a=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,a=(e.min.z-u.z)*h),n>a||o>i)||((o>n||n!==n)&&(n=o),(a<i||i!==i)&&(i=a),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,i,A){oa.subVectors(t,e),br.subVectors(n,e),aa.crossVectors(oa,br);let r=this.direction.dot(aa),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Bi.subVectors(this.origin,e);const a=o*this.direction.dot(br.crossVectors(Bi,br));if(a<0)return null;const l=o*this.direction.dot(oa.cross(Bi));if(l<0||a+l>r)return null;const c=-o*Bi.dot(aa);return c<0?null:this.at(c/r,A)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe{constructor(e,t,n,i,A,r,o,a,l,c,h,u,d,m,g,p){Qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,A,r,o,a,l,c,h,u,d,m,g,p)}set(e,t,n,i,A,r,o,a,l,c,h,u,d,m,g,p){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=A,f[5]=r,f[9]=o,f[13]=a,f[2]=l,f[6]=c,f[10]=h,f[14]=u,f[3]=d,f[7]=m,f[11]=g,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,i=1/xs.setFromMatrixColumn(e,0).length(),A=1/xs.setFromMatrixColumn(e,1).length(),r=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*A,t[5]=n[5]*A,t[6]=n[6]*A,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,A=e.z,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(A),h=Math.sin(A);if(e.order==="XYZ"){const u=r*c,d=r*h,m=o*c,g=o*h;t[0]=a*c,t[4]=-a*h,t[8]=l,t[1]=d+m*l,t[5]=u-g*l,t[9]=-o*a,t[2]=g-u*l,t[6]=m+d*l,t[10]=r*a}else if(e.order==="YXZ"){const u=a*c,d=a*h,m=l*c,g=l*h;t[0]=u+g*o,t[4]=m*o-d,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-o,t[2]=d*o-m,t[6]=g+u*o,t[10]=r*a}else if(e.order==="ZXY"){const u=a*c,d=a*h,m=l*c,g=l*h;t[0]=u-g*o,t[4]=-r*h,t[8]=m+d*o,t[1]=d+m*o,t[5]=r*c,t[9]=g-u*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){const u=r*c,d=r*h,m=o*c,g=o*h;t[0]=a*c,t[4]=m*l-d,t[8]=u*l+g,t[1]=a*h,t[5]=g*l+u,t[9]=d*l-m,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){const u=r*a,d=r*l,m=o*a,g=o*l;t[0]=a*c,t[4]=g-u*h,t[8]=m*h+d,t[1]=h,t[5]=r*c,t[9]=-o*c,t[2]=-l*c,t[6]=d*h+m,t[10]=u-g*h}else if(e.order==="XZY"){const u=r*a,d=r*l,m=o*a,g=o*l;t[0]=a*c,t[4]=-h,t[8]=l*c,t[1]=u*h+g,t[5]=r*c,t[9]=d*h-m,t[2]=m*h-d,t[6]=o*c,t[10]=g*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cp,e,Bp)}lookAt(e,t,n){const i=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),Ii.crossVectors(n,Gn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),Ii.crossVectors(n,Gn)),Ii.normalize(),wr.crossVectors(Gn,Ii),i[0]=Ii.x,i[4]=wr.x,i[8]=Gn.x,i[1]=Ii.y,i[5]=wr.y,i[9]=Gn.y,i[2]=Ii.z,i[6]=wr.z,i[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,A=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],m=n[2],g=n[6],p=n[10],f=n[14],_=n[3],x=n[7],G=n[11],v=n[15],y=i[0],E=i[4],S=i[8],R=i[12],Z=i[1],w=i[5],B=i[9],D=i[13],L=i[2],V=i[6],z=i[10],W=i[14],$=i[3],pe=i[7],ee=i[11],ke=i[15];return A[0]=r*y+o*Z+a*L+l*$,A[4]=r*E+o*w+a*V+l*pe,A[8]=r*S+o*B+a*z+l*ee,A[12]=r*R+o*D+a*W+l*ke,A[1]=c*y+h*Z+u*L+d*$,A[5]=c*E+h*w+u*V+d*pe,A[9]=c*S+h*B+u*z+d*ee,A[13]=c*R+h*D+u*W+d*ke,A[2]=m*y+g*Z+p*L+f*$,A[6]=m*E+g*w+p*V+f*pe,A[10]=m*S+g*B+p*z+f*ee,A[14]=m*R+g*D+p*W+f*ke,A[3]=_*y+x*Z+G*L+v*$,A[7]=_*E+x*w+G*V+v*pe,A[11]=_*S+x*B+G*z+v*ee,A[15]=_*R+x*D+G*W+v*ke,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],A=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],h=e[6],u=e[10],d=e[14],m=e[3],g=e[7],p=e[11],f=e[15],_=a*d-l*u,x=o*d-l*h,G=o*u-a*h,v=r*d-l*c,y=r*u-a*c,E=r*h-o*c;return t*(g*_-p*x+f*G)-n*(m*_-p*v+f*y)+i*(m*x-g*v+f*E)-A*(m*G-g*y+p*E)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],A=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=e[9],u=e[10],d=e[11],m=e[12],g=e[13],p=e[14],f=e[15],_=h*p*l-g*u*l+g*a*d-o*p*d-h*a*f+o*u*f,x=m*u*l-c*p*l-m*a*d+r*p*d+c*a*f-r*u*f,G=c*g*l-m*h*l+m*o*d-r*g*d-c*o*f+r*h*f,v=m*h*a-c*g*a-m*o*u+r*g*u+c*o*p-r*h*p,y=t*_+n*x+i*G+A*v;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/y;return e[0]=_*E,e[1]=(g*u*A-h*p*A-g*i*d+n*p*d+h*i*f-n*u*f)*E,e[2]=(o*p*A-g*a*A+g*i*l-n*p*l-o*i*f+n*a*f)*E,e[3]=(h*a*A-o*u*A-h*i*l+n*u*l+o*i*d-n*a*d)*E,e[4]=x*E,e[5]=(c*p*A-m*u*A+m*i*d-t*p*d-c*i*f+t*u*f)*E,e[6]=(m*a*A-r*p*A-m*i*l+t*p*l+r*i*f-t*a*f)*E,e[7]=(r*u*A-c*a*A+c*i*l-t*u*l-r*i*d+t*a*d)*E,e[8]=G*E,e[9]=(m*h*A-c*g*A-m*n*d+t*g*d+c*n*f-t*h*f)*E,e[10]=(r*g*A-m*o*A+m*n*l-t*g*l-r*n*f+t*o*f)*E,e[11]=(c*o*A-r*h*A-c*n*l+t*h*l+r*n*d-t*o*d)*E,e[12]=v*E,e[13]=(c*g*i-m*h*i+m*n*u-t*g*u-c*n*p+t*h*p)*E,e[14]=(m*o*i-r*g*i-m*n*a+t*g*a+r*n*p-t*o*p)*E,e[15]=(r*h*i-c*o*i+c*n*a-t*h*a-r*n*u+t*o*u)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,A=e.z;return t[0]*=n,t[4]*=i,t[8]*=A,t[1]*=n,t[5]*=i,t[9]*=A,t[2]*=n,t[6]*=i,t[10]*=A,t[3]*=n,t[7]*=i,t[11]*=A,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),A=1-n,r=e.x,o=e.y,a=e.z,l=A*r,c=A*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,A*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,A,r){return this.set(1,n,A,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,A=t._x,r=t._y,o=t._z,a=t._w,l=A+A,c=r+r,h=o+o,u=A*l,d=A*c,m=A*h,g=r*c,p=r*h,f=o*h,_=a*l,x=a*c,G=a*h,v=n.x,y=n.y,E=n.z;return i[0]=(1-(g+f))*v,i[1]=(d+G)*v,i[2]=(m-x)*v,i[3]=0,i[4]=(d-G)*y,i[5]=(1-(u+f))*y,i[6]=(p+_)*y,i[7]=0,i[8]=(m+x)*E,i[9]=(p-_)*E,i[10]=(1-(u+g))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;if(e.x=i[12],e.y=i[13],e.z=i[14],this.determinant()===0)return n.set(1,1,1),t.identity(),this;let A=xs.set(i[0],i[1],i[2]).length();const r=xs.set(i[4],i[5],i[6]).length(),o=xs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(A=-A),Un.copy(this);const l=1/A,c=1/r,h=1/o;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=c,Un.elements[5]*=c,Un.elements[6]*=c,Un.elements[8]*=h,Un.elements[9]*=h,Un.elements[10]*=h,t.setFromRotationMatrix(Un),n.x=A,n.y=r,n.z=o,this}makePerspective(e,t,n,i,A,r,o=ei,a=!1){const l=this.elements,c=2*A/(t-e),h=2*A/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let m,g;if(a)m=A/(r-A),g=r*A/(r-A);else if(o===ei)m=-(r+A)/(r-A),g=-2*r*A/(r-A);else if(o===Zo)m=-r/(r-A),g=-r*A/(r-A);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,A,r,o=ei,a=!1){const l=this.elements,c=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i);let m,g;if(a)m=1/(r-A),g=r/(r-A);else if(o===ei)m=-2/(r-A),g=-(r+A)/(r-A);else if(o===Zo)m=-1/(r-A),g=-A/(r-A);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const xs=new T,Un=new Qe,Cp=new T(0,0,0),Bp=new T(1,1,1),Ii=new T,wr=new T,Gn=new T,_h=new Qe,Zh=new Wn;class Ai{constructor(e=0,t=0,n=0,i=Ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,A=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,A)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-h,A),this._z=0);break;case"ZXY":this._x=Math.asin($e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(a,A));break;case"ZYX":this._y=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(a,A)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,A)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-$e(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,A)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _h.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_h,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ai.DEFAULT_ORDER="XYZ";class Rc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ip=0;const vh=new T,_s=new Wn,di=new Qe,Tr=new T,vA=new T,Dp=new T,Np=new Wn,Mh=new T(1,0,0),Eh=new T(0,1,0),yh=new T(0,0,1),Sh={type:"added"},Pp={type:"removed"},Zs={type:"childadded",child:null},la={type:"childremoved",child:null};class Mt extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new T,t=new Ai,n=new Wn,i=new T(1,1,1);function A(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(A),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Xe}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(Mh,e)}rotateY(e){return this.rotateOnAxis(Eh,e)}rotateZ(e){return this.rotateOnAxis(yh,e)}translateOnAxis(e,t){return vh.copy(e).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mh,e)}translateY(e){return this.translateOnAxis(Eh,e)}translateZ(e){return this.translateOnAxis(yh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),vA.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(vA,Tr,this.up):di.lookAt(Tr,vA,this.up),this.quaternion.setFromRotationMatrix(di),i&&(di.extractRotation(i.matrixWorld),_s.setFromRotationMatrix(di),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sh),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pp),la.child=e,this.dispatchEvent(la),la.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sh),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let A=0,r=i.length;A<r;A++)i[A].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vA,e,Dp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vA,Np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let A=0,r=i.length;A<r;A++)i[A].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function A(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=A(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){const h=a[l];A(e.shapes,h)}else A(e.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(A(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(A(e.materials,this.material[a]));i.material=o}else i.material=A(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const a=this.animations[o];i.animations.push(A(e.animations,a))}}if(t){const o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),m=r(e.nodes);o.length>0&&(n.geometries=o),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function r(o){const a=[];for(const l in o){const c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Mt.DEFAULT_UP=new T(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ln=new T,fi=new T,ca=new T,pi=new T,vs=new T,Ms=new T,bh=new T,ha=new T,ua=new T,da=new T,fa=new vt,pa=new vt,ma=new vt;class Cn{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ln.subVectors(e,t),i.cross(Ln);const A=i.lengthSq();return A>0?i.multiplyScalar(1/Math.sqrt(A)):i.set(0,0,0)}static getBarycoord(e,t,n,i,A){Ln.subVectors(i,t),fi.subVectors(n,t),ca.subVectors(e,t);const r=Ln.dot(Ln),o=Ln.dot(fi),a=Ln.dot(ca),l=fi.dot(fi),c=fi.dot(ca),h=r*l-o*o;if(h===0)return A.set(0,0,0),null;const u=1/h,d=(l*a-o*c)*u,m=(r*c-o*a)*u;return A.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,i,A,r,o,a){return this.getBarycoord(e,t,n,i,pi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(A,pi.x),a.addScaledVector(r,pi.y),a.addScaledVector(o,pi.z),a)}static getInterpolatedAttribute(e,t,n,i,A,r){return fa.setScalar(0),pa.setScalar(0),ma.setScalar(0),fa.fromBufferAttribute(e,t),pa.fromBufferAttribute(e,n),ma.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(fa,A.x),r.addScaledVector(pa,A.y),r.addScaledVector(ma,A.z),r}static isFrontFacing(e,t,n,i){return Ln.subVectors(n,t),fi.subVectors(e,t),Ln.cross(fi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Ln.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,A){return Cn.getInterpolation(e,this.a,this.b,this.c,t,n,i,A)}containsPoint(e){return Cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,A=this.c;let r,o;vs.subVectors(i,n),Ms.subVectors(A,n),ha.subVectors(e,n);const a=vs.dot(ha),l=Ms.dot(ha);if(a<=0&&l<=0)return t.copy(n);ua.subVectors(e,i);const c=vs.dot(ua),h=Ms.dot(ua);if(c>=0&&h<=c)return t.copy(i);const u=a*h-c*l;if(u<=0&&a>=0&&c<=0)return r=a/(a-c),t.copy(n).addScaledVector(vs,r);da.subVectors(e,A);const d=vs.dot(da),m=Ms.dot(da);if(m>=0&&d<=m)return t.copy(A);const g=d*l-a*m;if(g<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Ms,o);const p=c*m-d*h;if(p<=0&&h-c>=0&&d-m>=0)return bh.subVectors(A,i),o=(h-c)/(h-c+(d-m)),t.copy(i).addScaledVector(bh,o);const f=1/(p+g+u);return r=g*f,o=u*f,t.copy(n).addScaledVector(vs,r).addScaledVector(Ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function ga(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class _e{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=At.workingColorSpace){if(e=mc(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{const A=n<=.5?n*(1+t):n+t-n*t,r=2*n-A;this.r=ga(r,A,e+1/3),this.g=ga(r,A,e),this.b=ga(r,A,e-1/3)}return At.colorSpaceToWorking(this,i),this}setStyle(e,t=Pt){function n(A){A!==void 0&&parseFloat(A)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let A;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(A=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(A[4]),this.setRGB(Math.min(255,parseInt(A[1],10))/255,Math.min(255,parseInt(A[2],10))/255,Math.min(255,parseInt(A[3],10))/255,t);if(A=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(A[4]),this.setRGB(Math.min(100,parseInt(A[1],10))/100,Math.min(100,parseInt(A[2],10))/100,Math.min(100,parseInt(A[3],10))/100,t);break;case"hsl":case"hsla":if(A=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(A[4]),this.setHSL(parseFloat(A[1])/360,parseFloat(A[2])/100,parseFloat(A[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const A=i[1],r=A.length;if(r===3)return this.setRGB(parseInt(A.charAt(0),16)/15,parseInt(A.charAt(1),16)/15,parseInt(A.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(A,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const n=rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return At.workingToColorSpace(qt.copy(this),e),Math.round($e(qt.r*255,0,255))*65536+Math.round($e(qt.g*255,0,255))*256+Math.round($e(qt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(qt.copy(this),t);const n=qt.r,i=qt.g,A=qt.b,r=Math.max(n,i,A),o=Math.min(n,i,A);let a,l;const c=(o+r)/2;if(o===r)a=0,l=0;else{const h=r-o;switch(l=c<=.5?h/(r+o):h/(2-r-o),r){case n:a=(i-A)/h+(i<A?6:0);break;case i:a=(A-n)/h+2;break;case A:a=(n-i)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Pt){At.workingToColorSpace(qt.copy(this),e);const t=qt.r,n=qt.g,i=qt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Cr);const n=WA(Di.h,Cr.h,t),i=WA(Di.s,Cr.s,t),A=WA(Di.l,Cr.l,t);return this.setHSL(n,i,A),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,A=e.elements;return this.r=A[0]*t+A[3]*n+A[6]*i,this.g=A[1]*t+A[4]*n+A[7]*i,this.b=A[2]*t+A[5]*n+A[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qt=new _e;_e.NAMES=rd;let Fp=0;class Hn extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=Os,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qa,this.blendDst=Xa,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qa&&(n.blendSrc=this.blendSrc),this.blendDst!==Xa&&(n.blendDst=this.blendDst),this.blendEquation!==As&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ph&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(A){const r=[];for(const o in A){const a=A[o];delete a.metadata,r.push(a)}return r}if(t){const A=i(e.textures),r=i(e.images);A.length>0&&(n.textures=A),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let A=0;A!==i;++A)n[A]=t[A].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Lt extends Hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Dt=new T,Br=new re;let Up=0;class Xt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Up++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nl,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,A=this.itemSize;i<A;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Br.fromBufferAttribute(this,t),Br.applyMatrix3(e),this.setXY(t,Br.x,Br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,A){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),A=gt(A,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=A,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nl&&(e.usage=this.usage),e}}class od extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ad extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class lt extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Lp=0;const Sn=new Qe,Ra=new Mt,Es=new T,xn=new En,MA=new En,zt=new T;class Et extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sd(e)?ad:od)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const A=new Xe().getNormalMatrix(e);n.applyNormalMatrix(A),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return Ra.lookAt(e),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,A=e.length;i<A;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new lt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const A=e[i];t.setXYZ(i,A.x,A.y,A.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const A=t[n];xn.setFromBufferAttribute(A),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let A=0,r=t.length;A<r;A++){const o=t[A];MA.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(xn.min,MA.min),xn.expandByPoint(zt),zt.addVectors(xn.max,MA.max),xn.expandByPoint(zt)):(xn.expandByPoint(MA.min),xn.expandByPoint(MA.max))}xn.getCenter(n);let i=0;for(let A=0,r=e.count;A<r;A++)zt.fromBufferAttribute(e,A),i=Math.max(i,n.distanceToSquared(zt));if(t)for(let A=0,r=t.length;A<r;A++){const o=t[A],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)zt.fromBufferAttribute(o,l),a&&(Es.fromBufferAttribute(e,l),zt.add(Es)),i=Math.max(i,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,A=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],a=[];for(let S=0;S<n.count;S++)o[S]=new T,a[S]=new T;const l=new T,c=new T,h=new T,u=new re,d=new re,m=new re,g=new T,p=new T;function f(S,R,Z){l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,Z),u.fromBufferAttribute(A,S),d.fromBufferAttribute(A,R),m.fromBufferAttribute(A,Z),c.sub(l),h.sub(l),d.sub(u),m.sub(u);const w=1/(d.x*m.y-m.x*d.y);isFinite(w)&&(g.copy(c).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(w),p.copy(h).multiplyScalar(d.x).addScaledVector(c,-m.x).multiplyScalar(w),o[S].add(g),o[R].add(g),o[Z].add(g),a[S].add(p),a[R].add(p),a[Z].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let S=0,R=_.length;S<R;++S){const Z=_[S],w=Z.start,B=Z.count;for(let D=w,L=w+B;D<L;D+=3)f(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const x=new T,G=new T,v=new T,y=new T;function E(S){v.fromBufferAttribute(i,S),y.copy(v);const R=o[S];x.copy(R),x.sub(v.multiplyScalar(v.dot(R))).normalize(),G.crossVectors(y,R);const w=G.dot(a[S])<0?-1:1;r.setXYZW(S,x.x,x.y,x.z,w)}for(let S=0,R=_.length;S<R;++S){const Z=_[S],w=Z.start,B=Z.count;for(let D=w,L=w+B;D<L;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const i=new T,A=new T,r=new T,o=new T,a=new T,l=new T,c=new T,h=new T;if(e)for(let u=0,d=e.count;u<d;u+=3){const m=e.getX(u+0),g=e.getX(u+1),p=e.getX(u+2);i.fromBufferAttribute(t,m),A.fromBufferAttribute(t,g),r.fromBufferAttribute(t,p),c.subVectors(r,A),h.subVectors(i,A),c.cross(h),o.fromBufferAttribute(n,m),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),o.add(c),a.add(c),l.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),A.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,A),h.subVectors(i,A),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,a){const l=o.array,c=o.itemSize,h=o.normalized,u=new l.constructor(a.length*c);let d=0,m=0;for(let g=0,p=a.length;g<p;g++){o.isInterleavedBufferAttribute?d=a[g]*o.data.stride+o.offset:d=a[g]*c;for(let f=0;f<c;f++)u[m++]=l[d++]}return new Xt(u,c,h)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Et,n=this.index.array,i=this.attributes;for(const o in i){const a=i[o],l=e(a,n);t.setAttribute(o,l)}const A=this.morphAttributes;for(const o in A){const a=[],l=A[o];for(let c=0,h=l.length;c<h;c++){const u=l[c],d=e(u,n);a.push(d)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,a=r.length;o<a;o++){const l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const a=this.parameters;for(const l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const a in n){const l=n[a];e.data.attributes[a]=l.toJSON(e.data)}const i={};let A=!1;for(const a in this.morphAttributes){const l=this.morphAttributes[a],c=[];for(let h=0,u=l.length;h<u;h++){const d=l[h];c.push(d.toJSON(e.data))}c.length>0&&(i[a]=c,A=!0)}A&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const c=i[l];this.setAttribute(l,c.clone(t))}const A=e.morphAttributes;for(const l in A){const c=[],h=A[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,c=r.length;l<c;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wh=new Qe,es=new Rr,Ir=new oi,Th=new T,Dr=new T,Nr=new T,Pr=new T,ka=new T,Fr=new T,Ch=new T,Ur=new T;class et extends Mt{constructor(e=new Et,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let A=0,r=i.length;A<r;A++){const o=i[A].name||String(A);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=A}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,A=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(A&&o){Fr.set(0,0,0);for(let a=0,l=A.length;a<l;a++){const c=o[a],h=A[a];c!==0&&(ka.fromBufferAttribute(h,e),r?Fr.addScaledVector(ka,c):Fr.addScaledVector(ka.sub(t),c))}t.add(Fr)}return t}raycast(e,t){const n=this.geometry,i=this.material,A=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(A),es.copy(e.ray).recast(e.near),!(Ir.containsPoint(es.origin)===!1&&(es.intersectSphere(Ir,Th)===null||es.origin.distanceToSquared(Th)>(e.far-e.near)**2))&&(wh.copy(A).invert(),es.copy(e.ray).applyMatrix4(wh),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let i;const A=this.geometry,r=this.material,o=A.index,a=A.attributes.position,l=A.attributes.uv,c=A.attributes.uv1,h=A.attributes.normal,u=A.groups,d=A.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,g=u.length;m<g;m++){const p=u[m],f=r[p.materialIndex],_=Math.max(p.start,d.start),x=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let G=_,v=x;G<v;G+=3){const y=o.getX(G),E=o.getX(G+1),S=o.getX(G+2);i=Lr(this,f,e,n,l,c,h,y,E,S),i&&(i.faceIndex=Math.floor(G/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let p=m,f=g;p<f;p+=3){const _=o.getX(p),x=o.getX(p+1),G=o.getX(p+2);i=Lr(this,r,e,n,l,c,h,_,x,G),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(a!==void 0)if(Array.isArray(r))for(let m=0,g=u.length;m<g;m++){const p=u[m],f=r[p.materialIndex],_=Math.max(p.start,d.start),x=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let G=_,v=x;G<v;G+=3){const y=G,E=G+1,S=G+2;i=Lr(this,f,e,n,l,c,h,y,E,S),i&&(i.faceIndex=Math.floor(G/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let p=m,f=g;p<f;p+=3){const _=p,x=p+1,G=p+2;i=Lr(this,r,e,n,l,c,h,_,x,G),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function Op(s,e,t,n,i,A,r,o){let a;if(e.side===tn?a=n.intersectTriangle(r,A,i,!0,o):a=n.intersectTriangle(i,A,r,e.side===yi,o),a===null)return null;Ur.copy(o),Ur.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Ur);return l<t.near||l>t.far?null:{distance:l,point:Ur.clone(),object:s}}function Lr(s,e,t,n,i,A,r,o,a,l){s.getVertexPosition(o,Dr),s.getVertexPosition(a,Nr),s.getVertexPosition(l,Pr);const c=Op(s,e,t,n,Dr,Nr,Pr,Ch);if(c){const h=new T;Cn.getBarycoord(Ch,Dr,Nr,Pr,h),i&&(c.uv=Cn.getInterpolatedAttribute(i,o,a,l,h,new re)),A&&(c.uv1=Cn.getInterpolatedAttribute(A,o,a,l,h,new re)),r&&(c.normal=Cn.getInterpolatedAttribute(r,o,a,l,h,new T),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const u={a:o,b:a,c:l,normal:new T,materialIndex:0};Cn.getNormal(Dr,Nr,Pr,u.normal),c.face=u,c.barycoord=h}return c}class wi extends Et{constructor(e=1,t=1,n=1,i=1,A=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:A,depthSegments:r};const o=this;i=Math.floor(i),A=Math.floor(A),r=Math.floor(r);const a=[],l=[],c=[],h=[];let u=0,d=0;m("z","y","x",-1,-1,n,t,e,r,A,0),m("z","y","x",1,-1,n,t,-e,r,A,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,A,4),m("x","y","z",-1,-1,e,t,-n,i,A,5),this.setIndex(a),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2));function m(g,p,f,_,x,G,v,y,E,S,R){const Z=G/E,w=v/S,B=G/2,D=v/2,L=y/2,V=E+1,z=S+1;let W=0,$=0;const pe=new T;for(let ee=0;ee<z;ee++){const ke=ee*w-D;for(let Ye=0;Ye<V;Ye++){const ze=Ye*Z-B;pe[g]=ze*_,pe[p]=ke*x,pe[f]=L,l.push(pe.x,pe.y,pe.z),pe[g]=0,pe[p]=0,pe[f]=y>0?1:-1,c.push(pe.x,pe.y,pe.z),h.push(Ye/E),h.push(1-ee/S),W+=1}}for(let ee=0;ee<S;ee++)for(let ke=0;ke<E;ke++){const Ye=u+ke+V*ee,ze=u+ke+V*(ee+1),J=u+(ke+1)+V*(ee+1),ne=u+(ke+1)+V*ee;a.push(Ye,ze,ne),a.push(ze,J,ne),$+=6}o.addGroup(d,$,R),d+=$,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function $s(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function An(s){const e={};for(let t=0;t<s.length;t++){const n=$s(s[t]);for(const i in n)e[i]=n[i]}return e}function Vp(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ld(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const Ar={clone:$s,merge:An};var Wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ot extends Hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wp,this.fragmentShader=Hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=Vp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class cd extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new T,Bh=new re,Ih=new re;class on extends cd{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(VA*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(VA*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Bh,Ih),t.subVectors(Ih,Bh)}setViewOffset(e,t,n,i,A,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=A,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(VA*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,A=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const a=r.fullWidth,l=r.fullHeight;A+=r.offsetX*i/a,t-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}const o=this.filmOffset;o!==0&&(A+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(A,A+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ys=-90,Ss=1;class zp extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new on(ys,Ss,e,t);i.layers=this.layers,this.add(i);const A=new on(ys,Ss,e,t);A.layers=this.layers,this.add(A);const r=new on(ys,Ss,e,t);r.layers=this.layers,this.add(r);const o=new on(ys,Ss,e,t);o.layers=this.layers,this.add(o);const a=new on(ys,Ss,e,t);a.layers=this.layers,this.add(a);const l=new on(ys,Ss,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,A,r,o,a]=t;for(const l of t)this.remove(l);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),A.up.set(0,0,-1),A.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),A.up.set(0,0,1),A.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[A,r,o,a,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,A),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,a),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class hd extends Vt{constructor(e=[],t=ls,n,i,A,r,o,a,l,c){super(e,t,n,i,A,r,o,a,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ud extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new hd(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new wi(5,5,5),A=new Ot({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:ti});A.uniforms.tEquirect.value=t;const r=new et(i,A),o=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Ut),new zp(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const A=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(A)}}class ut extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qp={type:"move"};class Ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,A=null,r=null;const o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,n),f=this._getHandJoint(l,g);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(A=t.getPose(e.gripSpace,n),A!==null&&(a.matrix.fromArray(A.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,A.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(A.linearVelocity)):a.hasLinearVelocity=!1,A.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(A.angularVelocity)):a.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&A!==null&&(i=A),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return o!==null&&(o.visible=i!==null),a!==null&&(a.visible=A!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class kc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new _e(e),this.near=t,this.far=n}clone(){return new kc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Xp extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class dd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nl,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,A=this.stride;i<A;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const sn=new T;class rr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,A){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),A=gt(A,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=A,this}clone(e){if(e===void 0){vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let A=0;A<this.itemSize;A++)t.push(this.data.array[i+A])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new rr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let A=0;A<this.itemSize;A++)t.push(this.data.array[i+A])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class eA extends Hn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let bs;const EA=new T,ws=new T,Ts=new T,Cs=new re,yA=new re,fd=new Qe,Or=new T,SA=new T,Vr=new T,Dh=new re,xa=new re,Nh=new re;class or extends Mt{constructor(e=new eA){if(super(),this.isSprite=!0,this.type="Sprite",bs===void 0){bs=new Et;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new dd(t,5);bs.setIndex([0,1,2,0,2,3]),bs.setAttribute("position",new rr(n,3,0,!1)),bs.setAttribute("uv",new rr(n,2,3,!1))}this.geometry=bs,this.material=e,this.center=new re(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Pe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ws.setFromMatrixScale(this.matrixWorld),fd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ts.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ws.multiplyScalar(-Ts.z);const n=this.material.rotation;let i,A;n!==0&&(A=Math.cos(n),i=Math.sin(n));const r=this.center;Wr(Or.set(-.5,-.5,0),Ts,r,ws,i,A),Wr(SA.set(.5,-.5,0),Ts,r,ws,i,A),Wr(Vr.set(.5,.5,0),Ts,r,ws,i,A),Dh.set(0,0),xa.set(1,0),Nh.set(1,1);let o=e.ray.intersectTriangle(Or,SA,Vr,!1,EA);if(o===null&&(Wr(SA.set(-.5,.5,0),Ts,r,ws,i,A),xa.set(0,1),o=e.ray.intersectTriangle(Or,Vr,SA,!1,EA),o===null))return;const a=e.ray.origin.distanceTo(EA);a<e.near||a>e.far||t.push({distance:a,point:EA.clone(),uv:Cn.getInterpolation(EA,Or,SA,Vr,Dh,xa,Nh,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Wr(s,e,t,n,i,A){Cs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(yA.x=A*Cs.x-i*Cs.y,yA.y=i*Cs.x+A*Cs.y):yA.copy(Cs),s.copy(e),s.x+=yA.x,s.y+=yA.y,s.applyMatrix4(fd)}const Ph=new T,Fh=new vt,Uh=new vt,Yp=new T,Lh=new Qe,Hr=new T,_a=new oi,Oh=new Qe,Za=new Rr;class Jp extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fh,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new En),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hr),this.boundingBox.expandByPoint(Hr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new oi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hr),this.boundingSphere.expandByPoint(Hr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(i),e.ray.intersectsSphere(_a)!==!1&&(Oh.copy(i).invert(),Za.copy(e.ray).applyMatrix4(Oh),!(this.boundingBox!==null&&Za.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Za)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const A=1/e.manhattanLength();A!==1/0?e.multiplyScalar(A):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ce("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Fh.fromBufferAttribute(i.attributes.skinIndex,e),Uh.fromBufferAttribute(i.attributes.skinWeight,e),Ph.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let A=0;A<4;A++){const r=Uh.getComponent(A);if(r!==0){const o=Fh.getComponent(A);Lh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Yp.copy(Ph).applyMatrix4(Lh),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class pd extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Gc extends Vt{constructor(e=null,t=1,n=1,i,A,r,o,a,l=Ft,c=Ft,h,u){super(null,r,o,a,l,c,i,A,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vh=new Qe,jp=new Qe;class xc{constructor(e=[],t=[]){this.uuid=Nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ce("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let A=0,r=e.length;A<r;A++){const o=e[A]?e[A].matrixWorld:jp;Vh.multiplyMatrices(o,t[A]),Vh.toArray(n,A*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new xc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Gc(t,e,e,In,Bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const A=e.bones[n];let r=t[A];r===void 0&&(Ce("Skeleton: No bone found with UUID:",A),r=new pd),this.bones.push(r),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,A=t.length;i<A;i++){const r=t[i];e.bones.push(r.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class Pl extends Xt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Bs=new Qe,Wh=new Qe,zr=[],Hh=new En,Kp=new Qe,bA=new et,wA=new oi;class md extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Kp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bs),Hh.copy(e.boundingBox).applyMatrix4(Bs),this.boundingBox.union(Hh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bs),wA.copy(e.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(wA)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,A=n.length+1,r=e*A+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(bA.geometry=this.geometry,bA.material=this.material,bA.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wA.copy(this.boundingSphere),wA.applyMatrix4(n),e.ray.intersectsSphere(wA)!==!1))for(let A=0;A<i;A++){this.getMatrixAt(A,Bs),Wh.multiplyMatrices(n,Bs),bA.matrixWorld=Wh,bA.raycast(e,zr);for(let r=0,o=zr.length;r<o;r++){const a=zr[r];a.instanceId=A,a.object=this,t.push(a)}zr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gc(new Float32Array(i*this.count),i,this.count,lc,Bn));const A=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const o=this.geometry.morphTargetsRelative?1:1-r,a=i*e;A[a]=o,A.set(n,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const va=new T,qp=new T,$p=new Xe;class Fi{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=va.subVectors(n,t).cross(qp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(va),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const A=-(e.start.dot(this.normal)+this.constant)/i;return A<0||A>1?null:t.copy(e.start).addScaledVector(n,A)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||$p.getNormalMatrix(e),i=this.coplanarPoint(va).applyMatrix4(e),A=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(A),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ts=new oi,em=new re(.5,.5),Qr=new T;class _c{constructor(e=new Fi,t=new Fi,n=new Fi,i=new Fi,A=new Fi,r=new Fi){this.planes=[e,t,n,i,A,r]}set(e,t,n,i,A,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(A),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){const i=this.planes,A=e.elements,r=A[0],o=A[1],a=A[2],l=A[3],c=A[4],h=A[5],u=A[6],d=A[7],m=A[8],g=A[9],p=A[10],f=A[11],_=A[12],x=A[13],G=A[14],v=A[15];if(i[0].setComponents(l-r,d-c,f-m,v-_).normalize(),i[1].setComponents(l+r,d+c,f+m,v+_).normalize(),i[2].setComponents(l+o,d+h,f+g,v+x).normalize(),i[3].setComponents(l-o,d-h,f-g,v-x).normalize(),n)i[4].setComponents(a,u,p,G).normalize(),i[5].setComponents(l-a,d-u,f-p,v-G).normalize();else if(i[4].setComponents(l-a,d-u,f-p,v-G).normalize(),t===ei)i[5].setComponents(l+a,d+u,f+p,v+G).normalize();else if(t===Zo)i[5].setComponents(a,u,p,G).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);const t=em.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let A=0;A<6;A++)if(t[A].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Qr.x=i.normal.x>0?e.max.x:e.min.x,Qr.y=i.normal.y>0?e.max.y:e.min.y,Qr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zc extends Hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Mo=new T,Eo=new T,zh=new Qe,TA=new Rr,Xr=new oi,Ma=new T,Qh=new T;class No extends Mt{constructor(e=new Et,t=new Zc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,A=t.count;i<A;i++)Mo.fromBufferAttribute(t,i-1),Eo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Mo.distanceTo(Eo);e.setAttribute("lineDistance",new lt(n,1))}else Ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,A=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(i),Xr.radius+=A,e.ray.intersectsSphere(Xr)===!1)return;zh.copy(i).invert(),TA.copy(e.ray).applyMatrix4(zh);const o=A/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,l=this.isLineSegments?2:1,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let g=d,p=m-1;g<p;g+=l){const f=c.getX(g),_=c.getX(g+1),x=Yr(this,e,TA,a,f,_,g);x&&t.push(x)}if(this.isLineLoop){const g=c.getX(m-1),p=c.getX(d),f=Yr(this,e,TA,a,g,p,m-1);f&&t.push(f)}}else{const d=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let g=d,p=m-1;g<p;g+=l){const f=Yr(this,e,TA,a,g,g+1,g);f&&t.push(f)}if(this.isLineLoop){const g=Yr(this,e,TA,a,m-1,d,m-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let A=0,r=i.length;A<r;A++){const o=i[A].name||String(A);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=A}}}}}function Yr(s,e,t,n,i,A,r){const o=s.geometry.attributes.position;if(Mo.fromBufferAttribute(o,i),Eo.fromBufferAttribute(o,A),t.distanceSqToSegment(Mo,Eo,Ma,Qh)>n)return;Ma.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Ma);if(!(l<e.near||l>e.far))return{distance:l,point:Qh.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const Xh=new T,Yh=new T;class tm extends No{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,A=t.count;i<A;i+=2)Xh.fromBufferAttribute(t,i),Yh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Xh.distanceTo(Yh);e.setAttribute("lineDistance",new lt(n,1))}else Ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class nm extends No{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class ar extends Hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Jh=new Qe,Fl=new Rr,Jr=new oi,jr=new T;class yo extends Mt{constructor(e=new Et,t=new ar){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,A=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(i),Jr.radius+=A,e.ray.intersectsSphere(Jr)===!1)return;Jh.copy(i).invert(),Fl.copy(e.ray).applyMatrix4(Jh);const o=A/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,l=n.index,h=n.attributes.position;if(l!==null){const u=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let m=u,g=d;m<g;m++){const p=l.getX(m);jr.fromBufferAttribute(h,p),jh(jr,p,a,i,e,t,this)}}else{const u=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let m=u,g=d;m<g;m++)jr.fromBufferAttribute(h,m),jh(jr,m,a,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let A=0,r=i.length;A<r;A++){const o=i[A].name||String(A);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=A}}}}}function jh(s,e,t,n,i,A,r){const o=Fl.distanceSqToPoint(s);if(o<t){const a=new T;Fl.closestPointToPoint(s,a),a.applyMatrix4(n);const l=i.ray.origin.distanceTo(a);if(l<i.near||l>i.far)return;A.push({distance:l,distanceToRay:Math.sqrt(o),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class vc extends Vt{constructor(e,t,n,i,A,r,o,a,l){super(e,t,n,i,A,r,o,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class lr extends Vt{constructor(e,t,n=si,i,A,r,o=Ft,a=Ft,l,c=Si,h=1){if(c!==Si&&c!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,i,A,r,o,a,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class im extends lr{constructor(e,t=si,n=ls,i,A,r=Ft,o=Ft,a,l=Si){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,A,r,o,a,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class gd extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Mc extends Et{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const A=[],r=[],o=[],a=[],l=new T,c=new re;r.push(0,0,0),o.push(0,0,1),a.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){const d=n+h/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),r.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(r[u]/e+1)/2,c.y=(r[u+1]/e+1)/2,a.push(c.x,c.y)}for(let h=1;h<=t;h++)A.push(h,h+1,0);this.setIndex(A),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Yi extends Et{constructor(e=1,t=1,n=1,i=32,A=1,r=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:A,openEnded:r,thetaStart:o,thetaLength:a};const l=this;i=Math.floor(i),A=Math.floor(A);const c=[],h=[],u=[],d=[];let m=0;const g=[],p=n/2;let f=0;_(),r===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(d,2));function _(){const G=new T,v=new T;let y=0;const E=(t-e)/n;for(let S=0;S<=A;S++){const R=[],Z=S/A,w=Z*(t-e)+e;for(let B=0;B<=i;B++){const D=B/i,L=D*a+o,V=Math.sin(L),z=Math.cos(L);v.x=w*V,v.y=-Z*n+p,v.z=w*z,h.push(v.x,v.y,v.z),G.set(V,E,z).normalize(),u.push(G.x,G.y,G.z),d.push(D,1-Z),R.push(m++)}g.push(R)}for(let S=0;S<i;S++)for(let R=0;R<A;R++){const Z=g[R][S],w=g[R+1][S],B=g[R+1][S+1],D=g[R][S+1];(e>0||R!==0)&&(c.push(Z,w,D),y+=3),(t>0||R!==A-1)&&(c.push(w,B,D),y+=3)}l.addGroup(f,y,0),f+=y}function x(G){const v=m,y=new re,E=new T;let S=0;const R=G===!0?e:t,Z=G===!0?1:-1;for(let B=1;B<=i;B++)h.push(0,p*Z,0),u.push(0,Z,0),d.push(.5,.5),m++;const w=m;for(let B=0;B<=i;B++){const L=B/i*a+o,V=Math.cos(L),z=Math.sin(L);E.x=R*z,E.y=p*Z,E.z=R*V,h.push(E.x,E.y,E.z),u.push(0,Z,0),y.x=V*.5+.5,y.y=z*.5*Z+.5,d.push(y.x,y.y),m++}for(let B=0;B<i;B++){const D=v+B,L=w+B;G===!0?c.push(L,L+1,D):c.push(L+1,L,D),S+=3}l.addGroup(f,S,G===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class kr extends Et{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const A=[],r=[];o(i),l(n),c(),this.setAttribute("position",new lt(A,3)),this.setAttribute("normal",new lt(A.slice(),3)),this.setAttribute("uv",new lt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const x=new T,G=new T,v=new T;for(let y=0;y<t.length;y+=3)d(t[y+0],x),d(t[y+1],G),d(t[y+2],v),a(x,G,v,_)}function a(_,x,G,v){const y=v+1,E=[];for(let S=0;S<=y;S++){E[S]=[];const R=_.clone().lerp(G,S/y),Z=x.clone().lerp(G,S/y),w=y-S;for(let B=0;B<=w;B++)B===0&&S===y?E[S][B]=R:E[S][B]=R.clone().lerp(Z,B/w)}for(let S=0;S<y;S++)for(let R=0;R<2*(y-S)-1;R++){const Z=Math.floor(R/2);R%2===0?(u(E[S][Z+1]),u(E[S+1][Z]),u(E[S][Z])):(u(E[S][Z+1]),u(E[S+1][Z+1]),u(E[S+1][Z]))}}function l(_){const x=new T;for(let G=0;G<A.length;G+=3)x.x=A[G+0],x.y=A[G+1],x.z=A[G+2],x.normalize().multiplyScalar(_),A[G+0]=x.x,A[G+1]=x.y,A[G+2]=x.z}function c(){const _=new T;for(let x=0;x<A.length;x+=3){_.x=A[x+0],_.y=A[x+1],_.z=A[x+2];const G=p(_)/2/Math.PI+.5,v=f(_)/Math.PI+.5;r.push(G,1-v)}m(),h()}function h(){for(let _=0;_<r.length;_+=6){const x=r[_+0],G=r[_+2],v=r[_+4],y=Math.max(x,G,v),E=Math.min(x,G,v);y>.9&&E<.1&&(x<.2&&(r[_+0]+=1),G<.2&&(r[_+2]+=1),v<.2&&(r[_+4]+=1))}}function u(_){A.push(_.x,_.y,_.z)}function d(_,x){const G=_*3;x.x=e[G+0],x.y=e[G+1],x.z=e[G+2]}function m(){const _=new T,x=new T,G=new T,v=new T,y=new re,E=new re,S=new re;for(let R=0,Z=0;R<A.length;R+=9,Z+=6){_.set(A[R+0],A[R+1],A[R+2]),x.set(A[R+3],A[R+4],A[R+5]),G.set(A[R+6],A[R+7],A[R+8]),y.set(r[Z+0],r[Z+1]),E.set(r[Z+2],r[Z+3]),S.set(r[Z+4],r[Z+5]),v.copy(_).add(x).add(G).divideScalar(3);const w=p(v);g(y,Z+0,_,w),g(E,Z+2,x,w),g(S,Z+4,G,w)}}function g(_,x,G,v){v<0&&_.x===1&&(r[x]=_.x-1),G.x===0&&G.z===0&&(r[x]=v/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kr(e.vertices,e.indices,e.radius,e.detail)}}class Ec extends kr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,A=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(A,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ec(e.radius,e.detail)}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ce("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),A=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),A+=n.distanceTo(i),t.push(A),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const A=n.length;let r;t?r=t:r=e*n[A-1];let o=0,a=A-1,l;for(;o<=a;)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(A-1);const c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(A-1)}getTangent(e,t){let i=e-1e-4,A=e+1e-4;i<0&&(i=0),A>1&&(A=1);const r=this.getPoint(i),o=this.getPoint(A),a=t||(r.isVector2?new re:new T);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new T,i=[],A=[],r=[],o=new T,a=new Qe;for(let d=0;d<=e;d++){const m=d/e;i[d]=this.getTangentAt(m,new T)}A[0]=new T,r[0]=new T;let l=Number.MAX_VALUE;const c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=l&&(l=c,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),A[0].crossVectors(i[0],o),r[0].crossVectors(i[0],A[0]);for(let d=1;d<=e;d++){if(A[d]=A[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos($e(i[d-1].dot(i[d]),-1,1));A[d].applyMatrix4(a.makeRotationAxis(o,m))}r[d].crossVectors(i[d],A[d])}if(t===!0){let d=Math.acos($e(A[0].dot(A[e]),-1,1));d/=e,i[0].dot(o.crossVectors(A[0],A[e]))>0&&(d=-d);for(let m=1;m<=e;m++)A[m].applyMatrix4(a.makeRotationAxis(i[m],d*m)),r[m].crossVectors(i[m],A[m])}return{tangents:i,normals:A,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class yc extends ai{constructor(e=0,t=0,n=1,i=1,A=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=A,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new re){const n=t,i=Math.PI*2;let A=this.aEndAngle-this.aStartAngle;const r=Math.abs(A)<Number.EPSILON;for(;A<0;)A+=i;for(;A>i;)A-=i;A<Number.EPSILON&&(r?A=0:A=i),this.aClockwise===!0&&!r&&(A===i?A=-i:A=A-i);const o=this.aStartAngle+e*A;let a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=a-this.aX,d=l-this.aY;a=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class sm extends yc{constructor(e,t,n,i,A,r){super(e,t,n,n,i,A,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Sc(){let s=0,e=0,t=0,n=0;function i(A,r,o,a){s=A,e=o,t=-3*A+3*r-2*o-a,n=2*A-2*r+o+a}return{initCatmullRom:function(A,r,o,a,l){i(r,o,l*(o-A),l*(a-r))},initNonuniformCatmullRom:function(A,r,o,a,l,c,h){let u=(r-A)/l-(o-A)/(l+c)+(o-r)/c,d=(o-r)/c-(a-r)/(c+h)+(a-o)/h;u*=c,d*=c,i(r,o,u,d)},calc:function(A){const r=A*A,o=r*A;return s+e*A+t*r+n*o}}}const Kr=new T,Ea=new Sc,ya=new Sc,Sa=new Sc;class Rd extends ai{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new T){const n=t,i=this.points,A=i.length,r=(A-(this.closed?0:1))*e;let o=Math.floor(r),a=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/A)+1)*A:a===0&&o===A-1&&(o=A-2,a=1);let l,c;this.closed||o>0?l=i[(o-1)%A]:(Kr.subVectors(i[0],i[1]).add(i[0]),l=Kr);const h=i[o%A],u=i[(o+1)%A];if(this.closed||o+2<A?c=i[(o+2)%A]:(Kr.subVectors(i[A-1],i[A-2]).add(i[A-1]),c=Kr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(c),d);g<1e-4&&(g=1),m<1e-4&&(m=g),p<1e-4&&(p=g),Ea.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,m,g,p),ya.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,m,g,p),Sa.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,m,g,p)}else this.curveType==="catmullrom"&&(Ea.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),ya.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),Sa.initCatmullRom(l.z,h.z,u.z,c.z,this.tension));return n.set(Ea.calc(a),ya.calc(a),Sa.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new T().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Kh(s,e,t,n,i){const A=(n-e)*.5,r=(i-t)*.5,o=s*s,a=s*o;return(2*t-2*n+A+r)*a+(-3*t+3*n-2*A-r)*o+A*s+t}function Am(s,e){const t=1-s;return t*t*e}function rm(s,e){return 2*(1-s)*s*e}function om(s,e){return s*s*e}function HA(s,e,t,n){return Am(s,e)+rm(s,t)+om(s,n)}function am(s,e){const t=1-s;return t*t*t*e}function lm(s,e){const t=1-s;return 3*t*t*s*e}function cm(s,e){return 3*(1-s)*s*s*e}function hm(s,e){return s*s*s*e}function zA(s,e,t,n,i){return am(s,e)+lm(s,t)+cm(s,n)+hm(s,i)}class kd extends ai{constructor(e=new re,t=new re,n=new re,i=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new re){const n=t,i=this.v0,A=this.v1,r=this.v2,o=this.v3;return n.set(zA(e,i.x,A.x,r.x,o.x),zA(e,i.y,A.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class um extends ai{constructor(e=new T,t=new T,n=new T,i=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new T){const n=t,i=this.v0,A=this.v1,r=this.v2,o=this.v3;return n.set(zA(e,i.x,A.x,r.x,o.x),zA(e,i.y,A.y,r.y,o.y),zA(e,i.z,A.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Gd extends ai{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dm extends ai{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xd extends ai{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){const n=t,i=this.v0,A=this.v1,r=this.v2;return n.set(HA(e,i.x,A.x,r.x),HA(e,i.y,A.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _d extends ai{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){const n=t,i=this.v0,A=this.v1,r=this.v2;return n.set(HA(e,i.x,A.x,r.x),HA(e,i.y,A.y,r.y),HA(e,i.z,A.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zd extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){const n=t,i=this.points,A=(i.length-1)*e,r=Math.floor(A),o=A-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Kh(o,a.x,l.x,c.x,h.x),Kh(o,a.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new re().fromArray(i))}return this}}var Ul=Object.freeze({__proto__:null,ArcCurve:sm,CatmullRomCurve3:Rd,CubicBezierCurve:kd,CubicBezierCurve3:um,EllipseCurve:yc,LineCurve:Gd,LineCurve3:dm,QuadraticBezierCurve:xd,QuadraticBezierCurve3:_d,SplineCurve:Zd});class fm extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let A=0;for(;A<i.length;){if(i[A]>=n){const r=i[A]-n,o=this.curves[A],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,t)}A++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,A=this.curves;i<A.length;i++){const r=A[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,a=r.getPoints(o);for(let l=0;l<a.length;l++){const c=a[l];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Ul[i.type]().fromJSON(i))}return this}}class qh extends fm{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Gd(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const A=new xd(this.currentPoint.clone(),new re(e,t),new re(n,i));return this.curves.push(A),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,A,r){const o=new kd(this.currentPoint.clone(),new re(e,t),new re(n,i),new re(A,r));return this.curves.push(o),this.currentPoint.set(A,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Zd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,A,r){const o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+o,t+a,n,i,A,r),this}absarc(e,t,n,i,A,r){return this.absellipse(e,t,n,n,i,A,r),this}ellipse(e,t,n,i,A,r,o,a){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,A,r,o,a),this}absellipse(e,t,n,i,A,r,o,a){const l=new yc(e,t,n,i,A,r,o,a);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class vd extends qh{constructor(e){super(e),this.uuid=Nn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new qh().fromJSON(i))}return this}}function pm(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let A=Md(s,0,i,t,!0);const r=[];if(!A||A.next===A.prev)return r;let o,a,l;if(n&&(A=Gm(s,e,A,t)),s.length>80*t){o=s[0],a=s[1];let c=o,h=a;for(let u=t;u<i;u+=t){const d=s[u],m=s[u+1];d<o&&(o=d),m<a&&(a=m),d>c&&(c=d),m>h&&(h=m)}l=Math.max(c-o,h-a),l=l!==0?32767/l:0}return cr(A,r,t,o,a,l,0),r}function Md(s,e,t,n,i){let A;if(i===Tm(s,e,t,n)>0)for(let r=e;r<t;r+=n)A=$h(r/n|0,s[r],s[r+1],A);else for(let r=t-n;r>=e;r-=n)A=$h(r/n|0,s[r],s[r+1],A);return A&&tA(A,A.next)&&(ur(A),A=A.next),A}function cs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(tA(t,t.next)||wt(t.prev,t,t.next)===0)){if(ur(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function cr(s,e,t,n,i,A,r){if(!s)return;!r&&A&&Mm(s,n,i,A);let o=s;for(;s.prev!==s.next;){const a=s.prev,l=s.next;if(A?gm(s,n,i,A):mm(s)){e.push(a.i,s.i,l.i),ur(s),s=l.next,o=l.next;continue}if(s=l,s===o){r?r===1?(s=Rm(cs(s),e),cr(s,e,t,n,i,A,2)):r===2&&km(s,e,t,n,i,A):cr(cs(s),e,t,n,i,A,1);break}}}function mm(s){const e=s.prev,t=s,n=s.next;if(wt(e,t,n)>=0)return!1;const i=e.x,A=t.x,r=n.x,o=e.y,a=t.y,l=n.y,c=Math.min(i,A,r),h=Math.min(o,a,l),u=Math.max(i,A,r),d=Math.max(o,a,l);let m=n.next;for(;m!==e;){if(m.x>=c&&m.x<=u&&m.y>=h&&m.y<=d&&LA(i,o,A,a,r,l,m.x,m.y)&&wt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gm(s,e,t,n){const i=s.prev,A=s,r=s.next;if(wt(i,A,r)>=0)return!1;const o=i.x,a=A.x,l=r.x,c=i.y,h=A.y,u=r.y,d=Math.min(o,a,l),m=Math.min(c,h,u),g=Math.max(o,a,l),p=Math.max(c,h,u),f=Ll(d,m,e,t,n),_=Ll(g,p,e,t,n);let x=s.prevZ,G=s.nextZ;for(;x&&x.z>=f&&G&&G.z<=_;){if(x.x>=d&&x.x<=g&&x.y>=m&&x.y<=p&&x!==i&&x!==r&&LA(o,c,a,h,l,u,x.x,x.y)&&wt(x.prev,x,x.next)>=0||(x=x.prevZ,G.x>=d&&G.x<=g&&G.y>=m&&G.y<=p&&G!==i&&G!==r&&LA(o,c,a,h,l,u,G.x,G.y)&&wt(G.prev,G,G.next)>=0))return!1;G=G.nextZ}for(;x&&x.z>=f;){if(x.x>=d&&x.x<=g&&x.y>=m&&x.y<=p&&x!==i&&x!==r&&LA(o,c,a,h,l,u,x.x,x.y)&&wt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;G&&G.z<=_;){if(G.x>=d&&G.x<=g&&G.y>=m&&G.y<=p&&G!==i&&G!==r&&LA(o,c,a,h,l,u,G.x,G.y)&&wt(G.prev,G,G.next)>=0)return!1;G=G.nextZ}return!0}function Rm(s,e){let t=s;do{const n=t.prev,i=t.next.next;!tA(n,i)&&yd(n,t,t.next,i)&&hr(n,i)&&hr(i,n)&&(e.push(n.i,t.i,i.i),ur(t),ur(t.next),t=s=i),t=t.next}while(t!==s);return cs(t)}function km(s,e,t,n,i,A){let r=s;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Sm(r,o)){let a=Sd(r,o);r=cs(r,r.next),a=cs(a,a.next),cr(r,e,t,n,i,A,0),cr(a,e,t,n,i,A,0);return}o=o.next}r=r.next}while(r!==s)}function Gm(s,e,t,n){const i=[];for(let A=0,r=e.length;A<r;A++){const o=e[A]*n,a=A<r-1?e[A+1]*n:s.length,l=Md(s,o,a,n,!1);l===l.next&&(l.steiner=!0),i.push(ym(l))}i.sort(xm);for(let A=0;A<i.length;A++)t=_m(i[A],t);return t}function xm(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function _m(s,e){const t=Zm(s,e);if(!t)return e;const n=Sd(t,s);return cs(n,n.next),cs(t,t.next)}function Zm(s,e){let t=e;const n=s.x,i=s.y;let A=-1/0,r;if(tA(s,t))return t;do{if(tA(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>A&&(A=h,r=t.x<t.next.x?t:t.next,h===n))return r}t=t.next}while(t!==e);if(!r)return null;const o=r,a=r.x,l=r.y;let c=1/0;t=r;do{if(n>=t.x&&t.x>=a&&n!==t.x&&Ed(i<l?n:A,i,a,l,i<l?A:n,i,t.x,t.y)){const h=Math.abs(i-t.y)/(n-t.x);hr(t,s)&&(h<c||h===c&&(t.x>r.x||t.x===r.x&&vm(r,t)))&&(r=t,c=h)}t=t.next}while(t!==o);return r}function vm(s,e){return wt(s.prev,s,e.prev)<0&&wt(e.next,s,s.next)<0}function Mm(s,e,t,n){let i=s;do i.z===0&&(i.z=Ll(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Em(i)}function Em(s){let e,t=1;do{let n=s,i;s=null;let A=null;for(e=0;n;){e++;let r=n,o=0;for(let l=0;l<t&&(o++,r=r.nextZ,!!r);l++);let a=t;for(;o>0||a>0&&r;)o!==0&&(a===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,o--):(i=r,r=r.nextZ,a--),A?A.nextZ=i:s=i,i.prevZ=A,A=i;n=r}A.nextZ=null,t*=2}while(e>1);return s}function Ll(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function ym(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Ed(s,e,t,n,i,A,r,o){return(i-r)*(e-o)>=(s-r)*(A-o)&&(s-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(A-o)>=(i-r)*(n-o)}function LA(s,e,t,n,i,A,r,o){return!(s===r&&e===o)&&Ed(s,e,t,n,i,A,r,o)}function Sm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!bm(s,e)&&(hr(s,e)&&hr(e,s)&&wm(s,e)&&(wt(s.prev,s,e.prev)||wt(s,e.prev,e))||tA(s,e)&&wt(s.prev,s,s.next)>0&&wt(e.prev,e,e.next)>0)}function wt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function tA(s,e){return s.x===e.x&&s.y===e.y}function yd(s,e,t,n){const i=$r(wt(s,e,t)),A=$r(wt(s,e,n)),r=$r(wt(t,n,s)),o=$r(wt(t,n,e));return!!(i!==A&&r!==o||i===0&&qr(s,t,e)||A===0&&qr(s,n,e)||r===0&&qr(t,s,n)||o===0&&qr(t,e,n))}function qr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function $r(s){return s>0?1:s<0?-1:0}function bm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&yd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function hr(s,e){return wt(s.prev,s,s.next)<0?wt(s,e,s.next)>=0&&wt(s,s.prev,e)>=0:wt(s,e,s.prev)<0||wt(s,s.next,e)<0}function wm(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,A=(s.y+e.y)/2;do t.y>A!=t.next.y>A&&t.next.y!==t.y&&i<(t.next.x-t.x)*(A-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Sd(s,e){const t=Ol(s.i,s.x,s.y),n=Ol(e.i,e.x,e.y),i=s.next,A=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,A.next=n,n.prev=A,n}function $h(s,e,t,n){const i=Ol(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ur(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ol(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tm(s,e,t,n){let i=0;for(let A=e,r=t-n;A<t;A+=n)i+=(s[r]-s[A])*(s[A+1]+s[r+1]),r=A;return i}class Cm{static triangulate(e,t,n=2){return pm(e,t,n)}}class QA{static area(e){const t=e.length;let n=0;for(let i=t-1,A=0;A<t;i=A++)n+=e[i].x*e[A].y-e[A].x*e[i].y;return n*.5}static isClockWise(e){return QA.area(e)<0}static triangulateShape(e,t){const n=[],i=[],A=[];eu(e),tu(n,e);let r=e.length;t.forEach(eu);for(let a=0;a<t.length;a++)i.push(r),r+=t[a].length,tu(n,t[a]);const o=Cm.triangulate(n,i);for(let a=0;a<o.length;a+=3)A.push(o.slice(a,a+3));return A}}function eu(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function tu(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Po extends kr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],A=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,A,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Po(e.radius,e.detail)}}class XA extends kr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new XA(e.radius,e.detail)}}class hA extends Et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const A=e/2,r=t/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=e/o,u=t/a,d=[],m=[],g=[],p=[];for(let f=0;f<c;f++){const _=f*u-r;for(let x=0;x<l;x++){const G=x*h-A;m.push(G,-_,0),g.push(0,0,1),p.push(x/o),p.push(1-f/a)}}for(let f=0;f<a;f++)for(let _=0;_<o;_++){const x=_+l*f,G=_+l*(f+1),v=_+1+l*(f+1),y=_+1+l*f;d.push(x,G,y),d.push(G,v,y)}this.setIndex(d),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(g,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hA(e.width,e.height,e.widthSegments,e.heightSegments)}}class bc extends Et{constructor(e=new vd([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],A=[],r=[];let o=0,a=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(o,a,c),o+=a,a=0;this.setIndex(n),this.setAttribute("position",new lt(i,3)),this.setAttribute("normal",new lt(A,3)),this.setAttribute("uv",new lt(r,2));function l(c){const h=i.length/3,u=c.extractPoints(t);let d=u.shape;const m=u.holes;QA.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,f=m.length;p<f;p++){const _=m[p];QA.isClockWise(_)===!0&&(m[p]=_.reverse())}const g=QA.triangulateShape(d,m);for(let p=0,f=m.length;p<f;p++){const _=m[p];d=d.concat(_)}for(let p=0,f=d.length;p<f;p++){const _=d[p];i.push(_.x,_.y,0),A.push(0,0,1),r.push(_.x,_.y)}for(let p=0,f=g.length;p<f;p++){const _=g[p],x=_[0]+h,G=_[1]+h,v=_[2]+h;n.push(x,G,v),a+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Bm(t,e)}static fromJSON(e,t){const n=[];for(let i=0,A=e.shapes.length;i<A;i++){const r=t[e.shapes[i]];n.push(r)}return new bc(n,e.curveSegments)}}function Bm(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class Mn extends Et{constructor(e=1,t=32,n=16,i=0,A=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:A,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const a=Math.min(r+o,Math.PI);let l=0;const c=[],h=new T,u=new T,d=[],m=[],g=[],p=[];for(let f=0;f<=n;f++){const _=[],x=f/n;let G=0;f===0&&r===0?G=.5/t:f===n&&a===Math.PI&&(G=-.5/t);for(let v=0;v<=t;v++){const y=v/t;h.x=-e*Math.cos(i+y*A)*Math.sin(r+x*o),h.y=e*Math.cos(r+x*o),h.z=e*Math.sin(i+y*A)*Math.sin(r+x*o),m.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),p.push(y+G,1-x),_.push(l++)}c.push(_)}for(let f=0;f<n;f++)for(let _=0;_<t;_++){const x=c[f][_+1],G=c[f][_],v=c[f+1][_],y=c[f+1][_+1];(f!==0||r>0)&&d.push(x,G,y),(f!==n-1||a<Math.PI)&&d.push(G,v,y)}this.setIndex(d),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(g,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class nA extends Et{constructor(e=1,t=.4,n=12,i=48,A=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:A},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],a=[],l=[],c=new T,h=new T,u=new T;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const g=m/i*A,p=d/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(g),h.y=(e+t*Math.cos(p))*Math.sin(g),h.z=t*Math.sin(p),o.push(h.x,h.y,h.z),c.x=e*Math.cos(g),c.y=e*Math.sin(g),u.subVectors(h,c).normalize(),a.push(u.x,u.y,u.z),l.push(m/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const g=(i+1)*d+m-1,p=(i+1)*(d-1)+m-1,f=(i+1)*(d-1)+m,_=(i+1)*d+m;r.push(g,p,_),r.push(p,f,_)}this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nA(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class wc extends Et{constructor(e=new _d(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,n=1,i=8,A=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:A};const r=e.computeFrenetFrames(t,A);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new T,a=new T,l=new re;let c=new T;const h=[],u=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(d,2));function g(){for(let x=0;x<t;x++)p(x);p(A===!1?t:0),_(),f()}function p(x){c=e.getPointAt(x/t,c);const G=r.normals[x],v=r.binormals[x];for(let y=0;y<=i;y++){const E=y/i*Math.PI*2,S=Math.sin(E),R=-Math.cos(E);a.x=R*G.x+S*v.x,a.y=R*G.y+S*v.y,a.z=R*G.z+S*v.z,a.normalize(),u.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,h.push(o.x,o.y,o.z)}}function f(){for(let x=1;x<=t;x++)for(let G=1;G<=i;G++){const v=(i+1)*(x-1)+(G-1),y=(i+1)*x+(G-1),E=(i+1)*x+G,S=(i+1)*(x-1)+G;m.push(v,y,S),m.push(y,E,S)}}function _(){for(let x=0;x<=t;x++)for(let G=0;G<=i;G++)l.x=x/t,l.y=G/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new wc(new Ul[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class bd extends Ot{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class bt extends Hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=id,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class li extends bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Im extends Hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Dm extends Hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function eo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Nm(s){function e(i,A){return s[i]-s[A]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function nu(s,e,t){const n=s.length,i=new s.constructor(n);for(let A=0,r=0;r!==n;++A){const o=t[A]*e;for(let a=0;a!==e;++a)i[r++]=s[o+a]}return i}function wd(s,e,t,n){let i=1,A=s[0];for(;A!==void 0&&A[n]===void 0;)A=s[i++];if(A===void 0)return;let r=A[n];if(r!==void 0)if(Array.isArray(r))do r=A[n],r!==void 0&&(e.push(A.time),t.push(...r)),A=s[i++];while(A!==void 0);else if(r.toArray!==void 0)do r=A[n],r!==void 0&&(e.push(A.time),r.toArray(t,t.length)),A=s[i++];while(A!==void 0);else do r=A[n],r!==void 0&&(e.push(A.time),t.push(r)),A=s[i++];while(A!==void 0)}class Gr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],A=t[n-1];e:{t:{let r;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<A)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(A=i,i=t[++n],e<i)break t}r=t.length;break n}if(!(e>=A)){const o=t[1];e<o&&(n=2,A=o);for(let a=n-2;;){if(A===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=A,A=t[--n-1],e>=A)break t}r=n,n=0;break n}break e}for(;n<r;){const o=n+r>>>1;e<t[o]?r=o:n=o+1}if(i=t[n],A=t[n-1],A===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,A,i)}return this.interpolate_(n,A,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,A=e*i;for(let r=0;r!==i;++r)t[r]=n[A+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Pm extends Gr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fs,endingEnd:Fs}}intervalChanged_(e,t,n){const i=this.parameterPositions;let A=e-2,r=e+1,o=i[A],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Us:A=e,o=2*t-n;break;case xo:A=i.length-2,o=t+i[A]-i[A+1];break;default:A=e,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Us:r=e,a=2*n-t;break;case xo:r=1,a=n+i[1]-i[0];break;default:r=e-1,a=t}const l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-n),this._offsetPrev=A*c,this._offsetNext=r*c}interpolate_(e,t,n,i){const A=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),g=m*m,p=g*m,f=-u*p+2*u*g-u*m,_=(1+u)*p+(-1.5-2*u)*g+(-.5+u)*m+1,x=(-1-d)*p+(1.5+d)*g+.5*m,G=d*p-d*g;for(let v=0;v!==o;++v)A[v]=f*r[c+v]+_*r[l+v]+x*r[a+v]+G*r[h+v];return A}}class Td extends Gr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const A=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(n-t)/(i-t),h=1-c;for(let u=0;u!==o;++u)A[u]=r[l+u]*h+r[a+u]*c;return A}}class Fm extends Gr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Xn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=eo(t,this.TimeBufferType),this.values=eo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:eo(e.times,Array),values:eo(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case tr:t=this.InterpolantFactoryMethodDiscrete;break;case nr:t=this.InterpolantFactoryMethodLinear;break;case $o:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return nr;case this.InterpolantFactoryMethodSmooth:return $o}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let A=0,r=i-1;for(;A!==i&&n[A]<e;)++A;for(;r!==-1&&n[r]>t;)--r;if(++r,A!==0||r!==i){A>=r&&(r=Math.max(r,1),A=r-1);const o=this.getValueSize();this.times=n.slice(A,r),this.values=this.values.slice(A*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Pe("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,A=n.length;A===0&&(Pe("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==A;o++){const a=n[o];if(typeof a=="number"&&isNaN(a)){Pe("KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){Pe("KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0&&rp(i))for(let o=0,a=i.length;o!==a;++o){const l=i[o];if(isNaN(l)){Pe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===$o,A=e.length-1;let r=1;for(let o=1;o<A;++o){let a=!1;const l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(i)a=!0;else{const h=o*n,u=h-n,d=h+n;for(let m=0;m!==n;++m){const g=t[h+m];if(g!==t[u+m]||g!==t[d+m]){a=!0;break}}}if(a){if(o!==r){e[r]=e[o];const h=o*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(A>0){e[r]=e[A];for(let o=A*n,a=r*n,l=0;l!==n;++l)t[a+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=nr;class uA extends Xn{constructor(e,t,n){super(e,t,n)}}uA.prototype.ValueTypeName="bool";uA.prototype.ValueBufferType=Array;uA.prototype.DefaultInterpolation=tr;uA.prototype.InterpolantFactoryMethodLinear=void 0;uA.prototype.InterpolantFactoryMethodSmooth=void 0;class Cd extends Xn{constructor(e,t,n,i){super(e,t,n,i)}}Cd.prototype.ValueTypeName="color";class iA extends Xn{constructor(e,t,n,i){super(e,t,n,i)}}iA.prototype.ValueTypeName="number";class Um extends Gr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const A=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-t)/(i-t);let l=e*o;for(let c=l+o;l!==c;l+=4)Wn.slerpFlat(A,0,r,l-o,r,l,a);return A}}class sA extends Xn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Um(this.times,this.values,this.getValueSize(),e)}}sA.prototype.ValueTypeName="quaternion";sA.prototype.InterpolantFactoryMethodSmooth=void 0;class dA extends Xn{constructor(e,t,n){super(e,t,n)}}dA.prototype.ValueTypeName="string";dA.prototype.ValueBufferType=Array;dA.prototype.DefaultInterpolation=tr;dA.prototype.InterpolantFactoryMethodLinear=void 0;dA.prototype.InterpolantFactoryMethodSmooth=void 0;class AA extends Xn{constructor(e,t,n,i){super(e,t,n,i)}}AA.prototype.ValueTypeName="vector";class Vl{constructor(e="",t=-1,n=[],i=dc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Nn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(Om(n[r]).scale(i));const A=new this(e.name,e.duration,t,e.blendMode);return A.uuid=e.uuid,A.userData=JSON.parse(e.userData||"{}"),A}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let A=0,r=n.length;A!==r;++A)t.push(Xn.toJSON(n[A]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const A=t.length,r=[];for(let o=0;o<A;o++){let a=[],l=[];a.push((o+A-1)%A,o,(o+1)%A),l.push(0,1,0);const c=Nm(a);a=nu(a,1,c),l=nu(l,1,c),!i&&a[0]===0&&(a.push(A),l.push(l[0])),r.push(new iA(".morphTargetInfluences["+t[o].name+"]",a,l).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},A=/^([\w-]*?)([\d]+)$/;for(let o=0,a=e.length;o<a;o++){const l=e[o],c=l.name.match(A);if(c&&c.length>1){const h=c[1];let u=i[h];u||(i[h]=u=[]),u.push(l)}}const r=[];for(const o in i)r.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return r}static parseAnimation(e,t){if(Ce("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Pe("AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,d,m,g){if(d.length!==0){const p=[],f=[];wd(d,p,f,m),p.length!==0&&g.push(new h(u,p,f))}},i=[],A=e.name||"default",r=e.fps||30,o=e.blendMode;let a=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const d={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let g=0;g<u[m].morphTargets.length;g++)d[u[m].morphTargets[g]]=-1;for(const g in d){const p=[],f=[];for(let _=0;_!==u[m].morphTargets.length;++_){const x=u[m];p.push(x.time),f.push(x.morphTarget===g?1:0)}i.push(new iA(".morphTargetInfluence["+g+"]",p,f))}a=d.length*r}else{const d=".bones["+t[h].name+"]";n(AA,d+".position",u,"pos",i),n(sA,d+".quaternion",u,"rot",i),n(AA,d+".scale",u,"scl",i)}}return i.length===0?null:new this(A,a,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const A=this.tracks[n];t=Math.max(t,A.times[A.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Lm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return iA;case"vector":case"vector2":case"vector3":case"vector4":return AA;case"color":return Cd;case"quaternion":return sA;case"bool":case"boolean":return uA;case"string":return dA}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Om(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Lm(s.type);if(s.times===void 0){const t=[],n=[];wd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const xi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Vm{constructor(e,t,n){const i=this;let A=!1,r=0,o=0,a;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,A===!1&&i.onStart!==void 0&&i.onStart(c,r,o),A=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,o),r===o&&(A=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return a?a(c):c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){const h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){const d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Wm=new Vm;class fA{constructor(e){this.manager=e!==void 0?e:Wm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,A){n.load(e,i,t,A)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}fA.DEFAULT_MATERIAL_NAME="__DEFAULT";const mi={};class Hm extends Error{constructor(e,t){super(e),this.response=t}}class Bd extends fA{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const A=xi.get(`file:${e}`);if(A!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(A),this.manager.itemEnd(e)},0),A;if(mi[e]!==void 0){mi[e].push({onLoad:t,onProgress:n,onError:i});return}mi[e]=[],mi[e].push({onLoad:t,onProgress:n,onError:i});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,a=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ce("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const c=mi[e],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,m=d!==0;let g=0;const p=new ReadableStream({start(f){_();function _(){h.read().then(({done:x,value:G})=>{if(x)f.close();else{g+=G.byteLength;const v=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:d});for(let y=0,E=c.length;y<E;y++){const S=c[y];S.onProgress&&S.onProgress(v)}f.enqueue(G),_()}},x=>{f.error(x)})}}});return new Response(p)}else throw new Hm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(a){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return l.json();default:if(o==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{xi.add(`file:${e}`,l);const c=mi[e];delete mi[e];for(let h=0,u=c.length;h<u;h++){const d=c[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{const c=mi[e];if(c===void 0)throw this.manager.itemError(e),l;delete mi[e];for(let h=0,u=c.length;h<u;h++){const d=c[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Is=new WeakMap;class zm extends fA{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const A=this,r=xi.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)A.manager.itemStart(e),setTimeout(function(){t&&t(r),A.manager.itemEnd(e)},0);else{let h=Is.get(r);h===void 0&&(h=[],Is.set(r,h)),h.push({onLoad:t,onError:i})}return r}const o=ir("img");function a(){c(),t&&t(this);const h=Is.get(this)||[];for(let u=0;u<h.length;u++){const d=h[u];d.onLoad&&d.onLoad(this)}Is.delete(this),A.manager.itemEnd(e)}function l(h){c(),i&&i(h),xi.remove(`image:${e}`);const u=Is.get(this)||[];for(let d=0;d<u.length;d++){const m=u[d];m.onError&&m.onError(h)}Is.delete(this),A.manager.itemError(e),A.manager.itemEnd(e)}function c(){o.removeEventListener("load",a,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",a,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),xi.add(`image:${e}`,o),A.manager.itemStart(e),o.src=e,o}}class Tc extends fA{constructor(e){super(e)}load(e,t,n,i){const A=new Vt,r=new zm(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){A.image=o,A.needsUpdate=!0,t!==void 0&&t(A)},n,i),A}}class Fo extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Qm extends Fo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ba=new Qe,iu=new T,su=new T;class Cc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _c,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;iu.setFromMatrixPosition(e.matrixWorld),t.position.copy(iu),su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(su),t.updateMatrixWorld(),ba.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ba,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ba)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Xm extends Cc{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=qs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,A=e.distance||t.far;(n!==t.fov||i!==t.aspect||A!==t.far)&&(t.fov=n,t.aspect=i,t.far=A,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Ym extends Fo{constructor(e,t,n=0,i=Math.PI/3,A=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=i,this.penumbra=A,this.decay=r,this.map=null,this.shadow=new Xm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Jm extends Cc{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}}class pA extends Fo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class xr extends cd{constructor(e=-1,t=1,n=1,i=-1,A=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=A,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,A,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=A,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let A=n-e,r=n+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;A+=l*this.view.offsetX,r=A+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(A,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class jm extends Cc{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bc extends Fo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new jm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class YA{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const wa=new WeakMap;class Km extends fA{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ce("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ce("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const A=this,r=xi.get(`image-bitmap:${e}`);if(r!==void 0){if(A.manager.itemStart(e),r.then){r.then(l=>{if(wa.has(r)===!0)i&&i(wa.get(r)),A.manager.itemError(e),A.manager.itemEnd(e);else return t&&t(l),A.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(r),A.manager.itemEnd(e)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const a=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(A.options,{colorSpaceConversion:"none"}))}).then(function(l){return xi.add(`image-bitmap:${e}`,l),t&&t(l),A.manager.itemEnd(e),l}).catch(function(l){i&&i(l),wa.set(a,l),xi.remove(`image-bitmap:${e}`),A.manager.itemError(e),A.manager.itemEnd(e)});xi.add(`image-bitmap:${e}`,a),A.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class qm extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Id{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class $m{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,A,r;switch(t){case"quaternion":i=this._slerp,A=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,A=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,A=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=A,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,A=e*i+i;let r=this.cumulativeWeight;if(r===0){for(let o=0;o!==i;++o)n[A+o]=n[o];r=t}else{r+=t;const o=t/r;this._mixBufferRegion(n,A,0,o,i)}this.cumulativeWeight=r}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,A=this.cumulativeWeight,r=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,A<1){const a=t*this._origIndex;this._mixBufferRegion(n,i,a,1-A,t)}r>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let a=t,l=t+t;a!==l;++a)if(n[a]!==n[a+t]){o.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let A=n,r=i;A!==r;++A)t[A]=t[i+A%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,A){if(i>=.5)for(let r=0;r!==A;++r)e[t+r]=e[n+r]}_slerp(e,t,n,i){Wn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,A){const r=this._workIndex*A;Wn.multiplyQuaternionsFlat(e,r,e,t,e,n),Wn.slerpFlat(e,t,e,t,e,r,i)}_lerp(e,t,n,i,A){const r=1-i;for(let o=0;o!==A;++o){const a=t+o;e[a]=e[a]*r+e[n+o]*i}}_lerpAdditive(e,t,n,i,A){for(let r=0;r!==A;++r){const o=t+r;e[o]=e[o]+e[n+r]*i}}}const Ic="\\[\\]\\.:\\/",eg=new RegExp("["+Ic+"]","g"),Dc="[^"+Ic+"]",tg="[^"+Ic.replace("\\.","")+"]",ng=/((?:WC+[\/:])*)/.source.replace("WC",Dc),ig=/(WCOD+)?/.source.replace("WCOD",tg),sg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dc),Ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dc),rg=new RegExp("^"+ng+ig+sg+Ag+"$"),og=["material","materials","bones","map"];class ag{constructor(e,t,n){const i=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,A=n.length;i!==A;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ft{constructor(e,t,n){this.path=t,this.parsedPath=n||ft.parseTrackName(t),this.node=ft.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ft.Composite(e,t,n):new ft(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(eg,"")}static parseTrackName(e){const t=rg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const A=n.nodeName.substring(i+1);og.indexOf(A)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=A)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(A){for(let r=0;r<A.length;r++){const o=A[r];if(o.name===t||o.uuid===t)return o;const a=n(o.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,A=n.length;i!==A;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,A=n.length;i!==A;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,A=n.length;i!==A;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,A=n.length;i!==A;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let A=t.propertyIndex;if(e||(e=ft.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const r=e[i];if(r===void 0){const l=t.nodeName;Pe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(A!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[A]!==void 0&&(A=e.morphTargetDictionary[A])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=A}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ft.Composite=ag;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class lg{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const A=t.tracks,r=A.length,o=new Array(r),a={endingStart:Fs,endingEnd:Fs};for(let l=0;l!==r;++l){const c=A[l].createInterpolant(null);o[l]=c,c.settings=a}this._interpolantSettings=a,this._interpolants=o,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Yf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,A=e._clip.duration,r=A/i,o=i/A;e.warp(1,r,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,A=i.time,r=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=A,a[1]=A+n,l[0]=e/r,l[1]=t/r,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const A=this._startTime;if(A!==null){const a=(e-A)*n;a<0||n===0?t=0:(this._startTime=null,t=n*a)}t*=this._updateTimeScale(e);const r=this._updateTime(t),o=this._updateWeight(e);if(o>0){const a=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case jf:for(let c=0,h=a.length;c!==h;++c)a[c].evaluate(r),l[c].accumulateAdditive(o);break;case dc:default:for(let c=0,h=a.length;c!==h;++c)a[c].evaluate(r),l[c].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,A=this._loopCount;const r=n===Jf;if(e===0)return A===-1?i:r&&(A&1)===1?t-i:i;if(n===Xf){A===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(A===-1&&(e>=0?(A=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),i>=t||i<0){const o=Math.floor(i/t);i-=t*o,A+=Math.abs(o);const a=this.repetitions-A;if(a<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(a===1){const l=e<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=A,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(r&&(A&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Us,i.endingEnd=Us):(e?i.endingStart=this.zeroSlopeAtStart?Us:Fs:i.endingStart=xo,t?i.endingEnd=this.zeroSlopeAtEnd?Us:Fs:i.endingEnd=xo)}_scheduleFading(e,t,n){const i=this._mixer,A=i.time;let r=this._weightInterpolant;r===null&&(r=i._lendControlInterpolant(),this._weightInterpolant=r);const o=r.parameterPositions,a=r.sampleValues;return o[0]=A,a[0]=t,o[1]=A+e,a[1]=n,this}}const cg=new Float32Array(1);class hg extends us{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,A=i.length,r=e._propertyBindings,o=e._interpolants,a=n.uuid,l=this._bindingsByRootAndName;let c=l[a];c===void 0&&(c={},l[a]=c);for(let h=0;h!==A;++h){const u=i[h],d=u.name;let m=c[d];if(m!==void 0)++m.referenceCount,r[h]=m;else{if(m=r[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,a,d));continue}const g=t&&t._propertyBindings[h].binding.parsedPath;m=new $m(ft.create(n,d,g),u.ValueTypeName,u.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,a,d),r[h]=m}o[h].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,A=this._actionsByClip[i];this._bindAction(e,A&&A.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const A=t[n];A.useCount++===0&&(this._lendBinding(A),A.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const A=t[n];--A.useCount===0&&(A.restoreOriginalState(),this._takeBackBinding(A))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,A=this._actionsByClip;let r=A[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,A[t]=r;else{const o=r.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),r.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const A=e._clip.uuid,r=this._actionsByClip,o=r[A],a=o.knownActions,l=a[a.length-1],c=e._byClipCacheIndex;l._byClipCacheIndex=c,a[c]=l,a.pop(),e._byClipCacheIndex=null;const h=o.actionByRoot,u=(e._localRoot||this._root).uuid;delete h[u],a.length===0&&delete r[A],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const A=t[n];--A.referenceCount===0&&this._removeInactiveBinding(A)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,A=t[i];e._cacheIndex=i,t[i]=e,A._cacheIndex=n,t[n]=A}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,A=t[i];e._cacheIndex=i,t[i]=e,A._cacheIndex=n,t[n]=A}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,A=this._bindings;let r=i[t];r===void 0&&(r={},i[t]=r),r[n]=e,e._cacheIndex=A.length,A.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,A=n.path,r=this._bindingsByRootAndName,o=r[i],a=t[t.length-1],l=e._cacheIndex;a._cacheIndex=l,t[l]=a,t.pop(),delete o[A],Object.keys(o).length===0&&delete r[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,A=t[i];e._cacheIndex=i,t[i]=e,A._cacheIndex=n,t[n]=A}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,A=t[i];e._cacheIndex=i,t[i]=e,A._cacheIndex=n,t[n]=A}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Td(new Float32Array(2),new Float32Array(2),1,cg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,A=t[i];e.__cacheIndex=i,t[i]=e,A.__cacheIndex=n,t[n]=A}clipAction(e,t,n){const i=t||this._root,A=i.uuid;let r=typeof e=="string"?Vl.findByName(i,e):e;const o=r!==null?r.uuid:e,a=this._actionsByClip[o];let l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=dc),a!==void 0){const h=a.actionByRoot[A];if(h!==void 0&&h.blendMode===n)return h;l=a.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;const c=new lg(this,r,t,n);return this._bindAction(c,l),this._addInactiveAction(c,o,A),c}existingAction(e,t){const n=t||this._root,i=n.uuid,A=typeof e=="string"?Vl.findByName(n,e):e,r=A?A.uuid:e,o=this._actionsByClip[r];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,A=Math.sign(e),r=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,A,r);const o=this._bindings,a=this._nActiveBindings;for(let l=0;l!==a;++l)o[l].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,A=i[n];if(A!==void 0){const r=A.knownActions;for(let o=0,a=r.length;o!==a;++o){const l=r[o];this._deactivateAction(l);const c=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=c,t[c]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const r in n){const o=n[r].actionByRoot,a=o[t];a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}const i=this._bindingsByRootAndName,A=i[t];if(A!==void 0)for(const r in A){const o=A[r];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const Au=new Qe;class ug{constructor(e,t,n=0,i=1/0){this.ray=new Rr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Rc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Pe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Au.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Au),this}intersectObject(e,t=!0,n=[]){return Wl(e,this,n,t),n.sort(ru),n}intersectObjects(e,t=!0,n=[]){for(let i=0,A=e.length;i<A;i++)Wl(e[i],this,n,t);return n.sort(ru),n}}function ru(s,e){return s.distance-e.distance}function Wl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const A=s.children;for(let r=0,o=A.length;r<o;r++)Wl(A[r],e,t,!0)}}function ou(s,e,t,n){const i=dg(n);switch(t){case ed:return s*e;case lc:return s*e/i.components*i.byteLength;case cc:return s*e/i.components*i.byteLength;case Ks:return s*e*2/i.components*i.byteLength;case hc:return s*e*2/i.components*i.byteLength;case td:return s*e*3/i.components*i.byteLength;case In:return s*e*4/i.components*i.byteLength;case uc:return s*e*4/i.components*i.byteLength;case co:case ho:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case uo:case fo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sl:case rl:return Math.max(s,16)*Math.max(e,8)/4;case il:case Al:return Math.max(s,8)*Math.max(e,8)/2;case ol:case al:case cl:case hl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ll:case ul:case dl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ml:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case gl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case xl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case vl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case El:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case yl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Sl:case bl:case wl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Tl:case Cl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Bl:case Il:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dg(s){switch(s){case Zn:case ju:return{byteLength:1,components:1};case $A:case Ku:case vn:return{byteLength:2,components:1};case oc:case ac:return{byteLength:2,components:4};case si:case rc:case Bn:return{byteLength:4,components:1};case qu:case $u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$l}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$l);function Dd(){let s=null,e=!1,t=null,n=null;function i(A,r){t(A,r),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(A){t=A},setContext:function(A){s=A}}}function fg(s){const e=new WeakMap;function t(o,a){const l=o.array,c=o.usage,h=l.byteLength,u=s.createBuffer();s.bindBuffer(a,u),s.bufferData(a,l,c),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,a,l){const c=a.array,h=a.updateRanges;if(s.bindBuffer(l,o),h.length===0)s.bufferSubData(l,0,c);else{h.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<h.length;d++){const m=h[u],g=h[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++u,h[u]=g)}h.length=u+1;for(let d=0,m=h.length;d<m;d++){const g=h[d];s.bufferSubData(l,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}a.clearUpdateRanges()}a.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function A(o){o.isInterleavedBufferAttribute&&(o=o.data);const a=e.get(o);a&&(s.deleteBuffer(a.buffer),e.delete(o))}function r(o,a){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,a));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,a),l.version=o.version}}return{get:i,remove:A,update:r}}var pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mg=`#ifdef USE_ALPHAHASH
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
#endif`,gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xg=`#ifdef USE_AOMAP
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
#endif`,_g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zg=`#ifdef USE_BATCHING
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
#endif`,vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sg=`#ifdef USE_IRIDESCENCE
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
#endif`,bg=`#ifdef USE_BUMPMAP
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ig=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fg=`#define PI 3.141592653589793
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
} // validated`,Ug=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lg=`vec3 transformedNormal = objectNormal;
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
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eR=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tR=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nR=`#ifdef USE_GRADIENTMAP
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
}`,iR=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sR=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,AR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rR=`uniform bool receiveShadow;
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
#endif`,oR=`#ifdef USE_ENVMAP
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
#endif`,aR=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cR=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uR=`PhysicalMaterial material;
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
#endif`,dR=`uniform sampler2D dfgLUT;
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
}`,fR=`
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
#endif`,pR=`#if defined( RE_IndirectDiffuse )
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
#endif`,mR=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,RR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xR=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_R=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ZR=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vR=`#if defined( USE_POINTS_UV )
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
#endif`,MR=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ER=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yR=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,SR=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bR=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wR=`#ifdef USE_MORPHTARGETS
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
#endif`,TR=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CR=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,BR=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,IR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NR=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,PR=`#ifdef USE_NORMALMAP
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
#endif`,FR=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,UR=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,LR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,OR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,VR=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,WR=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,HR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,QR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,XR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,YR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,JR=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,KR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$R=`float getShadowMask() {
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
}`,e0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,n0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`#include <common>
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
}`,x0=`#if DEPTH_PACKING == 3200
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
}`,_0=`#define DISTANCE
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
}`,Z0=`#define DISTANCE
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`uniform float scale;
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
}`,y0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,b0=`uniform vec3 diffuse;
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
}`,w0=`#define LAMBERT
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
}`,T0=`#define LAMBERT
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
}`,C0=`#define MATCAP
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
}`,B0=`#define MATCAP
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
}`,I0=`#define NORMAL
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
}`,D0=`#define NORMAL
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
}`,N0=`#define PHONG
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
}`,P0=`#define PHONG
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
}`,F0=`#define STANDARD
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
}`,U0=`#define STANDARD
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
}`,L0=`#define TOON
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
}`,O0=`#define TOON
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
}`,V0=`uniform float size;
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
}`,W0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,z0=`uniform vec3 color;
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
}`,Q0=`uniform float rotation;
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
}`,X0=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:pg,alphahash_pars_fragment:mg,alphamap_fragment:gg,alphamap_pars_fragment:Rg,alphatest_fragment:kg,alphatest_pars_fragment:Gg,aomap_fragment:xg,aomap_pars_fragment:_g,batching_pars_vertex:Zg,batching_vertex:vg,begin_vertex:Mg,beginnormal_vertex:Eg,bsdfs:yg,iridescence_fragment:Sg,bumpmap_pars_fragment:bg,clipping_planes_fragment:wg,clipping_planes_pars_fragment:Tg,clipping_planes_pars_vertex:Cg,clipping_planes_vertex:Bg,color_fragment:Ig,color_pars_fragment:Dg,color_pars_vertex:Ng,color_vertex:Pg,common:Fg,cube_uv_reflection_fragment:Ug,defaultnormal_vertex:Lg,displacementmap_pars_vertex:Og,displacementmap_vertex:Vg,emissivemap_fragment:Wg,emissivemap_pars_fragment:Hg,colorspace_fragment:zg,colorspace_pars_fragment:Qg,envmap_fragment:Xg,envmap_common_pars_fragment:Yg,envmap_pars_fragment:Jg,envmap_pars_vertex:jg,envmap_physical_pars_fragment:oR,envmap_vertex:Kg,fog_vertex:qg,fog_pars_vertex:$g,fog_fragment:eR,fog_pars_fragment:tR,gradientmap_pars_fragment:nR,lightmap_pars_fragment:iR,lights_lambert_fragment:sR,lights_lambert_pars_fragment:AR,lights_pars_begin:rR,lights_toon_fragment:aR,lights_toon_pars_fragment:lR,lights_phong_fragment:cR,lights_phong_pars_fragment:hR,lights_physical_fragment:uR,lights_physical_pars_fragment:dR,lights_fragment_begin:fR,lights_fragment_maps:pR,lights_fragment_end:mR,logdepthbuf_fragment:gR,logdepthbuf_pars_fragment:RR,logdepthbuf_pars_vertex:kR,logdepthbuf_vertex:GR,map_fragment:xR,map_pars_fragment:_R,map_particle_fragment:ZR,map_particle_pars_fragment:vR,metalnessmap_fragment:MR,metalnessmap_pars_fragment:ER,morphinstance_vertex:yR,morphcolor_vertex:SR,morphnormal_vertex:bR,morphtarget_pars_vertex:wR,morphtarget_vertex:TR,normal_fragment_begin:CR,normal_fragment_maps:BR,normal_pars_fragment:IR,normal_pars_vertex:DR,normal_vertex:NR,normalmap_pars_fragment:PR,clearcoat_normal_fragment_begin:FR,clearcoat_normal_fragment_maps:UR,clearcoat_pars_fragment:LR,iridescence_pars_fragment:OR,opaque_fragment:VR,packing:WR,premultiplied_alpha_fragment:HR,project_vertex:zR,dithering_fragment:QR,dithering_pars_fragment:XR,roughnessmap_fragment:YR,roughnessmap_pars_fragment:JR,shadowmap_pars_fragment:jR,shadowmap_pars_vertex:KR,shadowmap_vertex:qR,shadowmask_pars_fragment:$R,skinbase_vertex:e0,skinning_pars_vertex:t0,skinning_vertex:n0,skinnormal_vertex:i0,specularmap_fragment:s0,specularmap_pars_fragment:A0,tonemapping_fragment:r0,tonemapping_pars_fragment:o0,transmission_fragment:a0,transmission_pars_fragment:l0,uv_pars_fragment:c0,uv_pars_vertex:h0,uv_vertex:u0,worldpos_vertex:d0,background_vert:f0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:R0,cube_frag:k0,depth_vert:G0,depth_frag:x0,distance_vert:_0,distance_frag:Z0,equirect_vert:v0,equirect_frag:M0,linedashed_vert:E0,linedashed_frag:y0,meshbasic_vert:S0,meshbasic_frag:b0,meshlambert_vert:w0,meshlambert_frag:T0,meshmatcap_vert:C0,meshmatcap_frag:B0,meshnormal_vert:I0,meshnormal_frag:D0,meshphong_vert:N0,meshphong_frag:P0,meshphysical_vert:F0,meshphysical_frag:U0,meshtoon_vert:L0,meshtoon_frag:O0,points_vert:V0,points_frag:W0,shadow_vert:H0,shadow_frag:z0,sprite_vert:Q0,sprite_frag:X0},fe={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Kn={basic:{uniforms:An([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:An([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new _e(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:An([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:An([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:An([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new _e(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:An([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:An([fe.points,fe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:An([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:An([fe.common,fe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:An([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:An([fe.sprite,fe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:An([fe.common,fe.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:An([fe.lights,fe.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Kn.physical={uniforms:An([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const to={r:0,b:0,g:0},ns=new Ai,Y0=new Qe;function J0(s,e,t,n,i,A,r){const o=new _e(0);let a=A===!0?0:1,l,c,h=null,u=0,d=null;function m(x){let G=x.isScene===!0?x.background:null;return G&&G.isTexture&&(G=(x.backgroundBlurriness>0?t:e).get(G)),G}function g(x){let G=!1;const v=m(x);v===null?f(o,a):v&&v.isColor&&(f(v,1),G=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||G)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(x,G){const v=m(G);v&&(v.isCubeTexture||v.mapping===Do)?(c===void 0&&(c=new et(new wi(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:$s(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),ns.copy(G.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=G.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=G.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(ns)),c.material.toneMapped=At.getTransfer(v.colorSpace)!==dt,(h!==v||u!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new et(new hA(2,2),new Ot({name:"BackgroundMaterial",uniforms:$s(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=G.backgroundIntensity,l.material.toneMapped=At.getTransfer(v.colorSpace)!==dt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function f(x,G){x.getRGB(to,ld(s)),n.buffers.color.setClear(to.r,to.g,to.b,G,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,G=1){o.set(x),a=G,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,f(o,a)},render:g,addToRenderList:p,dispose:_}}function j0(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let A=i,r=!1;function o(Z,w,B,D,L){let V=!1;const z=h(D,B,w);A!==z&&(A=z,l(A.object)),V=d(Z,D,B,L),V&&m(Z,D,B,L),L!==null&&e.update(L,s.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,G(Z,w,B,D),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function a(){return s.createVertexArray()}function l(Z){return s.bindVertexArray(Z)}function c(Z){return s.deleteVertexArray(Z)}function h(Z,w,B){const D=B.wireframe===!0;let L=n[Z.id];L===void 0&&(L={},n[Z.id]=L);let V=L[w.id];V===void 0&&(V={},L[w.id]=V);let z=V[D];return z===void 0&&(z=u(a()),V[D]=z),z}function u(Z){const w=[],B=[],D=[];for(let L=0;L<t;L++)w[L]=0,B[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:B,attributeDivisors:D,object:Z,attributes:{},index:null}}function d(Z,w,B,D){const L=A.attributes,V=w.attributes;let z=0;const W=B.getAttributes();for(const $ in W)if(W[$].location>=0){const ee=L[$];let ke=V[$];if(ke===void 0&&($==="instanceMatrix"&&Z.instanceMatrix&&(ke=Z.instanceMatrix),$==="instanceColor"&&Z.instanceColor&&(ke=Z.instanceColor)),ee===void 0||ee.attribute!==ke||ke&&ee.data!==ke.data)return!0;z++}return A.attributesNum!==z||A.index!==D}function m(Z,w,B,D){const L={},V=w.attributes;let z=0;const W=B.getAttributes();for(const $ in W)if(W[$].location>=0){let ee=V[$];ee===void 0&&($==="instanceMatrix"&&Z.instanceMatrix&&(ee=Z.instanceMatrix),$==="instanceColor"&&Z.instanceColor&&(ee=Z.instanceColor));const ke={};ke.attribute=ee,ee&&ee.data&&(ke.data=ee.data),L[$]=ke,z++}A.attributes=L,A.attributesNum=z,A.index=D}function g(){const Z=A.newAttributes;for(let w=0,B=Z.length;w<B;w++)Z[w]=0}function p(Z){f(Z,0)}function f(Z,w){const B=A.newAttributes,D=A.enabledAttributes,L=A.attributeDivisors;B[Z]=1,D[Z]===0&&(s.enableVertexAttribArray(Z),D[Z]=1),L[Z]!==w&&(s.vertexAttribDivisor(Z,w),L[Z]=w)}function _(){const Z=A.newAttributes,w=A.enabledAttributes;for(let B=0,D=w.length;B<D;B++)w[B]!==Z[B]&&(s.disableVertexAttribArray(B),w[B]=0)}function x(Z,w,B,D,L,V,z){z===!0?s.vertexAttribIPointer(Z,w,B,L,V):s.vertexAttribPointer(Z,w,B,D,L,V)}function G(Z,w,B,D){g();const L=D.attributes,V=B.getAttributes(),z=w.defaultAttributeValues;for(const W in V){const $=V[W];if($.location>=0){let pe=L[W];if(pe===void 0&&(W==="instanceMatrix"&&Z.instanceMatrix&&(pe=Z.instanceMatrix),W==="instanceColor"&&Z.instanceColor&&(pe=Z.instanceColor)),pe!==void 0){const ee=pe.normalized,ke=pe.itemSize,Ye=e.get(pe);if(Ye===void 0)continue;const ze=Ye.buffer,J=Ye.type,ne=Ye.bytesPerElement,P=J===s.INT||J===s.UNSIGNED_INT||pe.gpuType===rc;if(pe.isInterleavedBufferAttribute){const Q=pe.data,ae=Q.stride,oe=pe.offset;if(Q.isInstancedInterleavedBuffer){for(let se=0;se<$.locationSize;se++)f($.location+se,Q.meshPerAttribute);Z.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let se=0;se<$.locationSize;se++)p($.location+se);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let se=0;se<$.locationSize;se++)x($.location+se,ke/$.locationSize,J,ee,ae*ne,(oe+ke/$.locationSize*se)*ne,P)}else{if(pe.isInstancedBufferAttribute){for(let Q=0;Q<$.locationSize;Q++)f($.location+Q,pe.meshPerAttribute);Z.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Q=0;Q<$.locationSize;Q++)p($.location+Q);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let Q=0;Q<$.locationSize;Q++)x($.location+Q,ke/$.locationSize,J,ee,ke*ne,ke/$.locationSize*Q*ne,P)}}else if(z!==void 0){const ee=z[W];if(ee!==void 0)switch(ee.length){case 2:s.vertexAttrib2fv($.location,ee);break;case 3:s.vertexAttrib3fv($.location,ee);break;case 4:s.vertexAttrib4fv($.location,ee);break;default:s.vertexAttrib1fv($.location,ee)}}}}_()}function v(){S();for(const Z in n){const w=n[Z];for(const B in w){const D=w[B];for(const L in D)c(D[L].object),delete D[L];delete w[B]}delete n[Z]}}function y(Z){if(n[Z.id]===void 0)return;const w=n[Z.id];for(const B in w){const D=w[B];for(const L in D)c(D[L].object),delete D[L];delete w[B]}delete n[Z.id]}function E(Z){for(const w in n){const B=n[w];if(B[Z.id]===void 0)continue;const D=B[Z.id];for(const L in D)c(D[L].object),delete D[L];delete B[Z.id]}}function S(){R(),r=!0,A!==i&&(A=i,l(A.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:S,resetDefaultState:R,dispose:v,releaseStatesOfGeometry:y,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:p,disableUnusedAttributes:_}}function K0(s,e,t){let n;function i(l){n=l}function A(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];t.update(d,n,1)}function a(l,c,h,u){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)r(l[m],c[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,c,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=c[g]*u[g];t.update(m,n,1)}}this.setMode=i,this.render=A,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=a}function q0(s,e,t,n){let i;function A(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){return!(E!==In&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const S=E===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Zn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Bn&&!S)}function a(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const c=a(l);c!==l&&(Ce("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);const h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),G=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:A,getMaxPrecision:a,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:G,maxSamples:v,samples:y}}function $0(s){const e=this;let t=null,n=0,i=!1,A=!1;const r=new Fi,o=new Xe,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){A=!0,c(null)},this.endShadows=function(){A=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){const m=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,f=s.get(h);if(!i||m===null||m.length===0||A&&!p)A?c(null):l();else{const _=A?0:n,x=_*4;let G=f.clippingState||null;a.value=G,G=c(m,u,x,d);for(let v=0;v!==x;++v)G[v]=t[v];f.clippingState=G,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(h,u,d,m){const g=h!==null?h.length:0;let p=null;if(g!==0){if(p=a.value,m!==!0||p===null){const f=d+g*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<f)&&(p=new Float32Array(f));for(let x=0,G=d;x!==g;++x,G+=4)r.copy(h[x]).applyMatrix4(_,o),r.normal.toArray(p,G),p[G+3]=r.constant}a.value=p,a.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function ek(s){let e=new WeakMap;function t(r,o){return o===tl?r.mapping=ls:o===nl&&(r.mapping=Js),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===tl||o===nl)if(e.has(r)){const a=e.get(r).texture;return t(a,r.mapping)}else{const a=r.image;if(a&&a.height>0){const l=new ud(a.height);return l.fromEquirectangularTexture(s,r),e.set(r,l),r.addEventListener("dispose",i),t(l.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const a=e.get(o);a!==void 0&&(e.delete(o),a.dispose())}function A(){e=new WeakMap}return{get:n,dispose:A}}const Oi=4,au=[.125,.215,.35,.446,.526,.582],rs=20,tk=256,CA=new xr,lu=new _e;let Ta=null,Ca=0,Ba=0,Ia=!1;const nk=new T;class cu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,A={}){const{size:r=256,position:o=nk}=A;Ta=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,i,a,o),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ta,Ca,Ba),this._renderer.xr.enabled=Ia,e.scissorTest=!1,Ds(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ls||e.mapping===Js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ta=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:vn,format:In,colorSpace:cn,depthBuffer:!1},i=hu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hu(e,t,n);const{_lodMax:A}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ik(A)),this._blurMaterial=Ak(A,e,t),this._ggxMaterial=sk(A,e,t)}return i}_compileMaterial(e){const t=new et(new Et,e);this._renderer.compile(t,CA)}_sceneToCubeUV(e,t,n,i,A){const a=new on(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(lu),h.toneMapping=ni,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new et(new wi,new Lt({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,p=g.material;let f=!1;const _=e.background;_?_.isColor&&(p.color.copy(_),e.background=null,f=!0):(p.color.copy(lu),f=!0);for(let x=0;x<6;x++){const G=x%3;G===0?(a.up.set(0,l[x],0),a.position.set(A.x,A.y,A.z),a.lookAt(A.x+c[x],A.y,A.z)):G===1?(a.up.set(0,0,l[x]),a.position.set(A.x,A.y,A.z),a.lookAt(A.x,A.y+c[x],A.z)):(a.up.set(0,l[x],0),a.position.set(A.x,A.y,A.z),a.lookAt(A.x,A.y,A.z+c[x]));const v=this._cubeSize;Ds(i,G*v,x>2?v:0,v,v),h.setRenderTarget(i),f&&h.render(g,a),h.render(e,a)}h.toneMapping=d,h.autoClear=u,e.background=_}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ls||e.mapping===Js;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=du()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uu());const A=i?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=A;const o=A.uniforms;o.envMap.value=e;const a=this._cubeSize;Ds(t,0,0,3*a,2*a),n.setRenderTarget(t),n.render(r,CA)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodMeshes.length;for(let A=1;A<i;A++)this._applyGGXFilter(e,A-1,A);t.autoClear=n}_applyGGXFilter(e,t,n){const i=this._renderer,A=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;const a=r.uniforms,l=n/(this._lodMeshes.length-1),c=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-c*c),u=0+l*1.25,d=h*u,{_lodMax:m}=this,g=this._sizeLods[n],p=3*g*(n>m-Oi?n-m+Oi:0),f=4*(this._cubeSize-g);a.envMap.value=e.texture,a.roughness.value=d,a.mipInt.value=m-t,Ds(A,p,f,3*g,2*g),i.setRenderTarget(A),i.render(o,CA),a.envMap.value=A.texture,a.roughness.value=0,a.mipInt.value=m-n,Ds(e,p,f,3*g,2*g),i.setRenderTarget(e),i.render(o,CA)}_blur(e,t,n,i,A){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",A),this._halfBlur(r,e,n,n,i,"longitudinal",A)}_halfBlur(e,t,n,i,A,r,o){const a=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&Pe("blur direction must be either latitudinal or longitudinal!");const c=3,h=this._lodMeshes[i];h.material=l;const u=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(A)?Math.PI/(2*d):2*Math.PI/(2*rs-1),g=A/m,p=isFinite(A)?1+Math.floor(c*g):rs;p>rs&&Ce(`sigmaRadians, ${A}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${rs}`);const f=[];let _=0;for(let E=0;E<rs;++E){const S=E/g,R=Math.exp(-S*S/2);f.push(R),E===0?_+=R:E<p&&(_+=2*R)}for(let E=0;E<f.length;E++)f[E]=f[E]/_;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=f,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-n;const G=this._sizeLods[i],v=3*G*(i>x-Oi?i-x+Oi:0),y=4*(this._cubeSize-G);Ds(t,v,y,3*G,2*G),a.setRenderTarget(t),a.render(h,CA)}}function ik(s){const e=[],t=[],n=[];let i=s;const A=s-Oi+1+au.length;for(let r=0;r<A;r++){const o=Math.pow(2,i);e.push(o);let a=1/o;r>s-Oi?a=au[r-s+Oi-1]:r===0&&(a=0),t.push(a);const l=1/(o-2),c=-l,h=1+l,u=[c,c,h,c,h,h,c,c,h,h,c,h],d=6,m=6,g=3,p=2,f=1,_=new Float32Array(g*m*d),x=new Float32Array(p*m*d),G=new Float32Array(f*m*d);for(let y=0;y<d;y++){const E=y%3*2/3-1,S=y>2?0:-1,R=[E,S,0,E+2/3,S,0,E+2/3,S+1,0,E,S,0,E+2/3,S+1,0,E,S+1,0];_.set(R,g*m*y),x.set(u,p*m*y);const Z=[y,y,y,y,y,y];G.set(Z,f*m*y)}const v=new Et;v.setAttribute("position",new Xt(_,g)),v.setAttribute("uv",new Xt(x,p)),v.setAttribute("faceIndex",new Xt(G,f)),n.push(new et(v,null)),i>Oi&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function hu(s,e,t){const n=new pn(s,e,t);return n.texture.mapping=Do,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ds(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function sk(s,e,t){return new Ot({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:tk,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Ak(s,e,t){const n=new Float32Array(rs),i=new T(0,1,0);return new Ot({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function uu(){return new Ot({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function du(){return new Ot({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Uo(){return`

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
	`}function rk(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const a=o.mapping,l=a===tl||a===nl,c=a===ls||a===Js;if(l||c){let h=e.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new cu(s)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return l&&d&&d.height>0||c&&d&&i(d)?(t===null&&(t=new cu(s)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",A),h.texture):null}}}return o}function i(o){let a=0;const l=6;for(let c=0;c<l;c++)o[c]!==void 0&&a++;return a===l}function A(o){const a=o.target;a.removeEventListener("dispose",A);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function ok(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&sr("WebGLRenderer: "+n+" extension not supported."),i}}}function ak(s,e,t,n){const i={},A=new WeakMap;function r(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",r),delete i[u.id];const d=A.get(u);d&&(e.remove(d),A.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,t.memory.geometries++),u}function a(h){const u=h.attributes;for(const d in u)e.update(u[d],s.ARRAY_BUFFER)}function l(h){const u=[],d=h.index,m=h.attributes.position;let g=0;if(d!==null){const _=d.array;g=d.version;for(let x=0,G=_.length;x<G;x+=3){const v=_[x+0],y=_[x+1],E=_[x+2];u.push(v,y,y,E,E,v)}}else if(m!==void 0){const _=m.array;g=m.version;for(let x=0,G=_.length/3-1;x<G;x+=3){const v=x+0,y=x+1,E=x+2;u.push(v,y,y,E,E,v)}}else return;const p=new(sd(u)?ad:od)(u,1);p.version=g;const f=A.get(h);f&&e.remove(f),A.set(h,p)}function c(h){const u=A.get(h);if(u){const d=h.index;d!==null&&u.version<d.version&&l(h)}else l(h);return A.get(h)}return{get:o,update:a,getWireframeAttribute:c}}function lk(s,e,t){let n;function i(u){n=u}let A,r;function o(u){A=u.type,r=u.bytesPerElement}function a(u,d){s.drawElements(n,d,A,u*r),t.update(d,n,1)}function l(u,d,m){m!==0&&(s.drawElementsInstanced(n,d,A,u*r,m),t.update(d,n,m))}function c(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,A,u,0,m);let p=0;for(let f=0;f<m;f++)p+=d[f];t.update(p,n,1)}function h(u,d,m,g){if(m===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<u.length;f++)l(u[f]/r,d[f],g[f]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,A,u,0,g,0,m);let f=0;for(let _=0;_<m;_++)f+=d[_]*g[_];t.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function ck(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(A,r,o){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=o*(A/3);break;case s.LINES:t.lines+=o*(A/2);break;case s.LINE_STRIP:t.lines+=o*(A-1);break;case s.LINE_LOOP:t.lines+=o*A;break;case s.POINTS:t.points+=o*A;break;default:Pe("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function hk(s,e,t){const n=new WeakMap,i=new vt;function A(r,o,a){const l=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let Z=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",Z)};var d=Z;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let G=0;m===!0&&(G=1),g===!0&&(G=2),p===!0&&(G=3);let v=o.attributes.position.count*G,y=1;v>e.maxTextureSize&&(y=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const E=new Float32Array(v*y*4*h),S=new Ad(E,v,y,h);S.type=Bn,S.needsUpdate=!0;const R=G*4;for(let w=0;w<h;w++){const B=f[w],D=_[w],L=x[w],V=v*y*4*w;for(let z=0;z<B.count;z++){const W=z*R;m===!0&&(i.fromBufferAttribute(B,z),E[V+W+0]=i.x,E[V+W+1]=i.y,E[V+W+2]=i.z,E[V+W+3]=0),g===!0&&(i.fromBufferAttribute(D,z),E[V+W+4]=i.x,E[V+W+5]=i.y,E[V+W+6]=i.z,E[V+W+7]=0),p===!0&&(i.fromBufferAttribute(L,z),E[V+W+8]=i.x,E[V+W+9]=i.y,E[V+W+10]=i.z,E[V+W+11]=L.itemSize===4?i.w:1)}}u={count:h,texture:S,size:new re(v,y)},n.set(o,u),o.addEventListener("dispose",Z)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let m=0;for(let p=0;p<l.length;p++)m+=l[p];const g=o.morphTargetsRelative?1:1-m;a.getUniforms().setValue(s,"morphTargetBaseInfluence",g),a.getUniforms().setValue(s,"morphTargetInfluences",l)}a.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),a.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:A}}function uk(s,e,t,n){let i=new WeakMap;function A(a){const l=n.render.frame,c=a.geometry,h=e.get(a,c);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),i.get(a)!==l&&(t.update(a.instanceMatrix,s.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,s.ARRAY_BUFFER),i.set(a,l))),a.isSkinnedMesh){const u=a.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return h}function r(){i=new WeakMap}function o(a){const l=a.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:A,dispose:r}}const dk={[ec]:"LINEAR_TONE_MAPPING",[tc]:"REINHARD_TONE_MAPPING",[nc]:"CINEON_TONE_MAPPING",[Io]:"ACES_FILMIC_TONE_MAPPING",[sc]:"AGX_TONE_MAPPING",[Ac]:"NEUTRAL_TONE_MAPPING",[ic]:"CUSTOM_TONE_MAPPING"};function fk(s,e,t,n,i){const A=new pn(e,t,{type:s,depthBuffer:n,stencilBuffer:i}),r=new pn(e,t,{type:vn,depthBuffer:!1,stencilBuffer:!1}),o=new Et;o.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new lt([0,2,0,0,2,0],2));const a=new bd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new et(o,a),c=new xr(-1,1,1,-1,0,1);let h=null,u=null,d=!1,m,g=null,p=[],f=!1;this.setSize=function(_,x){A.setSize(_,x),r.setSize(_,x);for(let G=0;G<p.length;G++){const v=p[G];v.setSize&&v.setSize(_,x)}},this.setEffects=function(_){p=_,f=p.length>0&&p[0].isRenderPass===!0;const x=A.width,G=A.height;for(let v=0;v<p.length;v++){const y=p[v];y.setSize&&y.setSize(x,G)}},this.begin=function(_,x){if(d||_.toneMapping===ni&&p.length===0)return!1;if(g=x,x!==null){const G=x.width,v=x.height;(A.width!==G||A.height!==v)&&this.setSize(G,v)}return f===!1&&_.setRenderTarget(A),m=_.toneMapping,_.toneMapping=ni,!0},this.hasRenderPass=function(){return f},this.end=function(_,x){_.toneMapping=m,d=!0;let G=A,v=r;for(let y=0;y<p.length;y++){const E=p[y];if(E.enabled!==!1&&(E.render(_,v,G,x),E.needsSwap!==!1)){const S=G;G=v,v=S}}if(h!==_.outputColorSpace||u!==_.toneMapping){h=_.outputColorSpace,u=_.toneMapping,a.defines={},At.getTransfer(h)===dt&&(a.defines.SRGB_TRANSFER="");const y=dk[u];y&&(a.defines[y]=""),a.needsUpdate=!0}a.uniforms.tDiffuse.value=G.texture,_.setRenderTarget(g),_.render(l,c),g=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){A.dispose(),r.dispose(),o.dispose(),a.dispose()}}const Nd=new Vt,Hl=new lr(1,1),Pd=new Ad,Fd=new wp,Ud=new hd,fu=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),Ru=new Float32Array(4);function mA(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let A=fu[i];if(A===void 0&&(A=new Float32Array(i),fu[i]=A),e!==0){n.toArray(A,0);for(let r=1,o=0;r!==e;++r)o+=t,s[r].toArray(A,o)}return A}function Wt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ht(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Lo(s,e){let t=pu[e];t===void 0&&(t=new Int32Array(e),pu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function pk(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function mk(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2fv(this.addr,e),Ht(t,e)}}function gk(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;s.uniform3fv(this.addr,e),Ht(t,e)}}function Rk(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4fv(this.addr,e),Ht(t,e)}}function kk(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Wt(t,n))return;Ru.set(n),s.uniformMatrix2fv(this.addr,!1,Ru),Ht(t,n)}}function Gk(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Wt(t,n))return;gu.set(n),s.uniformMatrix3fv(this.addr,!1,gu),Ht(t,n)}}function xk(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Wt(t,n))return;mu.set(n),s.uniformMatrix4fv(this.addr,!1,mu),Ht(t,n)}}function _k(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Zk(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2iv(this.addr,e),Ht(t,e)}}function vk(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;s.uniform3iv(this.addr,e),Ht(t,e)}}function Mk(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4iv(this.addr,e),Ht(t,e)}}function Ek(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function yk(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2uiv(this.addr,e),Ht(t,e)}}function Sk(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;s.uniform3uiv(this.addr,e),Ht(t,e)}}function bk(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4uiv(this.addr,e),Ht(t,e)}}function wk(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let A;this.type===s.SAMPLER_2D_SHADOW?(Hl.compareFunction=t.isReversedDepthBuffer()?pc:fc,A=Hl):A=Nd,t.setTexture2D(e||A,i)}function Tk(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Fd,i)}function Ck(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ud,i)}function Bk(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Pd,i)}function Ik(s){switch(s){case 5126:return pk;case 35664:return mk;case 35665:return gk;case 35666:return Rk;case 35674:return kk;case 35675:return Gk;case 35676:return xk;case 5124:case 35670:return _k;case 35667:case 35671:return Zk;case 35668:case 35672:return vk;case 35669:case 35673:return Mk;case 5125:return Ek;case 36294:return yk;case 36295:return Sk;case 36296:return bk;case 35678:case 36198:case 36298:case 36306:case 35682:return wk;case 35679:case 36299:case 36307:return Tk;case 35680:case 36300:case 36308:case 36293:return Ck;case 36289:case 36303:case 36311:case 36292:return Bk}}function Dk(s,e){s.uniform1fv(this.addr,e)}function Nk(s,e){const t=mA(e,this.size,2);s.uniform2fv(this.addr,t)}function Pk(s,e){const t=mA(e,this.size,3);s.uniform3fv(this.addr,t)}function Fk(s,e){const t=mA(e,this.size,4);s.uniform4fv(this.addr,t)}function Uk(s,e){const t=mA(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Lk(s,e){const t=mA(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Ok(s,e){const t=mA(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Vk(s,e){s.uniform1iv(this.addr,e)}function Wk(s,e){s.uniform2iv(this.addr,e)}function Hk(s,e){s.uniform3iv(this.addr,e)}function zk(s,e){s.uniform4iv(this.addr,e)}function Qk(s,e){s.uniform1uiv(this.addr,e)}function Xk(s,e){s.uniform2uiv(this.addr,e)}function Yk(s,e){s.uniform3uiv(this.addr,e)}function Jk(s,e){s.uniform4uiv(this.addr,e)}function jk(s,e,t){const n=this.cache,i=e.length,A=Lo(t,i);Wt(n,A)||(s.uniform1iv(this.addr,A),Ht(n,A));let r;this.type===s.SAMPLER_2D_SHADOW?r=Hl:r=Nd;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||r,A[o])}function Kk(s,e,t){const n=this.cache,i=e.length,A=Lo(t,i);Wt(n,A)||(s.uniform1iv(this.addr,A),Ht(n,A));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Fd,A[r])}function qk(s,e,t){const n=this.cache,i=e.length,A=Lo(t,i);Wt(n,A)||(s.uniform1iv(this.addr,A),Ht(n,A));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||Ud,A[r])}function $k(s,e,t){const n=this.cache,i=e.length,A=Lo(t,i);Wt(n,A)||(s.uniform1iv(this.addr,A),Ht(n,A));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Pd,A[r])}function eG(s){switch(s){case 5126:return Dk;case 35664:return Nk;case 35665:return Pk;case 35666:return Fk;case 35674:return Uk;case 35675:return Lk;case 35676:return Ok;case 5124:case 35670:return Vk;case 35667:case 35671:return Wk;case 35668:case 35672:return Hk;case 35669:case 35673:return zk;case 5125:return Qk;case 36294:return Xk;case 36295:return Yk;case 36296:return Jk;case 35678:case 36198:case 36298:case 36306:case 35682:return jk;case 35679:case 36299:case 36307:return Kk;case 35680:case 36300:case 36308:case 36293:return qk;case 36289:case 36303:case 36311:case 36292:return $k}}class tG{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ik(t.type)}}class nG{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eG(t.type)}}class iG{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let A=0,r=i.length;A!==r;++A){const o=i[A];o.setValue(e,t[o.id],n)}}}const Da=/(\w+)(\])?(\[|\.)?/g;function ku(s,e){s.seq.push(e),s.map[e.id]=e}function sG(s,e,t){const n=s.name,i=n.length;for(Da.lastIndex=0;;){const A=Da.exec(n),r=Da.lastIndex;let o=A[1];const a=A[2]==="]",l=A[3];if(a&&(o=o|0),l===void 0||l==="["&&r+2===i){ku(t,l===void 0?new tG(o,s,e):new nG(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new iG(o),ku(t,h)),t=h}}}class po{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),a=e.getUniformLocation(t,o.name);sG(o,a,this)}const i=[],A=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):A.push(r);i.length>0&&(this.seq=i.concat(A))}setValue(e,t,n,i){const A=this.map[t];A!==void 0&&A.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let A=0,r=t.length;A!==r;++A){const o=t[A],a=n[o.id];a.needsUpdate!==!1&&o.setValue(e,a.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,A=e.length;i!==A;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function Gu(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const AG=37297;let rG=0;function oG(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),A=Math.min(e+6,t.length);for(let r=i;r<A;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const xu=new Xe;function aG(s){At._getMatrix(xu,At.workingColorSpace,s);const e=`mat3( ${xu.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(s)){case _o:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function _u(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),A=(s.getShaderInfoLog(e)||"").trim();if(n&&A==="")return"";const r=/ERROR: 0:(\d+)/.exec(A);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+A+`

`+oG(s.getShaderSource(e),o)}else return A}function lG(s,e){const t=aG(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const cG={[ec]:"Linear",[tc]:"Reinhard",[nc]:"Cineon",[Io]:"ACESFilmic",[sc]:"AgX",[Ac]:"Neutral",[ic]:"Custom"};function hG(s,e){const t=cG[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const no=new T;function uG(){At.getLuminanceCoefficients(no);const s=no.x.toFixed(4),e=no.y.toFixed(4),t=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dG(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(OA).join(`
`)}function fG(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pG(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const A=s.getActiveAttrib(e,i),r=A.name;let o=1;A.type===s.FLOAT_MAT2&&(o=2),A.type===s.FLOAT_MAT3&&(o=3),A.type===s.FLOAT_MAT4&&(o=4),t[r]={type:A.type,location:s.getAttribLocation(e,r),locationSize:o}}return t}function OA(s){return s!==""}function Zu(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mG=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(s){return s.replace(mG,RG)}const gG=new Map;function RG(s,e){let t=je[e];if(t===void 0){const n=gG.get(e);if(n!==void 0)t=je[n],Ce('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zl(t)}const kG=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mu(s){return s.replace(kG,GG)}function GG(s,e,t,n){let i="";for(let A=parseInt(e);A<parseInt(t);A++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+A+" ]").replace(/UNROLLED_LOOP_INDEX/g,A);return i}function Eu(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const xG={[ao]:"SHADOWMAP_TYPE_PCF",[FA]:"SHADOWMAP_TYPE_VSM"};function _G(s){return xG[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ZG={[ls]:"ENVMAP_TYPE_CUBE",[Js]:"ENVMAP_TYPE_CUBE",[Do]:"ENVMAP_TYPE_CUBE_UV"};function vG(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":ZG[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const MG={[Js]:"ENVMAP_MODE_REFRACTION"};function EG(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":MG[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const yG={[Xu]:"ENVMAP_BLENDING_MULTIPLY",[Hf]:"ENVMAP_BLENDING_MIX",[zf]:"ENVMAP_BLENDING_ADD"};function SG(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":yG[s.combine]||"ENVMAP_BLENDING_NONE"}function bG(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function wG(s,e,t,n){const i=s.getContext(),A=t.defines;let r=t.vertexShader,o=t.fragmentShader;const a=_G(t),l=vG(t),c=EG(t),h=SG(t),u=bG(t),d=dG(t),m=fG(A),g=i.createProgram();let p,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(OA).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(OA).join(`
`),f.length>0&&(f+=`
`)):(p=[Eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(OA).join(`
`),f=[Eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?je.tonemapping_pars_fragment:"",t.toneMapping!==ni?hG("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,lG("linearToOutputTexel",t.outputColorSpace),uG(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(OA).join(`
`)),r=zl(r),r=Zu(r,t),r=vu(r,t),o=zl(o),o=Zu(o,t),o=vu(o,t),r=Mu(r),o=Mu(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const x=_+p+r,G=_+f+o,v=Gu(i,i.VERTEX_SHADER,x),y=Gu(i,i.FRAGMENT_SHADER,G);i.attachShader(g,v),i.attachShader(g,y),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(w){if(s.debug.checkShaderErrors){const B=i.getProgramInfoLog(g)||"",D=i.getShaderInfoLog(v)||"",L=i.getShaderInfoLog(y)||"",V=B.trim(),z=D.trim(),W=L.trim();let $=!0,pe=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,v,y);else{const ee=_u(i,v,"vertex"),ke=_u(i,y,"fragment");Pe("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+V+`
`+ee+`
`+ke)}else V!==""?Ce("WebGLProgram: Program Info Log:",V):(z===""||W==="")&&(pe=!1);pe&&(w.diagnostics={runnable:$,programLog:V,vertexShader:{log:z,prefix:p},fragmentShader:{log:W,prefix:f}})}i.deleteShader(v),i.deleteShader(y),S=new po(i,g),R=pG(i,g)}let S;this.getUniforms=function(){return S===void 0&&E(this),S};let R;this.getAttributes=function(){return R===void 0&&E(this),R};let Z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Z===!1&&(Z=i.getProgramParameter(g,AG)),Z},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rG++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=y,this}let TG=0;class CG{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),A=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(A)===!1&&(r.add(A),A.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new BG(e),t.set(e,n)),n}}class BG{constructor(e){this.id=TG++,this.code=e,this.usedTimes=0}}function IG(s,e,t,n,i,A,r){const o=new Rc,a=new CG,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(R){return l.add(R),R===0?"uv":`uv${R}`}function p(R,Z,w,B,D){const L=B.fog,V=D.geometry,z=R.isMeshStandardMaterial?B.environment:null,W=(R.isMeshStandardMaterial?t:e).get(R.envMap||z),$=W&&W.mapping===Do?W.image.height:null,pe=m[R.type];R.precision!==null&&(d=i.getMaxPrecision(R.precision),d!==R.precision&&Ce("WebGLProgram.getParameters:",R.precision,"not supported, using",d,"instead."));const ee=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ke=ee!==void 0?ee.length:0;let Ye=0;V.morphAttributes.position!==void 0&&(Ye=1),V.morphAttributes.normal!==void 0&&(Ye=2),V.morphAttributes.color!==void 0&&(Ye=3);let ze,J,ne,P;if(pe){const pt=Kn[pe];ze=pt.vertexShader,J=pt.fragmentShader}else ze=R.vertexShader,J=R.fragmentShader,a.update(R),ne=a.getVertexShaderID(R),P=a.getFragmentShaderID(R);const Q=s.getRenderTarget(),ae=s.state.buffers.depth.getReversed(),oe=D.isInstancedMesh===!0,se=D.isBatchedMesh===!0,We=!!R.map,yt=!!R.matcap,Je=!!W,Ke=!!R.aoMap,Be=!!R.lightMap,be=!!R.bumpMap,me=!!R.normalMap,C=!!R.displacementMap,Ve=!!R.emissiveMap,Fe=!!R.metalnessMap,ot=!!R.roughnessMap,Ze=R.anisotropy>0,b=R.clearcoat>0,k=R.dispersion>0,N=R.iridescence>0,Y=R.sheen>0,q=R.transmission>0,X=Ze&&!!R.anisotropyMap,we=b&&!!R.clearcoatMap,ce=b&&!!R.clearcoatNormalMap,ye=b&&!!R.clearcoatRoughnessMap,Oe=N&&!!R.iridescenceMap,ie=N&&!!R.iridescenceThicknessMap,ue=Y&&!!R.sheenColorMap,Me=Y&&!!R.sheenRoughnessMap,Se=!!R.specularMap,he=!!R.specularColorMap,qe=!!R.specularIntensityMap,I=q&&!!R.transmissionMap,Re=q&&!!R.thicknessMap,Ae=!!R.gradientMap,Ge=!!R.alphaMap,te=R.alphaTest>0,K=!!R.alphaHash,le=!!R.extensions;let He=ni;R.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(He=s.toneMapping);const _t={shaderID:pe,shaderType:R.type,shaderName:R.name,vertexShader:ze,fragmentShader:J,defines:R.defines,customVertexShaderID:ne,customFragmentShaderID:P,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:d,batching:se,batchingColor:se&&D._colorsTexture!==null,instancing:oe,instancingColor:oe&&D.instanceColor!==null,instancingMorph:oe&&D.morphTexture!==null,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:cn,alphaToCoverage:!!R.alphaToCoverage,map:We,matcap:yt,envMap:Je,envMapMode:Je&&W.mapping,envMapCubeUVHeight:$,aoMap:Ke,lightMap:Be,bumpMap:be,normalMap:me,displacementMap:C,emissiveMap:Ve,normalMapObjectSpace:me&&R.normalMapType===$f,normalMapTangentSpace:me&&R.normalMapType===id,metalnessMap:Fe,roughnessMap:ot,anisotropy:Ze,anisotropyMap:X,clearcoat:b,clearcoatMap:we,clearcoatNormalMap:ce,clearcoatRoughnessMap:ye,dispersion:k,iridescence:N,iridescenceMap:Oe,iridescenceThicknessMap:ie,sheen:Y,sheenColorMap:ue,sheenRoughnessMap:Me,specularMap:Se,specularColorMap:he,specularIntensityMap:qe,transmission:q,transmissionMap:I,thicknessMap:Re,gradientMap:Ae,opaque:R.transparent===!1&&R.blending===Os&&R.alphaToCoverage===!1,alphaMap:Ge,alphaTest:te,alphaHash:K,combine:R.combine,mapUv:We&&g(R.map.channel),aoMapUv:Ke&&g(R.aoMap.channel),lightMapUv:Be&&g(R.lightMap.channel),bumpMapUv:be&&g(R.bumpMap.channel),normalMapUv:me&&g(R.normalMap.channel),displacementMapUv:C&&g(R.displacementMap.channel),emissiveMapUv:Ve&&g(R.emissiveMap.channel),metalnessMapUv:Fe&&g(R.metalnessMap.channel),roughnessMapUv:ot&&g(R.roughnessMap.channel),anisotropyMapUv:X&&g(R.anisotropyMap.channel),clearcoatMapUv:we&&g(R.clearcoatMap.channel),clearcoatNormalMapUv:ce&&g(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&g(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&g(R.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&g(R.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&g(R.sheenColorMap.channel),sheenRoughnessMapUv:Me&&g(R.sheenRoughnessMap.channel),specularMapUv:Se&&g(R.specularMap.channel),specularColorMapUv:he&&g(R.specularColorMap.channel),specularIntensityMapUv:qe&&g(R.specularIntensityMap.channel),transmissionMapUv:I&&g(R.transmissionMap.channel),thicknessMapUv:Re&&g(R.thicknessMap.channel),alphaMapUv:Ge&&g(R.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(me||Ze),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(We||Ge),fog:!!L,useFog:R.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:R.flatShading===!0&&R.wireframe===!1,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ke,morphTextureStride:Ye,numDirLights:Z.directional.length,numPointLights:Z.point.length,numSpotLights:Z.spot.length,numSpotLightMaps:Z.spotLightMap.length,numRectAreaLights:Z.rectArea.length,numHemiLights:Z.hemi.length,numDirLightShadows:Z.directionalShadowMap.length,numPointLightShadows:Z.pointShadowMap.length,numSpotLightShadows:Z.spotShadowMap.length,numSpotLightShadowsWithMaps:Z.numSpotLightShadowsWithMaps,numLightProbes:Z.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:R.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:He,decodeVideoTexture:We&&R.map.isVideoTexture===!0&&At.getTransfer(R.map.colorSpace)===dt,decodeVideoTextureEmissive:Ve&&R.emissiveMap.isVideoTexture===!0&&At.getTransfer(R.emissiveMap.colorSpace)===dt,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===On,flipSided:R.side===tn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:le&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&R.extensions.multiDraw===!0||se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return _t.vertexUv1s=l.has(1),_t.vertexUv2s=l.has(2),_t.vertexUv3s=l.has(3),l.clear(),_t}function f(R){const Z=[];if(R.shaderID?Z.push(R.shaderID):(Z.push(R.customVertexShaderID),Z.push(R.customFragmentShaderID)),R.defines!==void 0)for(const w in R.defines)Z.push(w),Z.push(R.defines[w]);return R.isRawShaderMaterial===!1&&(_(Z,R),x(Z,R),Z.push(s.outputColorSpace)),Z.push(R.customProgramCacheKey),Z.join()}function _(R,Z){R.push(Z.precision),R.push(Z.outputColorSpace),R.push(Z.envMapMode),R.push(Z.envMapCubeUVHeight),R.push(Z.mapUv),R.push(Z.alphaMapUv),R.push(Z.lightMapUv),R.push(Z.aoMapUv),R.push(Z.bumpMapUv),R.push(Z.normalMapUv),R.push(Z.displacementMapUv),R.push(Z.emissiveMapUv),R.push(Z.metalnessMapUv),R.push(Z.roughnessMapUv),R.push(Z.anisotropyMapUv),R.push(Z.clearcoatMapUv),R.push(Z.clearcoatNormalMapUv),R.push(Z.clearcoatRoughnessMapUv),R.push(Z.iridescenceMapUv),R.push(Z.iridescenceThicknessMapUv),R.push(Z.sheenColorMapUv),R.push(Z.sheenRoughnessMapUv),R.push(Z.specularMapUv),R.push(Z.specularColorMapUv),R.push(Z.specularIntensityMapUv),R.push(Z.transmissionMapUv),R.push(Z.thicknessMapUv),R.push(Z.combine),R.push(Z.fogExp2),R.push(Z.sizeAttenuation),R.push(Z.morphTargetsCount),R.push(Z.morphAttributeCount),R.push(Z.numDirLights),R.push(Z.numPointLights),R.push(Z.numSpotLights),R.push(Z.numSpotLightMaps),R.push(Z.numHemiLights),R.push(Z.numRectAreaLights),R.push(Z.numDirLightShadows),R.push(Z.numPointLightShadows),R.push(Z.numSpotLightShadows),R.push(Z.numSpotLightShadowsWithMaps),R.push(Z.numLightProbes),R.push(Z.shadowMapType),R.push(Z.toneMapping),R.push(Z.numClippingPlanes),R.push(Z.numClipIntersection),R.push(Z.depthPacking)}function x(R,Z){o.disableAll(),Z.instancing&&o.enable(0),Z.instancingColor&&o.enable(1),Z.instancingMorph&&o.enable(2),Z.matcap&&o.enable(3),Z.envMap&&o.enable(4),Z.normalMapObjectSpace&&o.enable(5),Z.normalMapTangentSpace&&o.enable(6),Z.clearcoat&&o.enable(7),Z.iridescence&&o.enable(8),Z.alphaTest&&o.enable(9),Z.vertexColors&&o.enable(10),Z.vertexAlphas&&o.enable(11),Z.vertexUv1s&&o.enable(12),Z.vertexUv2s&&o.enable(13),Z.vertexUv3s&&o.enable(14),Z.vertexTangents&&o.enable(15),Z.anisotropy&&o.enable(16),Z.alphaHash&&o.enable(17),Z.batching&&o.enable(18),Z.dispersion&&o.enable(19),Z.batchingColor&&o.enable(20),Z.gradientMap&&o.enable(21),R.push(o.mask),o.disableAll(),Z.fog&&o.enable(0),Z.useFog&&o.enable(1),Z.flatShading&&o.enable(2),Z.logarithmicDepthBuffer&&o.enable(3),Z.reversedDepthBuffer&&o.enable(4),Z.skinning&&o.enable(5),Z.morphTargets&&o.enable(6),Z.morphNormals&&o.enable(7),Z.morphColors&&o.enable(8),Z.premultipliedAlpha&&o.enable(9),Z.shadowMapEnabled&&o.enable(10),Z.doubleSided&&o.enable(11),Z.flipSided&&o.enable(12),Z.useDepthPacking&&o.enable(13),Z.dithering&&o.enable(14),Z.transmission&&o.enable(15),Z.sheen&&o.enable(16),Z.opaque&&o.enable(17),Z.pointsUvs&&o.enable(18),Z.decodeVideoTexture&&o.enable(19),Z.decodeVideoTextureEmissive&&o.enable(20),Z.alphaToCoverage&&o.enable(21),R.push(o.mask)}function G(R){const Z=m[R.type];let w;if(Z){const B=Kn[Z];w=Ar.clone(B.uniforms)}else w=R.uniforms;return w}function v(R,Z){let w=h.get(Z);return w!==void 0?++w.usedTimes:(w=new wG(s,Z,R,A),c.push(w),h.set(Z,w)),w}function y(R){if(--R.usedTimes===0){const Z=c.indexOf(R);c[Z]=c[c.length-1],c.pop(),h.delete(R.cacheKey),R.destroy()}}function E(R){a.remove(R)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:G,acquireProgram:v,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:S}}function DG(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,a){s.get(r)[o]=a}function A(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:A}}function NG(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function yu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Su(){const s=[];let e=0;const t=[],n=[],i=[];function A(){e=0,t.length=0,n.length=0,i.length=0}function r(h,u,d,m,g,p){let f=s[e];return f===void 0?(f={id:h.id,object:h,geometry:u,material:d,groupOrder:m,renderOrder:h.renderOrder,z:g,group:p},s[e]=f):(f.id=h.id,f.object=h,f.geometry=u,f.material=d,f.groupOrder=m,f.renderOrder=h.renderOrder,f.z=g,f.group=p),e++,f}function o(h,u,d,m,g,p){const f=r(h,u,d,m,g,p);d.transmission>0?n.push(f):d.transparent===!0?i.push(f):t.push(f)}function a(h,u,d,m,g,p){const f=r(h,u,d,m,g,p);d.transmission>0?n.unshift(f):d.transparent===!0?i.unshift(f):t.unshift(f)}function l(h,u){t.length>1&&t.sort(h||NG),n.length>1&&n.sort(u||yu),i.length>1&&i.sort(u||yu)}function c(){for(let h=e,u=s.length;h<u;h++){const d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:A,push:o,unshift:a,finish:c,sort:l}}function PG(){let s=new WeakMap;function e(n,i){const A=s.get(n);let r;return A===void 0?(r=new Su,s.set(n,[r])):i>=A.length?(r=new Su,A.push(r)):r=A[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function FG(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new _e};break;case"SpotLight":t={position:new T,direction:new T,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new T,halfWidth:new T,halfHeight:new T};break}return s[e.id]=t,t}}}function UG(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let LG=0;function OG(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function VG(s){const e=new FG,t=UG(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);const i=new T,A=new Qe,r=new Qe;function o(l){let c=0,h=0,u=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let d=0,m=0,g=0,p=0,f=0,_=0,x=0,G=0,v=0,y=0,E=0;l.sort(OG);for(let R=0,Z=l.length;R<Z;R++){const w=l[R],B=w.color,D=w.intensity,L=w.distance;let V=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Ks?V=w.shadow.map.texture:V=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)c+=B.r*D,h+=B.g*D,u+=B.b*D;else if(w.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(w.sh.coefficients[z],D);E++}else if(w.isDirectionalLight){const z=e.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const W=w.shadow,$=t.get(w);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=w.shadow.matrix,_++}n.directional[d]=z,d++}else if(w.isSpotLight){const z=e.get(w);z.position.setFromMatrixPosition(w.matrixWorld),z.color.copy(B).multiplyScalar(D),z.distance=L,z.coneCos=Math.cos(w.angle),z.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),z.decay=w.decay,n.spot[g]=z;const W=w.shadow;if(w.map&&(n.spotLightMap[v]=w.map,v++,W.updateMatrices(w),w.castShadow&&y++),n.spotLightMatrix[g]=W.matrix,w.castShadow){const $=t.get(w);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.spotShadow[g]=$,n.spotShadowMap[g]=V,G++}g++}else if(w.isRectAreaLight){const z=e.get(w);z.color.copy(B).multiplyScalar(D),z.halfWidth.set(w.width*.5,0,0),z.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=z,p++}else if(w.isPointLight){const z=e.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity),z.distance=w.distance,z.decay=w.decay,w.castShadow){const W=w.shadow,$=t.get(w);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=w.shadow.matrix,x++}n.point[m]=z,m++}else if(w.isHemisphereLight){const z=e.get(w);z.skyColor.copy(w.color).multiplyScalar(D),z.groundColor.copy(w.groundColor).multiplyScalar(D),n.hemi[f]=z,f++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=u;const S=n.hash;(S.directionalLength!==d||S.pointLength!==m||S.spotLength!==g||S.rectAreaLength!==p||S.hemiLength!==f||S.numDirectionalShadows!==_||S.numPointShadows!==x||S.numSpotShadows!==G||S.numSpotMaps!==v||S.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=p,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=G,n.spotShadowMap.length=G,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=G+v-y,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=E,S.directionalLength=d,S.pointLength=m,S.spotLength=g,S.rectAreaLength=p,S.hemiLength=f,S.numDirectionalShadows=_,S.numPointShadows=x,S.numSpotShadows=G,S.numSpotMaps=v,S.numLightProbes=E,n.version=LG++)}function a(l,c){let h=0,u=0,d=0,m=0,g=0;const p=c.matrixWorldInverse;for(let f=0,_=l.length;f<_;f++){const x=l[f];if(x.isDirectionalLight){const G=n.directional[h];G.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),G.direction.sub(i),G.direction.transformDirection(p),h++}else if(x.isSpotLight){const G=n.spot[d];G.position.setFromMatrixPosition(x.matrixWorld),G.position.applyMatrix4(p),G.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),G.direction.sub(i),G.direction.transformDirection(p),d++}else if(x.isRectAreaLight){const G=n.rectArea[m];G.position.setFromMatrixPosition(x.matrixWorld),G.position.applyMatrix4(p),r.identity(),A.copy(x.matrixWorld),A.premultiply(p),r.extractRotation(A),G.halfWidth.set(x.width*.5,0,0),G.halfHeight.set(0,x.height*.5,0),G.halfWidth.applyMatrix4(r),G.halfHeight.applyMatrix4(r),m++}else if(x.isPointLight){const G=n.point[u];G.position.setFromMatrixPosition(x.matrixWorld),G.position.applyMatrix4(p),u++}else if(x.isHemisphereLight){const G=n.hemi[g];G.direction.setFromMatrixPosition(x.matrixWorld),G.direction.transformDirection(p),g++}}}return{setup:o,setupView:a,state:n}}function bu(s){const e=new VG(s),t=[],n=[];function i(c){l.camera=c,t.length=0,n.length=0}function A(c){t.push(c)}function r(c){n.push(c)}function o(){e.setup(t)}function a(c){e.setupView(t,c)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:a,pushLight:A,pushShadow:r}}function WG(s){let e=new WeakMap;function t(i,A=0){const r=e.get(i);let o;return r===void 0?(o=new bu(s),e.set(i,[o])):A>=r.length?(o=new bu(s),r.push(o)):o=r[A],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const HG=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zG=`uniform sampler2D shadow_pass;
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
}`,QG=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)],XG=[new T(0,-1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1),new T(0,-1,0),new T(0,-1,0)],wu=new Qe,BA=new T,Na=new T;function YG(s,e,t){let n=new _c;const i=new re,A=new re,r=new vt,o=new Im,a=new Dm,l={},c=t.maxTextureSize,h={[yi]:tn,[tn]:yi,[On]:On},u=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:HG,fragmentShader:zG}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new Et;m.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new et(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ao;let f=this.type;this.render=function(y,E,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;y.type===Mf&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),y.type=ao);const R=s.getRenderTarget(),Z=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),B=s.state;B.setBlending(ti),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const D=f!==this.type;D&&E.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(V=>V.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,V=y.length;L<V;L++){const z=y[L],W=z.shadow;if(W===void 0){Ce("WebGLShadowMap:",z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const $=W.getFrameExtents();if(i.multiply($),A.copy(W.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(A.x=Math.floor(c/$.x),i.x=A.x*$.x,W.mapSize.x=A.x),i.y>c&&(A.y=Math.floor(c/$.y),i.y=A.y*$.y,W.mapSize.y=A.y)),W.map===null||D===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===FA){if(z.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new pn(i.x,i.y,{format:Ks,type:vn,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),W.map.texture.name=z.name+".shadowMap",W.map.depthTexture=new lr(i.x,i.y,Bn),W.map.depthTexture.name=z.name+".shadowMapDepth",W.map.depthTexture.format=Si,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ft,W.map.depthTexture.magFilter=Ft}else{z.isPointLight?(W.map=new ud(i.x),W.map.depthTexture=new im(i.x,si)):(W.map=new pn(i.x,i.y),W.map.depthTexture=new lr(i.x,i.y,si)),W.map.depthTexture.name=z.name+".shadowMap",W.map.depthTexture.format=Si;const ee=s.state.buffers.depth.getReversed();this.type===ao?(W.map.depthTexture.compareFunction=ee?pc:fc,W.map.depthTexture.minFilter=Ut,W.map.depthTexture.magFilter=Ut):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ft,W.map.depthTexture.magFilter=Ft)}W.camera.updateProjectionMatrix()}const pe=W.map.isWebGLCubeRenderTarget?6:1;for(let ee=0;ee<pe;ee++){if(W.map.isWebGLCubeRenderTarget)s.setRenderTarget(W.map,ee),s.clear();else{ee===0&&(s.setRenderTarget(W.map),s.clear());const ke=W.getViewport(ee);r.set(A.x*ke.x,A.y*ke.y,A.x*ke.z,A.y*ke.w),B.viewport(r)}if(z.isPointLight){const ke=W.camera,Ye=W.matrix,ze=z.distance||ke.far;ze!==ke.far&&(ke.far=ze,ke.updateProjectionMatrix()),BA.setFromMatrixPosition(z.matrixWorld),ke.position.copy(BA),Na.copy(ke.position),Na.add(QG[ee]),ke.up.copy(XG[ee]),ke.lookAt(Na),ke.updateMatrixWorld(),Ye.makeTranslation(-BA.x,-BA.y,-BA.z),wu.multiplyMatrices(ke.projectionMatrix,ke.matrixWorldInverse),W._frustum.setFromProjectionMatrix(wu,ke.coordinateSystem,ke.reversedDepth)}else W.updateMatrices(z);n=W.getFrustum(),G(E,S,W.camera,z,this.type)}W.isPointLightShadow!==!0&&this.type===FA&&_(W,S),W.needsUpdate=!1}f=this.type,p.needsUpdate=!1,s.setRenderTarget(R,Z,w)};function _(y,E){const S=e.update(g);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new pn(i.x,i.y,{format:Ks,type:vn})),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(E,null,S,u,g,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(E,null,S,d,g,null)}function x(y,E,S,R){let Z=null;const w=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(w!==void 0)Z=w;else if(Z=S.isPointLight===!0?a:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const B=Z.uuid,D=E.uuid;let L=l[B];L===void 0&&(L={},l[B]=L);let V=L[D];V===void 0&&(V=Z.clone(),L[D]=V,E.addEventListener("dispose",v)),Z=V}if(Z.visible=E.visible,Z.wireframe=E.wireframe,R===FA?Z.side=E.shadowSide!==null?E.shadowSide:E.side:Z.side=E.shadowSide!==null?E.shadowSide:h[E.side],Z.alphaMap=E.alphaMap,Z.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,Z.map=E.map,Z.clipShadows=E.clipShadows,Z.clippingPlanes=E.clippingPlanes,Z.clipIntersection=E.clipIntersection,Z.displacementMap=E.displacementMap,Z.displacementScale=E.displacementScale,Z.displacementBias=E.displacementBias,Z.wireframeLinewidth=E.wireframeLinewidth,Z.linewidth=E.linewidth,S.isPointLight===!0&&Z.isMeshDistanceMaterial===!0){const B=s.properties.get(Z);B.light=S}return Z}function G(y,E,S,R,Z){if(y.visible===!1)return;if(y.layers.test(E.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&Z===FA)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);const D=e.update(y),L=y.material;if(Array.isArray(L)){const V=D.groups;for(let z=0,W=V.length;z<W;z++){const $=V[z],pe=L[$.materialIndex];if(pe&&pe.visible){const ee=x(y,pe,R,Z);y.onBeforeShadow(s,y,E,S,D,ee,$),s.renderBufferDirect(S,null,D,ee,y,$),y.onAfterShadow(s,y,E,S,D,ee,$)}}}else if(L.visible){const V=x(y,L,R,Z);y.onBeforeShadow(s,y,E,S,D,V,null),s.renderBufferDirect(S,null,D,V,y,null),y.onAfterShadow(s,y,E,S,D,V,null)}}const B=y.children;for(let D=0,L=B.length;D<L;D++)G(B[D],E,S,R,Z)}function v(y){y.target.removeEventListener("dispose",v);for(const S in l){const R=l[S],Z=y.target.uuid;Z in R&&(R[Z].dispose(),delete R[Z])}}}const JG={[Ya]:Ja,[ja]:$a,[Ka]:el,[Ys]:qa,[Ja]:Ya,[$a]:ja,[el]:Ka,[qa]:Ys};function jG(s,e){function t(){let I=!1;const Re=new vt;let Ae=null;const Ge=new vt(0,0,0,0);return{setMask:function(te){Ae!==te&&!I&&(s.colorMask(te,te,te,te),Ae=te)},setLocked:function(te){I=te},setClear:function(te,K,le,He,_t){_t===!0&&(te*=He,K*=He,le*=He),Re.set(te,K,le,He),Ge.equals(Re)===!1&&(s.clearColor(te,K,le,He),Ge.copy(Re))},reset:function(){I=!1,Ae=null,Ge.set(-1,0,0,0)}}}function n(){let I=!1,Re=!1,Ae=null,Ge=null,te=null;return{setReversed:function(K){if(Re!==K){const le=e.get("EXT_clip_control");K?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),Re=K;const He=te;te=null,this.setClear(He)}},getReversed:function(){return Re},setTest:function(K){K?Q(s.DEPTH_TEST):ae(s.DEPTH_TEST)},setMask:function(K){Ae!==K&&!I&&(s.depthMask(K),Ae=K)},setFunc:function(K){if(Re&&(K=JG[K]),Ge!==K){switch(K){case Ya:s.depthFunc(s.NEVER);break;case Ja:s.depthFunc(s.ALWAYS);break;case ja:s.depthFunc(s.LESS);break;case Ys:s.depthFunc(s.LEQUAL);break;case Ka:s.depthFunc(s.EQUAL);break;case qa:s.depthFunc(s.GEQUAL);break;case $a:s.depthFunc(s.GREATER);break;case el:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ge=K}},setLocked:function(K){I=K},setClear:function(K){te!==K&&(Re&&(K=1-K),s.clearDepth(K),te=K)},reset:function(){I=!1,Ae=null,Ge=null,te=null,Re=!1}}}function i(){let I=!1,Re=null,Ae=null,Ge=null,te=null,K=null,le=null,He=null,_t=null;return{setTest:function(pt){I||(pt?Q(s.STENCIL_TEST):ae(s.STENCIL_TEST))},setMask:function(pt){Re!==pt&&!I&&(s.stencilMask(pt),Re=pt)},setFunc:function(pt,Yn,ci){(Ae!==pt||Ge!==Yn||te!==ci)&&(s.stencilFunc(pt,Yn,ci),Ae=pt,Ge=Yn,te=ci)},setOp:function(pt,Yn,ci){(K!==pt||le!==Yn||He!==ci)&&(s.stencilOp(pt,Yn,ci),K=pt,le=Yn,He=ci)},setLocked:function(pt){I=pt},setClear:function(pt){_t!==pt&&(s.clearStencil(pt),_t=pt)},reset:function(){I=!1,Re=null,Ae=null,Ge=null,te=null,K=null,le=null,He=null,_t=null}}}const A=new t,r=new n,o=new i,a=new WeakMap,l=new WeakMap;let c={},h={},u=new WeakMap,d=[],m=null,g=!1,p=null,f=null,_=null,x=null,G=null,v=null,y=null,E=new _e(0,0,0),S=0,R=!1,Z=null,w=null,B=null,D=null,L=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,W=0;const $=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec($)[1]),z=W>=1):$.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),z=W>=2);let pe=null,ee={};const ke=s.getParameter(s.SCISSOR_BOX),Ye=s.getParameter(s.VIEWPORT),ze=new vt().fromArray(ke),J=new vt().fromArray(Ye);function ne(I,Re,Ae,Ge){const te=new Uint8Array(4),K=s.createTexture();s.bindTexture(I,K),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let le=0;le<Ae;le++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(Re,0,s.RGBA,1,1,Ge,0,s.RGBA,s.UNSIGNED_BYTE,te):s.texImage2D(Re+le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,te);return K}const P={};P[s.TEXTURE_2D]=ne(s.TEXTURE_2D,s.TEXTURE_2D,1),P[s.TEXTURE_CUBE_MAP]=ne(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[s.TEXTURE_2D_ARRAY]=ne(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),P[s.TEXTURE_3D]=ne(s.TEXTURE_3D,s.TEXTURE_3D,1,1),A.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Q(s.DEPTH_TEST),r.setFunc(Ys),be(!1),me(hh),Q(s.CULL_FACE),Ke(ti);function Q(I){c[I]!==!0&&(s.enable(I),c[I]=!0)}function ae(I){c[I]!==!1&&(s.disable(I),c[I]=!1)}function oe(I,Re){return h[I]!==Re?(s.bindFramebuffer(I,Re),h[I]=Re,I===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=Re),I===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=Re),!0):!1}function se(I,Re){let Ae=d,Ge=!1;if(I){Ae=u.get(Re),Ae===void 0&&(Ae=[],u.set(Re,Ae));const te=I.textures;if(Ae.length!==te.length||Ae[0]!==s.COLOR_ATTACHMENT0){for(let K=0,le=te.length;K<le;K++)Ae[K]=s.COLOR_ATTACHMENT0+K;Ae.length=te.length,Ge=!0}}else Ae[0]!==s.BACK&&(Ae[0]=s.BACK,Ge=!0);Ge&&s.drawBuffers(Ae)}function We(I){return m!==I?(s.useProgram(I),m=I,!0):!1}const yt={[As]:s.FUNC_ADD,[yf]:s.FUNC_SUBTRACT,[Sf]:s.FUNC_REVERSE_SUBTRACT};yt[bf]=s.MIN,yt[wf]=s.MAX;const Je={[Tf]:s.ZERO,[Cf]:s.ONE,[Bf]:s.SRC_COLOR,[Qa]:s.SRC_ALPHA,[Uf]:s.SRC_ALPHA_SATURATE,[Pf]:s.DST_COLOR,[Df]:s.DST_ALPHA,[If]:s.ONE_MINUS_SRC_COLOR,[Xa]:s.ONE_MINUS_SRC_ALPHA,[Ff]:s.ONE_MINUS_DST_COLOR,[Nf]:s.ONE_MINUS_DST_ALPHA,[Lf]:s.CONSTANT_COLOR,[Of]:s.ONE_MINUS_CONSTANT_COLOR,[Vf]:s.CONSTANT_ALPHA,[Wf]:s.ONE_MINUS_CONSTANT_ALPHA};function Ke(I,Re,Ae,Ge,te,K,le,He,_t,pt){if(I===ti){g===!0&&(ae(s.BLEND),g=!1);return}if(g===!1&&(Q(s.BLEND),g=!0),I!==Ef){if(I!==p||pt!==R){if((f!==As||G!==As)&&(s.blendEquation(s.FUNC_ADD),f=As,G=As),pt)switch(I){case Os:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xs:s.blendFunc(s.ONE,s.ONE);break;case uh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case dh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Pe("WebGLState: Invalid blending: ",I);break}else switch(I){case Os:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case uh:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",I);break}_=null,x=null,v=null,y=null,E.set(0,0,0),S=0,p=I,R=pt}return}te=te||Re,K=K||Ae,le=le||Ge,(Re!==f||te!==G)&&(s.blendEquationSeparate(yt[Re],yt[te]),f=Re,G=te),(Ae!==_||Ge!==x||K!==v||le!==y)&&(s.blendFuncSeparate(Je[Ae],Je[Ge],Je[K],Je[le]),_=Ae,x=Ge,v=K,y=le),(He.equals(E)===!1||_t!==S)&&(s.blendColor(He.r,He.g,He.b,_t),E.copy(He),S=_t),p=I,R=!1}function Be(I,Re){I.side===On?ae(s.CULL_FACE):Q(s.CULL_FACE);let Ae=I.side===tn;Re&&(Ae=!Ae),be(Ae),I.blending===Os&&I.transparent===!1?Ke(ti):Ke(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),A.setMask(I.colorWrite);const Ge=I.stencilWrite;o.setTest(Ge),Ge&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ve(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Q(s.SAMPLE_ALPHA_TO_COVERAGE):ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function be(I){Z!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),Z=I)}function me(I){I!==Zf?(Q(s.CULL_FACE),I!==w&&(I===hh?s.cullFace(s.BACK):I===vf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ae(s.CULL_FACE),w=I}function C(I){I!==B&&(z&&s.lineWidth(I),B=I)}function Ve(I,Re,Ae){I?(Q(s.POLYGON_OFFSET_FILL),(D!==Re||L!==Ae)&&(s.polygonOffset(Re,Ae),D=Re,L=Ae)):ae(s.POLYGON_OFFSET_FILL)}function Fe(I){I?Q(s.SCISSOR_TEST):ae(s.SCISSOR_TEST)}function ot(I){I===void 0&&(I=s.TEXTURE0+V-1),pe!==I&&(s.activeTexture(I),pe=I)}function Ze(I,Re,Ae){Ae===void 0&&(pe===null?Ae=s.TEXTURE0+V-1:Ae=pe);let Ge=ee[Ae];Ge===void 0&&(Ge={type:void 0,texture:void 0},ee[Ae]=Ge),(Ge.type!==I||Ge.texture!==Re)&&(pe!==Ae&&(s.activeTexture(Ae),pe=Ae),s.bindTexture(I,Re||P[I]),Ge.type=I,Ge.texture=Re)}function b(){const I=ee[pe];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function k(){try{s.compressedTexImage2D(...arguments)}catch(I){Pe("WebGLState:",I)}}function N(){try{s.compressedTexImage3D(...arguments)}catch(I){Pe("WebGLState:",I)}}function Y(){try{s.texSubImage2D(...arguments)}catch(I){Pe("WebGLState:",I)}}function q(){try{s.texSubImage3D(...arguments)}catch(I){Pe("WebGLState:",I)}}function X(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Pe("WebGLState:",I)}}function we(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Pe("WebGLState:",I)}}function ce(){try{s.texStorage2D(...arguments)}catch(I){Pe("WebGLState:",I)}}function ye(){try{s.texStorage3D(...arguments)}catch(I){Pe("WebGLState:",I)}}function Oe(){try{s.texImage2D(...arguments)}catch(I){Pe("WebGLState:",I)}}function ie(){try{s.texImage3D(...arguments)}catch(I){Pe("WebGLState:",I)}}function ue(I){ze.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),ze.copy(I))}function Me(I){J.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),J.copy(I))}function Se(I,Re){let Ae=l.get(Re);Ae===void 0&&(Ae=new WeakMap,l.set(Re,Ae));let Ge=Ae.get(I);Ge===void 0&&(Ge=s.getUniformBlockIndex(Re,I.name),Ae.set(I,Ge))}function he(I,Re){const Ge=l.get(Re).get(I);a.get(Re)!==Ge&&(s.uniformBlockBinding(Re,Ge,I.__bindingPointIndex),a.set(Re,Ge))}function qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},pe=null,ee={},h={},u=new WeakMap,d=[],m=null,g=!1,p=null,f=null,_=null,x=null,G=null,v=null,y=null,E=new _e(0,0,0),S=0,R=!1,Z=null,w=null,B=null,D=null,L=null,ze.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),A.reset(),r.reset(),o.reset()}return{buffers:{color:A,depth:r,stencil:o},enable:Q,disable:ae,bindFramebuffer:oe,drawBuffers:se,useProgram:We,setBlending:Ke,setMaterial:Be,setFlipSided:be,setCullFace:me,setLineWidth:C,setPolygonOffset:Ve,setScissorTest:Fe,activeTexture:ot,bindTexture:Ze,unbindTexture:b,compressedTexImage2D:k,compressedTexImage3D:N,texImage2D:Oe,texImage3D:ie,updateUBOMapping:Se,uniformBlockBinding:he,texStorage2D:ce,texStorage3D:ye,texSubImage2D:Y,texSubImage3D:q,compressedTexSubImage2D:X,compressedTexSubImage3D:we,scissor:ue,viewport:Me,reset:qe}}function KG(s,e,t,n,i,A,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new re,c=new WeakMap;let h;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,k){return d?new OffscreenCanvas(b,k):ir("canvas")}function g(b,k,N){let Y=1;const q=Ze(b);if((q.width>N||q.height>N)&&(Y=N/Math.max(q.width,q.height)),Y<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const X=Math.floor(Y*q.width),we=Math.floor(Y*q.height);h===void 0&&(h=m(X,we));const ce=k?m(X,we):h;return ce.width=X,ce.height=we,ce.getContext("2d").drawImage(b,0,0,X,we),Ce("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+X+"x"+we+")."),ce}else return"data"in b&&Ce("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),b;return b}function p(b){return b.generateMipmaps}function f(b){s.generateMipmap(b)}function _(b){return b.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?s.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(b,k,N,Y,q=!1){if(b!==null){if(s[b]!==void 0)return s[b];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let X=k;if(k===s.RED&&(N===s.FLOAT&&(X=s.R32F),N===s.HALF_FLOAT&&(X=s.R16F),N===s.UNSIGNED_BYTE&&(X=s.R8)),k===s.RED_INTEGER&&(N===s.UNSIGNED_BYTE&&(X=s.R8UI),N===s.UNSIGNED_SHORT&&(X=s.R16UI),N===s.UNSIGNED_INT&&(X=s.R32UI),N===s.BYTE&&(X=s.R8I),N===s.SHORT&&(X=s.R16I),N===s.INT&&(X=s.R32I)),k===s.RG&&(N===s.FLOAT&&(X=s.RG32F),N===s.HALF_FLOAT&&(X=s.RG16F),N===s.UNSIGNED_BYTE&&(X=s.RG8)),k===s.RG_INTEGER&&(N===s.UNSIGNED_BYTE&&(X=s.RG8UI),N===s.UNSIGNED_SHORT&&(X=s.RG16UI),N===s.UNSIGNED_INT&&(X=s.RG32UI),N===s.BYTE&&(X=s.RG8I),N===s.SHORT&&(X=s.RG16I),N===s.INT&&(X=s.RG32I)),k===s.RGB_INTEGER&&(N===s.UNSIGNED_BYTE&&(X=s.RGB8UI),N===s.UNSIGNED_SHORT&&(X=s.RGB16UI),N===s.UNSIGNED_INT&&(X=s.RGB32UI),N===s.BYTE&&(X=s.RGB8I),N===s.SHORT&&(X=s.RGB16I),N===s.INT&&(X=s.RGB32I)),k===s.RGBA_INTEGER&&(N===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),N===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),N===s.UNSIGNED_INT&&(X=s.RGBA32UI),N===s.BYTE&&(X=s.RGBA8I),N===s.SHORT&&(X=s.RGBA16I),N===s.INT&&(X=s.RGBA32I)),k===s.RGB&&(N===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),N===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),k===s.RGBA){const we=q?_o:At.getTransfer(Y);N===s.FLOAT&&(X=s.RGBA32F),N===s.HALF_FLOAT&&(X=s.RGBA16F),N===s.UNSIGNED_BYTE&&(X=we===dt?s.SRGB8_ALPHA8:s.RGBA8),N===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),N===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function G(b,k){let N;return b?k===null||k===si||k===er?N=s.DEPTH24_STENCIL8:k===Bn?N=s.DEPTH32F_STENCIL8:k===$A&&(N=s.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):k===null||k===si||k===er?N=s.DEPTH_COMPONENT24:k===Bn?N=s.DEPTH_COMPONENT32F:k===$A&&(N=s.DEPTH_COMPONENT16),N}function v(b,k){return p(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ft&&b.minFilter!==Ut?Math.log2(Math.max(k.width,k.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?k.mipmaps.length:1}function y(b){const k=b.target;k.removeEventListener("dispose",y),S(k),k.isVideoTexture&&c.delete(k)}function E(b){const k=b.target;k.removeEventListener("dispose",E),Z(k)}function S(b){const k=n.get(b);if(k.__webglInit===void 0)return;const N=b.source,Y=u.get(N);if(Y){const q=Y[k.__cacheKey];q.usedTimes--,q.usedTimes===0&&R(b),Object.keys(Y).length===0&&u.delete(N)}n.remove(b)}function R(b){const k=n.get(b);s.deleteTexture(k.__webglTexture);const N=b.source,Y=u.get(N);delete Y[k.__cacheKey],r.memory.textures--}function Z(b){const k=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(k.__webglFramebuffer[Y]))for(let q=0;q<k.__webglFramebuffer[Y].length;q++)s.deleteFramebuffer(k.__webglFramebuffer[Y][q]);else s.deleteFramebuffer(k.__webglFramebuffer[Y]);k.__webglDepthbuffer&&s.deleteRenderbuffer(k.__webglDepthbuffer[Y])}else{if(Array.isArray(k.__webglFramebuffer))for(let Y=0;Y<k.__webglFramebuffer.length;Y++)s.deleteFramebuffer(k.__webglFramebuffer[Y]);else s.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&s.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&s.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let Y=0;Y<k.__webglColorRenderbuffer.length;Y++)k.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(k.__webglColorRenderbuffer[Y]);k.__webglDepthRenderbuffer&&s.deleteRenderbuffer(k.__webglDepthRenderbuffer)}const N=b.textures;for(let Y=0,q=N.length;Y<q;Y++){const X=n.get(N[Y]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),r.memory.textures--),n.remove(N[Y])}n.remove(b)}let w=0;function B(){w=0}function D(){const b=w;return b>=i.maxTextures&&Ce("WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+i.maxTextures),w+=1,b}function L(b){const k=[];return k.push(b.wrapS),k.push(b.wrapT),k.push(b.wrapR||0),k.push(b.magFilter),k.push(b.minFilter),k.push(b.anisotropy),k.push(b.internalFormat),k.push(b.format),k.push(b.type),k.push(b.generateMipmaps),k.push(b.premultiplyAlpha),k.push(b.flipY),k.push(b.unpackAlignment),k.push(b.colorSpace),k.join()}function V(b,k){const N=n.get(b);if(b.isVideoTexture&&Fe(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&N.__version!==b.version){const Y=b.image;if(Y===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{P(N,b,k);return}}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,N.__webglTexture,s.TEXTURE0+k)}function z(b,k){const N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){P(N,b,k);return}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,N.__webglTexture,s.TEXTURE0+k)}function W(b,k){const N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){P(N,b,k);return}t.bindTexture(s.TEXTURE_3D,N.__webglTexture,s.TEXTURE0+k)}function $(b,k){const N=n.get(b);if(b.isCubeDepthTexture!==!0&&b.version>0&&N.__version!==b.version){Q(N,b,k);return}t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+k)}const pe={[js]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[Go]:s.MIRRORED_REPEAT},ee={[Ft]:s.NEAREST,[Ju]:s.NEAREST_MIPMAP_NEAREST,[UA]:s.NEAREST_MIPMAP_LINEAR,[Ut]:s.LINEAR,[lo]:s.LINEAR_MIPMAP_NEAREST,[Gi]:s.LINEAR_MIPMAP_LINEAR},ke={[ep]:s.NEVER,[Ap]:s.ALWAYS,[tp]:s.LESS,[fc]:s.LEQUAL,[np]:s.EQUAL,[pc]:s.GEQUAL,[ip]:s.GREATER,[sp]:s.NOTEQUAL};function Ye(b,k){if(k.type===Bn&&e.has("OES_texture_float_linear")===!1&&(k.magFilter===Ut||k.magFilter===lo||k.magFilter===UA||k.magFilter===Gi||k.minFilter===Ut||k.minFilter===lo||k.minFilter===UA||k.minFilter===Gi)&&Ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(b,s.TEXTURE_WRAP_S,pe[k.wrapS]),s.texParameteri(b,s.TEXTURE_WRAP_T,pe[k.wrapT]),(b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY)&&s.texParameteri(b,s.TEXTURE_WRAP_R,pe[k.wrapR]),s.texParameteri(b,s.TEXTURE_MAG_FILTER,ee[k.magFilter]),s.texParameteri(b,s.TEXTURE_MIN_FILTER,ee[k.minFilter]),k.compareFunction&&(s.texParameteri(b,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(b,s.TEXTURE_COMPARE_FUNC,ke[k.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===Ft||k.minFilter!==UA&&k.minFilter!==Gi||k.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||n.get(k).__currentAnisotropy){const N=e.get("EXT_texture_filter_anisotropic");s.texParameterf(b,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,i.getMaxAnisotropy())),n.get(k).__currentAnisotropy=k.anisotropy}}}function ze(b,k){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,k.addEventListener("dispose",y));const Y=k.source;let q=u.get(Y);q===void 0&&(q={},u.set(Y,q));const X=L(k);if(X!==b.__cacheKey){q[X]===void 0&&(q[X]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,N=!0),q[X].usedTimes++;const we=q[b.__cacheKey];we!==void 0&&(q[b.__cacheKey].usedTimes--,we.usedTimes===0&&R(k)),b.__cacheKey=X,b.__webglTexture=q[X].texture}return N}function J(b,k,N){return Math.floor(Math.floor(b/N)/k)}function ne(b,k,N,Y){const X=b.updateRanges;if(X.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,k.width,k.height,N,Y,k.data);else{X.sort((ie,ue)=>ie.start-ue.start);let we=0;for(let ie=1;ie<X.length;ie++){const ue=X[we],Me=X[ie],Se=ue.start+ue.count,he=J(Me.start,k.width,4),qe=J(ue.start,k.width,4);Me.start<=Se+1&&he===qe&&J(Me.start+Me.count-1,k.width,4)===he?ue.count=Math.max(ue.count,Me.start+Me.count-ue.start):(++we,X[we]=Me)}X.length=we+1;const ce=s.getParameter(s.UNPACK_ROW_LENGTH),ye=s.getParameter(s.UNPACK_SKIP_PIXELS),Oe=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,k.width);for(let ie=0,ue=X.length;ie<ue;ie++){const Me=X[ie],Se=Math.floor(Me.start/4),he=Math.ceil(Me.count/4),qe=Se%k.width,I=Math.floor(Se/k.width),Re=he,Ae=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,qe),s.pixelStorei(s.UNPACK_SKIP_ROWS,I),t.texSubImage2D(s.TEXTURE_2D,0,qe,I,Re,Ae,N,Y,k.data)}b.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ce),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ye),s.pixelStorei(s.UNPACK_SKIP_ROWS,Oe)}}function P(b,k,N){let Y=s.TEXTURE_2D;(k.isDataArrayTexture||k.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),k.isData3DTexture&&(Y=s.TEXTURE_3D);const q=ze(b,k),X=k.source;t.bindTexture(Y,b.__webglTexture,s.TEXTURE0+N);const we=n.get(X);if(X.version!==we.__version||q===!0){t.activeTexture(s.TEXTURE0+N);const ce=At.getPrimaries(At.workingColorSpace),ye=k.colorSpace===Li?null:At.getPrimaries(k.colorSpace),Oe=k.colorSpace===Li||ce===ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,k.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,k.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let ie=g(k.image,!1,i.maxTextureSize);ie=ot(k,ie);const ue=A.convert(k.format,k.colorSpace),Me=A.convert(k.type);let Se=x(k.internalFormat,ue,Me,k.colorSpace,k.isVideoTexture);Ye(Y,k);let he;const qe=k.mipmaps,I=k.isVideoTexture!==!0,Re=we.__version===void 0||q===!0,Ae=X.dataReady,Ge=v(k,ie);if(k.isDepthTexture)Se=G(k.format===as,k.type),Re&&(I?t.texStorage2D(s.TEXTURE_2D,1,Se,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,Se,ie.width,ie.height,0,ue,Me,null));else if(k.isDataTexture)if(qe.length>0){I&&Re&&t.texStorage2D(s.TEXTURE_2D,Ge,Se,qe[0].width,qe[0].height);for(let te=0,K=qe.length;te<K;te++)he=qe[te],I?Ae&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,he.width,he.height,ue,Me,he.data):t.texImage2D(s.TEXTURE_2D,te,Se,he.width,he.height,0,ue,Me,he.data);k.generateMipmaps=!1}else I?(Re&&t.texStorage2D(s.TEXTURE_2D,Ge,Se,ie.width,ie.height),Ae&&ne(k,ie,ue,Me)):t.texImage2D(s.TEXTURE_2D,0,Se,ie.width,ie.height,0,ue,Me,ie.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){I&&Re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,Se,qe[0].width,qe[0].height,ie.depth);for(let te=0,K=qe.length;te<K;te++)if(he=qe[te],k.format!==In)if(ue!==null)if(I){if(Ae)if(k.layerUpdates.size>0){const le=ou(he.width,he.height,k.format,k.type);for(const He of k.layerUpdates){const _t=he.data.subarray(He*le/he.data.BYTES_PER_ELEMENT,(He+1)*le/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,He,he.width,he.height,1,ue,_t)}k.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,he.width,he.height,ie.depth,ue,he.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,te,Se,he.width,he.height,ie.depth,0,he.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?Ae&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,he.width,he.height,ie.depth,ue,Me,he.data):t.texImage3D(s.TEXTURE_2D_ARRAY,te,Se,he.width,he.height,ie.depth,0,ue,Me,he.data)}else{I&&Re&&t.texStorage2D(s.TEXTURE_2D,Ge,Se,qe[0].width,qe[0].height);for(let te=0,K=qe.length;te<K;te++)he=qe[te],k.format!==In?ue!==null?I?Ae&&t.compressedTexSubImage2D(s.TEXTURE_2D,te,0,0,he.width,he.height,ue,he.data):t.compressedTexImage2D(s.TEXTURE_2D,te,Se,he.width,he.height,0,he.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?Ae&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,he.width,he.height,ue,Me,he.data):t.texImage2D(s.TEXTURE_2D,te,Se,he.width,he.height,0,ue,Me,he.data)}else if(k.isDataArrayTexture)if(I){if(Re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,Se,ie.width,ie.height,ie.depth),Ae)if(k.layerUpdates.size>0){const te=ou(ie.width,ie.height,k.format,k.type);for(const K of k.layerUpdates){const le=ie.data.subarray(K*te/ie.data.BYTES_PER_ELEMENT,(K+1)*te/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,ie.width,ie.height,1,ue,Me,le)}k.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ue,Me,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Se,ie.width,ie.height,ie.depth,0,ue,Me,ie.data);else if(k.isData3DTexture)I?(Re&&t.texStorage3D(s.TEXTURE_3D,Ge,Se,ie.width,ie.height,ie.depth),Ae&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ue,Me,ie.data)):t.texImage3D(s.TEXTURE_3D,0,Se,ie.width,ie.height,ie.depth,0,ue,Me,ie.data);else if(k.isFramebufferTexture){if(Re)if(I)t.texStorage2D(s.TEXTURE_2D,Ge,Se,ie.width,ie.height);else{let te=ie.width,K=ie.height;for(let le=0;le<Ge;le++)t.texImage2D(s.TEXTURE_2D,le,Se,te,K,0,ue,Me,null),te>>=1,K>>=1}}else if(qe.length>0){if(I&&Re){const te=Ze(qe[0]);t.texStorage2D(s.TEXTURE_2D,Ge,Se,te.width,te.height)}for(let te=0,K=qe.length;te<K;te++)he=qe[te],I?Ae&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,ue,Me,he):t.texImage2D(s.TEXTURE_2D,te,Se,ue,Me,he);k.generateMipmaps=!1}else if(I){if(Re){const te=Ze(ie);t.texStorage2D(s.TEXTURE_2D,Ge,Se,te.width,te.height)}Ae&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ue,Me,ie)}else t.texImage2D(s.TEXTURE_2D,0,Se,ue,Me,ie);p(k)&&f(Y),we.__version=X.version,k.onUpdate&&k.onUpdate(k)}b.__version=k.version}function Q(b,k,N){if(k.image.length!==6)return;const Y=ze(b,k),q=k.source;t.bindTexture(s.TEXTURE_CUBE_MAP,b.__webglTexture,s.TEXTURE0+N);const X=n.get(q);if(q.version!==X.__version||Y===!0){t.activeTexture(s.TEXTURE0+N);const we=At.getPrimaries(At.workingColorSpace),ce=k.colorSpace===Li?null:At.getPrimaries(k.colorSpace),ye=k.colorSpace===Li||we===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,k.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,k.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);const Oe=k.isCompressedTexture||k.image[0].isCompressedTexture,ie=k.image[0]&&k.image[0].isDataTexture,ue=[];for(let K=0;K<6;K++)!Oe&&!ie?ue[K]=g(k.image[K],!0,i.maxCubemapSize):ue[K]=ie?k.image[K].image:k.image[K],ue[K]=ot(k,ue[K]);const Me=ue[0],Se=A.convert(k.format,k.colorSpace),he=A.convert(k.type),qe=x(k.internalFormat,Se,he,k.colorSpace),I=k.isVideoTexture!==!0,Re=X.__version===void 0||Y===!0,Ae=q.dataReady;let Ge=v(k,Me);Ye(s.TEXTURE_CUBE_MAP,k);let te;if(Oe){I&&Re&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ge,qe,Me.width,Me.height);for(let K=0;K<6;K++){te=ue[K].mipmaps;for(let le=0;le<te.length;le++){const He=te[le];k.format!==In?Se!==null?I?Ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,le,0,0,He.width,He.height,Se,He.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,le,qe,He.width,He.height,0,He.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,le,0,0,He.width,He.height,Se,he,He.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,le,qe,He.width,He.height,0,Se,he,He.data)}}}else{if(te=k.mipmaps,I&&Re){te.length>0&&Ge++;const K=Ze(ue[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ge,qe,K.width,K.height)}for(let K=0;K<6;K++)if(ie){I?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ue[K].width,ue[K].height,Se,he,ue[K].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qe,ue[K].width,ue[K].height,0,Se,he,ue[K].data);for(let le=0;le<te.length;le++){const _t=te[le].image[K].image;I?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,le+1,0,0,_t.width,_t.height,Se,he,_t.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,le+1,qe,_t.width,_t.height,0,Se,he,_t.data)}}else{I?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Se,he,ue[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qe,Se,he,ue[K]);for(let le=0;le<te.length;le++){const He=te[le];I?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,le+1,0,0,Se,he,He.image[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,le+1,qe,Se,he,He.image[K])}}}p(k)&&f(s.TEXTURE_CUBE_MAP),X.__version=q.version,k.onUpdate&&k.onUpdate(k)}b.__version=k.version}function ae(b,k,N,Y,q,X){const we=A.convert(N.format,N.colorSpace),ce=A.convert(N.type),ye=x(N.internalFormat,we,ce,N.colorSpace),Oe=n.get(k),ie=n.get(N);if(ie.__renderTarget=k,!Oe.__hasExternalTextures){const ue=Math.max(1,k.width>>X),Me=Math.max(1,k.height>>X);q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?t.texImage3D(q,X,ye,ue,Me,k.depth,0,we,ce,null):t.texImage2D(q,X,ye,ue,Me,0,we,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,b),Ve(k)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,q,ie.__webglTexture,0,C(k)):(q===s.TEXTURE_2D||q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,q,ie.__webglTexture,X),t.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(b,k,N){if(s.bindRenderbuffer(s.RENDERBUFFER,b),k.depthBuffer){const Y=k.depthTexture,q=Y&&Y.isDepthTexture?Y.type:null,X=G(k.stencilBuffer,q),we=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ve(k)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,C(k),X,k.width,k.height):N?s.renderbufferStorageMultisample(s.RENDERBUFFER,C(k),X,k.width,k.height):s.renderbufferStorage(s.RENDERBUFFER,X,k.width,k.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,we,s.RENDERBUFFER,b)}else{const Y=k.textures;for(let q=0;q<Y.length;q++){const X=Y[q],we=A.convert(X.format,X.colorSpace),ce=A.convert(X.type),ye=x(X.internalFormat,we,ce,X.colorSpace);Ve(k)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,C(k),ye,k.width,k.height):N?s.renderbufferStorageMultisample(s.RENDERBUFFER,C(k),ye,k.width,k.height):s.renderbufferStorage(s.RENDERBUFFER,ye,k.width,k.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function se(b,k,N){const Y=k.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,b),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(k.depthTexture);if(q.__renderTarget=k,(!q.__webglTexture||k.depthTexture.image.width!==k.width||k.depthTexture.image.height!==k.height)&&(k.depthTexture.image.width=k.width,k.depthTexture.image.height=k.height,k.depthTexture.needsUpdate=!0),Y){if(q.__webglInit===void 0&&(q.__webglInit=!0,k.depthTexture.addEventListener("dispose",y)),q.__webglTexture===void 0){q.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Ye(s.TEXTURE_CUBE_MAP,k.depthTexture);const Oe=A.convert(k.depthTexture.format),ie=A.convert(k.depthTexture.type);let ue;k.depthTexture.format===Si?ue=s.DEPTH_COMPONENT24:k.depthTexture.format===as&&(ue=s.DEPTH24_STENCIL8);for(let Me=0;Me<6;Me++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ue,k.width,k.height,0,Oe,ie,null)}}else V(k.depthTexture,0);const X=q.__webglTexture,we=C(k),ce=Y?s.TEXTURE_CUBE_MAP_POSITIVE_X+N:s.TEXTURE_2D,ye=k.depthTexture.format===as?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(k.depthTexture.format===Si)Ve(k)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,ce,X,0,we):s.framebufferTexture2D(s.FRAMEBUFFER,ye,ce,X,0);else if(k.depthTexture.format===as)Ve(k)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,ce,X,0,we):s.framebufferTexture2D(s.FRAMEBUFFER,ye,ce,X,0);else throw new Error("Unknown depthTexture format")}function We(b){const k=n.get(b),N=b.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==b.depthTexture){const Y=b.depthTexture;if(k.__depthDisposeCallback&&k.__depthDisposeCallback(),Y){const q=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,Y.removeEventListener("dispose",q)};Y.addEventListener("dispose",q),k.__depthDisposeCallback=q}k.__boundDepthTexture=Y}if(b.depthTexture&&!k.__autoAllocateDepthBuffer)if(N)for(let Y=0;Y<6;Y++)se(k.__webglFramebuffer[Y],b,Y);else{const Y=b.texture.mipmaps;Y&&Y.length>0?se(k.__webglFramebuffer[0],b,0):se(k.__webglFramebuffer,b,0)}else if(N){k.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(s.FRAMEBUFFER,k.__webglFramebuffer[Y]),k.__webglDepthbuffer[Y]===void 0)k.__webglDepthbuffer[Y]=s.createRenderbuffer(),oe(k.__webglDepthbuffer[Y],b,!1);else{const q=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=k.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,X)}}else{const Y=b.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(s.FRAMEBUFFER,k.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=s.createRenderbuffer(),oe(k.__webglDepthbuffer,b,!1);else{const q=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=k.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,X)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function yt(b,k,N){const Y=n.get(b);k!==void 0&&ae(Y.__webglFramebuffer,b,b.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),N!==void 0&&We(b)}function Je(b){const k=b.texture,N=n.get(b),Y=n.get(k);b.addEventListener("dispose",E);const q=b.textures,X=b.isWebGLCubeRenderTarget===!0,we=q.length>1;if(we||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=k.version,r.memory.textures++),X){N.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(k.mipmaps&&k.mipmaps.length>0){N.__webglFramebuffer[ce]=[];for(let ye=0;ye<k.mipmaps.length;ye++)N.__webglFramebuffer[ce][ye]=s.createFramebuffer()}else N.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(k.mipmaps&&k.mipmaps.length>0){N.__webglFramebuffer=[];for(let ce=0;ce<k.mipmaps.length;ce++)N.__webglFramebuffer[ce]=s.createFramebuffer()}else N.__webglFramebuffer=s.createFramebuffer();if(we)for(let ce=0,ye=q.length;ce<ye;ce++){const Oe=n.get(q[ce]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=s.createTexture(),r.memory.textures++)}if(b.samples>0&&Ve(b)===!1){N.__webglMultisampledFramebuffer=s.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ce=0;ce<q.length;ce++){const ye=q[ce];N.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,N.__webglColorRenderbuffer[ce]);const Oe=A.convert(ye.format,ye.colorSpace),ie=A.convert(ye.type),ue=x(ye.internalFormat,Oe,ie,ye.colorSpace,b.isXRRenderTarget===!0),Me=C(b);s.renderbufferStorageMultisample(s.RENDERBUFFER,Me,ue,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,N.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=s.createRenderbuffer(),oe(N.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Ye(s.TEXTURE_CUBE_MAP,k);for(let ce=0;ce<6;ce++)if(k.mipmaps&&k.mipmaps.length>0)for(let ye=0;ye<k.mipmaps.length;ye++)ae(N.__webglFramebuffer[ce][ye],b,k,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ye);else ae(N.__webglFramebuffer[ce],b,k,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);p(k)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let ce=0,ye=q.length;ce<ye;ce++){const Oe=q[ce],ie=n.get(Oe);let ue=s.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ue=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,ie.__webglTexture),Ye(ue,Oe),ae(N.__webglFramebuffer,b,Oe,s.COLOR_ATTACHMENT0+ce,ue,0),p(Oe)&&f(ue)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ce=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,Y.__webglTexture),Ye(ce,k),k.mipmaps&&k.mipmaps.length>0)for(let ye=0;ye<k.mipmaps.length;ye++)ae(N.__webglFramebuffer[ye],b,k,s.COLOR_ATTACHMENT0,ce,ye);else ae(N.__webglFramebuffer,b,k,s.COLOR_ATTACHMENT0,ce,0);p(k)&&f(ce),t.unbindTexture()}b.depthBuffer&&We(b)}function Ke(b){const k=b.textures;for(let N=0,Y=k.length;N<Y;N++){const q=k[N];if(p(q)){const X=_(b),we=n.get(q).__webglTexture;t.bindTexture(X,we),f(X),t.unbindTexture()}}}const Be=[],be=[];function me(b){if(b.samples>0){if(Ve(b)===!1){const k=b.textures,N=b.width,Y=b.height;let q=s.COLOR_BUFFER_BIT;const X=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=n.get(b),ce=k.length>1;if(ce)for(let Oe=0;Oe<k.length;Oe++)t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);const ye=b.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Oe=0;Oe<k.length;Oe++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(q|=s.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(q|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,we.__webglColorRenderbuffer[Oe]);const ie=n.get(k[Oe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ie,0)}s.blitFramebuffer(0,0,N,Y,0,0,N,Y,q,s.NEAREST),a===!0&&(Be.length=0,be.length=0,Be.push(s.COLOR_ATTACHMENT0+Oe),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Be.push(X),be.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,be)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let Oe=0;Oe<k.length;Oe++){t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.RENDERBUFFER,we.__webglColorRenderbuffer[Oe]);const ie=n.get(k[Oe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.TEXTURE_2D,ie,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&a){const k=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[k])}}}function C(b){return Math.min(i.maxSamples,b.samples)}function Ve(b){const k=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function Fe(b){const k=r.render.frame;c.get(b)!==k&&(c.set(b,k),b.update())}function ot(b,k){const N=b.colorSpace,Y=b.format,q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||N!==cn&&N!==Li&&(At.getTransfer(N)===dt?(Y!==In||q!==Zn)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",N)),k}function Ze(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=B,this.setTexture2D=V,this.setTexture2DArray=z,this.setTexture3D=W,this.setTextureCube=$,this.rebindTextures=yt,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Ve,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function qG(s,e){function t(n,i=Li){let A;const r=At.getTransfer(i);if(n===Zn)return s.UNSIGNED_BYTE;if(n===oc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ac)return s.UNSIGNED_SHORT_5_5_5_1;if(n===qu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===$u)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ju)return s.BYTE;if(n===Ku)return s.SHORT;if(n===$A)return s.UNSIGNED_SHORT;if(n===rc)return s.INT;if(n===si)return s.UNSIGNED_INT;if(n===Bn)return s.FLOAT;if(n===vn)return s.HALF_FLOAT;if(n===ed)return s.ALPHA;if(n===td)return s.RGB;if(n===In)return s.RGBA;if(n===Si)return s.DEPTH_COMPONENT;if(n===as)return s.DEPTH_STENCIL;if(n===lc)return s.RED;if(n===cc)return s.RED_INTEGER;if(n===Ks)return s.RG;if(n===hc)return s.RG_INTEGER;if(n===uc)return s.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(r===dt)if(A=e.get("WEBGL_compressed_texture_s3tc_srgb"),A!==null){if(n===co)return A.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return A.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return A.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return A.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(A=e.get("WEBGL_compressed_texture_s3tc"),A!==null){if(n===co)return A.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return A.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return A.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return A.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===il||n===sl||n===Al||n===rl)if(A=e.get("WEBGL_compressed_texture_pvrtc"),A!==null){if(n===il)return A.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return A.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Al)return A.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return A.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl)if(A=e.get("WEBGL_compressed_texture_etc"),A!==null){if(n===ol||n===al)return r===dt?A.COMPRESSED_SRGB8_ETC2:A.COMPRESSED_RGB8_ETC2;if(n===ll)return r===dt?A.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:A.COMPRESSED_RGBA8_ETC2_EAC;if(n===cl)return A.COMPRESSED_R11_EAC;if(n===hl)return A.COMPRESSED_SIGNED_R11_EAC;if(n===ul)return A.COMPRESSED_RG11_EAC;if(n===dl)return A.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fl||n===pl||n===ml||n===gl||n===Rl||n===kl||n===Gl||n===xl||n===_l||n===Zl||n===vl||n===Ml||n===El||n===yl)if(A=e.get("WEBGL_compressed_texture_astc"),A!==null){if(n===fl)return r===dt?A.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:A.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return r===dt?A.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:A.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return r===dt?A.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:A.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return r===dt?A.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:A.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return r===dt?A.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:A.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return r===dt?A.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:A.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return r===dt?A.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:A.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return r===dt?A.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:A.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_l)return r===dt?A.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:A.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zl)return r===dt?A.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:A.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vl)return r===dt?A.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:A.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return r===dt?A.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:A.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return r===dt?A.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:A.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return r===dt?A.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:A.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sl||n===bl||n===wl)if(A=e.get("EXT_texture_compression_bptc"),A!==null){if(n===Sl)return r===dt?A.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:A.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return A.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return A.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tl||n===Cl||n===Bl||n===Il)if(A=e.get("EXT_texture_compression_rgtc"),A!==null){if(n===Tl)return A.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return A.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bl)return A.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return A.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const $G=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ex=`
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

}`;class tx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new gd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ot({vertexShader:$G,fragmentShader:ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new hA(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nx extends us{constructor(e,t){super();const n=this;let i=null,A=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,u=null,d=null,m=null;const g=typeof XRWebGLBinding<"u",p=new tx,f={},_=t.getContextAttributes();let x=null,G=null;const v=[],y=[],E=new re;let S=null;const R=new on;R.viewport=new vt;const Z=new on;Z.viewport=new vt;const w=[R,Z],B=new qm;let D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let Q=v[P];return Q===void 0&&(Q=new Ga,v[P]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(P){let Q=v[P];return Q===void 0&&(Q=new Ga,v[P]=Q),Q.getGripSpace()},this.getHand=function(P){let Q=v[P];return Q===void 0&&(Q=new Ga,v[P]=Q),Q.getHandSpace()};function V(P){const Q=y.indexOf(P.inputSource);if(Q===-1)return;const ae=v[Q];ae!==void 0&&(ae.update(P.inputSource,P.frame,l||r),ae.dispatchEvent({type:P.type,data:P.inputSource}))}function z(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",W);for(let P=0;P<v.length;P++){const Q=y[P];Q!==null&&(y[P]=null,v[P].disconnect(Q))}D=null,L=null,p.reset();for(const P in f)delete f[P];e.setRenderTarget(x),d=null,u=null,h=null,i=null,G=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){A=P,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){o=P,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(P){l=P},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(P){if(i=P,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",z),i.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,oe=null,se=null;_.depth&&(se=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=_.stencil?as:Si,oe=_.stencil?er:si);const We={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:A};h=this.getBinding(),u=h.createProjectionLayer(We),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),G=new pn(u.textureWidth,u.textureHeight,{format:In,type:Zn,depthTexture:new lr(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ae={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:A};d=new XRWebGLLayer(i,t,ae),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),G=new pn(d.framebufferWidth,d.framebufferHeight,{format:In,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}G.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),ne.setContext(i),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function W(P){for(let Q=0;Q<P.removed.length;Q++){const ae=P.removed[Q],oe=y.indexOf(ae);oe>=0&&(y[oe]=null,v[oe].disconnect(ae))}for(let Q=0;Q<P.added.length;Q++){const ae=P.added[Q];let oe=y.indexOf(ae);if(oe===-1){for(let We=0;We<v.length;We++)if(We>=y.length){y.push(ae),oe=We;break}else if(y[We]===null){y[We]=ae,oe=We;break}if(oe===-1)break}const se=v[oe];se&&se.connect(ae)}}const $=new T,pe=new T;function ee(P,Q,ae){$.setFromMatrixPosition(Q.matrixWorld),pe.setFromMatrixPosition(ae.matrixWorld);const oe=$.distanceTo(pe),se=Q.projectionMatrix.elements,We=ae.projectionMatrix.elements,yt=se[14]/(se[10]-1),Je=se[14]/(se[10]+1),Ke=(se[9]+1)/se[5],Be=(se[9]-1)/se[5],be=(se[8]-1)/se[0],me=(We[8]+1)/We[0],C=yt*be,Ve=yt*me,Fe=oe/(-be+me),ot=Fe*-be;if(Q.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(ot),P.translateZ(Fe),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert(),se[10]===-1)P.projectionMatrix.copy(Q.projectionMatrix),P.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ze=yt+Fe,b=Je+Fe,k=C-ot,N=Ve+(oe-ot),Y=Ke*Je/b*Ze,q=Be*Je/b*Ze;P.projectionMatrix.makePerspective(k,N,Y,q,Ze,b),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}}function ke(P,Q){Q===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(Q.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(i===null)return;let Q=P.near,ae=P.far;p.texture!==null&&(p.depthNear>0&&(Q=p.depthNear),p.depthFar>0&&(ae=p.depthFar)),B.near=Z.near=R.near=Q,B.far=Z.far=R.far=ae,(D!==B.near||L!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),D=B.near,L=B.far),B.layers.mask=P.layers.mask|6,R.layers.mask=B.layers.mask&3,Z.layers.mask=B.layers.mask&5;const oe=P.parent,se=B.cameras;ke(B,oe);for(let We=0;We<se.length;We++)ke(se[We],oe);se.length===2?ee(B,R,Z):B.projectionMatrix.copy(R.projectionMatrix),Ye(P,B,oe)};function Ye(P,Q,ae){ae===null?P.matrix.copy(Q.matrixWorld):(P.matrix.copy(ae.matrixWorld),P.matrix.invert(),P.matrix.multiply(Q.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(Q.projectionMatrix),P.projectionMatrixInverse.copy(Q.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=qs*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&d===null))return a},this.setFoveation=function(P){a=P,u!==null&&(u.fixedFoveation=P),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=P)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(P){return f[P]};let ze=null;function J(P,Q){if(c=Q.getViewerPose(l||r),m=Q,c!==null){const ae=c.views;d!==null&&(e.setRenderTargetFramebuffer(G,d.framebuffer),e.setRenderTarget(G));let oe=!1;ae.length!==B.cameras.length&&(B.cameras.length=0,oe=!0);for(let Je=0;Je<ae.length;Je++){const Ke=ae[Je];let Be=null;if(d!==null)Be=d.getViewport(Ke);else{const me=h.getViewSubImage(u,Ke);Be=me.viewport,Je===0&&(e.setRenderTargetTextures(G,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(G))}let be=w[Je];be===void 0&&(be=new on,be.layers.enable(Je),be.viewport=new vt,w[Je]=be),be.matrix.fromArray(Ke.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Ke.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Be.x,Be.y,Be.width,Be.height),Je===0&&(B.matrix.copy(be.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),oe===!0&&B.cameras.push(be)}const se=i.enabledFeatures;if(se&&se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();const Je=h.getDepthInformation(ae[0]);Je&&Je.isValid&&Je.texture&&p.init(Je,i.renderState)}if(se&&se.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let Je=0;Je<ae.length;Je++){const Ke=ae[Je].camera;if(Ke){let Be=f[Ke];Be||(Be=new gd,f[Ke]=Be);const be=h.getCameraImage(Ke);Be.sourceTexture=be}}}}for(let ae=0;ae<v.length;ae++){const oe=y[ae],se=v[ae];oe!==null&&se!==void 0&&se.update(oe,Q,l||r)}ze&&ze(P,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),m=null}const ne=new Dd;ne.setAnimationLoop(J),this.setAnimationLoop=function(P){ze=P},this.dispose=function(){}}}const is=new Ai,ix=new Qe;function sx(s,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,ld(s)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function i(p,f,_,x,G){f.isMeshBasicMaterial||f.isMeshLambertMaterial?A(p,f):f.isMeshToonMaterial?(A(p,f),h(p,f)):f.isMeshPhongMaterial?(A(p,f),c(p,f)):f.isMeshStandardMaterial?(A(p,f),u(p,f),f.isMeshPhysicalMaterial&&d(p,f,G)):f.isMeshMatcapMaterial?(A(p,f),m(p,f)):f.isMeshDepthMaterial?A(p,f):f.isMeshDistanceMaterial?(A(p,f),g(p,f)):f.isMeshNormalMaterial?A(p,f):f.isLineBasicMaterial?(r(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?a(p,f,_,x):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function A(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===tn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===tn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const _=e.get(f),x=_.envMap,G=_.envMapRotation;x&&(p.envMap.value=x,is.copy(G),is.x*=-1,is.y*=-1,is.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),p.envMapRotation.value.setFromMatrix4(ix.makeRotationFromEuler(is)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function r(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function a(p,f,_,x){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*_,p.scale.value=x*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,_){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===tn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,f){f.matcap&&(p.matcap.value=f.matcap)}function g(p,f){const _=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ax(s,e,t,n){let i={},A={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function a(_,x){const G=x.program;n.uniformBlockBinding(_,G)}function l(_,x){let G=i[_.id];G===void 0&&(m(_),G=c(_),i[_.id]=G,_.addEventListener("dispose",p));const v=x.program;n.updateUBOMapping(_,v);const y=e.render.frame;A[_.id]!==y&&(u(_),A[_.id]=y)}function c(_){const x=h();_.__bindingPointIndex=x;const G=s.createBuffer(),v=_.__size,y=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,G),s.bufferData(s.UNIFORM_BUFFER,v,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,G),G}function h(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return Pe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const x=i[_.id],G=_.uniforms,v=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let y=0,E=G.length;y<E;y++){const S=Array.isArray(G[y])?G[y]:[G[y]];for(let R=0,Z=S.length;R<Z;R++){const w=S[R];if(d(w,y,R,v)===!0){const B=w.__offset,D=Array.isArray(w.value)?w.value:[w.value];let L=0;for(let V=0;V<D.length;V++){const z=D[V],W=g(z);typeof z=="number"||typeof z=="boolean"?(w.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,B+L,w.__data)):z.isMatrix3?(w.__data[0]=z.elements[0],w.__data[1]=z.elements[1],w.__data[2]=z.elements[2],w.__data[3]=0,w.__data[4]=z.elements[3],w.__data[5]=z.elements[4],w.__data[6]=z.elements[5],w.__data[7]=0,w.__data[8]=z.elements[6],w.__data[9]=z.elements[7],w.__data[10]=z.elements[8],w.__data[11]=0):(z.toArray(w.__data,L),L+=W.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,x,G,v){const y=_.value,E=x+"_"+G;if(v[E]===void 0)return typeof y=="number"||typeof y=="boolean"?v[E]=y:v[E]=y.clone(),!0;{const S=v[E];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return v[E]=y,!0}else if(S.equals(y)===!1)return S.copy(y),!0}return!1}function m(_){const x=_.uniforms;let G=0;const v=16;for(let E=0,S=x.length;E<S;E++){const R=Array.isArray(x[E])?x[E]:[x[E]];for(let Z=0,w=R.length;Z<w;Z++){const B=R[Z],D=Array.isArray(B.value)?B.value:[B.value];for(let L=0,V=D.length;L<V;L++){const z=D[L],W=g(z),$=G%v,pe=$%W.boundary,ee=$+pe;G+=pe,ee!==0&&v-ee<W.storage&&(G+=v-ee),B.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=G,G+=W.storage}}}const y=G%v;return y>0&&(G+=v-y),_.__size=G,_.__cache={},this}function g(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ce("WebGLRenderer: Unsupported uniform value type.",_),x}function p(_){const x=_.target;x.removeEventListener("dispose",p);const G=r.indexOf(x.__bindingPointIndex);r.splice(G,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete A[x.id]}function f(){for(const _ in i)s.deleteBuffer(i[_]);r=[],i={},A={}}return{bind:a,update:l,dispose:f}}const rx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Jn=null;function ox(){return Jn===null&&(Jn=new Gc(rx,16,16,Ks,vn),Jn.name="DFG_LUT",Jn.minFilter=Ut,Jn.magFilter=Ut,Jn.wrapS=$n,Jn.wrapT=$n,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}class ax{constructor(e={}){const{canvas:t=op(),context:n=null,depth:i=!0,stencil:A=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Zn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const g=d,p=new Set([uc,hc,cc]),f=new Set([Zn,si,$A,er,oc,ac]),_=new Uint32Array(4),x=new Int32Array(4);let G=null,v=null;const y=[],E=[];let S=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let Z=!1;this._outputColorSpace=Pt;let w=0,B=0,D=null,L=-1,V=null;const z=new vt,W=new vt;let $=null;const pe=new _e(0);let ee=0,ke=t.width,Ye=t.height,ze=1,J=null,ne=null;const P=new vt(0,0,ke,Ye),Q=new vt(0,0,ke,Ye);let ae=!1;const oe=new _c;let se=!1,We=!1;const yt=new Qe,Je=new T,Ke=new vt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let be=!1;function me(){return D===null?ze:1}let C=n;function Ve(M,F){return t.getContext(M,F)}try{const M={alpha:!0,depth:i,stencil:A,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$l}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",_t,!1),t.addEventListener("webglcontextcreationerror",pt,!1),C===null){const F="webgl2";if(C=Ve(F,M),C===null)throw Ve(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw Pe("WebGLRenderer: "+M.message),M}let Fe,ot,Ze,b,k,N,Y,q,X,we,ce,ye,Oe,ie,ue,Me,Se,he,qe,I,Re,Ae,Ge,te;function K(){Fe=new ok(C),Fe.init(),Ae=new qG(C,Fe),ot=new q0(C,Fe,e,Ae),Ze=new jG(C,Fe),ot.reversedDepthBuffer&&u&&Ze.buffers.depth.setReversed(!0),b=new ck(C),k=new DG,N=new KG(C,Fe,Ze,k,ot,Ae,b),Y=new ek(R),q=new rk(R),X=new fg(C),Ge=new j0(C,X),we=new ak(C,X,b,Ge),ce=new uk(C,we,X,b),qe=new hk(C,ot,N),Me=new $0(k),ye=new IG(R,Y,q,Fe,ot,Ge,Me),Oe=new sx(R,k),ie=new PG,ue=new WG(Fe),he=new J0(R,Y,q,Ze,ce,m,a),Se=new YG(R,ce,ot),te=new Ax(C,b,ot,Ze),I=new K0(C,Fe,b),Re=new lk(C,Fe,b),b.programs=ye.programs,R.capabilities=ot,R.extensions=Fe,R.properties=k,R.renderLists=ie,R.shadowMap=Se,R.state=Ze,R.info=b}K(),g!==Zn&&(S=new fk(g,t.width,t.height,i,A));const le=new nx(R,C);this.xr=le,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const M=Fe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Fe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ze},this.setPixelRatio=function(M){M!==void 0&&(ze=M,this.setSize(ke,Ye,!1))},this.getSize=function(M){return M.set(ke,Ye)},this.setSize=function(M,F,H=!0){if(le.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}ke=M,Ye=F,t.width=Math.floor(M*ze),t.height=Math.floor(F*ze),H===!0&&(t.style.width=M+"px",t.style.height=F+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(ke*ze,Ye*ze).floor()},this.setDrawingBufferSize=function(M,F,H){ke=M,Ye=F,ze=H,t.width=Math.floor(M*H),t.height=Math.floor(F*H),this.setViewport(0,0,M,F)},this.setEffects=function(M){if(g===Zn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(z)},this.getViewport=function(M){return M.copy(P)},this.setViewport=function(M,F,H,O){M.isVector4?P.set(M.x,M.y,M.z,M.w):P.set(M,F,H,O),Ze.viewport(z.copy(P).multiplyScalar(ze).round())},this.getScissor=function(M){return M.copy(Q)},this.setScissor=function(M,F,H,O){M.isVector4?Q.set(M.x,M.y,M.z,M.w):Q.set(M,F,H,O),Ze.scissor(W.copy(Q).multiplyScalar(ze).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(M){Ze.setScissorTest(ae=M)},this.setOpaqueSort=function(M){J=M},this.setTransparentSort=function(M){ne=M},this.getClearColor=function(M){return M.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,H=!0){let O=0;if(M){let U=!1;if(D!==null){const de=D.texture.format;U=p.has(de)}if(U){const de=D.texture.type,xe=f.has(de),ge=he.getClearColor(),ve=he.getClearAlpha(),Te=ge.r,Ue=ge.g,De=ge.b;xe?(_[0]=Te,_[1]=Ue,_[2]=De,_[3]=ve,C.clearBufferuiv(C.COLOR,0,_)):(x[0]=Te,x[1]=Ue,x[2]=De,x[3]=ve,C.clearBufferiv(C.COLOR,0,x))}else O|=C.COLOR_BUFFER_BIT}F&&(O|=C.DEPTH_BUFFER_BIT),H&&(O|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",_t,!1),t.removeEventListener("webglcontextcreationerror",pt,!1),he.dispose(),ie.dispose(),ue.dispose(),k.dispose(),Y.dispose(),q.dispose(),ce.dispose(),Ge.dispose(),te.dispose(),ye.dispose(),le.dispose(),le.removeEventListener("sessionstart",sh),le.removeEventListener("sessionend",Ah),ji.stop()};function He(M){M.preventDefault(),vo("WebGLRenderer: Context Lost."),Z=!0}function _t(){vo("WebGLRenderer: Context Restored."),Z=!1;const M=b.autoReset,F=Se.enabled,H=Se.autoUpdate,O=Se.needsUpdate,U=Se.type;K(),b.autoReset=M,Se.enabled=F,Se.autoUpdate=H,Se.needsUpdate=O,Se.type=U}function pt(M){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Yn(M){const F=M.target;F.removeEventListener("dispose",Yn),ci(F)}function ci(M){pf(M),k.remove(M)}function pf(M){const F=k.get(M).programs;F!==void 0&&(F.forEach(function(H){ye.releaseProgram(H)}),M.isShaderMaterial&&ye.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,H,O,U,de){F===null&&(F=Be);const xe=U.isMesh&&U.matrixWorld.determinant()<0,ge=gf(M,F,H,O,U);Ze.setMaterial(O,xe);let ve=H.index,Te=1;if(O.wireframe===!0){if(ve=we.getWireframeAttribute(H),ve===void 0)return;Te=2}const Ue=H.drawRange,De=H.attributes.position;let tt=Ue.start*Te,Rt=(Ue.start+Ue.count)*Te;de!==null&&(tt=Math.max(tt,de.start*Te),Rt=Math.min(Rt,(de.start+de.count)*Te)),ve!==null?(tt=Math.max(tt,0),Rt=Math.min(Rt,ve.count)):De!=null&&(tt=Math.max(tt,0),Rt=Math.min(Rt,De.count));const Tt=Rt-tt;if(Tt<0||Tt===1/0)return;Ge.setup(U,O,ge,H,ve);let Ct,kt=I;if(ve!==null&&(Ct=X.get(ve),kt=Re,kt.setIndex(Ct)),U.isMesh)O.wireframe===!0?(Ze.setLineWidth(O.wireframeLinewidth*me()),kt.setMode(C.LINES)):kt.setMode(C.TRIANGLES);else if(U.isLine){let Ne=O.linewidth;Ne===void 0&&(Ne=1),Ze.setLineWidth(Ne*me()),U.isLineSegments?kt.setMode(C.LINES):U.isLineLoop?kt.setMode(C.LINE_LOOP):kt.setMode(C.LINE_STRIP)}else U.isPoints?kt.setMode(C.POINTS):U.isSprite&&kt.setMode(C.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)sr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),kt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))kt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Ne=U._multiDrawStarts,mt=U._multiDrawCounts,ct=U._multiDrawCount,Rn=ve?X.get(ve).bytesPerElement:1,ps=k.get(O).currentProgram.getUniforms();for(let kn=0;kn<ct;kn++)ps.setValue(C,"_gl_DrawID",kn),kt.render(Ne[kn]/Rn,mt[kn])}else if(U.isInstancedMesh)kt.renderInstances(tt,Tt,U.count);else if(H.isInstancedBufferGeometry){const Ne=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,mt=Math.min(H.instanceCount,Ne);kt.renderInstances(tt,Tt,mt)}else kt.render(tt,Tt)};function ih(M,F,H){M.transparent===!0&&M.side===On&&M.forceSinglePass===!1?(M.side=tn,M.needsUpdate=!0,vr(M,F,H),M.side=yi,M.needsUpdate=!0,vr(M,F,H),M.side=On):vr(M,F,H)}this.compile=function(M,F,H=null){H===null&&(H=M),v=ue.get(H),v.init(F),E.push(v),H.traverseVisible(function(U){U.isLight&&U.layers.test(F.layers)&&(v.pushLight(U),U.castShadow&&v.pushShadow(U))}),M!==H&&M.traverseVisible(function(U){U.isLight&&U.layers.test(F.layers)&&(v.pushLight(U),U.castShadow&&v.pushShadow(U))}),v.setupLights();const O=new Set;return M.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const de=U.material;if(de)if(Array.isArray(de))for(let xe=0;xe<de.length;xe++){const ge=de[xe];ih(ge,H,U),O.add(ge)}else ih(de,H,U),O.add(de)}),v=E.pop(),O},this.compileAsync=function(M,F,H=null){const O=this.compile(M,F,H);return new Promise(U=>{function de(){if(O.forEach(function(xe){k.get(xe).currentProgram.isReady()&&O.delete(xe)}),O.size===0){U(M);return}setTimeout(de,10)}Fe.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let jo=null;function mf(M){jo&&jo(M)}function sh(){ji.stop()}function Ah(){ji.start()}const ji=new Dd;ji.setAnimationLoop(mf),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(M){jo=M,le.setAnimationLoop(M),M===null?ji.stop():ji.start()},le.addEventListener("sessionstart",sh),le.addEventListener("sessionend",Ah),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;const H=le.enabled===!0&&le.isPresenting===!0,O=S!==null&&(D===null||H)&&S.begin(R,D);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),F=le.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,F,D),v=ue.get(M,E.length),v.init(F),E.push(v),yt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),oe.setFromProjectionMatrix(yt,ei,F.reversedDepth),We=this.localClippingEnabled,se=Me.init(this.clippingPlanes,We),G=ie.get(M,y.length),G.init(),y.push(G),le.enabled===!0&&le.isPresenting===!0){const xe=R.xr.getDepthSensingMesh();xe!==null&&Ko(xe,F,-1/0,R.sortObjects)}Ko(M,F,0,R.sortObjects),G.finish(),R.sortObjects===!0&&G.sort(J,ne),be=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,be&&he.addToRenderList(G,M),this.info.render.frame++,se===!0&&Me.beginShadows();const U=v.state.shadowsArray;if(Se.render(U,M,F),se===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset(),(O&&S.hasRenderPass())===!1){const xe=G.opaque,ge=G.transmissive;if(v.setupLights(),F.isArrayCamera){const ve=F.cameras;if(ge.length>0)for(let Te=0,Ue=ve.length;Te<Ue;Te++){const De=ve[Te];oh(xe,ge,M,De)}be&&he.render(M);for(let Te=0,Ue=ve.length;Te<Ue;Te++){const De=ve[Te];rh(G,M,De,De.viewport)}}else ge.length>0&&oh(xe,ge,M,F),be&&he.render(M),rh(G,M,F)}D!==null&&B===0&&(N.updateMultisampleRenderTarget(D),N.updateRenderTargetMipmap(D)),O&&S.end(R),M.isScene===!0&&M.onAfterRender(R,M,F),Ge.resetDefaultState(),L=-1,V=null,E.pop(),E.length>0?(v=E[E.length-1],se===!0&&Me.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,y.pop(),y.length>0?G=y[y.length-1]:G=null};function Ko(M,F,H,O){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)v.pushLight(M),M.castShadow&&v.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||oe.intersectsSprite(M)){O&&Ke.setFromMatrixPosition(M.matrixWorld).applyMatrix4(yt);const xe=ce.update(M),ge=M.material;ge.visible&&G.push(M,xe,ge,H,Ke.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||oe.intersectsObject(M))){const xe=ce.update(M),ge=M.material;if(O&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ke.copy(M.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ke.copy(xe.boundingSphere.center)),Ke.applyMatrix4(M.matrixWorld).applyMatrix4(yt)),Array.isArray(ge)){const ve=xe.groups;for(let Te=0,Ue=ve.length;Te<Ue;Te++){const De=ve[Te],tt=ge[De.materialIndex];tt&&tt.visible&&G.push(M,xe,tt,H,Ke.z,De)}}else ge.visible&&G.push(M,xe,ge,H,Ke.z,null)}}const de=M.children;for(let xe=0,ge=de.length;xe<ge;xe++)Ko(de[xe],F,H,O)}function rh(M,F,H,O){const{opaque:U,transmissive:de,transparent:xe}=M;v.setupLightsView(H),se===!0&&Me.setGlobalState(R.clippingPlanes,H),O&&Ze.viewport(z.copy(O)),U.length>0&&Zr(U,F,H),de.length>0&&Zr(de,F,H),xe.length>0&&Zr(xe,F,H),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function oh(M,F,H,O){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[O.id]===void 0){const tt=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[O.id]=new pn(1,1,{generateMipmaps:!0,type:tt?vn:Zn,minFilter:Gi,samples:ot.samples,stencilBuffer:A,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace})}const de=v.state.transmissionRenderTarget[O.id],xe=O.viewport||z;de.setSize(xe.z*R.transmissionResolutionScale,xe.w*R.transmissionResolutionScale);const ge=R.getRenderTarget(),ve=R.getActiveCubeFace(),Te=R.getActiveMipmapLevel();R.setRenderTarget(de),R.getClearColor(pe),ee=R.getClearAlpha(),ee<1&&R.setClearColor(16777215,.5),R.clear(),be&&he.render(H);const Ue=R.toneMapping;R.toneMapping=ni;const De=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),v.setupLightsView(O),se===!0&&Me.setGlobalState(R.clippingPlanes,O),Zr(M,H,O),N.updateMultisampleRenderTarget(de),N.updateRenderTargetMipmap(de),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Rt=0,Tt=F.length;Rt<Tt;Rt++){const Ct=F[Rt],{object:kt,geometry:Ne,material:mt,group:ct}=Ct;if(mt.side===On&&kt.layers.test(O.layers)){const Rn=mt.side;mt.side=tn,mt.needsUpdate=!0,ah(kt,H,O,Ne,mt,ct),mt.side=Rn,mt.needsUpdate=!0,tt=!0}}tt===!0&&(N.updateMultisampleRenderTarget(de),N.updateRenderTargetMipmap(de))}R.setRenderTarget(ge,ve,Te),R.setClearColor(pe,ee),De!==void 0&&(O.viewport=De),R.toneMapping=Ue}function Zr(M,F,H){const O=F.isScene===!0?F.overrideMaterial:null;for(let U=0,de=M.length;U<de;U++){const xe=M[U],{object:ge,geometry:ve,group:Te}=xe;let Ue=xe.material;Ue.allowOverride===!0&&O!==null&&(Ue=O),ge.layers.test(H.layers)&&ah(ge,F,H,ve,Ue,Te)}}function ah(M,F,H,O,U,de){M.onBeforeRender(R,F,H,O,U,de),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),U.onBeforeRender(R,F,H,O,M,de),U.transparent===!0&&U.side===On&&U.forceSinglePass===!1?(U.side=tn,U.needsUpdate=!0,R.renderBufferDirect(H,F,O,U,M,de),U.side=yi,U.needsUpdate=!0,R.renderBufferDirect(H,F,O,U,M,de),U.side=On):R.renderBufferDirect(H,F,O,U,M,de),M.onAfterRender(R,F,H,O,U,de)}function vr(M,F,H){F.isScene!==!0&&(F=Be);const O=k.get(M),U=v.state.lights,de=v.state.shadowsArray,xe=U.state.version,ge=ye.getParameters(M,U.state,de,F,H),ve=ye.getProgramCacheKey(ge);let Te=O.programs;O.environment=M.isMeshStandardMaterial?F.environment:null,O.fog=F.fog,O.envMap=(M.isMeshStandardMaterial?q:Y).get(M.envMap||O.environment),O.envMapRotation=O.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,Te===void 0&&(M.addEventListener("dispose",Yn),Te=new Map,O.programs=Te);let Ue=Te.get(ve);if(Ue!==void 0){if(O.currentProgram===Ue&&O.lightsStateVersion===xe)return ch(M,ge),Ue}else ge.uniforms=ye.getUniforms(M),M.onBeforeCompile(ge,R),Ue=ye.acquireProgram(ge,ve),Te.set(ve,Ue),O.uniforms=ge.uniforms;const De=O.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(De.clippingPlanes=Me.uniform),ch(M,ge),O.needsLights=kf(M),O.lightsStateVersion=xe,O.needsLights&&(De.ambientLightColor.value=U.state.ambient,De.lightProbe.value=U.state.probe,De.directionalLights.value=U.state.directional,De.directionalLightShadows.value=U.state.directionalShadow,De.spotLights.value=U.state.spot,De.spotLightShadows.value=U.state.spotShadow,De.rectAreaLights.value=U.state.rectArea,De.ltc_1.value=U.state.rectAreaLTC1,De.ltc_2.value=U.state.rectAreaLTC2,De.pointLights.value=U.state.point,De.pointLightShadows.value=U.state.pointShadow,De.hemisphereLights.value=U.state.hemi,De.directionalShadowMap.value=U.state.directionalShadowMap,De.directionalShadowMatrix.value=U.state.directionalShadowMatrix,De.spotShadowMap.value=U.state.spotShadowMap,De.spotLightMatrix.value=U.state.spotLightMatrix,De.spotLightMap.value=U.state.spotLightMap,De.pointShadowMap.value=U.state.pointShadowMap,De.pointShadowMatrix.value=U.state.pointShadowMatrix),O.currentProgram=Ue,O.uniformsList=null,Ue}function lh(M){if(M.uniformsList===null){const F=M.currentProgram.getUniforms();M.uniformsList=po.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function ch(M,F){const H=k.get(M);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function gf(M,F,H,O,U){F.isScene!==!0&&(F=Be),N.resetTextureUnits();const de=F.fog,xe=O.isMeshStandardMaterial?F.environment:null,ge=D===null?R.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:cn,ve=(O.isMeshStandardMaterial?q:Y).get(O.envMap||xe),Te=O.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ue=!!H.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),De=!!H.morphAttributes.position,tt=!!H.morphAttributes.normal,Rt=!!H.morphAttributes.color;let Tt=ni;O.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Tt=R.toneMapping);const Ct=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,kt=Ct!==void 0?Ct.length:0,Ne=k.get(O),mt=v.state.lights;if(se===!0&&(We===!0||M!==V)){const nn=M===V&&O.id===L;Me.setState(O,M,nn)}let ct=!1;O.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==mt.state.version||Ne.outputColorSpace!==ge||U.isBatchedMesh&&Ne.batching===!1||!U.isBatchedMesh&&Ne.batching===!0||U.isBatchedMesh&&Ne.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ne.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ne.instancing===!1||!U.isInstancedMesh&&Ne.instancing===!0||U.isSkinnedMesh&&Ne.skinning===!1||!U.isSkinnedMesh&&Ne.skinning===!0||U.isInstancedMesh&&Ne.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ne.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ne.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ne.instancingMorph===!1&&U.morphTexture!==null||Ne.envMap!==ve||O.fog===!0&&Ne.fog!==de||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Me.numPlanes||Ne.numIntersection!==Me.numIntersection)||Ne.vertexAlphas!==Te||Ne.vertexTangents!==Ue||Ne.morphTargets!==De||Ne.morphNormals!==tt||Ne.morphColors!==Rt||Ne.toneMapping!==Tt||Ne.morphTargetsCount!==kt)&&(ct=!0):(ct=!0,Ne.__version=O.version);let Rn=Ne.currentProgram;ct===!0&&(Rn=vr(O,F,U));let ps=!1,kn=!1,xA=!1;const Zt=Rn.getUniforms(),un=Ne.uniforms;if(Ze.useProgram(Rn.program)&&(ps=!0,kn=!0,xA=!0),O.id!==L&&(L=O.id,kn=!0),ps||V!==M){Ze.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Zt.setValue(C,"projectionMatrix",M.projectionMatrix),Zt.setValue(C,"viewMatrix",M.matrixWorldInverse);const dn=Zt.map.cameraPosition;dn!==void 0&&dn.setValue(C,Je.setFromMatrixPosition(M.matrixWorld)),ot.logarithmicDepthBuffer&&Zt.setValue(C,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Zt.setValue(C,"isOrthographic",M.isOrthographicCamera===!0),V!==M&&(V=M,kn=!0,xA=!0)}if(Ne.needsLights&&(mt.state.directionalShadowMap.length>0&&Zt.setValue(C,"directionalShadowMap",mt.state.directionalShadowMap,N),mt.state.spotShadowMap.length>0&&Zt.setValue(C,"spotShadowMap",mt.state.spotShadowMap,N),mt.state.pointShadowMap.length>0&&Zt.setValue(C,"pointShadowMap",mt.state.pointShadowMap,N)),U.isSkinnedMesh){Zt.setOptional(C,U,"bindMatrix"),Zt.setOptional(C,U,"bindMatrixInverse");const nn=U.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Zt.setValue(C,"boneTexture",nn.boneTexture,N))}U.isBatchedMesh&&(Zt.setOptional(C,U,"batchingTexture"),Zt.setValue(C,"batchingTexture",U._matricesTexture,N),Zt.setOptional(C,U,"batchingIdTexture"),Zt.setValue(C,"batchingIdTexture",U._indirectTexture,N),Zt.setOptional(C,U,"batchingColorTexture"),U._colorsTexture!==null&&Zt.setValue(C,"batchingColorTexture",U._colorsTexture,N));const yn=H.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&qe.update(U,H,Rn),(kn||Ne.receiveShadow!==U.receiveShadow)&&(Ne.receiveShadow=U.receiveShadow,Zt.setValue(C,"receiveShadow",U.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(un.envMap.value=ve,un.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&F.environment!==null&&(un.envMapIntensity.value=F.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=ox()),kn&&(Zt.setValue(C,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&Rf(un,xA),de&&O.fog===!0&&Oe.refreshFogUniforms(un,de),Oe.refreshMaterialUniforms(un,O,ze,Ye,v.state.transmissionRenderTarget[M.id]),po.upload(C,lh(Ne),un,N)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(po.upload(C,lh(Ne),un,N),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Zt.setValue(C,"center",U.center),Zt.setValue(C,"modelViewMatrix",U.modelViewMatrix),Zt.setValue(C,"normalMatrix",U.normalMatrix),Zt.setValue(C,"modelMatrix",U.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){const nn=O.uniformsGroups;for(let dn=0,qo=nn.length;dn<qo;dn++){const Ki=nn[dn];te.update(Ki,Rn),te.bind(Ki,Rn)}}return Rn}function Rf(M,F){M.ambientLightColor.needsUpdate=F,M.lightProbe.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function kf(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(M,F,H){const O=k.get(M);O.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),k.get(M.texture).__webglTexture=F,k.get(M.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:H,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){const H=k.get(M);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};const Gf=C.createFramebuffer();this.setRenderTarget=function(M,F=0,H=0){D=M,w=F,B=H;let O=null,U=!1,de=!1;if(M){const ge=k.get(M);if(ge.__useDefaultFramebuffer!==void 0){Ze.bindFramebuffer(C.FRAMEBUFFER,ge.__webglFramebuffer),z.copy(M.viewport),W.copy(M.scissor),$=M.scissorTest,Ze.viewport(z),Ze.scissor(W),Ze.setScissorTest($),L=-1;return}else if(ge.__webglFramebuffer===void 0)N.setupRenderTarget(M);else if(ge.__hasExternalTextures)N.rebindTextures(M,k.get(M.texture).__webglTexture,k.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Ue=M.depthTexture;if(ge.__boundDepthTexture!==Ue){if(Ue!==null&&k.has(Ue)&&(M.width!==Ue.image.width||M.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(M)}}const ve=M.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(de=!0);const Te=k.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Te[F])?O=Te[F][H]:O=Te[F],U=!0):M.samples>0&&N.useMultisampledRTT(M)===!1?O=k.get(M).__webglMultisampledFramebuffer:Array.isArray(Te)?O=Te[H]:O=Te,z.copy(M.viewport),W.copy(M.scissor),$=M.scissorTest}else z.copy(P).multiplyScalar(ze).floor(),W.copy(Q).multiplyScalar(ze).floor(),$=ae;if(H!==0&&(O=Gf),Ze.bindFramebuffer(C.FRAMEBUFFER,O)&&Ze.drawBuffers(M,O),Ze.viewport(z),Ze.scissor(W),Ze.setScissorTest($),U){const ge=k.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,ge.__webglTexture,H)}else if(de){const ge=F;for(let ve=0;ve<M.textures.length;ve++){const Te=k.get(M.textures[ve]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+ve,Te.__webglTexture,H,ge)}}else if(M!==null&&H!==0){const ge=k.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ge.__webglTexture,H)}L=-1},this.readRenderTargetPixels=function(M,F,H,O,U,de,xe,ge=0){if(!(M&&M.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=k.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&xe!==void 0&&(ve=ve[xe]),ve){Ze.bindFramebuffer(C.FRAMEBUFFER,ve);try{const Te=M.textures[ge],Ue=Te.format,De=Te.type;if(!ot.textureFormatReadable(Ue)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(De)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-O&&H>=0&&H<=M.height-U&&(M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ge),C.readPixels(F,H,O,U,Ae.convert(Ue),Ae.convert(De),de))}finally{const Te=D!==null?k.get(D).__webglFramebuffer:null;Ze.bindFramebuffer(C.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(M,F,H,O,U,de,xe,ge=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=k.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&xe!==void 0&&(ve=ve[xe]),ve)if(F>=0&&F<=M.width-O&&H>=0&&H<=M.height-U){Ze.bindFramebuffer(C.FRAMEBUFFER,ve);const Te=M.textures[ge],Ue=Te.format,De=Te.type;if(!ot.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,tt),C.bufferData(C.PIXEL_PACK_BUFFER,de.byteLength,C.STREAM_READ),M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ge),C.readPixels(F,H,O,U,Ae.convert(Ue),Ae.convert(De),0);const Rt=D!==null?k.get(D).__webglFramebuffer:null;Ze.bindFramebuffer(C.FRAMEBUFFER,Rt);const Tt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await ap(C,Tt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,tt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,de),C.deleteBuffer(tt),C.deleteSync(Tt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,H=0){const O=Math.pow(2,-H),U=Math.floor(M.image.width*O),de=Math.floor(M.image.height*O),xe=F!==null?F.x:0,ge=F!==null?F.y:0;N.setTexture2D(M,0),C.copyTexSubImage2D(C.TEXTURE_2D,H,0,0,xe,ge,U,de),Ze.unbindTexture()};const xf=C.createFramebuffer(),_f=C.createFramebuffer();this.copyTextureToTexture=function(M,F,H=null,O=null,U=0,de=null){de===null&&(U!==0?(sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=U,U=0):de=0);let xe,ge,ve,Te,Ue,De,tt,Rt,Tt;const Ct=M.isCompressedTexture?M.mipmaps[de]:M.image;if(H!==null)xe=H.max.x-H.min.x,ge=H.max.y-H.min.y,ve=H.isBox3?H.max.z-H.min.z:1,Te=H.min.x,Ue=H.min.y,De=H.isBox3?H.min.z:0;else{const yn=Math.pow(2,-U);xe=Math.floor(Ct.width*yn),ge=Math.floor(Ct.height*yn),M.isDataArrayTexture?ve=Ct.depth:M.isData3DTexture?ve=Math.floor(Ct.depth*yn):ve=1,Te=0,Ue=0,De=0}O!==null?(tt=O.x,Rt=O.y,Tt=O.z):(tt=0,Rt=0,Tt=0);const kt=Ae.convert(F.format),Ne=Ae.convert(F.type);let mt;F.isData3DTexture?(N.setTexture3D(F,0),mt=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(N.setTexture2DArray(F,0),mt=C.TEXTURE_2D_ARRAY):(N.setTexture2D(F,0),mt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);const ct=C.getParameter(C.UNPACK_ROW_LENGTH),Rn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ps=C.getParameter(C.UNPACK_SKIP_PIXELS),kn=C.getParameter(C.UNPACK_SKIP_ROWS),xA=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ct.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ct.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Te),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ue),C.pixelStorei(C.UNPACK_SKIP_IMAGES,De);const Zt=M.isDataArrayTexture||M.isData3DTexture,un=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){const yn=k.get(M),nn=k.get(F),dn=k.get(yn.__renderTarget),qo=k.get(nn.__renderTarget);Ze.bindFramebuffer(C.READ_FRAMEBUFFER,dn.__webglFramebuffer),Ze.bindFramebuffer(C.DRAW_FRAMEBUFFER,qo.__webglFramebuffer);for(let Ki=0;Ki<ve;Ki++)Zt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,k.get(M).__webglTexture,U,De+Ki),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,k.get(F).__webglTexture,de,Tt+Ki)),C.blitFramebuffer(Te,Ue,xe,ge,tt,Rt,xe,ge,C.DEPTH_BUFFER_BIT,C.NEAREST);Ze.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(U!==0||M.isRenderTargetTexture||k.has(M)){const yn=k.get(M),nn=k.get(F);Ze.bindFramebuffer(C.READ_FRAMEBUFFER,xf),Ze.bindFramebuffer(C.DRAW_FRAMEBUFFER,_f);for(let dn=0;dn<ve;dn++)Zt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,yn.__webglTexture,U,De+dn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,yn.__webglTexture,U),un?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,nn.__webglTexture,de,Tt+dn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,nn.__webglTexture,de),U!==0?C.blitFramebuffer(Te,Ue,xe,ge,tt,Rt,xe,ge,C.COLOR_BUFFER_BIT,C.NEAREST):un?C.copyTexSubImage3D(mt,de,tt,Rt,Tt+dn,Te,Ue,xe,ge):C.copyTexSubImage2D(mt,de,tt,Rt,Te,Ue,xe,ge);Ze.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else un?M.isDataTexture||M.isData3DTexture?C.texSubImage3D(mt,de,tt,Rt,Tt,xe,ge,ve,kt,Ne,Ct.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(mt,de,tt,Rt,Tt,xe,ge,ve,kt,Ct.data):C.texSubImage3D(mt,de,tt,Rt,Tt,xe,ge,ve,kt,Ne,Ct):M.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,de,tt,Rt,xe,ge,kt,Ne,Ct.data):M.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,de,tt,Rt,Ct.width,Ct.height,kt,Ct.data):C.texSubImage2D(C.TEXTURE_2D,de,tt,Rt,xe,ge,kt,Ne,Ct);C.pixelStorei(C.UNPACK_ROW_LENGTH,ct),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Rn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ps),C.pixelStorei(C.UNPACK_SKIP_ROWS,kn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,xA),de===0&&F.generateMipmaps&&C.generateMipmap(mt),Ze.unbindTexture()},this.initRenderTarget=function(M){k.get(M).__webglFramebuffer===void 0&&N.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?N.setTextureCube(M,0):M.isData3DTexture?N.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?N.setTexture2DArray(M,0):N.setTexture2D(M,0),Ze.unbindTexture()},this.resetState=function(){w=0,B=0,D=null,Ze.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}const IA=new T;function bn(s,e,t,n,i,A){const r=2*Math.PI*i/4,o=Math.max(A-2*i,0),a=Math.PI/4;IA.copy(e),IA[n]=0,IA.normalize();const l=.5*r/(r+o),c=1-IA.angleTo(s)/a;return Math.sign(IA[t])===1?c*l:o/(r+o)+l+l*(1-c)}class Oo extends wi{constructor(e=1,t=1,n=1,i=2,A=.1){const r=i*2+1;if(A=Math.min(e/2,t/2,n/2,A),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:A},r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new T,l=new T,c=new T(e,t,n).divideScalar(2).subScalar(A),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,g=new T,p=.5/r;for(let f=0,_=0;f<h.length;f+=3,_+=2)switch(a.fromArray(h,f),l.copy(a),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),h[f+0]=c.x*Math.sign(a.x)+l.x*A,h[f+1]=c.y*Math.sign(a.y)+l.y*A,h[f+2]=c.z*Math.sign(a.z)+l.z*A,u[f+0]=l.x,u[f+1]=l.y,u[f+2]=l.z,Math.floor(f/m)){case 0:g.set(1,0,0),d[_+0]=bn(g,l,"z","y",A,n),d[_+1]=1-bn(g,l,"y","z",A,t);break;case 1:g.set(-1,0,0),d[_+0]=1-bn(g,l,"z","y",A,n),d[_+1]=1-bn(g,l,"y","z",A,t);break;case 2:g.set(0,1,0),d[_+0]=1-bn(g,l,"x","z",A,e),d[_+1]=bn(g,l,"z","x",A,n);break;case 3:g.set(0,-1,0),d[_+0]=1-bn(g,l,"x","z",A,e),d[_+1]=1-bn(g,l,"z","x",A,n);break;case 4:g.set(0,0,1),d[_+0]=1-bn(g,l,"x","y",A,e),d[_+1]=1-bn(g,l,"y","x",A,t);break;case 5:g.set(0,0,-1),d[_+0]=bn(g,l,"x","y",A,e),d[_+1]=1-bn(g,l,"y","x",A,t);break}}static fromJSON(e){return new Oo(e.width,e.height,e.depth,e.segments,e.radius)}}const lx=["ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIFkZGRkZGRkZGRtZmRkWFhkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHp8e2RkZGRkZGRkeXd3dXJtZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIOCgX98d3NkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIF/enh2cG1lUmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRndmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkjWRkjHdqVmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHR7f2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHBlZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkgmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkcmdkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR5ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHhzb3BzhIWAcGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR9ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSHgnl9fYpkZHd6dmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkioKHi2RkZGRkZIFuZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRka2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIV7iYNkZGRkZGSGaWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR2en1kZGRkZGRkinZmZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR+gXxkZGRkZGRkZGSHcmZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSKdoGEgGRkZGRkZGRkiXZsQmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRvZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSNZHZzdWRkZGRkZGRkZIx5cWlkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkjWSNc2RkZGRkZGRkZGSHfIB1b2xlZFdRZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHdkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRki3JzZGRkZGRkZGRkg4eFenh2dIGChmtTZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGd9ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR0ZGRkZGRkZGR5cnJkZGRkZGRkZIaEZGRkZGRkZI5kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSOgWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkcXlxemRkZGRkZItkZGRkZGRkZGRkZGRkY2RkZGRkZGRkZGRkZGRkZGRkZGRkimRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSCcGRkZGSKgHBwcHd1gGRkZGRkZGRkZGRkZGRkZGRkZIZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkjG2IioSBa21vbnBzd3ZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRsa2pqaWlqa21vcnh2imRkZGRkZGRkZGRkZGRkZGRkjXZkZGRkZGRkZGRkZGRkZGRkZGRJZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRka2ppaGhoaWprbnF1e3yHZGRkZGRkZGRkZGRkZGRkZGR/cGRkZGRkZGRkZGRkZGRkZGRkWWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkhWpqaWhoZ2hpamxwc3d/ZGRkZGRkZGRkZGRkZGRkZGRkg3pkZGRkZGRkZGRkZGRkZGRkRmJ+ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkiGRkZGRkim1ramloZ2doaGprbnJ1d2RkZGRkZGRkZGRkZGRkZGRkZIKAdmRkZGRkZGRkZGRkZGRkZFdkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZH94dGSJiYaFa2ppaGdnZ2hpa21wc3VkZGRkZGRkZGRkZGRkZGRkZGSCgYB3a2RkZGRkZGRkZGRkZGRidWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR6dXKKZI2KZHtraWhnZ2doaWpsb3J0ZGRkZGRkZGRkZGRkZGRkZGRkgoKCjol7OWRkZGRkZGRkZGRLbmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkeXWJZGRkZGRkbWpoZ2dnaGlqbG9xdGRkZGRkZGRkZGRkZGRkZGRkZIKFjWRkZH81ZGRkZGRkZGRkXHNkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZINqaGhnZ2hpa2xvcXNkZGRkZGRkZGRkZGRkZGRkZIGCh2RkZGSLgmRkZGRkZGRkZGlzZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSJa2hoZ2doamttcXJ0d2RkZGRkZGRkZGRkZGRkZGSBg2RkZGRkZI2CZGRkZGRkZGRtc39kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHFoaGhoamttb3NzdXZkZGRkZGRkZGRkZGRkZGSBgmRkZGRkZGRkjWRkZGRkZGRka3J6ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHdpZ2hpamtsbm9ubW90dmRkZGRkZGRkZGRkZGSBZGRkZGRkZGRkZGSJZGRkZGRkZFhve4hkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSJZGRkZGRkZGRkZGRkg4d+aGdoampra29xcXN0dXd4ZGRkZGRkZGRkZGSCZGRkZGRkZGRkZGRkZGRkhV5kZGRkbXqEjmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkenqAh2RkZGRkZGRkZGRkZG5vaGZmaGhnbW9wcnR0dXZ3eHl7ZGRkZGRkZIB+ZGRkZGRkZGRkZGRkZGRkZGRkY2RkZGRrfWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHx7e3p6eohkZGRkZGRkZGRkbm1raGZmZ2VibG5vcHJ0dHZ3eHl6e3x8ZH5+f3+AgWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkYWRkZGRkZGRkZGRkZGRkhWRkZGRkZGRkZGR/fX19e3t6enpvhYJkZGRkZGRubWtrb2hmZmVqbGxucHFydHV3eHl6e3t8fX1+fn+AgYFkZGRkZGRkZGRkZGRkZGRkZGRkZGRkU2RkZGRkZGRkZGRkZGRkgX9kZGRkZGRkgoF/fX59fX17e3t6a2tvcHBkZGRra2tpaWhnY2Zpa2xtb3BxcnR2d3h5e3t8fH19fn9/gIFkZGRkZGRkZGRkZGRkZGRkZGRkZIFkZFV2ZGRkZGRkZGRkZGRkZGR8ZGRkZGR4goKAgH9+fX19e3t7e2tqamtsbW1sa2ppaGZkYF1oamtsbm9wcnN1dnZ5ent7fHx9fX5/gICAZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRQc2RkZGRkZGRkZGRkZGRkiYZkZHh6enyBgH9/fH18fHt7enpqcW9uZGdoaGhmZGJmaGhoZ2prbG5vcHJ0dXZ1eHp8fXx7enZ+f3+AgYFkZGRkZGRkZGRkZGRkZGRkZGRkimRkZGWJZGRkZGRkZGRkZGRkZGR4d3V6e3t5gYB/fn59fXx8e3t2c3FwbmxtampoZmdnZmhoaGhqa2xub3Fyc3Z5e3t8fX5/f2Rkf35/gIGAZGRkZGRkZGRkZGRkZGRkZGRkZGlkZGRYgWRkZGRkZGRkZGRkZGSNdnR4eXp6eniAf39+fX19fXx6dXRycG9ta2ppaGdnaGZnZ2hoaWtsbm9wc3Z4eXp7fH1kZGRkZGRkZGR/gGRkZGRkZGRkZGRkZGSCi2Rkc2xoZGRkWHF7ZGRkZGRkZGRkZGRkh3J3eHh4eXl5dn6Af319fX12d3VzcnBvbGtqaWdpaGhnZ2dnaGlrbG1vcnN1d3l6fH1kZGRkZGRkZGRkZICAZGRkZGRkZGRkZGSJg316dG9raWRkZGtyeoBkZGRkZGRkZGRkhXJ2dXd3eHh4eHh3b3x9fHl4d3d1c3FwbWxramlmaWdnaGdnaGhpY2dtb3FydHZ4en1kZGRkZGRkZGRkZGRkgIBkZGRkZGRkZGRkg357dnBqaWZkZGSCiXhkZHd1dmRkZGR1dHN1dXV0d3d3d3d3dXt6e3t6e3l2c3Jxb21sa2ppZmhnZ2hmZ2hoaGpqbG5vcXN2eHpkZGRkZGRkZGRkZGRkZGR/gIBkZGRkZGSJhH57d3FuamZkZGRaZGRkZGRkZIpkZGRzeXR0dXV0dHR1dnd1d3h6eXl4d3l2dnRyb2lsbGtqaGZoaGhoYGVmaGlpamxtbnBzdnt8ZGRkZGRkZGRkZGRkZGRkf39/gICAgIGDhYOEeXNtbGhkZGRkZGRkZGRkZGRkZGRkgnNwdHR0dHN1dXJzd3d1dXV1dHNzcnJ0cW9ubWxqaGdmZWZnZ2dnZ2dnaGprbW5wcnV5ZGRkZGRkZGRkZGRkZGRkZGR9fX5+f3+Af4KCgXNsaFdkZGRkSYNkZGRkZGRkZGRkZIpxcHNzc3Nzc3RydXV0c3JycnFxcG9vb25ubWxra2pqaWhoZ2ZmZmZnZ2hpa2xucHJ1eGRkZGRkZGRkZGRkZGRkZGRkfX19fn5+f31/fnlzcGRkZGRkZGRkZGRkZGRki2RkZGSJb21wcnJycnJxc3RycXBwcHBvb25tbW1sa2tqaWloaGZmZWVlZWZmZ2doaWpsbW9xdXZkZGRkZGRkZGRkZGRkZGRkZHx8fH19fX12fYaAdHI5ZGRkZGSIZGRkZGRkgXuOZGSMc29ycnBvcXJycXJwcG9ubm5ubWxsa2tqaWloaGdnZmZlZWRlZWVlZmdnaGlqa21ucHJ0eGRkZGRkZGRkZGRkZGRkZH56ent7fHx9fHuDdnJxQWRkZGRkZE2JimRkZGRkdoSDdnBxcXBwcHBvanFvbm1tbGxsbGtqamlpaWhnZ2dmZmZlZGRkZGRlZWVmZ2hpamtsbW9xcntkZGRkZGRkZGRkZGRkZGR+enp6e3t7fHx5eHNwbTVkZGRkZGRkgYRkZGRkeG93dHFucHBvbm5ub2xvbGxra2pqamlpaWhoaGdnZmZlZWVlZGRkZGRkZGRlZmdnaGlrbG1ub3ByZGRkZGRkZGRkZGRkZGRkenh4eXl6enp7eHh0bmFkZGRkZGRkZGR4ZGRke3Jqd3Z2bHBvbm1tbGxsa2ppaWloaGhoaGdnZmZmZmVlZGRkZGRjY2NkZGRkZWVmZ2hpamtsbW5vcHBkZGRkZGRkZGRkZGRkdXh2dnd4eHl5eXeHhHlRZGRkZGRkZGRkTV10Y2JkZ25sc2tvbm5sbGtrampnaGdnZ2dnZmZmZmVlZWRkZGRjY2NjY2NjY2RkZGVlZmdnaGlqa2xsbW5ubmRkZGRkZGRkZGRkcnR2c3V2d3d3eHZ/iIV4ZGRkZGRkZGRkZGRcYmJiZGhpam1qbGxqamlpYGhqZWVlZWVlZWVlZGRkZGNjY2NjY2NjY2NjY2NjY2RkZWVmZ2doaWpqa2tsbGxsbGRkZGRkZGRkb3Fzc3J0dHZ2dndweoB/aj1kZGRkZGRkZGRkZFxifYFra2tsaWxramppaGNmaWRjY2NjY2NjY2NjY2JiYmJiYmJiYmJiYmJjY2NjY2RkZWZmZ2doaWlqampqampqa2tra2xsbW5vcXByc3R1dXNtcXFxbWhWZGRkZGRkZGRkZGRWgGRkh2R/bGlramppaGdlZGNiYWFiYmJiYmJiYmJhYWJiYmFhYWFhYWFhYmJiY2NjZGRlZWZmZmdnaGhoaWlpaWlpaWpqa2xtb3BwcXJzdHV1dHNycGtnTmRkZGRkZGRkZGRkVIZkZGRkhmxpamlpaGdnZmJiYWBgYGBgYWFhYWFhYWFhYWFhYWBgYGBgYGFhYWJiYmNjZGRkZWVlZmZnZ2dnZ2dnaGhpaWprbG1tcHBxcnN0dHFycm9pZ1hkZGRkZGRkZGRkZGSHZGRkZIiBa2lpaGhnZmZgYWBfX19fX19fX2BgYGBgYGBgYF9fX19fX19gYGBhYWFiYmJjY2NkZGRlZWVlZWZmZmZnZ2hoamxtam9vcHFyc3NxcnFuaGZTZGRkZGRkZGRkZFJnZGRkZGSJgWtnaGdmZmRiXWFfXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl9fX2BgYGFhYWJiYmNjY2RkZGRkZGVlZWZmZ2lra21tb29wcXJwc39/eGdlN2RkZGRkZGRkZGRkb3eIZGRkZHtpZ2RmZWRkY2JeXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXl5eX19fYGBgYWFhYmJiYmNjY2NjZGRlZWdoaGxsbW5ub3Bxc4ZkZH9yX2RkZGRkZGRkZGRkZF99g2RkZGR6ZmdnZmVkY2JiXVxcXFtbXFxcXFxcXFxcXFxcXFxcXFxbW1xcXFxdXV1dXl5fX19gYGBhYWFhYWJiYmNjZGRmZ2hrbGxtbm9ia4VkZGRkgmhkZGRkZGRkZGRkZGRkZF6BgoR+ZGVmZmVkY2JiYlthW1tbW1tbW1tbW1tbW1tbW1tbW1paWlpaWlpbW1tcXFxdXV1eXl5fX19gYGBgYWFhYmNkZmRoaWprbG1uZ4OLjmRkZIiFZGRkZGRkZGRkZGRkZGRkYWx8dWllbGRkY2JiYWFeXFtbWlpcW1paWlpaWVlZWVlZWVlZWVlZWVlZWVpaWlpaW1tcXFxdXV5eXl5fX19gYGFiY2JfZ2hpamtsbGeEi2RkZGSIbmRkZGRkZGRkZGRkZGRkVHaGjY2FcnBkZGNiYWBfX1lbW1xbW1tbWltZWFhYWFhYWFhXV1dXV1dXV1hYWFhYWVlaWltbW1xcXF1dXV5eX2RkYmFlZmZnaGlqamVqhGRkZGRkf3JkZGRkZGRkZGRkZGRkZHOJZGRkZIVzbGJiYF9gYF9dWmBcXW9xcFtZWFdXVlZWVlZWVlZVVVVVVlZWVlZWV1dYWFlZWVpaWltbW1xcXV1fYWBhZGVnZ2VoaWhnaoRkZGRkZH1eZGRkZGRkZGRkZGRkZGR5ZGRkZGSOcXFhYWFgX19eXVhcbHJzh4ZzcmpYVlVVVFRUVFRUVFRUVFRVVVVVVVVWVldXWFhYWFlZWlpaW1xdXl5eYmNkZWZnYGBjZHd5hYZkZIByZGRkZGRkZGRkZGRkZGRkeGRkZGRkZHRvZGBhX15dXVxbV219f4Vkjnd0V1VUVFNTU1NTU1JSUlNTU1NTVFZWVFVVVlZWV1dXWFlZWlpdYV1aYWFiY2RlZmZhY2JxaGd8aX9sY2RkZGRkZGRkZGRkZGRkZHdkZGRkZIdsbGRfYF9eXVxbWFRrfn9kZIiHd3BTUlJRUVFRUVFRUVFRUlNZX1pVU1NTVFRVVVZcVldXWFlaW1xZW2FgYWFjZGRfYWFgYGJmcm97dGVkZGRkZGRkZGRkZGRkZGRkgWRkZIh0dHZiX11eXVxbWVlYWH1+h4hkhHhqUlNVWFBPT09PT09PUFBdZ2pnWVJSUlNTVFRVVVVVVldYWVlZXl5dX2BhYmNeYmFweHlzY3Bydm9UZGRkZGRkZGRkZGRkZGRkZGSFZIt3Znl/dW5dXFxaW1lYV1dmeYJkZIV4amRfUVdOTU1NTU1OTk9RYmloaF1TU1NSU1JTU1RUVFRWWFhWXF1dXl5fYGFfXl9yfoSKh3ZcYWZaZGRkZGRkZGRkZGRkZGRkZGRkT3BtjohkjHVzXVtWW1pZWFdWVnSEg4B8cmlta19PTUxMTExMTE1OW1tmZmNVbF9cU1JRUVFSUlNUVVdUWVtcXV1dXVxaXV1dfIaJZGSFcUxkZGRkZGRkZGRkZGRkZGRkZGRkZGRkbmSKi4mDgm5aWVpZWFdWVlVSUmVTVV9oa2tiTUxKSkpKSkpLTFZVWVJodHRnZGFYUlBRUVFTU1RXWllaW1xcXF1dXV5dX32LZGRkZHpIZGRkZGRkZGRkZGRkZGRkZGRkZGRkRHZ3fIqOgId/WVhWWFdWVlVTU1JQTlZgYGdkV1hNSUhISUlJSUpKS0xaaGhzeGZjYVxXUFBRUlJWWFlaWVtcXFxcXGF+f4J/iGRkZIdwZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRVfX6AfouKfVtXVFNXVlVUU1JQT1BOT2BlYV5UUVFHR0dHR0hISUlKZ2tzc3dwZF1bUVFRUFBVVldYWVlZW1tcWXR6f45kjH2HZGR5ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHyCgXyDgVFZWVJTUVJTUlJRUE9PTkRMT1pcUktIRkZGRkZGR09ISktfa36CdWRQUU5NUlNQVFVWV1hYWFlZVml+ZIiKZI6Je39sPWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkYmNYa2pTVFNSUlFPU1JRUVBPTkxMTEhNTElIRkVFRUVFRUZGRkhJWFt3bGFOSEtQUVJTU1NUVVZWV1hOU1dugGSLZGSDgExENWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRTUmJRVGpaaGZRT05SUVFQT0tNTEtKR0hLSEVFRUVERUZFRUVHSUpKSUlMTkxOT1BRUlJRVFRVVVZUUlJUbXNkiGRkhH5JZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEBMUFlteXhpY09OTFBQUExMTExLSklJQ0VFRURFRUVGR0dMRkZGREtNTU1NTk5PUVJSUlNUVVVQUFFRVVOAZGSKjIJoWWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkR01qbnx1a2dOUE1NS0pNTExLS0pJSDxGR0hHREFCQkFDR0lKSkhLTExNTU1OT1BRUVJRUlBQUlBQVVFRZHJ2b253YENkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZERMZ4R2doNnW1dLUEtKTExLSkpKR0RISEhISEhIRzxHSEhJSkpKSkxMTE1OTk9QUVFSTE5QU1pRX1BQUFBPbGZjYkxkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkSGFzd4d1a1NUUUtLSUpMS0lJSElGSUlISEdHR0dHRkdISElJSUlLS0xMTUtOT09PS0xMTU9kYm1tU1JPTUtGSGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRWXHR9cGJna2phTE5HR0pJR0hIR0dISEdHR0dHR0RHR0hJSUlISktLTExNR0lKSkxVV05MYndqYVZSTktkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZExjZWJqdXVyb15WUUVDQkhHR0dGR0dHR0dHR0dISEdISElJSUhLS0xLSEpUU1JjbGtlVE5namBPSElkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRIUFxPbXx3c3JnUVJIREBIR0dGRkVGRkZHR0dHSEhFSEhISUlCRUZGR0lKS05jcG9ycmdMT00+ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkPGh9d3V0ZURDQ0VARkdHRkZGR0dHR0VHR0dIQ0hISEVERUxPTkdIV1xaaXZzdHVxV1NAZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRdend1bltDQkJDRUdHRkZER0dGR0dGR0dHR0dBQUJDQUFDSk9PWWpyamh4eHd3d1tQOGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkUGNxaGNhZV5CQkVGRkVFRUZGRkZGRUdHR0dGQkJBQEA/QEJEQV5wbHd0dnl5e2tDN2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEdVWFR0bWJbQkFDRkZFRUVFRUVFRUVGRkZFPkFBQEA/QlNfYl1ccmtra2dsZlxCZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ6VFdSbWdhVFRCQEZGRkVFREVFRkRGRkZFRT5CTU9QQFRiamhoYktreWtrZWNZRWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZE5baGdkYFpeU0BGRkZGRkVFRUZFRkZGRUU/Q1NhcFdZZ21oaWlaWlltX1teUztkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ5Q0NHX1NnZmNLQEdFRUVFRUVGRUVGRkU+QVVfbmNZXGxwaWlrXEg9QUNCSUNkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ1UVRNPkA/RERERUVFRUVFRkY+QUtZXWpiXFpoc25rbVdIZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZDc9PUVIPz5ERUVGRkZFREI7Q01dV11wZV9eV2ZwbmpUNmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkNz1FSD0+PT5BRUVFRD88OklWXlNMZWRZS0lYZ2pYZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkPD1APD0+Pz8+PT06Ojg4SltQPzxPUEtFST5kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ8Pz8/PkdMTD07PkA/NDU1Qzg3ZGQ9ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZDU7Pz9NV1U/OTVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ4S1VTPzZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRJSmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZA==","ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkUWV1aWNTZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRbZHd8h4R5dWBkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRLX2VueYN8ind9eE9VXGJmZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRCSEpKTl9ma4J/d4d0X2FVWGtvd3ZvY19kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkSEpLS0tLSkthYWtvd3tudFxaWWFudnt8d3NpXkxkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRMTEtLSkhISEZDREdJTWd9b2RuYE9RUWZ2eW1uYV1RQ2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZElNTEpHRERGX2BfXUlKSkpLYXl4g3p3T09PT09kYF9YTkhZZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVVdTUktNTEdFU2BhYWFhYWBfYWFNb4mKhn9keE9PT09PT09RUUtfamZVZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkYHRuamVPSkZJX2BhYWFhYWFhYGFhYWV8iYWBeXhPT09PT09PT0lZZ3CEdFdkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZDdSaHKBhX1oRkhOX19hYmJiYWFiYWFiYmN5f32Fi39rT09PT09PT09TYG9vh3VtTGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkXWZnZl5vgmxyZU5PXmBhYWJiYmFhYWNjYmNkc31/fn15T09PT09PT09PWGR+fXJ9hlNRQmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRze3pxdGpibmlscWBPX2BhYWFiYmJjY2RkZGRkZWVmfXlQT09PT09PT09PT1Bmbol9eXFYWE9kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR/imRkgnlmUlJcWnBMTmFhYWJiYmNjY2NkZGRkZWVlZWRWUFBPT09PT05OT09NZGRkZGRwVlZYV1NMVWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSGZGRkZI17T09QYllPTV9hYWJlYmNiY2NkZGRlZWZmZWZnUE9QT09PT09OT01OUFFabWNpWE9PUGJud3pzZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR6ZGRkZGSKT05OUWd7dE5pZ2FlZWVjZWVlZWVlZWVmZmZmZ1FPT09PT09PT09PUFBPUE9QT0xKT09ldGaHiYFyZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEVzgWRkZGRPT09OT1V9enpRaWlpZWVlZWZmZmZmZmdnZ2dnZmZVT09PT09PT09PT09PT09PT05JS09QZHWDiHNkiHhbZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRvdYdkZGRkT09PTlBxeIV2bGppaWVlZmZmZmZmZ2hoaGdnZ2hWU09OSEZGRkZGRkdKTE5OTk5OT09KT1RjgmRkZI2DbVpkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRgZ3h/ZGRkZE9PT09Ucn56eHpqamllZWdmZmZmZmdnaGhoaGloUE5GRENCQkJCQkNDREVGR0hNTk5LT09PUE+LZI1kg3VhZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVm57jWRkcWRkZGRkZE9PUWx8cHp2amlpaWlpZ2dnaGhpaWhpaWlpaklDQT8+Ozs6Ojo7Oz5BQkNFRkhMTk9PT09PT4qLf35sZmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZG97ZIxkZGRkZGRkZGRPhmSKbm5gUlJpaWlpaGdnZ2lpamppamppampAPDg3NjY3Nzc1NmQ2Nzc8P0RERklNT09PT09senpvZWdsZmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGN1hmR9ZGRkZGRkZGRkZGRkZGSOXFJQamppaGhoaGhpaWpqampqa2pqNzc5NzY4Nzc3ODg1NTY1Nzs+PkNGSEpNT09PUFJbZnSJi3uCW2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRniIuBf2RkZGRkZGRkZGRkeHRkZE9PT1BoaGhoaWlpaWlqampqbGxtNjc2NTU3Nzk5ODg4NzU2NjY3PDk8PkVGSEpNT09PUGt+hmSNZGtkZGRkZGRkZGRkZGRkZGRkZGRkZGRjZ2h4dm5kZGRkZGRkZGRkZGRkiolPT05PUWdoaWlqampqampqa2xtbTg5NTU1ZDc6Ojk4ODk3Nzc2ODk2ODg3QEVHSEpNT1lojWRkZIZ/ZGRkZGRkZGRkZGRkZGRkZGRkZGRLZmZmXlBkZGRkZGRkZGRkZH5keIiNT09PT09RaGhpampra2ppamtsbTc3NjRkZDQ1Njc5OTo5ODc3Njk6ODg4Njc5REZISk1RZnyAh2RkZIpkZGRkZGRkZGRkZGRkZGRkZGRncWpdV1FsZWR3e2RkZGRkZH5+endQT09PT09PTkdHamtra2tra2tqa2s3NjVkZGRkZGRkNDc4ODg3ODk6PDc3NjY1NThER0hPbWxsjoyAhYOBjmRkZGRkZGRkZGRkZGRkZGRxeYF4aU9pbm9rf3VkZGRkZGSAgX5QVk9PT09OREE9ODhqa2tra2tra2tsNTU1ZGRkZGRkZGQ1Njg5OTg3OTdkZGQ2NTRkNkNrbmxtbVB5fG+JhGRkZGRkZGRkZGRkZGRkZGReZGRkgmdOZWtxc356ZGRkZGR+f4B9T09PT09GQDw5ZGQ0PGtqampra2xsbDU2NWRkZGRkZGQ1NjY6QTs4Njg3NTVkZGRkZGQ2bW1tbW1uT3OIZGR9cmRkZGRkZGRkZGRkZGRkZGRkZGRshGRkc3B2fHVkZGR4e3t8T09PT09FPzo4NTU2NzY4amtra2xsbW01NjQ0NGQ0ZGQ0NzY3Nzk2NjY3NjRkZGRkZGRkZEdtbW1tbm9QZGRkZIVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHN9almOeHRwT09PT09CPzw5OTc4ODc3OWpra2xsbG1qNzZkNTU0ZGRkZDY2NjU3NGQ1NjVkNGRkZGRkZGRMTmxtbW9whoGOiYiGV2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkaE9YYmxbUE9PT09CPzw4Ojk5ODY4OTpqa2tsbG1tOTY1ZGQ2NWRkZDU2Oz83NmRkZGRkZGRkZGRkZGQ8TE1ObW1ub25+ZIyNbGtdZGRkZGRkZGRkZIpkZGRkZGRkZGRkZGRkZGRba3V7Y1FPT09EPjk2Njs5ODg1OTw8amtsbG1tbTo3NjU0Njc2NDQ2RkpKSDY0ZGRkZGRkNDRkZDVDVWZVVk5ub29tbnZ5ZmdxaVpkZGRkZGRkZGR/hYdkZGRkZGRkZGRkZGRkZG+Ed2thT09NQDo2Njg7OTU2Njk9PWlra2ttbW06Nzc1NDU2NTU1NkRKSkpEQWRkZGRkZGRkZGRAVmJwfmRca29vbW5uZlVccW9jZGRkZGRkZHWEg29kZGRkZGRkZGRkZGRkZGRwe4J3Uk9PQz45NzY5PDo3Njc4Ojtra2xsbG1sOzY2NTVkZDU0ZDQ/SUpGRkJkZGRkZGRkZGRMWF1ugXdza01tbm5ub01UZGBtZWRkZGRkZIZkZGRkZGRkZGRkZGRkZGRkZGRke3V/Z2NPTD48PDo5Oz07NWQ0NTY8a2tsbGxtbD03NTY2ZGRkZGRkOz9BQkVAZGRkZGRkZDdOVV1gfnR4dHVyZW5ubm9vc3ZnZWBFZGRkZH5kZGRkZGRkZGRkZGRkZGRkZGRkZF9mcnZQT0E7Ojs5Nzg7OTk3NTU3PmtrbGxsbGxRNjU1NWRkZGRkZGQ4PT8/NmRkZGQ1ZDlRXlpSWWZ8c2p3b21Tb29wcXBscl5aTWRkZGSJZGRkZGRkZGRkZGRkZGRkZGRkZE9RZFleT049PTw5ODc2Nzg5NjY4OT9ra2trbGxsVjU2NGQ1ZGRkZGRkZDU2NjRkZGRkNz9cWFxVXF1cXl1eb3xuZG9wcHBuanJhWGRkZGRkiGRkZGRkZGRkZGRkZGRkZGRkZGROTkxOT09CPj03NjY2NjU1NWRkOTo9ampra2tra1w2NzVkNGRkZGRkZGRkNTRkZGRkOlheZWFOXVxdXF1dXl5oYXJwcG9ubl1lZFZkZGRkZINkZGRkZGRkZGRkZGRkZGRkZGRkT05OT09PQj07NzY4OTc0NmQ0Njg4Pmpra2tsbGtqNzc2NTVkZGRkZGRkZGRkZGQ2OllYW2NeXl5cV1dXV1deXV1wZ29vbW1mZ29lTWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkT09PT09PTT89PDo7PTo2NzY2Njg6Oz5ra2trbGxsazk0NDQ1NGRkZGRkZGRkZDU6OE9eVF9aXV1XV1dXV1dXV1tdZWtgbm1tbXpsdV1kZGR3ZGRkZH9kZGRkZGRkZGRkZGRkZE9PTk9PT0I8PDw8PD04NDU1OTk5Ozs8a2tra2xsbGtRZGRkZDRkZGRkZGRkZGRkOztOR1dVXV5XV1dXV1dXV1dXXF1dUW1tbm5tbm5dZGRkgWRkZGR+iGRkZGRkZGRkZGRkZE9PT09PT08/OTw9Pj04NmQ2ODg2Nzo6PWpqamtsa2traGRkZGRkZGRkZGQ1NWRkZDlNU09PXV1ZV1dXWFhYWFhXV1ddXVFtbW1udH97YEVkZH5kZGRkjWRkZGRkZGRkZGRkZGRPT09PT09LPDc5Oj09NjRkODc3NTc9Ojxpampra2tqampQZGRkZGRkZGRkZGRkZGQ5UFRYZF5eV1dXWFhYWFhYV1dXVl1ebW1sa19yYVZLO2SHZGRkZGRkZGRkZGRkZGRkZGRkWVVPT09OQj83OTk7Pzo2NTg2Njg5OTY7ampra2trampqaTxkZGRkZGRkZGRkZGRkO0Z6ZF1eV1dXWFhYWFhYWFhXV1deX2hramloWl1bTGRkhGRkZGRkZGRkZGRkZGRkZGRkcmpjT09PRUJAOTk5Oj04ZDU4ODk7Ozc4PGhra2tra2ppaWhXNWRkZGRkZGRkZGRkZDtMUU1eXVdXWFhYWFhYWFhYWFdXXl9baGdnZ1NgY1ZkZIBkZGRkZGRkZGRkZGRkZGRkeHlxZlBPREFAPzY2OTk8OTQ3ODo6Ozw5OTtVa2tra2tqampoaGM2ZGRkZGRkZGRkZGRUXVlNX15XV1hYWFhYWVlYWFhXV1dfVWdnZ2dFZm5oZGR5i4uKb2RkZGRkZGRkfnV6bHFyeWZKQEFCPjs2NTk5Ozc2ODk5PD88PDw7VGpqampqampqaWhnUDlkZGRkZGRkZGREXmNhW19XV1dYWFhYWVlZWVhYWFdXX15mZmZmRnN5dGdkaYWFi4VzZGRkZGRkZGRkdnNwfWddOTc8Pjw4NTU3ODk1NTg2OEBAPD0+PFNfa2tqamppamhpZ2ZiTDVkZGRkZGRkRFpiYGBgV1dYWFhYWVlZWVlYWFhXV19eZWVlZEaCjH5sZG5kZGRkZGRkZGRkZGRkZGxwbGRTO2Q0Nz07ODY2Njg3Nzg4ODg8QDw9PDY4VWxrampqaWlpaGdmZmVLN2RkZGRkZDZMWFlgYFdYWFhYWVlZWVlZWFhYWFtgXmRjY2NGjoqDbGR6ZGRkZGRkZGRkZGRkZHB6eXVuY0dkZDY5Ojk3OTo5OTk5OTg5QD48Ozs3O1RVampqamlpaGdmZmZlZF01ZGRkQEJNREpHYGBYWFhYWFlZWVlZWVhYWFhfX19iY2NfdIyOgGtkZGRkZGRkZGRkZGSEdGJ1fnxbamI+ZGQ1OTo6ODg5ODo5OTg5OkE/PDo9Ojw9VWhqamppaGhnZmZlZWRjYkBkZEFLVVBSTV1gWFhYWFlZWVlZWVhYWFhYX19fYWFiW32OjIZ3ZIxkZGRkZGSNZGRkXmxyent4b2lVNTU1NTY2OTk5ODk5OTg4OTg9Q0M8Pzk2N1ZUamppaWdoZmZlZGRkY2JhR2RATVJkVUxOYF9ZWVlZWVlZWVlYWFhYWF9fX2BgYVGNZI5kemRkZGRkZGSHiWRkZHR4dHZzZGFVODU1ODc2Njc5OTk4OTk5OTo/SE5OS0VBOTo7VlNpaGhoZ2ZlZGJjY2JhYWBHSFdPXmRhUGBgWVlZWVlZWVlZWFhYV15eSF9fYF9+ZGSMhnlkaWRkZGRkY3KBZGSMiX1sZGQ5ODY1NTU5NTY3ODc2ODg4OTo5PElPT09JRDw5NzpWVGdoaGdmZGNiYmJhYWBgX0ZOV2NpZVJgYGBZWVlYWVlZWFhYV19fX11eX19QcImFZIuHZGSEZGRkZHtjZGRkZGR3TmRkNTU1NWQ2Ozg2OzY1Nzk4Njk7Ojw/TFBPSkg4Nzg6O1dVVGhmZWNjYmJiYGBgYGBfR1tgZV9JT2BgXlhYWVlZWVhYV15eX1tdXV5fUWh8foCKZGRkZGRkZGRkZGRkZGRkZktkZDU4Njc4OTk4NTg3Nzc4ODc6Ozo8S0tOTkhAOTk6ODc6PlZTZWViY2NjYmFgYGBfXl5cXlNMcXJkYWFgWVhZWVlZWF5eXk9cXV1eTE5iZm9wXmRkZGRkZGRkZGRkZGRkZENkZGQ2ODc2OTg3Nzc3Nzc2Nzg6ODw8P0tMSERDPTc3ODc2Nzg6VFJOYmNjY2JhYGBgYWJiX2JlcXN/b2NgYWFeWVlZXV5eXltbXFxdXD5UcHJ8d2pkZGRkZGRkZGRkZGRkZGRkZGQ2Nzk6ODk3NjY0NTc2NTY4Nzc9PEFDRj9EOTc3Njc3Nzc3ODg6UU1iYmNiX19gYGFhYWBfZ3OAeXxyYWFhYGBfX19eXltcXFxcXTY6bX6EhH1xZGRqZGRkZGRkZGRkZGRkZGRkZDc5Ojw7Ojc2ZGQ2NzU1ODg5Ojk6OTk3NzY2NzY3Nzc3Nzc3NzhKTWFhYGBfX2FhYWFhXF5ygIl9bWJSWWBgYF9dXFtcXFxcXTY4OXiGioeAcmRkZGRkZGRkZGRkZGRkZGRkZGQ2ODo8PDs2NWRkNzg2Nzg4ODg6ODg4ODk4ODg5OTg3ODg3NmQ2Nz5MYGFhYF9gYWFhYVdcc354gHVMS11dXV1dXFxcXFxcXDQ3OWaAiIp4gG1kZGRkZGRkZGRkZGRkZGRkZGQ0Njk5OTo5ODZkNTc3NTY4ODc2Njg4Nzg4Ojk4ODg4Nzg4OTg2NWQ1SFBhYWBfYGFhYWFeTnd/b4JLX15eXl1dXV1dXV1cTDRkNztzhImIe31kZGRkZGmFZGRkZGRkZGQ0NGRkNjc3ODk5OTk5NzY3NjU0Nzk5Nzc3NjY4OTk5Ojk4ODc3ODg3NjVkZDdNYGFgX11hYWBgX09PSkhfXl9fXl5eXV1dXV1aSTZkZDdHc36FhYB1ZGRkZGRkeHtkZGRkZGRGQj5kZDc4Ojo5ODc4OTg2Nzg3Nzc4OTc4Nzc3OTk4Nzg4Nzc3OD5BODo3ZGQ2OU5fX2BhYWBgYGBPSkdgX15fX19eXl1dV01JNjY2NzQ4TW10el1xVmRkZGRkZHWKZGRkZGRkbEpEOzo4OTk5Ojo3ODk4ODg5OTo6Ojk3Nzc2Nzg4NzY2Nzg4OFBXV0tPSD01NDVOXl9gYWFgYWBgTUhgYF9fX19KR0VAOTc2NjY3Nzg4PExhbGxoYWRkZGRkZGRxiGRkZGRkin5jSEFBOjk4OTo4Nzc4ODc5OTs8Ozo8PTw7ODg4ODY2NTc4OD5YXlxZUk1DNmRkNlVfYGBgYGFhYFpcYGBgX0w2ZGQ0NTVkNTc4ODc2Oz9cZm9jWWRkZGRkZGRkaohkemRkZGSGa0hAQDs2NjY5ODg3Nzc3OTo5ODg4Ozs7Ojs8PTs5Ozk4ODhAWl9gXVRKQjQ0NTdLX2BgYGFgYGBeYGBfYEo1ZGRkNTU1NTU2ODk4Oz5SgX56cF5kZGRkZGRkZGCFZGRkZGRkZFBAP0E6NTY3OjY1Nzc2ODo6Nzc4OTg5ODc5OTk3Nzo7OTg4PFhbXF1USDZkNTQ1Sl9gYGFhXV9gX19gX0w2NWQ1NzY2NTY2Njo8O0FJYW55enFrZGRkZGRkZGRkgWRkZGRkZGRBQEA/N2Q2ODk1ZDU2Njg5NzY3ODg4ODc3ODY2NzY4ODg3NjlDT1hUSkk1ZDU1ZDheX15eXl9fYGBgYFk3NzY3Nzc3NjY1NTY9Pj9BTmJ6eXJ4Z2RkZGRkZGRkZGSKZGRkZGRkPj4+ODc1Nzo4NmQ0Njc4ODc3NzY4Nzc3ODc3NjY2ODg5Njc4PD9JTUxENjU2NWQ1W15eXl5fX2BgYGFENzc3Nzg4ODc1NGRkO0BNU1FdVm9wfFZkZGRkZGRkZGRkc2RkZGRkZDk1NTc5ODc5ODZkNDY4ODg4NzU3ODc3ODk4NzU3Nzc3ODY3OTk6Pz8+OzRkNjVkN1deXl5fXl9gYGFfNzc3ODg3Nzk4NWRkOj49VlpWW1xeX2RkZGRkZGRkZGRkZGRkZGRkZGQ2ZDQ3Nzc4ODg4NTU2Nzg5OTY2NzY3ODg5OTk4ODg3Nzg3OkJQUktBODhkNDU1ZDVJXl5eX19fYGBgTDc1Njg4ODc7Ozg1ZDw9OlJXWWRkYFxkZGRkZGRkZGRkZGRkZF+HZGR0Pjo1NjY3Ojo3ODc3NzY2Nzg6ODg4OTg4OTk4Nzg3Nzc4OT9KVFVPS0Y4NDU2NjQ3Sl5eXl9cX19gYD43Njc4ODg4PEJAOENAPzpBTmRgYV5YZGRkZGRkZGRkZGRkZGRVanJ2Zko/OTg3OTg5Nzk4NjY2Nzc2OTw5Nzg3Nzg4NjY3NTY2ODg8RE9RS0xIODU1NzdkN0hdXl5eX19gYWA6Nzc3ODk3OD5MTUdQTT45SmReYExQZGRkZGRkZGRkZGRkZGRkZFxoaVRQZVg7OzY2NDU4NzU1Nzc4ODg4Nzk4Nzc4ODc2NjQ2NTc3ODk8PEZEQDc0ZDY2NThIXV1eXl9fYGFfNzY1NDU3ODlATU5NUE08P11iYF9PR2RkZGRkZGRkZGRkZGRkZGRKaHV7fn1uPTw2NWRkODk3Njc4Ojo5ODg6Ojg4OTg4ODg2ODc4Nzc2Njc7Ojc2ZDU2NjY5SV1dXl5fYGBhTDg3NjU2NTg6P0pNTkZCPmxpZ2FcTmRkZGRkZGRkZGRkZGRkZGRkPGh4gYWEfzo4NzY1NTo6ODc2Njg4NjY3ODg4ODg4OTk3ODk4ODc3Nzc2NjY3NTU2Njc4OUhdXV5eX19gYEs4ODY3NzY3OUFESkhFRHx6cmpiZGRkZGRkZGRkZGRkZGRkZGRkZGRhd4NxeINDODY2Nzg5Ojg5ODg4Nzc2NTY2Njc3Nzc3Njg3Nzc3NjY3Nzc3NjY1NjY3ODpIXFxdXVpeX19GNzc1ZGQ2NTY4P0VCd4GDgHhrZGRkZGRkZGRkZGRkZGRkZGRkZGRkZG5/foN+UD07Ojk4Oj9AQT5BQkI9ODc1Njg2NTU2ODk4Nzc3NjY2NjY2NjY2NTY3Nzc7SFxdXV1dXl9gQzY2NzZkNTQ1ZGQ1OH2BhIJwZ2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkb3t/enBRPDo7ODxAR0dDTlVTTkQ5Ojg3NWQ0Njc4ODg3NjU1NTU1NTU1NTU2Nzc2OkhcXV1dXV5gYEA2Njc1NWRkZGQ1TnN8gIJ+bmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZDZsYU87ODo9P0hJQ1FZXVRORUhGOjY1NTY2Nzc3NjU1NTU1NjY1NTU1NjY2NztHXF1dXl1eYGBDNzY1Njg0ZGRkQFRudXt4UlVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkQldPWFxhWkZHSU5YhVxaUklIRj84NzU2Nzc3NzY2NjY1NjY2NjU1NTY2NjhDRlxdXV1dX19fSzY2Nzc3NTRkUWRkYmtwb1FkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ/VGtwcmpIQkVfimRaWEZLSUM2Nzc1Njc2NjY2NjY2NTY2NjY1NTU2Njc5R1lbXFxdWF1dXVo2NjY3Nzc4QmNrbGZjZV1CZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFRtdHdEPD1kfGRHREZFQDw2NTU1NjU2NTY2NjY2NTY3Nzc2NjY2Njc3N0ZaW1xdXV1dXV1dNjU2Nzg7PElja2xmY1tPZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZnJ6UFBlZ2RZQEA+PThkZGRkNDU1NjY3NTY2Nzc4OTk4NzY2Njc3NjVGW1xcXl5dXV1dXElkNDY5PT89VmNkZ25fTmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEtxfXdYaVBnc3JsRDg3ZGRkNTU1NjY2NWQ1Nzc3ODk4Nzc2NjY2NzU5RFtbXF1dXF1dXFxaR2Q0ODw+OFVUYWhnZj1kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkXXp4amhPeoKDdEM5NzRkZGRkNDY3NTU0NDY1Njc3NzY1NjU1Njc3O0RaW1tcXFxcXFxbW0pIOTk/RV1RTE1ZTkVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRqdnh1bH6KjIg8PDk3NGRkNDU1NjU0NDU1NTY3ODk2NjY0NTY3NkZGW1tbXFxcXFxbXFtbSkpKSllnZlZNTWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHV7eHJpjGSNgT05NzVkZDQ1NjU0ZGRkNTY3Nzk5NzY2ZDU2NjVGWltbW1xcXFxcW1tbW1tLS1BodGpjTWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkdnmBhomNjX9AOjZkZDU2NTU3ZGRkZGQ1Nzk4NzY3Njc2NjY8RlpaW1tbW1tcXFtbW1tbW1hbZW11a2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR7g4eAdYh+ZVVGZGQ1NTU0ZGRkNjU1NTY3Nzc3NzU3NjU6RkZXWltbW1tbW1tbW1taW1paWltlZVdkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHKDjIuFeWlaSTc2NjY1ZGRkNElUVVE4NjY3Nzc2NTVkPUZGWlpaWltbWltbW1tbW1taWltbWllkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR+fXVsYU9LOzk4NjZbYWNcX2JhXldCNjc2NzY0ZEZGSVpaWlpbW1tbW1taW1paWVpaW1tkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRQUlNOSUs+cHBqZGRnaGhmW0M2Nzg1ZERHR1hZWlpaW1tbW1taWlpaWlhaWlpaZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFRXTlVrdXN8dGGKZGtmaWBFODc5N0ZHSElYWVlZWVlbW1taWlpaWlpaWVpaZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRKV1habXR4hX9kZGZmal5APjw4OkpITFBTWFhZWVlXWltaWlpaWlpZWllkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZDdZXm90gnlkbnN3dW5fQEFASUpKTV90b2FXWFhYWVlaWlpaWVlZWFlYZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZElPbHV8aWxyenp1ZV1UR0pJSlNrdHhtVlZXWFlZWlpZWVlYWFhUZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRIS1pncXh5cGhhS0tLS01aaGxscFZWWFhYWVlZWVhYV1RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkRktMVmRrY29VVVhZWFhYWFdXVTlkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkSE9kSU1YWFdXVldVZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZA==","ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRQVFRUVFRUVFNkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkU1RUg4WGhoWFhFRUVFRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVFRUVYKEhISFhISFhVRUVFRSZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVFRXW1t9g4ODhIODhIWFg1ZVVFRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVFRbW1tcW1xcW1xcXIOFhYZlXVtgZmVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVVRbW1tcXFtcXFxcXFtbW4SHh2JjZmZkZWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVFVZW1xcXFxbXFxcXFxbW1tbh4hzfINkZHFkXGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVFpcXFxcXFxcXFxcW1tcXFxcXHV5eIuJZHNxfGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVFlbXFxbXFxcW1xcXFxcXFxcXF1dYn5kZGR5amZsbGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFJSVFRcW1xcXFxcXFxcXFxcXFxcXFxdW2J3hYiGfGZmbG1sZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUf1VXXFxcXFxcXF1dXF1dXV1dXV1cXVtiZG5udXNmZmlsamtrZ2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUgYODXV1dXV1dXV1dXV1dXV1dXV1dXV5dYX1xZmZmZWVmZmlqa2ttbmlkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRPVIOEhHtdXV1dXV1dXV1eXF1dXV1dXV1eXmBueGZsZmZmZWZmaWpqbW5uZ2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkU4CCg4NdXV1cXV1eXV5eXl1eXl5eXl1eXl5gZG5lZWZmZmZnbHZ4dG1sbWlhYGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkUFSCgoJeXV1dXlteXl5eXl5eXl5eXl5eXl5eYGNkZWVmaGZncopkZGRkhm9hYmJiYWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFRUg4ODXl5eXl5dXl5eXl5fXl5eXV5eXl5eX2FkZGVmZnBmaIxkZGRkZGSIa2BhYWJlZWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVYODgl9eXl9fXl5eXl9fX15eXl5eXl9fX19iZGVlZmxwZm5kZGRkZGRkjWtjaXBjZWlnZWJkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRTVFiDg35fX19dXV9fX19cXl9dX19fX19fX19dYmRlZmt4em55ZGRkZGRkZIdnZHJ1bXyAfnpyZmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVVdcg4NfX19fX19fX19fX19gYF9gX19fX19gX2NkZWVncHRwemRkZGRkZGR/bWVpbGuAgYKAZGR8YmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRMVlpfX4ODgV9fX19fX19fX19gYGBeYGBgYGBgYGBjZGVmZmd+g4FkZGRkZGSIbG9pd3lte36AZGRxdWZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVl1wcWOCg4NgYGBfX2BgYGBgYGBgYGBgYGBgYGBgYmVlZmZofYODhGRkZGRkeGhnZm1yanqBgXxsbWhnaWlpZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRka2p/hoSAfYSEYWBgYGBgYGBgYGBgYWFfYGBgYGFhYWJlZWZmZnF1b3aDZGRkfWdmZmZpdXhwbnZwcGhoa3p7dGlnZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZG1xh2SOioGFhHtgYGBgYGBgYGFgYWFhXmBhYWFhYWBhZWVmZmZnZ3F3cH+DcWdnZmZmeIlkh3lraXBqaHyLZId4Z2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHBvdYdkZIp9bXxiYWBgYWFhYWFgYGFhYWBcYWFhYWFhYGVlZmZngHNtbWxmZmdnZmZnZ3tkZIuCa2p5amuFZGRkhXNkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGdxcnKDh4mDcmVjYmJgYWFhYWFhYWFhYWFhYWFhYWJiYmFkZmZnhYmGhHFmZmZmZmdnZ2d1ZGSKgmt3fXp0hYpkZGR+ZWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRucnp0eX9/dH14ZWRjY2FhYWFhYWFhYWFhYWFiYmJiYmJiYmVmZ4qGhoZvZmZnZmZnZ2eCZGRki3lndXx3cIOGi2SNd2VkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRtcXJ0c3Jyb2p8eWV7dWVsZGJiYmFgX2FhYWFiYmJiYmJiYl9kZn2Gg4OEZmZmZmZmZmZnZGRkdHZrZ2doaWqBhY2JfmdmWWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkcXJzdHN3b21pZ2VleHR2enVkZGRkY2JiYmJiYmJiYmJiYmJjY2Rle4SDfWZmZmdmZmZmZ2RkeGdnZ2dnaGdoan9/eGRlYlRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkb3J6d3VzendpZmRjZGRldHt3aWVlZWRkYWJiYmNjY2NjY2JjY2RiYmVmdWdmZmZnZ2dnZ2tzdGdnZ2dnZmVkZWVmaG5mY15cXF1kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkaG9yc3h8cWxmYl9dXV9iY2NpZ2ZmZmVqbGhiYmNjY15iY2NjYmNkZGRiZWZmZmZmZ2d3hYh6fmdmZ2ZmZWdnZ2dnZmZoZ2ZlYl1dWGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhucXNxb2lqa2pqaWddXFxhY2RkiYtwgX96bGBjY2RkZGRkZGRkZGRkY2BlZ2ZmZ2dvjIuLfWhnZ2dlZ2dnZ2dnZ2dlZ2hnZmVjXV1kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRla25tbW9ubWxra2pqaWhoZV1iZGRucYOAem9jZGRkZGRkZGRkY2VlZWVlZGVmZ2Znc4mLi3lnZ2dkZ2dnZ2dnZ2dnZmRoZ2dmZF5dZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZWdocXBwb25tbGxramppaWhoZ2RgY2V7fnhsZGJlZWVjZGRkZGRlZWVlZWVkZWZmZ2d+iYh4ZmZhZ2dnZ2dnZ2dnZ2dnZmdnZmReXVxkZGRkZGRkZGRkZGRkZGRkZGRkZGReZGdzc3JxcXBvb25tbGxrampqaWlpaWhfZWhmbHFiZGRkZGVkZGVlZGVlZWVlZWNmbnNnaHR4aWVmZmdnZ2dnZ2dnZ2dnZ2dnZ2eAeFxaZGRkZGRkZGRkZGRkZGRkZGRkZGRkY2R0dXRzc3JxamhoaGlpbGxra2tramtra2hhZWZzZWFkZGRlZWVlZWVlZWVmZmZiZmdwdGhnZ2RnZ2dmZ2dnZ2dnZ2dnZ2dnZmd/d3ZcXWRkZGRkZGRkZGRkZGRkZGRkZGRkX2B3eHR0dHNsbm9vb21tbGpoZ2tsbGxsbGxsbGNkb2ZjZWVlZWVlZWVkZWVlZWZmZmNndnhyZmRmZ2dnZ2ZmZ2dnZ2ZnZ2dnZ2VnZ2ZjXl1kZGRkZGRkZGRkZGRkZGRkZGRkZGBgeXh1dHFzdHR0dHNycHNybmxta2hsbW1sbW1sa2RnZmRlZWVlZWVlZWNmZmVmZmZmZXR2aGRnZ2dnZ2dmZmZmZ2VnZ2dnZ2ZmZmdlY2BfXWRkZGRkZGRkZGRkZGRkZGRkZF9genp1dXN3eXp7e3iIdHN4eHl2dHFwdGtsbm5tbW1tZmdjZmZmZmZmZmZmZmZmZmZmZmNnZ2ZmZ2dnaGdnZ2ZmZmdnZ2ZnZ2dnZ2VnZWRhYV9kZGRkZGRkZGRkZGRkZGRkZGRgeHp1dXV5e3xkfX18iXyEhoKMioh+fHt2cGxvbm5ubW1mZWZmZmZmZmZmZmZmZmdnZmZkZ2hlZ2dnZ2hnZ2dnZWhnZ2dnZWdnZ2dlZ2d2YGFkZGRkZGRkZGRkZGRkZGRkZGRfYHt5dnV7fmRkZIV+fYaNZGRkZGRkZGRkhYR9bmxvb29ubmdjZmZmZmZmZmdnZ2dnZ2ZmZWZtZGdnZ2dnZ2dnZGdnZ2dnZ2dnZ2dnZWdwcWJiYGRkZGRkZGRkZGRkZGRkZGRkYHt7d3Z6foCAZIKKiGRkZGRkZGRkZGRkZGRkiX6Gf29wcG5uZmBmZmZmZWVmZ2dnZ2dnZ2dqdGVnZ2dnZ2dmZ2dnZ2dnZ2dnZ2dnZ2Vnb3FqY2RkZGRkZGRkZGRkZGRkZGRkYGB8eHd2fohkZGSOZGRkZGRkZGRkZGRkZGRkZGRkjYpwbnBwb25lZ2ZmZ2ZnZmZnZWZnZ2dnZWtmZ2dnZ2dlZmdnZ2dnZ2dnZ2dnZ2dmcoJ+Z2JkZGRkZGRkZGRkZGRkZGRkZGF7fHd2fIBkZIGIZGRkZGRkZGRkZGRkZGRkZGRkZGSMgnFucG9vb2dnZ2dnZ2ZmZ2dmZ2dnZ2RnZmdnZ2dnaGdnZ2dmZ2dnZ2dnZ2dnZXeCgmhhYWRkZGRkZGRkZGRkZGRkZF9hfXx3d39kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZH91dG1wb29uaGdoaGdnZ2dnZ2dnaGdkZ2dlZ2dnZ2dnZ2dnZmdnZ2hnZ2hnZ2N0gX5pYmJkZGRkZGRkZGRkZGRkZGRhYXx3d3xkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkenRsb3BubmdnaGhnZ2dnZ2dlaGdnZmdnZmVnZ2dnZ2dnZ2dmZ2dnZ2dnZ2dlZWhsZGJiZGRkZGRkZGRkZGRkZGRkYmJ8d3dkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIZybWtwb25uZ2hnZ2dnZ2dnaGhnZ2hlZ2dnZ2dnZ2dnZ2dnZmVnZ2dnZ2dnZ2VmZ2RiYmRkZGRkZGRkZGRkZGRkZGN5fHh5gWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSJcm9taW9vb2lnZ2dnZ2dnZ2doaGhoZWdnZ2dnZ2dnZ2dnZ2doZ2dnZ2dnZ2dlZ29kY2NeZGRkZGRkZGRkZGRkZGRkeHt4fWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkjX1xdWlvb29vZ2dnZ2doaGdnaGhoaGdnZ2VnZ2dnZ2dnZ2dnZ2dnZmdnZ2dnZWd1ZGRlYWRkZGRkZGRkZGRkZGReZGV5eGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZI18cnd2bG9vb2hoZ2dnaGhoaGhoaGhnZ2dlZ2dnZ2dnZ2doZ2dnZmdnZ2dnZmRnbmNlZWRkZGRkZGRkZGRkZGRkZHN2eXeAZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkdnNxb2twcG9tZ2dnZ2hoZ2hoaGhoZ2VnZ2doZ2dnZ2NnZ2dnZ2ZnZ2dnZ2dlZ3VyZGRkZGRkZGRkZGRkZGRkZHJ2dnZ4ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIJ+b29ubmVnZ2dnZGdoaGhoaGdjZ2dkZ2dnZ2hoZWZmZ2ZjZ2dnZ2dnZmdyb2RkZGRkZGRkZGRkZGRkZGR0dnZ2emRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSLZGSEgXBvb25kaGhoZ2dmZ2dnZ2hoaGdoZ2VlZ2dnZ2dmZmdnZ2dnZ2dnZmhnZGJjYltkZGRkZGRkZGRkZGRkdHZ2dnxkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkg3V4g39ub29uY2hoZ2doaGhoaGhoaGhlZ2dnZWhoaGdnZmdnZ2dnZ2hnZ2doZmRiY2FgZGRkZGRkZGRkZGRkZHR1dnV9ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHZycHlzbW9ubmVoaGdoaGhoaGdoaGhoZWdnZ2VnZ2hlZ2dnZ2dnZ2dnZ2VnaGZkYmJgX2RkZGRkZGRkZGRkZGR1dXZ2ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRzZGRkZGdubW1nZ2hnaGhoaGhnZ2hoZ2dmZ2dkZ2dnZ2doZ2dnZ2dnaGdoaGdmZWRiX2BkZGRkZGRkZGRkZGRkdXZ3d2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR6ZGSDZGRtbm1tZ2RmZ2doZ2dnZ2dnZ2dnZWdnZ2ZnZ2dnaGhnZ2dnZ2VoaGhnZ2ZlZGBhZGRkZGRkZGRkZGRkZHZ2d3hkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkd2RkhomKgG1tbHFzZ2hoaGdnZ2dnaGdnZ2RmZmdlZ2dnZ2dnZ2dnZ2dnaGdoZ2dnZmZhYGRkZGRkZGRkZGRkZGR1d3d4fWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIuNZIptbGxoZWhoaGhnZ2dnZ2dnZ2diZWZnZmZnZ2dnZ2dnZ2dnaGhnZ2ZuaXp+YWBkZGRkZGRkZGRkZGRkbnd3dn5kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGSJjmSMbWxsaGVoaGdnZmdnZ2dmZ2dmZmJmZ2dmZmZnZ2dnZ2ZnaGloaGZxdHJ6eGFgZGRkZGRkZGRkZGRkZGR1enqBZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZIxkiIaFbmxsbGhnZ2hoZ2dmZ2dnZ2VjZ2ZmY2ZnZ2dmZWZmZmdoaWloZ2dmc3R6gmdjYGRkZGRkZGRkZGRkZGRkeXt7fWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRxcGhob25sbGtoaGRoaGdoZ2dnZ2ZmZWZmZmFlZ2dnaGhoaWlpaWloaGZma3SGiYSBZGBkZGRkZGRkZGRkZGRkZHp7e3xkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRzc3Ntb29tbGxocXVuYmdnZ2dnZ2ZmZmZmZWVkZGZmZ2hpcndzbWlogIplZWhzgIODf3ZkZGRkZGRkZGRkZGRkZGR6e3x7ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkcnJycnBvbWtsaGhyZmJnZ2dnZmZmZmZlZWVkZGFlZmZnhGRkZImMiIV8ZG1pZoWEg4dnZGRkZGRkZGRkZGRkZGRke3x9fGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHJycnJvbm1saWloZ2djZ2ZmZmZmZWVlZWVkZGRiY3B2Zo1kZGSLh45kjHFycm10cXpnZGRkZGRkZGRkZGRkZGRkZHx9f31kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRycnJxb21tbGloaGdmZWZmZmZmZWVlZWVkZGRjXV5weG1kZGRkjYZkbWNxc3JzdHBmZ2RkZGRkZGRkZGRkZGRkZGR+f4B8ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkc3Jyb29tbGlpaGhnZ2ZlZWZmZWVlZGRkX2NjYmJiX2pwZGRkZGSCZmNiYWJicnVwZ2dkZGRkZGRkZGRkZGRkZGRkfX5/fIxkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkcnJxb29ubWtpaGhoZ2doZWVlZWVlZGRjZGNjYmJiYWFha4pkZGSMfWViYmFgYGFvamdnZGRkZGRkZGRkZGRkZGRkZG14fXiNZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHppcG9ubW1qaWhoZ2dmeHRlZWVlZGRkY2NjYmJiYWFgX2JwfoR+emhlYmFhYF9wc3NyZGRkZGRkZGRkZGRkZGRkZGRkZmp1fGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR9cG9vbm5qamlpaGdnZ2hmZGVkZGRkY2FjYmJiYWFgYGBdYmVsZ25lZGJhYGRfc3R0c3BkZGRkZGRkZGRkZGRkZGRkZGdodXlkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHiFiHBvb25ramppaGhoaHaIi21jZGRkZGNjYmJiYWFgYF9fXl5tbW5tYmJhX2hoYXd2dHNxZGRkZGRkZGRkZGRkZGRkZGRoaXN4f2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZI5zfXBvb25ua2pqaWhoa4tkZGSDZGRjY2NjYmJhYWFgYF9fXl5cXWBwbV9fX15lZ2J5d3Z0cGRkZGRkZGRkZGRkZGRkZGRkaGlvdXuBZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkbYBxcG9ua2pzbmlsaIZkZGRkjWNjY2NjY2JhYWBgYF9fX15eXVtdXl5eXl1daGFfeXl3dXNkZGRkZGRkZGRkZGRkZGRkZGRoaXh3fYVkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHFqcHBvbmpqcWlwbmpkZGRkZGRlY2NjYmJiYGBgYF9fXl5eXl1dW11dXVxcb3RxYXx7eXZyZGRkZGRkZGRkZGRkZGRkZGRkZGJ5eXh6foxkZGRkZGRkZGRkZGRkZGSAhmRkZGSAbW9vbm5paWhzdnKAZGRkZGR+ZmFiYmJhYWBgYF9fXl5eXV1dXF1aXFxcW210c2F9e3p2ZGRkZGRkZGRkZGRkZGRkZGRkZGRkd3p5eHl7imSCiYCBiGRkZGRkhot4dXWMZGRkb21vbm1saGhoZ2htgGRkZGRka2ZiYmJgYWBgX19fXl5dXVxdXFxcVVlbW1paaGJrb25kTEZkZGRkZGRkZGRkZGRkZGRkZGRkZGR2fHx7fX+Af314eYGBf4KCf315fnRvcG9ra2trb21tbGdnZ2dnaX2NjmRkhWdmZFthYWFgX19eXl5dXV1bW1lbW1tbV1laWVtrd3h0aE1HZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGdrfoB+fn18eHh9f32CgGRkZISEcXJvaWxraW5tbGtmZWVmZ36Gf4KFf2tlZmVgYGBgX19fXl5dXFxcXFxbW1taWlpVWH14c3l4dWxLSGRkZGRkZGRkZGRkZGRkZGRkZGRkZF1lZG+EhIODgXt5eX19gX9kZGSFg3Fxbm9vbmptbGtqZWVlZX+KioSHZWVlZWVleINgX19eXlhcXVxcXFxbW1taWllZWXlqb3Z4eXVjS0lkZGRkZGRkZGRkZGRkZGRkZGRkZGRkYWFiYmJie2h9enl3d318gXh1cm5wcXFxcG9rbGtpaWZkZWaJi4OEg3Jvb2Vkhop2X19eXV1cXFxcXFtbW1paWllZWVlZV193enl0ZGNKZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGREYmJiYF1jan16eHd2dXRzc3NzcnJycnNuamtqaWhnY2Rmf4eBhH5kb3FiX3eNfl9eXl1cXFxcXFtbW1paWlpZWVlYWFZWcXh0anBqVmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRiX1xcXmN+fXl4eHd3dnV1dXRzcoSFfGhlamlmZ2ZhY2mBg4F2Yl9dYWFhfWBdXl1cXFxcXFtbW1paWVlZWVhYWFhTVVpmX3Fqal5kZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFJVXXx9e3h4eHh3dnZ1c3ODhYBneYtoZmVlZF5edWByYWJhYWJhYGBgYF5aXFxbW1tbWlpaWVlZWFhYWFhWV1ZWVlRoZmdLZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFxcfH19fn5+eHd3dnV1eH1wZYiFZ2ZlZGRjY2NiYmJiYWFhYGBgX19fWVxbW1tbWlpaWVlYWFhYWFhWV1dWV1ZWVlhGZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkWVlYV3t9fn5+eXd6endiYWZxaWVlZWRjY2JiYmJiYmFhYGBgX19eXl1bWlpaWlpZWVlYWFhYV1dTVldXV1dWVldWPmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRVVlVSUE9SdFZ8fHZeX15gYWFhYGRkYmNiYWFhYWFhYWBfX19fXl1dV1paWlpaWVlYWFhWVldXV1dWVlZWV1dXV0lkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkTExLTVBRU1VXWlxbW1xfYGFgX2FiYWBgYGBhYFlYWFdWV11ybldYWllZWVlYWFhYVFdXV1dXVlZWV1dXV1c8ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRJS01RUFFSVF5dXFxcXFtaWltbW1xdXl1cXFtZWVdXVldgdWx0WFhZWVlYWFhXV1dXV1dXV1dXV1dXV1ZXOWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRLUlJRUlJjYmBdXV1cXFxcXFxcXF1dXFtaYWptamRbe2VucXJVWFhYWFdXVldXV1ZWV1dXV1dXV1dWOGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZE1TUk5OUGNiYWJfXV1dXV1dUlZlZ2dmZXR8enNtaGBnbm5xZlRXV1dXVVNXV1dWVldWV1dXV1dXV2RkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkSElKSmBjY2NfYWJhTFBUZmhoZ3F9goJ8dG9eVXBwcldbVlZVVlZXVldXVlZXVlVXV1ZXV1ZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ6Oz0/QUNERkpRZGlpaWZseYKEgn5xVlNpaldXWFdUVldXVlZXVlZXV1dXV1ZWV1ZWZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZDc7Oz5AQUNNUFFkZ2JdY2l/hoSCaVBQUlJUU1VXVFZXVlZWV1dXU1dXV1dXV1dVOWRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGQ/QUJEPE5OTk5QUVtiboSDfGFMTF9UT19nW0xXV1dXVldWV1dXV1dXV1dXVmRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEhNTGRPVGBucGZNSU97bFlpZmVQV1dXV1dXV1dXV1dXV1dXV1ZkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZD1NTkxLSUZ0W2RqaWZmUlZXV1dXV1dXV1ZXV1ZWVldkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRLS0hFV19cV1xkZVZXV1dXV1dWV1dVVlZWVlZVZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEpJRkVHRkdIUE5XV1dXVlZWVldXVlZWVlZVZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRER0RHSEtMV1dXV1ZWVlZXV1ZWVlZQZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZEZLNjtUV1dWZFFXVlZkNjVkZGRkZGRkZGRkZGRkZGRkZA=="],cx="////////////////////////////////////////////////////////////////////////////////////5///////////////////////////////+Af///////////////////////////////AB//////////////////////////////+AAf//////////////////////////////AAH9/////////////////////////////gAAAAf///////////////////////////AAAAAAf/////////////////////////4AAAAAAAf////////////////////////wAAAAAAAB////////////////////////gAAAAAAAAP///////////////////////AAAAAAAAAB///////////////////////AAAAAAAAAAP//////////////////////gAAAAAAAAAD//////////////////////gAAAAAAAAAAB/////////////////////wAAAAAAAAAAAP///////////////////+AAAAAAAAAAAAD///////////////////AAAAAAAAAAAAAAf//////////////////wAAAAAAAAAAAAAD//////////////////4AAAAAAAAAAAAAAP/////////////////wAAAAAAAAAAAAAAD/////////////////gAAAAAAAAAAAAAADv////////////////AAAAAAAAAAAAAAAA4////////////////AAAAAAAAAAAAAAAOOP///////////////gADgAAAAAAAAAAADuD///////////////gAA4AAAAAAAAAAAD/g///////////////wAAOAAAAAAAAAAAA/4AB/////////////4AAAAAAAAAAAAAAAP8AAP////////////8AAAAAAAAAAAAAAAAfAAB////////////+AAAAAAAAAAAAAAAABwAAH////////////AAAAAAAAAAAAAAAAAAAAA////////////gAAAAAAAAAAAAAAAAAAAAD///////////gAAAAAAAAAAAAf//wAAAAAH//////////wAAAAAAAAAAAA////4AAAAA//////////8AAAAAAAAAAAA/////wAAAAP//////////AAAAAAAAAAAA//////AAAAB//////////AAAAAAAAAAAAf/////+AAAAf/////////gAAAAAAAAAAAH//////4AAAD/////////wAAAAAAAAAAAB///////gAAA/////////gAAAAAOAAAAAA///////+AAAH////////4OAAAADgAAAAAP///////4AAA////////+DgA4AA4AAAAAH////////gAAP////////A4AOAAAAAAAAB////////+AAAf///////gAADgAAAAAAAAf////////wAAH///////wAAAAAAAAAAAAP/////////AAB///////8AAAAAAAAAAAAD/////////8AAP//////+AAAAAAAAAAAAB//////////gAB///////gABwAAAAAAAAAf/////////8AAP//////gAAcAAAAA/AAAH//////////AAD//////gAAHAAAAA/4AAD//////////wAAP/////4AAAAAAAA//AAA//////////8AAB/////8AAAAAAAA//8AAP/////////8AAA/////+AAAAAAAAf//gAD/////////+AAAP/////AAAAAAAAP//8AA//////////gAAD/////gAfAAAAAH///AAP/////////8AAAP////wD//AAAAD///wAD//////////AAAD////8D//8AAAB///8AA//////////wAAA////+B///wAAA////AAf/////////4AAAD////g///+AAAf///wAH/////////+AAAA////wf///wAAP///8AB//////////AAA4H///8H///+AAH////AAf/////////wAAOA////D////gAD////wAH/////////4AADwH///g////4AA////8AB/////////4AAAcA///4f////AAf////AAf////////8AAAHAP//8P////wAP////wAH/////////AAAAAB//+D////8AD////8AB/////////AAAAAAf/+B/////AB/////AAf////////gAAAAAH//gf////wAf////wAH////////4AAAAAB//wH////8AH////8AB////////4AAAAAAP/gB/////AD/////AAf///////8AAAAAAH/4A//5//wA/////wAH///////+AAAAAAB//AP/4f/8Af////8AB////////gAAAAAA//wD/8H/+AH/////AAf///////AAAAAAAP/8A/+A//gB/////wAH///////gAAAAAAD//AP/gP/wA/////8AB///////AAAAAAAAf/wD/4H/8AP/////AAP//////gAAAAAAAH/4B/+B/+AD/////wAD//////wAAAAAAAB/+Af4Af/gB/////8AA//////8AAAAAAAAf/AH+AH/4Af/////AAP/////8AAAAAAAAH/wB/AB/8AH/////wAB//////AAAAAAAAB/4APwAf/AD/////8AAf/////wAAAAAAAAf+AD8AH/wA//////AAH/////4AAAAAAAAH/gA/gAf4Af/////wAA/////+AAAAAAAAB/4AH8AAeAH/////8AAP/////gAAAAAAAAB+AAPAAHAD//////AAB/////+AAAAAAAAA/gABwABwA//////wAAf/////gAAAAAAAAP4AAAAAcAf/////8AAD/////4AAAAAAAAD+AAAADgAP//////AAA/////8AAAAAAAAA/AAAAA4AH//////wAAH/////AAAAAAAAAPwAAAAOAH//////+AAA////+AAAAAAAAAB8AAHAAAD///////gAAH////AAAAAAAAAAfAABwAAD///////4AAAf///wAAAAAAAAADwAAcAAH///////+AAAH///4AAAAAAAAAA8AAAAAB////////wAAA////AAAAAAAAAAPAAAAAAf///////8AAAD///4AAAAAAAAABwAAAAAH////////AAAAP///AAAAAAAAAA8AAAAAAf///////4AAAB///4AAAAAAAAAPAAAAAAH///////+AAAAP//+AAAAAAAAADwAAAHAB////////wAAAA//zgAAAAAAAAA+AAABwAf///////8AAAAH/wAAAAAAAAAAPgAAAcAP////////gAAAA/8AAAAAAAAAAH4AAAAAH////////8AAAAD/AAAAAAAAAAB+AAAAAH/////////gAAAAfwBwAAAAAAAAf4AAAB//////////4AAAAD8AcAAAAAADgD+AAAA///////////gAAAAfgHAAAAAAB4A/gAAAP//////////8AAAAD8AAAAAAAAeAfwAAAD///////////gAAAAfAAAAAAAAPgH+AAAA///////////8AAAADwAAAAAAADwB/gAAAP///////////wAAAAcAAAAAAAB8A/4AAAH////////////AAAAHAAAAAAAA/AP+AAAP////////////4AAAAAAAAAAAAPwD/gAAD/////////////gAAAAAAAAAAAH8A/8AAA/////////////8AAAAAAAAAAAD+AP/AAAf/////////////wAAAAAAAAAAB/gB/wAAH/////////////+AAAAAAAAAAA/wA/4AAB//////////////wAAAAAAAAAAf8AP+AAA///////////////AAAAAAAAAAP/AD/4AAP//////////////4AAAAAAAAAH/wA/+4AD//////////////+AAAAAAAAAH/4Af/+Ac///////////////wAAAAAAAAH/+AH//gHv//////////////+AAAAAAAAD//AD//wB////////////////wAAAAAAAD//wA//wAf///////////////8AAAAAAAP//4AP/+AAf///////////////gAAAAAP///+AH//gAH///////////////4AAAAAf////gB//4AA////////////////AAAAAf////4Af/+AAH///////////+H//wAAAAf////+Af//gAA////////////gP/8AAAAP/////AH//4AAP///////////wD//gAAAH/////wB//+AAD///////////8B//4AAAD/////8A///gAB////////////Af/+AAAB//////AP//8AAf///////////8P//gAAA//////gD///AAH////////////j//8AAAf/////wA///4AB////////////////AAAH/////+AH///AA////////////////wAAD//////gD///wAP///////////////8AAA//////45////wD////////////////AAAP/////8P////8A////////////////wAAH//////D/////AP///////////////+AAB//////wH////+f////////////n///gAAf/////8D/////v////////////x///4AAP//////A//////////////////8f//+AAD//////gf////5/////////////n///gAA//////wH////+ff///////////////4AAP/////wB/////wf///////////////+AAD/////4A/////+P7///////////////gAB/////8Af/////j8f//////////////4AAf/////AP/////4/H//////////////+AAH/////gP//////AB///////////////gAB/////wH//////wAf//////////////4AAf////4D//////+AH//////////////+AAH////8B///////wB///////////////AAB////8Af//////+Af//////////////wAAf///+AP///////gH//////////////8AAH////AD///////+B///////////////AAB////wB////////wD//////////////wAAf///4Af////////8//////////////8AAH///8AP/////////n//////////////AAB////AH/////////4f/////////////wAAf///gB//////////Dz////////////8AAH///AA//////////8AP////////////AAB///gAP//////////Af/f//////////gAAP//wAP//////////4H/v//////////4AAD//8AD//////////+B/j//////////+AAA///AA///////////wfz///////////gAAH//wAP//////////+D5///////////4AAB//+AD///////////g9///////////+AAAP//gB///////////8P/D//////////AAAB//4D////////////h/gf/////////wAAAf/8A////////////8D4H/////////8AAAB/+Af////////////g+B//////////AAAAP/HH////////////8Pgf/////////gAAAAABz/////////////g4H/////////4AAAAAAd/////////////4AB/////////+AAAAAAA//////////////AAP/////////gAAAAAAf/////////////4AD/////////wAAAAAAP//////////////AA/////////8AAAAAAD//////////////4AP////////+AAAAAAB///////////////AAH////////gAAAAAA///////////////+AB////////wAAAAAAf///////////////8Af//+B///8AAAAAAH////////////////8D//+AH//+AAAAAAB//////////////////H/4AAf//AAAAAAA//////////////////4P+AAB//wAAAAAAP//////////////////APAAAP/4AAAAAAH//////////////////wHAAAP/8AAAAAAD//////////////////+BwAAP/+AAAAAAH///////////////////wcAAH/+AAAAAAB////////////////////OAAB//AAAAAAA////////////////////7gAAf/AAAAAAAf////////////////////+AAD/gAAAAAAP//////////////////////AAAAAAAAAAP//////////////////////4AAAAAAAAAH///////////////////////AAAAAAAAAH//////////////////////////4AAAAAH////////////////////////////jgAAH/////////////////////////////+AAH//////////////////////////////+D////////////////////////////////////////////8=",hx=["AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHBYMAAAAAAAAADAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABIWIyQtHx0aCQlBQT5AQDs7OQkIBwgGBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB0gIiYwMjIoJhtBRkdHSkpFRUNBDAwLCgkHBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACImSlNcXWNjWFc4Sk5OT2RkXV1GRC8cHBwXCwsIBwQDAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANZY2VlcHFybGxgSUtoamlqam5ubE1KLSclIyAQExMQDw8NBQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFCQpeXmlzdHV/f3t6bWplb3Byc35+f3BwZDo1LispIBMaHR8gHRkQAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIDExLixVdHaBgXeAgoGHh4d/cHF/goSEgIGBdG5rODIxLiccHyEjJCIeGw8EAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABxAuS01ZWUhaZnd4g4N7gISDh4eHf3V3gYKEhICBgYB/bTYyMTAqISQmKCgoIh8ZBwYEBQwMDQwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACCEwO2FiXl5ebW57e4KDfX6EhYaHh352eIGCgoKIiYmCgHZhMTAwKyQpLCwpKScjHA4MCgoOFRYWCQcCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABMtOFZjZGRkZW97fYKCgIJ9hIWDg4V6dnuHio2NiomJhYB2ck09MComKy4tKCcnIxwQDhAQISEXFxQUCgQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzOlVkZW1tbGZse32CgoOCgISEhIODfHl7h4mNjYqKhoV0dHBUUkxBJisuLCcoKCEZDxAQFCUkKSkXFA4FAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzNj9XZmdtbWxlbHF2eoCCgX+AhIWEfXt5e4KGjIuJiYeEfm5cXFpSRTIoKyonKCcfFw0QJSYmLy0rIyMPBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAtND5XXGdobWpqa2tvdnp/fn9+dn9/fXtud3qChIyLh4eFhX5ta2taV05FJSoqKCgiGxYLFiUnLS8tKyUlEA4FAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDs+V1xnaG5qa2traWpwcHR4eXp7enp6eHV4gYKCh4eAhoZ8bmxsaFlORyIjIycmHRgMDhcnLC0tKyolJRoPCgMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAATE7P0VcX2BtaG1oaF9geHp9fn+AgICAgH99e3eBgYaHgIOCbm5ycWpnTjwjIR0eHhQRCw4YJy0uKioqKhwcGQgFAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8zSktFWl9faWhvbmh2en1/gYOEhIWFhYSEgn98gYF9fn5tbW9rc3JpZk00IyEfIB8SEhAIGBknJCsqKiohHRAJCAYDAgAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGMkxOVVpdXmhoaGh4fH+ChIaHiImJiYmJiIaEgHx8eHhmbG9vbXFualdKOR4fICAfHx4QEBcjKiwoJyMjIRYODw0JCAcLDAwNAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACU5RVVZXUVZlZWV4fH+DhoiKi4yMjY2NjIuKh4SAe3Zxa2JtbWtuaWpeRhseHx0eHR8eEAkGISosKCYjIRcWDlljY2VlX10XEhQVEwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEw5OUFRWVlVWVl53fICDhomLjY6PkJCQkI+OjIqHg396dW9oaGdma2phXUMTHBweHiAgFRMJCRAgIiQlIR4VE25xdXZ2d3d3bWEXFxcAAAAAAAAAAAAAAAAAAAAAAAAAAA0WGiIkQU9RUlNVVlt2e3+DhomMjpCRkpKTkpKRkI+MiYaCfnlybFxiZmpoUEggFBMbHh4hIBMRCQkJFBYXGRkYZm50d3iHiH18e3dzaRgYDQAAAAAAAAAAAAAAAAAAAAAAAAAWHiQrKydGUlJXVlVzeX6ChomMj5GTk5SUlJSUk5KQjouIhIB7dW5lWl5bVEoqIR0QEh0dHBsPCwYFCAgPERUXWXF2eYiPkpSTk41+eXJmGRgAAAAAAAAAAAAAAAAAAAAAAAAAFx4pLS8wM1BRVlVbd3uAhIiLjpGTlJWVlpaVlZSTkY+NiYaCfXdwZ1NTUU0rKyEdGQ4PFQ0MAwYEBQYICBEVF3F1hZCVmJubm5iVkIl6dGQYBwAAAAAAAAAAAAAAAAAAAAAAABcoLy4wMDRFRkVQcXh9goaKjZCSlJaWl5eWlpWUk5KQjYqHg354cWk4KS0tKikgIh8DAwUEAwIDAwQGCAkOE2h3h5CXnp+io6OjnZaSiHhwEgsDAAAAAAAAAAAAAAAAAAAAAAAUKDA8Pj45Oz0/VHV6foOHi46RlJWXl5eXl5aWlZSTkY6Lh4N+eHFpXSAnLi0jICEeAwQEAgICAgMEBQcJDGNxeI2XnKGkpqmppKGalo57dWENCAAAAAAAAAAAAAAAAAAAAAAACS4xPj8/Oz09Qld1en+DiIyPkpWWmJiYmJiXlpWVk5GOi4eDfnhxaVwgJCwrIyEdDQMCAgIBAgIDAwQGCAtodHuRnqKlqKqrq6aknpaPhHdiDQsGAAAAAAAAAAAAAAAAAAAAASo/QUtMRkdHQUNYdnt/hIiMkJOVl5iZmpqamZiXlZORjouHg354cWlbHh8dHh8XDw0DBAIBAQECAgMEBQcHa3R8lp+kp6urrKuppqCakYR5agwMCwcAAAAAAAAAAAAAAAAAACQsP0FLTEpGRkFDWHZ7f4SIjJCelZeZmpubm5uZmJaUkY6Kh4J9d3BoLgsIFBYWEBAQCQMCAgEBAgIDBAUGB212hpWepaiqq6yrqaeimpGHeWsMDBAQDggAAAAAAAAAAAAAAAMuNDlBSkpJUExIQFZ2e3+EiJ2lp6aXmJqbnJybm5mWlJCNioaBfHZuZiUJBxIZGxsYGRcDAgIBAQICAgMEBQZtdoaVnaOnqaurqailopmPh3ZqDRASEhQSCgAAAAAAAAAAAAAFLjA6OkdHSE9MSD9Rcnt/hJqlp6iplpiam5ubm5uZlpSQjYmFgHp0bWQyMzMwJR0cHhoXDAICAQECAgMDBAUGbXaGkpyipqqqqqino5+Vi3p2VxARFxcVFQ8LAAAAAAAAAAAABi0wPkdJSEpKSEk/S1l6f46ZoKipqZWXmJmampuamZaTkIyIg354cWpfOzo5NzQuGx0aFw4DAgEBAgIDBAUFBl91fJGZnaSoqKempKKZk4h5dAwOFhgaGhcSEAoAAAAAAAAAAwYLMj9BQUNJSUhJPkRRXX6PmqClp6aYlZaXmJmZmZiWk5CLh4J7dW9mOzs7OTg0MCodGxoUBQIBAgIDAwQGBwcIdXiMkpefpKSko6CZlot6dnNhZmpqamNgFxMQAAAAAAAAAAMGDDI2QEdJSUhEQ0E/SVWKjJqfo6OhoJ+UlJWWlpeWlJGOiYR/eXNrOjktHyMuMjArHB0bEwUCAgIDBAQFBgYHB3N1fIqTlpydl5WVlY18eXNqbnB0dHRzcmpeEg4AAAAAAAACBQgmKzxFRkREQzw9PEJOio6Zm6GgoKGgkJGSkpOTkpGOioaBfHVrNSwsLB8XGSMrKiEaEwwCAQIDAwQEBQUGBgcHa3R4jI2Uk5OPjod2d3VtfIKFiIiIhH5ybhUeGxoMAAAAAAQJDhIvMTM5Ozs6OTguSVKNjpucnqGgoJORj46Ojo6MioaCfXItMC4tLCofGisqJCUgDw4LAgIDAwMEBQYGBgcHBwhidXeBgoWEgnVzcGlwfoSJjpGRjIuHdXJiIR4cGRIAAAAECQwcLjc7PDw7Ojk2KS82OIuQmpudn56VkpKIiYmIh4SACQkOKCkpKigjHR0rKx0fGwYGAQECAgMEBAUGBgcHCAgICQlvcHBvc3JvbAxucoWJkpWZmJaTjIVzbSgoJBoVFQAAAAAQIy43PT08Ozk4NyokIjOKjY6RkpqUlJGRhYKBfwoJCQkJDhccGRodHh4dHBcUBAYFAgEBAgMDBAUFBgYHBwgICQkJCgpaWgoLCwsMbYGHkpaYnJyYlZGJgW5eKCQkIxgWAAAAFSIsNT09PDk4ODcpIR8dFoWJkZKSk5GKg4ALCgoKCgkJCQkNDRkZHB4eHRwGAwMGBQIBAgMDBAQFBQYGBwgICAkJCQoKCgoLCwsLWHCBiZOXmpycmZeSioRwaiYkJCMaFwAAABUgKzU8PDk3ODc0KykeGRUeH3SJin5+DAsLCwoKCgoJCQkJAwQFBgQdHRoDBgMDAgIBAgIDAwQEBQUGBwcICAkJCQoKCgoLCwsLC1txgImTl5qbm5qXk4uEcWomJSEhExEAAAIUHikzOzs5ODc0KywqJhoUFR0gHxULDAwLCwsLCgoKCQkJCQUFBQQDBAQEBAMCAgICAgICAwMEBAUGBgcHCAgJCQkKCgoKCwsLCwtacX6IkpeZmpqZl5KKg3FkJCMhHRMRAAACEx0oMTk6OTgxLzAvLS4lGBIXFwwJCQwMCwsLCgoKCgoJCQkGBQUEBAMDAgIBAQECAgICAgMDBAQFBgYHCAkKCQoLCwsLXl8LCwsLDG50h4+Xl5iXlpOOiHVuXSAgIRsTEAAAAA4YJzAyNDczLy8wLy0uJBgLCAkJCQkMDAsLCwsKCgoKCgkHBgYFBAQDAwICAQEBAQICAgIDAwQEBQYHCAkJCgoKC3Byc3Rzc3NyaQxpc4CIjJSUk5KPiIJyaVkeHRwbEQIAAAAKFBojKy4tJCQvLi0tJiIQCAgICQkJCQsMCwsLCgoKCgoJBwYGBQQEAwICAgICAgEBAQICAwMEBQUGBwgJCgoKb3V3g4SHh4R2d3VtC250goiMjYmKh4FzcGEPGxoTBgMCAAACBgsRFRcVICcnMDAvLSIbDggICAgICAgICgsLCwoKCgoICAcGBQUEAwMCAgICAgICAQECAgMDBAUGBgcICAkKanN3iY2Oj5CPjot7dW1gbXR8gYSEgnV0cGIRDQoJBgQDAgAACw4OERIUExcnJy0tLSYiDQcHCAgICAgICAgJCQoKCgkJCQgHBgUFBAMDAgICAgEBAgECAgICAgQEBQcGBwgJXHR2jJCTl5iYmJGPioJ0Z2RwcXFxcW9vbV8UDAoJBwUDAgEAAA8REhwcFxcTFhcXFw8JBwcHBwcHBwgICAgICQoJCgkKCQgIBwYFBAQDAwICAgIBAgIBAgICAgMEBAQFBgcKCml1iY+Ym5ycnp2al46Gdm4LC2pqYGZmXVkQDQ0JCAUEAgEAABUXFx4fHxcXFBUUFBMLCQcHBwcHBwcHBwcICAgLCAkICQgHCAcGBQQEAwMCAgICAQICAQICAgMCAwQEBQYHCldud4yVmZ2fn5+enJqQi3lyYgsLCwsLDAwPDw4NCQYDAwIAAAAVFx8fHx8cGxUVFBMSDwYGBgYGBgcHBwcICAgHBwcHBgYGBgYHBQUEBAQDAwMCAgICAQIBAwECAgMDBAUGBwhgcoeNl5ufoKCgoJ+blo16dWIKCgoLCwsLDAwNDAYFAgAAAAAAFRYfHh4bHBsVFRMSEg8FBgYGBgYGBwcHCAcGBgYGBgUFBQUFBAQEBAMDAwMDAgICAgIBAQEBAgIDAwQEBQcIYnOHjpebn6ChoaCempaPhXZgCgoKCgsLCwsODgsGBgAAAAAADxUVHB0dHRobFBUUEhIPBgYGBgYGBgYGCAcGBQUFBQUFBAQEBAMDAwMCAgICAQECAQEBAQEBAQICAgMEBAUGCGJzgI6YnJ+foaGfnJqSjnp2YAoKCgoKCgoKDg4MBgYAAAAAAA0SFB8gHh0eFRMUFBIQBgYGBgUFBgYFBgYFBQQEBAQEBAMDAwMCAgICAgEBAQEAAAAAAAABAQEBAgIDAwQFBgYJcHmLkZydn5+fn5uYkI14cWAJCQkKCgoKCgoNBwYFAAAAAAAAAA8PFhYbGxQTDA4MBwUFBQUFBQUFBQcEBAQEAwMDAwMDAgICAgIBAQEBAQEAAAAAAAAAAAEBAQICAwMEBAYGCW51io+Vm5ubm5qZko+Fd24KCQkJCQkJCgoJCAYFBAAAAAAAAAALDRUVGhcTCAkICQYFBQUEBAQEBAQFAwMDAwMCAgICAgICAQEBAQEBAAAAAAAAAAAAAAABAQECAgMDAwQFBQUGbYKHj5KXl5eSkI6HeXVkCggICAkJCQkJDg4LCAAAAAAAAAAAAAcREhgWCQYJCAoIBQUFBAQDAwQEAwQEAgICAgICAQEBAQEBAQAAAAAAAAAAAAAAAAAAAQEBAQICAwMEBAQFBWhwgIeKi42MjIuFendoCAgHCAgICAgJCw4PDgkAAAAAAAAAAAAAAAYGAAADBAUIBgQEBAQDAwMDBQUDAwEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAABAQECAgIDAwMEBAQEaHJ0fn6BgX9+eHJnBwgHBwcHCAgICAoPEA0IAAAAAAAAAAAAAAAAAAkLDAMDBAQEBAMDAwICAQQEAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQICAgIDAwMDAwMDcHFvb3NxcGplBQcHBgYHBwcHCAgGCwsLAwAAAAAAAAAAAAAAAAsWFxYVFQoEAwMDAwICAgECAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQICAgICAgIDAwMDAwMDAwMEBAUFBgYGBgcHBwcGBgUFBAIAAAAAAAAAAAAAAAANFhcZGRcOAwMDAgICAgEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQECAgICAgICAgICAgMDAwQFBQUFBQYGBwcHBgYHBQMBAAAAAAAAAAAAAAAADhcXGRkXDwsDAgICAgEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAgICAgMEBAUFBQUGBgYGBgYGBwUCAQAAAAAAAAAAAAAAABAYGxsYFw8MAwICAgEBAQEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQICAwQEBAUFBQYGBgYGCwoHAgEAAAAAAAAAAAAAAAQREhsbHB0TDAMCAgEBAQAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAwMDBAQEBAUFBgYHDhMTCgEAAAAAAAAAAAAAAAAEChIYGhobEwkCAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQICAwMDBAQEBQUMDxoVGhkJAgAAAAAAAAAAAAAAAAkNFxkYGREJAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgMDAwQEBAQEDxAcHBsaDg0AAAAAAAAAAAAAAAAAAAsMDQ0FAgQDAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQICAwMDBAQEDA8XHBwbGQ8OAAAAAAAAAAAAAAAAAAAFDA8QEAwFBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAEAAAEBAgICAwMDAwwXHBwcGBYTBwAAAAAAAAAAAAAAAAAEDRIUFBQSDAYDAAAAAAAAAAAAAAAEBQUFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAABAQECAgICAwIMGBwdHBsVCwYAAAAAAAAAAAAAAAAABxEVFRQUExAGBQAAAAAAAAAAAAAGBg4ODgYFAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQICAgIHDBUcHRwVFAoAAAAAAAAAAAAAAAAAAAcSFhYUFBQRBgUCAAAAAAAAAAADDgsODhIRBwYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQAACAgNDhcVFQoGAAAAAAAAAAAAAAAAAAAHEhYVExQUEgYEAAAAAAAAAAAAAw4OExMTEg4HBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAABAQEAAAYGAQkKCwsGAQAAAAAAAAAAAAAAAAAABhEVFRQUFA4GBwIAAAAAAAAAAAINEBMUFxcOCAUAAAAAAAAAAAAAAAAAAAECAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgYHBwQGBgkLBgEAAAAAAAAAAAAAAAAAAAAKFRUUEw4ICwsAAAAAAAAAAAAACg4RFRgYDwgDAAAAAAAAAAAAAAAAAAACAwMCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwoMDg8NBwYHCQUAAAAAAAAAAAAAAAAAAAAAAAoTExEQExMQBwYAAAAAAAAAAAAIEBUVEw0JAwQCAAAAAAAAAAAAAAAAAgICAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgNDxETEg0FAwAAAAAAAAAAAAAAAAAAAAAAAAAABwUSEhMTEQ4MBAAAAAAAAAAABg0OEAsKBgQEAwAAAAAAAAAAAAAAAAEBAgIHBwIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJEBAUFBMRCQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHERIPERENEQQAAAAAAAAAAAAAAQIAAAEDAwMAAAAAAAAAAAAAAAAAAAICBwgIAQAAAAAAAAAAAAAAAAAAAAAAAAAACgsMDBATFRQTEgkAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwoKEBERERIOAAAAAAAAAAAAAAAAAAAAAgEAAAAAAAAAAAAAAAAAAAEDBwoJCAUAAAAAAAAAAAAAAAAAAAAAAAAGCQsQEREOEhQUEw4FAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALCwwMEhMQCgAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAABAwcKCw0HAAAAAAAAAAAAAAAAAAAAAAABChESEREREQ8TExIJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgsMDAwRDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECwsMBwAAAAAAAAAAAAAAAAAAAAAAAgsUFRMSEhEPDQsDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgDAwICAgECAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgIBAAAAAAAAAAAAAAAAAAAAAAAAAQMExQXGBMNCwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAcKCAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADBhQVFhcSDQoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgQJDAsCAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUSFBMQEAwCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIMDgoODgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQ4OBAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABDQ8ODg0GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBQMAAAADAwIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYHDw4HAwICAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICQcEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwsKBQYHBwUEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIDAgAACAkDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMJCggGBgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQFBQYFAAEDAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACCwsHBwYBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEHBwYHBwUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsLCAcGAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBgYDCAgIBwgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICggHBAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgcICAgJCQkKCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUGBwcEAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgKCAgICAkJCgMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcHBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICAgIGCAkJBAMEAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIEBAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQFAAAEAwICAgIJCQQDAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAwEAAgICAAAAAAAAAAAAAAAAAAAAAAAAAAUEBQACBgQCAwMAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECAgAAAAAAAAAAAAAAAAAAAAAAAAAFBQEAAgcGBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwUCAAEGBgUEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcFAQAAAAUFBAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAABAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==","AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwcCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHCQ8NDgcHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADBwoQDw8QDQsGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQQIEA0QEQ0NCQACBQcHBgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIEDhELDxAIAAAABAcJCgkIBgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgUECwoIBwQAAAQHCQoKCAYCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQoKCA0NCQgAAAcICQUEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPEA8OFBQIAAAAAAEAAAAAAAAFBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGBgQCAAAAAAAAAAAAAAAAAAAAAAAADxAQDhgaFwUAAAAAAAAAAAEEBg0GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGCw4PCwIAAAAAAAAAAAAAAAAAAAAAAgsRDw8PCwgAAAAAAAAAAAAEBA8QDwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEDBgwPEAwBAAAAAAAAAAAAAAAAAAAAAAgLCw4TEgsDAAAAAAAAAAAABQoPEA8OAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQgICAoHAwUODAYGAQAAAAAAAAAAAAAAAAAAAAAGCgsLCgsJAAAAAAAAAAAAAAsQDwoODgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA4PFBQLCAIEBQMGBgAAAAAAAAAAAAAAAAAAAAAAAAEKCggAAAAAAAAAAAAAABkaISIeHAYCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACxETFxgXEAkBAAAABQUAAAAAAQAAAAAAAAAAAAABAQEBAQMAAAAAAAAAAAAAAAAZGyIjHhsFAAAAAwYICAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBAUFRQZGBEJAAABCQsGAgIAAQEAAAAAAAAAAAAAAQEBAQEBAAAAAAAAAAAAAAAAAAADBAMCAAAAAAYIDg8ODAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAwSGBoWFRUPAAAACgoLCQICAgIBAQEBAQEBAQEBAQEBAgEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHDA8QEREOBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkNFBobSBUAAAAAAQoODgkDAgICAQEBAQEBAQEBAgIBAQICAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAABg0REhQTEAwDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAULDT0/Tk9PMgAAAAcKDg0JCQMCAgEBAQEBAQEBAQICAgECAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKERMUFBENBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECRIvNjdCRFJTUj86AAAFCw0MDAkDAgICAgIBAQECAgICAgICAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASExIRDAcBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECAoSOD5BRFBUVFNDPQAPDwoLCgoJAgICAgICAQECAgICAgICAgICAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADRAQDQsDAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACw8UFFFTVVRPVFRTRD0hIR4aFhAAAAICAgICAgICAgICAgICAgMDAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQHCgkHDhAPCgYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQgQEhNSV1lZWFFRUEQkIyIfGhYTAAACAgICAgICAgICAgIDAgMDAwQDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECg4YGRISAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAEPEBAQUVdZWVhTVU9BJSMgFBQTEgAAAAICAgICAgICAgICAwMDAwQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABRASGBkTEwoAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQgINEJGV1dVVFJFQzkXFxYWExIAAAAAAQICAgMDAwMDAwMDAwMEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEPEhYXGRkVEAAAAAAAAAAAAAAAAAAAAAAAAAMFAQEBBDJARUdHTkhHREI6FBQUDhIRAAAAAAABAgIDAwMDAwMDAwMDBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQECQsREhkZFhARAAAAAAAAAAAAAAAAAAAAAAkKDggBAgUFCAsLREhIR0E/NwsLCwgAAAAAAAAAAAACAwMDAwMDAwMDAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQRERANDg8ZFgAAAAAAAAAAAAAAAAAAABcYHR0MAwIJCQoNDEFGRkQYMRUMDAsAAAAAAAAAAAAAAAIDAwMDAwMDAwMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBBAKDhAcFxgGAAAAAAAAAAAAAAAAABwcIiIdEw8NBQcKCw4RQkM/GBcLDAwKAAAAAAAAAAAAAAAAAgMDAwMDAwMEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADBAQEBAQFCBUVHh4TCAAAAAAAAAAAAAAAAA4cIyMjJiouLy8vLiojCzo6FRQJCQsKAAAAAAAAAAAAAAAAAAACAwMDAwMEBAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMEBAQEBQ4UFB4eEw8CAAAAAAAAAAAAAAAWHSMjLDE0Nzg5OTg2MSsKAxARCAcHAAAAAAAAAAAAAAAAAAAAAgMDAwMDAwQCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwQEBAUNEBQWFhAOAgAAAAAAAAAAAAAPFBgbLjQ4PD9AQUFAPTo1LAEHCgkAAAAAAAAAAAAAAAAAAAAAAAIDAwMDBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADBAQFBAsVFxYTBwUCAAAAAAAAAAAADxETGjU7P0JFRkZGRUNBOzQpDQ0JAwAAAAAAAAAAAAAAAAAAAAACAwMDBAQEAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAoLAAQFBQUEBAkUEQYGBQAAAAAAAAAAEA8NDzY8QUVJSktLS0lIRT85MA0NCQkAAAAAAAAAAAAAAAAAAAAAAwMDAwMEAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAwNCwYDBAQEBAUFAgAFBgUBAAAAAAAMExcWFCI7QUdMT1BQUFBNS0hDPTQKDw8IAAAAAAAAAAAAAAAAAAAAAAMDAwMDAwMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoMDAsHBwcEBAQEBQUGCAQEAQAAAAADEx0dJCQ3P0VKUFNUWFhUUlBMR0A3CQwLCAAAAAAAAAAAAAAAAAAAAAADAwMDAwMDAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKCwoMDAcGBAQEBQUGBwgIAQAAAAAADhodHSQjOUFIT1JZXV1cVlRSTklCOQQFCAgAAAAAAAAAAAAAAAAAAAAAAwMDAwMDAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoLBwkLCwQFBQUFBgkICAAAAAAAAA4bHR4eGztCSlBYW11eXVtVVE9JQwAAAQAAAAAAAAAAAAAAAAAAAAAAAAMDAwMDAwMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGBQsHCAUFBQUECAYAAAAAAAANHR4fHhs7Q0pPWFthYmFcVlNQSkMAAAAAAAAAAAAAAAAAAAAAAAAAAAACAwMDAwMDAwIAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAAAAAAAAAAMCBwcFBQQEBAEGBQEAAAAAERsdHBsbOkJLVFlcW2FeXlZST0o2AAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMDAwMDAwMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcHBAQEBAQKCgcIAAAAABYaHB4cGzhESlNXWltgYF1UUU1GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDAwMDAwMDAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBAMEBAQECgoICAQAAAAWGhwdHBo0QUpOV1heYGBVUU1KRAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAwMDAwMDAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAABAQEBAcLDQoAAAAKFhoeHhsWMD5GTVRUWVpWU1BOSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgIDAwMDAwMDAwAAAAAAAAAAAAAAAAAAAAAAABEWEAAAAAAAAAAAAAAAAAAAAAQEBAQHCwwKAgAADBYaHh4bGRU7P2trYl9VU1NPTkcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICAwMDAwMDAwMCAAAAAAAAAAAAAAAAAAAAABUWFwAAAAAAAAAAAAAAAAAAAAADBAQDAwkGAAAAAA0WGRsbVlpbWG5wcGhkUlBPTklCAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAwMDAwMDAwICAgAAAAAAAAAAAAAAAAAAABAWFQAAAAAAAAAAAAAAAAAAAAAAAAMDAwICAQAAAAAMFRYYGVtfYWFyc3JsZEtMTEtFCgkBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDAwMDAwICAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgEBAQADBAEAChARFRVcYWNscnNybCMlJSUTCQoKAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAwMDAwMCAgICAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEECAgGAAEPERAPWmF0dHJycGliXlYKBwoLCgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMDAwMDAgICAgIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBDBESDQMAFRkZcHV4eXl2bnFlZGBYCwsJCwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAwMDAwICAgICAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAChAUExAEBxodHXB2eXp5d3FyZGRfWAkIBwQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMDAgICAgICAgEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAARFRIMBBonKVJdYnd5eHVyYWFhWgoKCgcFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAgMDAgICAgEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIEBERDgcbJypOWl9iYmFjY2ENBwkKCgoEAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIDAwICAgIBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBkaFxcMExwiMS8mIRlfYmJgCAkJCgkIBQIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgICAgIBAQEAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABEZGRcXCxMbIjAtJh8TWl5eWw8OCgcGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICAgICAQEAAAAAAAAAAAAAAAAAAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsWFxQWEQ8AExkaJSYiCRBWVRcYEwsDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQICAQEBAAAAAAAAAAAAAAAAAAIDAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEDxAVFhEOABkbIiIfIRcbHB4eHhkIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAAAAAAAAAAAAAAAAAAAAAAUFCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkMDBEQAAAcIyIkJCAaLjgjIyMdAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAABAQUGCwsKAAAAAAAAAAAAAAAAAAAAAAAAAAQGCQkIAgAAHyMkIyMjLD85JiYlHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEGDA4LCwUAAAAAAAAAAAAAAAAAAAAAAAIIDA0MCgUAAB0jJSMiIz4/JicmJB0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBhAQEBAGAgAAAAAAAAAAAAAAAAAAAAAGDQ8PDgsGAAAdIyUjJD9AIycnJCMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcOEA8PBwAAAAAAAAAAAAAAAAAAAAAACg8QEA4MBgAAERofHyQ/PyMlJSQhAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJDAwNDQcAAAAAAAAAAAAAAAAAAAAABAwPEA8MCwQAAAAXHh4XNh4hIiIiHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwwLDA0AAAAAAAAAAAAAAAAAAAAAAAUNDw8ODAoAAAAAAA0REhMaHR0dHxQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFCw0ODQsHAAAAAAAHDxISExoaGxsKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgYJCQYGAAAAAAAABQ8TFBMWFxcWCgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKBAQCAAAAAAAAAAMOExQTISEaFA0DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYMDAwFAAAAAAAAAAABDhIaICEjJBwUBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDA0NDQMAAAAAAAAAAA0SGiAnKiYmIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQ4REAkDAAAAAAAAAAAFEhsjKCklJiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkKDQ0LBgAAAAAAAAAAAA4bIyYmKCkeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAUNDAAAAAAAAAAAAAAEFRwfJicnJQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGGhcUAAAAAAAAAAAAAAAAABEcHSMiIyIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAbHCAbDAAAAAAAAAAAAAAAAAAAAA4ZGBEGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAaICEeAAAAAAAAAAAAAAAAAAAAAAACBgkIAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGxcAAAAAAAAAAAAAAAAAAAAAAAAAAAEGCAkKCQIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgIBAAAAAAAAAAAAAAAAAAAAAAAAAAABBwsNDg0LAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJCQgFAgAAAAAAAAAAAAAAAAAAAAAAAAAAAQgMDg4NDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALDAwLCAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAHDA0LDQwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKDA0NDAgDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwoMDQ0LBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFCgwNDQwGAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAADCQsLCQUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQkLDAwLBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQDAAAAAAAAAAAAAAgSDgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMHCQkJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBQUFAgAAAA4bGgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwQDAwQFBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwYHBwMAAAkcHBsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMEBAICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMGCQkAAAEVHR0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBAQFBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgoKCAICGBcFBAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBQUDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQKCgkDAgcLDAsIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMDAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQkJBwYJDxAQDgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEHCQkICRAREREAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwgIBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQkKCw0QERERDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIICAcEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHCQ0ODw8REAsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAcIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgMDhEREA4KAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQwQERANCAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoLCgcDAAAAAAAAAAQFBQQFAQIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQcHCQoIBRgaAwMCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMHDQwPICQiGgMDAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFCAwMEiYlHAcGAwAAAAAAAAAABwcFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwcNDSMkBwkJCQcCAAAAAAAAAwcKCQMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADCQoiAwUJCQkHAgAAAAAAAAIICgkFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFCAkIBgIAAAAAAAACCAgLCQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQECAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==","AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwNDQ4ODQ0LAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDQ0ODg0NDQ0NAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACw0NDQ0NDQ0NDQ0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDA0NDQ0NDQ0ODgAAAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgAAAAAADA0NDg4OAAABGBcKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADQ4ODgcTIyUXFhgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAODw4PDyUmHhYYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAw4JERMgHQgQDAMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACRETIBwJAwMEBAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcNDg8OCQQDBAQDAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoMDQwAAAAAAAAAAAAAAAAAAAAAAAAAAAAACwoHCAcBAgMDAwMDAwQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANDQ0NDAAAAAAAAAAAAAAAAAAAAAAAAAAABQ0LAgQBAQEBAgMDBAQEBQQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADQ0NDQkAAAAAAAAAAAAAAAAAAAAAAAAAAAQJCgIEAgEBAQMFBgYGBAQEAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAwMDQ0AAAAAAAAAAAAAAAAAAAAAAAAAAAAABQQBAgEBAQMNEhMUExELBAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwNDQwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQEGBgENFxsdHh4cFg0EAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDQ0MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBBQUFEhocHiAgIBgRBAAEAwABAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAwMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBCAkJBRQZGxweICAbEAMFCAcICgoKCA0WFgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA0MDAoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQgJCQcUFxgZHB8fHQ8DBQcHCwwMDAsfGBUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANDA0LAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEECQ0NEhYWFxodHhYLBQcJCAoMDBgYHBcNDQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQQDDAwNDQAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQoNDRAVFhcYGxoPBAUHCQgJDAwYGBQNDQICAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICCg0NDAwNDQ0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEJDA0NEBUXGBgTCAICAwYHCAwMDAoLDwcHCAgFAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBA0REREPDQ0NCwAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQECBQcHCAwSFhYUCgIBAQcPEREOBwcFBwIIDxAQDQcCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAYNEhIRDw0NDQkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQwKBAcHCg0MBQECAQEIERMSEAwECAcEDBEUFBQNBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQYGDREREQ8KCgkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQoQEg8MBQYBAgECAQECCBEUExAMBwwKCg0RExUVEQoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwUICgwODw8MCggAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQkSEhEREQUBAQEBAgIBDgkXFBQQDAcKCgoNDxETExMKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgUGBwoHCwsLCgoJCQkGAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAEKEBEOEA8JAQIBAQECDRobFxkSEAgGCQoIDA0QERERCAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABMTBg8RBwcGBgoKCAoKCAkJBgAAAAAAAAAAAAAAAAAAAAAAAAABCg8REBAPAQEBAQEBARgXICAbBwcEAQQCAgsNEBEPCgEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQSEg0PDgkKCAUCAQEICQcKCQgCAAAAAAAAAAAAAAAAAAAAAAAAAAEEDQ4NCgEBAQEBAQICFCEhCQECAQEBAQECCgsLCAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEEhELDAoJCQcCAQAAAAAFCQkIAgEBAgICAQAAAAAAAAAAAAAAAAAAAAEHBwEBAQEBBQsODQwMEAEBAQEBAQEBAQECBQUBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAYRERARDAMCAgIBAAAAAAEDCxcREQoMCwkDAAAAAAAAAAAAAAAAAAABAQEBAQEBAg4REBAOEQYBAQEBAQEBAQEBAQICAQIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQFEhESEQQEAwMDAgICAgEAABQVFRANDQsJBAAAAAAAAAAAAAAAAAAAAAABAQEBAQUQERAQCgUBAQEBAQEBAQEBAQEBAgICAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECBAUFBQUEBAMDAwMDAgICAgIVExgNDQ0LCQQAAAAAAAAAAAAAAAAAAAABAQEBAQEEDhAQDwgBAQEBAQEBAQEBAQEBAQECAQEGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBAYGBgUFBQQEBAQDAwMCAgICAgIKCgkLCggGBQAAAAAAAAAAAAAAAAABAQEBAQEGBQoODw8IAQEBAQEBAQEBAQEBAQEBAQIBDgwKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgcHBgYGBgUFBQQEBAMDAwMDAwMDAwMDAQIBBgUDAAAAAAAAAAAAAAAAAQEBAQEDBwcHBggIAgEBAQEBAQEBAQEBAQEBAQEBCg0NCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgIBwYGBgYFBAQEBAMDAwMDAwMDAwMDAwMDAQcHAwAAAAAAAAAAAAAAAAEBAQEBAQYICQYBAQEBAQEBAQEBAQEBAQEBAQEBAQwMDgoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgJCAcGBgYGBgYGBgUFBgUEAwMDBAQEAwMDAwMEBgEBAQEAAQEBAQEAAAEBAQEBAQEHCAgGAQEBAQEBAQEBAQEBAQEBAQEBAQECBQYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkJCQgHBwgJCQkJCA8GCAgIBwYGBQYFBAQEBAQEBAMCAQEBAQEBAQEBAQEBAQEBAQEBBgcHAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYJCQkHCAkUCh8KChMRCwwMDg8ODgkJCQcEBAQEBAQEBAEBAQEBAQEBAQEBAQEBAQEBAQECAgEBAQEBAQEBAQEBAgEBAQEBAQEBAQEBCggAAAAAAAAAAAAAAAAAAAAAAAAAAAAJCQkHCQokJB0fDgoREBQUFBkZFxUTExENDAkEBAQEBAQEAQEBAQEBAQEBAQEBAQEBAQEBAgEBAQEBAQEBAQIBAgIBAQEBAQEBAQEBCAkIAAAAAAAAAAAAAAAAAAAAAAAAAAAICgkICAoLIyQfHBAOFxsbHB0eHh4eHhwYFhMODQ0JBQUFBAQBAQEBAQEBAQEBAQEBAQEBAQcHAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQUHBgIAAAAAAAAAAAAAAAAAAAAAAAAACQoJCAocFh0dLREVGyEnJyQmJycnIyMhHx4bExAQDwUFBQUEBAEBAQEBAQEBAQEBAQEBAQEHBwEBAQEBAQEBAQEBAQEBAQEBAQEBAQMMDAkCAAAAAAAAAAAAAAAAAAAAAAAABAoKCAkLHBofHS0sHSQsLi8vMDEwLysqJyUfHRoYFBAMBQUFBAQEAQEBAQEBAQEBAQEBAQEBBAMBAQEBAQICAQEBAQEBAQEBAQEBAQEHDA0MBAAAAAAAAAAAAAAAAAAAAAAAAAoKCggKGhseLjIyLy4zNDQ0NDQ1NTQzMCwqJCEhHRgTDAcGBQUEBAQBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBBwwNDAMAAAAAAAAAAAAAAAAAAAAAAAAKCgoJHR8gLC0zMzg4LzY2NjU1NTU1NDQyLSgoJyEcGBMIBwUFBQQEAgIBAQEBAQEBAgIBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQUMDAsCAAAAAAAAAAAAAAAAAAAAAAAACgoICh0nKSsxLTI3Ojs9QUFAOz8+OTc0MzExMC0lIR0XDQcEBQUEBAQCAgEBAQEBAQECAQECAgICAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgMDAAAAAAAAAAAAAAAAAAAAAAAAAQoKCCEgJiYrMTQ8QkVGSEhJSEhIREE9Ojc5OTYvKyUjGhEFBAUFBQQEAQEBAQEBAQEBAgIBAgIBAgEBAQEBAQEBAQEBAQEBAQEBAQEBAQEEBAEBAAAAAAAAAAAAAAAAAAAAAAcKCgkYGh8rMzs+QExNTU1KSk1OTk1NRj44Ojo4Ly8rJRoQCgcGBQUFBQQBAQEBAQEBAQEBAgICAgIBAQEBAQEBAQEBAQEBAQEBAQEBAQEBBwcAAAAAAAAAAAAAAAAAAAAAAAAFCgkUGxwnMTxAR0xOTk5OTUtQUFBPTk1BQDw5OTcwKyUZEAoICQcFBQUEAgIBAQICAgECAgICAgECAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQcHAAEBAAAAAAAAAAAAAAAAAAAEBwkJGRseKzdBSU9QUE9PT05PUFFRUVBOTUdBPzw8Ni4mHBIKDwgHBQUFBAMCAQECAgICAgICAgIBAgIBAQEBAQEBAQEBAQEBAQEBAQEBAQEHCAYAAAAAAAAAAAAAAAAAAAADBwcJCQ4eKjM7SVBRUVFRUVJUVVVVVFJRUVFRSUhBPDkwJR0THBwWCwoFBQQEAQEBAQEBAgICAgEBAQICAQEBAQECAgIBAQEBAQEBAQEBAQEBBwgGAAAAAAAAAAAAAAAAAAAABQcHCAgWJTI9P0pRUVJUWFxeXF1dXVtYVVJSUklJRjw5LichGRsbFw0MBQUEBAICAgIBAQECAgIBAgIBAgIBAQEBAgICAQEBAQEBAQEBAQECAgYHBQAAAAAAAAAAAAAAAAAAAAUHBwcJGio4Pj9GUVJSWWBmaGhnaGZkYVxXU1JKSUM+NjApJhoYGBgNDAUFBAQCAgICAgICAgICAgICAgICAQEBAgIBAQEBAQEBAQEBAQEBAgIBAAAAAAAAAAAAAAAAAAAAAAAGBwcHCR0uPD8+QUlSWV5obGxub25ta2pjW1dOSkpJRDwxKSYaGRANDQsFBAQEAgICAQICAgIBAQICAgIBAgIBAQICAgEBAQEBAQEBAQEBAQICAQAAAAAAAAAAAAAAAAAAAAAABgcHBxAfLjxAQEZPWGFpbG5wcG9ubmxramJYUU1KSUU8MysjFAceHhsHBAQEBAICAQECAgICAQECAgICAQICAgEBAQEBAQEBAQEBAQEBAgICAQEAAAAAAAAAAAAAAAAAAAAAAAcHBwgTIy8/QEFIU11mb3BxcXBtY2Zqa2poXVROSUlFPjYrGxIgIB4bFQQEBAQBAgIBAgEBAgEBAQICAQECAwIBAQEBAQEBAQEBAQECAgIDAwEBAQAAAAAAAAAAAAAAAAAAAAAHBwgIEyQvP0BBS1VfaXBwcXFpX1xcX2lqaWFVUklIRj0wJhkeICAUFhYLBAQDBwYCAgIBAQEBAQEBAQEBAgMBAQEBAQEBAQEBAQECAQICAgICAQEMAAAAAAAAAAAAAAAAAAAABwcICBAjLz9AQExWYGlxcXBvYV5bWlphaWljVlJNSEA2MzIuJiAZEBERDQQEBAcGAgICAgEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQICAgECAwMMDAwAAAAAAAAAAAAAAAAAAAYHCAgKHjI8QEBLVmBpcXFwZ15cW1pYXmhoZFZSTUU7Ozs6OC8eGRESEhEEAwMCAgICAgIBAQEBAQEBAQEAAQEBAQEBAQEBAQEBAQICAgICBAcGDQsLAAAAAAAAAAAAAAAAAAABBwkJCiE2PD0/RFFcZWpwcGZdW1paWF5oaGNXUEpEP0BAQD00GxcREhIQBAMDAgECAQECAgEBAQEBAQEBAQEBAgECAQEBAQEBAQICAgICAQYHBwwLCAAAAAAAAAAAAAAAAAAAAAgJCQogNjw9P0ROVV5sb29sXlpaWFtkZ2dgVk1FQ0NEREM/NRcWDw4RBAMDAwIBAgICAgIBAQEBAQEBAQEBAQICAgIBAgICAgICAgMCAQEGDg4QDgwAAAAAAAAAAAAAAAAAAAAJCQoKHTM8PUNETFllbW5ubWVeW1xjZ2dmX1VMRUVFRkZFQDUGBgQFBQQDAwQHBwQCAgEBAQEBAQEBAQEBAQABAQICAgMGBgQDAhUREQEBBw8QEA4NBwAAAAAAAAAAAAAAAAAACQkKChYvQkZGRU5ZZGxtbW1raWRnZ2dmY2FUSkhISElJRUAGBgYGBQQEAwMEBwgEAQEBAQEBAQEBAQEBAQEAAQEBAgoRExIRDg4VERAJAgYPEBAPDgcAAAAAAAAAAAAAAAAAAAkKCgohNkZHRkZNWWFqbW1sa2ppZ2dnZGJgVEdJSktLSUQ/BgYGBgUEBAMDAgcHAQEBAQEBAQEBAQEAAAAAAAAFDQYOGBgWExISGR4VFAYFCQ4PDg4BAAAAAAAAAAAAAAAAAAAJCgsLIzdGR0dGS1dbZGtsaWlpaGdmZGRiVU1ISktMTEpDPQYGBgYFBAQDAgICAQEBAQEBAQEBAQEBAAAAAAAABQ0KEhgYFhMQFxgdEgYGBgcJCQkBAAAAAAAAAAAAAAAAAAAACgsLCx8yQ0dHR0hOVlxiZWhoZ2VkY2NjXlBBRkpLTE5LQDoGBgYFBQQEAwICAgEBAQEBAQEBAQAAAAAAAAAAAAYKBBQZGRcVFBcWCwUHBgYHBwUBAQAAAAAAAAAAAAAAAAAAAAoLCwsWKz1HR0dGSVBTVV1iZWVkZGNiV1VKQUVIS0xOSzszBgYGBQQEAwICAgIBAQIBAQEBAQAAAAAAAAAAAAAAAwMTGBkYFRQMBQAAAAEFBwcFAQEAAAAAAAAAAAAAAAAAAAAKCgsLDyE0PkBFRUZISE1UVFhZXVxdW0dHQUFCRUlMS0k1CgYFBQQEBAMDAgICAQwLCQEBAAAAAAAAAAAAAAAAAAABDxIYGBMQCgEAAAAAAwYGBgUBAAAAAAAAAAAAAAAAAAAAAggKCg8YMT4/RUZGRkZHTFBRT09SUU1CQj4+Oz49Pz44KwkFBQUEBAQDAwICAQEJDAsAAAAAAAAAAAAAAAAAAAAAAAQKDg0KCQIAAAAAAAYGBgYGBAAAAAAAAAAAAAAAAAAAAAABAgcJGC0+Pz9ERD4+QURGRENFSUNCQkBDNi8wMDAuIBYPBQUEBAQDAwICAgICDA0NAAAAAAAAAAAAAAAAAAAAAAAABAYFBQQAAAABAgIHBwcHBgUAAAAAAAAAAAAAAAAAAAAAAQIGCA4gMD0/Pz8+PTg8PTU3OjwvQ0NARTYoHR8fGwoRDgUEBAQDAwMCAgINFhoaFQwAAAAAAAAAAAAAAAAAAAAAAAMGBQcFAAAAAQICCAgIBwYFAAAAAAAAAAAAAAAAAAAAAAICBggKFCMtOz9APzk3NjUwMTEvLS08PC8nHxsaGREMDAUFBQQEBQYCAwMKGBoaGhgQAAAAAAAAAAAAAAAAAAAAAAAAAAUGBAAAAAACAQkJCAgHBgAAAAAAAAAAAAAAAAAAAAABAgMHCQsUIyk1Nzo6ODY1LjEwLy4tOzsqJxgaGhkRCwwFBQUEAwcHBQUFExgZGRoaFQIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIHBwUJCQkIBwYAAAAAAAAAAAAAAAAAAAAAAAECCAkJDRchJSU0ODg2Li0wMC8uLSonJR8XGhkYFAoFBQUEBAMEBgcICBQVFhgaGhUBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBwcGCgoKCQgGAAAAAAAAAAAAAAAAAAAAAAAAAAgJCQgKDhcZIykxJCoqJSsuLiQcGxkMFRgZGRUMBQUEBAQCAgUHCAoTExQVGBgKAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgcHBgoKCgkHAAAAAAAAAAAAAAAAAAAAAAAAAAAGCQoKCQoOFBYPDwwOEhMYHB0WDxAIBxASFRURBAUEBAQDAgIBAQMKERISExUTAwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAgcICAYCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUKCgoLCwsLCwoIDAwMDA0dHRgZDg0GBgUGBwMEBAQDAwEBAQEKCxARERISDQIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAQODQsICAgHBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQMLDQ0NDAwMCQoLCwwMGBsgHg4NBgYEBAQEBAQEAwMBAQECEhAQDw8NCwMBAQkIDQAAAAAAAAAAAAAAAAAAAAAAAAALCxELCQgIBwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQ0NDQ0NDAoJCgoMDBoYISAODQUFBQUFBAQEAwMDAQABDhEREBAPBgUEAQAVEQ4AAAAAAAAAAAAAAAAAAAAAAAAACgoRBwkICAcIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJCgoKCgkICgoOEhUKBgYGBQYFBQQDAwMCAgEAARAREA4PDwYGBgISERgXBAAAAAAAAAAAAAAAAAAAAAAAAAAGAAcKCQkICAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABCgoKCQgICAcHBwcHBgYLDg0JAgMDAgIBAQEKEBAPDgkEBgUACBQTDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECAgHCA4DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoKCgoICAgICAcHBwcGDQ8NCwoQEQIBAQEAAA0ODg4HAAAAAAAUCgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABCAcFAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgoKCgoKCgoICAgHBwsODQsUERAMAQEAAAAHBwYGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQDAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJCgoKCgsLCgoIBwkJCwoKDxYVAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAoLCwsKCQoKCQcBAA8JAgEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFCAgKCgcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAQGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMBwkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAwMBAAsKEhEHAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEFCQoJBgMLCgkGBgYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgIECQwMDAkGBAALBgYGAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgICBQoMDQ0MCgcABQYGBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgICAgMIDA0ODQwFAAICBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgAAAQoODg0MAgAAAAAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADDQ0NCgAADQoEAgIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQFBQIABgwKBAQDAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgHAAMEAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="],mn=28,gA=[0,0,6.5],ux=[2.9,2.17,2.86],St=([s,e],t)=>[s+gA[t],e+t*mn],hs=s=>Math.min(2,Math.max(0,Math.round(s/mn))),Ld=[2,7.18],fn=[{home:[-2.6,-1.55],friend:[-1.55,5.7],yaw:[-1.56,.24],center:[0,1],arch:[-5.75,1.1],gate:[-1.55,7.65],names:["Garden","Garden"],lamps:[[1.2,1.1],[2.32,1.1]],points:[[-1.25,-.7],[-.1,-1.37],[1.62,-1.43],[-2.45,1.5],[.35,2.7],[-1.94,4.03],[-4.82,-.7]]},{home:[-2.22,-5.87],friend:[3,3.97],yaw:[-2.64,.28],center:[-.65,-3.55],arch:[3.03,6.68],gate:[3.48,8.46],entry:[-1.48,-7.55],names:["Coral","Inlet","Cove"],lamps:[[5.63,-1.21],[2.78,1.74],[-1.62,-6.4]],points:[[-.98,-5.38],[-.68,-3.15],[-.45,-1.18],[1.15,.51],[2.78,2.46],[3.18,4.1],[-1.9,-6.75],[4.19,2.65],[6.45,2.08],[7.8,.28]]},{home:[.08,-1.96],friend:[-3.6,-5.2],yaw:[2.87,-2.78],center:[-2.2,-2.65],arch:[-.36,4.45],entry:[-5.68,-8.04],names:["Basalt","Ridge","Bend","Pass"],lamps:[[-5.8,.42],[-.9,3.35],[-.25,-2.14],[-4.9,-6.9]],points:[[-1.65,-1.15],[-2.37,1.04],[-1.23,2.64],[-3.31,-3.83],[-4.4,-6],[-2.65,-3.5],[-.32,-1.33],[-3.1,-.84],[-4.11,-.66],[-5.7,1.66],[-2.14,.16],[.2,3.55],[-.7,4.7]]}],dx=([s,e])=>[s-.21,e+.52],Ji=fn.slice(0,2).map(({gate:s},e)=>[St(s,e),St(fn[e+1].entry,e+1)]),fx=lx.map(Nc),px=hx.map(Nc);function mx(s,e,t,n,i){const A=hs(e),r=A===2?-1:1,o=Math.sin(t),a=Math.cos(t);for(let l=.85;l<n+.32;l+=.12){const c=Math.floor((10+r*(s-gA[A]+o*l))*5),h=Math.floor((10+r*(e-A*mn+a*l))*5);if(!(c<0||h<0||c>=100||h>=100)&&px[A][h*100+c]/40>.82+(i-.94)*l/n)return Math.max(1.65,l-.34)}return n}function Nc(s){return Uint8Array.from(atob(s),e=>e.charCodeAt(0))}const gx=Nc(cx);function Rx(s,e){const t=Math.round((e+10)*10)*200+Math.round((s+10)*10);return!!(gx[t>>3]&128>>t%8)}function Od(s,e,t){const n=s===2?-1:1,i=(n*e+10)*5,A=(n*t+10)*5,r=Math.floor(i),o=Math.floor(A),a=r+o*100,l=i-r,c=A-o,h=fx[s];return r<0||o<0||r>98||o>98?0:((1-c)*((1-l)*h[a]+l*h[a+1])+c*((1-l)*h[a+100]+l*h[a+101])-100)/100}const Vd=s=>Ji[s].map(([e,t],n)=>Od(s+n,e-gA[s+n],t-(s+n)*mn)+.055),Tu=Ji.map((s,e)=>Vd(e));function JA(s,e){for(let n=0;n<2;n++){const[[i,A],[r,o]]=Ji[n],a=(e-A)/(o-A);if(a>=0&&a<=1&&Math.abs(s-i-(r-i)*a)<1.35)return Tu[n][0]*(1-a)+Tu[n][1]*a}const t=hs(e);return Od(t,s-gA[t],e-t*mn)}const mo=[[[-1.55,7.65],[-1.6,5.2],[-1.3,2.5],[0,1],[-2,-1],[-5.75,1.1],[1.9,1.8]],[[-1.48,-7.55],[-.76,-5.4],[-.68,-2],[-.36,-.66],[.26,.05],[1.65,.78],[2.47,1.64],[2.9,2.78],[3.04,4.95],[3.48,8.46]],[[-5.68,-8.04],[-4.4,-6],[-3.08,-4.36],[-2,-1.5],[-1.43,1.38],[-.47,3.58],[.32,5.12]]],Ql=[[],[[[2.92,3.5],[3.67,3.1],[4.34,2.64],[5.28,2.31],[6.47,2.09],[7.34,1.68],[7.85,.95],[7.9,.15],[7.18,-.48],[6.14,-.48]],[[-.76,-5.4],[-2.22,-5.87]]],[[[-1.95,-1.35],[-.15,-1.56],[.08,-1.96]],[[-2.1,-1],[-4.6,-.65],[-5.18,.8]]]];function Ps(s,e,t,n,i){const A=n[0]-t[0],r=n[1]-t[1],o=s-t[0],a=e-t[1],l=Math.max(0,Math.min(1,(o*A+a*r)/(A*A+r*r||1)));return(o-A*l)**2+(a-r*l)**2<=i*i}const io=(s,e,t,n)=>t.some((i,A)=>A&&Ps(s,e,t[A-1],i,n));function Pc(s,e,t,n=!1){for(let A=0;A<t;A++)if(Ps(s,e,...Ji[A],.83))return!0;const i=hs(e);return i>t?!1:(s-=gA[i],e-=i*mn,i===0?Math.hypot((s+.42)/6.19,(e-.86)/5.36)<1&&e>=-2.18&&Math.hypot(s-4.54,e-.02)>1.86&&Math.hypot(s+3.94,e-3.68)>.83&&Math.hypot(s-.36,e-3.96)>.58||Ps(s,e,[-1.55,4.9],mo[0][0],.99)||Ps(s,e,[-4.1,.85],fn[0].arch,.75):i===1?Rx(s,e)?!1:io(s,e,mo[1],.53)||io(s,e,Ql[1][0],.36)||Math.hypot(s+1.32,e+6.65)<1.55||Math.hypot(s-6.12,e+.54)<1.57||Ps(s,e,[3,7.3],[3.5,8.46],.79):io(s,e,mo[2],1.05)||Ql[2].some(A=>io(s,e,A,.65))||Math.hypot((s+5.16)/1.62,(e-.81)/2.45)<1||n&&(Ps(s,e,[.32,5.12],Ld,1.03)||Math.hypot(s-2,e-7.18)<1.61))}function Cu(s,e,t,n=!1){const i=Math.ceil(Math.hypot(e[0]-s[0],e[1]-s[1])/.05);for(let A=1;A<=i;A++)if(!Pc(s[0]+(e[0]-s[0])*A/i,s[1]+(e[1]-s[1])*A/i,t,n))return!1;return!0}const kx=mo.map((s,e)=>[...s,...Ql[e].flat(),fn[e].center,fn[e].arch].map(t=>St(t,e))),Gx=(s,e)=>Math.hypot(s[0]-e[0],s[1]-e[1]);function xx(s,e,t,n=!1){const i=hs(s[1]),A=hs(e[1]);if(i===A||Math.abs(s[1]-i*mn)>8.45)return Pa(s,e,t,n);const r=[],o=Math.sign(A-i);for(let l=i;l!==A;l+=o){const c=Ji[Math.min(l,l+o)];if(!c||Math.max(l,l+o)>t)return[];const[h,u]=o===1?c:[c[1],c[0]],d=Pa(s,h,t,n);if(!d.length)return[];r.push(...d,u),s=u}const a=Pa(s,e,t,n);return a.length?[...r,...a]:[]}function Pa(s,e,t,n){if(!Pc(...e,t,n))return[];if(Cu(s,e,t,n))return[e];const i=[s,e,...kx.slice(0,t+1).flat()],A=i.map(()=>1/0),r=[],o=new Set;for(A[0]=0;;){let l=-1;for(let c=0;c<i.length;c++)!o.has(c)&&Number.isFinite(A[c])&&(l<0||A[c]<A[l])&&(l=c);if(l<0)return[];if(l===1)break;o.add(l);for(let c=1;c<i.length;c++){const h=A[l]+Gx(i[l],i[c]);!o.has(c)&&h<A[c]&&Cu(i[l],i[c],t,n)&&(A[c]=h,r[c]=l)}}const a=[];for(let l=1;l;l=r[l])a.unshift(i[l]);return a}const Ri=[-76,28],Wi=5.4;function Fc(s,e){const t=e-Ri[1],n=Ri[0]-s;return(t/4.19)**2+((n-.05)/2.29)**2<=1||Math.abs(t)<1.06&&n>=0&&n<=3.45}const Fa=["01_Tiny_Seal_2K.glb","02_Tiny_Hermit_Crab_2K.glb","03_Tiny_Sea_Turtle_2K.glb","04_Tiny_Ember_Tortoise_2K.glb","05_Coral_Entry_Arch_2K.glb","06_Basalt_Entry_Arch_2K.glb","07_Coral_Rest_Seat_2K.glb","08_Basalt_Rest_Seat_2K.glb","09_Coral_Reef_Cluster_2K.glb","10_Basalt_Mineral_Cluster_2K.glb","11_Home_Island_Refined_180k_4K.glb","Ember_Caldera_150k_4K_PBR.glb","Seabreeze_Atoll_120k_4K_Textured.glb"],_x=new bt({color:10052930,roughness:.9}),Zx=new bt({color:12157528,roughness:.9}),Uc=new bt({color:8409142,roughness:.86}),Wd=new bt({color:11830088,metalness:.24,roughness:.5}),vx=new bt({color:8610884}),Hd=new Lt({color:new _e(2.1,1.25,.44)}),Lc=new Mn(.084,12,8),Mx=new Oo(2.26,.16,.465,2,.045),zd=new Yi(.055,.078,.89,10),Ex=new Yi(.094,.094,.064,12);function vi(s,e,t,n,i,A){const r=new et(e,t);return r.position.set(n,i,A),s.add(r),r}function Qd(s,e,t,n,i,A){const r=e.clone().lerp(t,.5);r.y-=n;const o=new Rd([e,r,t]);vi(s,new wc(o,14,.018,6,!1),vx,0,0,0);for(let a=1;a<=i;a++){const l=o.getPoint(a/(i+1));vi(s,Lc,A,l.x,l.y-.066,l.z).scale.setScalar(.74)}}function yx(s,e,t){e.forEach((n,i)=>{vi(s,zd,Uc,n.x,n.y-.38,n.z),vi(s,Ex,Wd,n.x,n.y+.07,n.z),vi(s,Lc,t,n.x,n.y+.17,n.z),i&&Qd(s,e[i-1],n,.17,2,t)})}function Sx(s,e,t){const n=new ut;s.add(n);const i=t-e,A=Math.ceil(i/.48);for(let r=0;r<A;r++){const o=e+(r+.5)*i/A;vi(n,Mx,r%3===1?_x:Zx,0,-.055,o)}for(const r of[-1,1]){const o=Math.ceil(i/2.7),a=Array.from({length:o+1},(l,c)=>new T(r*1.04,.83,e+i*c/o));yx(n,a,Hd),vi(n,new wi(.15,.24,i),Uc,r*.84,-.18,e+i/2)}return n}function Ua(s,e){if(!s||s.image.width<=e)return;const t=document.createElement("canvas");t.width=e,t.height=e,t.getContext("2d").drawImage(s.image,0,0,e,e),s.image=t,s.needsUpdate=!0}async function bx(s){const e=[];async function t(n){const i=(await s.loadAsync("./"+Fa[n])).scene;i.traverse(A=>{if(!A.isMesh)return;const r=A.material,o=n<=3?512:n<10?1024:4096;Ua(r.map,o),Ua(r.normalMap,o/2),Ua(r.roughnessMap,o/2),r.map.anisotropy=4}),e[n]=i}for(let n=0;n<Fa.length;n+=3)await Promise.all(Fa.slice(n,n+3).map((i,A)=>t(n+A)));return e}function wx(s,e){s.traverse(t=>{if(!t.isMesh)return;const n=t.material;n.onBeforeCompile=i=>{i.uniforms.tide=e,i.vertexShader=`varying vec3 shore;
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
   `)}})}function Tx(s,e){const[[t,n],[i,A]]=Ji[e],[r,o]=Vd(e),a=new ut;s.add(a),a.position.set(t,r,n),a.rotation.y=Math.atan2(i-t,A-n);const l=Math.hypot(i-t,A-n),c=Sx(a,0,Math.hypot(l,o-r));c.rotation.x=-Math.atan2(o-r,l);const h=new ut;a.add(h);for(let u=1;u<=6;u++)vi(h,Lc,Hd,0,.15,l*u/7).scale.setScalar(2.4);return{bridge:c,plan:h}}function Cx(s,e,t,n){const i=new ut;s.add(i),i.position.y=e;const A={value:0},r=[],o=[t[10],t[12],t[11]];o.forEach((h,u)=>{i.add(h),h.scale.setScalar(20),h.position.set(gA[u],-ux[u],mn*u),h.rotation.y=u===2?Math.PI:0}),wx(o[1],A);function a(h,u,d,m,g=0,p=.025){const f=t[h],_=new En().setFromObject(f),x=m/(_.max.y-_.min.y);f.scale.setScalar(x);const[G,v]=St(d,u);f.position.set(G,JA(G,v)-_.min.y*x-p,v),f.rotation.y=g,i.add(f),h<4&&r.push({model:f,yaw:g,k:x})}a(0,1,[-2.82,-6.7],.21,.8,.01),a(1,1,[3.73,4.44],.145,-.95,.008),a(2,1,[7.39,-1.16],.18,-.65,.008),a(3,2,[-3.02,.36],.21,.67,.01),a(4,1,fn[1].arch,2.34,Math.PI,.095),a(5,2,fn[2].arch,2.45,Math.PI+.34,.105),a(6,1,[-.36,-7.63],.71,-.25,.06),a(7,2,[1.76,8.28],.71,Math.PI-.2,.08),a(8,1,[5.05,-2.14],.63,.55,.07),a(9,2,[-6.46,2.03],.62,.95,.06),n.position.set(fn[0].arch[0],e+JA(...fn[0].arch),fn[0].arch[1]),n.rotation.y=1.76;const l=Ji.map((h,u)=>Tx(i,u)),c=fn.map((h,u)=>{const d=h.gate??[.92,5.79],[m,g]=St(d,u),p=new ut;i.add(p),p.position.set(m,JA(m,g),g),p.rotation.y=u===2?.64:0;for(const f of[-1,1])vi(p,zd,Uc,f*.94,.4,0);return Qd(p,new T(-.94,.76,0),new T(.94,.76,0),.25,4,Wd),p});return{home:o[0],clearView(h,u){const d=h.x-u.x,m=h.z-u.z;for(const g of[n,t[4],t[5]]){const p=g.position.x-u.x,f=g.position.z-u.z,_=(p*d+f*m)/(d*d+m*m||1);g.visible=!(_>.04&&_<1.21&&Math.hypot(p-_*d,f-_*m)<1.95)}},tick(h){A.value+=h,n.userData.pulse(A.value),r.forEach(({model:u,yaw:d,k:m},g)=>{u.rotation.y=d+Math.sin(A.value*.84+g)*.19,u.scale.y=m*(1+Math.sin(A.value*2.12+g)*.028)})},overview(h){if(h)for(const u of[n,t[4],t[5]])u.visible=!0;l.forEach(({bridge:u,plan:d})=>d.visible=h&&!u.visible)},update(h,u){l.forEach(({bridge:d,plan:m},g)=>{d.visible=g<h,m.visible=!1}),c.forEach((d,m)=>d.visible=!u&&m===h)}}}function Bx(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),A={},r={},o=s[0].morphTargetsRelative,a=new Et;let l=0;for(let c=0;c<s.length;++c){const h=s[c];let u=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;A[d]===void 0&&(A[d]=[]),A[d].push(h.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,d,c),l+=d}}if(t){let c=0;const h=[];for(let u=0;u<s.length;++u){const d=s[u].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+c);c+=s[u].attributes.position.count}a.setIndex(h)}for(const c in A){const h=Bu(A[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;a.setAttribute(c,h)}for(const c in r){const h=r[c][0].length;if(h===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[c]=[];for(let u=0;u<h;++u){const d=[];for(let g=0;g<r[c].length;++g)d.push(r[c][g][u]);const m=Bu(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;a.morphAttributes[c].push(m)}}return a}function Bu(s){let e,t,n,i=-1,A=0;for(let l=0;l<s.length;++l){const c=s[l];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;A+=c.count*t}const r=new e(A),o=new Xt(r,t,n);let a=0;for(let l=0;l<s.length;++l){const c=s[l];if(c.isInterleavedBufferAttribute){const h=a/t;for(let u=0,d=c.count;u<d;u++)for(let m=0;m<t;m++){const g=c.getComponent(u,m);o.setComponent(u+h,m,g)}}else r.set(c.array,a);a+=c.count*t}return i!==void 0&&(o.gpuType=i),o}function Iu(s,e){if(e===Kf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Dl||e===nd){let t=s.getIndex();if(t===null){const r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Dl)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const A=s.clone();return A.setIndex(i),A.clearGroups(),A}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Ix(){const s=new ut,e=new Map,t=new bt({color:15388065,roughness:.94}),n=new bt({color:16771266,roughness:.95}),i=new bt({color:12880710,metalness:.28,roughness:.47}),A=new bt({color:7439432,roughness:.9}),r=new bt({color:9808464,roughness:.88}),o=new Lt({color:new _e(2.8,1.55,.45)}),a=new Lt({color:new _e(1.35,.78,.27)}),l=new Mn(1,10,8);function c(g,p,f,_,x,G=[1,1,1],v=0){const y=g.index?g.toNonIndexed():g.clone();y.scale(...G).rotateZ(v).translate(f,_,x),e.has(p)||e.set(p,[]),e.get(p).push(y)}const h=(g,p,f,_,x,G,v,y=0)=>c(l,g,p,f,_,[x,G,v],y),u=(g,p,f,_,x,G,v,y=.035)=>c(new Oo(x,G,v,2,y),g,p,f,_),d=(g,p,f,_)=>c(new nA(g,p,10,48,Math.PI),f,0,1.26,_);d(.95,.185,t,0),d(1.09,.086,A,0),d(.8,.025,a,.055);for(const g of[-1,1]){const p=.95*g;u(t,p,.63,0,.34,1.4,.38,.085),u(n,p,.055,0,.59,.38,.57,.085),u(i,p,.28,0,.48,.065,.49,.02),u(n,p,1.245,0,.46,.18,.49,.05),u(i,p,1.122,0,.41,.052,.43,.018),u(a,g*.79,.62,.055,.04,1.29,.04,.015);for(const f of[-1,1])d(.945,.025,i,f*.178),u(i,p,.706,.19*f,.042,.83,.035,.01),h(i,p,.705,.203*f,.116,.152,.04),c(new XA(1),o,p,.705,.245*f,[.061,.104,.037]);for(let f=0;f<9;f++){const _=f%3;h(f%2?r:A,p+g*(.22+.078*_),.12+f%4*.05,.31-.09*f,.085,.17,.09,g*(.3+f*.09))}}for(const g of[-1,1]){const p=g===1?32:23;for(let f=0;f<p;f++){const _=f/p,x=.28+_*1.27,G=.054*Math.sin(f*4.1),v=g*(1.065+G)*Math.cos(x),y=1.26+(1.065+G)*Math.sin(x);if(h(f%3?A:r,v,y,.103+.068*Math.sin(f*2.4),.112,.157,.102,g*(f%4)*.55),f%6===2){for(let E=0;E<5;E++)h(n,v+.05*Math.cos(1.257*E),y+.05*Math.sin(1.257*E),.244,.041,.044,.031);h(i,v,y,.264,.032,.032,.028)}}for(let f=0;f<2;f++)for(let _=0;_<(g===1?11:6)-f*3;_++){const x=g*(.995-f*.225+.04*Math.sin(_)+.044*(_%2?1:-1));h(_%3?r:A,x,1.79+.21*f-.074*_,.245,.063,.104,.04,_%2?-.68:.68)}}u(i,0,2.01,0,.039,.32,.04),c(new nA(.174,.019,8,32),i,0,1.865,0),c(new XA(1),o,0,1.865,0,[.083,.143,.078]),c(new XA(1),o,0,1.865,0,[.13,.047,.058]);for(const[g,p]of e){s.add(new et(Bx(p),g));for(const f of p)f.dispose()}l.dispose();const m=new pA(16760680,.72,2.35);return m.position.set(0,1.78,.24),s.add(m),s.userData.pulse=g=>{m.intensity=.69+.14*Math.sin(g*1.8)},s}const qn=St(Ld,2),Dx=St([1.29,6.23],2),Vi=[Ri[0]-3.33,Ri[1]],Nx="varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Px=`varying vec3 v;
float hash(float n){return fract(sin(n)*43758.5453);}
float noise(float x){float i=floor(x);return mix(hash(i),hash(i+1.),smoothstep(0.,1.,x-i));}
void main(){
 vec3 d=normalize(v);
 float h=d.y, az=atan(d.z,d.x);
 float dist=length(d-normalize(vec3(1.,.036,.216)));
 vec3 c=mix(vec3(1.37,.39,.15),vec3(.132,.26,.63),smoothstep(-.003,.212,h));
 c=mix(c,vec3(.35,.27,.53),1.-smoothstep(-.56,-.035,h));
 c+=vec3(.89,.28,.093)*exp(-7.8*dist)+vec3(1.07,.37,.08)*exp(-22.*dist);
 c+=vec3(5.,4.9,2.9)*(1.-smoothstep(.024,.026,dist));
 for(int i=0;i<3;i++){
   float k=float(i),a=az*7.+12.3*k;
   float ridge=.16*noise(a)+.046*noise(3.9*a)+.016*noise(16.*a)+.005*noise(74.*a);
   ridge*=smoothstep(.11,.53,abs(az-.18));
   ridge-=.056+.043*k;
   vec3 rock=mix(vec3(.38,.36,.49),vec3(.135,.21,.39),k*.35);
   rock+=.105*vec3(1.,.65,.4)*noise(11.*a+h*36.);
   rock=mix(rock,vec3(.96,.628,.525),.66*(1.-smoothstep(-.065,.08,h)));
   c=mix(c,rock,(1.-smoothstep(ridge-.01,ridge+.002,h))*.82);
 }
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function Du(s,e){const t=new ut,n=e?[11.8,7,4.7]:[4.8,4.8,4.8];s.scale.set(...n),t.add(s);const i=[-1,1].map((c,h)=>{const u=new et(new Mc(e?.213:.15,32),new Lt({color:9992266}));return u.position.set(c*n[0]*.33,n[1]*.216,n[2]*(h?.12:.111)),t.add(u),u}),A=new vd;A.moveTo(-1.54,0),A.lineTo(-1.54,2.04),A.bezierCurveTo(-1.54,3.84,1.54,3.84,1.54,2.04),A.lineTo(1.54,0);const r=new et(new bc(A),new Lt({color:16772307,transparent:!0,opacity:.86,side:On,depthWrite:!1}));e||t.add(r);const o=new pA(16758371,0,5);o.position.set(0,2,1),t.add(o);let a=e?4:0;function l(c,h){a=c?Math.min(4,a+h):0,i.forEach((u,d)=>u.material.color.setRGB(...a>.1+d*.42?[3.6,1.7,.5]:[.38,.28,.14])),r.visible=a<2.65,r.material.opacity=.86*(1-gi.smoothstep(a,.52,2.65)),o.intensity=a>.5?1.24:.05}return l(e,0),{root:t,update:l}}async function Fx(s,e,t){const[n,i]=await Promise.all(["12_Quiet_Gate_30k_2K","13_Cloudrest_Terrace_80k_4K"].map(E=>s.loadAsync("./"+E+".glb"))),A=Du(n.scene,!1),r=Du(n.scene.clone(),!0);A.root.position.set(qn[0],t+JA(...qn)-.09,qn[1]),A.root.rotation.y=Math.PI+.62;const o=new ut;o.position.set(Ri[0],Wi,Ri[1]),o.rotation.y=-Math.PI/2,i.scene.scale.setScalar(12),i.scene.position.y=-2.18,r.root.position.set(0,-.08,3.1),o.add(i.scene,r.root);const a=[];function l(E,S,R,Z,w,B,D,L=0){a.push([E,S,R,Z,w,B,D,L])}function c(E,S,R,Z){for(let w=0;w<5;w++){const B=w*1.256637;l(E+Z*Math.cos(B),S+Z*Math.sin(B),R,Z*.85,Z*.66,Z*.5,16773582,B)}l(E,S,R+.024,Z*.64,Z*.64,Z*.55,14521139)}for(const E of[-1,1]){for(let S=0;S<9;S++){const R=E*(1.7+S*.56),Z=-1.05+.13*Math.sin(S*4);l(R,Z,3.21,1.2,1.18,1.75,12031863),l(R,Z-.64,3.43,.94,1.23,1.03,12166027)}for(let S=0;S<24;S++)l(E*(1.78+.17*S),.02+.052*Math.sin(S),3.91,.39,.18,.41,6518336);for(let S=0;S<125;S++){const R=S<84,Z=S*.125,w=E*(R?4.59+.35*Math.cos(Z)+.23*Math.sin(1.4*S):1.97+(S-84)*.107),B=R?4.71-.037*S+.13*Math.sin(S):.14+.18*Math.sin(S*3),D=R?3.68+.13*Math.cos(Z*1.73):4.08+.15*Math.cos(S);l(w,B,D,.127,.252,.115,[8753220,6518851,5269300,9477457][S%4],Math.sin(S)*1.14),S%14===1&&c(w,B,D+.19,.066)}for(let S=0;S<44;S++){const R=E*(4.8-.065*S),Z=4.05+.038*S+.123*Math.cos(S*2);l(R,Z,3.68,.16,.26,.13,S%2?6521145:9606210,Math.sin(S)*1.3),S%11===3&&c(R,Z-.12,3.85,.074)}}const h=new md(new Mn(1,8,6),new bt({roughness:.97}),a.length),u=new Mt;a.forEach(([E,S,R,Z,w,B,D,L],V)=>{u.position.set(E,S,R),u.scale.set(Z,w,B),u.rotation.z=L,u.updateMatrix(),h.setMatrixAt(V,u.matrix),h.setColorAt(V,new _e(D))}),r.root.add(h),h.position.z=-3.1,h.position.y=.08;const d=new et(new Mn(132,48,28),new Ot({vertexShader:Nx,fragmentShader:Px,side:tn,depthWrite:!1}));d.renderOrder=-100;const m=new ut;m.add(d);const g=Array.from({length:4},(E,S)=>{const R=new Tc().load("./bank-"+S+".png");return R.colorSpace=Pt,R}),p=[];for(let E=0;E<4;E++){const S=[99,53,33,16][E],R=[32,23,19,15][E];for(let Z=0;Z<R;Z++){const w=(Z+.38*E)*Math.PI*2/R,B=Math.abs(Math.sin(w)),D=new eA({map:g[(Z+E)%4],color:new _e(1.14,.81,.83),depthWrite:!1,fog:!1,opacity:E===0?.66:.94}),L=new or(D),V=[-.143,-.247,-.301,-.42][E]*S+Wi+Math.sin(Z*7)*S*.034+B**4*S*.06;L.position.set(Ri[0]+S*Math.cos(w),V,Ri[1]+S*Math.sin(w)),L.scale.set(.75*S,.31*S,1),p.push([L,V]),m.add(L)}}for(let E=0;E<24;E++){const S=new or(new eA({map:g[E%4],depthWrite:!1,fog:!1,color:new _e(1.36,.92,.85),opacity:.68})),R=50+6*Math.cos(1.44*E),Z=Wi-R*(.156+.012*Math.sin(2.1*E));S.position.set(Ri[0]+R,Z,-14+E*3.8),S.scale.set(13+E%4,6+E%3,1),p.push([S,Z]),m.add(S)}const f=new Mn(.19,8,6),_=new Lt({color:new _e(5,1.86,.23)});for(const[E,S]of[[[-1.55,7.65],[-1.48,20.45]],[[3.48,36.46],[.82,47.96]]])for(let R=1;R<13;R++){const Z=R/13,w=new et(f,_);w.position.set(E[0]+(S[0]-E[0])*Z-1,.12-.63*Math.sin(Math.PI*Z),E[1]+(S[1]-E[1])*Z),m.add(w)}const x=new Bc(16756072,1.1);x.position.set(5,3,1),o.add(x);const G=[];for(let E=0;E<88;E++)G.push(new T(7*Math.sin(15.2*E),.45+3*(E%27)/27,6*Math.sin(E*4.31)));const v=new yo(new Et().setFromPoints(G),new ar({color:new _e(2.3,1.32,.43),size:.037,transparent:!0,opacity:.76}));o.add(v),e.add(A.root,o,m),o.visible=m.visible=!1;let y=0;return{setView(E){o.visible=m.visible=E},update(E,S,R,Z,w){A.update(R,w?Z:4),A.root.visible=o.visible||!(S.position.z<qn[1]&&E.position.z>qn[1]&&Math.abs(E.position.x-qn[0])<4),o.visible&&(d.position.copy(E.position),w&&(y+=Z),v.rotation.y=.021*y,p.forEach(([B,D],L)=>B.position.y=D+.19*Math.sin(L+y*.13)),r.root.visible=S.position.x<Vi[0]+1.5||E.position.x>S.position.x)}}}const Oc=2,Ux=6e4,Lx=18e4,dr={normal:{bright:1440*6e4,life:2880*6e4},demo:{bright:Ux,life:Lx}},Vo=[[-.8,4.4],[-2.4,3.8],[1.8,3.6],[-4.6,1.8],[.3,5.7],[0,11]],Yt=[4.8,1],Hi=[-.4,6.2],gn=s=>s==="A"?"B":"A";function fr(s="normal"){return{version:Oc,mode:s,players:{A:{balance:0,collected:[]},B:{balance:0,collected:[]}},lamps:[],memories:[],growth:0,offset:0,round:1}}function jt(s,e){const t=dr[s.mode||"demo"],n=Math.max(0,e-s.lastLitAt);return n>=t.life?"ash":n>=t.bright?"dim":"bright"}function So(s,e){const t=dr[s.mode||"demo"],n=Math.max(0,e-s.lastLitAt);return n>=t.life?0:n<t.bright?1-.55*(n/t.bright):.45*(1-(n-t.bright)/(t.life-t.bright))}function Ox(s,e,t=Date.now()){const n=structuredClone(s),i=o=>({ok:!1,state:s,message:o}),A=e.player,r=n.players[A];if(!r)return i("This resident is unavailable.");if(e.type==="collect")return e.island!==A?i("Gather glows on your own island."):!Number.isInteger(e.index)||e.index<0||e.index>=Vo.length?i("This glow is unavailable."):e.index===5&&n.growth<1?i("The grove opens when a friend tends your lantern."):r.collected.includes(e.index)?i("You have already gathered this glow."):r.balance>=6?i("Your lantern holds enough light for now."):(r.collected.push(e.index),r.balance++,{ok:!0,state:n,message:r.balance===3?"Enough light for a visit. Follow the small arch by the path.":"A little glow, found."});if(e.type==="place")return e.island!==gn(A)?i("Leave your lantern on your friend’s island."):n.lamps.some(o=>o.island===e.island)?i("A lantern is already waiting here."):r.balance<3?i(`Gather ${3-r.balance} more ${3-r.balance===1?"glow":"glows"} at home first.`):(r.balance-=3,n.lamps.push({id:`lamp-${e.island}-${n.round}`,mode:n.mode,island:e.island,sender:A,recipient:gn(A),createdAt:t,lastLitAt:t,respondedAt:null,growthGranted:!1}),{ok:!0,state:n,message:"Your light is here for them. You can return home whenever you like."});if(e.type==="renew"){const o=n.lamps.find(a=>a.id===e.lampId);return!o||e.island!==o.island?i("No lantern is waiting here."):o.recipient!==A||e.island!==A?i("This light is waiting for your friend."):o.growthGranted?i("You have already tended this light. The memory stays."):jt(o,t)==="ash"?i("The light rests. A trace of their visit remains."):r.balance<1?i("Find one glow at home to tend this light."):(r.balance--,o.respondedAt=t,o.lastLitAt=t,o.growthGranted=!0,n.growth++,{ok:!0,state:n,message:n.growth===1?"A light, returned. Your shared path has opened.":"A light, returned. Another light joins your shared path.",milestone:n.growth===1})}if(e.type==="nextVisit"){if(e.island!==A)return i("Return home before preparing another visit.");if(!n.lamps.length||n.lamps.some(o=>!o.growthGranted&&jt(o,t)!=="ash"))return i("A light is still waiting. You can explore or return later.");n.memories.push(...n.lamps),n.lamps=[],n.round++;for(const o of Object.values(n.players))o.collected=[];return{ok:!0,state:n,message:"Fresh glows along the path. Your shared memories stay."}}return i("This action is unavailable.")}function Vc(s){if(!s||s.version!==Oc||!dr[s.mode]||!s.players||!Array.isArray(s.lamps)||s.lamps.length>2||!Array.isArray(s.memories)||!Number.isSafeInteger(s.round)||s.round<1||!Number.isSafeInteger(s.growth)||s.growth<0||!Number.isFinite(s.offset)||s.offset<0||s.mode==="normal"&&s.offset!==0)return!1;for(const n of["A","B"]){const i=s.players[n];if(!i||!Number.isInteger(i.balance)||i.balance<0||i.balance>6||!Array.isArray(i.collected)||new Set(i.collected).size!==i.collected.length||i.collected.some(A=>!Number.isInteger(A)||A<0||A>=6))return!1}const e=new Set,t=new Set;for(const n of[...s.lamps,...s.memories]){if(!n||e.has(n.id)||typeof n.id!="string"||!["A","B"].includes(n.sender)||n.recipient!==gn(n.sender)||n.island!==n.recipient||!dr[n.mode]||n.mode!==s.mode||typeof n.growthGranted!="boolean"||!Number.isFinite(n.createdAt)||!Number.isFinite(n.lastLitAt)||n.lastLitAt<n.createdAt||(n.growthGranted?!Number.isFinite(n.respondedAt)||n.respondedAt<n.createdAt||n.respondedAt!==n.lastLitAt:n.respondedAt!==null))return!1;e.add(n.id)}for(const n of s.lamps){if(t.has(n.island))return!1;t.add(n.island)}return s.growth===[...s.lamps,...s.memories].filter(n=>n.growthGranted).length}function Vx(s){if(!s||s.version!==1)return null;const e={...fr("demo"),...s,version:Oc,mode:"demo",memories:[],round:1};return e.lamps=(s.lamps||[]).map(t=>({...t,mode:"demo"})),Vc(e)?e:null}const La={normal:"between-islands-v3-normal",demo:"between-islands-v3-challenge"},Wx=35e3,nt=["Doorstep","Seabreeze Atoll","Ember Caldera"].map((s,e)=>{const t=fn[e],n=t.lamps.length,i=[7,10,13][e],A=[Wx,45e3,55e3][e];return{name:s,target:n,capacity:i,refillMs:A,pickupAmount:1,...t}}),Wc=nt.at(-1).lamps;function Nu(){return{balance:0,collected:[],returned:!1,placed:0}}function Hc(s,e=0,t="demo"){return{version:4,mode:t,level:e,phase:"playing",startedAt:s,refillAt:s+nt[e].refillMs,endingReward:null,clearedAt:null,id:"A",island:"A",offset:0,growth:0,serial:0,players:{A:Nu(),B:Nu()},lamps:[],archive:[],results:[]}}function Hx(s,e,t,n,i){if(e){const o={...structuredClone(e),mode:e.mode??"demo"};if(o.mode!==s||!zx(o))throw new Error("Invalid island save");const a=i+o.offset;return o.version===3&&Qx(o,a),o.endingReward??=null,o.phase==="finished"?Yd(o):zc(o,a)}const A=Vc(t)&&t.mode===s?t:null,r=Hc(i+(A?.offset??0),0,s);if(!A)return r;n?.mode===s&&["A","B"].includes(n.id)&&["A","B"].includes(n.island)&&(r.id=n.id,r.island=n.island),r.offset=A.offset,r.growth=A.growth,r.archive=A.memories.slice();for(const o of["A","B"])r.players[o].balance=A.players[o].balance,r.players[o].collected=A.players[o].collected.slice();for(const o of A.lamps)r.lamps.push({...o,level:0,slot:0,id:++r.serial}),r.players[o.sender].placed++,o.growthGranted&&(r.players[o.recipient].returned=!0);return r}function go(s,e){const t=s.clearedAt??e;return s.lamps.filter(n=>jt(n,t)!=="ash").length}function zx(s){if(!s||!["normal","demo"].includes(s.mode)||s.mode==="normal"&&s.offset!==0||![3,4].includes(s.version)||!Number.isInteger(s.level)||!nt[s.level]||!["playing","cleared","finished"].includes(s.phase)||!["A","B"].includes(s.id)||!["A","B"].includes(s.island)||![s.offset,s.startedAt,s.refillAt,s.serial,s.growth].every(A=>Number.isSafeInteger(A)&&A>=0)||!Array.isArray(s.lamps)||!Array.isArray(s.archive)||!Array.isArray(s.results)||s.endingReward&&(s.endingReward.journeyId!==s.mode||s.endingReward.version!==1||s.endingReward.unlocked!==!0||!Number.isFinite(s.endingReward.unlockedAt)))return!1;const e=nt[s.level],t=s.version===3,n=s.phase!=="playing";if(n!==Number.isFinite(s.clearedAt)||s.phase==="finished"&&s.level!==2||s.results.length!==s.level+Number(n)||!s.results.every((A,r)=>A?.level===r&&A.live>=nt[r].target&&Number.isFinite(A.seconds)))return!1;for(const A of["A","B"]){const r=s.players?.[A];if(!r||!Number.isInteger(r.balance)||r.balance<0||r.balance>(t?9:Math.max(9,e.capacity))||typeof r.returned!="boolean"||!Number.isInteger(r.placed)||!Array.isArray(r.collected)||new Set(r.collected).size!==r.collected.length||r.collected.some(o=>!Number.isInteger(o)||!(e.points[o]||t&&s.level===0&&o===7)))return!1}const i=new Set;for(const A of s.lamps){const r=A?.island+"-"+A?.slot;if(!A||i.has(r)||A.level!==s.level||!Number.isInteger(A.slot)||!(t?Wc:e.lamps)[A.slot]||!["A","B"].includes(A.sender)||A.island!==gn(A.sender)||A.mode!==s.mode||!Number.isFinite(A.lastLitAt)||typeof A.growthGranted!="boolean")return!1;i.add(r)}return!0}function Qx(s,e){const t=nt[s.level],n=s.clearedAt??e;s.version=4;const i=[];for(const A of["A","B"]){s.players[A].collected=[];const r=new Set(t.lamps.keys()),o=l=>jt(l,n)==="ash"?2:Number(l.growthGranted),a=s.lamps.filter(l=>l.island===A).sort((l,c)=>o(l)-o(c)||c.lastLitAt-l.lastLitAt);for(const l of a){if(!r.size){s.archive.push(l);continue}r.has(l.slot)||(l.slot=r.values().next().value),r.delete(l.slot),i.push(l)}}s.lamps=i,s.phase==="playing"&&Xd(s,e)}function Xd(s,e){const t=go(s,e),n=s.level;t>=nt[n].target&&s.players.A.returned&&s.players.B.returned&&(s.phase="cleared",s.clearedAt=e,s.results.push({level:n,live:t,seconds:Math.max(0,Math.round((e-s.startedAt)/1e3))}))}function Yd(s){return s.endingReward||s.results.length!==3||s.results[2].live<nt[2].target?s:{...s,endingReward:{version:1,journeyId:s.mode,unlocked:!0,unlockedAt:s.clearedAt,lastVisitedAt:null,revealSeen:!1}}}function Xx(s,e){return{...Hc(e,0,s.mode),growth:s.growth,serial:s.serial,archive:s.archive.concat(s.lamps),endingReward:s.endingReward}}function Jd(s,e,t){const n=Hc(e,t,s.mode);return n.archive=s.archive.concat(s.lamps),n.results=s.results,n.growth=s.growth,n.offset=s.offset,n.serial=s.serial,n.endingReward=s.endingReward,n}function zc(s,e){if(s.phase==="cleared"&&e>=s.clearedAt+2e3)return s.level===nt.length-1?Yd({...s,phase:"finished"}):Jd(s,e,s.level+1);if(s.phase!=="playing"||e<s.refillAt)return s;const t={};for(const i of["A","B"])t[i]={...s.players[i],collected:[]};const n=nt[s.level].refillMs;return{...s,players:t,refillAt:e+n-(e-s.refillAt)%n}}function Yx(s,e,t){const n=zc(s,t),i=g=>({ok:!1,state:n,message:g});if(s.phase!=="playing")return i("Stage complete.");if(e.type==="retry")return{ok:!0,state:Jd(n,t,n.level),message:"Stage restarted."};const A=structuredClone(n),{id:r,island:o,level:a,players:l,lamps:c}=A,h=r===o,u=l[r],d=nt[a];let m="";switch(e.type){case"switch":A.id=gn(r),A.island=A.id;break;case"travel":A.island=gn(o);break;case"collect":if(!h||!Number.isInteger(e.index)||!d.points[e.index]||u.collected.includes(e.index))return i("That glow is unavailable.");if(u.balance>=d.capacity)return i("Your lantern is full.");u.collected.push(e.index);const g=Math.min(d.pickupAmount,d.capacity-u.balance);u.balance+=g,m="+"+g+(g===1?" glow":" glows");break;case"place":case"renew":{const p=e.slot;if(!Number.isInteger(p)||!d.lamps[p])return i("Choose a lantern circle.");const f=c.find(x=>x.island===o&&x.slot===p),_=f&&jt(f,t)!=="ash";if(e.type==="place"){if(h||_)return i("Choose an open circle on your friend’s island.");if(u.balance<3)return i("Gather three glows at home.");f&&(A.archive.push(f),c.splice(c.indexOf(f),1)),u.balance-=3,u.placed++,c.push({level:a,slot:p,id:++A.serial,mode:s.mode,island:o,sender:r,recipient:o,createdAt:t,lastLitAt:t,respondedAt:null,growthGranted:!1}),m="Placed at "+o+"’s home · +1 lit lantern"}else{if(!h||!_||f.id!==e.lampId||f.growthGranted)return i("This lantern cannot be tended.");if(!u.balance)return i("Gather one glow first.");u.balance--,u.returned=!0,f.lastLitAt=f.respondedAt=t,f.growthGranted=!0,A.growth++,m=r+" tended "+f.sender+"’s light · +1 shared growth"}break}default:return i("Action unavailable.")}return Xd(A,t),{ok:!0,state:A,message:m}}const Jx=s=>s+(s===1?" glow":" glows"),Pu=(s,e)=>Math.max(0,Math.ceil((s.lastLitAt+dr[s.mode].life-e)/1e3));function Fu(s){return s>=3600?Math.floor(s/3600)+"h "+Math.floor(s/60%60)+"m":Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}function jx(s,e){const{id:t,island:n,players:i,lamps:A,level:r}=s,o=gn(t),a=t===n,l=i[t],c=i[o],h=nt[r],u=h.points.length-l.collected.length,d=A.filter(B=>jt(B,e)!=="ash"),m=A.filter(B=>!d.includes(B)),g=Math.max(0,h.target-d.length),p=B=>d.filter(D=>D.island===B&&!D.growthGranted).sort((D,L)=>D.lastLitAt-L.lastLitAt)[0],f=p(t),_=p(o),x=B=>h.lamps.findIndex((D,L)=>!d.some(V=>V.island===B&&V.slot===L)),G=m.length?m.length+" lantern"+(m.length===1?"":"s")+" went out at "+[...new Set(m.map(B=>B.island+"’s"))].join(" & ")+(g?" · "+g+" more needed":" · Light goal met"):"",v=(B,D,L,V)=>({action:B,title:D,detail:L,slot:V,out:G}),y=B=>v("switch","Switch to "+o,B),E=B=>v("home","Return home as "+t,B),S=B=>u?v("collect",t+" · Gather all",B):v("wait","Wait for glows to refill",B);if(!l.returned&&f){const B="Tend "+o+"’s lantern at home for 1 glow.";return a?l.balance?v("renew",t+" · Tend "+(f.slot+1)+" at home","Spend 1 glow to extend "+o+"’s light. The count stays the same.",f.slot):S(B):E(B)}if(!c.returned&&_)return y(o+" needs to tend your lantern at home for 1 glow.");if(!l.returned&&c.returned)return y(o+" must place a lantern at your home so you can tend it.");const R=m.find(B=>B.island===o)?.slot??x(o);if(R===-1)return y("All spots at "+o+"’s are lit. Place a light at "+t+"’s home.");const Z=m.some(B=>B.island===o&&B.slot===R),w=c.returned?"Both tended. "+g+" more to go.":"Give "+o+" a lantern to tend.";if(l.balance<3){const B=3-l.balance;return a?!u&&l.returned&&c.returned&&c.balance>=3&&x(t)!==-1?y(o+" has enough glows to place a light at your home."):S(l.returned&&c.returned?"Both tended. Place "+g+" more "+(g===1?"light":"lights")+" across both homes.":"One trip covers "+h.target+" lanterns and one tend."):E("Gather "+Jx(B)+" to place another light at "+o+"’s.")}return a?v("visit",t+" · Visit "+o+"’s island","Place a light for 3 glows. "+w):v("place",t+" · Place "+(R+1)+" at "+o+"’s home",(Z?"Replace the ashes":"Add a light")+" for 3 glows. "+w,R)}const j=s=>document.getElementById(s),Ns=s=>Date.now()+s.offset,DA=(s,[e,t])=>Math.hypot(s.position.x-e,s.position.z-t);function Kx(s,e,t){return Wc.map(([n,i])=>{const A=new ut;A.position.set(n,t+.06,i),s.add(A);const r=e.pad.clone(),o=e.ring.clone(),a=e.halo.clone(),l=e.ash.clone(),c=e.lantern.clone();r.visible=o.visible=a.visible=!0,r.scale.set(.64,1,.64),r.position.set(0,-.06,0),o.scale.setScalar(.73),o.position.set(0,.015,0),o.material=o.material.clone(),a.position.set(0,.025,0),a.material=a.material.clone(),l.position.set(0,0,0);const h=[];c.traverse(d=>{d.isMesh&&(d.material=d.material.clone(),d.material.emissive.set(16756293),h.push(d.material))});const u=new pA(16759906,0,2.2);return u.position.y=.32,A.add(r,o,a,l,c,u),{group:A,ring:o,ash:l,lantern:c,light:u,halo:a,materials:h}})}function qx(s){let e,t,n=!1,i=null,A=0,r=0;const{actor:o,ground:a,scene:l,coins:c}=s,h=j("challenge");let u=!1,d=!1,m=!1,g=!1;async function p(J,ne=!1){if(!(g||J===m||!e?.endingReward?.unlocked||s.busy())&&!(J&&!ne&&(!n||!s.nearGate()))){u&&f(!1),G=null,g=!0,j("completed").inert=!0,s.stopWalk();try{if(J&&!await s.endingReady()){e.phase==="finished"&&(n=!0,ee()),s.say("The view could not load. Try again from Island trail.",6);return}const P=j("view-fade");P.hidden=!1,await P.animate([{opacity:0},{opacity:1}],{duration:320,fill:"forwards"}).finished;const Q=s.setView(J,J&&!e.endingReward.revealSeen);m=J,document.body.classList.toggle("cloudrest",J),j("view-controls").hidden=!J,j("skip-view").hidden=!Q,j("frame-view").hidden=Q,J&&(e.endingReward.lastVisitedAt=Ns(e)),E(),ee(),await P.animate([{opacity:1},{opacity:0}],{duration:380,fill:"forwards"}).finished}finally{j("view-fade").hidden=!0;for(const P of j("view-fade").getAnimations())P.cancel();g=!1,j("completed").inert=!1}}}j("map-view").onclick=()=>p(!0,!0),j("revisit").onclick=()=>p(!0,!0),j("end-swap").onclick=()=>{e.phase!=="finished"||g||m||(e.id=gn(e.id),e.island=e.id,s.enter(e),E(),ee())},j("enter-view").onclick=()=>s.nearGate()?p(!0):s.toGrove(),j("back-view").onclick=()=>p(!1),j("frame-view").onclick=s.frameGate,j("skip-view").onclick=s.skip;function f(J){D(),G!==null&&(G=null,s.stopWalk(),ee()),u=J,s.showMap(J),j("stage-menu").open=!1,h.classList.toggle("overview",J),j("trail-map").hidden=!J,J&&(ze=-100),j("trail-toggle").textContent=J?"Back to island":"Island trail"}const _=nt.map((J,ne)=>{const P=document.createElement("button");return P.onclick=()=>{ne>e.level||(f(!1),s.walk(St(J.center,ne),()=>s.say(J.name,2)))},j("trail-map").append(P),P});j("trail-toggle").onclick=()=>f(!u),window.addEventListener("keydown",J=>{m&&J.key==="Escape"&&p(!1),u&&J.key==="Escape"&&f(!1)});const x=Wc.map((J,ne)=>{const P=document.createElement("button");return P.onclick=()=>V(ne),j("circles").append(P),P});let G=null;const v=x.map((J,ne)=>{const P=document.createElement("span");return P.className="spot-number",P.hidden=!0,P.setAttribute("aria-hidden","true"),P.textContent=ne+1,h.append(P),P}),y=c.map((J,ne)=>{const P=document.createElement("button");return P.className="pin glow",P.textContent="✧",P.setAttribute("aria-label","Gather glow "+(ne+1)),P.dataset.label="Gather",P.onclick=()=>B(ne),h.append(P),P});function E(){try{localStorage.setItem(La[e.mode],JSON.stringify(e))}catch{j("save-error").hidden=!1}}function S(){if(!s.ready())return;const J=j("short-clock").checked?"demo":"normal";try{const ne=JSON.parse(localStorage.getItem(La[J]));e=Hx(J,ne,ne?null:s.previous(J),s.previousView(),Date.now())}catch{j("challenge-error").hidden=!1;return}j("advance").hidden=J==="normal",j("light-life").textContent=J==="normal"?"48 hours":"3 minutes",j("mode-label").textContent=J==="normal"?"48-hour light":"3-minute demo",t=Kx(l,s.assets(),a),document.body.classList.add("on-trail"),h.hidden=!1,s.enter(e),r=go(e,Ns(e)),E(),ee()}function R(J){if(!Z())return;G=null,J.type!=="collect"&&D();const ne=Yx(e,J,Ns(e));e=ne.state,E(),ne.ok&&(["place","renew"].includes(J.type)&&(i=J.slot,s.animate(J.type,St(nt[e.level].lamps[i],e.level))),J.type==="collect"&&s.burst(c[J.index].position),["switch","travel","retry"].includes(J.type)&&s.enter(e),e.phase==="cleared"&&(s.burst(o.position.clone().add(new T(0,1,0))),j("stage-menu").open=!1)),s.say(e.phase==="playing"?ne.message:"",1.6),ee()}const Z=()=>!m&&!g&&e.phase==="playing"&&!s.busy()&&!u,w=J=>e.lamps.find(ne=>ne.slot===J&&ne.island===e.island);function B(J){D();const ne=nt[e.level].points[J];!Z()||!ne||!c[J].visible||s.walk(St(ne,e.level),()=>R({type:"collect",index:J}))}function D(){d&&(d=!1,s.stopWalk(),ee())}function L(){if(!Z()||e.id!==e.island)return;const J=z();if(!J){d=!1,ee();return}d=!0,ee();const ne=J.i;s.walk(St(nt[e.level].points[ne],e.level),()=>{d&&(R({type:"collect",index:ne}),L())})}function V(J,ne=!1){if(!Z()||x[J].disabled||x[J].hidden)return;D();const P=e.id===e.island,Q=w(J),ae={type:P?"renew":"place",slot:J,lampId:Q?.id},oe=dx(nt[e.level].lamps[J]),se=St(nt[e.level].lamps[J],e.level);if(!P&&e.level===2){if((ne||G===J&&!s.walking())&&DA(o,se)<1.15)return s.stopWalk(),R(ae);G=J,s.walk(St(oe,e.level),ee),ee();return}s.walk(St(oe,e.level),()=>R(ae))}function z(){return nt[e.level].points.map((J,ne)=>({i:ne,d:DA(o,St(J,e.level))})).filter(({i:J})=>c[J].visible).sort((J,ne)=>J.d-ne.d)[0]}function W(){if(n&&s.nearGate())return p(!0);if(D(),!Z())return;const J=z();if(J?.d<.95)return R({type:"collect",index:J.i});const ne=nt[e.level].lamps.map((P,Q)=>({i:Q,d:DA(o,St(P,e.level))})).filter(({i:P,d:Q})=>Q<1.15&&!x[P].disabled&&!x[P].hidden).sort((P,Q)=>P.d-Q.d)[0];if(ne)return V(ne.i,!0);if(DA(o,St(nt[e.level].arch,e.level))<1)return R({type:"travel"});s.say("Move closer to a glow, a circle or the arch.",2)}j("gather").onclick=()=>d?D():L(),j("cross").onclick=()=>{G!==null&&(G=null,ee()),D(),Z()&&s.walk(St(nt[e.level].arch,e.level),()=>R({type:"travel"}))},j("swap").onclick=()=>R({type:"switch"}),j("retry").onclick=()=>{Z()&&confirm("Restart this stage? Keep all shared growth and completed stages.")&&(j("stage-menu").open=!1,R({type:"retry"}))},j("advance").onclick=()=>{!Z()||e.mode!=="demo"||(e.offset+=nt[e.level].refillMs,ke(),E(),ee())},j("stage-motion").onclick=s.motion,j("stage-bloom").onclick=s.bloom,j("view-grove").onclick=()=>{n=!0,ee(),s.toGrove()},j("recap").onclick=()=>{f(!1),n=!1,ee()},j("replay").onclick=()=>{confirm("Play all three stages again? Your shared growth will stay.")&&(e=Xx(e,Date.now()),n=!1,E(),s.enter(e),ee())},j("start-normal").onclick=S,j("short-clock").onchange=()=>{j("clock-note").textContent=j("short-clock").checked?"Demo · 3 minutes per lantern":"48 hours per lantern",j("challenge-error").hidden=!0},window.addEventListener("storage",J=>{e&&J.key===La[e.mode]&&location.reload()});function $(J){const ne=jx(e,J);G!==null?(ne.slot=G,ne.title=(s.walking()?"Walking to ":"Place "+(G+1)+" · ")+nt[e.level].names[G],ne.detail=s.walking()?"Confirm at the circle when you arrive.":"Press E or tap Place "+(G+1)+" again to spend 3 glows."):ne.action==="place"&&e.level===1?ne.detail="Choose a numbered shore circle. Placement costs 3 glows.":ne.action==="place"&&e.level===2&&(ne.detail="Choose a trail. Confirm at the circle for 3 glows."),d&&(ne.title="Gathering · "+e.players[e.id].balance+" / "+nt[e.level].capacity+" glows",ne.detail="Following the sparks home. Stop anytime.");const P=s.busy();P?j("stage-actions").setAttribute("aria-busy","true"):j("stage-actions").removeAttribute("aria-busy");const Q=x[ne.slot]??{visit:j("cross"),home:j("cross"),collect:j("gather"),switch:j("swap")}[ne.action];for(const oe of j("stage-actions").querySelectorAll("button"))oe.classList.toggle("next",!P&&!d&&oe===Q),P&&(oe.disabled=!0);const ae=(oe,se)=>{j(oe).textContent!==se&&(j(oe).textContent=se)};ae("hint",P?s.placing()?"Placing your lantern…":"Tending the lantern…":ne.title),ae("why",P?"":ne.detail),j("outage").hidden=!ne.out,ae("outage",ne.out)}function pe(J){const P="Refill in "+Math.max(0,Math.ceil((e.refillAt-J)/1e3))+"s";j("refill").textContent!==P&&(j("refill").textContent=P);let Q=null;for(const oe of e.lamps)jt(oe,J)!=="ash"&&(!Q||oe.lastLitAt<Q.lastLitAt)&&(Q=oe);const ae=j("expiry");if(ae.hidden=!Q,Q){const oe=Pu(Q,J),se=Q.island+"’s home · Lantern "+(Q.slot+1)+" goes out in "+Fu(oe);ae.textContent!==se&&(ae.textContent=se),ae.classList.toggle("soon",oe<=30)}j("stage-menu").open&&(j("lamp-times").textContent=e.lamps.map(oe=>{const se=Math.ceil(So(oe,J)*100);return oe.island+"’s home · Lantern "+(oe.slot+1)+" · "+(se?se+"% · "+Fu(Pu(oe,J))+" left":"Out · "+oe.sender+" can replace it")}).join(`
`))}function ee(){const{id:J,island:ne,level:P,players:Q,phase:ae}=e,oe=nt[P],se=J===ne,We=Q[J],yt=Ns(e),Je=go(e,yt);r=Je;const Ke=ae==="playing",Be=ae==="finished";j("map-view").hidden=!e.endingReward?.unlocked,j("trail-toggle").hidden=!Ke&&!(Be&&n),_.forEach((me,C)=>{me.disabled=C>P,me.textContent=nt[C].name+(C>P?" · Locked":C<P||Be?" ✓":" · Active")}),t.forEach((me,C)=>{if(me.group.visible=!1,!oe.lamps[C])return;const[Ve,Fe]=St(oe.lamps[C],P);me.group.position.set(Ve,s.floorAt(Ve,Fe)+.06,Fe)}),j("stage-panel").hidden=!Ke,j("stage-actions").hidden=!Ke,j("stage-menu").hidden=!Ke,j("stage-clear").hidden=ae!=="cleared",j("completed").hidden=!Be||n,j("recap").hidden=!Be||!n,j("advance").textContent="Advance time · "+oe.refillMs/1e3+"s",j("stage-name").textContent=oe.name+" · "+(P+1)+" / 3",j("live-count").textContent="Lit now · "+Je+" / "+oe.target,j("segments").replaceChildren(...Array.from({length:oe.target},(me,C)=>{const Ve=document.createElement("i");return C<Je&&(Ve.className="lit"),Ve}));for(const me of["A","B"]){const C=Q[me].returned;j("tend-"+me).textContent=me+(C?" ✓ Tended":" · Must tend"),j("tend-"+me).classList.toggle("done",C)}j("location").textContent="Resident "+J+" · "+(se?"Your island":ne+"’s island"),j("balance").textContent=We.balance,j("balance").nextElementSibling.textContent="/ "+oe.capacity+" glows",j("growth").textContent=e.growth,j("objective").hidden=!Ke,j("chapter").textContent=P===2?"Open the Quiet Gate":"Open the bridge to "+nt[P+1].name,j("goal").textContent="Keep "+oe.target+" lit at once across both homes. A and B must each tend one received light.",j("glow-status").hidden=!0,j("swap").disabled=j("cross").disabled=!1,j("swap").textContent="Switch to "+gn(J),j("cross").textContent=se?"Visit friend":"Return home",j("gather").hidden=!se,j("stage-growth").textContent=e.growth+" shared growth",c.forEach((me,C)=>{const Ve=oe.points[C];if(me.visible=Ke&&se&&!!Ve&&!We.collected.includes(C)&&We.balance<oe.capacity,Ve){const[Fe,ot]=St(Ve,P);me.position.set(Fe,s.floorAt(Fe,ot)+.5,ot)}y[C].hidden=!0,Ve&&(y[C].dataset.label="Gather +"+Math.min(oe.pickupAmount,oe.capacity-We.balance))});const be=Math.min(oe.capacity-We.balance,c.reduce((me,C,Ve)=>me+(C.visible?oe.pickupAmount:0),0));j("find-glow").hidden=be<=0||d,j("find-glow").textContent="✧ Find a glow · "+be+" left",j("gather").disabled=be<=0,j("gather").textContent=d?"Stop":We.balance>=oe.capacity?"Full · "+We.balance:"Gather all",x.forEach((me,C)=>{if(!oe.lamps[C]){me.hidden=me.disabled=!0;return}const Ve=w(C),Fe=Ve&&jt(Ve,yt)!=="ash";if(me.hidden=se&&(!Fe||Ve.growthGranted),me.disabled=se?!Fe||Ve.growthGranted||!We.balance:!!Fe||We.balance<3,me.textContent=(se?"Tend ":Fe?"Lit ":"Place ")+(C+1),P>0){const ot=document.createElement("small");ot.textContent=oe.names[C],me.append(ot)}me.setAttribute("aria-label",(se?"Tend ":Fe?"Lit ":"Place ")+(C+1)),me.title=se?"Extend a received light · 1 glow":Fe?"Already lit":"Add one light · 3 glows"}),j("circles").hidden=x.every(me=>me.hidden),j("stage-actions").classList.toggle("with-slots",!j("circles").hidden),Ke&&($(yt),pe(yt)),j("stage-clear").textContent=P===2?"The Quiet Gate awaits.":"The bridge to "+nt[P+1].name+" is lit.",Be&&(j("end-swap").textContent="Switch to "+gn(e.id),j("revisit").hidden=!e.endingReward?.lastVisitedAt,j("history").replaceChildren(...e.results.map(({level:me,live:C,seconds:Ve})=>{const Fe=document.createElement("p");return Fe.textContent=nt[me].name+"  ·  "+C+" lights  ·  "+Math.floor(Ve/60)+"m "+Ve%60+"s",Fe})),j("total-growth").textContent=e.growth+" shared growth · Both residents tended a light in every stage.")}function ke(){const J=Ns(e),ne=r-go(e,J),P=zc(e,J);if(P!==e){const Q=e.phase==="cleared";e=P,E(),Q&&(s.enter(e,e.phase==="playing"),e.phase==="playing"&&s.say("Follow the lights to "+nt[e.level].name+".",5)),ee()}else ne&&ee();e.phase==="playing"&&(ne>0&&s.say(ne+(ne===1?" lantern went out.":" lanterns went out.")+" Your tending progress stays.",5),pe(J))}function Ye(J,ne){if(m){!s.revealing()&&!g&&!e.endingReward.revealSeen&&(e.endingReward.revealSeen=!0,E(),j("skip-view").hidden=!0,j("frame-view").hidden=!1),t.forEach(Be=>Be.group.visible=!1),c.forEach(Be=>Be.visible=!1);return}const P=s.nearGate(),Q=n&&e.phase==="finished";if(j("enter-view").hidden=!Q||u,Q){const Be=P?"Enter the view":s.walking()?"Walking to the gate…":"Walk to the Quiet Gate";j("enter-view").textContent!==Be&&(j("enter-view").textContent=Be),j("enter-view").disabled=g||!P&&s.walking()}G!==null&&!s.walking()&&DA(o,St(nt[e.level].lamps[G],e.level))>=1.15&&(G=null,ee()),d&&!s.walking()&&D(),ne-A>120&&(A=ne,ke()),!s.busy()&&j("stage-actions").hasAttribute("aria-busy")&&ee();const ae=e.clearedAt??Ns(e),oe=e.id===e.island;if(t.forEach(({group:Be,lantern:be,ring:me,ash:C,light:Ve,halo:Fe,materials:ot},Ze)=>{const b=w(Ze),k=b?So(b,ae):0;Be.visible=!!nt[e.level].lamps[Ze]&&(!!b||!oe),be.visible=k>0&&!(s.placing()&&i===Ze),C.visible=!!b&&!k,me.material.color.set(k?16769184:13153678),Fe.material.opacity=k*.6,Ve.intensity=k*.69;for(const N of ot)N.emissiveIntensity=k*.58}),j("trail-toggle").disabled=s.busy()||g,ne-ze<50)return;u&&(J.updateMatrixWorld(),_.forEach((Be,be)=>{const[me,C]=St([0,0],be),Ve=new T(me,a,C).project(J);Be.style.left=(Ve.x+1)*50+"%"}));const se=hs(o.position.z),We=Math.abs(o.position.z-se*mn)>8.5,yt=se!==e.level||We&&o.position.z<2*mn,Je=e.level===2&&e.phase==="playing"&&o.position.z>60.6;j("trail-location").hidden=!yt&&!Je;const Ke=We?"Light bridge":nt[se].name;j("trail-location").textContent=Je?"A view, waiting for us.":Ke+(e.phase==="playing"?"  ·  Goal on "+nt[e.level].name:""),_.forEach((Be,be)=>Be.classList.toggle("here",be===se)),ze=ne,v.forEach((Be,be)=>{if(Be.hidden=!0,u||e.level===0||e.phase!=="playing"||x[be].hidden||x[be].disabled)return;const me=t[be].group.position.clone();me.y+=oe?.91:.55,me.project(J),!(me.z>1||me.z<-1||Math.abs(me.x)>.95||Math.abs(me.y)>.75)&&(Be.style.left=(me.x+1)*50+"%",Be.style.top=(1-me.y)*50+"%",Be.hidden=!1)}),c.forEach((Be,be)=>{if(!Be.visible){y[be].hidden=!0;return}const me=Be.position.clone().project(J),C=.41/(J.aspect*4.1),Ve=Math.abs(me.x)<C&&me.y>-.41&&me.y<.23;y[be].hidden=Ve||me.z>1||me.z<-1||Math.abs(me.x)>.95||Math.abs(me.y)>.8,y[be].style.left=(me.x+1)*50+"%",y[be].style.top=(1-me.y)*50+"%"})}let ze=0;return{frame:Ye,interact:W,cancelHarvest:D,get unlocked(){return!!e?.endingReward?.unlocked},get active(){return!!e},get level(){return e.level},get finished(){return e?.phase==="finished"},get locked(){return g||!m&&(u||e?.phase==="cleared"||e?.phase==="finished"&&!n)}}}function $x(s){s.traverse(e=>{if(!e.isMesh)return;const t=e.material;t.metalness=0,t.roughnessMap=null,t.roughness=.94,t.normalScale.multiplyScalar(.52)})}function e_(s,e){s.traverse(t=>{if(!t.isMesh)return;const n=t.material;n.map.anisotropy=gi.clamp(e,1,8),n.map.needsUpdate=!0,n.onBeforeCompile=i=>{i.vertexShader=`varying vec3 lawnPosition;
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
   `)}})}class t_ extends fA{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new r_(t)}),this.register(function(t){return new o_(t)}),this.register(function(t){return new m_(t)}),this.register(function(t){return new g_(t)}),this.register(function(t){return new R_(t)}),this.register(function(t){return new l_(t)}),this.register(function(t){return new c_(t)}),this.register(function(t){return new h_(t)}),this.register(function(t){return new u_(t)}),this.register(function(t){return new A_(t)}),this.register(function(t){return new d_(t)}),this.register(function(t){return new a_(t)}),this.register(function(t){return new p_(t)}),this.register(function(t){return new f_(t)}),this.register(function(t){return new i_(t)}),this.register(function(t){return new k_(t)}),this.register(function(t){return new G_(t)})}load(e,t,n,i){const A=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const l=YA.extractUrlBase(e);r=YA.resolveURL(l,this.path)}else r=YA.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){i?i(l):console.error(l),A.manager.itemError(e),A.manager.itemEnd(e)},a=new Bd(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{A.parse(l,r,function(c){t(c),A.manager.itemEnd(e)},o)}catch(c){o(c)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let A;const r={},o={},a=new TextDecoder;if(typeof e=="string")A=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===jd){try{r[st.KHR_BINARY_GLTF]=new x_(e)}catch(h){i&&i(h);return}A=JSON.parse(r[st.KHR_BINARY_GLTF].content)}else A=JSON.parse(a.decode(e));else A=e;if(A.asset===void 0||A.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new I_(A,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){const h=this.pluginCallbacks[c](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,r[h.name]=!0}if(A.extensionsUsed)for(let c=0;c<A.extensionsUsed.length;++c){const h=A.extensionsUsed[c],u=A.extensionsRequired||[];switch(h){case st.KHR_MATERIALS_UNLIT:r[h]=new s_;break;case st.KHR_DRACO_MESH_COMPRESSION:r[h]=new __(A,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:r[h]=new Z_;break;case st.KHR_MESH_QUANTIZATION:r[h]=new v_;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(r),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,A){n.parse(e,t,i,A)})}}function n_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class i_{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const A=t[n];A.extensions&&A.extensions[this.name]&&A.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,A.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const A=t.json,a=((A.extensions&&A.extensions[this.name]||{}).lights||[])[e];let l;const c=new _e(16777215);a.color!==void 0&&c.setRGB(a.color[0],a.color[1],a.color[2],cn);const h=a.range!==void 0?a.range:0;switch(a.type){case"directional":l=new Bc(c),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new pA(c),l.distance=h;break;case"spot":l=new Ym(c),l.distance=h,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,l.angle=a.spot.outerConeAngle,l.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return l.position.set(0,0,0),jn(l,a),a.intensity!==void 0&&(l.intensity=a.intensity),l.name=t.createUniqueName(a.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,A=n.json.nodes[e],o=(A.extensions&&A.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(a){return n._getNodeRef(t.cache,o,a)})}}class s_{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return Lt}extendParams(e,t,n){const i=[];e.color=new _e(1,1,1),e.opacity=1;const A=t.pbrMetallicRoughness;if(A){if(Array.isArray(A.baseColorFactor)){const r=A.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],cn),e.opacity=r[3]}A.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",A.baseColorTexture,Pt))}return Promise.all(i)}}class A_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=i.extensions[this.name].emissiveStrength;return A!==void 0&&(t.emissiveIntensity=A),Promise.resolve()}}class r_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&A.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&A.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(A.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const o=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(o,o)}return Promise.all(A)}}class o_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=i.extensions[this.name];return t.dispersion=A.dispersion!==void 0?A.dispersion:0,Promise.resolve()}}class a_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&A.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&A.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(A)}}class l_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=[];t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){const o=r.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],cn)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&A.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,Pt)),r.sheenRoughnessTexture!==void 0&&A.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(A)}}class c_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&A.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(A)}}class h_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=[],r=i.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&A.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const o=r.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(o[0],o[1],o[2],cn),Promise.all(A)}}class u_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=i.extensions[this.name];return t.ior=A.ior!==void 0?A.ior:1.5,Promise.resolve()}}class d_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=[],r=i.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&A.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const o=r.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(o[0],o[1],o[2],cn),r.specularColorTexture!==void 0&&A.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,Pt)),Promise.all(A)}}class f_{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=[],r=i.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&A.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(A)}}class p_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const A=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&A.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(A)}}class m_{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const A=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,A.source,r)}}class g_{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,A=i.textures[e];if(!A.extensions||!A.extensions[t])return null;const r=A.extensions[t],o=i.images[r.source];let a=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(a=l)}return n.loadTextureImage(e,r.source,a)}}class R_{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,A=i.textures[e];if(!A.extensions||!A.extensions[t])return null;const r=A.extensions[t],o=i.images[r.source];let a=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(a=l)}return n.loadTextureImage(e,r.source,a)}}class k_{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],A=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return A.then(function(o){const a=i.byteOffset||0,l=i.byteLength||0,c=i.count,h=i.byteStride,u=new Uint8Array(o,a,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(c,h,u,i.mode,i.filter).then(function(d){return d.buffer}):r.ready.then(function(){const d=new ArrayBuffer(c*h);return r.decodeGltfBuffer(new Uint8Array(d),c,h,u,i.mode,i.filter),d})})}else return null}}class G_{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==wn.TRIANGLES&&l.mode!==wn.TRIANGLE_STRIP&&l.mode!==wn.TRIANGLE_FAN&&l.mode!==void 0)return null;const r=n.extensions[this.name].attributes,o=[],a={};for(const l in r)o.push(this.parser.getDependency("accessor",r[l]).then(c=>(a[l]=c,a[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const c=l.pop(),h=c.isGroup?c.children:[c],u=l[0].count,d=[];for(const m of h){const g=new Qe,p=new T,f=new Wn,_=new T(1,1,1),x=new md(m.geometry,m.material,u);for(let G=0;G<u;G++)a.TRANSLATION&&p.fromBufferAttribute(a.TRANSLATION,G),a.ROTATION&&f.fromBufferAttribute(a.ROTATION,G),a.SCALE&&_.fromBufferAttribute(a.SCALE,G),x.setMatrixAt(G,g.compose(p,f,_));for(const G in a)if(G==="_COLOR_0"){const v=a[G];x.instanceColor=new Pl(v.array,v.itemSize,v.normalized)}else G!=="TRANSLATION"&&G!=="ROTATION"&&G!=="SCALE"&&m.geometry.setAttribute(G,a[G]);Mt.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),d.push(x)}return c.isGroup?(c.clear(),c.add(...d),c):d[0]}))}}const jd="glTF",NA=12,Uu={JSON:1313821514,BIN:5130562};class x_{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,NA),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-NA,A=new DataView(e,NA);let r=0;for(;r<i;){const o=A.getUint32(r,!0);r+=4;const a=A.getUint32(r,!0);if(r+=4,a===Uu.JSON){const l=new Uint8Array(e,NA+r,o);this.content=n.decode(l)}else if(a===Uu.BIN){const l=NA+r;this.body=e.slice(l,l+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class __{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,A=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},a={},l={};for(const c in r){const h=Xl[c]||c.toLowerCase();o[h]=r[c]}for(const c in e.attributes){const h=Xl[c]||c.toLowerCase();if(r[c]!==void 0){const u=n.accessors[e.attributes[c]],d=Ws[u.componentType];l[h]=d.name,a[h]=u.normalized===!0}}return t.getDependency("bufferView",A).then(function(c){return new Promise(function(h,u){i.decodeDracoFile(c,function(d){for(const m in d.attributes){const g=d.attributes[m],p=a[m];p!==void 0&&(g.normalized=p)}h(d)},o,l,cn,u)})})}}class Z_{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class v_{constructor(){this.name=st.KHR_MESH_QUANTIZATION}}class Kd extends Gr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,A=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[A+r];return t}interpolate_(e,t,n,i){const A=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=o*2,l=o*3,c=i-t,h=(n-t)/c,u=h*h,d=u*h,m=e*l,g=m-l,p=-2*d+3*u,f=d-u,_=1-p,x=f-u+h;for(let G=0;G!==o;G++){const v=r[g+G+o],y=r[g+G+a]*c,E=r[m+G+o],S=r[m+G]*c;A[G]=_*v+x*y+p*E+f*S}return A}}const M_=new Wn;class E_ extends Kd{interpolate_(e,t,n,i){const A=super.interpolate_(e,t,n,i);return M_.fromArray(A).normalize().toArray(A),A}}const wn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ws={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Lu={9728:Ft,9729:Ut,9984:Ju,9985:lo,9986:UA,9987:Gi},Ou={33071:$n,33648:Go,10497:js},Oa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Pi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},y_={CUBICSPLINE:void 0,LINEAR:nr,STEP:tr},Va={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function S_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new bt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yi})),s.DefaultMaterial}function ss(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function jn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function b_(s,e,t){let n=!1,i=!1,A=!1;for(let l=0,c=e.length;l<c;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(A=!0),n&&i&&A)break}if(!n&&!i&&!A)return Promise.resolve(s);const r=[],o=[],a=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];if(n){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;r.push(u)}if(i){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(u)}if(A){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;a.push(u)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(a)]).then(function(l){const c=l[0],h=l[1],u=l[2];return n&&(s.morphAttributes.position=c),i&&(s.morphAttributes.normal=h),A&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function w_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function T_(s){let e;const t=s.extensions&&s.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wa(t.attributes):e=s.indices+":"+Wa(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Wa(s.targets[n]);return e}function Wa(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Yl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function C_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const B_=new Qe;class I_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new n_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,A=!1,r=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const a=o.match(/Version\/(\d+)/);i=n&&a?parseInt(a[1],10):-1,A=o.indexOf("Firefox")>-1,r=A?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||A&&r<98?this.textureLoader=new Tc(this.options.manager):this.textureLoader=new Km(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Bd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,A=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const o={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return ss(A,o,i),jn(o,i),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(o)})).then(function(){for(const a of o.scenes)a.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,A=t.length;i<A;i++){const r=t[i].joints;for(let o=0,a=r.length;o<a;o++)e[r[o]].isBone=!0}for(let i=0,A=e.length;i<A;i++){const r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),A=(r,o)=>{const a=this.associations.get(r);a!=null&&this.associations.set(o,a);for(const[l,c]of r.children.entries())A(c,o.children[l])};return A(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const A=e(t[i]);A&&n.push(A)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(A){return A.loadNode&&A.loadNode(t)});break;case"mesh":i=this._invokeOne(function(A){return A.loadMesh&&A.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(A){return A.loadBufferView&&A.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(A){return A.loadMaterial&&A.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(A){return A.loadTexture&&A.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(A){return A.loadAnimation&&A.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(A){return A!=this&&A.getDependency&&A.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(A,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(A,r){n.load(YA.resolveURL(t.uri,i.path),A,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,A=t.byteOffset||0;return n.slice(A,A+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const r=Oa[i.type],o=Ws[i.componentType],a=i.normalized===!0,l=new o(i.count*r);return Promise.resolve(new Xt(l,r,a))}const A=[];return i.bufferView!==void 0?A.push(this.getDependency("bufferView",i.bufferView)):A.push(null),i.sparse!==void 0&&(A.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),A.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(A).then(function(r){const o=r[0],a=Oa[i.type],l=Ws[i.componentType],c=l.BYTES_PER_ELEMENT,h=c*a,u=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let g,p;if(d&&d!==h){const f=Math.floor(u/d),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count;let x=t.cache.get(_);x||(g=new l(o,f*d,i.count*d/c),x=new dd(g,d/c),t.cache.add(_,x)),p=new rr(x,a,u%d/c,m)}else o===null?g=new l(i.count*a):g=new l(o,u,i.count*a),p=new Xt(g,a,m);if(i.sparse!==void 0){const f=Oa.SCALAR,_=Ws[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,G=i.sparse.values.byteOffset||0,v=new _(r[1],x,i.sparse.count*f),y=new l(r[2],G,i.sparse.count*a);o!==null&&(p=new Xt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let E=0,S=v.length;E<S;E++){const R=v[E];if(p.setX(R,y[E*a]),a>=2&&p.setY(R,y[E*a+1]),a>=3&&p.setZ(R,y[E*a+2]),a>=4&&p.setW(R,y[E*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){const t=this.json,n=this.options,A=t.textures[e].source,r=t.images[A];let o=this.textureLoader;if(r.uri){const a=n.manager.getHandler(r.uri);a!==null&&(o=a)}return this.loadTextureImage(e,A,o)}loadTextureImage(e,t,n){const i=this,A=this.json,r=A.textures[e],o=A.images[t],a=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[a])return this.textureCache[a];const l=this.loadImageSource(t,n).then(function(c){c.flipY=!1,c.name=r.name||o.name||"",c.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(c.name=o.uri);const u=(A.samplers||{})[r.sampler]||{};return c.magFilter=Lu[u.magFilter]||Ut,c.minFilter=Lu[u.minFilter]||Gi,c.wrapS=Ou[u.wrapS]||js,c.wrapT=Ou[u.wrapT]||js,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==Ft&&c.minFilter!==Ut,i.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[a]=l,l}loadImageSource(e,t){const n=this,i=this.json,A=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const r=i.images[e],o=self.URL||self.webkitURL;let a=r.uri||"",l=!1;if(r.bufferView!==void 0)a=n.getDependency("bufferView",r.bufferView).then(function(h){l=!0;const u=new Blob([h],{type:r.mimeType});return a=o.createObjectURL(u),a});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const c=Promise.resolve(a).then(function(h){return new Promise(function(u,d){let m=u;t.isImageBitmapLoader===!0&&(m=function(g){const p=new Vt(g);p.needsUpdate=!0,u(p)}),t.load(YA.resolveURL(h,A.path),m,void 0,d)})}).then(function(h){return l===!0&&o.revokeObjectURL(a),jn(h,r),h.userData.mimeType=r.mimeType||C_(r.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),h});return this.sourceCache[e]=c,c}assignTexture(e,t,n,i){const A=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),A.extensions[st.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const a=A.associations.get(r);r=A.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),A.associations.set(r,a)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,A=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let a=this.cache.get(o);a||(a=new ar,Hn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(o,a)),n=a}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let a=this.cache.get(o);a||(a=new Zc,Hn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(o,a)),n=a}if(i||A||r){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),A&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let a=this.cache.get(o);a||(a=n.clone(),A&&(a.vertexColors=!0),r&&(a.flatShading=!0),i&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(o,a),this.associations.set(a,this.associations.get(n))),n=a}e.material=n}getMaterialType(){return bt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,A=n.materials[e];let r;const o={},a=A.extensions||{},l=[];if(a[st.KHR_MATERIALS_UNLIT]){const h=i[st.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),l.push(h.extendParams(o,A,t))}else{const h=A.pbrMetallicRoughness||{};if(o.color=new _e(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],cn),o.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Pt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}A.doubleSided===!0&&(o.side=On);const c=A.alphaMode||Va.OPAQUE;if(c===Va.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,c===Va.MASK&&(o.alphaTest=A.alphaCutoff!==void 0?A.alphaCutoff:.5)),A.normalTexture!==void 0&&r!==Lt&&(l.push(t.assignTexture(o,"normalMap",A.normalTexture)),o.normalScale=new re(1,1),A.normalTexture.scale!==void 0)){const h=A.normalTexture.scale;o.normalScale.set(h,h)}if(A.occlusionTexture!==void 0&&r!==Lt&&(l.push(t.assignTexture(o,"aoMap",A.occlusionTexture)),A.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=A.occlusionTexture.strength)),A.emissiveFactor!==void 0&&r!==Lt){const h=A.emissiveFactor;o.emissive=new _e().setRGB(h[0],h[1],h[2],cn)}return A.emissiveTexture!==void 0&&r!==Lt&&l.push(t.assignTexture(o,"emissiveMap",A.emissiveTexture,Pt)),Promise.all(l).then(function(){const h=new r(o);return A.name&&(h.name=A.name),jn(h,A),t.associations.set(h,{materials:e}),A.extensions&&ss(i,h,A),h})}createUniqueName(e){const t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function A(o){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(a){return Vu(a,o,t)})}const r=[];for(let o=0,a=e.length;o<a;o++){const l=e[o],c=T_(l),h=i[c];if(h)r.push(h.promise);else{let u;l.extensions&&l.extensions[st.KHR_DRACO_MESH_COMPRESSION]?u=A(l):u=Vu(new Et,l,t),i[c]={primitive:l,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,i=this.extensions,A=n.meshes[e],r=A.primitives,o=[];for(let a=0,l=r.length;a<l;a++){const c=r[a].material===void 0?S_(this.cache):this.getDependency("material",r[a].material);o.push(c)}return o.push(t.loadGeometries(r)),Promise.all(o).then(function(a){const l=a.slice(0,a.length-1),c=a[a.length-1],h=[];for(let d=0,m=c.length;d<m;d++){const g=c[d],p=r[d];let f;const _=l[d];if(p.mode===wn.TRIANGLES||p.mode===wn.TRIANGLE_STRIP||p.mode===wn.TRIANGLE_FAN||p.mode===void 0)f=A.isSkinnedMesh===!0?new Jp(g,_):new et(g,_),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),p.mode===wn.TRIANGLE_STRIP?f.geometry=Iu(f.geometry,nd):p.mode===wn.TRIANGLE_FAN&&(f.geometry=Iu(f.geometry,Dl));else if(p.mode===wn.LINES)f=new tm(g,_);else if(p.mode===wn.LINE_STRIP)f=new No(g,_);else if(p.mode===wn.LINE_LOOP)f=new nm(g,_);else if(p.mode===wn.POINTS)f=new yo(g,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(f.geometry.morphAttributes).length>0&&w_(f,A),f.name=t.createUniqueName(A.name||"mesh_"+e),jn(f,A),p.extensions&&ss(i,f,p),t.assignFinalMaterial(f),h.push(f)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return A.extensions&&ss(i,h[0],A),h[0];const u=new ut;A.extensions&&ss(i,u,A),t.associations.set(u,{meshes:e});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(gi.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new xr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),jn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,A=t.joints.length;i<A;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const A=i.pop(),r=i,o=[],a=[];for(let l=0,c=r.length;l<c;l++){const h=r[l];if(h){o.push(h);const u=new Qe;A!==null&&u.fromArray(A.array,l*16),a.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new xc(o,a)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],A=i.name?i.name:"animation_"+e,r=[],o=[],a=[],l=[],c=[];for(let h=0,u=i.channels.length;h<u;h++){const d=i.channels[h],m=i.samplers[d.sampler],g=d.target,p=g.node,f=i.parameters!==void 0?i.parameters[m.input]:m.input,_=i.parameters!==void 0?i.parameters[m.output]:m.output;g.node!==void 0&&(r.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",f)),a.push(this.getDependency("accessor",_)),l.push(m),c.push(g))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c)]).then(function(h){const u=h[0],d=h[1],m=h[2],g=h[3],p=h[4],f=[];for(let x=0,G=u.length;x<G;x++){const v=u[x],y=d[x],E=m[x],S=g[x],R=p[x];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const Z=n._createAnimationTracks(v,y,E,S,R);if(Z)for(let w=0;w<Z.length;w++)f.push(Z[w])}const _=new Vl(A,void 0,f);return jn(_,i),_})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(A){const r=n._getNodeRef(n.meshCache,i.mesh,A);return i.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let a=0,l=i.weights.length;a<l;a++)o.morphTargetInfluences[a]=i.weights[a]}),r})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],A=n._loadNodeShallow(e),r=[],o=i.children||[];for(let l=0,c=o.length;l<c;l++)r.push(n.getDependency("node",o[l]));const a=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([A,Promise.all(r),a]).then(function(l){const c=l[0],h=l[1],u=l[2];u!==null&&c.traverse(function(d){d.isSkinnedMesh&&d.bind(u,B_)});for(let d=0,m=h.length;d<m;d++)c.add(h[d]);return c})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const A=t.nodes[e],r=A.name?i.createUniqueName(A.name):"",o=[],a=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return a&&o.push(a),A.camera!==void 0&&o.push(i.getDependency("camera",A.camera).then(function(l){return i._getNodeRef(i.cameraCache,A.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let c;if(A.isBone===!0?c=new pd:l.length>1?c=new ut:l.length===1?c=l[0]:c=new Mt,c!==l[0])for(let h=0,u=l.length;h<u;h++)c.add(l[h]);if(A.name&&(c.userData.name=A.name,c.name=r),jn(c,A),A.extensions&&ss(n,c,A),A.matrix!==void 0){const h=new Qe;h.fromArray(A.matrix),c.applyMatrix4(h)}else A.translation!==void 0&&c.position.fromArray(A.translation),A.rotation!==void 0&&c.quaternion.fromArray(A.rotation),A.scale!==void 0&&c.scale.fromArray(A.scale);if(!i.associations.has(c))i.associations.set(c,{});else if(A.mesh!==void 0&&i.meshCache.refs[A.mesh]>1){const h=i.associations.get(c);i.associations.set(c,{...h})}return i.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,A=new ut;n.name&&(A.name=i.createUniqueName(n.name)),jn(A,n),n.extensions&&ss(t,A,n);const r=n.nodes||[],o=[];for(let a=0,l=r.length;a<l;a++)o.push(i.getDependency("node",r[a]));return Promise.all(o).then(function(a){for(let c=0,h=a.length;c<h;c++)A.add(a[c]);const l=c=>{const h=new Map;for(const[u,d]of i.associations)(u instanceof Hn||u instanceof Vt)&&h.set(u,d);return c.traverse(u=>{const d=i.associations.get(u);d!=null&&h.set(u,d)}),h};return i.associations=l(A),A})}_createAnimationTracks(e,t,n,i,A){const r=[],o=e.name?e.name:e.uuid,a=[];Pi[A.path]===Pi.weights?e.traverse(function(u){u.morphTargetInfluences&&a.push(u.name?u.name:u.uuid)}):a.push(o);let l;switch(Pi[A.path]){case Pi.weights:l=iA;break;case Pi.rotation:l=sA;break;case Pi.translation:case Pi.scale:l=AA;break;default:n.itemSize===1?l=iA:l=AA;break}const c=i.interpolation!==void 0?y_[i.interpolation]:nr,h=this._getArrayFromAccessor(n);for(let u=0,d=a.length;u<d;u++){const m=new l(a[u]+"."+Pi[A.path],t.array,h,c);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),r.push(m)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Yl(t.constructor),i=new Float32Array(t.length);for(let A=0,r=t.length;A<r;A++)i[A]=t[A]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof sA?E_:Kd;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function D_(s,e,t){const n=e.attributes,i=new En;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],a=o.min,l=o.max;if(a!==void 0&&l!==void 0){if(i.set(new T(a[0],a[1],a[2]),new T(l[0],l[1],l[2])),o.normalized){const c=Yl(Ws[o.componentType]);i.min.multiplyScalar(c),i.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const A=e.targets;if(A!==void 0){const o=new T,a=new T;for(let l=0,c=A.length;l<c;l++){const h=A[l];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],d=u.min,m=u.max;if(d!==void 0&&m!==void 0){if(a.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),a.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),a.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),u.normalized){const g=Yl(Ws[u.componentType]);a.multiplyScalar(g)}o.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const r=new oi;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=r}function Vu(s,e,t){const n=e.attributes,i=[];function A(r,o){return t.getDependency("accessor",r).then(function(a){s.setAttribute(o,a)})}for(const r in n){const o=Xl[r]||r.toLowerCase();o in s.attributes||i.push(A(n[r],o))}if(e.indices!==void 0&&!s.index){const r=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(r)}return At.workingColorSpace!==cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${At.workingColorSpace}" not supported.`),jn(s,e),D_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?b_(s,e.targets,t):s})}function N_(s){const e=new ut;s.add(e);for(const[t,n,i]of[[-.594,-.946,-1.439],[4.325,-.876,2.647],[-2.313,-.926,5.214]]){const A=new ut;A.position.set(t,n,i),e.add(A);const r=new et(new Mn(1,12,8),new bt({color:9149794,roughness:1}));r.scale.set(.32,.055,.31),A.add(r);for(let o=0;o<3;o++){const a=new et(new Mn(1,10,7),new bt({color:o===0?10263683:8687981,roughness:1}));a.scale.set(.12+o*.025,.1+o*.025,.1),a.position.set((o-1)*.14,.09,Math.sin(o*2)*.12),A.add(a)}for(let o=0;o<7;o++){const a=new et(new Mn(1,8,6),new bt({color:o%2?7965778:10136944,roughness:1}));a.scale.set(.04,.19,.065),a.position.set(Math.cos(o*2.4)*.23,.15,Math.sin(o*2.4)*.23),a.rotation.z=Math.cos(o*2.4)*.4,a.rotation.x=Math.sin(o*2.4)*.4,A.add(a)}}}const P_={home:{spawn:[-2,2],yaw:-1.5,distance:4.8,height:2.1,target:1.1,fov:52},friend:{spawn:[0,3.5],yaw:.35,distance:4.6,height:2.9,target:1.1,fov:52}},Jl=(s,e)=>P_[s===e?"home":"friend"];function F_(s,e,t){const n=new T(0,1,0),i=new T,A={value:Ji.map(([d,m])=>new vt(...d,...m))},r={value:0};function o(d){d.uniforms.road=A,d.uniforms.unlocked=r,d.vertexShader=`varying vec3 mistRay;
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
   }`)}const a=new T,l=new T,c=new T,h=gi.smoothstep,u=[0,1,2,3].map(d=>{const m=d===3,[g,p]=m?[0,0]:St([0,0],d),f=[[.12,0,-.66,3.6,1.19,.92],[.15,-.7,-.36,1.88,.91,.93],[.16,.63,-.34,2.04,.88,.96],[.09,-.05,-.37,2.13,.78,.76],[.24,-.99,-.39,1.95,1.06,.82],[.22,.98,-.32,1.74,.86,.86]].map(([_,x,G,v,y,E],S)=>{const R=new eA({map:t[(d+S)%4],color:new _e(1.17,1.13,1.26),transparent:!0,depthWrite:!1,fog:!1});m||(R.onBeforeCompile=o);const Z=new or(R);return s.add(Z),{sprite:Z,depth:_,across:x,rise:G,width:v,height:y,alpha:E,phase:d*2.38+S*4.6}});return{guest:m,x:g,z:p,layers:f,radius:m?3.85:9.7}});return(d,m,g,p)=>{r.value=p;for(const{guest:f,x:_,z:x,layers:G,radius:v}of u){f?c.copy(g.position):c.set(_,-.94,x),a.subVectors(e.position,c);const y=a.length();a.normalize(),l.crossVectors(n,a).normalize(),i.crossVectors(a,l);const E=f?g.visible&&!m?1:0:m?.81:h(y,12.6,22);for(const S of G){const R=S.sprite;if(R.visible=E>.002,!R.visible)continue;const Z=d*.079+S.phase,w=S.across+Math.sin(Z)*.087,B=Math.abs(S.across)>.4,D=f?.048:B?.01:-.045,L=m?.18:Math.max(S.depth,Math.min(.58,(v+.6)/y))+.014*Math.cos(Z),V=v*(1-L);R.position.copy(c).addScaledVector(a,L*y).addScaledVector(l,V*w),m?R.position.addScaledVector(i,V*(S.rise-.55+Math.cos(Z*.71)*.045)):R.position.y+=V*(S.rise+D+Math.cos(Z*.71)*.025),R.scale.set(S.width*V,S.height*V,1),R.material.opacity=S.alpha*E}}}}function U_(s,e){let t=!matchMedia("(prefers-reduced-motion: reduce)").matches;const n=new et(new Mn(90,24,16),new Ot({side:tn,depthWrite:!1,fog:!1,uniforms:{top:{value:new _e("#679af4")},horizon:{value:new _e("#b7cafa")},bottom:{value:new _e("#c8b8df")}},vertexShader:"varying vec3 direction; void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction; uniform vec3 top,horizon,bottom;void main(){float h=normalize(direction).y;vec3 color=mix(horizon,top,smoothstep(-.13,.32,h));color=mix(color,bottom,(1.-smoothstep(-.6,-.05,h)));gl_FragColor=vec4(color,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));n.renderOrder=-100,s.add(n);const i=new Tc,A=Array.from({length:4},(v,y)=>{const E=i.load(`./bank-${y}.png`);return E.colorSpace=Pt,E}),r=[];function o(v,y,E,S,R,Z,w,B){const D=new eA({map:A[v%A.length],color:B,opacity:w,transparent:!0,depthWrite:!1,fog:!1}),L=new or(D);L.position.set(y,E,S),L.scale.set(R,Z,1),s.add(L),r.push({sprite:L,x:y,z:S,phase:v*1.79})}for(let v=0;v<18;v++){const y=v*Math.PI/9;o(v,44*Math.cos(y),1.2+1.8*Math.sin(v*2.2),44*Math.sin(y),26,10+v%5,.87,15132406)}for(let v=0;v<13;v++){const y=(v+.4)*Math.PI*2/13;o(v+18,34*Math.cos(y),-2.1+.8*Math.cos(v),34*Math.sin(y),27+v%3,11+v%4,.98,16775927)}for(let v=0;v<12;v++){const y=v*Math.PI/6;o(v+50,19*Math.cos(y),-7.8+.55*Math.sin(y*3),19*Math.sin(y),24,11.8,.91,16446463)}const a=F_(s,e,A),l=new ut;s.add(l);for(let v=0;v<15;v++){const y=new or(new eA({map:A[v%4],color:14871551,opacity:.68,transparent:!0,fog:!1,depthWrite:!1}));y.position.set((v%3-1)*20,-12,Math.floor(v/3)*18-12),y.scale.set(36,18,1),l.add(y)}const c=document.createElement("canvas");c.width=c.height=64;const h=c.getContext("2d"),u=h.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,"rgba(255,249,212,1)"),u.addColorStop(.18,"rgba(255,227,153,.7)"),u.addColorStop(1,"rgba(255,227,153,0)"),h.fillStyle=u,h.fillRect(0,0,64,64);const d=new vc(c),m=45,g=new Float32Array(m*3),p=new Float32Array(m*3);for(let v=0;v<m;v++)g[v*3]=Math.sin(v*4.7)*6.5,g[v*3+1]=-.5+v%9*.18,g[v*3+2]=Math.cos(v*3.1)*6;p.set(g);const f=new Et;f.setAttribute("position",new Xt(p,3));const _=new yo(f,new ar({map:d,color:16768927,size:.1,transparent:!0,opacity:.6,depthWrite:!1,blending:Xs}));s.add(_);let x=0;const G=[];return{get moving(){return t},toggle(){return t=!t,t},burst(v){if(!t)return;const y=18,E=new Et,S=new Float32Array(y*3);E.setAttribute("position",new Xt(S,3));const R=new yo(E,new ar({map:d,color:16767385,size:.13,transparent:!0,opacity:1,depthWrite:!1,blending:Xs}));R.position.copy(v),s.add(R),G.push({points:R,data:S,age:0})},update(v,y=0,E=!1,S,R=0){n.position.copy(e.position),t&&(x+=v);const Z=x;_.position.z=y,l.visible=E,a(Z,E,S,R);for(const w of r)w.sprite.visible=!E,w.sprite.position.x=w.x+Math.sin(Z*.022+w.phase)*.55,w.sprite.position.z=w.z+y+Math.cos(Z*.02+w.phase)*.7;for(let w=0;w<m;w++)p[w*3]=g[w*3]+Math.sin(Z*.16+w)*.18,p[w*3+1]=g[w*3+1]+Math.sin(Z*.22+w)*.14;f.attributes.position.needsUpdate=!0;for(let w=G.length-1;w>=0;w--){const B=G[w];B.age+=v;for(let D=0;D<18;D++){const L=D*2.39996;B.data[D*3]=Math.cos(L)*B.age*.55,B.data[D*3+1]=B.age*.55+Math.sin(D)*B.age*.15,B.data[D*3+2]=Math.sin(L)*B.age*.55}B.points.geometry.attributes.position.needsUpdate=!0,B.points.material.opacity=Math.max(0,1-B.age/1.15),B.age>1.15&&(s.remove(B.points),B.points.geometry.dispose(),B.points.material.dispose(),G.splice(w,1))}}}}const Ro={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class RA{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const L_=new xr(-1,1,1,-1,0,1);class O_ extends Et{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}}const V_=new O_;class Qc{constructor(e){this._mesh=new et(V_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,L_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class qd extends RA{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ot?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ar.clone(e.uniforms),this.material=new Ot({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Qc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Wu extends RA{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),A=e.state;A.buffers.color.setMask(!1),A.buffers.depth.setMask(!1),A.buffers.color.setLocked(!0),A.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),A.buffers.stencil.setTest(!0),A.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),A.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),A.buffers.stencil.setClear(o),A.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),A.buffers.color.setLocked(!1),A.buffers.depth.setLocked(!1),A.buffers.color.setMask(!0),A.buffers.depth.setMask(!0),A.buffers.stencil.setLocked(!1),A.buffers.stencil.setFunc(i.EQUAL,1,4294967295),A.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),A.buffers.stencil.setLocked(!0)}}class W_ extends RA{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class H_{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new re);this._width=n.width,this._height=n.height,t=new pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qd(Ro),this.copyPass.material.blending=ti,this.clock=new Id}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,A=this.passes.length;i<A;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const o=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),a.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Wu!==void 0&&(r instanceof Wu?n=!0:r instanceof W_&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let A=0;A<this.passes.length;A++)this.passes[A].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class z_ extends RA{constructor(e,t,n=null,i=null,A=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=A,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new _e}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let A,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(A=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(A),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}}const Q_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _e(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class rA extends RA{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new re(e.x,e.y):new re(256,256),this.clearColor=new _e(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let A=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new pn(A,r,{type:vn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new pn(A,r,{type:vn});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const u=new pn(A,r,{type:vn});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),A=Math.round(A/2),r=Math.round(r/2)}const o=Q_;this.highPassUniforms=Ar.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ot({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const a=[6,10,14,18,22];A=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(a[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new re(1/A,1/r),A=Math.round(A/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ar.clone(Ro.uniforms),this.blendMaterial=new Ot({uniforms:this.copyUniforms,vertexShader:Ro.vertexShader,fragmentShader:Ro.fragmentShader,premultipliedAlpha:!0,blending:Xs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new _e,this._oldClearAlpha=1,this._basic=new Lt,this._fsQuad=new Qc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let A=0;A<this.nMips;A++)this.renderTargetsHorizontal[A].setSize(n,i),this.renderTargetsVertical[A].setSize(n,i),this.separableBlurMaterials[A].uniforms.invSize.value=new re(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,A){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),A&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this._fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[a].uniforms.direction.value=rA.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[a]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=rA.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[a]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[a];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,A&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(n*n))/n);return new Ot({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new re(.5,.5)},direction:{value:new re(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Ot({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}rA.BlurDirectionX=new re(1,0);rA.BlurDirectionY=new re(0,1);const so={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class X_ extends RA{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ar.clone(so.uniforms),this.material=new bd({name:so.name,uniforms:this.uniforms,vertexShader:so.vertexShader,fragmentShader:so.fragmentShader}),this._fsQuad=new Qc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},At.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ec?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===tc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===nc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Io?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===sc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ac?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ic&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function Y_(s,e,t){const n=new H_(s);n.addPass(new z_(e,t));const i=new rA(new re(innerWidth,innerHeight),.32,.7,1.15);n.addPass(i);const A=new qd(new Ot({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D tDiffuse;varying vec2 vUv;void main(){vec4 source=texture2D(tDiffuse,vUv);vec3 c=source.rgb;float l=dot(c,vec3(.2126,.7152,.0722));float shade=1.-smoothstep(.1,1.4,l);c=mix(vec3(l),c,.94);c+=vec3(.013,.012,.009)*shade;c*=vec3(1.025,1.015,1.0);gl_FragColor=vec4(c,source.a);}"}));n.addPass(A),n.addPass(new X_);let r=!0;return{get enabled(){return r},toggle(){return r=!r,r},render(o){r?n.render(o):s.render(e,t)},resize(){n.setSize(innerWidth,innerHeight)}}}const Wo=new URLSearchParams(location.search).has("record"),Ee=s=>document.getElementById(s),ht=-.94,$d="between-islands-v2-";let Qt="normal",it=fr(),Le="A",rt="A",Pn=!1;try{const s=Wo?null:JSON.parse(localStorage.getItem("between-islands-view-v2"));s&&["normal","demo"].includes(s.mode)&&["A","B"].includes(s.id)&&["A","B"].includes(s.island)&&({mode:Qt,id:Le,island:rt}=s)}catch{}function Xc(s){if(Wo)return fr(s);let e=null;try{e=JSON.parse(localStorage.getItem($d+s)),!e&&s==="demo"&&(e=Vx(JSON.parse(localStorage.getItem("between-islands-v1"))))}catch{}return Vc(e)&&e.mode===s?e:fr(s)}it=Xc(Qt);let pr={};try{const s=JSON.parse(localStorage.getItem("between-islands-traces-v1"));s&&typeof s=="object"&&(pr=s)}catch{}const at=new Xp;at.background=new _e("#aabec9");at.fog=new kc("#aabec9",25,65);const Bt=new on(48,innerWidth/innerHeight,.1,120),hn=new ax({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Wo});hn.setSize(innerWidth,innerHeight);hn.setPixelRatio(Math.min(devicePixelRatio,1.5));hn.outputColorSpace=Pt;hn.toneMapping=Io;hn.toneMappingExposure=1.08;hn.domElement.setAttribute("aria-label","Island: drag to look, click to walk");document.body.prepend(hn.domElement);at.add(new Qm(15199730,8227189,1.95));const ef=new Bc(16771270,2.7);ef.position.set(-10,12,8);at.add(ef);const Yc=new ut;at.add(Yc);const $t=U_(Yc,Bt);let Jc,Ao,zi=!1,ki=0,ro,bo=!1;function tf(){return Ao||(Ao=Fx(Qs,at,ht).then(s=>Jc=s).catch(s=>(Ao=null,console.warn("Cloudrest is not ready",s),null))),Ao}const Ho=Y_(hn,at,Bt),Ie=new ut;at.add(Ie);Ie.position.set(0,ht,3);let Hs,jl,zs,Ls,oA,Ui,Gt=null,an=!1,Jt=.4,rn=null,Nt=null,Dn=null,nf=null,Kl=0,Hu=0,_i=Jl(Le,rt);const zn=new ut;zn.position.set(16.8,.52,6.8);at.add(zn);const en=new Set,J_=new Id,bi=[],sf=[],Qs=new t_,zu=new T;function It(s,e=7){Ee("msg").textContent=s,Kl=performance.now()+e*1e3}function aA(){if(!Wo)try{localStorage.setItem($d+Qt,JSON.stringify(it)),localStorage.setItem("between-islands-view-v2",JSON.stringify({mode:Qt,id:Le,island:rt})),localStorage.setItem("between-islands-traces-v1",JSON.stringify(pr))}catch{It("Your browser could not save this visit. Keep this tab open.")}}function _n(){return Date.now()+(Qt==="demo"?it.offset:0)}function Qi(){return it.lamps.find(s=>s.island===rt)}function jA(s,e){const t=new En().setFromObject(s),n=t.getSize(new T);s.scale.multiplyScalar(e/Math.max(n.x,n.y,n.z));const i=new En().setFromObject(s),A=i.getCenter(new T);return s.position.sub(new T(A.x,i.min.y,A.z)),s}const Tn=new ut;at.add(Tn);const jc=new pA(16765587,1.6,3);jc.position.y=-.16;Tn.add(jc);const lA=new ut,ds=new ut,mr=new ut;at.add(lA,ds,mr);ds.position.set(Yt[0],ht+.02,Yt[1]);for(let s=0;s<11;s++){const e=new et(new Ec(.045+s%3*.014,0),new bt({color:s%2?7829871:5857113,roughness:1}));e.position.set(Math.cos(s*2.4)*.19,.035,Math.sin(s*2.4)*.19),e.scale.y=.4,ds.add(e)}const zo=new pA(16762230,0,6);zo.position.set(Yt[0],ht+.28,Yt[1]);at.add(zo);const wo=document.createElement("canvas");wo.width=wo.height=128;const Kc=wo.getContext("2d"),Qo=Kc.createRadialGradient(64,64,0,64,64,64);Qo.addColorStop(0,"rgba(255,214,136,.8)");Qo.addColorStop(.35,"rgba(255,206,111,.35)");Qo.addColorStop(1,"rgba(255,206,111,0)");Kc.fillStyle=Qo;Kc.fillRect(0,0,128,128);const Mi=new et(new hA(1.9,1.9),new Lt({map:new vc(wo),transparent:!0,depthWrite:!1,blending:Xs,toneMapped:!1}));Mi.rotation.x=-Math.PI/2;Mi.position.set(Yt[0],ht+.04,Yt[1]);at.add(Mi);const ri=new et(new nA(.55,.025,8,40),new Lt({color:15258268}));ri.rotation.x=-Math.PI/2;ri.position.set(Yt[0],ht+.025,Yt[1]);at.add(ri);const kA=new et(new Yi(.64,.69,.12,32),new bt({color:11973530,roughness:1}));kA.position.set(Yt[0],ht-.045,Yt[1]);at.add(kA);const To=document.createElement("canvas");To.width=To.height=96;const qc=To.getContext("2d"),Xo=qc.createRadialGradient(48,48,3,48,48,48);Xo.addColorStop(0,"rgba(255,255,255,0.86)");Xo.addColorStop(.45,"rgba(255,255,255,0.48)");Xo.addColorStop(1,"rgba(255,255,255,0)");qc.fillStyle=Xo;qc.fillRect(0,0,96,96);const $c=new et(new hA(.96,.69),new Lt({map:new vc(To),color:4734776,transparent:!0,opacity:.42,depthWrite:!1}));$c.rotation.x=-Math.PI/2;at.add($c);for(let s=0;s<Math.max(...nt.map(e=>e.points.length));s++){const e=new et(new Po(.11,1),new bt({color:16773049,emissive:16762996,emissiveIntensity:2})),[t,n]=Vo[s]??[0,0];e.position.set(t,ht+.5,n),e.userData.index=s,at.add(e),bi.push(e)}Ee("challenge")||N_(at);const Xi=new ut,_r=new ut,cA=new ut;at.add(Xi,_r,cA);const Af=new bt({color:8427386,roughness:1}),eh=new bt({color:9607820,roughness:1}),rf=new et(new Yi(2.5,1.9,.7,32),Af);rf.position.set(0,ht-.35,11);Xi.add(rf);for(let s=0;s<11;s++){const e=new et(new wi(1.6,.15,.4),eh);e.position.set(0,ht-.075,6.6+s*.37),_r.add(e)}for(const[s,e]of[[-1.4,10.5],[1.3,11.1],[-.9,12.4]]){const t=new et(new Yi(.08,.12,.8,8),new bt({color:9142379}));t.position.set(s,ht+.4,e),Xi.add(t);for(let n=0;n<2;n++){const i=new et(new Po(.65,2),Af);i.position.set(s+(n?.13:0),ht+1+n*.35,e),i.scale.set(1,.8,.9),Xi.add(i)}}const of=new et(new wi(1,.15,.35),eh);of.position.set(.5,ht+.25,12.3);Xi.add(of);const GA=new ut;at.add(GA);for(const s of[-.9,.9]){const e=new et(new Yi(.045,.065,.8,8),eh);e.position.set(s,ht+.4,6.8),GA.add(e)}const j_=new No(new Et().setFromPoints([new T(-.9,ht+.6,6.8),new T(0,ht+.45,6.8),new T(.9,ht+.6,6.8)]),new Zc({color:14208687}));GA.add(j_);const Yo=Ee("challenge")?Ix():new et(new nA(.58,.035,8,32,Math.PI),new bt({color:12960936,emissive:12824440,emissiveIntensity:.15}));Yo.position.set(Hi[0],ht+.6,Hi[1]);Yo.rotation.y=Math.PI/2;at.add(Yo);for(let s=0;s<12;s++){const e=s%2?.8:-.8,t=6.5+Math.floor(s/2)*.68,n=new et(new Mn(.06,10,8),new Lt({color:16766348}));n.position.set(e,ht+.65,t),cA.add(n)}function Jo(s,e,t,n){const i=document.createElement("button");i.className="pin "+e,i.setAttribute("aria-label",s),i.textContent=e==="glow"?"✧":s,i.onclick=()=>{an&&Pn&&!Gt&&n()},Ee("scene-pins").append(i);const A={button:i,pos:t,kind:e};return i.dataset.label=s,sf.push(A),A}function ii(s,e,t){!an||!Pn||Gt||(Nt=new T(s,ht,e),Dn=t)}Ee("challenge")||bi.forEach((s,e)=>{const t=Jo(`Gather glow ${e+1}`,"glow",s.position,()=>ii(s.position.x,s.position.z,()=>gr({type:"collect",index:e})));t.coin=s});const KA=!Ee("challenge")&&Jo("Leave lantern · 3 glows","place",new T(Yt[0],ht+.8,Yt[1]),()=>ii(...Yt,()=>lf())),qA=!Ee("challenge")&&Jo("Visit friend","place",new T(Hi[0],ht+1.4,Hi[1]),()=>ii(...Hi,th));qA&&qA.button.classList.add("crossing");KA&&KA.button.classList.add("lantern");const oo=!Ee("challenge")&&Jo("A shared path","place",new T(0,ht+1,8.8),()=>{it.growth?ii(0,10.3,()=>It("A little more room for the two of you.")):It("When a friend tends a lantern, this shared path will open.")});Ee("find-glow").onclick=()=>{if(!Pn||!an||Gt)return;const e=bi.filter(t=>t.visible).sort((t,n)=>t.position.distanceToSquared(Ie.position)-n.position.distanceToSquared(Ie.position))[0];e&&(Nt=null,Dn=null,Ei=null,Jt=Math.atan2(Ie.position.x-e.position.x,Ie.position.z-e.position.z),It("Follow the gold spark. Click its star to gather it."))};let ql,af,ln;const os=(s,e)=>zi?Wi:ht+(ln?JA(s,e):0);let Ei=null,PA=0,Ha=0,Co=!1;function Bo(s,e){if(zi){Fc(...s)&&ii(...s,e);return}const t=xx([Ie.position.x,Ie.position.z],s,xt.level,xt.finished);if(!t.length){It("Stay on the path.",1.5);return}function n(){const[i,A]=t.shift(),r=Ie.position.x-i,o=Ie.position.z-A;Math.hypot(r,o)>1.15&&(Ei=Math.atan2(r,o)),ii(i,A,t.length?n:e)}n()}function K_(s,e=!1){bo=!1,Le=s.id,rt=s.island,Pn=!0,Ee("welcome").hidden=!0,ln.update(s.level,s.phase==="finished"),e?(en.clear(),Bo(St(fn[s.level].center,s.level),()=>It("Welcome to "+nt[s.level].name+" Island.",2))):fs(s.level*mn),zn.visible=Le===rt;for(const t of[lA,ri,kA,Mi,ds,mr,Xi,GA,_r,cA])t.visible=!1;zo.intensity=0,It("",0)}const xt=Ee("challenge")&&qx({previous:Xc,previousView:()=>({mode:Qt,id:Le,island:rt}),actor:Ie,ground:ht,floorAt:os,coins:bi,scene:at,enter:K_,ready:()=>an&&ql&&af,assets:()=>({pad:kA,ring:ri,halo:Mi,ash:ds,lantern:ql}),busy:()=>!!Gt,placing:()=>Gt?.type==="place",burst:s=>$t.burst(s),say:It,walk:Bo,walking:()=>!!Nt,stopWalk:()=>{Nt=null,Dn=null},animate:(s,e)=>{Ei=xt.level===2?-.98:.76,Gt={type:s,point:e,start:performance.now(),from:Tn.position.clone()}},showMap:s=>{Co=s,ln.overview(s),Bt.far=s?500:120,Bt.updateProjectionMatrix(),en.clear(),rn=null,at.fog.far=s?550:58,at.fog.near=s?460:20,zn.visible=!s&&Le===rt,s||ko()},endingReady:tf,nearGate:()=>Math.hypot(Ie.position.x-qn[0],Ie.position.z-qn[1])<1.8,toGrove:()=>Bo(Dx,()=>{Ei=Math.PI+.62,bo=!0}),gateView:()=>bo,setView(s,e){return s?(ro={pos:Ie.position.clone(),yaw:Jt,settings:_i},Ie.position.set(Vi[0],Wi,Vi[1]),Jt=-Math.PI/2,ki=e&&$t.moving?3.6:0,_i={distance:6.28,height:3.28,target:2.34}):(Ie.position.copy(ro.pos),Jt=ro.yaw,_i=ro.settings,ki=0),zi=s,Ei=null,Nt=Dn=null,en.clear(),rn=null,Ie.rotation.y=Jt+Math.PI,Yc.visible=!s,zn.visible=!s&&Le===rt,Jc.setView(s),ln.update(s?2:xt.level,s||xt.finished),Bt.far=s?200:120,Bt.fov=s?48:_i.fov,Bt.updateProjectionMatrix(),at.fog.color.set(s?16762540:11189961),at.fog.near=s?76:20,at.fog.far=s?183:58,ko(),It("",0),ki>0},revealing:()=>ki>0,skip:()=>{ki=0},frameGate:()=>{Nt=Dn=null,Ie.position.set(Vi[0],Wi,Vi[1]),Jt=-Math.PI/2,Ie.rotation.y=Jt+Math.PI,ko()},motion:()=>{Ee("stage-motion").textContent=$t.toggle()?"Motion · on":"Motion · off"},bloom:()=>{Ee("stage-bloom").textContent=Ho.toggle()?"Soft glow · on":"Soft glow · off"}});function Qn(){if(xt){zn.visible=Le===rt;return}for(const n of bi)n.visible=n.userData.index<Vo.length&&rt===Le&&!it.players[Le].collected.includes(n.userData.index)&&(n.userData.index!==5||it.growth>0)&&it.players[Le].balance<6;const s=bi.filter(n=>n.visible).length;Ee("find-glow").hidden=!an||!s,Ee("find-glow").textContent="✧ Find a glow · "+s+" left",Ee("glow-status").hidden=rt!==Le||s>0||!an,Ee("glow-status").textContent=it.players[Le].balance>=6?"Your lantern is full.":"All glows on the open paths have been gathered this visit.",lA.clear();const e=Qi(),t=e?jt(e,_n()):null;if(ri.visible=kA.visible=!!e||rt!==Le,e&&oA&&t!=="ash"&&Gt?.type!=="place"){const n=oA.clone(!0);n.position.set(Yt[0],ht+.02,Yt[1]),lA.add(n)}if(ds.visible=t==="ash"||!e&&it.memories.some(n=>n.island===rt&&!n.growthGranted),mr.clear(),pr[rt])for(let n=0;n<5;n++){const i=new et(new Mn(.035,8,6),new Lt({color:15913873}));i.position.set(-1.7+n*.13,ht+.12+Math.sin(n)*.03,2.2),mr.add(i)}Xi.visible=_r.visible=cA.visible=it.growth>0,GA.visible=!it.growth,cA.children.forEach((n,i)=>n.visible=i<Math.min(12,6+it.growth*2)),at.background.set(rt==="A"?"#c6bde1":"#d6c1df"),at.fog.color.copy(at.background),at.fog.near=20,at.fog.far=58,zn.visible=rt===Le,Ee("location").textContent=`Resident ${Le} · ${rt===Le?"Your island":"Friend’s island"}`,Ee("balance").textContent=it.players[Le].balance,Ee("growth").textContent=it.growth,Ee("mode-label").textContent=Qt==="normal"?"48-hour light":"3-minute demo",Ee("time").hidden=Qt!=="demo",Ee("time-small").hidden=Qt!=="demo",Ee("mode").textContent=Qt==="normal"?"Try the 3-minute demo":"Return to 48-hour mode",Ee("identity").textContent=`Switch to resident ${gn(Le)}`,Ee("next").hidden=!(rt===Le&&it.lamps.length&&it.lamps.every(n=>n.growthGranted||jt(n,_n())==="ash")),Ee("stats").textContent=`Visit ${it.round} · ${it.memories.length} remembered lanterns · ${it.growth>0?"Grove open":"Grove closed"}`,Ee("continue").hidden=!(it.growth>0||Qt==="demo"&&e&&e.sender===Le&&!e.growthGranted&&t!=="ash"),Ee("continue").textContent=it.growth>0?"Walk the shared path":`Demo: continue as resident ${gn(Le)}`,nf=t,q_()}function q_(){const s=Qi(),e=s?jt(s,_n()):null,t=it.players[Le],n=it.lamps.find(r=>r.sender===Le);let i,A;s&&s.recipient===Le&&e==="ash"?(i="A trace of their visit",A="Their lantern has become ash. No reply is owed. You can prepare a new visit in Help."):s&&s.growthGranted?(i="A shared path",A="The little grove is open. Follow the warm lights beyond the arch."):s&&s.recipient===Le?(i="Someone left a light",A=t.balance?"Find the warm lantern by the stone circle. Tend it with 1 glow.":"Gather one glow, then follow the warm light by the stone circle."):n?jt(n,_n())==="ash"?(i="A quiet trace remains",A="The lantern has become ash. Return home to prepare another visit, whenever you like."):(i="A light, left for them",A=rt===Le?"Your lantern is on your friend’s island. Explore at your own pace.":"Your friend can find it later. Return home whenever you like."):rt!==Le?(i="Leave a little light",A=t.balance>=3?"Walk to the stone circle and leave your lantern · 3 glows.":"Return home and gather three glows before leaving your lantern."):(i="A little light to carry",A=t.balance>=3?"You have enough light. Find the small arch and visit your friend.":`Gather three glows along your path · ${Math.min(3,t.balance)} / 3.`),Ee("chapter").textContent=i,Ee("goal").textContent=A}function gr(s){if(!an||!Pn||Gt)return;const e=Ox(it,{...s,player:Le,island:rt},_n());if(e.ok){if(it=e.state,s.type==="collect"){const t=Vo[s.index];$t.burst(new T(t[0],ht+.5,t[1]))}s.type==="nextVisit"&&(Nt=null,Dn=null),["place","renew"].includes(s.type)&&(Gt={type:s.type,start:performance.now(),from:Tn.position.clone()}),aA(),Qn()}It(e.message)}function lf(){const s=Qi();s?gr({type:"renew",lampId:s.id}):rt!==Le&&gr({type:"place"})}function th(){Gt||(rt=gn(rt),rt!==Le&&(pr[rt]={from:Le,visitedAt:Date.now()}),fs(),aA(),Qn(),It(rt===Le?pr[rt]?"Welcome home. Someone left a quiet trace by your path.":"Welcome home.":"A quiet visit. The stone circle is a place for your lantern."))}function fs(s=0){Nt=null,Dn=null,en.clear(),Ei=null;const e=hs(s),t=fn[e],n=Le===rt;_i=ln?{...Jl(Le,rt),spawn:St(n?t.home:t.friend,e),distance:e===0?4.35:3.78,height:n?2.28:2.65,target:.94,yaw:t.yaw[n?0:1]}:Jl(Le,rt),Jt=_i.yaw;const[i,A]=_i.spawn;Ie.position.set(i,os(i,A),A),Ie.rotation.y=Jt+Math.PI,Bt.fov=_i.fov,Bt.updateProjectionMatrix(),ko()}function cf(s,e=0){const{x:t,y:n,z:i}=Ie.position;let{height:A,target:r,distance:o}=_i;if(zi){const c=gi.smoothstep(Vi[0]+1.48-Ie.position.x,0,1.46),h=1+.17*gi.smoothstep(ki,0,3.6);o=gi.lerp(4,6.28*h*Math.max(1,1.58/Bt.aspect),c),A=gi.lerp(2.04,3.28*h,c),r=gi.lerp(1.28,2.34,c)}else bo&&Math.hypot(t-qn[0],i-qn[1])<2.8&&(o=4.1,A=1.84,r=1.65);const a=zi?o:ln?mx(t,i,Jt,o,A):o,l=new T(t+Math.sin(Jt)*a,n+A,i+Math.cos(Jt)*a);Bt.position.lerp(l,s?1:1-Math.exp(-(a<o?14:7)*e)),Bt.lookAt(t,n+r,i),ln&&ln.clearView(Bt.position,Ie.position)}function ko(){cf(!0)}function Qu(){Gt||(Le=gn(Le),rt=Le,fs(),aA(),Qn(),It("Local scenario: now viewing resident "+Le+". "+(Qi()?jt(Qi(),_n())==="ash"?"A trace of your friend’s visit remains.":"A warm light is waiting on your island.":"Explore at your own pace.")))}function za(s){Gt||(s!==Qt&&(Le="A",rt="A"),Qt=s,it=Xc(s),Pn=!0,Ee("welcome").hidden=!0,fs(),aA(),Qn(),It(s==="normal"?"Your lantern can wait for them for 48 hours. Start with three glows.":"Short demo · lanterns last 3 minutes. Both residents are simulated on this device."))}if(!xt){let s=function(e){Qt!=="demo"||Gt||(it.offset+=e*1e3,aA(),Qn(),It(`Demo only · moved ${e} seconds forward. Normal mode is unchanged.`))};var nZ=s;Ee("welcome").hidden=Pn,Ee("start-normal").onclick=()=>za("normal"),Ee("start-demo").onclick=()=>za("demo"),Ee("mode").onclick=()=>za(Qt==="normal"?"demo":"normal"),Ee("identity").onclick=Qu,Ee("continue").onclick=()=>{it.growth>0?(Jt=Math.PI,ii(0,6.3,()=>ii(0,10.3,()=>{It("The grove · a little space you opened together."),Ee("continue").hidden=!0}))):Qu()},Ee("visit").onclick=()=>{ii(...Hi,th),Ee("help").open=!1,It("Walking to the crossing.")},Ee("time").onclick=()=>s(60),Ee("time-small").onclick=()=>s(15),Ee("soft-glow").onclick=()=>{Ee("soft-glow").textContent=Ho.toggle()?"Soft glow · on":"Soft glow · off"},Ee("ambient").textContent=$t.moving?"Pause ambient motion":"Resume ambient motion",Ee("ambient").onclick=()=>{Ee("ambient").textContent=$t.toggle()?"Pause ambient motion":"Resume ambient motion"},Ee("next").onclick=()=>gr({type:"nextVisit"}),Ee("reset").onclick=()=>{Gt||confirm("Reset progress in "+(Qt==="demo"?"the short demo":"48-hour mode")+"? The other mode will be kept.")&&(it=fr(Qt),fs(),aA(),Qn(),It("A fresh start. Gather three glows along your path."))}}function nh(){if(!an||!Pn)return{label:"Loading your island…"};if(Gt)return{label:Gt.type==="place"?"Leaving a little light…":"Tending the light…"};const s=bi.find(e=>e.visible&&Math.hypot(Ie.position.x-e.position.x,Ie.position.z-e.position.z)<.9);if(s)return{label:"Gather glow · E",run:()=>gr({type:"collect",index:s.userData.index})};if(ri.visible&&Math.hypot(Ie.position.x-Yt[0],Ie.position.z-Yt[1])<1){const e=Qi();return{label:e?jt(e,_n())==="ash"?"A trace of their visit":e.growthGranted?"A shared memory":e.recipient===Le?"Tend lantern · 1 glow · E":"Your light waits for them":"Leave lantern · 3 glows · E",run:lf}}return Math.hypot(Ie.position.x-Hi[0],Ie.position.z-Hi[1])<.85?{label:rt===Le?"Visit friend · E":"Return home · E",run:th}:!it.growth&&Ie.position.z>5.8&&Math.abs(Ie.position.x)<1.4?{label:"A shared path · not open yet",run:()=>It("Tending a friend’s lantern will open this path.")}:{label:"Explore at your own pace"}}xt||(Ee("interact").onclick=()=>nh().run?.());addEventListener("keydown",s=>{["INPUT","SELECT","TEXTAREA"].includes(s.target.tagName)||(["KeyW","KeyA","KeyS","KeyD","KeyE","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(s.code)&&s.preventDefault(),s.target.tagName==="BUTTON"&&s.target.blur(),en.add(s.code),s.code==="KeyE"&&!s.repeat&&(xt?.active?xt.interact():nh().run?.()),["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(s.code)&&(Nt=null,Dn=null))});addEventListener("keyup",s=>en.delete(s.code));addEventListener("blur",()=>en.clear());document.addEventListener("visibilitychange",()=>en.clear());const $_=[[-4.8,-1.6,1.6],[3,-4.2,1.1],[4,-1.8,.8]];function hf(s,e){if(zi)return Fc(s,e);if(xt?.active)return Pc(s,e,xt.level,xt.finished);const t=Math.hypot(s+.4,e)<6.9,n=it.growth>0&&(Math.abs(s)<.72&&e>=6&&e<=10.6||Math.hypot(s,e-11)<2.25);return(t||n)&&!$_.some(([i,A,r])=>Math.hypot(s-i,e-A)<r)&&!(!it.growth&&e>6.5&&Math.abs(s)<1.2)}hn.domElement.addEventListener("pointerdown",s=>{Co||(rn={x:s.clientX,y:s.clientY,moved:!1},hn.domElement.setPointerCapture(s.pointerId))});hn.domElement.addEventListener("pointermove",s=>{if(rn){const e=s.clientX-rn.x;Math.abs(e)+Math.abs(s.clientY-rn.y)>3&&(rn.moved=!0),rn.moved&&(Ei=null,Jt-=e*.006),rn.x=s.clientX,rn.y=s.clientY}});hn.domElement.addEventListener("pointerup",s=>{if(rn&&!rn.moved&&an&&Pn){const e=new ug,t=new T;e.setFromCamera(new re(s.clientX/innerWidth*2-1,1-s.clientY/innerHeight*2),Bt),e.ray.intersectPlane(new Fi(new T(0,1,0),zi?-Wi:-ht),t)&&hf(t.x,t.z)&&(xt?.active?(xt.cancelHarvest(),Bo([t.x,t.z],null)):ii(t.x,t.z,null))}rn=null});hn.domElement.addEventListener("pointercancel",()=>rn=null);async function eZ(){const[s,e]=await Promise.all([bx(Qs),Qs.loadAsync("./lantern-slot.glb")]);af=s,ln=Cx(at,ht,s,Yo),tf(),ln.update(0,!1),Ui=ln.home,ql=jA(e.scene,.5),oA=jA(e.scene.clone(!0),.315);const t=oA.clone(!0);t.position.y-=.315,Tn.add(t);const n=Ui.clone(!0);n.scale.multiplyScalar(.39),n.position.set(0,-1.13,0),n.rotation.y=-1.94,n.traverse(A=>{A.isMesh&&(A.material=A.material.clone(),A.material.emissive.setRGB(.073,.07,.083))}),zn.add(n);for(const A of[lA,ri,kA,Mi,ds,mr,Xi,GA,_r,cA])A.visible=!1;bi.forEach(A=>A.visible=!1),an=!0,fs(),Qn(),document.body.classList.remove("loading");const i=Ee("start-normal");i.textContent="Enter your island",i.disabled=!1}async function tZ(){document.body.classList.add("loading");try{const s=await Qs.loadAsync("./resident-walk.glb");if(Hs=jA(s.scene,1.3),$x(Hs),Ie.add(Hs),jl=s.scene.getObjectByName("mixamorigRightHand"),zs=new hg(s.scene),s.animations[0]&&(Ls=zs.clipAction(s.animations[0]),Ls.play(),zs.update(.55)),It("Loading your island and lantern…",60),xt){await eZ();return}const[e,t]=await Promise.all([Qs.loadAsync("./island.glb"),Qs.loadAsync("./lantern-original.glb")]);Ui=jA(e.scene,20),at.add(Ui);const n=new En().setFromObject(Ui);Ui.position.y-=n.max.y*.55;const i=Ui.clone(!0);i.scale.multiplyScalar(.38),i.position.multiplyScalar(.38),i.rotation.y=-Math.PI/2,i.traverse(r=>{if(r.isMesh){const o=a=>{const l=a.clone();return l.color?.lerp(new _e("#e2d8dd"),.1),l};r.material=Array.isArray(r.material)?r.material.map(o):o(r.material)}}),zn.add(i),e_(Ui,hn.capabilities.getMaxAnisotropy()),oA=jA(t.scene,.315);const A=oA.clone(!0);A.position.y-=.315,Tn.add(A),an=!0,document.body.classList.remove("loading"),Qn(),It("A few glows are waiting along your path.")}catch(s){if(xt){const e=Ee("start-normal");e.textContent="Island unavailable · Reload",e.disabled=!1,e.onclick=()=>location.reload()}It("Your island could not load. Refresh the page to try again.",120),console.error(s)}}function uf(){const s=Math.min(J_.getDelta(),.05),e=performance.now();let t=!1;if(an&&Pn&&!Gt&&!xt?.locked){const i=Number(en.has("KeyD")||en.has("ArrowRight"))-Number(en.has("KeyA")||en.has("ArrowLeft")),A=Number(en.has("KeyS")||en.has("ArrowDown"))-Number(en.has("KeyW")||en.has("ArrowUp"));let r=new T(i,0,A);if(i||A)r.normalize().applyAxisAngle(new T(0,1,0),Jt);else if(Nt)if(r.subVectors(Nt,Ie.position),r.y=0,r.length()<(ln?.148:.2)){ln&&Ie.position.set(Nt.x,os(Nt.x,Nt.z),Nt.z);const o=Dn;Nt=null,Dn=null,o?.(),r.set(0,0,0)}else r.normalize();if(zi&&!Fc(Ie.position.x,Ie.position.z)&&(Ie.position.set(Vi[0],Wi,Vi[1]),Nt=Dn=null),r.lengthSq()){const o=Ie.position.x+r.x*s*2.8,a=Ie.position.z+r.z*s*2.8;hf(o,a)?(Ie.position.set(o,os(o,a),a),t=!0):Nt&&(Nt=null,Dn=null,It("The path bends here. Walk around the trees.")),Ie.rotation.y=Math.atan2(r.x,r.z)}}if(zs&&Ls&&(Ls.paused=!1,t?zs.update(s):(Ls.time=.55,zs.update(0),Ls.paused=!0)),jl&&an)if(Ie.updateMatrixWorld(!0),jl.getWorldPosition(zu),Tn.position.copy(zu),Tn.rotation.y=Ie.rotation.y,Tn.visible=xt?.active||!it.lamps.some(i=>i.sender===Le),jc.intensity=Tn.visible?.64*($t.moving?1+.035*Math.sin(e*.0018):1):0,Gt){const[i,A]=Gt.point??Yt,r=Math.min(1,(e-Gt.start)/1e3);Hs.rotation.x=-Math.sin(r*Math.PI)*.18,Gt.type==="place"&&(Tn.visible=!0,Tn.position.lerpVectors(Gt.from,new T(i,os(i,A)+.365,A),r*r*(3-2*r))),r>=1&&($t.burst(new T(i,os(i,A)+.35,A)),Hs.rotation.x=0,Gt=null,xt?.active||Qn())}else Hs.rotation.x=0;if(ln&&(ln.tick($t.moving?s:0),Ei!==null)){const i=Ei-Jt;Jt+=Math.atan2(Math.sin(i),Math.cos(i))*(1-Math.exp(-5*s))}if(ki>0&&(ki=t||rn||!$t.moving?0:Math.max(0,ki-s)),Co){const i=Math.max(52,95/Bt.aspect);Bt.position.set(-i*.65,ht+i*.84,mn),Bt.lookAt(0,ht,mn)}else cf(!1,s);if(Jc?.update(Bt,Ie,!!xt?.unlocked,s,$t.moving),$c.position.set(Ie.position.x,Ie.position.y+.032,Ie.position.z),bi.forEach((i,A)=>{$t.moving&&(i.rotation.y+=s),i.position.y=os(i.position.x,i.position.z)+.5+($t.moving?Math.sin(e*.0018+A)*.045:0),i.scale.setScalar($t.moving?1+Math.sin(e*.002+A)*.07:1)}),xt?.active)xt.frame(Bt,e),PA||(PA=e),Ha++,e-PA>=1200&&(Ee("stage-menu").open&&(Ee("frame-rate").textContent=Math.round(Ha*1e3/(e-PA))+" fps"),PA=e,Ha=0),e>Kl&&(Ee("msg").textContent="");else if(!xt){const i=Qi(),A=i?jt(i,_n()):null;A!==nf&&an&&Qn();const r=$t.moving?1+.035*Math.sin(e*.0017):1;zo.intensity=(i?4*So(i,_n())*r:0)*(Gt?.type==="renew"?1+Math.sin((e-Gt.start)/1e3*Math.PI):1);const o=i?So(i,_n()):0;if(Mi.visible=!!i&&A!=="ash",Mi.material.opacity=o*.8*r,Mi.scale.setScalar(.5+.5*o),lA.visible=A!=="ash",ri.material.color.set(A==="ash"?8358272:15258268),e-Hu>120){Hu=e;const a=Ee("lamp-test");if(a.hidden=Qt!=="demo"||!i,i){const h=Math.max(0,Math.floor((_n()-i.lastLitAt)/1e3));a.textContent=`Lantern: ${A} · ${Math.round(o*100)}% brightness · ${Math.floor(h/60)}:${String(h%60).padStart(2,"0")} elapsed`}const l=nh();Ee("interact").textContent=l.label,Ee("interact").disabled=!l.run||!!Gt||!Pn;const c=Qi();KA.button.textContent=c?jt(c,_n())==="ash"?"Visit trace":c.growthGranted?"Shared memory":c.recipient===Le?"Tend · 1 glow":"A light for them":"Leave lantern · 3",KA.button.setAttribute("aria-label",c?jt(c,_n())==="ash"?"Visit ash":c.growthGranted?"Visit shared memory":c.recipient===Le?"Tend lantern · 1 glow":"Visit your lantern":"Leave lantern · 3 glows"),qA.button.textContent=rt===Le?"Visit friend":"Return home",qA.button.setAttribute("aria-label",qA.button.textContent),oo.button.textContent=it.growth?"Walk to the grove":"A shared path · closed",oo.button.setAttribute("aria-label",oo.button.textContent),it.growth>0&&(Ee("continue").hidden=Ie.position.z>9);for(const h of sf){h.button.dataset.label=h.coin?"Gather a glow":h.button.getAttribute("aria-label").replace("Leave lantern · 3 glows","Leave a light · 3"),h.button.classList.toggle("near",Math.hypot(Ie.position.x-h.pos.x,Ie.position.z-h.pos.z)<1.3);const u=h.pos.clone().project(Bt),d=(h!==KA||ri.visible)&&!(h===oo&&Ie.position.z>9)&&an&&Pn&&u.z<1&&u.z>-1&&Math.abs(u.x)<.94&&Math.abs(u.y)<.82&&(!h.coin||h.coin.visible);if(h.button.hidden=!d,h.button.disabled=!!Gt,d){const m=h.button.offsetWidth/2+12;h.button.style.left=Math.max(m,Math.min(innerWidth-m,(u.x*.5+.5)*innerWidth))+"px",h.button.style.top=(-u.y*.5+.5)*innerHeight+"px"}}e>Kl&&(Ee("msg").textContent=Nt?"Walking… You can take over with WASD.":it.growth>0&&Ie.position.z>9?"The grove · a little space you opened together.":"")}}const n=xt?.active?Math.max(0,Math.min(Ie.position.z-2,mn*2)):0;zn.position.z=n+6.8,$t.update(s,n,Co,zn,xt?.active?xt.level:0),Ho.render(s)}let df=performance.now();function ff(s){df=s,uf(),requestAnimationFrame(ff)}requestAnimationFrame(ff);setInterval(()=>{performance.now()-df>150&&uf()},1e3/30);addEventListener("resize",()=>{Bt.aspect=innerWidth/innerHeight,Bt.updateProjectionMatrix(),hn.setSize(innerWidth,innerHeight),Ho.resize()});fs();Qn();tZ();

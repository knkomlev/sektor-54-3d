(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Na="179",Ql=0,io=1,tc=2,dl=1,pl=2,On=3,ti=0,Ye=1,Qe=2,zn=0,ki=1,Gi=2,ro=3,so=4,ec=5,ui=100,nc=101,ic=102,rc=103,sc=104,ac=200,oc=201,lc=202,cc=203,js=204,$s=205,uc=206,hc=207,fc=208,dc=209,pc=210,mc=211,gc=212,_c=213,vc=214,Zs=0,Js=1,Qs=2,Wi=3,ta=4,ea=5,na=6,ia=7,ml=0,xc=1,Mc=2,Qn=0,gl=1,_l=2,vl=3,Fa=4,xl=5,Ml=6,Sl=7,yl=300,Xi=301,qi=302,ra=303,sa=304,ls=306,is=1e3,di=1001,aa=1002,rn=1003,Sc=1004,Sr=1005,bn=1006,ds=1007,pi=1008,Cn=1009,El=1010,bl=1011,dr=1012,Oa=1013,gi=1014,Tn=1015,kn=1016,Ba=1017,za=1018,pr=1020,Tl=35902,wl=1021,Al=1022,gn=1023,mr=1026,gr=1027,ka=1028,Va=1029,Rl=1030,Ha=1031,Ga=1033,Kr=33776,jr=33777,$r=33778,Zr=33779,oa=35840,la=35841,ca=35842,ua=35843,ha=36196,fa=37492,da=37496,pa=37808,ma=37809,ga=37810,_a=37811,va=37812,xa=37813,Ma=37814,Sa=37815,ya=37816,Ea=37817,ba=37818,Ta=37819,wa=37820,Aa=37821,Jr=36492,Ra=36494,Ca=36495,Cl=36283,Pa=36284,Da=36285,La=36286,yc=3200,Ec=3201,Pl=0,bc=1,Bn="",ke="srgb",Yi="srgb-linear",rs="linear",de="srgb",Si=7680,ao=519,Tc=512,wc=513,Ac=514,Dl=515,Rc=516,Cc=517,Pc=518,Dc=519,oo=35044,lo="300 es",wn=2e3,ss=2001;class $i{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ps=Math.PI/180,as=180/Math.PI;function vr(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function Lc(i,t){return(i%t+t)%t}function ms(i,t,e){return(1-e)*i+e*t}function ir(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class $t{constructor(t=0,e=0){$t.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zi{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let c=n[r+0],u=n[r+1],f=n[r+2],m=n[r+3];const h=s[a+0],p=s[a+1],_=s[a+2],v=s[a+3];if(o===0){t[e+0]=c,t[e+1]=u,t[e+2]=f,t[e+3]=m;return}if(o===1){t[e+0]=h,t[e+1]=p,t[e+2]=_,t[e+3]=v;return}if(m!==v||c!==h||u!==p||f!==_){let d=1-o;const l=c*h+u*p+f*_+m*v,S=l>=0?1:-1,y=1-l*l;if(y>Number.EPSILON){const b=Math.sqrt(y),w=Math.atan2(b,l*S);d=Math.sin(d*w)/b,o=Math.sin(o*w)/b}const g=o*S;if(c=c*d+h*g,u=u*d+p*g,f=f*d+_*g,m=m*d+v*g,d===1-o){const b=1/Math.sqrt(c*c+u*u+f*f+m*m);c*=b,u*=b,f*=b,m*=b}}t[e]=c,t[e+1]=u,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],c=n[r+1],u=n[r+2],f=n[r+3],m=s[a],h=s[a+1],p=s[a+2],_=s[a+3];return t[e]=o*_+f*m+c*p-u*h,t[e+1]=c*_+f*h+u*m-o*p,t[e+2]=u*_+f*p+o*h-c*m,t[e+3]=f*_-o*m-c*h-u*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,u=o(n/2),f=o(r/2),m=o(s/2),h=c(n/2),p=c(r/2),_=c(s/2);switch(a){case"XYZ":this._x=h*f*m+u*p*_,this._y=u*p*m-h*f*_,this._z=u*f*_+h*p*m,this._w=u*f*m-h*p*_;break;case"YXZ":this._x=h*f*m+u*p*_,this._y=u*p*m-h*f*_,this._z=u*f*_-h*p*m,this._w=u*f*m+h*p*_;break;case"ZXY":this._x=h*f*m-u*p*_,this._y=u*p*m+h*f*_,this._z=u*f*_+h*p*m,this._w=u*f*m-h*p*_;break;case"ZYX":this._x=h*f*m-u*p*_,this._y=u*p*m+h*f*_,this._z=u*f*_-h*p*m,this._w=u*f*m+h*p*_;break;case"YZX":this._x=h*f*m+u*p*_,this._y=u*p*m+h*f*_,this._z=u*f*_-h*p*m,this._w=u*f*m-h*p*_;break;case"XZY":this._x=h*f*m-u*p*_,this._y=u*p*m-h*f*_,this._z=u*f*_+h*p*m,this._w=u*f*m+h*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],c=e[9],u=e[2],f=e[6],m=e[10],h=n+o+m;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-c)*p,this._y=(s-u)*p,this._z=(a-r)*p}else if(n>o&&n>m){const p=2*Math.sqrt(1+n-o-m);this._w=(f-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+u)/p}else if(o>m){const p=2*Math.sqrt(1+o-n-m);this._w=(s-u)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+f)/p}else{const p=2*Math.sqrt(1+m-n-o);this._w=(a-r)/p,this._x=(s+u)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,c=e._y,u=e._z,f=e._w;return this._x=n*f+a*o+r*u-s*c,this._y=r*f+a*c+s*o-n*u,this._z=s*f+a*u+n*c-r*o,this._w=a*f-n*o-r*c-s*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const u=Math.sqrt(c),f=Math.atan2(u,o),m=Math.sin((1-e)*f)/u,h=Math.sin(e*f)/u;return this._w=a*m+this._w*h,this._x=n*m+this._x*h,this._y=r*m+this._y*h,this._z=s*m+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(t=0,e=0,n=0){V.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(co.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(co.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,c=t.w,u=2*(a*r-o*n),f=2*(o*e-s*r),m=2*(s*n-a*e);return this.x=e+c*u+a*m-o*f,this.y=n+c*f+o*u-s*m,this.z=r+c*m+s*f-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gs.copy(this).projectOnVector(t),this.sub(gs)}reflect(t){return this.sub(gs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const gs=new V,co=new Zi;class Qt{constructor(t,e,n,r,s,a,o,c,u){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,c,u)}set(t,e,n,r,s,a,o,c,u){const f=this.elements;return f[0]=t,f[1]=r,f[2]=o,f[3]=e,f[4]=s,f[5]=c,f[6]=n,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],u=n[1],f=n[4],m=n[7],h=n[2],p=n[5],_=n[8],v=r[0],d=r[3],l=r[6],S=r[1],y=r[4],g=r[7],b=r[2],w=r[5],P=r[8];return s[0]=a*v+o*S+c*b,s[3]=a*d+o*y+c*w,s[6]=a*l+o*g+c*P,s[1]=u*v+f*S+m*b,s[4]=u*d+f*y+m*w,s[7]=u*l+f*g+m*P,s[2]=h*v+p*S+_*b,s[5]=h*d+p*y+_*w,s[8]=h*l+p*g+_*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],u=t[7],f=t[8];return e*a*f-e*o*u-n*s*f+n*o*c+r*s*u-r*a*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],u=t[7],f=t[8],m=f*a-o*u,h=o*c-f*s,p=u*s-a*c,_=e*m+n*h+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=m*v,t[1]=(r*u-f*n)*v,t[2]=(o*n-r*a)*v,t[3]=h*v,t[4]=(f*e-r*c)*v,t[5]=(r*s-o*e)*v,t[6]=p*v,t[7]=(n*c-u*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const c=Math.cos(s),u=Math.sin(s);return this.set(n*c,n*u,-n*(c*a+u*o)+a+t,-r*u,r*c,-r*(-u*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(_s.makeScale(t,e)),this}rotate(t){return this.premultiply(_s.makeRotation(-t)),this}translate(t,e){return this.premultiply(_s.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _s=new Qt;function Ll(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uc(){const i=os("canvas");return i.style.display="block",i}const uo={};function Vi(i){i in uo||(uo[i]=!0,console.warn(i))}function Ic(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const ho=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fo=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nc(){const i={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===de&&(r.r=Vn(r.r),r.g=Vn(r.g),r.b=Vn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(r.r=Hi(r.r),r.g=Hi(r.g),r.b=Hi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bn?rs:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Vi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Vi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yi]:{primaries:t,whitePoint:n,transfer:rs,toXYZ:ho,fromXYZ:fo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:de,toXYZ:ho,fromXYZ:fo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),i}const ce=Nc();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let yi;class Fc{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yi===void 0&&(yi=os("canvas")),yi.width=t.width,yi.height=t.height;const r=yi.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=yi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=os("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Vn(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vn(e[n]/255)*255):e[n]=Vn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Oc=0;class Wa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Oc++}),this.uuid=vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(vs(r[a].image)):s.push(vs(r[a]))}else s=vs(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function vs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Bc=0;const xs=new V;class Ve extends $i{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=di,r=di,s=bn,a=pi,o=gn,c=Cn,u=Ve.DEFAULT_ANISOTROPY,f=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bc++}),this.uuid=vr(),this.name="",this.source=new Wa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xs).x}get height(){return this.source.getSize(xs).y}get depth(){return this.source.getSize(xs).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=yl;Ve.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,r=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,u=c[0],f=c[4],m=c[8],h=c[1],p=c[5],_=c[9],v=c[2],d=c[6],l=c[10];if(Math.abs(f-h)<.01&&Math.abs(m-v)<.01&&Math.abs(_-d)<.01){if(Math.abs(f+h)<.1&&Math.abs(m+v)<.1&&Math.abs(_+d)<.1&&Math.abs(u+p+l-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(u+1)/2,g=(p+1)/2,b=(l+1)/2,w=(f+h)/4,P=(m+v)/4,D=(_+d)/4;return y>g&&y>b?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=w/n,s=P/n):g>b?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=w/r,s=D/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=P/s,r=D/s),this.set(n,r,s,e),this}let S=Math.sqrt((d-_)*(d-_)+(m-v)*(m-v)+(h-f)*(h-f));return Math.abs(S)<.001&&(S=1),this.x=(d-_)/S,this.y=(m-v)/S,this.z=(h-f)/S,this.w=Math.acos((u+p+l-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zc extends $i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new Ve(r);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Wa(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _n extends zc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ul extends Ve{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class kc extends Ve{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xi{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hn):hn.fromBufferAttribute(s,a),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox)),yr.applyMatrix4(t.matrixWorld),this.union(yr)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),Er.subVectors(this.max,rr),Ei.subVectors(t.a,rr),bi.subVectors(t.b,rr),Ti.subVectors(t.c,rr),Hn.subVectors(bi,Ei),Gn.subVectors(Ti,bi),ni.subVectors(Ei,Ti);let e=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-ni.z,ni.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,ni.z,0,-ni.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-ni.y,ni.x,0];return!Ms(e,Ei,bi,Ti,Er)||(e=[1,0,0,0,1,0,0,0,1],!Ms(e,Ei,bi,Ti,Er))?!1:(br.crossVectors(Hn,Gn),e=[br.x,br.y,br.z],Ms(e,Ei,bi,Ti,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ln=[new V,new V,new V,new V,new V,new V,new V,new V],hn=new V,yr=new xi,Ei=new V,bi=new V,Ti=new V,Hn=new V,Gn=new V,ni=new V,rr=new V,Er=new V,br=new V,ii=new V;function Ms(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ii.fromArray(i,s);const o=r.x*Math.abs(ii.x)+r.y*Math.abs(ii.y)+r.z*Math.abs(ii.z),c=t.dot(ii),u=e.dot(ii),f=n.dot(ii);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>o)return!1}return!0}const Vc=new xi,sr=new V,Ss=new V;class Ji{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Vc.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);const e=sr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(sr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ss.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(Ss)),this.expandByPoint(sr.copy(t.center).sub(Ss))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Un=new V,ys=new V,Tr=new V,Wn=new V,Es=new V,wr=new V,bs=new V;class Il{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){ys.copy(t).add(e).multiplyScalar(.5),Tr.copy(e).sub(t).normalize(),Wn.copy(this.origin).sub(ys);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Tr),o=Wn.dot(this.direction),c=-Wn.dot(Tr),u=Wn.lengthSq(),f=Math.abs(1-a*a);let m,h,p,_;if(f>0)if(m=a*c-o,h=a*o-c,_=s*f,m>=0)if(h>=-_)if(h<=_){const v=1/f;m*=v,h*=v,p=m*(m+a*h+2*o)+h*(a*m+h+2*c)+u}else h=s,m=Math.max(0,-(a*h+o)),p=-m*m+h*(h+2*c)+u;else h=-s,m=Math.max(0,-(a*h+o)),p=-m*m+h*(h+2*c)+u;else h<=-_?(m=Math.max(0,-(-a*s+o)),h=m>0?-s:Math.min(Math.max(-s,-c),s),p=-m*m+h*(h+2*c)+u):h<=_?(m=0,h=Math.min(Math.max(-s,-c),s),p=h*(h+2*c)+u):(m=Math.max(0,-(a*s+o)),h=m>0?s:Math.min(Math.max(-s,-c),s),p=-m*m+h*(h+2*c)+u);else h=a>0?-s:s,m=Math.max(0,-(a*h+o)),p=-m*m+h*(h+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(ys).addScaledVector(Tr,h),p}intersectSphere(t,e){Un.subVectors(t.center,this.origin);const n=Un.dot(this.direction),r=Un.dot(Un)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,c;const u=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,h=this.origin;return u>=0?(n=(t.min.x-h.x)*u,r=(t.max.x-h.x)*u):(n=(t.max.x-h.x)*u,r=(t.min.x-h.x)*u),f>=0?(s=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(s=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),m>=0?(o=(t.min.z-h.z)*m,c=(t.max.z-h.z)*m):(o=(t.max.z-h.z)*m,c=(t.min.z-h.z)*m),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,r,s){Es.subVectors(e,t),wr.subVectors(n,t),bs.crossVectors(Es,wr);let a=this.direction.dot(bs),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wn.subVectors(this.origin,t);const c=o*this.direction.dot(wr.crossVectors(Wn,wr));if(c<0)return null;const u=o*this.direction.dot(Es.cross(Wn));if(u<0||c+u>a)return null;const f=-o*Wn.dot(bs);return f<0?null:this.at(f/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,r,s,a,o,c,u,f,m,h,p,_,v,d){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,c,u,f,m,h,p,_,v,d)}set(t,e,n,r,s,a,o,c,u,f,m,h,p,_,v,d){const l=this.elements;return l[0]=t,l[4]=e,l[8]=n,l[12]=r,l[1]=s,l[5]=a,l[9]=o,l[13]=c,l[2]=u,l[6]=f,l[10]=m,l[14]=h,l[3]=p,l[7]=_,l[11]=v,l[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/wi.setFromMatrixColumn(t,0).length(),s=1/wi.setFromMatrixColumn(t,1).length(),a=1/wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),u=Math.sin(r),f=Math.cos(s),m=Math.sin(s);if(t.order==="XYZ"){const h=a*f,p=a*m,_=o*f,v=o*m;e[0]=c*f,e[4]=-c*m,e[8]=u,e[1]=p+_*u,e[5]=h-v*u,e[9]=-o*c,e[2]=v-h*u,e[6]=_+p*u,e[10]=a*c}else if(t.order==="YXZ"){const h=c*f,p=c*m,_=u*f,v=u*m;e[0]=h+v*o,e[4]=_*o-p,e[8]=a*u,e[1]=a*m,e[5]=a*f,e[9]=-o,e[2]=p*o-_,e[6]=v+h*o,e[10]=a*c}else if(t.order==="ZXY"){const h=c*f,p=c*m,_=u*f,v=u*m;e[0]=h-v*o,e[4]=-a*m,e[8]=_+p*o,e[1]=p+_*o,e[5]=a*f,e[9]=v-h*o,e[2]=-a*u,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const h=a*f,p=a*m,_=o*f,v=o*m;e[0]=c*f,e[4]=_*u-p,e[8]=h*u+v,e[1]=c*m,e[5]=v*u+h,e[9]=p*u-_,e[2]=-u,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const h=a*c,p=a*u,_=o*c,v=o*u;e[0]=c*f,e[4]=v-h*m,e[8]=_*m+p,e[1]=m,e[5]=a*f,e[9]=-o*f,e[2]=-u*f,e[6]=p*m+_,e[10]=h-v*m}else if(t.order==="XZY"){const h=a*c,p=a*u,_=o*c,v=o*u;e[0]=c*f,e[4]=-m,e[8]=u*f,e[1]=h*m+v,e[5]=a*f,e[9]=p*m-_,e[2]=_*m-p,e[6]=o*f,e[10]=v*m+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hc,t,Gc)}lookAt(t,e,n){const r=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),Xn.crossVectors(n,en),Xn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Xn.crossVectors(n,en)),Xn.normalize(),Ar.crossVectors(en,Xn),r[0]=Xn.x,r[4]=Ar.x,r[8]=en.x,r[1]=Xn.y,r[5]=Ar.y,r[9]=en.y,r[2]=Xn.z,r[6]=Ar.z,r[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],u=n[12],f=n[1],m=n[5],h=n[9],p=n[13],_=n[2],v=n[6],d=n[10],l=n[14],S=n[3],y=n[7],g=n[11],b=n[15],w=r[0],P=r[4],D=r[8],E=r[12],M=r[1],R=r[5],H=r[9],q=r[13],I=r[2],N=r[6],U=r[10],O=r[14],F=r[3],Q=r[7],at=r[11],nt=r[15];return s[0]=a*w+o*M+c*I+u*F,s[4]=a*P+o*R+c*N+u*Q,s[8]=a*D+o*H+c*U+u*at,s[12]=a*E+o*q+c*O+u*nt,s[1]=f*w+m*M+h*I+p*F,s[5]=f*P+m*R+h*N+p*Q,s[9]=f*D+m*H+h*U+p*at,s[13]=f*E+m*q+h*O+p*nt,s[2]=_*w+v*M+d*I+l*F,s[6]=_*P+v*R+d*N+l*Q,s[10]=_*D+v*H+d*U+l*at,s[14]=_*E+v*q+d*O+l*nt,s[3]=S*w+y*M+g*I+b*F,s[7]=S*P+y*R+g*N+b*Q,s[11]=S*D+y*H+g*U+b*at,s[15]=S*E+y*q+g*O+b*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],c=t[9],u=t[13],f=t[2],m=t[6],h=t[10],p=t[14],_=t[3],v=t[7],d=t[11],l=t[15];return _*(+s*c*m-r*u*m-s*o*h+n*u*h+r*o*p-n*c*p)+v*(+e*c*p-e*u*h+s*a*h-r*a*p+r*u*f-s*c*f)+d*(+e*u*m-e*o*p-s*a*m+n*a*p+s*o*f-n*u*f)+l*(-r*o*f-e*c*m+e*o*h+r*a*m-n*a*h+n*c*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],u=t[7],f=t[8],m=t[9],h=t[10],p=t[11],_=t[12],v=t[13],d=t[14],l=t[15],S=m*d*u-v*h*u+v*c*p-o*d*p-m*c*l+o*h*l,y=_*h*u-f*d*u-_*c*p+a*d*p+f*c*l-a*h*l,g=f*v*u-_*m*u+_*o*p-a*v*p-f*o*l+a*m*l,b=_*m*c-f*v*c-_*o*h+a*v*h+f*o*d-a*m*d,w=e*S+n*y+r*g+s*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/w;return t[0]=S*P,t[1]=(v*h*s-m*d*s-v*r*p+n*d*p+m*r*l-n*h*l)*P,t[2]=(o*d*s-v*c*s+v*r*u-n*d*u-o*r*l+n*c*l)*P,t[3]=(m*c*s-o*h*s-m*r*u+n*h*u+o*r*p-n*c*p)*P,t[4]=y*P,t[5]=(f*d*s-_*h*s+_*r*p-e*d*p-f*r*l+e*h*l)*P,t[6]=(_*c*s-a*d*s-_*r*u+e*d*u+a*r*l-e*c*l)*P,t[7]=(a*h*s-f*c*s+f*r*u-e*h*u-a*r*p+e*c*p)*P,t[8]=g*P,t[9]=(_*m*s-f*v*s-_*n*p+e*v*p+f*n*l-e*m*l)*P,t[10]=(a*v*s-_*o*s+_*n*u-e*v*u-a*n*l+e*o*l)*P,t[11]=(f*o*s-a*m*s-f*n*u+e*m*u+a*n*p-e*o*p)*P,t[12]=b*P,t[13]=(f*v*r-_*m*r+_*n*h-e*v*h-f*n*d+e*m*d)*P,t[14]=(_*o*r-a*v*r-_*n*c+e*v*c+a*n*d-e*o*d)*P,t[15]=(a*m*r-f*o*r+f*n*c-e*m*c-a*n*h+e*o*h)*P,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,u=s*a,f=s*o;return this.set(u*a+n,u*o-r*c,u*c+r*o,0,u*o+r*c,f*o+n,f*c-r*a,0,u*c-r*o,f*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,u=s+s,f=a+a,m=o+o,h=s*u,p=s*f,_=s*m,v=a*f,d=a*m,l=o*m,S=c*u,y=c*f,g=c*m,b=n.x,w=n.y,P=n.z;return r[0]=(1-(v+l))*b,r[1]=(p+g)*b,r[2]=(_-y)*b,r[3]=0,r[4]=(p-g)*w,r[5]=(1-(h+l))*w,r[6]=(d+S)*w,r[7]=0,r[8]=(_+y)*P,r[9]=(d-S)*P,r[10]=(1-(h+v))*P,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=wi.set(r[0],r[1],r[2]).length();const a=wi.set(r[4],r[5],r[6]).length(),o=wi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],fn.copy(this);const u=1/s,f=1/a,m=1/o;return fn.elements[0]*=u,fn.elements[1]*=u,fn.elements[2]*=u,fn.elements[4]*=f,fn.elements[5]*=f,fn.elements[6]*=f,fn.elements[8]*=m,fn.elements[9]*=m,fn.elements[10]*=m,e.setFromRotationMatrix(fn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=wn,c=!1){const u=this.elements,f=2*s/(e-t),m=2*s/(n-r),h=(e+t)/(e-t),p=(n+r)/(n-r);let _,v;if(c)_=s/(a-s),v=a*s/(a-s);else if(o===wn)_=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===ss)_=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=m,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=wn,c=!1){const u=this.elements,f=2/(e-t),m=2/(n-r),h=-(e+t)/(e-t),p=-(n+r)/(n-r);let _,v;if(c)_=1/(a-s),v=a/(a-s);else if(o===wn)_=-2/(a-s),v=-(a+s)/(a-s);else if(o===ss)_=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=m,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=_,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const wi=new V,fn=new _e,Hc=new V(0,0,0),Gc=new V(1,1,1),Xn=new V,Ar=new V,en=new V,po=new _e,mo=new Zi;class yn{constructor(t=0,e=0,n=0,r=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],c=r[1],u=r[5],f=r[9],m=r[2],h=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ae(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return po.makeRotationFromQuaternion(t),this.setFromRotationMatrix(po,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mo.setFromEuler(this),this.setFromQuaternion(mo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class Nl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Wc=0;const go=new V,Ai=new Zi,In=new _e,Rr=new V,ar=new V,Xc=new V,qc=new Zi,_o=new V(1,0,0),vo=new V(0,1,0),xo=new V(0,0,1),Mo={type:"added"},Yc={type:"removed"},Ri={type:"childadded",child:null},Ts={type:"childremoved",child:null};class Te extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wc++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new V,e=new yn,n=new Zi,r=new V(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _e},normalMatrix:{value:new Qt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.premultiply(Ai),this}rotateX(t){return this.rotateOnAxis(_o,t)}rotateY(t){return this.rotateOnAxis(vo,t)}rotateZ(t){return this.rotateOnAxis(xo,t)}translateOnAxis(t,e){return go.copy(t).applyQuaternion(this.quaternion),this.position.add(go.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_o,t)}translateY(t){return this.translateOnAxis(vo,t)}translateZ(t){return this.translateOnAxis(xo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rr.copy(t):Rr.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(ar,Rr,this.up):In.lookAt(Rr,ar,this.up),this.quaternion.setFromRotationMatrix(In),r&&(In.extractRotation(r.matrixWorld),Ai.setFromRotationMatrix(In),this.quaternion.premultiply(Ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mo),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yc),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mo),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,Xc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,qc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){const m=c[u];s(t.shapes,m)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(s(t.materials,this.material[c]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),u=a(t.textures),f=a(t.images),m=a(t.shapes),h=a(t.skeletons),p=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(o){const c=[];for(const u in o){const f=o[u];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Te.DEFAULT_UP=new V(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new V,Nn=new V,ws=new V,Fn=new V,Ci=new V,Pi=new V,So=new V,As=new V,Rs=new V,Cs=new V,Ps=new pe,Ds=new pe,Ls=new pe;class mn{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),dn.subVectors(t,e),r.cross(dn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){dn.subVectors(r,e),Nn.subVectors(n,e),ws.subVectors(t,e);const a=dn.dot(dn),o=dn.dot(Nn),c=dn.dot(ws),u=Nn.dot(Nn),f=Nn.dot(ws),m=a*u-o*o;if(m===0)return s.set(0,0,0),null;const h=1/m,p=(u*c-o*f)*h,_=(a*f-o*c)*h;return s.set(1-p-_,_,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,r,s,a,o,c){return this.getBarycoord(t,e,n,r,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Fn.x),c.addScaledVector(a,Fn.y),c.addScaledVector(o,Fn.z),c)}static getInterpolatedAttribute(t,e,n,r,s,a){return Ps.setScalar(0),Ds.setScalar(0),Ls.setScalar(0),Ps.fromBufferAttribute(t,e),Ds.fromBufferAttribute(t,n),Ls.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Ps,s.x),a.addScaledVector(Ds,s.y),a.addScaledVector(Ls,s.z),a}static isFrontFacing(t,e,n,r){return dn.subVectors(n,e),Nn.subVectors(t,e),dn.cross(Nn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),dn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return mn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;Ci.subVectors(r,n),Pi.subVectors(s,n),As.subVectors(t,n);const c=Ci.dot(As),u=Pi.dot(As);if(c<=0&&u<=0)return e.copy(n);Rs.subVectors(t,r);const f=Ci.dot(Rs),m=Pi.dot(Rs);if(f>=0&&m<=f)return e.copy(r);const h=c*m-f*u;if(h<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(Ci,a);Cs.subVectors(t,s);const p=Ci.dot(Cs),_=Pi.dot(Cs);if(_>=0&&p<=_)return e.copy(s);const v=p*u-c*_;if(v<=0&&u>=0&&_<=0)return o=u/(u-_),e.copy(n).addScaledVector(Pi,o);const d=f*_-p*m;if(d<=0&&m-f>=0&&p-_>=0)return So.subVectors(s,r),o=(m-f)/(m-f+(p-_)),e.copy(r).addScaledVector(So,o);const l=1/(d+v+h);return a=v*l,o=h*l,e.copy(n).addScaledVector(Ci,a).addScaledVector(Pi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Fl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function Us(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ce.workingColorSpace){if(t=Lc(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Us(a,s,t+1/3),this.g=Us(a,s,t),this.b=Us(a,s,t-1/3)}return ce.colorSpaceToWorking(this,r),this}setStyle(t,e=ke){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){const n=Fl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return ce.workingToColorSpace(ze.copy(this),t),Math.round(ae(ze.r*255,0,255))*65536+Math.round(ae(ze.g*255,0,255))*256+Math.round(ae(ze.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(ze.copy(this),e);const n=ze.r,r=ze.g,s=ze.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let c,u;const f=(o+a)/2;if(o===a)c=0,u=0;else{const m=a-o;switch(u=f<=.5?m/(a+o):m/(2-a-o),a){case n:c=(r-s)/m+(r<s?6:0);break;case r:c=(s-n)/m+2;break;case s:c=(n-r)/m+4;break}c/=6}return t.h=c,t.s=u,t.l=f,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=ke){ce.workingToColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,r=ze.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(Cr);const n=ms(qn.h,Cr.h,e),r=ms(qn.s,Cr.s,e),s=ms(qn.l,Cr.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new jt;jt.NAMES=Fl;let Kc=0;class Qi extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kc++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=ki,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=js,this.blendDst=$s,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ao,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==js&&(n.blendSrc=this.blendSrc),this.blendDst!==$s&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ao&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class vn extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new V,Pr=new $t;let jc=0;class sn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=oo,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pr.fromBufferAttribute(this,e),Pr.applyMatrix3(t),this.setXY(e,Pr.x,Pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ir(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ir(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ir(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ir(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ir(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),r=$e(r,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oo&&(t.usage=this.usage),t}}class Ol extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Bl extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class he extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let $c=0;const cn=new _e,Is=new Te,Di=new V,nn=new xi,or=new xi,Le=new V;class Ie extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$c++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ll(t)?Bl:Ol)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return Is.lookAt(t),Is.updateMatrix(),this.applyMatrix4(Is.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];nn.setFromBufferAttribute(s),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];or.setFromBufferAttribute(o),this.morphTargetsRelative?(Le.addVectors(nn.min,or.min),nn.expandByPoint(Le),Le.addVectors(nn.max,or.max),nn.expandByPoint(Le)):(nn.expandByPoint(or.min),nn.expandByPoint(or.max))}nn.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Le.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Le));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],c=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)Le.fromBufferAttribute(o,u),c&&(Di.fromBufferAttribute(t,u),Le.add(Di)),r=Math.max(r,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new V,c[D]=new V;const u=new V,f=new V,m=new V,h=new $t,p=new $t,_=new $t,v=new V,d=new V;function l(D,E,M){u.fromBufferAttribute(n,D),f.fromBufferAttribute(n,E),m.fromBufferAttribute(n,M),h.fromBufferAttribute(s,D),p.fromBufferAttribute(s,E),_.fromBufferAttribute(s,M),f.sub(u),m.sub(u),p.sub(h),_.sub(h);const R=1/(p.x*_.y-_.x*p.y);isFinite(R)&&(v.copy(f).multiplyScalar(_.y).addScaledVector(m,-p.y).multiplyScalar(R),d.copy(m).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(R),o[D].add(v),o[E].add(v),o[M].add(v),c[D].add(d),c[E].add(d),c[M].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,E=S.length;D<E;++D){const M=S[D],R=M.start,H=M.count;for(let q=R,I=R+H;q<I;q+=3)l(t.getX(q+0),t.getX(q+1),t.getX(q+2))}const y=new V,g=new V,b=new V,w=new V;function P(D){b.fromBufferAttribute(r,D),w.copy(b);const E=o[D];y.copy(E),y.sub(b.multiplyScalar(b.dot(E))).normalize(),g.crossVectors(w,E);const R=g.dot(c[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,R)}for(let D=0,E=S.length;D<E;++D){const M=S[D],R=M.start,H=M.count;for(let q=R,I=R+H;q<I;q+=3)P(t.getX(q+0)),P(t.getX(q+1)),P(t.getX(q+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const r=new V,s=new V,a=new V,o=new V,c=new V,u=new V,f=new V,m=new V;if(t)for(let h=0,p=t.count;h<p;h+=3){const _=t.getX(h+0),v=t.getX(h+1),d=t.getX(h+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,d),f.subVectors(a,s),m.subVectors(r,s),f.cross(m),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,d),o.add(f),c.add(f),u.add(f),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(d,u.x,u.y,u.z)}else for(let h=0,p=e.count;h<p;h+=3)r.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,s),m.subVectors(r,s),f.cross(m),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(o,c){const u=o.array,f=o.itemSize,m=o.normalized,h=new u.constructor(c.length*f);let p=0,_=0;for(let v=0,d=c.length;v<d;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*f;for(let l=0;l<f;l++)h[_++]=u[p++]}return new sn(h,f,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ie,n=this.index.array,r=this.attributes;for(const o in r){const c=r[o],u=t(c,n);e.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const c=[],u=s[o];for(let f=0,m=u.length;f<m;f++){const h=u[f],p=t(h,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const u=a[o];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const u=n[c];t.data.attributes[c]=u.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],f=[];for(let m=0,h=u.length;m<h;m++){const p=u[m];f.push(p.toJSON(t.data))}f.length>0&&(r[c]=f,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(e))}const s=t.morphAttributes;for(const u in s){const f=[],m=s[u];for(let h=0,p=m.length;h<p;h++)f.push(m[h].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let u=0,f=a.length;u<f;u++){const m=a[u];this.addGroup(m.start,m.count,m.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yo=new _e,ri=new Il,Dr=new Ji,Eo=new V,Lr=new V,Ur=new V,Ir=new V,Ns=new V,Nr=new V,bo=new V,Fr=new V;class ge extends Te{constructor(t=new Ie,e=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){Nr.set(0,0,0);for(let c=0,u=s.length;c<u;c++){const f=o[c],m=s[c];f!==0&&(Ns.fromBufferAttribute(m,t),a?Nr.addScaledVector(Ns,f):Nr.addScaledVector(Ns.sub(e),f))}e.add(Nr)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(s),ri.copy(t.ray).recast(t.near),!(Dr.containsPoint(ri.origin)===!1&&(ri.intersectSphere(Dr,Eo)===null||ri.origin.distanceToSquared(Eo)>(t.far-t.near)**2))&&(yo.copy(s).invert(),ri.copy(t.ray).applyMatrix4(yo),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ri)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,m=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=h.length;_<v;_++){const d=h[_],l=a[d.materialIndex],S=Math.max(d.start,p.start),y=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let g=S,b=y;g<b;g+=3){const w=o.getX(g),P=o.getX(g+1),D=o.getX(g+2);r=Or(this,l,t,n,u,f,m,w,P,D),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const _=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let d=_,l=v;d<l;d+=3){const S=o.getX(d),y=o.getX(d+1),g=o.getX(d+2);r=Or(this,a,t,n,u,f,m,S,y,g),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,v=h.length;_<v;_++){const d=h[_],l=a[d.materialIndex],S=Math.max(d.start,p.start),y=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let g=S,b=y;g<b;g+=3){const w=g,P=g+1,D=g+2;r=Or(this,l,t,n,u,f,m,w,P,D),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const _=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let d=_,l=v;d<l;d+=3){const S=d,y=d+1,g=d+2;r=Or(this,a,t,n,u,f,m,S,y,g),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}}}function Zc(i,t,e,n,r,s,a,o){let c;if(t.side===Ye?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,t.side===ti,o),c===null)return null;Fr.copy(o),Fr.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(Fr);return u<e.near||u>e.far?null:{distance:u,point:Fr.clone(),object:i}}function Or(i,t,e,n,r,s,a,o,c,u){i.getVertexPosition(o,Lr),i.getVertexPosition(c,Ur),i.getVertexPosition(u,Ir);const f=Zc(i,t,e,n,Lr,Ur,Ir,bo);if(f){const m=new V;mn.getBarycoord(bo,Lr,Ur,Ir,m),r&&(f.uv=mn.getInterpolatedAttribute(r,o,c,u,m,new $t)),s&&(f.uv1=mn.getInterpolatedAttribute(s,o,c,u,m,new $t)),a&&(f.normal=mn.getInterpolatedAttribute(a,o,c,u,m,new V),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const h={a:o,b:c,c:u,normal:new V,materialIndex:0};mn.getNormal(Lr,Ur,Ir,h.normal),f.face=h,f.barycoord=m}return f}class Mi extends Ie{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],u=[],f=[],m=[];let h=0,p=0;_("z","y","x",-1,-1,n,e,t,a,s,0),_("z","y","x",1,-1,n,e,-t,a,s,1),_("x","z","y",1,1,t,n,e,r,a,2),_("x","z","y",1,-1,t,n,-e,r,a,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(m,2));function _(v,d,l,S,y,g,b,w,P,D,E){const M=g/P,R=b/D,H=g/2,q=b/2,I=w/2,N=P+1,U=D+1;let O=0,F=0;const Q=new V;for(let at=0;at<U;at++){const nt=at*R-q;for(let vt=0;vt<N;vt++){const Ht=vt*M-H;Q[v]=Ht*S,Q[d]=nt*y,Q[l]=I,u.push(Q.x,Q.y,Q.z),Q[v]=0,Q[d]=0,Q[l]=w>0?1:-1,f.push(Q.x,Q.y,Q.z),m.push(vt/P),m.push(1-at/D),O+=1}}for(let at=0;at<D;at++)for(let nt=0;nt<P;nt++){const vt=h+nt+N*at,Ht=h+nt+N*(at+1),zt=h+(nt+1)+N*(at+1),L=h+(nt+1)+N*at;c.push(vt,Ht,L),c.push(Ht,zt,L),F+=6}o.addGroup(p,F,E),p+=F,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ki(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function qe(i){const t={};for(let e=0;e<i.length;e++){const n=Ki(i[e]);for(const r in n)t[r]=n[r]}return t}function Jc(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const _r={clone:Ki,merge:qe};var Qc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class we extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qc,this.fragmentShader=tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=Jc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class kl extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yn=new V,To=new $t,wo=new $t;class Je extends kl{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=as*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return as*2*Math.atan(Math.tan(ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,To,wo),e.subVectors(wo,To)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ps*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/c,e-=a.offsetY*n/u,r*=a.width/c,n*=a.height/u}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Li=-90,Ui=1;class eu extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Je(Li,Ui,t,e);r.layers=this.layers,this.add(r);const s=new Je(Li,Ui,t,e);s.layers=this.layers,this.add(s);const a=new Je(Li,Ui,t,e);a.layers=this.layers,this.add(a);const o=new Je(Li,Ui,t,e);o.layers=this.layers,this.add(o);const c=new Je(Li,Ui,t,e);c.layers=this.layers,this.add(c);const u=new Je(Li,Ui,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,c]=e;for(const u of e)this.remove(u);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,u,f]=this.children,m=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,u),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,r),t.render(e,f),t.setRenderTarget(m,h,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Vl extends Ve{constructor(t=[],e=Xi,n,r,s,a,o,c,u,f){super(t,e,n,r,s,a,o,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class nu extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Vl(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Mi(5,5,5),s=new we({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:zn});s.uniforms.tEquirect.value=e;const a=new ge(r,s),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=bn),new eu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}class Zn extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const iu={type:"move"};class Fs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(const v of t.hand.values()){const d=e.getJointPose(v,n),l=this._getHandJoint(u,v);d!==null&&(l.matrix.fromArray(d.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=d.radius),l.visible=d!==null}const f=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],h=f.position.distanceTo(m.position),p=.02,_=.005;u.inputState.pinching&&h>p+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&h<=p-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(iu)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Zn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Xa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=e}clone(){return new Xa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ru extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class su extends Ve{constructor(t=null,e=1,n=1,r,s,a,o,c,u=rn,f=rn,m,h){super(null,a,o,c,u,f,r,s,m,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ao extends sn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ii=new _e,Ro=new _e,Br=[],Co=new xi,au=new _e,lr=new ge,cr=new Ji;class ou extends ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ao(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,au)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ii),Co.copy(t.boundingBox).applyMatrix4(Ii),this.boundingBox.union(Co)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ii),cr.copy(t.boundingSphere).applyMatrix4(Ii),this.boundingSphere.union(cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),t.ray.intersectsSphere(cr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ii),Ro.multiplyMatrices(n,Ii),lr.matrixWorld=Ro,lr.raycast(t,Br);for(let a=0,o=Br.length;a<o;a++){const c=Br[a];c.instanceId=s,c.object=this,e.push(c)}Br.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new su(new Float32Array(r*this.count),r,this.count,ka,Tn));const s=this.morphTexture.source.data.data;let a=0;for(let u=0;u<n.length;u++)a+=n[u];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*t;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Os=new V,lu=new V,cu=new Qt;class li{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Os.subVectors(n,e).cross(lu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Os),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||cu.getNormalMatrix(t),r=this.coplanarPoint(Os).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const si=new Ji,uu=new $t(.5,.5),zr=new V;class qa{constructor(t=new li,e=new li,n=new li,r=new li,s=new li,a=new li){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){const r=this.planes,s=t.elements,a=s[0],o=s[1],c=s[2],u=s[3],f=s[4],m=s[5],h=s[6],p=s[7],_=s[8],v=s[9],d=s[10],l=s[11],S=s[12],y=s[13],g=s[14],b=s[15];if(r[0].setComponents(u-a,p-f,l-_,b-S).normalize(),r[1].setComponents(u+a,p+f,l+_,b+S).normalize(),r[2].setComponents(u+o,p+m,l+v,b+y).normalize(),r[3].setComponents(u-o,p-m,l-v,b-y).normalize(),n)r[4].setComponents(c,h,d,g).normalize(),r[5].setComponents(u-c,p-h,l-d,b-g).normalize();else if(r[4].setComponents(u-c,p-h,l-d,b-g).normalize(),e===wn)r[5].setComponents(u+c,p+h,l+d,b+g).normalize();else if(e===ss)r[5].setComponents(c,h,d,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(t){si.center.set(0,0,0);const e=uu.distanceTo(t.center);return si.radius=.7071067811865476+e,si.applyMatrix4(t.matrixWorld),this.intersectsSphere(si)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(zr.x=r.normal.x>0?t.max.x:t.min.x,zr.y=r.normal.y>0?t.max.y:t.min.y,zr.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(zr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hu extends Qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Po=new _e,Ua=new Il,kr=new Ji,Vr=new V;class fu extends Te{constructor(t=new Ie,e=new hu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(r),kr.radius+=s,t.ray.intersectsSphere(kr)===!1)return;Po.copy(r).invert(),Ua.copy(t.ray).applyMatrix4(Po);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,u=n.index,m=n.attributes.position;if(u!==null){const h=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=h,v=p;_<v;_++){const d=u.getX(_);Vr.fromBufferAttribute(m,d),Do(Vr,d,c,r,t,e,this)}}else{const h=Math.max(0,a.start),p=Math.min(m.count,a.start+a.count);for(let _=h,v=p;_<v;_++)Vr.fromBufferAttribute(m,_),Do(Vr,_,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Do(i,t,e,n,r,s,a){const o=Ua.distanceSqToPoint(i);if(o<e){const c=new V;Ua.closestPointToPoint(i,c),c.applyMatrix4(n);const u=r.ray.origin.distanceTo(c);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ya extends Ve{constructor(t,e,n,r,s,a,o,c,u){super(t,e,n,r,s,a,o,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hl extends Ve{constructor(t,e,n=gi,r,s,a,o=rn,c=rn,u,f=mr,m=1){if(f!==mr&&f!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:m};super(h,r,s,a,o,c,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class hi extends Ie{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],c=[],u=[],f=e/2,m=Math.PI/2*t,h=e,p=2*m+h,_=n*2+s,v=r+1,d=new V,l=new V;for(let S=0;S<=_;S++){let y=0,g=0,b=0,w=0;if(S<=n){const E=S/n,M=E*Math.PI/2;g=-f-t*Math.cos(M),b=t*Math.sin(M),w=-t*Math.cos(M),y=E*m}else if(S<=n+s){const E=(S-n)/s;g=-f+E*e,b=t,w=0,y=m+E*h}else{const E=(S-n-s)/n,M=E*Math.PI/2;g=f+t*Math.sin(M),b=t*Math.cos(M),w=t*Math.sin(M),y=m+h+E*m}const P=Math.max(0,Math.min(1,y/p));let D=0;S===0?D=.5/r:S===_&&(D=-.5/r);for(let E=0;E<=r;E++){const M=E/r,R=M*Math.PI*2,H=Math.sin(R),q=Math.cos(R);l.x=-b*q,l.y=g,l.z=b*H,o.push(l.x,l.y,l.z),d.set(-b*q,w,b*H),d.normalize(),c.push(d.x,d.y,d.z),u.push(M+D,P)}if(S>0){const E=(S-1)*v;for(let M=0;M<r;M++){const R=E+M,H=E+M+1,q=S*v+M,I=S*v+M+1;a.push(R,H,q),a.push(H,I,q)}}}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ka extends Ie{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],a=[],o=[],c=[],u=new V,f=new $t;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let m=0,h=3;m<=e;m++,h+=3){const p=n+m/e*r;u.x=t*Math.cos(p),u.y=t*Math.sin(p),a.push(u.x,u.y,u.z),o.push(0,0,1),f.x=(a[h]/t+1)/2,f.y=(a[h+1]/t+1)/2,c.push(f.x,f.y)}for(let m=1;m<=e;m++)s.push(m,m+1,0);this.setIndex(s),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ka(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class _i extends Ie{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const u=this;r=Math.floor(r),s=Math.floor(s);const f=[],m=[],h=[],p=[];let _=0;const v=[],d=n/2;let l=0;S(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(p,2));function S(){const g=new V,b=new V;let w=0;const P=(e-t)/n;for(let D=0;D<=s;D++){const E=[],M=D/s,R=M*(e-t)+t;for(let H=0;H<=r;H++){const q=H/r,I=q*c+o,N=Math.sin(I),U=Math.cos(I);b.x=R*N,b.y=-M*n+d,b.z=R*U,m.push(b.x,b.y,b.z),g.set(N,P,U).normalize(),h.push(g.x,g.y,g.z),p.push(q,1-M),E.push(_++)}v.push(E)}for(let D=0;D<r;D++)for(let E=0;E<s;E++){const M=v[E][D],R=v[E+1][D],H=v[E+1][D+1],q=v[E][D+1];(t>0||E!==0)&&(f.push(M,R,q),w+=3),(e>0||E!==s-1)&&(f.push(R,H,q),w+=3)}u.addGroup(l,w,0),l+=w}function y(g){const b=_,w=new $t,P=new V;let D=0;const E=g===!0?t:e,M=g===!0?1:-1;for(let H=1;H<=r;H++)m.push(0,d*M,0),h.push(0,M,0),p.push(.5,.5),_++;const R=_;for(let H=0;H<=r;H++){const I=H/r*c+o,N=Math.cos(I),U=Math.sin(I);P.x=E*U,P.y=d*M,P.z=E*N,m.push(P.x,P.y,P.z),h.push(0,M,0),w.x=N*.5+.5,w.y=U*.5*M+.5,p.push(w.x,w.y),_++}for(let H=0;H<r;H++){const q=b+H,I=R+H;g===!0?f.push(I,I+1,q):f.push(I+1,I,q),D+=3}u.addGroup(l,D,g===!0?1:2),l+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xr extends _i{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new xr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mr extends Ie{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],a=[];o(r),u(n),f(),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(s.slice(),3)),this.setAttribute("uv",new he(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const y=new V,g=new V,b=new V;for(let w=0;w<e.length;w+=3)p(e[w+0],y),p(e[w+1],g),p(e[w+2],b),c(y,g,b,S)}function c(S,y,g,b){const w=b+1,P=[];for(let D=0;D<=w;D++){P[D]=[];const E=S.clone().lerp(g,D/w),M=y.clone().lerp(g,D/w),R=w-D;for(let H=0;H<=R;H++)H===0&&D===w?P[D][H]=E:P[D][H]=E.clone().lerp(M,H/R)}for(let D=0;D<w;D++)for(let E=0;E<2*(w-D)-1;E++){const M=Math.floor(E/2);E%2===0?(h(P[D][M+1]),h(P[D+1][M]),h(P[D][M])):(h(P[D][M+1]),h(P[D+1][M+1]),h(P[D+1][M]))}}function u(S){const y=new V;for(let g=0;g<s.length;g+=3)y.x=s[g+0],y.y=s[g+1],y.z=s[g+2],y.normalize().multiplyScalar(S),s[g+0]=y.x,s[g+1]=y.y,s[g+2]=y.z}function f(){const S=new V;for(let y=0;y<s.length;y+=3){S.x=s[y+0],S.y=s[y+1],S.z=s[y+2];const g=d(S)/2/Math.PI+.5,b=l(S)/Math.PI+.5;a.push(g,1-b)}_(),m()}function m(){for(let S=0;S<a.length;S+=6){const y=a[S+0],g=a[S+2],b=a[S+4],w=Math.max(y,g,b),P=Math.min(y,g,b);w>.9&&P<.1&&(y<.2&&(a[S+0]+=1),g<.2&&(a[S+2]+=1),b<.2&&(a[S+4]+=1))}}function h(S){s.push(S.x,S.y,S.z)}function p(S,y){const g=S*3;y.x=t[g+0],y.y=t[g+1],y.z=t[g+2]}function _(){const S=new V,y=new V,g=new V,b=new V,w=new $t,P=new $t,D=new $t;for(let E=0,M=0;E<s.length;E+=9,M+=6){S.set(s[E+0],s[E+1],s[E+2]),y.set(s[E+3],s[E+4],s[E+5]),g.set(s[E+6],s[E+7],s[E+8]),w.set(a[M+0],a[M+1]),P.set(a[M+2],a[M+3]),D.set(a[M+4],a[M+5]),b.copy(S).add(y).add(g).divideScalar(3);const R=d(b);v(w,M+0,S,R),v(P,M+2,y,R),v(D,M+4,g,R)}}function v(S,y,g,b){b<0&&S.x===1&&(a[y]=S.x-1),g.x===0&&g.z===0&&(a[y]=b/2/Math.PI+.5)}function d(S){return Math.atan2(S.z,-S.x)}function l(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mr(t.vertices,t.indices,t.radius,t.details)}}class ja extends Mr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ja(t.radius,t.detail)}}class $a extends Mr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $a(t.radius,t.detail)}}class Za extends Mr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Za(t.radius,t.detail)}}class xn extends Ie{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),c=Math.floor(r),u=o+1,f=c+1,m=t/o,h=e/c,p=[],_=[],v=[],d=[];for(let l=0;l<f;l++){const S=l*h-a;for(let y=0;y<u;y++){const g=y*m-s;_.push(g,-S,0),v.push(0,0,1),d.push(y/o),d.push(1-l/c)}}for(let l=0;l<c;l++)for(let S=0;S<o;S++){const y=S+u*l,g=S+u*(l+1),b=S+1+u*(l+1),w=S+1+u*l;p.push(y,g,w),p.push(g,b,w)}this.setIndex(p),this.setAttribute("position",new he(_,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Jn extends Ie{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let u=0;const f=[],m=new V,h=new V,p=[],_=[],v=[],d=[];for(let l=0;l<=n;l++){const S=[],y=l/n;let g=0;l===0&&a===0?g=.5/e:l===n&&c===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){const w=b/e;m.x=-t*Math.cos(r+w*s)*Math.sin(a+y*o),m.y=t*Math.cos(a+y*o),m.z=t*Math.sin(r+w*s)*Math.sin(a+y*o),_.push(m.x,m.y,m.z),h.copy(m).normalize(),v.push(h.x,h.y,h.z),d.push(w+g,1-y),S.push(u++)}f.push(S)}for(let l=0;l<n;l++)for(let S=0;S<e;S++){const y=f[l][S+1],g=f[l][S],b=f[l+1][S],w=f[l+1][S+1];(l!==0||a>0)&&p.push(y,g,w),(l!==n-1||c<Math.PI)&&p.push(g,b,w)}this.setIndex(p),this.setAttribute("position",new he(_,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class cs extends Ie{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],o=[],c=[],u=[],f=new V,m=new V,h=new V;for(let p=0;p<=n;p++)for(let _=0;_<=r;_++){const v=_/r*s,d=p/n*Math.PI*2;m.x=(t+e*Math.cos(d))*Math.cos(v),m.y=(t+e*Math.cos(d))*Math.sin(v),m.z=e*Math.sin(d),o.push(m.x,m.y,m.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),h.subVectors(m,f).normalize(),c.push(h.x,h.y,h.z),u.push(_/r),u.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=r;_++){const v=(r+1)*p+_-1,d=(r+1)*(p-1)+_-1,l=(r+1)*(p-1)+_,S=(r+1)*p+_;a.push(v,d,S),a.push(d,l,S)}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class du extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ee extends Qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class pu extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class mu extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class us extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class gu extends us{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Bs=new _e,Lo=new V,Uo=new V;class Ja{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qa,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Lo.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lo),Uo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uo),e.updateMatrixWorld(),Bs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bs,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bs)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class _u extends Ja{constructor(){super(new Je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=as*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||r!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=r,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class vu extends us{constructor(t,e,n=0,r=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new _u}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Io=new _e,ur=new V,zs=new V;class xu extends Ja{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $t(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ur.setFromMatrixPosition(t.matrixWorld),n.position.copy(ur),zs.copy(n.position),zs.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(zs),n.updateMatrixWorld(),r.makeTranslation(-ur.x,-ur.y,-ur.z),Io.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Io,n.coordinateSystem,n.reversedDepth)}}class Mn extends us{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new xu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Qa extends kl{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Mu extends Ja{constructor(){super(new Qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Su extends us{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Mu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class yu extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Eu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function No(i,t,e,n){const r=bu(n);switch(e){case wl:return i*t;case ka:return i*t/r.components*r.byteLength;case Va:return i*t/r.components*r.byteLength;case Rl:return i*t*2/r.components*r.byteLength;case Ha:return i*t*2/r.components*r.byteLength;case Al:return i*t*3/r.components*r.byteLength;case gn:return i*t*4/r.components*r.byteLength;case Ga:return i*t*4/r.components*r.byteLength;case Kr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $r:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case la:case ua:return Math.max(i,16)*Math.max(t,8)/4;case oa:case ca:return Math.max(i,8)*Math.max(t,8)/2;case ha:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ya:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Aa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jr:case Ra:case Ca:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cl:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Da:case La:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bu(i){switch(i){case Cn:case El:return{byteLength:1,components:1};case dr:case bl:case kn:return{byteLength:2,components:1};case Ba:case za:return{byteLength:2,components:4};case gi:case Oa:case Tn:return{byteLength:4,components:1};case Tl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Na}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Na);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Gl(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Tu(i){const t=new WeakMap;function e(o,c){const u=o.array,f=o.usage,m=u.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,u,f),o.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,c,u){const f=c.array,m=c.updateRanges;if(i.bindBuffer(u,o),m.length===0)i.bufferSubData(u,0,f);else{m.sort((p,_)=>p.start-_.start);let h=0;for(let p=1;p<m.length;p++){const _=m[h],v=m[p];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++h,m[h]=v)}m.length=h+1;for(let p=0,_=m.length;p<_;p++){const v=m[p];i.bufferSubData(u,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=t.get(o);if(u===void 0)t.set(o,e(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,c),u.version=o.version}}return{get:r,remove:s,update:a}}var wu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Au=`#ifdef USE_ALPHAHASH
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
#endif`,Ru=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Du=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lu=`#ifdef USE_AOMAP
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
#endif`,Uu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iu=`#ifdef USE_BATCHING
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
#endif`,Nu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ou=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zu=`#ifdef USE_IRIDESCENCE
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
#endif`,ku=`#ifdef USE_BUMPMAP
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
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ju=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,$u=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zu=`vec3 transformedNormal = objectNormal;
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
#endif`,Ju=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,th=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nh="gl_FragColor = linearToOutputTexel( gl_FragColor );",ih=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rh=`#ifdef USE_ENVMAP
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
#endif`,sh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ah=`#ifdef USE_ENVMAP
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
#endif`,oh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lh=`#ifdef USE_ENVMAP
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
#endif`,ch=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dh=`#ifdef USE_GRADIENTMAP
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
}`,ph=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_h=`uniform bool receiveShadow;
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
#endif`,vh=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,xh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eh=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,bh=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Th=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,wh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ah=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ch=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ph=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ih=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nh=`#if defined( USE_POINTS_UV )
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
#endif`,Fh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Oh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vh=`#ifdef USE_MORPHTARGETS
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
#endif`,Hh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kh=`#ifdef USE_NORMALMAP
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
#endif`,jh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$h=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ef=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,af=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,of=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,cf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hf=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,ff=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,df=`#ifdef USE_SKINNING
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
#endif`,pf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mf=`#ifdef USE_SKINNING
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
#endif`,gf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_f=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mf=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sf=`#ifdef USE_TRANSMISSION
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
#endif`,yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Af=`uniform sampler2D t2D;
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
}`,Rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Df=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lf=`#include <common>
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
}`,Uf=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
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
}`,If=`#define DISTANCE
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
}`,Nf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,Ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Of=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bf=`uniform float scale;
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
}`,zf=`uniform vec3 diffuse;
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
}`,kf=`#include <common>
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
}`,Vf=`uniform vec3 diffuse;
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
}`,Hf=`#define LAMBERT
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
}`,Gf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Wf=`#define MATCAP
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
}`,Xf=`#define MATCAP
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
}`,qf=`#define NORMAL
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
}`,Yf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Kf=`#define PHONG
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
}`,jf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$f=`#define STANDARD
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
}`,Zf=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Jf=`#define TOON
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
}`,Qf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,td=`uniform float size;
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
}`,ed=`uniform vec3 diffuse;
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
}`,nd=`#include <common>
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
}`,id=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,rd=`uniform float rotation;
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
}`,sd=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:wu,alphahash_pars_fragment:Au,alphamap_fragment:Ru,alphamap_pars_fragment:Cu,alphatest_fragment:Pu,alphatest_pars_fragment:Du,aomap_fragment:Lu,aomap_pars_fragment:Uu,batching_pars_vertex:Iu,batching_vertex:Nu,begin_vertex:Fu,beginnormal_vertex:Ou,bsdfs:Bu,iridescence_fragment:zu,bumpmap_pars_fragment:ku,clipping_planes_fragment:Vu,clipping_planes_pars_fragment:Hu,clipping_planes_pars_vertex:Gu,clipping_planes_vertex:Wu,color_fragment:Xu,color_pars_fragment:qu,color_pars_vertex:Yu,color_vertex:Ku,common:ju,cube_uv_reflection_fragment:$u,defaultnormal_vertex:Zu,displacementmap_pars_vertex:Ju,displacementmap_vertex:Qu,emissivemap_fragment:th,emissivemap_pars_fragment:eh,colorspace_fragment:nh,colorspace_pars_fragment:ih,envmap_fragment:rh,envmap_common_pars_fragment:sh,envmap_pars_fragment:ah,envmap_pars_vertex:oh,envmap_physical_pars_fragment:vh,envmap_vertex:lh,fog_vertex:ch,fog_pars_vertex:uh,fog_fragment:hh,fog_pars_fragment:fh,gradientmap_pars_fragment:dh,lightmap_pars_fragment:ph,lights_lambert_fragment:mh,lights_lambert_pars_fragment:gh,lights_pars_begin:_h,lights_toon_fragment:xh,lights_toon_pars_fragment:Mh,lights_phong_fragment:Sh,lights_phong_pars_fragment:yh,lights_physical_fragment:Eh,lights_physical_pars_fragment:bh,lights_fragment_begin:Th,lights_fragment_maps:wh,lights_fragment_end:Ah,logdepthbuf_fragment:Rh,logdepthbuf_pars_fragment:Ch,logdepthbuf_pars_vertex:Ph,logdepthbuf_vertex:Dh,map_fragment:Lh,map_pars_fragment:Uh,map_particle_fragment:Ih,map_particle_pars_fragment:Nh,metalnessmap_fragment:Fh,metalnessmap_pars_fragment:Oh,morphinstance_vertex:Bh,morphcolor_vertex:zh,morphnormal_vertex:kh,morphtarget_pars_vertex:Vh,morphtarget_vertex:Hh,normal_fragment_begin:Gh,normal_fragment_maps:Wh,normal_pars_fragment:Xh,normal_pars_vertex:qh,normal_vertex:Yh,normalmap_pars_fragment:Kh,clearcoat_normal_fragment_begin:jh,clearcoat_normal_fragment_maps:$h,clearcoat_pars_fragment:Zh,iridescence_pars_fragment:Jh,opaque_fragment:Qh,packing:tf,premultiplied_alpha_fragment:ef,project_vertex:nf,dithering_fragment:rf,dithering_pars_fragment:sf,roughnessmap_fragment:af,roughnessmap_pars_fragment:of,shadowmap_pars_fragment:lf,shadowmap_pars_vertex:cf,shadowmap_vertex:uf,shadowmask_pars_fragment:hf,skinbase_vertex:ff,skinning_pars_vertex:df,skinning_vertex:pf,skinnormal_vertex:mf,specularmap_fragment:gf,specularmap_pars_fragment:_f,tonemapping_fragment:vf,tonemapping_pars_fragment:xf,transmission_fragment:Mf,transmission_pars_fragment:Sf,uv_pars_fragment:yf,uv_pars_vertex:Ef,uv_vertex:bf,worldpos_vertex:Tf,background_vert:wf,background_frag:Af,backgroundCube_vert:Rf,backgroundCube_frag:Cf,cube_vert:Pf,cube_frag:Df,depth_vert:Lf,depth_frag:Uf,distanceRGBA_vert:If,distanceRGBA_frag:Nf,equirect_vert:Ff,equirect_frag:Of,linedashed_vert:Bf,linedashed_frag:zf,meshbasic_vert:kf,meshbasic_frag:Vf,meshlambert_vert:Hf,meshlambert_frag:Gf,meshmatcap_vert:Wf,meshmatcap_frag:Xf,meshnormal_vert:qf,meshnormal_frag:Yf,meshphong_vert:Kf,meshphong_frag:jf,meshphysical_vert:$f,meshphysical_frag:Zf,meshtoon_vert:Jf,meshtoon_frag:Qf,points_vert:td,points_frag:ed,shadow_vert:nd,shadow_frag:id,sprite_vert:rd,sprite_frag:sd},Rt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},En={basic:{uniforms:qe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:qe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new jt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:qe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:qe([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:qe([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new jt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:qe([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:qe([Rt.points,Rt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:qe([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:qe([Rt.common,Rt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:qe([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:qe([Rt.sprite,Rt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:qe([Rt.common,Rt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:qe([Rt.lights,Rt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};En.physical={uniforms:qe([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Hr={r:0,b:0,g:0},ai=new yn,ad=new _e;function od(i,t,e,n,r,s,a){const o=new jt(0);let c=s===!0?0:1,u,f,m=null,h=0,p=null;function _(y){let g=y.isScene===!0?y.background:null;return g&&g.isTexture&&(g=(y.backgroundBlurriness>0?e:t).get(g)),g}function v(y){let g=!1;const b=_(y);b===null?l(o,c):b&&b.isColor&&(l(b,1),g=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(y,g){const b=_(g);b&&(b.isCubeTexture||b.mapping===ls)?(f===void 0&&(f=new ge(new Mi(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:Ki(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),ai.copy(g.backgroundRotation),ai.x*=-1,ai.y*=-1,ai.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),f.material.uniforms.envMap.value=b,f.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(ad.makeRotationFromEuler(ai)),f.material.toneMapped=ce.getTransfer(b.colorSpace)!==de,(m!==b||h!==b.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,m=b,h=b.version,p=i.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):b&&b.isTexture&&(u===void 0&&(u=new ge(new xn(2,2),new we({name:"BackgroundMaterial",uniforms:Ki(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=b,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.toneMapped=ce.getTransfer(b.colorSpace)!==de,b.matrixAutoUpdate===!0&&b.updateMatrix(),u.material.uniforms.uvTransform.value.copy(b.matrix),(m!==b||h!==b.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,m=b,h=b.version,p=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function l(y,g){y.getRGB(Hr,zl(i)),n.buffers.color.setClear(Hr.r,Hr.g,Hr.b,g,a)}function S(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,g=1){o.set(y),c=g,l(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,l(o,c)},render:v,addToRenderList:d,dispose:S}}function ld(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,a=!1;function o(M,R,H,q,I){let N=!1;const U=m(q,H,R);s!==U&&(s=U,u(s.object)),N=p(M,q,H,I),N&&_(M,q,H,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,g(M,R,H,q),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return i.createVertexArray()}function u(M){return i.bindVertexArray(M)}function f(M){return i.deleteVertexArray(M)}function m(M,R,H){const q=H.wireframe===!0;let I=n[M.id];I===void 0&&(I={},n[M.id]=I);let N=I[R.id];N===void 0&&(N={},I[R.id]=N);let U=N[q];return U===void 0&&(U=h(c()),N[q]=U),U}function h(M){const R=[],H=[],q=[];for(let I=0;I<e;I++)R[I]=0,H[I]=0,q[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:H,attributeDivisors:q,object:M,attributes:{},index:null}}function p(M,R,H,q){const I=s.attributes,N=R.attributes;let U=0;const O=H.getAttributes();for(const F in O)if(O[F].location>=0){const at=I[F];let nt=N[F];if(nt===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor)),at===void 0||at.attribute!==nt||nt&&at.data!==nt.data)return!0;U++}return s.attributesNum!==U||s.index!==q}function _(M,R,H,q){const I={},N=R.attributes;let U=0;const O=H.getAttributes();for(const F in O)if(O[F].location>=0){let at=N[F];at===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(at=M.instanceColor));const nt={};nt.attribute=at,at&&at.data&&(nt.data=at.data),I[F]=nt,U++}s.attributes=I,s.attributesNum=U,s.index=q}function v(){const M=s.newAttributes;for(let R=0,H=M.length;R<H;R++)M[R]=0}function d(M){l(M,0)}function l(M,R){const H=s.newAttributes,q=s.enabledAttributes,I=s.attributeDivisors;H[M]=1,q[M]===0&&(i.enableVertexAttribArray(M),q[M]=1),I[M]!==R&&(i.vertexAttribDivisor(M,R),I[M]=R)}function S(){const M=s.newAttributes,R=s.enabledAttributes;for(let H=0,q=R.length;H<q;H++)R[H]!==M[H]&&(i.disableVertexAttribArray(H),R[H]=0)}function y(M,R,H,q,I,N,U){U===!0?i.vertexAttribIPointer(M,R,H,I,N):i.vertexAttribPointer(M,R,H,q,I,N)}function g(M,R,H,q){v();const I=q.attributes,N=H.getAttributes(),U=R.defaultAttributeValues;for(const O in N){const F=N[O];if(F.location>=0){let Q=I[O];if(Q===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){const at=Q.normalized,nt=Q.itemSize,vt=t.get(Q);if(vt===void 0)continue;const Ht=vt.buffer,zt=vt.type,L=vt.bytesPerElement,G=zt===i.INT||zt===i.UNSIGNED_INT||Q.gpuType===Oa;if(Q.isInterleavedBufferAttribute){const j=Q.data,xt=j.stride,Et=Q.offset;if(j.isInstancedInterleavedBuffer){for(let Vt=0;Vt<F.locationSize;Vt++)l(F.location+Vt,j.meshPerAttribute);M.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Vt=0;Vt<F.locationSize;Vt++)d(F.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let Vt=0;Vt<F.locationSize;Vt++)y(F.location+Vt,nt/F.locationSize,zt,at,xt*L,(Et+nt/F.locationSize*Vt)*L,G)}else{if(Q.isInstancedBufferAttribute){for(let j=0;j<F.locationSize;j++)l(F.location+j,Q.meshPerAttribute);M.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let j=0;j<F.locationSize;j++)d(F.location+j);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let j=0;j<F.locationSize;j++)y(F.location+j,nt/F.locationSize,zt,at,nt*L,nt/F.locationSize*j*L,G)}}else if(U!==void 0){const at=U[O];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(F.location,at);break;case 3:i.vertexAttrib3fv(F.location,at);break;case 4:i.vertexAttrib4fv(F.location,at);break;default:i.vertexAttrib1fv(F.location,at)}}}}S()}function b(){D();for(const M in n){const R=n[M];for(const H in R){const q=R[H];for(const I in q)f(q[I].object),delete q[I];delete R[H]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const H in R){const q=R[H];for(const I in q)f(q[I].object),delete q[I];delete R[H]}delete n[M.id]}function P(M){for(const R in n){const H=n[R];if(H[M.id]===void 0)continue;const q=H[M.id];for(const I in q)f(q[I].object),delete q[I];delete H[M.id]}}function D(){E(),a=!0,s!==r&&(s=r,u(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:d,disableUnusedAttributes:S}}function cd(i,t,e){let n;function r(u){n=u}function s(u,f){i.drawArrays(n,u,f),e.update(f,n,1)}function a(u,f,m){m!==0&&(i.drawArraysInstanced(n,u,f,m),e.update(f,n,m))}function o(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,f,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_];e.update(p,n,1)}function c(u,f,m,h){if(m===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<u.length;_++)a(u[_],f[_],h[_]);else{p.multiDrawArraysInstancedWEBGL(n,u,0,f,0,h,0,m);let _=0;for(let v=0;v<m;v++)_+=f[v]*h[v];e.update(_,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ud(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(P){return!(P!==gn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const D=P===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Cn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Tn&&!D)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const f=c(u);f!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const m=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),l=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=_>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:m,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:d,maxAttributes:l,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:g,vertexTextures:b,maxSamples:w}}function hd(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new li,o=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){const p=m.length!==0||h||n!==0||r;return r=h,n=m.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,h){e=f(m,h,0)},this.setState=function(m,h,p){const _=m.clippingPlanes,v=m.clipIntersection,d=m.clipShadows,l=i.get(m);if(!r||_===null||_.length===0||s&&!d)s?f(null):u();else{const S=s?0:n,y=S*4;let g=l.clippingState||null;c.value=g,g=f(_,h,y,p);for(let b=0;b!==y;++b)g[b]=e[b];l.clippingState=g,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(m,h,p,_){const v=m!==null?m.length:0;let d=null;if(v!==0){if(d=c.value,_!==!0||d===null){const l=p+v*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(d===null||d.length<l)&&(d=new Float32Array(l));for(let y=0,g=p;y!==v;++y,g+=4)a.copy(m[y]).applyMatrix4(S,o),a.normal.toArray(d,g),d[g+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}function fd(i){let t=new WeakMap;function e(a,o){return o===ra?a.mapping=Xi:o===sa&&(a.mapping=qi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ra||o===sa)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const u=new nu(c.height);return u.fromEquirectangularTexture(i,a),t.set(a,u),a.addEventListener("dispose",r),e(u.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const zi=4,Fo=[.125,.215,.35,.446,.526,.582],fi=20,ks=new Qa,Oo=new jt;let Vs=null,Hs=0,Gs=0,Ws=!1;const ci=(1+Math.sqrt(5))/2,Ni=1/ci,Bo=[new V(-ci,Ni,0),new V(ci,Ni,0),new V(-Ni,0,ci),new V(Ni,0,ci),new V(0,ci,-Ni),new V(0,ci,Ni),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],dd=new V;class zo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:a=256,position:o=dd}=s;Vs=this._renderer.getRenderTarget(),Hs=this._renderer.getActiveCubeFace(),Gs=this._renderer.getActiveMipmapLevel(),Ws=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ho(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vs,Hs,Gs),this._renderer.xr.enabled=Ws,t.scissorTest=!1,Gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xi||t.mapping===qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vs=this._renderer.getRenderTarget(),Hs=this._renderer.getActiveCubeFace(),Gs=this._renderer.getActiveMipmapLevel(),Ws=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:kn,format:gn,colorSpace:Yi,depthBuffer:!1},r=ko(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ko(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pd(s)),this._blurMaterial=md(s,t,e)}return r}_compileMaterial(t){const e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,ks)}_sceneToCubeUV(t,e,n,r,s){const c=new Je(90,1,e,n),u=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],m=this._renderer,h=m.autoClear,p=m.toneMapping;m.getClearColor(Oo),m.toneMapping=Qn,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(r),m.clearDepth(),m.setRenderTarget(null));const v=new vn({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),d=new ge(new Mi,v);let l=!1;const S=t.background;S?S.isColor&&(v.color.copy(S),t.background=null,l=!0):(v.color.copy(Oo),l=!0);for(let y=0;y<6;y++){const g=y%3;g===0?(c.up.set(0,u[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[y],s.y,s.z)):g===1?(c.up.set(0,0,u[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[y],s.z)):(c.up.set(0,u[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[y]));const b=this._cubeSize;Gr(r,g*b,y>2?b:0,b,b),m.setRenderTarget(r),l&&m.render(d,c),m.render(t,c)}d.geometry.dispose(),d.material.dispose(),m.toneMapping=p,m.autoClear=h,t.background=S}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Xi||t.mapping===qi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ho()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vo());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new ge(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const c=this._cubeSize;Gr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,ks)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Bo[(r-s-1)%Bo.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const c=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,m=new ge(this._lodPlanes[r],u),h=u.uniforms,p=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*fi-1),v=s/_,d=isFinite(s)?1+Math.floor(f*v):fi;d>fi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${fi}`);const l=[];let S=0;for(let P=0;P<fi;++P){const D=P/v,E=Math.exp(-D*D/2);l.push(E),P===0?S+=E:P<d&&(S+=2*E)}for(let P=0;P<l.length;P++)l[P]=l[P]/S;h.envMap.value=t.texture,h.samples.value=d,h.weights.value=l,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:y}=this;h.dTheta.value=_,h.mipInt.value=y-n;const g=this._sizeLods[r],b=3*g*(r>y-zi?r-y+zi:0),w=4*(this._cubeSize-g);Gr(e,b,w,3*g,2*g),c.setRenderTarget(e),c.render(m,ks)}}function pd(i){const t=[],e=[],n=[];let r=i;const s=i-zi+1+Fo.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let c=1/o;a>i-zi?c=Fo[a-i+zi-1]:a===0&&(c=0),n.push(c);const u=1/(o-2),f=-u,m=1+u,h=[f,f,m,f,m,m,f,f,m,m,f,m],p=6,_=6,v=3,d=2,l=1,S=new Float32Array(v*_*p),y=new Float32Array(d*_*p),g=new Float32Array(l*_*p);for(let w=0;w<p;w++){const P=w%3*2/3-1,D=w>2?0:-1,E=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];S.set(E,v*_*w),y.set(h,d*_*w);const M=[w,w,w,w,w,w];g.set(M,l*_*w)}const b=new Ie;b.setAttribute("position",new sn(S,v)),b.setAttribute("uv",new sn(y,d)),b.setAttribute("faceIndex",new sn(g,l)),t.push(b),r>zi&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ko(i,t,e){const n=new _n(i,t,e);return n.texture.mapping=ls,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gr(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function md(i,t,e){const n=new Float32Array(fi),r=new V(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:to(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Vo(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:to(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Ho(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:to(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function to(){return`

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
	`}function gd(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,u=c===ra||c===sa,f=c===Xi||c===qi;if(u||f){let m=t.get(o);const h=m!==void 0?m.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new zo(i)),m=u?e.fromEquirectangular(o,m):e.fromCubemap(o,m),m.texture.pmremVersion=o.pmremVersion,t.set(o,m),m.texture;if(m!==void 0)return m.texture;{const p=o.image;return u&&p&&p.height>0||f&&p&&r(p)?(e===null&&(e=new zo(i)),m=u?e.fromEquirectangular(o):e.fromCubemap(o),m.texture.pmremVersion=o.pmremVersion,t.set(o,m),o.addEventListener("dispose",s),m.texture):null}}}return o}function r(o){let c=0;const u=6;for(let f=0;f<u;f++)o[f]!==void 0&&c++;return c===u}function s(o){const c=o.target;c.removeEventListener("dispose",s);const u=t.get(c);u!==void 0&&(t.delete(c),u.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function _d(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&Vi("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function vd(i,t,e,n){const r={},s=new WeakMap;function a(m){const h=m.target;h.index!==null&&t.remove(h.index);for(const _ in h.attributes)t.remove(h.attributes[_]);h.removeEventListener("dispose",a),delete r[h.id];const p=s.get(h);p&&(t.remove(p),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(m,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,e.memory.geometries++),h}function c(m){const h=m.attributes;for(const p in h)t.update(h[p],i.ARRAY_BUFFER)}function u(m){const h=[],p=m.index,_=m.attributes.position;let v=0;if(p!==null){const S=p.array;v=p.version;for(let y=0,g=S.length;y<g;y+=3){const b=S[y+0],w=S[y+1],P=S[y+2];h.push(b,w,w,P,P,b)}}else if(_!==void 0){const S=_.array;v=_.version;for(let y=0,g=S.length/3-1;y<g;y+=3){const b=y+0,w=y+1,P=y+2;h.push(b,w,w,P,P,b)}}else return;const d=new(Ll(h)?Bl:Ol)(h,1);d.version=v;const l=s.get(m);l&&t.remove(l),s.set(m,d)}function f(m){const h=s.get(m);if(h){const p=m.index;p!==null&&h.version<p.version&&u(m)}else u(m);return s.get(m)}return{get:o,update:c,getWireframeAttribute:f}}function xd(i,t,e){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function c(h,p){i.drawElements(n,p,s,h*a),e.update(p,n,1)}function u(h,p,_){_!==0&&(i.drawElementsInstanced(n,p,s,h*a,_),e.update(p,n,_))}function f(h,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,h,0,_);let d=0;for(let l=0;l<_;l++)d+=p[l];e.update(d,n,1)}function m(h,p,_,v){if(_===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let l=0;l<h.length;l++)u(h[l]/a,p[l],v[l]);else{d.multiDrawElementsInstancedWEBGL(n,p,0,s,h,0,v,0,_);let l=0;for(let S=0;S<_;S++)l+=p[S]*v[S];e.update(l,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=m}function Md(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Sd(i,t,e){const n=new WeakMap,r=new pe;function s(a,o,c){const u=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=f!==void 0?f.length:0;let h=n.get(o);if(h===void 0||h.count!==m){let M=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var p=M;h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,l=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let g=0;_===!0&&(g=1),v===!0&&(g=2),d===!0&&(g=3);let b=o.attributes.position.count*g,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const P=new Float32Array(b*w*4*m),D=new Ul(P,b,w,m);D.type=Tn,D.needsUpdate=!0;const E=g*4;for(let R=0;R<m;R++){const H=l[R],q=S[R],I=y[R],N=b*w*4*R;for(let U=0;U<H.count;U++){const O=U*E;_===!0&&(r.fromBufferAttribute(H,U),P[N+O+0]=r.x,P[N+O+1]=r.y,P[N+O+2]=r.z,P[N+O+3]=0),v===!0&&(r.fromBufferAttribute(q,U),P[N+O+4]=r.x,P[N+O+5]=r.y,P[N+O+6]=r.z,P[N+O+7]=0),d===!0&&(r.fromBufferAttribute(I,U),P[N+O+8]=r.x,P[N+O+9]=r.y,P[N+O+10]=r.z,P[N+O+11]=I.itemSize===4?r.w:1)}}h={count:m,texture:D,size:new $t(b,w)},n.set(o,h),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let _=0;for(let d=0;d<u.length;d++)_+=u[d];const v=o.morphTargetsRelative?1:1-_;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function yd(i,t,e,n){let r=new WeakMap;function s(c){const u=n.render.frame,f=c.geometry,m=t.get(c,f);if(r.get(m)!==u&&(t.update(m),r.set(m,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return m}function a(){r=new WeakMap}function o(c){const u=c.target;u.removeEventListener("dispose",o),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:s,dispose:a}}const Wl=new Ve,Go=new Hl(1,1),Xl=new Ul,ql=new kc,Yl=new Vl,Wo=[],Xo=[],qo=new Float32Array(16),Yo=new Float32Array(9),Ko=new Float32Array(4);function tr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Wo[r];if(s===void 0&&(s=new Float32Array(r),Wo[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hs(i,t){let e=Xo[t];e===void 0&&(e=new Int32Array(t),Xo[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ed(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function Td(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function wd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function Ad(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Ko.set(n),i.uniformMatrix2fv(this.addr,!1,Ko),Ce(e,n)}}function Rd(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Yo.set(n),i.uniformMatrix3fv(this.addr,!1,Yo),Ce(e,n)}}function Cd(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;qo.set(n),i.uniformMatrix4fv(this.addr,!1,qo),Ce(e,n)}}function Pd(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Dd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function Ld(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function Ud(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function Id(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Nd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function Fd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function Od(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function Bd(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Go.compareFunction=Dl,s=Go):s=Wl,e.setTexture2D(t||s,r)}function zd(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||ql,r)}function kd(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Yl,r)}function Vd(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Xl,r)}function Hd(i){switch(i){case 5126:return Ed;case 35664:return bd;case 35665:return Td;case 35666:return wd;case 35674:return Ad;case 35675:return Rd;case 35676:return Cd;case 5124:case 35670:return Pd;case 35667:case 35671:return Dd;case 35668:case 35672:return Ld;case 35669:case 35673:return Ud;case 5125:return Id;case 36294:return Nd;case 36295:return Fd;case 36296:return Od;case 35678:case 36198:case 36298:case 36306:case 35682:return Bd;case 35679:case 36299:case 36307:return zd;case 35680:case 36300:case 36308:case 36293:return kd;case 36289:case 36303:case 36311:case 36292:return Vd}}function Gd(i,t){i.uniform1fv(this.addr,t)}function Wd(i,t){const e=tr(t,this.size,2);i.uniform2fv(this.addr,e)}function Xd(i,t){const e=tr(t,this.size,3);i.uniform3fv(this.addr,e)}function qd(i,t){const e=tr(t,this.size,4);i.uniform4fv(this.addr,e)}function Yd(i,t){const e=tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Kd(i,t){const e=tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jd(i,t){const e=tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $d(i,t){i.uniform1iv(this.addr,t)}function Zd(i,t){i.uniform2iv(this.addr,t)}function Jd(i,t){i.uniform3iv(this.addr,t)}function Qd(i,t){i.uniform4iv(this.addr,t)}function tp(i,t){i.uniform1uiv(this.addr,t)}function ep(i,t){i.uniform2uiv(this.addr,t)}function np(i,t){i.uniform3uiv(this.addr,t)}function ip(i,t){i.uniform4uiv(this.addr,t)}function rp(i,t,e){const n=this.cache,r=t.length,s=hs(e,r);Re(n,s)||(i.uniform1iv(this.addr,s),Ce(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Wl,s[a])}function sp(i,t,e){const n=this.cache,r=t.length,s=hs(e,r);Re(n,s)||(i.uniform1iv(this.addr,s),Ce(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||ql,s[a])}function ap(i,t,e){const n=this.cache,r=t.length,s=hs(e,r);Re(n,s)||(i.uniform1iv(this.addr,s),Ce(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Yl,s[a])}function op(i,t,e){const n=this.cache,r=t.length,s=hs(e,r);Re(n,s)||(i.uniform1iv(this.addr,s),Ce(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Xl,s[a])}function lp(i){switch(i){case 5126:return Gd;case 35664:return Wd;case 35665:return Xd;case 35666:return qd;case 35674:return Yd;case 35675:return Kd;case 35676:return jd;case 5124:case 35670:return $d;case 35667:case 35671:return Zd;case 35668:case 35672:return Jd;case 35669:case 35673:return Qd;case 5125:return tp;case 36294:return ep;case 36295:return np;case 36296:return ip;case 35678:case 36198:case 36298:case 36306:case 35682:return rp;case 35679:case 36299:case 36307:return sp;case 35680:case 36300:case 36308:case 36293:return ap;case 36289:case 36303:case 36311:case 36292:return op}}class cp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Hd(e.type)}}class up{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lp(e.type)}}class hp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const Xs=/(\w+)(\])?(\[|\.)?/g;function jo(i,t){i.seq.push(t),i.map[t.id]=t}function fp(i,t,e){const n=i.name,r=n.length;for(Xs.lastIndex=0;;){const s=Xs.exec(n),a=Xs.lastIndex;let o=s[1];const c=s[2]==="]",u=s[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===r){jo(e,u===void 0?new cp(o,i,t):new up(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new hp(o),jo(e,m)),e=m}}}class Qr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);fp(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function $o(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const dp=37297;let pp=0;function mp(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Zo=new Qt;function gp(i){ce._getMatrix(Zo,ce.workingColorSpace,i);const t=`mat3( ${Zo.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case rs:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jo(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+mp(i.getShaderSource(t),o)}else return s}function _p(i,t){const e=gp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function vp(i,t){let e;switch(t){case gl:e="Linear";break;case _l:e="Reinhard";break;case vl:e="Cineon";break;case Fa:e="ACESFilmic";break;case Ml:e="AgX";break;case Sl:e="Neutral";break;case xl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wr=new V;function xp(){ce.getLuminanceCoefficients(Wr);const i=Wr.x.toFixed(4),t=Wr.y.toFixed(4),e=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function Sp(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yp(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function hr(i){return i!==""}function Qo(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ep=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ia(i){return i.replace(Ep,Tp)}const bp=new Map;function Tp(i,t){let e=te[t];if(e===void 0){const n=bp.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ia(e)}const wp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function el(i){return i.replace(wp,Ap)}function Ap(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function nl(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Rp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===pl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function Cp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xi:case qi:t="ENVMAP_TYPE_CUBE";break;case ls:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Pp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qi:t="ENVMAP_MODE_REFRACTION";break}return t}function Dp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ml:t="ENVMAP_BLENDING_MULTIPLY";break;case xc:t="ENVMAP_BLENDING_MIX";break;case Mc:t="ENVMAP_BLENDING_ADD";break}return t}function Lp(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Up(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Rp(e),u=Cp(e),f=Pp(e),m=Dp(e),h=Lp(e),p=Mp(e),_=Sp(s),v=r.createProgram();let d,l,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(hr).join(`
`),d.length>0&&(d+=`
`),l=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(hr).join(`
`),l.length>0&&(l+=`
`)):(d=[nl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),l=[nl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?te.tonemapping_pars_fragment:"",e.toneMapping!==Qn?vp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,_p("linearToOutputTexel",e.outputColorSpace),xp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),a=Ia(a),a=Qo(a,e),a=tl(a,e),o=Ia(o),o=Qo(o,e),o=tl(o,e),a=el(a),o=el(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,l=["#define varying in",e.glslVersion===lo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);const y=S+d+a,g=S+l+o,b=$o(r,r.VERTEX_SHADER,y),w=$o(r,r.FRAGMENT_SHADER,g);r.attachShader(v,b),r.attachShader(v,w),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function P(R){if(i.debug.checkShaderErrors){const H=r.getProgramInfoLog(v)||"",q=r.getShaderInfoLog(b)||"",I=r.getShaderInfoLog(w)||"",N=H.trim(),U=q.trim(),O=I.trim();let F=!0,Q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,b,w);else{const at=Jo(r,b,"vertex"),nt=Jo(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+at+`
`+nt)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||O==="")&&(Q=!1);Q&&(R.diagnostics={runnable:F,programLog:N,vertexShader:{log:U,prefix:d},fragmentShader:{log:O,prefix:l}})}r.deleteShader(b),r.deleteShader(w),D=new Qr(r,v),E=yp(r,v)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,dp)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pp++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=w,this}let Ip=0;class Np{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Fp(t),e.set(t,n)),n}}class Fp{constructor(t){this.id=Ip++,this.code=t,this.usedTimes=0}}function Op(i,t,e,n,r,s,a){const o=new Nl,c=new Np,u=new Set,f=[],m=r.logarithmicDepthBuffer,h=r.vertexTextures;let p=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return u.add(E),E===0?"uv":`uv${E}`}function d(E,M,R,H,q){const I=H.fog,N=q.geometry,U=E.isMeshStandardMaterial?H.environment:null,O=(E.isMeshStandardMaterial?e:t).get(E.envMap||U),F=O&&O.mapping===ls?O.image.height:null,Q=_[E.type];E.precision!==null&&(p=r.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const at=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,nt=at!==void 0?at.length:0;let vt=0;N.morphAttributes.position!==void 0&&(vt=1),N.morphAttributes.normal!==void 0&&(vt=2),N.morphAttributes.color!==void 0&&(vt=3);let Ht,zt,L,G;if(Q){const ie=En[Q];Ht=ie.vertexShader,zt=ie.fragmentShader}else Ht=E.vertexShader,zt=E.fragmentShader,c.update(E),L=c.getVertexShaderID(E),G=c.getFragmentShaderID(E);const j=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Et=q.isInstancedMesh===!0,Vt=q.isBatchedMesh===!0,se=!!E.map,tt=!!E.matcap,A=!!O,_t=!!E.aoMap,$=!!E.lightMap,mt=!!E.bumpMap,st=!!E.normalMap,Pt=!!E.displacementMap,lt=!!E.emissiveMap,rt=!!E.metalnessMap,Nt=!!E.roughnessMap,It=E.anisotropy>0,C=E.clearcoat>0,x=E.dispersion>0,z=E.iridescence>0,Y=E.sheen>0,et=E.transmission>0,K=It&&!!E.anisotropyMap,Mt=C&&!!E.clearcoatMap,ot=C&&!!E.clearcoatNormalMap,bt=C&&!!E.clearcoatRoughnessMap,Ct=z&&!!E.iridescenceMap,ht=z&&!!E.iridescenceThicknessMap,St=Y&&!!E.sheenColorMap,Bt=Y&&!!E.sheenRoughnessMap,Ut=!!E.specularMap,yt=!!E.specularColorMap,Ot=!!E.specularIntensityMap,B=et&&!!E.transmissionMap,pt=et&&!!E.thicknessMap,gt=!!E.gradientMap,Tt=!!E.alphaMap,ft=E.alphaTest>0,it=!!E.alphaHash,At=!!E.extensions;let qt=Qn;E.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(qt=i.toneMapping);const ne={shaderID:Q,shaderType:E.type,shaderName:E.name,vertexShader:Ht,fragmentShader:zt,defines:E.defines,customVertexShaderID:L,customFragmentShaderID:G,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Vt,batchingColor:Vt&&q._colorsTexture!==null,instancing:Et,instancingColor:Et&&q.instanceColor!==null,instancingMorph:Et&&q.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Yi,alphaToCoverage:!!E.alphaToCoverage,map:se,matcap:tt,envMap:A,envMapMode:A&&O.mapping,envMapCubeUVHeight:F,aoMap:_t,lightMap:$,bumpMap:mt,normalMap:st,displacementMap:h&&Pt,emissiveMap:lt,normalMapObjectSpace:st&&E.normalMapType===bc,normalMapTangentSpace:st&&E.normalMapType===Pl,metalnessMap:rt,roughnessMap:Nt,anisotropy:It,anisotropyMap:K,clearcoat:C,clearcoatMap:Mt,clearcoatNormalMap:ot,clearcoatRoughnessMap:bt,dispersion:x,iridescence:z,iridescenceMap:Ct,iridescenceThicknessMap:ht,sheen:Y,sheenColorMap:St,sheenRoughnessMap:Bt,specularMap:Ut,specularColorMap:yt,specularIntensityMap:Ot,transmission:et,transmissionMap:B,thicknessMap:pt,gradientMap:gt,opaque:E.transparent===!1&&E.blending===ki&&E.alphaToCoverage===!1,alphaMap:Tt,alphaTest:ft,alphaHash:it,combine:E.combine,mapUv:se&&v(E.map.channel),aoMapUv:_t&&v(E.aoMap.channel),lightMapUv:$&&v(E.lightMap.channel),bumpMapUv:mt&&v(E.bumpMap.channel),normalMapUv:st&&v(E.normalMap.channel),displacementMapUv:Pt&&v(E.displacementMap.channel),emissiveMapUv:lt&&v(E.emissiveMap.channel),metalnessMapUv:rt&&v(E.metalnessMap.channel),roughnessMapUv:Nt&&v(E.roughnessMap.channel),anisotropyMapUv:K&&v(E.anisotropyMap.channel),clearcoatMapUv:Mt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:ot&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:St&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&v(E.sheenRoughnessMap.channel),specularMapUv:Ut&&v(E.specularMap.channel),specularColorMapUv:yt&&v(E.specularColorMap.channel),specularIntensityMapUv:Ot&&v(E.specularIntensityMap.channel),transmissionMapUv:B&&v(E.transmissionMap.channel),thicknessMapUv:pt&&v(E.thicknessMap.channel),alphaMapUv:Tt&&v(E.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(st||It),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!N.attributes.uv&&(se||Tt),fog:!!I,useFog:E.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:xt,skinning:q.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:vt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:qt,decodeVideoTexture:se&&E.map.isVideoTexture===!0&&ce.getTransfer(E.map.colorSpace)===de,decodeVideoTextureEmissive:lt&&E.emissiveMap.isVideoTexture===!0&&ce.getTransfer(E.emissiveMap.colorSpace)===de,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Qe,flipSided:E.side===Ye,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:At&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&E.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ne.vertexUv1s=u.has(1),ne.vertexUv2s=u.has(2),ne.vertexUv3s=u.has(3),u.clear(),ne}function l(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const R in E.defines)M.push(R),M.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(S(M,E),y(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function S(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function y(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function g(E){const M=_[E.type];let R;if(M){const H=En[M];R=_r.clone(H.uniforms)}else R=E.uniforms;return R}function b(E,M){let R;for(let H=0,q=f.length;H<q;H++){const I=f[H];if(I.cacheKey===M){R=I,++R.usedTimes;break}}return R===void 0&&(R=new Up(i,M,E,s),f.push(R)),R}function w(E){if(--E.usedTimes===0){const M=f.indexOf(E);f[M]=f[f.length-1],f.pop(),E.destroy()}}function P(E){c.remove(E)}function D(){c.dispose()}return{getParameters:d,getProgramCacheKey:l,getUniforms:g,acquireProgram:b,releaseProgram:w,releaseShaderCache:P,programs:f,dispose:D}}function Bp(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function zp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function il(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rl(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(m,h,p,_,v,d){let l=i[t];return l===void 0?(l={id:m.id,object:m,geometry:h,material:p,groupOrder:_,renderOrder:m.renderOrder,z:v,group:d},i[t]=l):(l.id=m.id,l.object=m,l.geometry=h,l.material=p,l.groupOrder=_,l.renderOrder=m.renderOrder,l.z=v,l.group=d),t++,l}function o(m,h,p,_,v,d){const l=a(m,h,p,_,v,d);p.transmission>0?n.push(l):p.transparent===!0?r.push(l):e.push(l)}function c(m,h,p,_,v,d){const l=a(m,h,p,_,v,d);p.transmission>0?n.unshift(l):p.transparent===!0?r.unshift(l):e.unshift(l)}function u(m,h){e.length>1&&e.sort(m||zp),n.length>1&&n.sort(h||il),r.length>1&&r.sort(h||il)}function f(){for(let m=t,h=i.length;m<h;m++){const p=i[m];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:f,sort:u}}function kp(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new rl,i.set(n,[a])):r>=s.length?(a=new rl,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Vp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new jt};break;case"SpotLight":e={position:new V,direction:new V,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Hp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Gp=0;function Wp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Xp(i){const t=new Vp,e=Hp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new V);const r=new V,s=new _e,a=new _e;function o(u){let f=0,m=0,h=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,_=0,v=0,d=0,l=0,S=0,y=0,g=0,b=0,w=0,P=0;u.sort(Wp);for(let E=0,M=u.length;E<M;E++){const R=u[E],H=R.color,q=R.intensity,I=R.distance,N=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=H.r*q,m+=H.g*q,h+=H.b*q;else if(R.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(R.sh.coefficients[U],q);P++}else if(R.isDirectionalLight){const U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const O=R.shadow,F=e.get(R);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=R.shadow.matrix,S++}n.directional[p]=U,p++}else if(R.isSpotLight){const U=t.get(R);U.position.setFromMatrixPosition(R.matrixWorld),U.color.copy(H).multiplyScalar(q),U.distance=I,U.coneCos=Math.cos(R.angle),U.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),U.decay=R.decay,n.spot[v]=U;const O=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,O.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[v]=O.matrix,R.castShadow){const F=e.get(R);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=N,g++}v++}else if(R.isRectAreaLight){const U=t.get(R);U.color.copy(H).multiplyScalar(q),U.halfWidth.set(R.width*.5,0,0),U.halfHeight.set(0,R.height*.5,0),n.rectArea[d]=U,d++}else if(R.isPointLight){const U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),U.distance=R.distance,U.decay=R.decay,R.castShadow){const O=R.shadow,F=e.get(R);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,F.shadowCameraNear=O.camera.near,F.shadowCameraFar=O.camera.far,n.pointShadow[_]=F,n.pointShadowMap[_]=N,n.pointShadowMatrix[_]=R.shadow.matrix,y++}n.point[_]=U,_++}else if(R.isHemisphereLight){const U=t.get(R);U.skyColor.copy(R.color).multiplyScalar(q),U.groundColor.copy(R.groundColor).multiplyScalar(q),n.hemi[l]=U,l++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=h;const D=n.hash;(D.directionalLength!==p||D.pointLength!==_||D.spotLength!==v||D.rectAreaLength!==d||D.hemiLength!==l||D.numDirectionalShadows!==S||D.numPointShadows!==y||D.numSpotShadows!==g||D.numSpotMaps!==b||D.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=d,n.point.length=_,n.hemi.length=l,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=g+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=P,D.directionalLength=p,D.pointLength=_,D.spotLength=v,D.rectAreaLength=d,D.hemiLength=l,D.numDirectionalShadows=S,D.numPointShadows=y,D.numSpotShadows=g,D.numSpotMaps=b,D.numLightProbes=P,n.version=Gp++)}function c(u,f){let m=0,h=0,p=0,_=0,v=0;const d=f.matrixWorldInverse;for(let l=0,S=u.length;l<S;l++){const y=u[l];if(y.isDirectionalLight){const g=n.directional[m];g.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(d),m++}else if(y.isSpotLight){const g=n.spot[p];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(d),g.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(d),p++}else if(y.isRectAreaLight){const g=n.rectArea[_];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(d),a.identity(),s.copy(y.matrixWorld),s.premultiply(d),a.extractRotation(s),g.halfWidth.set(y.width*.5,0,0),g.halfHeight.set(0,y.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){const g=n.point[h];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(d),h++}else if(y.isHemisphereLight){const g=n.hemi[v];g.direction.setFromMatrixPosition(y.matrixWorld),g.direction.transformDirection(d),v++}}}return{setup:o,setupView:c,state:n}}function sl(i){const t=new Xp(i),e=[],n=[];function r(f){u.camera=f,e.length=0,n.length=0}function s(f){e.push(f)}function a(f){n.push(f)}function o(){t.setup(e)}function c(f){t.setupView(e,f)}const u={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function qp(i){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new sl(i),t.set(r,[o])):s>=a.length?(o=new sl(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Yp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function jp(i,t,e){let n=new qa;const r=new $t,s=new $t,a=new pe,o=new pu({depthPacking:Ec}),c=new mu,u={},f=e.maxTextureSize,m={[ti]:Ye,[Ye]:ti,[Qe]:Qe},h=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:Yp,fragmentShader:Kp}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const _=new Ie;_.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ge(_,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dl;let l=this.type;this.render=function(w,P,D){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;const E=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),H=i.state;H.setBlending(zn),H.buffers.depth.getReversed()?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const q=l!==On&&this.type===On,I=l===On&&this.type!==On;for(let N=0,U=w.length;N<U;N++){const O=w[N],F=O.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const Q=F.getFrameExtents();if(r.multiply(Q),s.copy(F.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/Q.x),r.x=s.x*Q.x,F.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/Q.y),r.y=s.y*Q.y,F.mapSize.y=s.y)),F.map===null||q===!0||I===!0){const nt=this.type!==On?{minFilter:rn,magFilter:rn}:{};F.map!==null&&F.map.dispose(),F.map=new _n(r.x,r.y,nt),F.map.texture.name=O.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const at=F.getViewportCount();for(let nt=0;nt<at;nt++){const vt=F.getViewport(nt);a.set(s.x*vt.x,s.y*vt.y,s.x*vt.z,s.y*vt.w),H.viewport(a),F.updateMatrices(O,nt),n=F.getFrustum(),g(P,D,F.camera,O,this.type)}F.isPointLightShadow!==!0&&this.type===On&&S(F,D),F.needsUpdate=!1}l=this.type,d.needsUpdate=!1,i.setRenderTarget(E,M,R)};function S(w,P){const D=t.update(v);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new _n(r.x,r.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(P,null,D,h,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(P,null,D,p,v,null)}function y(w,P,D,E){let M=null;const R=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)M=R;else if(M=D.isPointLight===!0?c:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const H=M.uuid,q=P.uuid;let I=u[H];I===void 0&&(I={},u[H]=I);let N=I[q];N===void 0&&(N=M.clone(),I[q]=N,P.addEventListener("dispose",b)),M=N}if(M.visible=P.visible,M.wireframe=P.wireframe,E===On?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:m[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const H=i.properties.get(M);H.light=D}return M}function g(w,P,D,E,M){if(w.visible===!1)return;if(w.layers.test(P.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===On)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);const q=t.update(w),I=w.material;if(Array.isArray(I)){const N=q.groups;for(let U=0,O=N.length;U<O;U++){const F=N[U],Q=I[F.materialIndex];if(Q&&Q.visible){const at=y(w,Q,E,M);w.onBeforeShadow(i,w,P,D,q,at,F),i.renderBufferDirect(D,null,q,at,w,F),w.onAfterShadow(i,w,P,D,q,at,F)}}}else if(I.visible){const N=y(w,I,E,M);w.onBeforeShadow(i,w,P,D,q,N,null),i.renderBufferDirect(D,null,q,N,w,null),w.onAfterShadow(i,w,P,D,q,N,null)}}const H=w.children;for(let q=0,I=H.length;q<I;q++)g(H[q],P,D,E,M)}function b(w){w.target.removeEventListener("dispose",b);for(const D in u){const E=u[D],M=w.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const $p={[Zs]:Js,[Qs]:na,[ta]:ia,[Wi]:ea,[Js]:Zs,[na]:Qs,[ia]:ta,[ea]:Wi};function Zp(i,t){function e(){let B=!1;const pt=new pe;let gt=null;const Tt=new pe(0,0,0,0);return{setMask:function(ft){gt!==ft&&!B&&(i.colorMask(ft,ft,ft,ft),gt=ft)},setLocked:function(ft){B=ft},setClear:function(ft,it,At,qt,ne){ne===!0&&(ft*=qt,it*=qt,At*=qt),pt.set(ft,it,At,qt),Tt.equals(pt)===!1&&(i.clearColor(ft,it,At,qt),Tt.copy(pt))},reset:function(){B=!1,gt=null,Tt.set(-1,0,0,0)}}}function n(){let B=!1,pt=!1,gt=null,Tt=null,ft=null;return{setReversed:function(it){if(pt!==it){const At=t.get("EXT_clip_control");it?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),pt=it;const qt=ft;ft=null,this.setClear(qt)}},getReversed:function(){return pt},setTest:function(it){it?j(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(it){gt!==it&&!B&&(i.depthMask(it),gt=it)},setFunc:function(it){if(pt&&(it=$p[it]),Tt!==it){switch(it){case Zs:i.depthFunc(i.NEVER);break;case Js:i.depthFunc(i.ALWAYS);break;case Qs:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case ta:i.depthFunc(i.EQUAL);break;case ea:i.depthFunc(i.GEQUAL);break;case na:i.depthFunc(i.GREATER);break;case ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=it}},setLocked:function(it){B=it},setClear:function(it){ft!==it&&(pt&&(it=1-it),i.clearDepth(it),ft=it)},reset:function(){B=!1,gt=null,Tt=null,ft=null,pt=!1}}}function r(){let B=!1,pt=null,gt=null,Tt=null,ft=null,it=null,At=null,qt=null,ne=null;return{setTest:function(ie){B||(ie?j(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(ie){pt!==ie&&!B&&(i.stencilMask(ie),pt=ie)},setFunc:function(ie,Pe,Fe){(gt!==ie||Tt!==Pe||ft!==Fe)&&(i.stencilFunc(ie,Pe,Fe),gt=ie,Tt=Pe,ft=Fe)},setOp:function(ie,Pe,Fe){(it!==ie||At!==Pe||qt!==Fe)&&(i.stencilOp(ie,Pe,Fe),it=ie,At=Pe,qt=Fe)},setLocked:function(ie){B=ie},setClear:function(ie){ne!==ie&&(i.clearStencil(ie),ne=ie)},reset:function(){B=!1,pt=null,gt=null,Tt=null,ft=null,it=null,At=null,qt=null,ne=null}}}const s=new e,a=new n,o=new r,c=new WeakMap,u=new WeakMap;let f={},m={},h=new WeakMap,p=[],_=null,v=!1,d=null,l=null,S=null,y=null,g=null,b=null,w=null,P=new jt(0,0,0),D=0,E=!1,M=null,R=null,H=null,q=null,I=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,O=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=O>=2);let Q=null,at={};const nt=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),Ht=new pe().fromArray(nt),zt=new pe().fromArray(vt);function L(B,pt,gt,Tt){const ft=new Uint8Array(4),it=i.createTexture();i.bindTexture(B,it),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<gt;At++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(pt+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return it}const G={};G[i.TEXTURE_2D]=L(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=L(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=L(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=L(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(Wi),mt(!1),st(io),j(i.CULL_FACE),_t(zn);function j(B){f[B]!==!0&&(i.enable(B),f[B]=!0)}function xt(B){f[B]!==!1&&(i.disable(B),f[B]=!1)}function Et(B,pt){return m[B]!==pt?(i.bindFramebuffer(B,pt),m[B]=pt,B===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=pt),B===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function Vt(B,pt){let gt=p,Tt=!1;if(B){gt=h.get(pt),gt===void 0&&(gt=[],h.set(pt,gt));const ft=B.textures;if(gt.length!==ft.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let it=0,At=ft.length;it<At;it++)gt[it]=i.COLOR_ATTACHMENT0+it;gt.length=ft.length,Tt=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(gt)}function se(B){return _!==B?(i.useProgram(B),_=B,!0):!1}const tt={[ui]:i.FUNC_ADD,[nc]:i.FUNC_SUBTRACT,[ic]:i.FUNC_REVERSE_SUBTRACT};tt[rc]=i.MIN,tt[sc]=i.MAX;const A={[ac]:i.ZERO,[oc]:i.ONE,[lc]:i.SRC_COLOR,[js]:i.SRC_ALPHA,[pc]:i.SRC_ALPHA_SATURATE,[fc]:i.DST_COLOR,[uc]:i.DST_ALPHA,[cc]:i.ONE_MINUS_SRC_COLOR,[$s]:i.ONE_MINUS_SRC_ALPHA,[dc]:i.ONE_MINUS_DST_COLOR,[hc]:i.ONE_MINUS_DST_ALPHA,[mc]:i.CONSTANT_COLOR,[gc]:i.ONE_MINUS_CONSTANT_COLOR,[_c]:i.CONSTANT_ALPHA,[vc]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(B,pt,gt,Tt,ft,it,At,qt,ne,ie){if(B===zn){v===!0&&(xt(i.BLEND),v=!1);return}if(v===!1&&(j(i.BLEND),v=!0),B!==ec){if(B!==d||ie!==E){if((l!==ui||g!==ui)&&(i.blendEquation(i.FUNC_ADD),l=ui,g=ui),ie)switch(B){case ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFunc(i.ONE,i.ONE);break;case ro:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case so:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ro:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case so:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}S=null,y=null,b=null,w=null,P.set(0,0,0),D=0,d=B,E=ie}return}ft=ft||pt,it=it||gt,At=At||Tt,(pt!==l||ft!==g)&&(i.blendEquationSeparate(tt[pt],tt[ft]),l=pt,g=ft),(gt!==S||Tt!==y||it!==b||At!==w)&&(i.blendFuncSeparate(A[gt],A[Tt],A[it],A[At]),S=gt,y=Tt,b=it,w=At),(qt.equals(P)===!1||ne!==D)&&(i.blendColor(qt.r,qt.g,qt.b,ne),P.copy(qt),D=ne),d=B,E=!1}function $(B,pt){B.side===Qe?xt(i.CULL_FACE):j(i.CULL_FACE);let gt=B.side===Ye;pt&&(gt=!gt),mt(gt),B.blending===ki&&B.transparent===!1?_t(zn):_t(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),s.setMask(B.colorWrite);const Tt=B.stencilWrite;o.setTest(Tt),Tt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),lt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(B){M!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),M=B)}function st(B){B!==Ql?(j(i.CULL_FACE),B!==R&&(B===io?i.cullFace(i.BACK):B===tc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),R=B}function Pt(B){B!==H&&(U&&i.lineWidth(B),H=B)}function lt(B,pt,gt){B?(j(i.POLYGON_OFFSET_FILL),(q!==pt||I!==gt)&&(i.polygonOffset(pt,gt),q=pt,I=gt)):xt(i.POLYGON_OFFSET_FILL)}function rt(B){B?j(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function Nt(B){B===void 0&&(B=i.TEXTURE0+N-1),Q!==B&&(i.activeTexture(B),Q=B)}function It(B,pt,gt){gt===void 0&&(Q===null?gt=i.TEXTURE0+N-1:gt=Q);let Tt=at[gt];Tt===void 0&&(Tt={type:void 0,texture:void 0},at[gt]=Tt),(Tt.type!==B||Tt.texture!==pt)&&(Q!==gt&&(i.activeTexture(gt),Q=gt),i.bindTexture(B,pt||G[B]),Tt.type=B,Tt.texture=pt)}function C(){const B=at[Q];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ot(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function bt(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ht(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function St(B){Ht.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Ht.copy(B))}function Bt(B){zt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),zt.copy(B))}function Ut(B,pt){let gt=u.get(pt);gt===void 0&&(gt=new WeakMap,u.set(pt,gt));let Tt=gt.get(B);Tt===void 0&&(Tt=i.getUniformBlockIndex(pt,B.name),gt.set(B,Tt))}function yt(B,pt){const Tt=u.get(pt).get(B);c.get(pt)!==Tt&&(i.uniformBlockBinding(pt,Tt,B.__bindingPointIndex),c.set(pt,Tt))}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},Q=null,at={},m={},h=new WeakMap,p=[],_=null,v=!1,d=null,l=null,S=null,y=null,g=null,b=null,w=null,P=new jt(0,0,0),D=0,E=!1,M=null,R=null,H=null,q=null,I=null,Ht.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:j,disable:xt,bindFramebuffer:Et,drawBuffers:Vt,useProgram:se,setBlending:_t,setMaterial:$,setFlipSided:mt,setCullFace:st,setLineWidth:Pt,setPolygonOffset:lt,setScissorTest:rt,activeTexture:Nt,bindTexture:It,unbindTexture:C,compressedTexImage2D:x,compressedTexImage3D:z,texImage2D:Ct,texImage3D:ht,updateUBOMapping:Ut,uniformBlockBinding:yt,texStorage2D:ot,texStorage3D:bt,texSubImage2D:Y,texSubImage3D:et,compressedTexSubImage2D:K,compressedTexSubImage3D:Mt,scissor:St,viewport:Bt,reset:Ot}}function Jp(i,t,e,n,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new $t,f=new WeakMap;let m;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,x){return p?new OffscreenCanvas(C,x):os("canvas")}function v(C,x,z){let Y=1;const et=It(C);if((et.width>z||et.height>z)&&(Y=z/Math.max(et.width,et.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const K=Math.floor(Y*et.width),Mt=Math.floor(Y*et.height);m===void 0&&(m=_(K,Mt));const ot=x?_(K,Mt):m;return ot.width=K,ot.height=Mt,ot.getContext("2d").drawImage(C,0,0,K,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+K+"x"+Mt+")."),ot}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function d(C){return C.generateMipmaps}function l(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,x,z,Y,et=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=x;if(x===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),x===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8)),x===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),x===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),x===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),x===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),x===i.RGBA){const Mt=et?rs:ce.getTransfer(Y);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=Mt===de?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function g(C,x){let z;return C?x===null||x===gi||x===pr?z=i.DEPTH24_STENCIL8:x===Tn?z=i.DEPTH32F_STENCIL8:x===dr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===gi||x===pr?z=i.DEPTH_COMPONENT24:x===Tn?z=i.DEPTH_COMPONENT32F:x===dr&&(z=i.DEPTH_COMPONENT16),z}function b(C,x){return d(C)===!0||C.isFramebufferTexture&&C.minFilter!==rn&&C.minFilter!==bn?Math.log2(Math.max(x.width,x.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?x.mipmaps.length:1}function w(C){const x=C.target;x.removeEventListener("dispose",w),D(x),x.isVideoTexture&&f.delete(x)}function P(C){const x=C.target;x.removeEventListener("dispose",P),M(x)}function D(C){const x=n.get(C);if(x.__webglInit===void 0)return;const z=C.source,Y=h.get(z);if(Y){const et=Y[x.__cacheKey];et.usedTimes--,et.usedTimes===0&&E(C),Object.keys(Y).length===0&&h.delete(z)}n.remove(C)}function E(C){const x=n.get(C);i.deleteTexture(x.__webglTexture);const z=C.source,Y=h.get(z);delete Y[x.__cacheKey],a.memory.textures--}function M(C){const x=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let et=0;et<x.__webglFramebuffer[Y].length;et++)i.deleteFramebuffer(x.__webglFramebuffer[Y][et]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const z=C.textures;for(let Y=0,et=z.length;Y<et;Y++){const K=n.get(z[Y]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(z[Y])}n.remove(C)}let R=0;function H(){R=0}function q(){const C=R;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),R+=1,C}function I(C){const x=[];return x.push(C.wrapS),x.push(C.wrapT),x.push(C.wrapR||0),x.push(C.magFilter),x.push(C.minFilter),x.push(C.anisotropy),x.push(C.internalFormat),x.push(C.format),x.push(C.type),x.push(C.generateMipmaps),x.push(C.premultiplyAlpha),x.push(C.flipY),x.push(C.unpackAlignment),x.push(C.colorSpace),x.join()}function N(C,x){const z=n.get(C);if(C.isVideoTexture&&rt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){const Y=C.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(z,C,x);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function U(C,x){const z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){G(z,C,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function O(C,x){const z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){G(z,C,x);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function F(C,x){const z=n.get(C);if(C.version>0&&z.__version!==C.version){j(z,C,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}const Q={[is]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[aa]:i.MIRRORED_REPEAT},at={[rn]:i.NEAREST,[Sc]:i.NEAREST_MIPMAP_NEAREST,[Sr]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[ds]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},nt={[Tc]:i.NEVER,[Dc]:i.ALWAYS,[wc]:i.LESS,[Dl]:i.LEQUAL,[Ac]:i.EQUAL,[Pc]:i.GEQUAL,[Rc]:i.GREATER,[Cc]:i.NOTEQUAL};function vt(C,x){if(x.type===Tn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===bn||x.magFilter===ds||x.magFilter===Sr||x.magFilter===pi||x.minFilter===bn||x.minFilter===ds||x.minFilter===Sr||x.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Q[x.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Q[x.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Q[x.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,at[x.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,at[x.minFilter]),x.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,nt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===rn||x.minFilter!==Sr&&x.minFilter!==pi||x.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ht(C,x){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,x.addEventListener("dispose",w));const Y=x.source;let et=h.get(Y);et===void 0&&(et={},h.set(Y,et));const K=I(x);if(K!==C.__cacheKey){et[K]===void 0&&(et[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),et[K].usedTimes++;const Mt=et[C.__cacheKey];Mt!==void 0&&(et[C.__cacheKey].usedTimes--,Mt.usedTimes===0&&E(x)),C.__cacheKey=K,C.__webglTexture=et[K].texture}return z}function zt(C,x,z){return Math.floor(Math.floor(C/z)/x)}function L(C,x,z,Y){const K=C.updateRanges;if(K.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,z,Y,x.data);else{K.sort((ht,St)=>ht.start-St.start);let Mt=0;for(let ht=1;ht<K.length;ht++){const St=K[Mt],Bt=K[ht],Ut=St.start+St.count,yt=zt(Bt.start,x.width,4),Ot=zt(St.start,x.width,4);Bt.start<=Ut+1&&yt===Ot&&zt(Bt.start+Bt.count-1,x.width,4)===yt?St.count=Math.max(St.count,Bt.start+Bt.count-St.start):(++Mt,K[Mt]=Bt)}K.length=Mt+1;const ot=i.getParameter(i.UNPACK_ROW_LENGTH),bt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ct=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ht=0,St=K.length;ht<St;ht++){const Bt=K[ht],Ut=Math.floor(Bt.start/4),yt=Math.ceil(Bt.count/4),Ot=Ut%x.width,B=Math.floor(Ut/x.width),pt=yt,gt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),e.texSubImage2D(i.TEXTURE_2D,0,Ot,B,pt,gt,z,Y,x.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ot),i.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function G(C,x,z){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);const et=Ht(C,x),K=x.source;e.bindTexture(Y,C.__webglTexture,i.TEXTURE0+z);const Mt=n.get(K);if(K.version!==Mt.__version||et===!0){e.activeTexture(i.TEXTURE0+z);const ot=ce.getPrimaries(ce.workingColorSpace),bt=x.colorSpace===Bn?null:ce.getPrimaries(x.colorSpace),Ct=x.colorSpace===Bn||ot===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let ht=v(x.image,!1,r.maxTextureSize);ht=Nt(x,ht);const St=s.convert(x.format,x.colorSpace),Bt=s.convert(x.type);let Ut=y(x.internalFormat,St,Bt,x.colorSpace,x.isVideoTexture);vt(Y,x);let yt;const Ot=x.mipmaps,B=x.isVideoTexture!==!0,pt=Mt.__version===void 0||et===!0,gt=K.dataReady,Tt=b(x,ht);if(x.isDepthTexture)Ut=g(x.format===gr,x.type),pt&&(B?e.texStorage2D(i.TEXTURE_2D,1,Ut,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Ut,ht.width,ht.height,0,St,Bt,null));else if(x.isDataTexture)if(Ot.length>0){B&&pt&&e.texStorage2D(i.TEXTURE_2D,Tt,Ut,Ot[0].width,Ot[0].height);for(let ft=0,it=Ot.length;ft<it;ft++)yt=Ot[ft],B?gt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,yt.width,yt.height,St,Bt,yt.data):e.texImage2D(i.TEXTURE_2D,ft,Ut,yt.width,yt.height,0,St,Bt,yt.data);x.generateMipmaps=!1}else B?(pt&&e.texStorage2D(i.TEXTURE_2D,Tt,Ut,ht.width,ht.height),gt&&L(x,ht,St,Bt)):e.texImage2D(i.TEXTURE_2D,0,Ut,ht.width,ht.height,0,St,Bt,ht.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){B&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Ut,Ot[0].width,Ot[0].height,ht.depth);for(let ft=0,it=Ot.length;ft<it;ft++)if(yt=Ot[ft],x.format!==gn)if(St!==null)if(B){if(gt)if(x.layerUpdates.size>0){const At=No(yt.width,yt.height,x.format,x.type);for(const qt of x.layerUpdates){const ne=yt.data.subarray(qt*At/yt.data.BYTES_PER_ELEMENT,(qt+1)*At/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,qt,yt.width,yt.height,1,St,ne)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,yt.width,yt.height,ht.depth,St,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,Ut,yt.width,yt.height,ht.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,yt.width,yt.height,ht.depth,St,Bt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,Ut,yt.width,yt.height,ht.depth,0,St,Bt,yt.data)}else{B&&pt&&e.texStorage2D(i.TEXTURE_2D,Tt,Ut,Ot[0].width,Ot[0].height);for(let ft=0,it=Ot.length;ft<it;ft++)yt=Ot[ft],x.format!==gn?St!==null?B?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,yt.width,yt.height,St,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,Ut,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?gt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,yt.width,yt.height,St,Bt,yt.data):e.texImage2D(i.TEXTURE_2D,ft,Ut,yt.width,yt.height,0,St,Bt,yt.data)}else if(x.isDataArrayTexture)if(B){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Ut,ht.width,ht.height,ht.depth),gt)if(x.layerUpdates.size>0){const ft=No(ht.width,ht.height,x.format,x.type);for(const it of x.layerUpdates){const At=ht.data.subarray(it*ft/ht.data.BYTES_PER_ELEMENT,(it+1)*ft/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ht.width,ht.height,1,St,Bt,At)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,St,Bt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,ht.width,ht.height,ht.depth,0,St,Bt,ht.data);else if(x.isData3DTexture)B?(pt&&e.texStorage3D(i.TEXTURE_3D,Tt,Ut,ht.width,ht.height,ht.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,St,Bt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,ht.width,ht.height,ht.depth,0,St,Bt,ht.data);else if(x.isFramebufferTexture){if(pt)if(B)e.texStorage2D(i.TEXTURE_2D,Tt,Ut,ht.width,ht.height);else{let ft=ht.width,it=ht.height;for(let At=0;At<Tt;At++)e.texImage2D(i.TEXTURE_2D,At,Ut,ft,it,0,St,Bt,null),ft>>=1,it>>=1}}else if(Ot.length>0){if(B&&pt){const ft=It(Ot[0]);e.texStorage2D(i.TEXTURE_2D,Tt,Ut,ft.width,ft.height)}for(let ft=0,it=Ot.length;ft<it;ft++)yt=Ot[ft],B?gt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,St,Bt,yt):e.texImage2D(i.TEXTURE_2D,ft,Ut,St,Bt,yt);x.generateMipmaps=!1}else if(B){if(pt){const ft=It(ht);e.texStorage2D(i.TEXTURE_2D,Tt,Ut,ft.width,ft.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Bt,ht)}else e.texImage2D(i.TEXTURE_2D,0,Ut,St,Bt,ht);d(x)&&l(Y),Mt.__version=K.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function j(C,x,z){if(x.image.length!==6)return;const Y=Ht(C,x),et=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);const K=n.get(et);if(et.version!==K.__version||Y===!0){e.activeTexture(i.TEXTURE0+z);const Mt=ce.getPrimaries(ce.workingColorSpace),ot=x.colorSpace===Bn?null:ce.getPrimaries(x.colorSpace),bt=x.colorSpace===Bn||Mt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Ct=x.isCompressedTexture||x.image[0].isCompressedTexture,ht=x.image[0]&&x.image[0].isDataTexture,St=[];for(let it=0;it<6;it++)!Ct&&!ht?St[it]=v(x.image[it],!0,r.maxCubemapSize):St[it]=ht?x.image[it].image:x.image[it],St[it]=Nt(x,St[it]);const Bt=St[0],Ut=s.convert(x.format,x.colorSpace),yt=s.convert(x.type),Ot=y(x.internalFormat,Ut,yt,x.colorSpace),B=x.isVideoTexture!==!0,pt=K.__version===void 0||Y===!0,gt=et.dataReady;let Tt=b(x,Bt);vt(i.TEXTURE_CUBE_MAP,x);let ft;if(Ct){B&&pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Ot,Bt.width,Bt.height);for(let it=0;it<6;it++){ft=St[it].mipmaps;for(let At=0;At<ft.length;At++){const qt=ft[At];x.format!==gn?Ut!==null?B?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,0,0,qt.width,qt.height,Ut,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,Ot,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,0,0,qt.width,qt.height,Ut,yt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,Ot,qt.width,qt.height,0,Ut,yt,qt.data)}}}else{if(ft=x.mipmaps,B&&pt){ft.length>0&&Tt++;const it=It(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Ot,it.width,it.height)}for(let it=0;it<6;it++)if(ht){B?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,St[it].width,St[it].height,Ut,yt,St[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Ot,St[it].width,St[it].height,0,Ut,yt,St[it].data);for(let At=0;At<ft.length;At++){const ne=ft[At].image[it].image;B?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,0,0,ne.width,ne.height,Ut,yt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,Ot,ne.width,ne.height,0,Ut,yt,ne.data)}}else{B?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ut,yt,St[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Ot,Ut,yt,St[it]);for(let At=0;At<ft.length;At++){const qt=ft[At];B?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,0,0,Ut,yt,qt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,Ot,Ut,yt,qt.image[it])}}}d(x)&&l(i.TEXTURE_CUBE_MAP),K.__version=et.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function xt(C,x,z,Y,et,K){const Mt=s.convert(z.format,z.colorSpace),ot=s.convert(z.type),bt=y(z.internalFormat,Mt,ot,z.colorSpace),Ct=n.get(x),ht=n.get(z);if(ht.__renderTarget=x,!Ct.__hasExternalTextures){const St=Math.max(1,x.width>>K),Bt=Math.max(1,x.height>>K);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,K,bt,St,Bt,x.depth,0,Mt,ot,null):e.texImage2D(et,K,bt,St,Bt,0,Mt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),lt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,et,ht.__webglTexture,0,Pt(x)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,et,ht.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(C,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),x.depthBuffer){const Y=x.depthTexture,et=Y&&Y.isDepthTexture?Y.type:null,K=g(x.stencilBuffer,et),Mt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=Pt(x);lt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,K,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,C)}else{const Y=x.textures;for(let et=0;et<Y.length;et++){const K=Y[et],Mt=s.convert(K.format,K.colorSpace),ot=s.convert(K.type),bt=y(K.internalFormat,Mt,ot,K.colorSpace),Ct=Pt(x);z&&lt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,bt,x.width,x.height):lt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,bt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,bt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Vt(C,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),N(x.depthTexture,0);const et=Y.__webglTexture,K=Pt(x);if(x.depthTexture.format===mr)lt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(x.depthTexture.format===gr)lt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function se(C){const x=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==C.depthTexture){const Y=C.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){const et=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",et)};Y.addEventListener("dispose",et),x.__depthDisposeCallback=et}x.__boundDepthTexture=Y}if(C.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const Y=C.texture.mipmaps;Y&&Y.length>0?Vt(x.__webglFramebuffer[0],C):Vt(x.__webglFramebuffer,C)}else if(z){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),Et(x.__webglDepthbuffer[Y],C,!1);else{const et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,K)}}else{const Y=C.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Et(x.__webglDepthbuffer,C,!1);else{const et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,K)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(C,x,z){const Y=n.get(C);x!==void 0&&xt(Y.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&se(C)}function A(C){const x=C.texture,z=n.get(C),Y=n.get(x);C.addEventListener("dispose",P);const et=C.textures,K=C.isWebGLCubeRenderTarget===!0,Mt=et.length>1;if(Mt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,a.memory.textures++),K){z.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[ot]=[];for(let bt=0;bt<x.mipmaps.length;bt++)z.__webglFramebuffer[ot][bt]=i.createFramebuffer()}else z.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let ot=0;ot<x.mipmaps.length;ot++)z.__webglFramebuffer[ot]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ot=0,bt=et.length;ot<bt;ot++){const Ct=n.get(et[ot]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&lt(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ot=0;ot<et.length;ot++){const bt=et[ot];z.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ot]);const Ct=s.convert(bt.format,bt.colorSpace),ht=s.convert(bt.type),St=y(bt.internalFormat,Ct,ht,bt.colorSpace,C.isXRRenderTarget===!0),Bt=Pt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,St,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,z.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),vt(i.TEXTURE_CUBE_MAP,x);for(let ot=0;ot<6;ot++)if(x.mipmaps&&x.mipmaps.length>0)for(let bt=0;bt<x.mipmaps.length;bt++)xt(z.__webglFramebuffer[ot][bt],C,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt);else xt(z.__webglFramebuffer[ot],C,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);d(x)&&l(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ot=0,bt=et.length;ot<bt;ot++){const Ct=et[ot],ht=n.get(Ct);let St=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(St=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,ht.__webglTexture),vt(St,Ct),xt(z.__webglFramebuffer,C,Ct,i.COLOR_ATTACHMENT0+ot,St,0),d(Ct)&&l(St)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ot=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,Y.__webglTexture),vt(ot,x),x.mipmaps&&x.mipmaps.length>0)for(let bt=0;bt<x.mipmaps.length;bt++)xt(z.__webglFramebuffer[bt],C,x,i.COLOR_ATTACHMENT0,ot,bt);else xt(z.__webglFramebuffer,C,x,i.COLOR_ATTACHMENT0,ot,0);d(x)&&l(ot),e.unbindTexture()}C.depthBuffer&&se(C)}function _t(C){const x=C.textures;for(let z=0,Y=x.length;z<Y;z++){const et=x[z];if(d(et)){const K=S(C),Mt=n.get(et).__webglTexture;e.bindTexture(K,Mt),l(K),e.unbindTexture()}}}const $=[],mt=[];function st(C){if(C.samples>0){if(lt(C)===!1){const x=C.textures,z=C.width,Y=C.height;let et=i.COLOR_BUFFER_BIT;const K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(C),ot=x.length>1;if(ot)for(let Ct=0;Ct<x.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);const bt=C.texture.mipmaps;bt&&bt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Ct=0;Ct<x.length;Ct++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Ct]);const ht=n.get(x[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ht,0)}i.blitFramebuffer(0,0,z,Y,0,0,z,Y,et,i.NEAREST),c===!0&&($.length=0,mt.length=0,$.push(i.COLOR_ATTACHMENT0+Ct),C.depthBuffer&&C.resolveDepthBuffer===!1&&($.push(K),mt.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,mt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Ct=0;Ct<x.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Ct]);const ht=n.get(x[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const x=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Pt(C){return Math.min(r.maxSamples,C.samples)}function lt(C){const x=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function rt(C){const x=a.render.frame;f.get(C)!==x&&(f.set(C,x),C.update())}function Nt(C,x){const z=C.colorSpace,Y=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Yi&&z!==Bn&&(ce.getTransfer(z)===de?(Y!==gn||et!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}function It(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=q,this.resetTextureUnits=H,this.setTexture2D=N,this.setTexture2DArray=U,this.setTexture3D=O,this.setTextureCube=F,this.rebindTextures=tt,this.setupRenderTarget=A,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=lt}function Qp(i,t){function e(n,r=Bn){let s;const a=ce.getTransfer(r);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Ba)return i.UNSIGNED_SHORT_4_4_4_4;if(n===za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===El)return i.BYTE;if(n===bl)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===Oa)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===wl)return i.ALPHA;if(n===Al)return i.RGB;if(n===gn)return i.RGBA;if(n===mr)return i.DEPTH_COMPONENT;if(n===gr)return i.DEPTH_STENCIL;if(n===ka)return i.RED;if(n===Va)return i.RED_INTEGER;if(n===Rl)return i.RG;if(n===Ha)return i.RG_INTEGER;if(n===Ga)return i.RGBA_INTEGER;if(n===Kr||n===jr||n===$r||n===Zr)if(a===de)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Kr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Kr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oa||n===la||n===ca||n===ua)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===oa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===la)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ca)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ua)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ha||n===fa||n===da)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ha||n===fa)return a===de?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===da)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pa||n===ma||n===ga||n===_a||n===va||n===xa||n===Ma||n===Sa||n===ya||n===Ea||n===ba||n===Ta||n===wa||n===Aa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===pa)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ma)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ga)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_a)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===va)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xa)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ma)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sa)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ya)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ea)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ba)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ta)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wa)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Aa)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jr||n===Ra||n===Ca)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Jr)return a===de?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ra)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ca)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===Pa||n===Da||n===La)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Jr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Pa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===La)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Kl extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}}const tm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,em=`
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

}`;class nm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Kl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new we({vertexShader:tm,fragmentShader:em,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class im extends $i{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",c=1,u=null,f=null,m=null,h=null,p=null,_=null;const v=new nm,d={},l=e.getContextAttributes();let S=null,y=null;const g=[],b=[],w=new $t;let P=null;const D=new Je;D.viewport=new pe;const E=new Je;E.viewport=new pe;const M=[D,E],R=new yu;let H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let G=g[L];return G===void 0&&(G=new Fs,g[L]=G),G.getTargetRaySpace()},this.getControllerGrip=function(L){let G=g[L];return G===void 0&&(G=new Fs,g[L]=G),G.getGripSpace()},this.getHand=function(L){let G=g[L];return G===void 0&&(G=new Fs,g[L]=G),G.getHandSpace()};function I(L){const G=b.indexOf(L.inputSource);if(G===-1)return;const j=g[G];j!==void 0&&(j.update(L.inputSource,L.frame,u||a),j.dispatchEvent({type:L.type,data:L.inputSource}))}function N(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",U);for(let L=0;L<g.length;L++){const G=b[L];G!==null&&(b[L]=null,g[L].disconnect(G))}H=null,q=null,v.reset();for(const L in d)delete d[L];t.setRenderTarget(S),p=null,h=null,m=null,r=null,y=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){s=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){o=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(L){u=L},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return m},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(L){if(r=L,r!==null){if(S=t.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",N),r.addEventListener("inputsourceschange",U),l.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(w),typeof XRWebGLBinding<"u"&&(m=new XRWebGLBinding(r,e)),m!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,xt=null,Et=null;l.depth&&(Et=l.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=l.stencil?gr:mr,xt=l.stencil?pr:gi);const Vt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:s};h=m.createProjectionLayer(Vt),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new _n(h.textureWidth,h.textureHeight,{format:gn,type:Cn,depthTexture:new Hl(h.textureWidth,h.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:l.stencil,colorSpace:t.outputColorSpace,samples:l.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const j={antialias:l.antialias,alpha:!0,depth:l.depth,stencil:l.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,j),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new _n(p.framebufferWidth,p.framebufferHeight,{format:gn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:l.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await r.requestReferenceSpace(o),zt.setContext(r),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function U(L){for(let G=0;G<L.removed.length;G++){const j=L.removed[G],xt=b.indexOf(j);xt>=0&&(b[xt]=null,g[xt].disconnect(j))}for(let G=0;G<L.added.length;G++){const j=L.added[G];let xt=b.indexOf(j);if(xt===-1){for(let Vt=0;Vt<g.length;Vt++)if(Vt>=b.length){b.push(j),xt=Vt;break}else if(b[Vt]===null){b[Vt]=j,xt=Vt;break}if(xt===-1)break}const Et=g[xt];Et&&Et.connect(j)}}const O=new V,F=new V;function Q(L,G,j){O.setFromMatrixPosition(G.matrixWorld),F.setFromMatrixPosition(j.matrixWorld);const xt=O.distanceTo(F),Et=G.projectionMatrix.elements,Vt=j.projectionMatrix.elements,se=Et[14]/(Et[10]-1),tt=Et[14]/(Et[10]+1),A=(Et[9]+1)/Et[5],_t=(Et[9]-1)/Et[5],$=(Et[8]-1)/Et[0],mt=(Vt[8]+1)/Vt[0],st=se*$,Pt=se*mt,lt=xt/(-$+mt),rt=lt*-$;if(G.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(rt),L.translateZ(lt),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),Et[10]===-1)L.projectionMatrix.copy(G.projectionMatrix),L.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{const Nt=se+lt,It=tt+lt,C=st-rt,x=Pt+(xt-rt),z=A*tt/It*Nt,Y=_t*tt/It*Nt;L.projectionMatrix.makePerspective(C,x,z,Y,Nt,It),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function at(L,G){G===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(G.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(r===null)return;let G=L.near,j=L.far;v.texture!==null&&(v.depthNear>0&&(G=v.depthNear),v.depthFar>0&&(j=v.depthFar)),R.near=E.near=D.near=G,R.far=E.far=D.far=j,(H!==R.near||q!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),H=R.near,q=R.far),R.layers.mask=L.layers.mask|6,D.layers.mask=R.layers.mask&3,E.layers.mask=R.layers.mask&5;const xt=L.parent,Et=R.cameras;at(R,xt);for(let Vt=0;Vt<Et.length;Vt++)at(Et[Vt],xt);Et.length===2?Q(R,D,E):R.projectionMatrix.copy(D.projectionMatrix),nt(L,R,xt)};function nt(L,G,j){j===null?L.matrix.copy(G.matrixWorld):(L.matrix.copy(j.matrixWorld),L.matrix.invert(),L.matrix.multiply(G.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(G.projectionMatrix),L.projectionMatrixInverse.copy(G.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=as*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(L){c=L,h!==null&&(h.fixedFoveation=L),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=L)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(R)},this.getCameraTexture=function(L){return d[L]};let vt=null;function Ht(L,G){if(f=G.getViewerPose(u||a),_=G,f!==null){const j=f.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let xt=!1;j.length!==R.cameras.length&&(R.cameras.length=0,xt=!0);for(let tt=0;tt<j.length;tt++){const A=j[tt];let _t=null;if(p!==null)_t=p.getViewport(A);else{const mt=m.getViewSubImage(h,A);_t=mt.viewport,tt===0&&(t.setRenderTargetTextures(y,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(y))}let $=M[tt];$===void 0&&($=new Je,$.layers.enable(tt),$.viewport=new pe,M[tt]=$),$.matrix.fromArray(A.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(A.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(_t.x,_t.y,_t.width,_t.height),tt===0&&(R.matrix.copy($.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),xt===!0&&R.cameras.push($)}const Et=r.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){const tt=m.getDepthInformation(j[0]);tt&&tt.isValid&&tt.texture&&v.init(tt,r.renderState)}if(Et&&Et.includes("camera-access")&&(t.state.unbindTexture(),m))for(let tt=0;tt<j.length;tt++){const A=j[tt].camera;if(A){let _t=d[A];_t||(_t=new Kl,d[A]=_t);const $=m.getCameraImage(A);_t.sourceTexture=$}}}for(let j=0;j<g.length;j++){const xt=b[j],Et=g[j];xt!==null&&Et!==void 0&&Et.update(xt,G,u||a)}vt&&vt(L,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),_=null}const zt=new Gl;zt.setAnimationLoop(Ht),this.setAnimationLoop=function(L){vt=L},this.dispose=function(){}}}const oi=new yn,rm=new _e;function sm(i,t){function e(d,l){d.matrixAutoUpdate===!0&&d.updateMatrix(),l.value.copy(d.matrix)}function n(d,l){l.color.getRGB(d.fogColor.value,zl(i)),l.isFog?(d.fogNear.value=l.near,d.fogFar.value=l.far):l.isFogExp2&&(d.fogDensity.value=l.density)}function r(d,l,S,y,g){l.isMeshBasicMaterial||l.isMeshLambertMaterial?s(d,l):l.isMeshToonMaterial?(s(d,l),m(d,l)):l.isMeshPhongMaterial?(s(d,l),f(d,l)):l.isMeshStandardMaterial?(s(d,l),h(d,l),l.isMeshPhysicalMaterial&&p(d,l,g)):l.isMeshMatcapMaterial?(s(d,l),_(d,l)):l.isMeshDepthMaterial?s(d,l):l.isMeshDistanceMaterial?(s(d,l),v(d,l)):l.isMeshNormalMaterial?s(d,l):l.isLineBasicMaterial?(a(d,l),l.isLineDashedMaterial&&o(d,l)):l.isPointsMaterial?c(d,l,S,y):l.isSpriteMaterial?u(d,l):l.isShadowMaterial?(d.color.value.copy(l.color),d.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function s(d,l){d.opacity.value=l.opacity,l.color&&d.diffuse.value.copy(l.color),l.emissive&&d.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(d.map.value=l.map,e(l.map,d.mapTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,e(l.alphaMap,d.alphaMapTransform)),l.bumpMap&&(d.bumpMap.value=l.bumpMap,e(l.bumpMap,d.bumpMapTransform),d.bumpScale.value=l.bumpScale,l.side===Ye&&(d.bumpScale.value*=-1)),l.normalMap&&(d.normalMap.value=l.normalMap,e(l.normalMap,d.normalMapTransform),d.normalScale.value.copy(l.normalScale),l.side===Ye&&d.normalScale.value.negate()),l.displacementMap&&(d.displacementMap.value=l.displacementMap,e(l.displacementMap,d.displacementMapTransform),d.displacementScale.value=l.displacementScale,d.displacementBias.value=l.displacementBias),l.emissiveMap&&(d.emissiveMap.value=l.emissiveMap,e(l.emissiveMap,d.emissiveMapTransform)),l.specularMap&&(d.specularMap.value=l.specularMap,e(l.specularMap,d.specularMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest);const S=t.get(l),y=S.envMap,g=S.envMapRotation;y&&(d.envMap.value=y,oi.copy(g),oi.x*=-1,oi.y*=-1,oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),d.envMapRotation.value.setFromMatrix4(rm.makeRotationFromEuler(oi)),d.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=l.reflectivity,d.ior.value=l.ior,d.refractionRatio.value=l.refractionRatio),l.lightMap&&(d.lightMap.value=l.lightMap,d.lightMapIntensity.value=l.lightMapIntensity,e(l.lightMap,d.lightMapTransform)),l.aoMap&&(d.aoMap.value=l.aoMap,d.aoMapIntensity.value=l.aoMapIntensity,e(l.aoMap,d.aoMapTransform))}function a(d,l){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,l.map&&(d.map.value=l.map,e(l.map,d.mapTransform))}function o(d,l){d.dashSize.value=l.dashSize,d.totalSize.value=l.dashSize+l.gapSize,d.scale.value=l.scale}function c(d,l,S,y){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,d.size.value=l.size*S,d.scale.value=y*.5,l.map&&(d.map.value=l.map,e(l.map,d.uvTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,e(l.alphaMap,d.alphaMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest)}function u(d,l){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,d.rotation.value=l.rotation,l.map&&(d.map.value=l.map,e(l.map,d.mapTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,e(l.alphaMap,d.alphaMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest)}function f(d,l){d.specular.value.copy(l.specular),d.shininess.value=Math.max(l.shininess,1e-4)}function m(d,l){l.gradientMap&&(d.gradientMap.value=l.gradientMap)}function h(d,l){d.metalness.value=l.metalness,l.metalnessMap&&(d.metalnessMap.value=l.metalnessMap,e(l.metalnessMap,d.metalnessMapTransform)),d.roughness.value=l.roughness,l.roughnessMap&&(d.roughnessMap.value=l.roughnessMap,e(l.roughnessMap,d.roughnessMapTransform)),l.envMap&&(d.envMapIntensity.value=l.envMapIntensity)}function p(d,l,S){d.ior.value=l.ior,l.sheen>0&&(d.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),d.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(d.sheenColorMap.value=l.sheenColorMap,e(l.sheenColorMap,d.sheenColorMapTransform)),l.sheenRoughnessMap&&(d.sheenRoughnessMap.value=l.sheenRoughnessMap,e(l.sheenRoughnessMap,d.sheenRoughnessMapTransform))),l.clearcoat>0&&(d.clearcoat.value=l.clearcoat,d.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(d.clearcoatMap.value=l.clearcoatMap,e(l.clearcoatMap,d.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,e(l.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(d.clearcoatNormalMap.value=l.clearcoatNormalMap,e(l.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===Ye&&d.clearcoatNormalScale.value.negate())),l.dispersion>0&&(d.dispersion.value=l.dispersion),l.iridescence>0&&(d.iridescence.value=l.iridescence,d.iridescenceIOR.value=l.iridescenceIOR,d.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(d.iridescenceMap.value=l.iridescenceMap,e(l.iridescenceMap,d.iridescenceMapTransform)),l.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=l.iridescenceThicknessMap,e(l.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),l.transmission>0&&(d.transmission.value=l.transmission,d.transmissionSamplerMap.value=S.texture,d.transmissionSamplerSize.value.set(S.width,S.height),l.transmissionMap&&(d.transmissionMap.value=l.transmissionMap,e(l.transmissionMap,d.transmissionMapTransform)),d.thickness.value=l.thickness,l.thicknessMap&&(d.thicknessMap.value=l.thicknessMap,e(l.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=l.attenuationDistance,d.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(d.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(d.anisotropyMap.value=l.anisotropyMap,e(l.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=l.specularIntensity,d.specularColor.value.copy(l.specularColor),l.specularColorMap&&(d.specularColorMap.value=l.specularColorMap,e(l.specularColorMap,d.specularColorMapTransform)),l.specularIntensityMap&&(d.specularIntensityMap.value=l.specularIntensityMap,e(l.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,l){l.matcap&&(d.matcap.value=l.matcap)}function v(d,l){const S=t.get(l).light;d.referencePosition.value.setFromMatrixPosition(S.matrixWorld),d.nearDistance.value=S.shadow.camera.near,d.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function am(i,t,e,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){const g=y.program;n.uniformBlockBinding(S,g)}function u(S,y){let g=r[S.id];g===void 0&&(_(S),g=f(S),r[S.id]=g,S.addEventListener("dispose",d));const b=y.program;n.updateUBOMapping(S,b);const w=t.render.frame;s[S.id]!==w&&(h(S),s[S.id]=w)}function f(S){const y=m();S.__bindingPointIndex=y;const g=i.createBuffer(),b=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,g),g}function m(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){const y=r[S.id],g=S.uniforms,b=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,P=g.length;w<P;w++){const D=Array.isArray(g[w])?g[w]:[g[w]];for(let E=0,M=D.length;E<M;E++){const R=D[E];if(p(R,w,E,b)===!0){const H=R.__offset,q=Array.isArray(R.value)?R.value:[R.value];let I=0;for(let N=0;N<q.length;N++){const U=q[N],O=v(U);typeof U=="number"||typeof U=="boolean"?(R.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,H+I,R.__data)):U.isMatrix3?(R.__data[0]=U.elements[0],R.__data[1]=U.elements[1],R.__data[2]=U.elements[2],R.__data[3]=0,R.__data[4]=U.elements[3],R.__data[5]=U.elements[4],R.__data[6]=U.elements[5],R.__data[7]=0,R.__data[8]=U.elements[6],R.__data[9]=U.elements[7],R.__data[10]=U.elements[8],R.__data[11]=0):(U.toArray(R.__data,I),I+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,y,g,b){const w=S.value,P=y+"_"+g;if(b[P]===void 0)return typeof w=="number"||typeof w=="boolean"?b[P]=w:b[P]=w.clone(),!0;{const D=b[P];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return b[P]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function _(S){const y=S.uniforms;let g=0;const b=16;for(let P=0,D=y.length;P<D;P++){const E=Array.isArray(y[P])?y[P]:[y[P]];for(let M=0,R=E.length;M<R;M++){const H=E[M],q=Array.isArray(H.value)?H.value:[H.value];for(let I=0,N=q.length;I<N;I++){const U=q[I],O=v(U),F=g%b,Q=F%O.boundary,at=F+Q;g+=Q,at!==0&&b-at<O.storage&&(g+=b-at),H.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=g,g+=O.storage}}}const w=g%b;return w>0&&(g+=b-w),S.__size=g,S.__cache={},this}function v(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function d(S){const y=S.target;y.removeEventListener("dispose",d);const g=a.indexOf(y.__bindingPointIndex);a.splice(g,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function l(){for(const S in r)i.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:c,update:u,dispose:l}}class om{constructor(t={}){const{canvas:e=Uc(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const _=new Uint32Array(4),v=new Int32Array(4);let d=null,l=null;const S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const g=this;let b=!1;this._outputColorSpace=ke;let w=0,P=0,D=null,E=-1,M=null;const R=new pe,H=new pe;let q=null;const I=new jt(0);let N=0,U=e.width,O=e.height,F=1,Q=null,at=null;const nt=new pe(0,0,U,O),vt=new pe(0,0,U,O);let Ht=!1;const zt=new qa;let L=!1,G=!1;const j=new _e,xt=new V,Et=new pe,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let se=!1;function tt(){return D===null?F:1}let A=n;function _t(T,X){return e.getContext(T,X)}try{const T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Na}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),A===null){const X="webgl2";if(A=_t(X,T),A===null)throw _t(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let $,mt,st,Pt,lt,rt,Nt,It,C,x,z,Y,et,K,Mt,ot,bt,Ct,ht,St,Bt,Ut,yt,Ot;function B(){$=new _d(A),$.init(),Ut=new Qp(A,$),mt=new ud(A,$,t,Ut),st=new Zp(A,$),mt.reversedDepthBuffer&&h&&st.buffers.depth.setReversed(!0),Pt=new Md(A),lt=new Bp,rt=new Jp(A,$,st,lt,mt,Ut,Pt),Nt=new fd(g),It=new gd(g),C=new Tu(A),yt=new ld(A,C),x=new vd(A,C,Pt,yt),z=new yd(A,x,C,Pt),ht=new Sd(A,mt,rt),ot=new hd(lt),Y=new Op(g,Nt,It,$,mt,yt,ot),et=new sm(g,lt),K=new kp,Mt=new qp($),Ct=new od(g,Nt,It,st,z,p,c),bt=new jp(g,z,mt),Ot=new am(A,Pt,mt,st),St=new cd(A,$,Pt),Bt=new xd(A,$,Pt),Pt.programs=Y.programs,g.capabilities=mt,g.extensions=$,g.properties=lt,g.renderLists=K,g.shadowMap=bt,g.state=st,g.info=Pt}B();const pt=new im(g,A);this.xr=pt,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const T=$.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=$.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(T){T!==void 0&&(F=T,this.setSize(U,O,!1))},this.getSize=function(T){return T.set(U,O)},this.setSize=function(T,X,Z=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=T,O=X,e.width=Math.floor(T*F),e.height=Math.floor(X*F),Z===!0&&(e.style.width=T+"px",e.style.height=X+"px"),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(U*F,O*F).floor()},this.setDrawingBufferSize=function(T,X,Z){U=T,O=X,F=Z,e.width=Math.floor(T*Z),e.height=Math.floor(X*Z),this.setViewport(0,0,T,X)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(nt)},this.setViewport=function(T,X,Z,J){T.isVector4?nt.set(T.x,T.y,T.z,T.w):nt.set(T,X,Z,J),st.viewport(R.copy(nt).multiplyScalar(F).round())},this.getScissor=function(T){return T.copy(vt)},this.setScissor=function(T,X,Z,J){T.isVector4?vt.set(T.x,T.y,T.z,T.w):vt.set(T,X,Z,J),st.scissor(H.copy(vt).multiplyScalar(F).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(T){st.setScissorTest(Ht=T)},this.setOpaqueSort=function(T){Q=T},this.setTransparentSort=function(T){at=T},this.getClearColor=function(T){return T.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(T=!0,X=!0,Z=!0){let J=0;if(T){let W=!1;if(D!==null){const ct=D.texture.format;W=ct===Ga||ct===Ha||ct===Va}if(W){const ct=D.texture.type,wt=ct===Cn||ct===gi||ct===dr||ct===pr||ct===Ba||ct===za,Ft=Ct.getClearColor(),Lt=Ct.getClearAlpha(),Xt=Ft.r,Kt=Ft.g,Gt=Ft.b;wt?(_[0]=Xt,_[1]=Kt,_[2]=Gt,_[3]=Lt,A.clearBufferuiv(A.COLOR,0,_)):(v[0]=Xt,v[1]=Kt,v[2]=Gt,v[3]=Lt,A.clearBufferiv(A.COLOR,0,v))}else J|=A.COLOR_BUFFER_BIT}X&&(J|=A.DEPTH_BUFFER_BIT),Z&&(J|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Ct.dispose(),K.dispose(),Mt.dispose(),lt.dispose(),Nt.dispose(),It.dispose(),z.dispose(),yt.dispose(),Ot.dispose(),Y.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Fe),pt.removeEventListener("sessionend",un),Ke.stop()};function gt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const T=Pt.autoReset,X=bt.enabled,Z=bt.autoUpdate,J=bt.needsUpdate,W=bt.type;B(),Pt.autoReset=T,bt.enabled=X,bt.autoUpdate=Z,bt.needsUpdate=J,bt.type=W}function ft(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function it(T){const X=T.target;X.removeEventListener("dispose",it),At(X)}function At(T){qt(T),lt.remove(T)}function qt(T){const X=lt.get(T).programs;X!==void 0&&(X.forEach(function(Z){Y.releaseProgram(Z)}),T.isShaderMaterial&&Y.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,Z,J,W,ct){X===null&&(X=Vt);const wt=W.isMesh&&W.matrixWorld.determinant()<0,Ft=Dt(T,X,Z,J,W);st.setMaterial(J,wt);let Lt=Z.index,Xt=1;if(J.wireframe===!0){if(Lt=x.getWireframeAttribute(Z),Lt===void 0)return;Xt=2}const Kt=Z.drawRange,Gt=Z.attributes.position;let Zt=Kt.start*Xt,le=(Kt.start+Kt.count)*Xt;ct!==null&&(Zt=Math.max(Zt,ct.start*Xt),le=Math.min(le,(ct.start+ct.count)*Xt)),Lt!==null?(Zt=Math.max(Zt,0),le=Math.min(le,Lt.count)):Gt!=null&&(Zt=Math.max(Zt,0),le=Math.min(le,Gt.count));const ve=le-Zt;if(ve<0||ve===1/0)return;yt.setup(W,J,Ft,Z,Lt);let me,fe=St;if(Lt!==null&&(me=C.get(Lt),fe=Bt,fe.setIndex(me)),W.isMesh)J.wireframe===!0?(st.setLineWidth(J.wireframeLinewidth*tt()),fe.setMode(A.LINES)):fe.setMode(A.TRIANGLES);else if(W.isLine){let Wt=J.linewidth;Wt===void 0&&(Wt=1),st.setLineWidth(Wt*tt()),W.isLineSegments?fe.setMode(A.LINES):W.isLineLoop?fe.setMode(A.LINE_LOOP):fe.setMode(A.LINE_STRIP)}else W.isPoints?fe.setMode(A.POINTS):W.isSprite&&fe.setMode(A.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Vi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if($.get("WEBGL_multi_draw"))fe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Wt=W._multiDrawStarts,xe=W._multiDrawCounts,re=W._multiDrawCount,He=Lt?C.get(Lt).bytesPerElement:1,Jt=lt.get(J).currentProgram.getUniforms();for(let Me=0;Me<re;Me++)Jt.setValue(A,"_gl_DrawID",Me),fe.render(Wt[Me]/He,xe[Me])}else if(W.isInstancedMesh)fe.renderInstances(Zt,ve,W.count);else if(Z.isInstancedBufferGeometry){const Wt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,xe=Math.min(Z.instanceCount,Wt);fe.renderInstances(Zt,ve,xe)}else fe.render(Zt,ve)};function ne(T,X,Z){T.transparent===!0&&T.side===Qe&&T.forceSinglePass===!1?(T.side=Ye,T.needsUpdate=!0,Dn(T,X,Z),T.side=ti,T.needsUpdate=!0,Dn(T,X,Z),T.side=Qe):Dn(T,X,Z)}this.compile=function(T,X,Z=null){Z===null&&(Z=T),l=Mt.get(Z),l.init(X),y.push(l),Z.traverseVisible(function(W){W.isLight&&W.layers.test(X.layers)&&(l.pushLight(W),W.castShadow&&l.pushShadow(W))}),T!==Z&&T.traverseVisible(function(W){W.isLight&&W.layers.test(X.layers)&&(l.pushLight(W),W.castShadow&&l.pushShadow(W))}),l.setupLights();const J=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ct=W.material;if(ct)if(Array.isArray(ct))for(let wt=0;wt<ct.length;wt++){const Ft=ct[wt];ne(Ft,Z,W),J.add(Ft)}else ne(ct,Z,W),J.add(ct)}),l=y.pop(),J},this.compileAsync=function(T,X,Z=null){const J=this.compile(T,X,Z);return new Promise(W=>{function ct(){if(J.forEach(function(wt){lt.get(wt).currentProgram.isReady()&&J.delete(wt)}),J.size===0){W(T);return}setTimeout(ct,10)}$.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let ie=null;function Pe(T){ie&&ie(T)}function Fe(){Ke.stop()}function un(){Ke.start()}const Ke=new Gl;Ke.setAnimationLoop(Pe),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(T){ie=T,pt.setAnimationLoop(T),T===null?Ke.stop():Ke.start()},pt.addEventListener("sessionstart",Fe),pt.addEventListener("sessionend",un),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(X),X=pt.getCamera()),T.isScene===!0&&T.onBeforeRender(g,T,X,D),l=Mt.get(T,y.length),l.init(X),y.push(l),j.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),zt.setFromProjectionMatrix(j,wn,X.reversedDepth),G=this.localClippingEnabled,L=ot.init(this.clippingPlanes,G),d=K.get(T,S.length),d.init(),S.push(d),pt.enabled===!0&&pt.isPresenting===!0){const ct=g.xr.getDepthSensingMesh();ct!==null&&an(ct,X,-1/0,g.sortObjects)}an(T,X,0,g.sortObjects),d.finish(),g.sortObjects===!0&&d.sort(Q,at),se=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,se&&Ct.addToRenderList(d,T),this.info.render.frame++,L===!0&&ot.beginShadows();const Z=l.state.shadowsArray;bt.render(Z,T,X),L===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=d.opaque,W=d.transmissive;if(l.setupLights(),X.isArrayCamera){const ct=X.cameras;if(W.length>0)for(let wt=0,Ft=ct.length;wt<Ft;wt++){const Lt=ct[wt];tn(J,W,T,Lt)}se&&Ct.render(T);for(let wt=0,Ft=ct.length;wt<Ft;wt++){const Lt=ct[wt];Pn(d,T,Lt,Lt.viewport)}}else W.length>0&&tn(J,W,T,X),se&&Ct.render(T),Pn(d,T,X);D!==null&&P===0&&(rt.updateMultisampleRenderTarget(D),rt.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(g,T,X),yt.resetDefaultState(),E=-1,M=null,y.pop(),y.length>0?(l=y[y.length-1],L===!0&&ot.setGlobalState(g.clippingPlanes,l.state.camera)):l=null,S.pop(),S.length>0?d=S[S.length-1]:d=null};function an(T,X,Z,J){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)l.pushLight(T),T.castShadow&&l.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||zt.intersectsSprite(T)){J&&Et.setFromMatrixPosition(T.matrixWorld).applyMatrix4(j);const wt=z.update(T),Ft=T.material;Ft.visible&&d.push(T,wt,Ft,Z,Et.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||zt.intersectsObject(T))){const wt=z.update(T),Ft=T.material;if(J&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Et.copy(T.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Et.copy(wt.boundingSphere.center)),Et.applyMatrix4(T.matrixWorld).applyMatrix4(j)),Array.isArray(Ft)){const Lt=wt.groups;for(let Xt=0,Kt=Lt.length;Xt<Kt;Xt++){const Gt=Lt[Xt],Zt=Ft[Gt.materialIndex];Zt&&Zt.visible&&d.push(T,wt,Zt,Z,Et.z,Gt)}}else Ft.visible&&d.push(T,wt,Ft,Z,Et.z,null)}}const ct=T.children;for(let wt=0,Ft=ct.length;wt<Ft;wt++)an(ct[wt],X,Z,J)}function Pn(T,X,Z,J){const W=T.opaque,ct=T.transmissive,wt=T.transparent;l.setupLightsView(Z),L===!0&&ot.setGlobalState(g.clippingPlanes,Z),J&&st.viewport(R.copy(J)),W.length>0&&De(W,X,Z),ct.length>0&&De(ct,X,Z),wt.length>0&&De(wt,X,Z),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function tn(T,X,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;l.state.transmissionRenderTarget[J.id]===void 0&&(l.state.transmissionRenderTarget[J.id]=new _n(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?kn:Cn,minFilter:pi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const ct=l.state.transmissionRenderTarget[J.id],wt=J.viewport||R;ct.setSize(wt.z*g.transmissionResolutionScale,wt.w*g.transmissionResolutionScale);const Ft=g.getRenderTarget(),Lt=g.getActiveCubeFace(),Xt=g.getActiveMipmapLevel();g.setRenderTarget(ct),g.getClearColor(I),N=g.getClearAlpha(),N<1&&g.setClearColor(16777215,.5),g.clear(),se&&Ct.render(Z);const Kt=g.toneMapping;g.toneMapping=Qn;const Gt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),l.setupLightsView(J),L===!0&&ot.setGlobalState(g.clippingPlanes,J),De(T,Z,J),rt.updateMultisampleRenderTarget(ct),rt.updateRenderTargetMipmap(ct),$.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let le=0,ve=X.length;le<ve;le++){const me=X[le],fe=me.object,Wt=me.geometry,xe=me.material,re=me.group;if(xe.side===Qe&&fe.layers.test(J.layers)){const He=xe.side;xe.side=Ye,xe.needsUpdate=!0,on(fe,Z,J,Wt,xe,re),xe.side=He,xe.needsUpdate=!0,Zt=!0}}Zt===!0&&(rt.updateMultisampleRenderTarget(ct),rt.updateRenderTargetMipmap(ct))}g.setRenderTarget(Ft,Lt,Xt),g.setClearColor(I,N),Gt!==void 0&&(J.viewport=Gt),g.toneMapping=Kt}function De(T,X,Z){const J=X.isScene===!0?X.overrideMaterial:null;for(let W=0,ct=T.length;W<ct;W++){const wt=T[W],Ft=wt.object,Lt=wt.geometry,Xt=wt.group;let Kt=wt.material;Kt.allowOverride===!0&&J!==null&&(Kt=J),Ft.layers.test(Z.layers)&&on(Ft,X,Z,Lt,Kt,Xt)}}function on(T,X,Z,J,W,ct){T.onBeforeRender(g,X,Z,J,W,ct),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(g,X,Z,J,T,ct),W.transparent===!0&&W.side===Qe&&W.forceSinglePass===!1?(W.side=Ye,W.needsUpdate=!0,g.renderBufferDirect(Z,X,J,W,T,ct),W.side=ti,W.needsUpdate=!0,g.renderBufferDirect(Z,X,J,W,T,ct),W.side=Qe):g.renderBufferDirect(Z,X,J,W,T,ct),T.onAfterRender(g,X,Z,J,W,ct)}function Dn(T,X,Z){X.isScene!==!0&&(X=Vt);const J=lt.get(T),W=l.state.lights,ct=l.state.shadowsArray,wt=W.state.version,Ft=Y.getParameters(T,W.state,ct,X,Z),Lt=Y.getProgramCacheKey(Ft);let Xt=J.programs;J.environment=T.isMeshStandardMaterial?X.environment:null,J.fog=X.fog,J.envMap=(T.isMeshStandardMaterial?It:Nt).get(T.envMap||J.environment),J.envMapRotation=J.environment!==null&&T.envMap===null?X.environmentRotation:T.envMapRotation,Xt===void 0&&(T.addEventListener("dispose",it),Xt=new Map,J.programs=Xt);let Kt=Xt.get(Lt);if(Kt!==void 0){if(J.currentProgram===Kt&&J.lightsStateVersion===wt)return dt(T,Ft),Kt}else Ft.uniforms=Y.getUniforms(T),T.onBeforeCompile(Ft,g),Kt=Y.acquireProgram(Ft,Lt),Xt.set(Lt,Kt),J.uniforms=Ft.uniforms;const Gt=J.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Gt.clippingPlanes=ot.uniform),dt(T,Ft),J.needsLights=ee(T),J.lightsStateVersion=wt,J.needsLights&&(Gt.ambientLightColor.value=W.state.ambient,Gt.lightProbe.value=W.state.probe,Gt.directionalLights.value=W.state.directional,Gt.directionalLightShadows.value=W.state.directionalShadow,Gt.spotLights.value=W.state.spot,Gt.spotLightShadows.value=W.state.spotShadow,Gt.rectAreaLights.value=W.state.rectArea,Gt.ltc_1.value=W.state.rectAreaLTC1,Gt.ltc_2.value=W.state.rectAreaLTC2,Gt.pointLights.value=W.state.point,Gt.pointLightShadows.value=W.state.pointShadow,Gt.hemisphereLights.value=W.state.hemi,Gt.directionalShadowMap.value=W.state.directionalShadowMap,Gt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Gt.spotShadowMap.value=W.state.spotShadowMap,Gt.spotLightMatrix.value=W.state.spotLightMatrix,Gt.spotLightMap.value=W.state.spotLightMap,Gt.pointShadowMap.value=W.state.pointShadowMap,Gt.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=Kt,J.uniformsList=null,Kt}function k(T){if(T.uniformsList===null){const X=T.currentProgram.getUniforms();T.uniformsList=Qr.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function dt(T,X){const Z=lt.get(T);Z.outputColorSpace=X.outputColorSpace,Z.batching=X.batching,Z.batchingColor=X.batchingColor,Z.instancing=X.instancing,Z.instancingColor=X.instancingColor,Z.instancingMorph=X.instancingMorph,Z.skinning=X.skinning,Z.morphTargets=X.morphTargets,Z.morphNormals=X.morphNormals,Z.morphColors=X.morphColors,Z.morphTargetsCount=X.morphTargetsCount,Z.numClippingPlanes=X.numClippingPlanes,Z.numIntersection=X.numClipIntersection,Z.vertexAlphas=X.vertexAlphas,Z.vertexTangents=X.vertexTangents,Z.toneMapping=X.toneMapping}function Dt(T,X,Z,J,W){X.isScene!==!0&&(X=Vt),rt.resetTextureUnits();const ct=X.fog,wt=J.isMeshStandardMaterial?X.environment:null,Ft=D===null?g.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Yi,Lt=(J.isMeshStandardMaterial?It:Nt).get(J.envMap||wt),Xt=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Kt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Gt=!!Z.morphAttributes.position,Zt=!!Z.morphAttributes.normal,le=!!Z.morphAttributes.color;let ve=Qn;J.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ve=g.toneMapping);const me=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,fe=me!==void 0?me.length:0,Wt=lt.get(J),xe=l.state.lights;if(L===!0&&(G===!0||T!==M)){const Xe=T===M&&J.id===E;ot.setState(J,T,Xe)}let re=!1;J.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==xe.state.version||Wt.outputColorSpace!==Ft||W.isBatchedMesh&&Wt.batching===!1||!W.isBatchedMesh&&Wt.batching===!0||W.isBatchedMesh&&Wt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Wt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Wt.instancing===!1||!W.isInstancedMesh&&Wt.instancing===!0||W.isSkinnedMesh&&Wt.skinning===!1||!W.isSkinnedMesh&&Wt.skinning===!0||W.isInstancedMesh&&Wt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Wt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Wt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Wt.instancingMorph===!1&&W.morphTexture!==null||Wt.envMap!==Lt||J.fog===!0&&Wt.fog!==ct||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ot.numPlanes||Wt.numIntersection!==ot.numIntersection)||Wt.vertexAlphas!==Xt||Wt.vertexTangents!==Kt||Wt.morphTargets!==Gt||Wt.morphNormals!==Zt||Wt.morphColors!==le||Wt.toneMapping!==ve||Wt.morphTargetsCount!==fe)&&(re=!0):(re=!0,Wt.__version=J.version);let He=Wt.currentProgram;re===!0&&(He=Dn(J,X,W));let Jt=!1,Me=!1,ln=!1;const ue=He.getUniforms(),Ge=Wt.uniforms;if(st.useProgram(He.program)&&(Jt=!0,Me=!0,ln=!0),J.id!==E&&(E=J.id,Me=!0),Jt||M!==T){st.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ue.setValue(A,"projectionMatrix",T.projectionMatrix),ue.setValue(A,"viewMatrix",T.matrixWorldInverse);const je=ue.map.cameraPosition;je!==void 0&&je.setValue(A,xt.setFromMatrixPosition(T.matrixWorld)),mt.logarithmicDepthBuffer&&ue.setValue(A,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ue.setValue(A,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Me=!0,ln=!0)}if(W.isSkinnedMesh){ue.setOptional(A,W,"bindMatrix"),ue.setOptional(A,W,"bindMatrixInverse");const Xe=W.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),ue.setValue(A,"boneTexture",Xe.boneTexture,rt))}W.isBatchedMesh&&(ue.setOptional(A,W,"batchingTexture"),ue.setValue(A,"batchingTexture",W._matricesTexture,rt),ue.setOptional(A,W,"batchingIdTexture"),ue.setValue(A,"batchingIdTexture",W._indirectTexture,rt),ue.setOptional(A,W,"batchingColorTexture"),W._colorsTexture!==null&&ue.setValue(A,"batchingColorTexture",W._colorsTexture,rt));const We=Z.morphAttributes;if((We.position!==void 0||We.normal!==void 0||We.color!==void 0)&&ht.update(W,Z,He),(Me||Wt.receiveShadow!==W.receiveShadow)&&(Wt.receiveShadow=W.receiveShadow,ue.setValue(A,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Ge.envMap.value=Lt,Ge.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&X.environment!==null&&(Ge.envMapIntensity.value=X.environmentIntensity),Me&&(ue.setValue(A,"toneMappingExposure",g.toneMappingExposure),Wt.needsLights&&Yt(Ge,ln),ct&&J.fog===!0&&et.refreshFogUniforms(Ge,ct),et.refreshMaterialUniforms(Ge,J,F,O,l.state.transmissionRenderTarget[T.id]),Qr.upload(A,k(Wt),Ge,rt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Qr.upload(A,k(Wt),Ge,rt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ue.setValue(A,"center",W.center),ue.setValue(A,"modelViewMatrix",W.modelViewMatrix),ue.setValue(A,"normalMatrix",W.normalMatrix),ue.setValue(A,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Xe=J.uniformsGroups;for(let je=0,fs=Xe.length;je<fs;je++){const ei=Xe[je];Ot.update(ei,He),Ot.bind(ei,He)}}return He}function Yt(T,X){T.ambientLightColor.needsUpdate=X,T.lightProbe.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function ee(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,X,Z){const J=lt.get(T);J.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),lt.get(T.texture).__webglTexture=X,lt.get(T.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,X){const Z=lt.get(T);Z.__webglFramebuffer=X,Z.__useDefaultFramebuffer=X===void 0};const oe=A.createFramebuffer();this.setRenderTarget=function(T,X=0,Z=0){D=T,w=X,P=Z;let J=!0,W=null,ct=!1,wt=!1;if(T){const Lt=lt.get(T);if(Lt.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(A.FRAMEBUFFER,null),J=!1;else if(Lt.__webglFramebuffer===void 0)rt.setupRenderTarget(T);else if(Lt.__hasExternalTextures)rt.rebindTextures(T,lt.get(T.texture).__webglTexture,lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Gt=T.depthTexture;if(Lt.__boundDepthTexture!==Gt){if(Gt!==null&&lt.has(Gt)&&(T.width!==Gt.image.width||T.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(T)}}const Xt=T.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(wt=!0);const Kt=lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Kt[X])?W=Kt[X][Z]:W=Kt[X],ct=!0):T.samples>0&&rt.useMultisampledRTT(T)===!1?W=lt.get(T).__webglMultisampledFramebuffer:Array.isArray(Kt)?W=Kt[Z]:W=Kt,R.copy(T.viewport),H.copy(T.scissor),q=T.scissorTest}else R.copy(nt).multiplyScalar(F).floor(),H.copy(vt).multiplyScalar(F).floor(),q=Ht;if(Z!==0&&(W=oe),st.bindFramebuffer(A.FRAMEBUFFER,W)&&J&&st.drawBuffers(T,W),st.viewport(R),st.scissor(H),st.setScissorTest(q),ct){const Lt=lt.get(T.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+X,Lt.__webglTexture,Z)}else if(wt){const Lt=X;for(let Xt=0;Xt<T.textures.length;Xt++){const Kt=lt.get(T.textures[Xt]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Xt,Kt.__webglTexture,Z,Lt)}}else if(T!==null&&Z!==0){const Lt=lt.get(T.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Lt.__webglTexture,Z)}E=-1},this.readRenderTargetPixels=function(T,X,Z,J,W,ct,wt,Ft=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(Lt=Lt[wt]),Lt){st.bindFramebuffer(A.FRAMEBUFFER,Lt);try{const Xt=T.textures[Ft],Kt=Xt.format,Gt=Xt.type;if(!mt.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-J&&Z>=0&&Z<=T.height-W&&(T.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ft),A.readPixels(X,Z,J,W,Ut.convert(Kt),Ut.convert(Gt),ct))}finally{const Xt=D!==null?lt.get(D).__webglFramebuffer:null;st.bindFramebuffer(A.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(T,X,Z,J,W,ct,wt,Ft=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(Lt=Lt[wt]),Lt)if(X>=0&&X<=T.width-J&&Z>=0&&Z<=T.height-W){st.bindFramebuffer(A.FRAMEBUFFER,Lt);const Xt=T.textures[Ft],Kt=Xt.format,Gt=Xt.type;if(!mt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Zt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Zt),A.bufferData(A.PIXEL_PACK_BUFFER,ct.byteLength,A.STREAM_READ),T.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ft),A.readPixels(X,Z,J,W,Ut.convert(Kt),Ut.convert(Gt),0);const le=D!==null?lt.get(D).__webglFramebuffer:null;st.bindFramebuffer(A.FRAMEBUFFER,le);const ve=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Ic(A,ve,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Zt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ct),A.deleteBuffer(Zt),A.deleteSync(ve),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,X=null,Z=0){const J=Math.pow(2,-Z),W=Math.floor(T.image.width*J),ct=Math.floor(T.image.height*J),wt=X!==null?X.x:0,Ft=X!==null?X.y:0;rt.setTexture2D(T,0),A.copyTexSubImage2D(A.TEXTURE_2D,Z,0,0,wt,Ft,W,ct),st.unbindTexture()};const ye=A.createFramebuffer(),Oe=A.createFramebuffer();this.copyTextureToTexture=function(T,X,Z=null,J=null,W=0,ct=null){ct===null&&(W!==0?(Vi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=W,W=0):ct=0);let wt,Ft,Lt,Xt,Kt,Gt,Zt,le,ve;const me=T.isCompressedTexture?T.mipmaps[ct]:T.image;if(Z!==null)wt=Z.max.x-Z.min.x,Ft=Z.max.y-Z.min.y,Lt=Z.isBox3?Z.max.z-Z.min.z:1,Xt=Z.min.x,Kt=Z.min.y,Gt=Z.isBox3?Z.min.z:0;else{const We=Math.pow(2,-W);wt=Math.floor(me.width*We),Ft=Math.floor(me.height*We),T.isDataArrayTexture?Lt=me.depth:T.isData3DTexture?Lt=Math.floor(me.depth*We):Lt=1,Xt=0,Kt=0,Gt=0}J!==null?(Zt=J.x,le=J.y,ve=J.z):(Zt=0,le=0,ve=0);const fe=Ut.convert(X.format),Wt=Ut.convert(X.type);let xe;X.isData3DTexture?(rt.setTexture3D(X,0),xe=A.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(rt.setTexture2DArray(X,0),xe=A.TEXTURE_2D_ARRAY):(rt.setTexture2D(X,0),xe=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,X.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,X.unpackAlignment);const re=A.getParameter(A.UNPACK_ROW_LENGTH),He=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Jt=A.getParameter(A.UNPACK_SKIP_PIXELS),Me=A.getParameter(A.UNPACK_SKIP_ROWS),ln=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,me.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,me.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Xt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Kt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Gt);const ue=T.isDataArrayTexture||T.isData3DTexture,Ge=X.isDataArrayTexture||X.isData3DTexture;if(T.isDepthTexture){const We=lt.get(T),Xe=lt.get(X),je=lt.get(We.__renderTarget),fs=lt.get(Xe.__renderTarget);st.bindFramebuffer(A.READ_FRAMEBUFFER,je.__webglFramebuffer),st.bindFramebuffer(A.DRAW_FRAMEBUFFER,fs.__webglFramebuffer);for(let ei=0;ei<Lt;ei++)ue&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,lt.get(T).__webglTexture,W,Gt+ei),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,lt.get(X).__webglTexture,ct,ve+ei)),A.blitFramebuffer(Xt,Kt,wt,Ft,Zt,le,wt,Ft,A.DEPTH_BUFFER_BIT,A.NEAREST);st.bindFramebuffer(A.READ_FRAMEBUFFER,null),st.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||lt.has(T)){const We=lt.get(T),Xe=lt.get(X);st.bindFramebuffer(A.READ_FRAMEBUFFER,ye),st.bindFramebuffer(A.DRAW_FRAMEBUFFER,Oe);for(let je=0;je<Lt;je++)ue?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,We.__webglTexture,W,Gt+je):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,We.__webglTexture,W),Ge?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Xe.__webglTexture,ct,ve+je):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Xe.__webglTexture,ct),W!==0?A.blitFramebuffer(Xt,Kt,wt,Ft,Zt,le,wt,Ft,A.COLOR_BUFFER_BIT,A.NEAREST):Ge?A.copyTexSubImage3D(xe,ct,Zt,le,ve+je,Xt,Kt,wt,Ft):A.copyTexSubImage2D(xe,ct,Zt,le,Xt,Kt,wt,Ft);st.bindFramebuffer(A.READ_FRAMEBUFFER,null),st.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Ge?T.isDataTexture||T.isData3DTexture?A.texSubImage3D(xe,ct,Zt,le,ve,wt,Ft,Lt,fe,Wt,me.data):X.isCompressedArrayTexture?A.compressedTexSubImage3D(xe,ct,Zt,le,ve,wt,Ft,Lt,fe,me.data):A.texSubImage3D(xe,ct,Zt,le,ve,wt,Ft,Lt,fe,Wt,me):T.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ct,Zt,le,wt,Ft,fe,Wt,me.data):T.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ct,Zt,le,me.width,me.height,fe,me.data):A.texSubImage2D(A.TEXTURE_2D,ct,Zt,le,wt,Ft,fe,Wt,me);A.pixelStorei(A.UNPACK_ROW_LENGTH,re),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,He),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Jt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Me),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ln),ct===0&&X.generateMipmaps&&A.generateMipmap(xe),st.unbindTexture()},this.copyTextureToTexture3D=function(T,X,Z=null,J=null,W=0){return Vi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,X,Z,J,W)},this.initRenderTarget=function(T){lt.get(T).__webglFramebuffer===void 0&&rt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?rt.setTextureCube(T,0):T.isData3DTexture?rt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?rt.setTexture2DArray(T,0):rt.setTexture2D(T,0),st.unbindTexture()},this.resetState=function(){w=0,P=0,D=null,st.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const ts={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class er{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const lm=new Qa(-1,1,1,-1,0,1);class cm extends Ie{constructor(){super(),this.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new he([0,2,0,0,2,0],2))}}const um=new cm;class eo{constructor(t){this._mesh=new ge(um,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,lm)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class hm extends er{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof we?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=_r.clone(t.uniforms),this.material=new we({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new eo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class al extends er{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const r=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class fm extends er{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class dm{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new $t);this._width=n.width,this._height=n.height,e=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hm(ts),this.copyPass.material.blending=zn,this.clock=new Eu}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}al!==void 0&&(a instanceof al?n=!0:a instanceof fm&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new $t);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class pm extends er{constructor(t,e,n=null,r=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new jt}render(t,e,n){const r=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=r}}const mm={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new jt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ji extends er{constructor(t,e=1,n,r){super(),this.strength=e,this.radius=n,this.threshold=r,this.resolution=t!==void 0?new $t(t.x,t.y):new $t(256,256),this.clearColor=new jt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(s,a,{type:kn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const m=new _n(s,a,{type:kn});m.texture.name="UnrealBloomPass.h"+f,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);const h=new _n(s,a,{type:kn});h.texture.name="UnrealBloomPass.v"+f,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),a=Math.round(a/2)}const o=mm;this.highPassUniforms=_r.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new we({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new $t(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_r.clone(ts.uniforms),this.blendMaterial=new we({uniforms:this.copyUniforms,vertexShader:ts.vertexShader,fragmentShader:ts.fragmentShader,blending:Gi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new jt,this._oldClearAlpha=1,this._basic=new vn,this._fsQuad=new eo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),r=Math.round(e/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new $t(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,e,n,r,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=ji.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=ji.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new we({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new $t(.5,.5)},direction:{value:new $t(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new we({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ji.BlurDirectionX=new $t(1,0);ji.BlurDirectionY=new $t(0,1);const Xr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class gm extends er{constructor(){super(),this.uniforms=_r.clone(Xr.uniforms),this.material=new du({name:Xr.name,uniforms:this.uniforms,vertexShader:Xr.vertexShader,fragmentShader:Xr.fragmentShader}),this._fsQuad=new eo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===de&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_l?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ml?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Sl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function es(i){const t=document.createElement("canvas");return t.width=t.height=i,t}function qr(i,t,e){const n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)}function _m(i,t,e){const n=Math.floor(i),r=Math.floor(t),s=i-n,a=t-r,o=s*s*(3-2*s),c=a*a*(3-2*a),u=qr(n,r,e),f=qr(n+1,r,e),m=qr(n,r+1,e),h=qr(n+1,r+1,e);return u+(f-u)*o+(m-u)*c+(u-f-m+h)*o*c}function Ze(i,t,e){let n=0,r=.5,s=1;for(let a=0;a<5;a++)n+=r*_m(i*s,t*s,e+a*19),r*=.5,s*=2.03;return n}function ns(i,t=!0){const e=new Ya(i);return e.wrapS=e.wrapT=is,e.anisotropy=8,e.colorSpace=t?ke:Bn,e.needsUpdate=!0,e}function vm(i,t,e=2.4){const n=es(t),r=n.getContext("2d"),s=r.createImageData(t,t),a=(o,c)=>i[(c+t)%t*t+(o+t)%t];for(let o=0;o<t;o++)for(let c=0;c<t;c++){const u=(a(c+1,o)-a(c-1,o))*e,f=(a(c,o+1)-a(c,o-1))*e,m=1/Math.hypot(u,f,1),h=(o*t+c)*4;s.data[h]=(u*m*.5+.5)*255,s.data[h+1]=(f*m*.5+.5)*255,s.data[h+2]=(m*.5+.5)*255,s.data[h+3]=255}return r.putImageData(s,0,0),ns(n,!1)}function Kn(i,t){const e=es(i),n=es(i),r=es(i),s=e.getContext("2d"),a=n.getContext("2d"),o=r.getContext("2d"),c=s.createImageData(i,i),u=a.createImageData(i,i),f=o.createImageData(i,i),m=new Float32Array(i*i);for(let h=0;h<i;h++)for(let p=0;p<i;p++){const _=t(p,h,i),v=(h*i+p)*4;c.data[v]=_.r,c.data[v+1]=_.g,c.data[v+2]=_.b,c.data[v+3]=255;const d=Math.max(0,Math.min(255,_.rough*255));u.data[v]=u.data[v+1]=u.data[v+2]=d,u.data[v+3]=255;const l=Math.max(0,Math.min(255,_.h*255));f.data[v]=f.data[v+1]=f.data[v+2]=l,f.data[v+3]=255,m[h*i+p]=_.h}return s.putImageData(c,0,0),a.putImageData(u,0,0),o.putImageData(f,0,0),{map:ns(e,!0),roughnessMap:ns(n,!1),bumpMap:ns(r,!1),normalMap:vm(m,i),size:i}}function xm(i,t=i==="brick"?1024:512){return i==="brick"?Kn(t,(e,n,r)=>{const s=Math.floor(n/(r/18)),a=Math.floor((e+s%2*(r/16))/(r/8)),o=(e+s%2*(r/16))%(r/8),c=n%(r/18),u=o<r*.012||c<r*.014,f=Ze(e/r*8,n/r*8,3),m=Ze(e/r*22,n/r*18,9),h=u?.28:.42+f*.16+(a*13+s*7)%5*.015,p=u?78:118+h*90+m*18,_=u?70:62+h*48,v=u?64:42+h*28;return{r:p,g:_,b:v,rough:u?.92:.72+f*.18,h:u?.28:.62+f*.2-m*.08}}):i==="concrete"?Kn(t,(e,n,r)=>{const s=Ze(e/r*6,n/r*6,11),a=Ze(e/r*28,n/r*28,4),o=92+s*48+a*16;return{r:o,g:o+4,b:o-2,rough:.78+s*.16,h:.45+s*.25+a*.08}}):i==="ground"?Kn(t,(e,n,r)=>{const s=Ze(e/r*5,n/r*5,21),a=Ze(e/r*24,n/r*24,8),o=70+s*40;return{r:o*.72,g:o*.78,b:o*.62,rough:.86+a*.1,h:.4+s*.3}}):i==="enamel"?Kn(t,(e,n,r)=>{const s=Ze(e/r*7,n/r*7,5),o=Ze(e/r*18,n/r*30,14)>.62;return{r:o?120:168,g:o?96:176,b:o?78:168,rough:o?.7:.32+s*.12,h:.5+s*.12}}):i==="wet"?Kn(t,(e,n,r)=>{const s=Ze(e/r*4,n/r*4,17),o=Ze(e/r*2.2+1.7,n/r*2.2,29)>.52,c=e%(r/8)<2||n%(r/8)<2,u=o?38:62+s*22;return{r:u*.7,g:u*.86,b:u,rough:o?.12+s*.08:.48+s*.2,h:c?.35:.55+s*.1-(o?.12:0)}}):i==="wood"?Kn(t,(e,n,r)=>{const s=Math.sin(e/r*40+Ze(e/r*3,n/r*8,2)*4)*.5+.5,a=Ze(e/r*10,n/r*3,6);return{r:92+s*40,g:68+s*24,b:42+s*12,rough:.7+a*.15,h:.4+s*.25}}):Kn(t,(e,n,r)=>{const s=Ze(e/r*8,n/r*8,1),a=80+s*50;return{r:a,g:a,b:a,rough:.8,h:s}})}function Mm(i=1024){return Kn(i,(t,e,n)=>{const r=Ze(t/n*5,e/n*5,41),s=t%(n/10)<3||e%(n/7)<3,a=Math.max(Math.exp(-((t/n-.28)**2*18+(e/n-.42)**2*26)),Math.exp(-((t/n-.62)**2*14+(e/n-.58)**2*22)),Math.exp(-((t/n-.46)**2*20+(e/n-.3)**2*18))),o=a>.28,c=s?34:48+r*18;return{r:o?c*.55:c*.78,g:o?c*.7:c*.86,b:o?c*.82:c*.9,rough:o?.08+a*.1:.42+r*.2,h:s?.3:.52+r*.08-a*.08}})}function Oi(i,t,e=1){if(!t)return i;i.map=t.map,i.roughnessMap=t.roughnessMap,i.normalMap=t.normalMap,i.bumpMap=t.bumpMap,i.bumpScale=.035,i.normalScale=new $t(.7,.7);for(const n of["map","roughnessMap","normalMap","bumpMap"])i[n]&&(i[n].repeat.set(e,e),i[n].needsUpdate=!0);return i.needsUpdate=!0,i}const Bi=(i,t,e)=>i+(t-i)*e,An=(i,t,e)=>Math.max(t,Math.min(i,e)),be=(i,t,e)=>{const n=An((e-i)/(t-i),0,1);return n*n*(3-2*n)};function nr(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}const Ne=nr(41754),Sn=[[0,59],[1,38],[-3,21],[-2,5],[2,-9],[6,-24],[2,-43],[-4,-53],[-4,-72]],Rn=[[3,-14],[17,-19],[26,-20],[45,-20],[49,-30]],vi=[[49,-28],[49,-35],[48,-43],[48,-49],[49,-54],[49,-62],[51,-72]],no=[[-2,5],[-10,9],[-18,6]];function Se(i,t,e){let n=1e6;for(let r=1;r<e.length;r++){const[s,a]=e[r-1],[o,c]=e[r],u=o-s,f=c-a,m=An(((i-s)*u+(t-a)*f)/(u*u+f*f),0,1);n=Math.min(n,Math.hypot(i-s-u*m,t-a-f*m))}return n}function Ue(i){return 34+3.8*Math.sin(i*.049)+2.4*Math.cos(i*.051+.55)}function kt(i,t){const e=Math.abs(i-Ue(t)),n=.56*Math.sin(i*.115+t*.035)+.49*Math.cos(t*.101-i*.024)+.34*Math.sin(t*.231+i*.213),r=Math.max(1-be(1.7,9,Se(i,t,Sn)),1-be(2,8,Se(i,t,Rn)),1-be(19,31,Math.hypot((i+1)*.84,t-22)),1-be(8,19,Math.hypot(i+4,t+65))),s=1-be(2,7,Se(i,t,vi));let a=n*(1-Math.max(r,s))+.055*Math.sin(i*.8+t*.31);return a+=be(29,66,-i)*(5+4*Math.sin(t*.039))+be(47,73,i)*(5+3*Math.cos(t*.038)),i>17&&i<50&&(a=Bi(-1.32,a,be(4.1,10,e))),a}function jn(i){return new jt(i)}function Fi(i){const t=typeof innerWidth=="number"&&innerWidth<700;return xm(i,i==="brick"?t?512:1024:512)}function ol(i){return i?.map??i??null}function Sm(i){const t=Fi("ground"),e=new Ee({vertexColors:!0,map:t.map,roughness:.86,roughnessMap:t.roughnessMap,normalMap:t.normalMap,bumpMap:t.bumpMap,bumpScale:.04});t.map.repeat.set(28,28),t.normalMap.repeat.set(28,28),t.roughnessMap.repeat.set(28,28),t.bumpMap.repeat.set(28,28);const n=new xn(230,235,216,216).rotateX(-Math.PI/2).translate(0,0,-13),r=n.attributes.position,s=n.attributes.uv,a=[],o=[jn("#2a3c34"),jn("#1c2c2a"),jn("#3a4634")],c=jn("#6d6754"),u=jn("#152226"),f=jn("#3c4442"),m=jn("#6a5330");for(let d=0;d<r.count;d++){const l=r.getX(d),S=r.getZ(d),y=kt(l,S);r.setY(d,y),s.setXY(d,l/4,S/4);const g=.5+.24*Math.sin(S*.11+l*.15)+.25*Math.sin(l*.32-S*.27),b=Ne(),w=o[0].clone().lerp(o[1],g).lerp(o[2],.32*b),P=Math.min(Se(l,S,Sn),Se(l,S,Rn),Se(l,S,no),Se(l,S,vi)),D=Math.max(1-be(14,22,Math.hypot((l+1)*.85,S-24)),1-be(2,4,Math.abs(l-15))*(1-be(41,59,Math.abs(S-17)))),E=be(8,-18,S)*be(-52,-28,S);w.lerp(m,E*.28).lerp(f,.72*D).lerp(c,(1-be(1.15,3.8,P))*(.63+b*.24)).lerp(u,1-be(-.8,-.34,y)),w.multiplyScalar(.62+b*.28),a.push(w.r,w.g,w.b)}n.setAttribute("color",new he(a,3)),n.computeVertexNormals();const h=new ge(n,e);h.receiveShadow=!0,i.add(h);const p=new xn(32,232,16,130).rotateX(-Math.PI/2),_=p.attributes.position;for(let d=0;d<_.count;d++){const l=_.getZ(d)-12;_.setXYZ(d,Ue(l)+_.getX(d)*.27,-.63,l)}p.computeVertexNormals();const v=new we({transparent:!0,toneMapped:!1,uniforms:{time:{value:0},fogColor:{value:new jt("#1a2830")},fogDensity:{value:.018}},vertexShader:`
  varying vec3 w; varying float depth; varying vec3 vView;
  void main(){w=position;vec4 v=modelViewMatrix*vec4(position,1.);depth=-v.z;vView=v.xyz;gl_Position=projectionMatrix*v;}
 `,fragmentShader:`precision highp float; varying vec3 w; varying float depth; varying vec3 vView; uniform float time; uniform vec3 fogColor; uniform float fogDensity;
  void main(){
   float center=34.+3.8*sin(w.z*.049)+2.4*cos(w.z*.051+.55);
   float b=abs(w.x-center);
   float ripple=sin(w.z*5.+sin(w.x*2.7-time*.7)*1.6-time*2.);
   float run=sin(w.z*11.+w.x*1.1-time*3.1);
   float spark=pow(.5+.5*sin(w.x*18.+w.z*9.-time*4.2),18.);
   float wave=pow(.5+.5*ripple,7.)*.08+pow(.5+.5*run,10.)*.03+spark*.16;
   vec3 c=mix(vec3(.012,.03,.05),vec3(.03,.08,.11),smoothstep(2.9,7.5,b)*.72);
   c=mix(c,vec3(.16,.30,.34),wave+pow(max(0.,1.-depth*.017),2.)*.10);
   float amber=exp(-pow((b-6.1)*.92,2.)-pow((w.z+19.2)*.34,2.))*pow(.5+.5*ripple,7.)*.55;
   float lamp=exp(-pow((b-5.4)*.7,2.)-pow((w.z+20.0)*.22,2.))*spark*.35;
   c=mix(c,vec3(.86,.58,.24),amber+lamp);
   float fres=pow(1.-clamp(normalize(-vView).y,0.,1.),2.4);
   c=mix(c,vec3(.08,.14,.18),fres*.28);
   float edge=smoothstep(3.2,4.5,b);
   c=mix(c,fogColor,edge*.7);
   float f=1.-exp(-pow(depth*fogDensity*1.55,2.));
   float alpha=1.-smoothstep(4.15,4.55,b);
   gl_FragColor=vec4(mix(c,fogColor,clamp(f,0.,.96)),alpha);
  }`});return i.add(new ge(p,v)),{waterMat:v,brick:Fi("brick"),concrete:Fi("concrete"),enamel:Fi("enamel"),wet:Fi("wet"),wood:Fi("wood")}}function ym(i,t){const e=[],n=new Map,r=new Te;let s="";function a(I,N){const U=s;s=I;try{N()}finally{s=U}}const o={box:new Mi(1,1,1),cyl:new _i(.5,.5,1,12),fir:new xr(.5,1,10),stone:new ja(.54,0),ball:new $a(.52,2),roof:new _i(1,1,1,3,1,!1,Math.PI)},c={enamel:Oi(new Ee({color:16777215,roughness:.36,metalness:.24}),t.enamel?.map?t.enamel:null,2),wet:Oi(new Ee({color:16777215,roughness:.22,metalness:.28}),t.wet?.map?t.wet:null,3),sheen:new vn({color:16777215,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,blending:Gi}),metal:new Ee({color:16777215,roughness:.52,metalness:.38}),matte:Oi(new Ee({color:16777215,roughness:.9}),t.wood?.map?t.wood:null,2),brk:Oi(new Ee({color:16777215,roughness:.88}),t.brick?.map?t.brick:null,3),conc:Oi(new Ee({color:16777215,roughness:.82}),t.concrete?.map?t.concrete:null,2),leaf:new Ee({color:16777215,roughness:.9}),glow:new vn({color:16777215,toneMapped:!1}),grass:new Ee({color:16777215,roughness:.92,side:Qe})};!t.brick?.map&&t.brick&&(c.brk.map=ol(t.brick)),!t.concrete?.map&&t.concrete&&(c.conc.map=ol(t.concrete));const u={value:0};function f(I,N,U){I.userData.wind=u,I.onBeforeCompile=O=>{O.uniforms.uTime=u,O.vertexShader=`uniform float uTime;
`+O.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    #ifdef USE_INSTANCING
      float phase=instanceMatrix[3].x*.37+instanceMatrix[3].z*.29;
    #else
      float phase=0.;
    #endif
    float h=max(transformed.y,0.);
    transformed.x+=sin(uTime*${U.toFixed(2)}+phase)*${N.toFixed(3)}*h;
    transformed.z+=cos(uTime*${(U*.81).toFixed(2)}+phase*1.27)*${(N*.58).toFixed(3)}*h;`)},I.customProgramCacheKey=()=>`sway-${N}-${U}`}f(c.grass,.11,1.35),f(c.leaf,.045,.92);const m=new Ie,h=[];for(let I=0;I<7;I++){const N=I/7*Math.PI*2,U=.08+I%3*.03,O=.55+I%4*.12,F=Math.cos(N)*.16,Q=Math.sin(N)*.16;h.push(F-.03,0,Q,F+.03,0,Q,F+Math.cos(N)*U,O,Q+Math.sin(N)*U)}m.setAttribute("position",new he(h,3)),m.computeVertexNormals(),o.tuft=m;const p=new Ie,_=[],v=[],d=16;function l(I,N,U){const O=I/d*Math.PI*2;return[Math.cos(O)*N*(.94+.08*Math.sin(I*7)),0,Math.sin(O)*N,U]}function S(I,N,U){for(const O of[I,N,U])_.push(O[0],O[1],O[2]),v.push(O[3],O[3],O[3])}for(let I=0;I<d;I++){const N=l(I,.54,.48),U=l(I+1,.54,.48),O=l(I,1,0),F=l(I+1,1,0);S([0,0,0,1],U,N),S(N,U,O),S(U,F,O)}p.setAttribute("position",new he(_,3)),p.setAttribute("color",new he(v,3)),p.computeVertexNormals(),o.sheen=p;function y(I,N,U,O,F,Q,at,nt,vt,Ht=0,zt=0,L=0){const G=I+":"+N+":"+s;n.has(G)||n.set(G,{geo:I,mat:N,layer:s,list:[]}),n.get(G).list.push([U,O,F,Q,at,nt,vt,zt,Ht,L])}function g(I,N,U,O,F,Q,at,nt="matte",vt=0,Ht=0,zt=0){y("box",nt,I,N,U,O,F,Q,at,vt,Ht,zt)}function b(I,N,U,O,F,Q,at="matte",nt=0){g(I,kt(I,N)+O/2+nt,N,U,O,F,Q,at)}function w(I,N,U,O){e.push([I,N,U/2,O/2])}function P(I,N,U=4.8,O="#434f47"){const F=kt(I,N);y("cyl","metal",I,F+U/2,N,.17,U,.17,O),g(I+.43,F+U,N,.94,.13,.19,O,"metal"),g(I+.83,F+U-.08,N,.51,.21,.33,"#887771","metal"),g(I+.83,F+U-.205,N,.39,.04,.24,"#ffd289","glow"),y("cyl","metal",I+.83,F+U-.28,N,.22,.1,.22,"#3a403c");const Q=new Mn("#ffc480",38,14,2);Q.position.set(I+.83,F+U-.34,N),i.add(Q)}function D(I,N,U,O,F,Q,at){const nt=Math.atan2(Q,O/2);g(I-O/4,N+Q/2,U,Math.hypot(O/2,Q)+.12,.19,F,at,"metal",0,0,nt),g(I+O/4,N+Q/2,U,Math.hypot(O/2,Q)+.12,.19,F,at,"metal",0,0,-nt),g(I,N+Q+.04,U,.16,.18,F+.14,"#56605a","metal");for(let vt=-F/2+.24;vt<F/2;vt+=.57)g(I-O/4,N+Q/2+.13,U+vt,Math.hypot(O/2,Q),.045,.074,"#68706a","metal",0,0,nt),g(I+O/4,N+Q/2+.13,U+vt,Math.hypot(O/2,Q),.045,.074,"#68706a","metal",0,0,-nt)}function E(I,N,U,O,F="metal"){const Q=new V(...I),at=new V(...N),nt=at.clone().sub(Q),vt=Q.clone().lerp(at,.5),Ht=new Zi().setFromUnitVectors(new V(0,1,0),nt.clone().normalize()),zt=new yn().setFromQuaternion(Ht);g(vt.x,vt.y,vt.z,U,nt.length(),U,O,F,zt.y,zt.x,zt.z)}function M(I,N,U=kt(I,N)){for(let O=0;O<3;O++)g(I,U+.51,N+(O-1)*.14,1.78,.09,.13,O===1?"#8a7858":"#6e634e");for(const O of[-.68,.68])g(I+O,U+.26,N,.085,.52,.49,"#303f3c","metal"),g(I+O,U+.73,N-.29,.1,.76,.09,"#46554a","metal");for(let O=0;O<2;O++)g(I,U+.87+O*.14,N-.312,1.79,.11,.09,"#887558")}function R(I,N,U,O=0){const F=kt(I,N),Q=Ne()*Math.PI,at=O?["#394e43","#53644a","#617257"]:["#274841","#3c5a4d","#56725a"];y("cyl","matte",I,F+U*.42,N,U*.077,U*.84,U*.08,"#594e41",Q,0,.05);for(let nt=0;nt<7;nt++){let vt=at[nt<2?0:nt<5?1:2],Ht=U*(.62-nt*.07);y("fir","leaf",I+(nt%2?.08:-.07)*U*.18,F+U*(.36+nt*.11),N+.08*nt,Ht,U*(.34-nt*.028),Ht*(.88+Ne()*.18),vt,Q+nt*.7,0,.03*(nt%2?1:-1)),y("ball","leaf",I+Math.cos(Q+nt)*U*.12,F+U*(.48+nt*.09),N+Math.sin(Q+nt)*U*.12,Ht*.42,Ht*.28,Ht*.4,vt,Q)}}function H(I,N,U){const O=kt(I,N);y("cyl","matte",I,O+U*.39,N,.14,U*.78,.14,"#afa992");for(let F=0;F<6;F++){const Q=O+U*(.33+F*.091),at=F*2.39;E([I,Q,N],[I+Math.cos(at)*U*.21,Q+U*.22,N+Math.sin(at)*U*.21],.071,"#787f68","matte"),g(I+.013,Q-.25,N,.15,.046,.15,"#505044")}for(let F=0;F<8;F++){const Q=F*2.15,at=F%2?"#c4a15a":"#8d8a52";y("ball","leaf",I+Math.cos(Q)*U*.22,O+U*(.68+F*.04),N+Math.sin(Q)*U*.22,U*.34,U*.28,U*.32,at,Q),y("ball","leaf",I+Math.cos(Q+.6)*U*.3,O+U*(.78+F*.03),N+Math.sin(Q+.6)*U*.28,U*.22,U*.18,U*.2,F%2?"#d2b56a":"#9a9458",Q+.4)}}function q(){for(const{geo:I,mat:N,list:U,layer:O}of n.values()){const F=new ou(o[I],c[N],U.length);for(let Q=0;Q<U.length;Q++){const[at,nt,vt,Ht,zt,L,G,j,xt,Et]=U[Q];r.position.set(at,nt,vt),r.scale.set(Ht,zt,L),r.rotation.set(j,xt,Et),r.updateMatrix(),F.setMatrixAt(Q,r.matrix),F.setColorAt(Q,jn(G))}F.userData.part=O,F.castShadow=!["grass","glow","sheen"].includes(N),F.receiveShadow=!["glow","sheen"].includes(N),N==="sheen"&&(F.renderOrder=7),i.add(F)}}return{solids:e,group:a,add:y,box:g,groundbox:b,barrier:w,pole:P,roof:D,beam:E,bench:M,pine:R,birch:H,flush:q,geos:o,mats:c,windTime:u}}const fr={x:49,z:-54,w:7.8,d:6.4},Em=[{id:"postNote",x:44.9,z:-47.7,name:"Журнал дорожного поста",map:"Шлагбаум",kind:"ВОСТОЧНЫЙ БЕРЕГ · ДОРОЖНЫЙ ПОСТ"},{id:"postSignal",x:49,z:-53.9,name:"Резервная рация",map:"Дорожный пост",kind:"ДОРОЖНЫЙ ПОСТ · КАНАЛ 54"}],bm=(i,t)=>Math.abs(i-fr.x)<fr.w/2-.16&&Math.abs(t-fr.z)<fr.d/2+.18;function jl(i){return i.postSignal?"sent":i.choice?i.postNote?"ready":"no-note":"no-signal"}function Tm(i){return jl(i)==="ready"?{...i,postSignal:!0}:i}function wm(i,t){const{x:e,z:n,w:r,d:s}=fr,a=kt(e,n),o=n+s/2,c=n-s/2,u=nr(54954),{box:f,beam:m,barrier:h,roof:p,group:_,add:v}=t,d="#a69d75",l="#526b63",S="#357779",y="#fbc785";f(e,a+.13,n,r,.25,s,"#626968","conc"),f(e,a+1.62,c,r,3.24,.23,d,"brk"),h(e,c,r,.28);for(const U of[-1,1]){const O=e+U*r/2;f(O,a+1.62,n,.23,3.24,s,d,"brk"),h(O,n,.26,s),f(O,a+.68,n+1.07,.26,.23,1.56,"#665c4d","enamel")}for(const U of[-1,1]){const O=e+U*2.52;f(O,a+1.61,o,2.77,3.22,.25,d,"brk"),h(O,o,2.77,.25),f(e+U*1.1,a+1.17,o+.16,.17,2.25,.25,l,"enamel"),f(O,a+1.94,o+.145,1.48,1.33,.16,l,"enamel"),f(O,a+1.94,o+.237,1.23,1.1,.04,U>0?"#facd83":"#6f8985",U>0?"glow":"enamel"),f(O,a+1.94,o+.274,.084,1.19,.065,l,"enamel"),f(O,a+1.97,o+.274,1.31,.074,.065,l,"enamel"),f(O,a+1.27,o+.223,1.58,.13,.43,"#a4a698","conc")}f(e,a+2.75,o,2.38,.86,.27,d,"brk"),_("post-roof",()=>p(e,a+3.26,n,8.52,7.06,1,"#4e6570"));for(let U=0;U<13;U++)f(e+(U-6)*.61,a+.16,o+1.09,.587,.19,1.95,U%3?"#5c6e6c":"#466364","wet");f(e,a+.61,n-1.44,2.33,.96,.93,"#765c4d"),h(e,n-1.44,2.33,.91),f(e,a+1.19,n-1.42,1.03,.32,.5,S,"enamel"),f(e+.16,a+1.23,n-1.147,.65,.14,.025,"#c7ce88","glow"),f(e-.39,a+1.24,n-1.12,.074,.09,.04,"#353f3c","metal"),m([e-.4,a+1.34,n-1.37],[e-.58,a+2.13,n-1.45],.04,"#babea5"),f(e-1.78,a+.49,n-.9,.56,.67,.56,"#836c53","wet"),h(e-1.78,n-.9,.56,.56),f(e+.2,a+2.8,n+.11,.52,.09,.36,y,"glow"),f(e+2.9,a+3.55,n-2.4,.08,1.4,.08,"#6d746c","metal"),f(e+2.9,a+4.28,n-2.4,.16,.08,.16,"#ff5a42","glow");const g=new Mn("#ffbb78",31,8,2);g.position.set(e+.2,a+2.64,n+.11),i.add(g);const b=new Mn("#ffba74",18,7,2);b.position.set(e+2.52,a+1.98,o+.74),i.add(b);const w=44.5,P=-48.9,D=kt(w,P);f(w,D+.61,P,.21,1.22,.23,"#4d6c6d","enamel"),h(w,P,.28,.28);for(let U=0;U<10;U++)f(w+(U-3)*.255,D+.94+U*.038,P+.105,.266,.15,.115,U%2?"#e1c89d":"#9f654f","enamel",0,0,.135);f(w-.14,D+.3,P+1,.82,.59,.56,"#7f6955"),h(w-.14,P+1,.67,.47),f(w-.14,D+.64,P+1.1,.33,.06,.22,"#ecd397","matte",.27);const E=46.56,M=-43.7,R=kt(E,M);f(E,R+1.24,M,.17,2.48,.2,"#436063","enamel"),h(E,M,.24,.24),f(E,R+2.25,M+.07,2.39,.51,.19,"#244f62","enamel");const H=document.createElement("canvas");H.width=512,H.height=92;const q=H.getContext("2d");q.fillStyle="#234d60",q.fillRect(0,0,512,92),q.fillStyle="#e6d9a8",q.textAlign="center",q.font="bold 54px sans-serif",q.fillText("КЕМЕРОВО",256,65);const I=new Ya(H);I.colorSpace=ke;const N=new ge(new xn(2.28,.455),new Ee({map:I,roughness:.7}));N.position.set(E,R+2.26,M+.177),N.userData.signText="КЕМЕРОВО",i.add(N);for(let U=0;U<19;U++){const O=45+u()*8,F=-47+u()*6;v("stone","wet",O,kt(O,F)+.041,F,.3+u()*.7,.042,.3+u()*.4,U%3?"#576d6d":"#8c8268",u()*6.28)}}const Yr=[{id:"battery",x:-6,z:27,name:"Чемодан",map:"Станция",kind:"СТАНЦИЯ · ПЕРОН"},{id:"signal",x:10.7,z:32.53,name:"Записка сигнальщика",map:"Семафор",kind:"СТАНЦИЯ · СЕМАФОР"},{id:"ferry",x:42.12,z:-31.52,name:"Ключ от парома",map:"Причал",kind:"ТОМЬ · СТАРЫЙ ПРИЧАЛ"},{id:"log",x:-14,z:7,name:"Журнал смены",map:"Пакгауз",kind:"ЗАПАСНАЯ ПЛАТФОРМА"},{id:"look",x:49,z:-27,name:"Осмотреть долину",map:"Мост",kind:"ТОМЬ · СМОТРОВАЯ"},{id:"radio",x:-3.7,z:-64.3,name:"Пульт связи",map:"Ретранслятор",kind:"ЛЕСНАЯ РЕТРАНСЛЯЦИЯ"},...Em],$n=(i,t)=>Math.abs(t+20)<2.06&&Math.abs(i-Ue(-20))<9.5?Math.max(.74,kt(i,t)):kt(i,t);function Am(i,t,e){return i<-54||i>55||t<-79||t>55||kt(i,t)<-.62&&$n(i,t)<.69?!1:!e.some(([n,r,s,a])=>Math.abs(i-n)<s+.3&&Math.abs(t-r)<a+.3)}function Rm(i,t){const{group:e,add:n,box:r,groundbox:s,barrier:a,pole:o,roof:c,beam:u,bench:f,birch:m,pine:h}=t,p="#aeaba0",_="#2c756f",v="#53b3a5",d=-12,l=23,S=kt(d,l),y=l+3;r(d,S+.31,l,13.4,.62,6.6,p,"conc"),r(d,S+2.35,l,12.6,3.8,5.9,"#b68068","brk"),a(d,l,12.8,6.05),r(d,S+4.23,y,13,.24,.25,"#4e5853","metal"),r(d,S+.72,y,13,.46,.39,"#9b9d8b","conc"),c(d,S+4.31,l,14,6.9,1.3,"#3b5f6e");for(let L=0;L<5;L++){const G=d-5+L*2.52;if(r(G,S+2.38,y+.02,1.52,1.8,.28,"#1d3334"),r(G,S+2.41,y+.16,1.18,1.5,.05,L===2?"#433f33":"#ffb85c","glow"),r(G,S+2.42,y+.24,1.28,.07,.07,v,"enamel"),r(G,S+2.42,y+.24,.07,1.58,.07,v,"enamel"),r(G,S+2.42,y+.25,.04,1.5,.04,"#d7c39a","enamel"),r(G,S+2.42,y+.25,1.16,.04,.04,"#d7c39a","enamel"),r(G,S+1.57,y+.23,1.6,.14,.56,p,"conc"),r(G,S+3.33,y+.21,1.67,.17,.46,p,"conc"),L!==2){const j=new Mn("#ffb066",12,4.6,2);j.position.set(G,S+1.55,y+1.15),i.add(j)}}for(const L of[d-6.15,d+6.15])r(L,S+2.42,y+.08,.4,3.43,.34,"#a5a18e","conc"),r(L,S+3.91,y+.14,.51,.22,.46,v,"conc");r(d,S+3.76,y+.28,3.4,.5,.13,"#504e3e","metal");const g=document.createElement("canvas");g.width=512,g.height=92;const b=g.getContext("2d");b.fillStyle="#1b5253",b.fillRect(0,0,512,92),b.fillStyle="#e7dacc",b.font="bold 45px sans-serif",b.textAlign="center",b.fillText("НОВОКУЗНЕЦК",256,62);const w=new Ya(g);w.colorSpace=ke;const P=new ge(new xn(3.2,.53),new Ee({map:w,roughness:.8}));P.position.set(d,S+3.77,y+.37),P.userData.signText="НОВОКУЗНЕЦК",i.add(P);const D=d-5.3,E=S+4.5;n("cyl","matte",D,E,y+.25,.82,.16,.82,"#e1d6b4",0,Math.PI/2),u([D,E,y+.35],[D+.18,E-.12,y+.35],.045,"#343c35","matte"),u([D,E,y+.35],[D+.25,E-.31,y+.35],.033,"#343c35","matte");for(let L=0;L<18;L++)r(-4+L*.99,.06,28.5,.96,.2,4,L%3?"#607879":"#435966","wet");for(let L=0;L<16;L++)r(-4+L*1.04,.181,30.23,.9,.026,.13,"#dbad65");for(const L of[-4,3.5,10.7])r(L,1.34,26.83,.18,2.7,.18,_,"enamel"),r(L,2.78,26.73,.24,.23,3.3,_,"enamel");r(3.4,2.96,26.8,15.2,.12,3.15,"#426b74","enamel");for(let L=0;L<25;L++)r(-4.05+L*.61,3.04,26.8,.064,.045,3.22,"#a2a292","metal");f(1.7,27.28,.13),f(6.6,27.28,.13),o(-.9,36),o(8.7,19),o(-7,12,4.1),r(-6,.36,27,.76,.53,.44,"#866848","matte",.23),r(-6,.62,27,.76,.08,.42,"#4d5140","metal",.23),r(-6,.73,27.08,.22,.13,.09,"#f1bd61","glow");for(const[L,G]of[[-8.3,28],[-7.5,28.5],[-5.7,29.3]])s(L,G,.77,.62,.72,"#775f44");for(let L=-35;L<51;L+=.83){r(14.98,kt(15,L)+.035,L,2.78,.14,.28,L%3?"#6d5b45":"#5c4c3a","matte");for(const G of[-.92,.92])r(15+G,kt(15,L)+.12,L,.05,.08,.08,"#8a8174","metal");for(const G of[-.74,.74])r(15+G,kt(15,L)+.175,L,.09,.11,.88,"#9aa39c","metal")}for(const L of[14.5,22.3]){const G=kt(15,L);r(15,G+1.65,L,2.86,1.8,7.23,L>15?"#a25341":"#8b4c42","enamel"),r(15,G+.56,L,2.87,.37,7.57,"#393e34","metal"),a(15,L,2.94,7.5);for(let j=0;j<13;j++){const xt=L-3.52+j*.59;for(const Et of[-1,1])r(15+Et*1.46,G+1.65,xt,.085,1.83,.095,L>15?"#b66f55":"#bc7a56","enamel")}for(const j of[-2.75,2.75])for(const xt of[-1.05,1.05])n("cyl","metal",15+xt,G+.46,L+j,.62,.21,.62,"#393e36",0,0,Math.PI/2);r(15,G+2.64,L,2.99,.23,7.36,"#686d5e","metal")}for(let L=-39;L<=51;L+=18){const G=kt(19,L);r(19,G+2.9,L,.19,5.8,.19,"#696351"),r(19,G+5.25,L,1.46,.17,.23,"#79715b");for(const j of[-.55,.55])n("cyl","conc",19+j,G+5.52,L,.19,.28,.19,"#8e9b86"),L<43&&u([19+j,G+5.61,L],[19+j,kt(19,L+18)+5.61,L+18],.027,"#575852")}const M=-20,R=5,H=kt(M,R);r(M,H+1.52,R,7.2,3.05,6.5,"#cac4a0","brk"),a(M,R,7.2,6.5),c(M,H+3.08,R,8.35,7,.94,"#575e4f"),r(M+3.64,H+1.46,R,.23,2.36,2.65,"#605a44","metal");for(let L=0;L<9;L++)r(M+3.78,H+1.47,R-1.18+L*.28,.05,2.29,.033,"#827760","metal");for(const L of[2.4,7.6])r(-15.8,H+1.31,L,.17,2.7,.17,"#7b765c");r(-15.55,H+2.74,5,2.32,.16,5.72,"#6a7160","metal",0,0,-.17),f(-14.6,7.1,H),r(-14.25,H+.64,7.02,.37,.075,.29,"#d7c091","matte",.33),o(-15.4,3.6,3.8);const q=Ue(-20);for(let L=0;L<39;L++)r(q-9.45+L*.493,.69,-20,.464,.16,4.05,L%3?"#8f7761":"#a99470");for(const L of[-21.92,-18.08]){for(let G=-9;G<=9;G+=2.25)r(q+G,1.29,L,.17,1.13,.19,"#766853");for(const G of[1.71,1.17])r(q,G,L,19.1,.145,.12,"#8b7b63")}for(const L of[-6.4,6.4])for(const G of[-21.3,-18.7])r(q+L,-.31,G,.63,2.12,.59,p,"conc");for(let L=0;L<8;L++)r(46+L*.7,kt(49,-27)+.05,-28.6,.59,.22,2.7,"#8f8975","conc");f(48.9,-28.8,kt(49,-27)),o(48,-23,3.9);for(let L=0;L<5;L++)r(46.35+L*1.4,kt(49,-27)+.47,-30.02,.145,.88,.17,"#6f685c","metal");r(49.15,kt(49,-27)+.93,-30,6.2,.12,.14,"#9e9277","metal");const I=-4,N=-65,U=kt(I,N),O=7.5,F=6.9;r(I,U+.1,N,O,.21,F,"#9a967e","conc"),r(I,U+1.6,N-F/2,O,3.1,.26,"#ada58c","brk"),r(I-O/2,U+1.6,N,.26,3.1,F,"#c1b399","brk"),r(I+O/2,U+1.6,N,.26,3.1,F,"#c1b399","brk");for(const L of[-2.43,2.43])r(I+L,U+1.58,N+F/2,2.63,3.13,.29,"#c5b899","brk");r(I,U+2.75,N+F/2,2.25,.78,.28,"#a9a385","brk");for(const L of[-1.13,1.13])r(I+L,U+1.2,N+F/2,.12,2.45,.36,"#4a584b","metal");r(I,U+2.4,N+F/2,2.33,.16,.34,"#4a584b","metal"),e("relay-roof",()=>c(I,U+3.13,N,8.55,7.91,.89,"#626b54")),a(I,N-F/2,O,.32),a(I-O/2,N,.29,F),a(I+O/2,N,.29,F);for(const L of[-2.43,2.43])a(I+L,N+F/2,2.64,.33);o(I+4.5,N+4.7,3.7),r(I,U+.47,N-1.22,2.1,.78,.82,"#776653","matte"),r(I,U+1.04,N-1.19,1.34,.34,.58,"#6e7860","metal"),r(I,U+1.23,N-1.18,1.32,.035,.54,"#465245","metal");for(let L=0;L<4;L++)r(I-.46+L*.29,U+1.258,N-1.16,.11,.029,.12,L===2?"#f8a365":"#accda0","glow");a(I,N-1.22,2.12,.86),r(I,U+2.68,N,.42,.13,.39,"#ffd08d","glow");const Q=new Mn("#ffbb78",78,14,2);Q.position.set(I,U+2.35,N+.47),i.add(Q);const at=5.1,nt=-68,vt=kt(at,nt);for(const L of[-1,1])for(const G of[-1,1])u([at+L*1.33,vt,nt+G*1.33],[at+L*.34,vt+14,nt+G*.34],.15,"#859286");for(let L=0;L<7;L++){const G=vt+L*2,j=G+2,xt=1.33-L*.141,Et=xt-.141;for(const Vt of[-1,1])u([at-xt,G,nt+Vt*xt],[at+Et,j,nt+Vt*Et],.075,L%2?"#827975":"#687f72"),u([at+Vt*xt,G,nt-xt],[at+Vt*Et,j,nt+Et],.075,"#677f73"),u([at-xt,G,nt+Vt*xt],[at+xt,G,nt+Vt*xt],.083,"#a0a494")}r(at,vt+14.76,nt,.077,1.64,.077,"#849082","metal");const Ht=new ge(new Jn(.15,14,12),new vn({color:"#ff4a38",toneMapped:!1}));Ht.position.set(at,vt+15.62,nt),Ht.userData.beacon=!0,i.add(Ht);const zt=new Mn("#ff3a2a",16,9,2);zt.position.copy(Ht.position),zt.userData.beaconLight=!0,i.add(zt),a(at,nt,2.65,2.65);for(let L=0;L<730;L++){const G=(Ne()-.5)*176,j=Ne()*191-104;if(G>43&&G<55&&j<-39&&j>-60||Se(G,j,vi)<3.15||Math.abs(G-Ue(j))<7.7||Se(G,j,Sn)<5.4||Se(G,j,Rn)<4.4||Se(G,j,[[-2,5],[-10,9],[-18,6]])<3.3||Math.abs(G+2)<23&&j>-1&&j<49||G>10.9&&G<20.7&&j>-45&&j<53||Math.abs(G)<12&&Math.abs(j+66)<11||Math.hypot(G-49,j+25)<9||Math.hypot(G-43,j+31.8)<5)continue;const xt=2.2+Ne()*5.9;Ne()<.16?m(G,j,xt*.82):h(G,j,xt,Ne()<.35?1:0),xt>4&&G>-52&&G<55&&j>-84&&j<58&&a(G,j,.7,.7)}for(let L=0;L<4900;L++){const G=(Ne()-.46)*125,j=Ne()*149-88,xt=kt(G,j),Et=Se(G,j,Sn),Vt=Se(G,j,Rn);if(G>43&&G<54&&j<-48&&j>-60||xt<-.7||Math.min(Et,Vt)<1.9||G>-19&&G<18&&j>13&&j<31||Math.abs(G+4)<4.2&&Math.abs(j+65)<4.4||Math.abs(G-15)<1.94&&j>-41)continue;const se=.24+Ne()*.7;n("tuft","grass",G,xt,j,se*1.05,se*1.18,se*1.05,L%3===0?"#8a8a52":L%3===1?"#5d734c":"#6f8358",Ne()*6.28)}for(let L=0;L<263;L++){const G=(Ne()-.48)*154,j=Ne()*172-97,xt=kt(G,j);if(G>43&&G<55&&j<-39&&j>-60||Math.min(Se(G,j,Sn),Se(G,j,Rn),Se(G,j,vi))<3||xt<-.6)continue;const Et=.2+Ne()*1.8;n("stone","conc",G,xt+Et*.19,j,Et,Et*.71,Et*.89,L%3?"#7b877c":"#a8a99a",Ne()*6.28,.22),Et>1.35&&!(G>-22&&G<21&&j>3&&j<50)&&Math.hypot(G+4,j+65)>8&&Math.hypot(G-49,j+27)>5&&a(G,j,Et*.68,Et*.61)}for(let L=0;L<9;L++){const G=-47-L*3.6,j=20+L*4.2,xt=5+Ne()*6,Et=kt(G,j);r(G,Et+2.3,j,5.6,4.6,7.3,"#52645f","conc"),n("cyl","brk",G+2,Et+xt*.53,j-2,1.24,xt,1.24,"#aaa59a"),n("cyl","metal",G+2,Et+xt*1.03,j-2,1.45,.47,1.45,"#8d8879")}for(const[L,G]of[[1,-7],[9,-24],[-.7,-44],[-1.8,-53],[21,-21]]){const j=kt(L,G);r(L,j+.49,G,.16,.98,.18,"#5d6558","metal"),r(L,j+.96,G,.2,.15,.2,"#ffc980","glow")}}const ll={platform:{x:-2.3,z:35.8,yaw:.67,button:"Осмотреть перрон"},forest:{x:4.7,z:-3.8,yaw:.06,button:"Осмотреть берёзовый лес"},river:{x:24,z:-20,yaw:-Math.PI/2,button:"Осмотреть мост через Томь"},post:{x:48,z:-40.7,yaw:0,button:"Начать у дорожного поста",flags:{battery:!0,tuned:!0,choice:"record"}}};function Cm(i,t){const{add:e,box:n,beam:r,barrier:s,group:a}=t,o=nr(54931),c=["#dc9c49","#bf762e","#dcb45b","#a15e39","#f1c96d","#b98b49"],u=["#aa663d","#986742","#bf8c50","#c59b57","#805649"],f=(h,p)=>{const _=new Mn("#ffc490",22,7,2);_.position.set(h,kt(h,p)+1.15,p),i.add(_)},m=[[-4,-11,5.9],[-5.7,-15.8,6.6],[-7.6,-21,5.1],[-3.4,-25.8,6.2],[9.5,-8.7,5.6],[11.3,-13.1,4.7],[12.9,-28,6.1],[12.6,-33,6],[-5.7,-35,7.5],[-7.8,-39,6.8],[8.8,-42,6.4],[13.2,-46,5.4]];a("gold-grove",()=>{for(const[h,p,_]of m){const v=kt(h,p),d=(o()-.5)*.8,l=(o()-.5)*.6;r([h,v,p],[h+d,v+_*.91,p+l],.21,"#c7c2ac"),s(h,p,.49,.49);for(let S=0;S<8;S++){const y=o()*6.28,g=.72+o()*.94,b=.48+S*.051,w=h+d*b,P=p+l*b,D=w+Math.cos(y)*g,E=P+Math.sin(y)*g;r([w,v+_*b,P],[D,v+_*b+.86,E],.075,"#9b9686"),n(w,v+_*b-.33,P+.105,.215,.044+o()*.1,.012,S%2?"#544443":"#817c68","matte",0,0,(o()-.5)*.59);const M=c[Math.floor(o()*c.length)],R=1.48+o()*1.23;e("ball","leaf",D,v+_*b+1.12,E,R,R*.79,R*.88,M,y,.12,.17),e("ball","leaf",D+Math.cos(y)*.37,v+_*b+1.52,E+Math.sin(y)*.34,R*.58,R*.63,R*.65,c[(S+2)%c.length],y+.69),e("ball","leaf",D+Math.cos(y+.8)*R*.28,v+_*b+1.34,E+Math.sin(y+.8)*R*.24,R*.36,R*.3,R*.34,c[(S+4)%c.length],y+1.1)}}for(let h=0;h<250;h++){const p=-9+o()*25,_=-50+o()*48,v=Se(p,_,Sn);if(v<1.6||v>6.1||Se(p,_,Rn)<1.9)continue;const d=kt(p,_)+.034,l=.13+o()*.23;e("stone","matte",p,d,_,l,.05,l*.52,u[h%u.length],o()*6.28)}for(const[h,p]of[[-2,-10],[6.4,-18.9],[1.3,-32],[-1.2,-42.9]]){const _=kt(h,p);n(h,_+.51,p,.16,1.02,.16,"#3f5b5e","enamel"),n(h,_+1.03,p,.19,.12,.21,"#fab475","glow"),f(h,p)}}),a("waterline",()=>{for(let h=0;h<120;h++){const p=-57+o()*75,_=h%2?1:-1,v=Ue(p)+_*(5.6+o()*3);if(Math.abs(p+20)<3.05||Math.hypot(v-43,p+31.8)<3.3)continue;const d=kt(v,p);if(d<-.78)continue;const l=.21+o()*.67;e("stone","wet",v,d+l*.13,p,l,l*.52,l*.82,h%3?"#667d87":"#81939a",o()*6.28);for(let S=0;S<2;S++)e("tuft","grass",v+(o()-.5)*.7,d-.025,p+(o()-.5)*.8,.53,.44+o()*.69,.51,h%3?"#ad8d58":"#6e836f",o()*6.28,.18)}for(let h=0;h<112;h++){const p=-65+o()*88,_=Ue(p)+(o()-.5)*11.3;kt(_,p)>-.69||Math.abs(p+20)<1||n(_,-.594,p,.16+o()*.56,.009,.038+o()*.07,h%3?"#508597":"#8cb4b8","enamel",.08*(o()-.5))}}),a("bridge-details",()=>{const h=Ue(-20);for(const p of[-8.7,8.7])for(const _ of[-21.92,-18.08])n(h+p,.95,_,.34,.43,.33,"#485d63","enamel"),n(h+p,1.45,_,.21,.23,.22,"#47646b","enamel"),n(h+p,1.57,_,.22,.05,.22,"#adc7c1","metal"),n(h+p,1.45,_+.119,.15,.075,.023,"#e5af70","glow");for(const p of[-6,0,6])for(const _ of[-21.9,-18.1]){n(h+p,1.69,_,.25,.124,.23,"#647781","metal");for(const v of[-.076,.076])e("cyl","metal",h+p+v,1.763,_,.046,.039,.049,"#ac8c68")}cl(i,h-8.7,-18.08),cl(i,h+8.7,-18.08)})}function cl(i,t,e){const n=new Mn("#ffb461",32,8,2);n.position.set(t,1.55,e+.2),i.add(n)}function Pm(i,t){const{box:e,beam:n,add:r,group:s}=t,a=nr(54901),o=kt(-12,23),c=["#265e63","#397c78","#4c8c84","#4f9090","#27646e"],u="#fbc37a",f="#995139",m="#e6caaa",h=(p,_,v,d,l,S)=>{const y=new Mn(d,l,S,2);y.position.set(p,_,v),i.add(y)};s("platform-props",()=>{for(const p of[-17,-14.48,-11.96,-9.44,-6.92]){for(const _ of[-1,1]){e(p+_*.61,o+2.42,26.268,.09,1.67,.053,c[1],"enamel");for(let v=0;v<7;v++)e(p+_*.61+.03*(a()-.5),o+1.67+a()*1.5,26.3,.025+a()*.027,.049+a()*.19,.007,v%3?"#835b47":"#b99f84")}e(p,o+1.67,26.3,1.27,.09,.16,c[0],"enamel");for(let _=0;_<7;_++){const v=p+(a()-.5)*1.45,d=o+1.44-a()*.51;e(v,d,26.042,.016+a()*.045,.045+a()*.24,.006,_%3?"#b29d83":"#626c59")}}for(const p of[-4,3.5,10.7]){e(p,.24,26.83,.34,.48,.32,"#455152","conc"),e(p,2.48,26.83,.24,.14,.26,c[2],"enamel"),n([p,2.17,26.83],[p,2.8,26.83+1.2],.085,c[1],"enamel"),n([p,2.17,26.83],[p,2.8,26.83-1],.085,c[1],"enamel");for(let v=0;v<10;v++){const d=.53+a()*1.55;e(p+(a()-.5)*.13,d,26.83+.092,.027+a()*.027,.038+a()*.14,.007,v%2?f:m)}e(p+.5,2.77,26.83+.66,.6,.14,.23,c[0],"enamel"),e(p+.5,2.69,26.83+.66,.55,.026,.18,u,"glow"),h(p+.5,2.59,26.83+.7,"#ffb366",24,7.6)}for(let p=0;p<21;p++)for(let _=0;_<4;_++){const v=-17.88+p*.633,d=27.17+_*.68;e(v,o+.305,d,.609,.056,.645,["#425968","#4b696d","#5f7777","#526f73","#647778"][Math.floor(a()*5)],"wet"),a()>.66&&e(v+.04,o+.336,d-.01,.45,.006,.019,"#324851","matte",a()*1.8)}for(const p of[-17,-14.48,-11.96,-9.44,-6.92]){e(p,o+2.42,26.34,.04,1.42,.03,"#d7c39a","enamel"),e(p,o+2.42,26.34,1.08,.04,.03,"#d7c39a","enamel");const _=new Mn("#ffb066",10,4.2,2);_.position.set(p,o+1.7,27.15),i.add(_)}for(const p of[14.5,22.3]){const _=kt(15,p);e(16.465,_+1.73,p,.078,1.52,1.55,"#8e483d","enamel"),e(16.514,_+2.39,p,.026,.072,1.46,"#cc8c67","enamel"),e(16.522,_+1.55,p+.44,.037,.31,.06,"#d1a183","metal");for(let v=0;v<14;v++)e(16.535,_+.91+a()*.32,p-3+a()*6,.02,.1+a()*.24,.035+a()*.12,a()>.4?"#6a433b":"#aa7e5d")}})}function Dm(i,t){const{box:e,add:n,beam:r,barrier:s,group:a}=t,o=nr(9981),c=(g,b,w,P,D,E)=>{const M=new Mn(P,D,E,2);M.position.set(g,b,w),i.add(M)},u=-12,f=23,m=kt(u,f),h=f+3.015,p=["#a96851","#aa6e56","#b97558","#9d5a48","#c18969","#a66e59"];for(let g=0;g<12;g++)for(let b=0;b<27;b++){const w=-18.05+b*.46+g%2*.22,P=m+.77+g*.276,D=[-17,-14.48,-11.96,-9.44,-6.92];w>-5.84||P>m+1.5&&P<m+3.43&&D.some(E=>Math.abs(w-E)<.76)||(b+g)%4===0&&e(w,P,h,.427,.248,.041,p[(b+2*g+Math.floor(o()*5))%p.length],"brk")}for(const g of[-18.14,-5.84]){e(g,m+2.35,h+.15,.25,3.54,.21,"#b4a98b","conc");for(let b=0;b<6;b++)e(g,m+.89+b*.55,h+.2,.39,.19,.27,"#c4b799","conc")}for(const g of[-17,-14.48,-9.44,-6.92]){for(const b of[-1,1])e(g+b*.7,m+2.42,h+.251,.1,1.58,.075,"#686d60","metal");c(g,m+2.08,h+.71,"#ffb56a",15,5.3)}for(let g=0;g<14;g++){const b=-18+.86*g;e(b,m+.23,h+.89,.84,.12,1.25,g%3?"#7b827a":"#929488","conc"),g<11&&e(b,m+.18,h+1.95,.83,.09,.75,"#657775","conc")}for(let g=0;g<22;g++){const b=-18+o()*14,w=28.1+o()*4,P=kt(b,w)+.022;n("stone","metal",b,P,w,.48+o()*1.1,.022,.28+o()*.52,g%3?"#4e6461":"#777760",o()*6.28)}for(let g=0;g<8;g++){const b=34.7+g*1.62,w=kt(13.15,b);e(13.15,w+.055,b,3.8,.11,1.56,g%3?"#596a67":"#75817a","conc");for(const P of[11.53,14.77])e(P,w+.122,b,.06,.025,1.52,"#a99666")}for(const g of[34,43]){for(const b of[12,18.4]){const w=kt(b,g);e(b,w+.25,g,.58,.5,.56,"#665e56","conc"),e(b,w+2.55,g,.16,5.1,.19,"#344e4c","metal"),s(b,g,.38,.38)}e(15.2,5.04,g,6.7,.19,.19,"#476360","metal"),r([12.1,4.27,g],[13.07,5.06,g],.085,"#76827a"),r([18.31,4.27,g],[17.31,5.06,g],.085,"#76827a"),e(14.98,4.45,g,.3,.15,.26,"#d7ad71","glow"),c(15,4.38,g,"#ffaa64",27,10)}for(const g of[14.14,15.82])r([g,4.62,29],[g,4.62,51],.037,"#6e7462");const _=9.6,v=31.5,d=kt(_,v);e(_,d+.17,v,1.26,.34,1.06,"#7c8073","conc"),e(_,d+2,v,.17,3.8,.21,"#858374","metal"),s(_,v,.4,.39);for(let g=0;g<5;g++)e(_,d+.64+g*.55,v,.181,.22,.22,"#697d6d","metal");e(_,d+3.46,v+.16,.48,.91,.23,"#263833","metal");for(let g=0;g<3;g++)n("cyl",g===1?"glow":"matte",_,d+3.19+g*.25,v+.31,.19,.11,.19,g===1?"#ff9b4e":"#433432",0,Math.PI/2);e(_+.66,d+.45,v+.4,.67,.67,.46,"#526853","metal"),e(_+.66,d+.819,v+.44,.39,.042,.28,"#ddc69a","matte",.16),c(_,d+3.32,v+.52,"#ff9944",11,5);const l=43,S=-31.8,y=kt(l,S);for(let g=0;g<10;g++)e(l+(g-4.5)*.49,y+.11,S,.465,.17,3.4,g%3?"#766752":"#8c7961");for(const g of[-2.15,2.15])for(const b of[-1.52,1.52])e(l+g,y+1.23,S+b,.18,2.62,.18,"#5c5443"),s(l+g,S+b,.29,.29);for(let g=0;g<7;g++)e(l-2.11+g*.7,y+2.63,S,.68,.13,3.51,g%3?"#71675b":"#986c53","metal",0,0,.045);for(let g=0;g<6;g++)e(l-1.81+g*.72,y+1.22,S-1.5,.65,1.79,.084,g%2?"#7a6951":"#5f6150");s(l,S-1.5,4.55,.18),e(l-.84,y+.42,S-.86,.68,.64,.64,"#795b43"),e(l-.84,y+.75,S-.84,.46,.045,.36,"#cb7752","metal",.12),e(l+1.64,y+2.29,S+.84,.23,.38,.23,"#6d6c55","metal"),e(l+1.64,y+2.23,S+.972,.14,.21,.03,"#f8bc74","glow"),c(l+1.64,y+2.2,S+1.12,"#ffc177",32,9);for(let g=0;g<7;g++){const b=40.5-g*.55,w=-31.4+g*.22;e(b,kt(b,w)+.16,w,.53,.15,1.22,"#77624e","matte",-.18)}for(const g of[-2.06,2.06])for(const b of[-1.46,1.46])r([l+g,y+1.86,S+b],[l+g*.74,y+2.45,S+b],.1,"#917955","matte");for(let g=0;g<6;g++)e(l-1.77+g*.7,y+2.756,S,.031,.04,3.52,"#413e34","metal",0,0,.045);for(let g=0;g<6;g++){const b=g*.95,w=l+1.23,P=S+.86,D=y+.87;r([w+.19*Math.cos(b),D+.2*Math.sin(b),P],[w+.19*Math.cos(b+.95),D+.2*Math.sin(b+.95),P],.058,"#b69a64","matte")}for(let g=0;g<76;g++){const b=-38+o()*12,w=Ue(b)+5.5+o()*1.85,P=kt(w,b);if(P<-.56)continue;const D=.33+o()*.68;n("tuft","grass",w,P,b,.89,D,.6,g%3?"#8f9664":"#68795b",o()*6.28)}for(const[g,b,w]of[[-.1,36,2.5],[10.23,31.8,1.2],[15.1,35.6,2.2],[44.5,-30.5,1.9],[-14.5,4,1.75]])for(let P=0;P<24;P++){const D=o()*Math.PI*2,E=Math.sqrt(o())*w,M=g+Math.cos(D)*E,R=b+Math.sin(D)*E;Se(M,R,Sn)>5&&Math.abs(M-g)>w*.78||n("stone","matte",M,kt(M,R)+.023,R,.11+o()*.24,.046,.09+o()*.13,P%4?"#a49368":"#ac8658",D)}for(let g=0;g<100;g++){const b=-18+o()*46,w=-60+o()*71;if(Se(b,w,Sn)<3.15||Se(b,w,Rn)<3.4||Math.abs(b-Ue(w))<9||Math.hypot(b+14,w-7)<5||Math.hypot(b+4,w+65)<8)continue;const P=kt(b,w),D=o()*6.28,E=1.1+o()*1.8;if(g%4===0){r([b,P+.25,w],[b+Math.cos(D)*E,kt(b+Math.cos(D)*E,w+Math.sin(D)*E)+.22,w+Math.sin(D)*E],.31,"#645744","matte");for(let M=0;M<3;M++)n("stone","matte",b+Math.cos(D)*E*M/3,P+.24,w+Math.sin(D)*E*M/3,.49,.21,.34,"#6b7650",D)}else a("fern",()=>{for(let M=0;M<6;M++){const R=D+M*1.05;n("tuft","grass",b+.2*Math.cos(R),P,w+.2*Math.sin(R),.66,.47+o()*.24,.69,g%3?"#788e58":"#586f59",R,.07,.3)}})}}function Lm(i){const t=i.cloneNode(!0);i.replaceWith(t);const e=t.getContext("2d",{alpha:!1}),n=new V,r=new V,s=new V,a=new V,o=new _e,c=new jt;new jt;const u=new V,f=new WeakMap,m=new Map,h=new Map,p=[],_=[-8.5,-5.7,-1.7,1.7,5.7,8.5],v=(tt,A)=>{const _t=be(2,8,Math.abs(tt)),$=Math.sin(A*.09)*5;return[38+_t*28+$,87+_t*41+$,122+_t*24+$]};for(let tt=-106;tt<80;tt+=2.1)for(let A=1;A<_.length;A++){const _t=_[A-1],$=_[A],mt=tt+2.1,st=[Ue(tt)+_t,-.61,tt],Pt=[Ue(tt)+$,-.61,tt],lt=[Ue(mt)+_t,-.61,mt],rt=[Ue(mt)+$,-.61,mt],Nt=v(_t,tt),It=v($,tt),C=v(_t,mt),x=v($,mt);p.push([st,lt,Pt,...Nt,!0,1,!1,[Nt,C,It]],[Pt,lt,rt,...x,!0,1,!1,[It,C,x]])}let d=0,l=1,S=1,y=1,g=1,b=0,w=0,P,D,E,M,R=[],H=!1,q=[],I=[],N=[],U=0,O=0,F=-100;function Q(tt,A){const _t=Math.min(l,1e3/tt,710/A);S=t.width=Math.max(1,Math.floor(tt*_t)),y=t.height=Math.max(1,Math.floor(A*_t)),b=S*.5,w=y*.5,P=e.createImageData(S,y),E=new Uint32Array(P.data.buffer),M=new Float32Array(S*y),D=new Uint32Array(S*y);for(let $=0;$<y;$++){const mt=$/y;for(let st=0;st<S;st++){const Pt=st/S,lt=Math.exp(-((Pt-.39)**2*10+(mt-.24)**2*5)),rt=28+38*mt+42*lt|0,Nt=36+28*mt+16*lt|0,It=46+24*mt-8*lt|0;D[$*S+st]=255<<24|It<<16|Nt<<8|rt}}}function at(tt){if(f.has(tt))return f.get(tt);const A=tt.attributes.position,_t=tt.index,$=[],mt=_t?.count??A.count;for(let st=0;st<mt;st+=3){const Pt=_t?[_t.getX(st),_t.getX(st+1),_t.getX(st+2)]:[st,st+1,st+2];$.push(Pt.map(lt=>[A.getX(lt),A.getY(lt),A.getZ(lt)]))}return f.set(tt,$),$}const nt=tt=>An(Math.round(Math.pow(Math.max(0,tt),.44)*255),0,255);function vt(tt,A,_t){const $=A.elements;function mt([x,z,Y]){return[x*$[0]+z*$[4]+Y*$[8]+$[12],x*$[1]+z*$[5]+Y*$[9]+$[13],x*$[2]+z*$[6]+Y*$[10]+$[14]]}const st=[],Pt=[nt(_t.r),nt(_t.g),nt(_t.b)],lt=tt.material.isMeshBasicMaterial?0:I.reduce((x,z)=>Math.max(x,1-Math.hypot(z.x-$[12],z.z-$[14],(z.y-$[13])*.64)/z.radius),0),rt=!!tt.material.isMeshBasicMaterial,Nt=at(tt.geometry),It=tt.material.side===Qe,C=tt.material.blending===Gi;for(const[x,z]of Nt.entries()){const[Y,et,K]=z.map(mt),Mt=[et[0]-Y[0],et[1]-Y[1],et[2]-Y[2]],ot=[K[0]-Y[0],K[1]-Y[1],K[2]-Y[2]],bt=Mt[1]*ot[2]-Mt[2]*ot[1],Ct=Mt[2]*ot[0]-Mt[0]*ot[2],ht=Mt[0]*ot[1]-Mt[1]*ot[0],St=Math.hypot(bt,Ct,ht)||1;let Bt=tt.material.isMeshBasicMaterial?1.21:.7+Math.max(0,(-.55*bt+.64*Ct-.35*ht)/St)*.35;if(tt.material.map&&(Bt*=.92),C){const Ut=tt.geometry.attributes.color;st.push([Y,et,K,...Pt,It,0,!1,[0,1,2].map(yt=>Pt.map(Ot=>Ot*Ut.getX(3*x+yt)*.41)),!0])}else st.push([Y,et,K,Pt[0]*Bt+lt*48,Pt[1]*Bt+lt*22,Pt[2]*Bt+lt*4,It,0,rt])}return st}function Ht(tt){tt.updateMatrixWorld(!0),I=tt.children.filter(A=>A.isPointLight).map(A=>({...A.position,radius:Math.min(7,A.distance*.59)})),tt.children.forEach(A=>{if(A.isInstancedMesh){const _t=A.material.side===Qe;for(let $=0;$<A.count;$++){if(_t&&$%3!==0)continue;A.getMatrixAt($,o),u.setFromMatrixPosition(o);const{x:mt,z:st}=u;A.getColorAt($,c),c.multiply(A.material.color);const Pt=Math.floor(mt/9)+","+Math.floor(st/9);m.has(Pt)||m.set(Pt,[]),m.get(Pt).push({x:mt,z:st,owner:A,fs:vt(A,o,c),grass:_t})}}else A.userData.signText?N.push(A):A.isGroup&&A.traverse(_t=>{_t.isMesh&&!_t.userData.skipSoftware&&_t.material?.color&&q.push(_t)})}),H=!0}function zt(tt){const A=tt[0]-n.x,_t=tt[1]-n.y,$=tt[2]-n.z,mt=A*a.x+_t*a.y+$*a.z;if(mt<.32)return null;const st=g/mt;return[b+(A*r.x+_t*r.y+$*r.z)*st,w-(A*s.x+_t*s.y+$*s.z)*st,mt]}function L(tt){return(tt[0]-n.x)*a.x+(tt[1]-n.y)*a.y+(tt[2]-n.z)*a.z}function G(tt){const A=[L(tt[0]),L(tt[1]),L(tt[2])];if(!(Math.max(...A)<.36)){if(Math.min(...A)<.36){const _t=[];for(let $=0;$<3;$++){const mt=($+1)%3,st=tt[$],Pt=tt[mt],lt=A[$],rt=A[mt];if(lt>=.36&&_t.push(st),lt>=.36!=rt>=.36){const Nt=(.36-lt)/(rt-lt);_t.push(st.map((It,C)=>It+(Pt[C]-It)*Nt))}}for(let $=1;$<_t.length-1;$++)j(_t[0],_t[$],_t[$+1],tt);return}j(tt[0],tt[1],tt[2],tt)}}function j(tt,A,_t,$){const mt=zt(tt),st=zt(A),Pt=zt(_t);if(!mt||!st||!Pt||Math.max(mt[0],st[0],Pt[0])<0||Math.min(mt[0],st[0],Pt[0])>S||Math.max(mt[1],st[1],Pt[1])<0||Math.min(mt[1],st[1],Pt[1])>y)return;const lt=(st[0]-mt[0])*(Pt[1]-mt[1])-(st[1]-mt[1])*(Pt[0]-mt[0]);if(!$[6]&&lt>=0||Math.abs(lt)<.3)return;const rt=(mt[2]+st[2]+Pt[2])/3,Nt=1-Math.exp(-Math.pow(rt*.01,2)),It=$[7]??0;let C=$[3],x=$[4],z=$[5];const Y=It?.013*Math.sin(d*.062+(tt[2]+A[2]+_t[2])*.34):0;It&&(C+=Y*190,x+=Y*250,z+=Y*250);const et=.1*Math.exp(-Math.max(0,(tt[1]+A[1]+_t[1])/3)*.51)*be(8,40,rt),K=Math.min(.99,Nt+et),Mt=1-be(-6,13,(tt[2]+A[2]+_t[2])/3),ot=[38+Mt*18,48-Mt*6,56+Mt*10];C=Math.round(C+(ot[0]-C)*K),x=Math.round(x+(ot[1]-x)*K),z=Math.round(z+(ot[2]-z)*K);const bt=rt>34?0:1;let Ct=null;$[9]&&tt===$[0]&&A===$[1]&&_t===$[2]&&(Ct=$[9].map(ht=>ht.map((St,Bt)=>$[10]?St*(1-K):(St+Y*180)*(1-K)+ot[Bt]*K))),!($[10]&&!Ct)&&R.push([rt,mt,st,Pt,C,x,z,bt,$[8],Ct,$[10]])}function xt(tt){const[,A,_t,$,mt,st,Pt,lt,,rt,Nt]=tt,It=[A,_t,$],C=[0,1,2].sort((Ot,B)=>It[Ot][1]-It[B][1]),x=C.map(Ot=>It[Ot]),z=rt&&C.map(Ot=>rt[Ot]),[Y,et,K]=x,Mt=Math.max(0,Math.ceil(Y[1]-.5)),ot=Math.min(y-1,Math.floor(K[1]-.5));if(Mt>ot||K[1]-Y[1]<.04)return;const bt=1/Y[2],Ct=1/et[2],ht=1/K[2],St=1/(K[1]-Y[1]),Bt=Math.max(0,Math.min(255,st)),Ut=255<<24|Math.max(0,Math.min(255,Pt))<<16|Bt<<8|Math.max(0,Math.min(255,mt)),yt=255<<24|Math.max(0,Math.min(255,Pt+3))<<16|Math.max(0,Math.min(255,Bt+4))<<8|Math.max(0,Math.min(255,mt+4));for(let Ot=Mt;Ot<=ot;Ot++){const B=Ot+.5,pt=(B-Y[1])*St,gt=B>=et[1],Tt=gt?et:Y,ft=gt?K:et,it=gt?Ct:bt,At=gt?ht:Ct,qt=An((B-Tt[1])/Math.max(1e-4,ft[1]-Tt[1]),0,1);let ne=Y[0]+(K[0]-Y[0])*pt,ie=bt+(ht-bt)*pt,Pe=Tt[0]+(ft[0]-Tt[0])*qt,Fe=it+(At-it)*qt;const un=ne>Pe;un&&([ne,Pe]=[Pe,ne],[ie,Fe]=[Fe,ie]);const Ke=(Fe-ie)/Math.max(.001,Pe-ne),an=Math.max(0,Math.ceil(ne-.5)),Pn=Math.min(S-1,Math.floor(Pe-.5));let tn=ie+(an+.5-ne)*Ke,De=Ot*S+an;if(z){const on=z[0].map((W,ct)=>W+(z[2][ct]-W)*pt),Dn=z[gt?1:0],k=z[gt?2:1],dt=Dn.map((W,ct)=>W+(k[ct]-W)*qt),Dt=un?dt:on,Yt=un?on:dt,ee=1/Math.max(.001,Pe-ne),oe=(an+.5-ne)*ee;let ye=Dt[0]+(Yt[0]-Dt[0])*oe,Oe=Dt[1]+(Yt[1]-Dt[1])*oe,T=Dt[2]+(Yt[2]-Dt[2])*oe;const X=(Yt[0]-Dt[0])*ee,Z=(Yt[1]-Dt[1])*ee,J=(Yt[2]-Dt[2])*ee;for(let W=an;W<=Pn;W++,De++,tn+=Ke,ye+=X,Oe+=Z,T+=J)if(tn>=M[De])if(Nt){const ct=E[De],wt=Math.min(255,(ct>>>16&255)+T)|0,Ft=Math.min(255,(ct>>>8&255)+Oe)|0,Lt=Math.min(255,(ct&255)+ye)|0;E[De]=255<<24|wt<<16|Ft<<8|Lt}else{M[De]=tn;const ct=lt?(W*17+Ot*13&7)-3:0;E[De]=255<<24|(T+ct|0)<<16|(Oe+ct|0)<<8|(ye+ct|0)}}else for(let on=an;on<=Pn;on++,De++,tn+=Ke)tn>=M[De]&&(M[De]=tn,E[De]=lt&&(on*17+Ot*13&7)<2?yt:Ut)}}function Et(tt,A,_t){const $=.5+.28*Math.sin(tt*.39+A*.19)+.13*Math.cos(tt*.74-A*.37),mt=.45+.3*Math.sin(A*.11+tt*.15)+.25*Math.sin(tt*.32-A*.27),st=Math.min(Se(tt,A,Sn),Se(tt,A,Rn),Se(tt,A,no),Se(tt,A,vi)),Pt=Math.max(1-be(14,22,Math.hypot((tt+1)*.85,A-24)),1-be(2,4,Math.abs(tt-15))*(1-be(41,59,Math.abs(A-17)))),lt=(1-be(1.15,3.8,st))*.84,rt=Math.max(0,kt(tt,A)-kt(tt-.55,A+.44)),Nt=Math.max(0,1-Math.min(Math.hypot(tt+1,A-36),Math.hypot(tt+8,A-26),Math.hypot(tt+15,A-4),Math.hypot(tt-.5,A+60))/7),It=.8+$*.26+rt*.19+Nt*.1;return[42-mt*18,54-mt*16,48-mt*8].map((x,z)=>((x*(1-Pt*.71)+[114,115,98][z]*Pt*.71)*(1-lt)+[155,148,121][z]*lt)*It+Nt*[24,12,2][z])}function Vt(tt,A){const _t=tt+","+A;if(h.has(_t))return h.get(_t);const $=tt*2,mt=A*2,st=[$,kt($,mt),mt],Pt=[$+2,kt($+2,mt),mt],lt=[$+2,kt($+2,mt+2),mt+2],rt=[$,kt($,mt+2),mt+2],Nt=Et($+1,mt+1,st[1]),It=Et(st[0],st[2],st[1]),C=Et(Pt[0],Pt[2],Pt[1]),x=Et(lt[0],lt[2],lt[1]),z=Et(rt[0],rt[2],rt[1]),Y=[[st,rt,Pt,...Nt,!0,0,!1,[It,z,C]],[Pt,rt,lt,...Nt,!0,0,!1,[C,z,x]]];return h.set(_t,Y),Y}function se(tt,A){const _t=performance.now();if(_t-F<31)return;F=_t,d++,H||Ht(tt),tt.updateMatrixWorld(!0),A.updateMatrixWorld(!0),n.copy(A.position),r.setFromMatrixColumn(A.matrixWorld,0),s.setFromMatrixColumn(A.matrixWorld,1),a.setFromMatrixColumn(A.matrixWorld,2).negate(),g=w/Math.tan(A.fov*Math.PI/360),U=n.x+a.x*13,O=n.z+a.z*13,R=[];const $=Math.floor(U/2),mt=Math.floor(O/2);for(let rt=$-28;rt<=$+28;rt++)for(let Nt=mt-37;Nt<=mt+37;Nt++){const It=rt*2-n.x,C=Nt*2-n.z,x=It*a.x+C*a.z;if(!(x<-10||x>77||Math.abs(It*r.x+C*r.z)>Math.max(15,x*1.17)))for(const z of Vt(rt,Nt))G(z)}for(const rt of p)Math.abs(rt[0][2]-O)<72&&G(rt);const st=Math.floor(U/9),Pt=Math.floor(O/9);for(let rt=st-7;rt<=st+7;rt++)for(let Nt=Pt-8;Nt<=Pt+8;Nt++){const It=rt*9+4.5-n.x,C=Nt*9+4.5-n.z,x=It*a.x+C*a.z;if(!(x<-11||x>80||Math.abs(It*r.x+C*r.z)>Math.max(14,x*1.11)))for(const z of m.get(rt+","+Nt)??[]){if(!z.owner.visible)continue;const Y=z.x-n.x,et=z.z-n.z,K=Y*a.x+et*a.z;if(!(K<-4||K>76||z.grass&&K>26||Math.abs(Y*r.x+et*r.z)>Math.max(7,K*1.1)))for(const Mt of z.fs)G(Mt)}}for(const rt of q)for(const Nt of vt(rt,rt.matrixWorld,rt.material.color))G(Nt);for(const rt of tt.children)if(rt.isMesh&&rt.visible&&!rt.userData.skipSoftware&&(rt.geometry.type==="TorusGeometry"||rt.geometry.type==="OctahedronGeometry"||rt.userData.pickup)){const Nt=rt.position.x-n.x,It=rt.position.z-n.z;if(Nt*Nt+It*It<2400)for(const C of vt(rt,rt.matrixWorld,rt.material.color))G(C)}E.set(D),M.fill(0),R.sort((rt,Nt)=>rt[0]-Nt[0]);for(const rt of R)rt[10]||xt(rt);for(const rt of R)rt[10]&&xt(rt);e.putImageData(P,0,0);for(const rt of N){if(n.z<=rt.position.z)continue;const{x:Nt,y:It,z:C}=rt.position,x=rt.geometry.parameters.width*.5,z=rt.geometry.parameters.height*.5,Y=zt([Nt,It,C]),et=zt([Nt-x,It+z,C]),K=zt([Nt+x,It+z,C]),Mt=zt([Nt-x,It-z,C]);if(!Y||!et||!K||!Mt||Y[2]>53)continue;const ot=Math.round(Y[0]),bt=Math.round(Y[1]);ot<0||ot>=S||bt<0||bt>=y||M[bt*S+ot]>1/Y[2]+.0015||(e.save(),e.transform((K[0]-et[0])/512,(K[1]-et[1])/512,(Mt[0]-et[0])/92,(Mt[1]-et[1])/92,et[0],et[1]),e.drawImage(rt.material.map.image,0,0,512,92),e.restore())}const lt=new Set;for(const[rt,Nt,It,C,x,z,Y,,et]of R){if(!et||rt>40||x<150||z<95)continue;const K=(Nt[0]+It[0]+C[0])/3,Mt=(Nt[1]+It[1]+C[1])/3,ot=Math.round(K),bt=Math.round(Mt),Ct=(ot>>3)+","+(bt>>3);if(ot<0||ot>=S||bt<0||bt>=y||M[bt*S+ot]>1/rt+.003||lt.has(Ct))continue;lt.add(Ct);const ht=Math.max(3,Math.min(24,g/rt*.3)),St=e.createRadialGradient(K,Mt,0,K,Mt,ht);St.addColorStop(0,"rgba(249,183,105,.24)"),St.addColorStop(1,"rgba(249,183,105,0)"),e.fillStyle=St,e.fillRect(K-ht,Mt-ht,ht*2,ht*2)}}return{domElement:t,shadowMap:{},isSoftware:!0,setPixelRatio(tt){l=Math.min(.86,tt)},setSize:Q,render:se}}function qs(i,t="#9eb4c4",e=2.4){const n=new jt(t);return i.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <dithering_fragment>",`
   float rim=pow(1.-max(dot(normalize(normal), normalize(vViewPosition)),0.),${e.toFixed(1)});
   gl_FragColor.rgb+=rim*vec3(${n.r.toFixed(3)},${n.g.toFixed(3)},${n.b.toFixed(3)})*.62;
   #include <dithering_fragment>`)},i.customProgramCacheKey=()=>`rim-${t}`,i}function $l(i="#ffd7a0"){return new we({transparent:!0,depthWrite:!1,side:Qe,blending:Gi,toneMapped:!1,fog:!1,uniforms:{time:{value:0},tint:{value:new jt(i)},opacity:{value:.34}},vertexShader:`varying vec3 vN; varying vec3 vV; varying vec2 vUv; varying float vD;
   void main(){
    vUv=uv; vN=normalize(normalMatrix*normal);
    vec4 mv=modelViewMatrix*vec4(position,1.);
    vV=normalize(-mv.xyz); vD=length(position);
    gl_Position=projectionMatrix*mv;
   }`,fragmentShader:`varying vec3 vN; varying vec3 vV; varying vec2 vUv; varying float vD;
   uniform float time; uniform vec3 tint; uniform float opacity;
   void main(){
    float facing=abs(dot(normalize(vN),normalize(vV)));
    float along=smoothstep(.02,.16,vUv.y)*(1.-smoothstep(.42,.98,vUv.y));
    float dust=.82+.18*sin(vUv.x*18.+time*1.8+vUv.y*6.);
    float a=opacity*along*dust*(.06+.38*pow(facing,1.15))*(1.-smoothstep(3.6,7.0,vD));
    if(a<.008)discard;
    gl_FragColor=vec4(tint,a);
   }`})}function Um(i){const t=new Zn,e=new Zn;i.add(t),t.add(e);const n=qs(new Ee({color:"#4d5c50",roughness:.84})),r=qs(new Ee({color:"#3b4740",roughness:.88})),s=new Ee({color:"#2a3330",roughness:.9}),a=new Ee({color:"#1a1d1f",roughness:.7}),o=new Ee({color:"#c6a888",roughness:.82}),c=qs(new Ee({color:"#6b5340",roughness:.86}),"#c4a882",2.8),u=new Ee({color:"#3d342c",roughness:.8}),f=new Ee({color:"#2c4c48",roughness:.5,metalness:.25}),m=new Ee({color:"#c9a066",roughness:.38,metalness:.4}),h=new vn({color:"#66f0a5",toneMapped:!1}),p=new vn({color:"#ffe2a8",toneMapped:!1}),_=(R,H,q,I,N,U=e)=>{const O=new ge(R,H);return O.position.set(q,I,N),O.castShadow=!0,O.receiveShadow=!0,U.add(O),O},v=(R,H,q,I,N,U,O,F=e)=>_(new Mi(I,N,U),O,R,H,q,F),d=(R,H,q,I)=>{const N=new Zn;return N.position.set(R,H,q),I.add(N),N};_(new hi(.23,.4,8,14),n,0,1.16,0).scale.set(1.12,.92,.7),_(new Jn(.148,18,14),o,0,1.68,-.01).scale.set(.96,1.04,.94),_(new Jn(.195,16,12,0,Math.PI*2,0,Math.PI*.74),r,0,1.75,.03).scale.set(1.08,1.14,1.1),_(new cs(.145,.042,8,18),r,0,1.57,.03).rotation.x=Math.PI/2,v(0,1.46,.02,.44,.11,.3,n),v(0,.9,.01,.46,.1,.28,u),v(-.16,1.2,.08,.055,.42,.04,u),v(.16,1.2,.08,.055,.42,.04,u);const l=_(new hi(.155,.3,6,12),c,0,1.22,.31);l.scale.set(1.18,1,.72),v(0,1.47,.33,.28,.08,.14,c),_(new _i(.011,.011,.36,6),m,.1,1.6,.35);const S=_(new Jn(.028,10,8),h,.1,1.41,.41);v(-.14,1.28,.35,.1,.14,.06,f);const y=new Zn;y.position.set(.26,1.16,-.18),e.add(y),v(0,0,.02,.055,.055,.15,new Ee({color:"#2e3330",metalness:.45,roughness:.35}),y),_(new _i(.038,.044,.034,12),p,0,0,-.1,y).rotation.x=Math.PI/2;const g=new vu("#ffe2b0",0,26,.32,.78,1.15);g.position.set(0,0,-.12),g.castShadow=!0,g.shadow.mapSize.set(1024,1024),g.shadow.bias=-3e-4;const b=new Te;b.position.set(0,-.18,-7.2),y.add(g,b),g.target=b;const w=new ge(new xr(.62,6.2,36,1,!0),$l());w.rotation.x=-Math.PI/2,w.position.set(0,-.04,-3.22),w.userData.skipSoftware=!0,y.add(w);const P=[];for(const R of[-1,1]){const H=d(.28*R,1.4,0,e),q=d(.12*R,.88,0,e);H.rotation.z=-R*.08,_(new hi(.068,.3,5,10),n,.01*R,-.22,0,H),_(new Jn(.055,10,8),o,.015*R,-.45,-.01,H),_(new hi(.082,.4,5,10),s,0,-.3,0,q);const I=_(new hi(.068,.13,4,8),a,0,-.71,-.04,q);I.rotation.x=Math.PI/2,I.scale.set(1.08,.9,1.38),P.push({arm:H,leg:q,a:R})}const D=new ge(new Ka(.56,24).rotateX(-Math.PI/2),new vn({color:"#0b0f14",transparent:!0,opacity:.34,depthWrite:!1}));D.userData.skipSoftware=!0,i.add(D);let E=!0;const M={player:t,body:e,shadow:D,flash:y,beam:g,cone:w,radioLamp:S,packMesh:l,limbs:P,flashlight:()=>E};return M.setFlashlight=R=>{E=R,g.intensity=R?24:0,w.visible=R,p.color.set(R?"#ffe2a8":"#6a6254")},M.setFlashlight(!0),M.update=({dt:R,elapsed:H,moving:q,running:I,heading:N,x:U,y:O,z:F,using:Q})=>{t.position.set(U,O,F),t.rotation.y=N;const at=q?1:0;M._step=(M._step||0)+R*(I?15:10.5)*at;const nt=M._step;for(const{a:Ht,arm:zt,leg:L}of P)zt.rotation.x=Math.sin(nt)*Ht*.55*at+(Q?.28:0),L.rotation.x=-Math.sin(nt)*Ht*.68*at*(I?1.2:1),zt.rotation.z=-Ht*(.08+Math.sin(H*1.6)*.015);const vt=Math.sin(H*(q?3.2:2.1))*.016;e.position.y=(q?Math.abs(Math.sin(nt))*.055:0)+vt,e.rotation.x=q?I?.07:.025:0,l.rotation.x=Math.sin(nt*1.05)*.035*at,S.scale.setScalar(1+Math.sin(H*5.5)*.1),y.rotation.x=Q?-.28:q?Math.sin(nt)*.06:-.03,w.material.uniforms.time.value=H,D.position.set(U,O+.03,F)},M}function Im(i,t,e,n,r=1){const s=new ge(new xr(.48*r,2.3*r,28,1,!0),$l("#ffc27a"));return s.position.set(t,e-1.05*r,n),s.material.uniforms.opacity.value=.09,s.userData.skipSoftware=!0,s.userData.lampVolume=!0,i.add(s),s}const Ys={platform:{fog:"#1a242c",density:.014,hemi:1.28,sun:.55,label:"НОВОКУЗНЕЦК · ОКРАИНА"},forest:{fog:"#1c2418",density:.018,hemi:1.12,sun:.42,label:"ЛЕСНОЙ ТРАКТ"},river:{fog:"#152028",density:.017,hemi:1.16,sun:.46,label:"ТОМЬ · МОСТ"},post:{fog:"#1a1c22",density:.015,hemi:1.14,sun:.44,label:"ВОСТОЧНЫЙ БЕРЕГ · ДОРОЖНЫЙ ПОСТ"}};function Zl(i,t){return i>42&&t<-39?"post":Math.abs(t+20)<8&&Math.abs(i-Ue(-20))<16||i>32?"river":t<-3||t<14?"forest":"platform"}function Nm(i,t){return Math.abs(t+20)<2.06&&Math.abs(i-Ue(-20))<9.5?"ТОМЬ · МОСТ":i>42&&t<-39?"ВОСТОЧНЫЙ БЕРЕГ · ДОРОЖНЫЙ ПОСТ":i>37&&t<-26&&t>-38?"ТОМЬ · СТАРЫЙ ПРИЧАЛ":t<-49?"ЛЕСНАЯ ВЫШКА":i>35?"ТОМЬ · ДРУГОЙ БЕРЕГ":t<-3?"ЛЕСНОЙ ТРАКТ":t<14?"ЗАПАСНАЯ ПЛАТФОРМА":"НОВОКУЗНЕЦК · ОКРАИНА"}function Fm(i,t){return Math.abs(t+20)<2.2&&Math.abs(i-Ue(-20))<9.6?"bridge":t>16&&t<34&&i>-20&&i<16?"platform":t<-3?"forest":"gravel"}function Om(i){const t=nr(41717),e=[],n=new we({transparent:!0,depthWrite:!1,side:Qe,fog:!1,uniforms:{time:{value:0},opacity:{value:.1},tint:{value:new jt("#9aafb4")}},vertexShader:`varying vec2 vUv; varying vec3 vW;
   void main(){vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec2 vUv; varying vec3 vW; uniform float time; uniform float opacity; uniform vec3 tint;
   float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float noise(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
   void main(){
    vec2 p=vUv*2.-1.;
    float d=dot(p,p);
    float n=noise(vUv*4.2+vec2(time*.025,time*.012))+.5*noise(vUv*9.-time*.02);
    float a=smoothstep(1.,.12,d)*opacity*(.45+.55*n);
    if(a<.012)discard;
    gl_FragColor=vec4(tint,a);
   }`});for(let d=0;d<9;d++){const l=new ge(new xn(18+t()*12,10+t()*7),n.clone());l.rotation.x=-Math.PI/2,l.position.set((t()-.5)*30,.18+t()*.22,26-d*10),l.userData.skipSoftware=!0,l.renderOrder=4,i.add(l),e.push(l)}const r=520,s=new Float32Array(r*3),a=new Float32Array(r);for(let d=0;d<r;d++)s[d*3]=(t()-.5)*90,s[d*3+1]=t()*8+.4,s[d*3+2]=50-t()*130,a[d]=t();const o=new Ie;o.setAttribute("position",new sn(s,3)),o.setAttribute("seed",new sn(a,1));const c=new fu(o,new we({transparent:!0,depthWrite:!1,fog:!1,uniforms:{time:{value:0},color:{value:new jt("#e8c48a")}},vertexShader:`attribute float seed; uniform float time; varying float vA;
   void main(){
    vec3 p=position;
    p.x+=sin(time*.17+seed*12.)*.8;
    p.y+=sin(time*.4+seed*8.)*.25;
    p.z+=cos(time*.13+seed*9.)*.6;
    vA=.25+.55*seed;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_PointSize=clamp(18./-mv.z,1.2,4.2);
    gl_Position=projectionMatrix*mv;
   }`,fragmentShader:`uniform vec3 color; varying float vA;
   void main(){
    float d=length(gl_PointCoord-.5);
    if(d>.5)discard;
    gl_FragColor=vec4(color,(1.-d*2.)*vA*.55);
   }`}));c.userData.skipSoftware=!0,i.add(c);const u=[],f=Mm(innerWidth<700?512:1024),m=Oi(new Ee({color:"#9aafb2",roughness:.28,metalness:.34}),f,1.4);m.transparent=!0,m.opacity=.92;const h=new ge(new xn(31.4,7.6,1,1).rotateX(-Math.PI/2),m);h.position.set(-3,Math.max(kt(-3,29)+.048,.205),29.15),h.receiveShadow=!0,h.userData.skipSoftware=!0,i.add(h),u.push(h);const p=new ge(new xn(31.4,7.6,24,10).rotateX(-Math.PI/2),new we({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:{value:0}},vertexShader:`varying vec2 vUv; varying vec3 vW;
   uniform float time;
   void main(){
    vUv=uv; vec3 p=position;
    p.y+=sin(p.x*3.4+time*1.6)*sin(p.z*2.8-time*1.3)*.006;
    vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz;
    gl_Position=projectionMatrix*viewMatrix*w;
   }`,fragmentShader:`varying vec2 vUv; varying vec3 vW; uniform float time;
   void main(){
    float puddle=smoothstep(.42,.78,sin(vW.x*.55+1.7)*sin(vW.z*.62)+.35*sin(vW.x*1.3-vW.z*.9));
    float wave=pow(.5+.5*sin(vW.x*14.+vW.z*11.-time*3.4),16.);
    float a=puddle*(.05+wave*.16);
    if(a<.02)discard;
    gl_FragColor=vec4(vec3(.78,.86,.90),a);
   }`}));p.position.copy(h.position),p.position.y+=.006,p.userData.skipSoftware=!0,p.renderOrder=3,i.add(p),u.push(p);const _={color:new jt(Ys.platform.fog),density:Ys.platform.density},v=new jt;return{dust:c,mist:e,puddles:u,fogNow:_,update(d,l,S,y,g,b){const w=Ys[Zl(S,y)];v.set(w.fog),_.color.lerp(v,1-Math.exp(-1.6*d)),_.density+=(w.density-_.density)*(1-Math.exp(-1.4*d)),g&&(g.color.copy(_.color),g.density=_.density),b?.uniforms?.fogColor&&(b.uniforms.fogColor.value.copy(_.color),b.uniforms.fogDensity.value=_.density,b.uniforms.time.value=l),c.material.uniforms.time.value=l,c.position.x=S*.08,c.position.z=y*.04,p.material.uniforms.time.value=l;for(let P=0;P<e.length;P++){const D=e[P];D.position.x=S+Math.sin(l*.07+P)*4.2+(P%2?5:-6),D.position.z=y-10+P*6+Math.cos(l*.05+P)*2,D.material.uniforms.time.value=l,D.material.uniforms.opacity.value=.055+.025*Math.sin(l*.3+P),D.rotation.z=l*.012*(P%2?1:-1)}return i.traverse(P=>{P.userData.lampVolume&&P.material?.uniforms?.time&&(P.material.uniforms.time.value=l)}),w}}}function Bm(i){const t=[{id:"semaphore",x:9.6,z:31.5,radius:11,once:!0,title:"Эхо 04:17",text:"Семафор на мгновение вспыхивает зелёным, хотя состав так и не пришёл."},{id:"horn",x:15,z:8,radius:14,once:!0,title:"Эхо 04:17",text:"Далеко за путями звучит короткий гудок. Ответа нет."},{id:"static",x:-4,z:-62,radius:12,once:!0,title:"Эхо 04:17",text:"У вышки воздух щёлкает статикой. На секунду в тумане проступает чужой позывной."},{id:"bridge",x:34,z:-20,radius:10,once:!0,title:"Эхо 04:17",text:"Сигнальные огни моста мигают вразнобой, будто кто-то проверяет путь."}],e=new Set;return{events:t,seen:e,nearest(n,r){let s=null,a=1e9;for(const o of t){const c=Math.hypot(n-o.x,r-o.z);c<a&&(a=c,s=o)}return s?{event:s,dist:a}:null},tick(n,r){for(const s of t)if(!e.has(s.id)&&Math.hypot(n-s.x,r-s.z)<s.radius)return e.add(s.id),s;return null}}}function zm(){let i=null,t=null,e=!0,n=!1;const r={platform:null,forest:null,river:null,post:null};let s=null,a=null;function o(h=2){const p=i.createBuffer(1,i.sampleRate*h,i.sampleRate),_=p.getChannelData(0);for(let v=0;v<_.length;v++)_[v]=Math.random()*2-1;return p}function c(h,p,_="lowpass"){const v=i.createBufferSource();v.buffer=o(2.4),v.loop=!0;const d=i.createBiquadFilter();d.type=_,d.frequency.value=h;const l=i.createGain();return l.gain.value=0,v.connect(d).connect(l).connect(t),v.start(),{src:v,filter:d,gain:l,set(S){l.gain.setTargetAtTime(S,i.currentTime,.4)}}}async function u(){if(n)return;const h=window.AudioContext||window.webkitAudioContext;if(!h)return;i=new h,t=i.createGain(),t.gain.value=e?.22:0,t.connect(i.destination),r.platform=c(420),r.forest=c(900,0,"bandpass"),r.river=c(280),r.post=c(360),s=c(1800,.012,"highpass");const p=i.createOscillator();p.type="sine",p.frequency.value=54,a=i.createGain(),a.gain.value=0,p.connect(a).connect(t),p.start(),n=!0,i.state==="suspended"&&await i.resume()}function f(h,p=.12,_="sine",v=.08,d=0){if(!n||!e)return;const l=i.currentTime,S=i.createOscillator(),y=i.createGain();S.type=_,S.frequency.setValueAtTime(h,l),d&&S.frequency.exponentialRampToValueAtTime(Math.max(40,h+d),l+p),y.gain.setValueAtTime(v,l),y.gain.exponentialRampToValueAtTime(8e-4,l+p),S.connect(y).connect(t),S.start(l),S.stop(l+p+.02)}function m(h=.05){if(!n||!e)return;const p=i.currentTime,_=i.createBufferSource();_.buffer=o(.05);const v=i.createBiquadFilter();v.type="highpass",v.frequency.value=1200;const d=i.createGain();d.gain.setValueAtTime(h,p),d.gain.exponentialRampToValueAtTime(8e-4,p+.05),_.connect(v).connect(d).connect(t),_.start(p),_.stop(p+.06)}return{unlock:u,get enabled(){return e},setEnabled(h){e=h,t&&t.gain.setTargetAtTime(h?.22:0,i.currentTime,.08)},setZone(h){if(!n)return;const p={platform:.055,forest:.04,river:.05,post:.035};for(const[_,v]of Object.entries(r))v?.set(_===h?p[_]:0)},setHiss(h){s&&s.set(.008+h*.05)},setDrone(h){a&&a.gain.setTargetAtTime(h*.04,i.currentTime,.5)},foot(h,p){if(!n||!e)return;const _={platform:[180,.045],bridge:[140,.05],forest:[90,.035],gravel:[120,.04]},[v,d]=_[h]||_.gravel;f(v+(p?30:0),.07,"triangle",d*(p?1.15:1),-40),m(d*.5)},flash(){m(.07),f(880,.05,"square",.03)},ui(){f(420,.08,"sine",.04)},pickup(){f(620,.16,"sine",.06,80),f(930,.2,"triangle",.03)},radioTick(){f(240,.04,"square",.025)},locked(){f(540,.22,"sine",.05),f(810,.28,"triangle",.03)},horn(){f(110,.7,"sawtooth",.05,-20),f(164,.7,"sine",.03)},echo(){f(70,.5,"sine",.05),m(.04)}}}function km(i,t,e,n){let r=null;for(const u of n){const f=u.x-i,m=u.z-t,h=Math.hypot(f,m);(!r||h<r.dist)&&(r={...u,dist:h,dx:f,dz:m})}if(!r)return{strength:0,bearing:0,label:"Эфир пуст",target:null};const s=Math.max(0,Math.min(1,1-r.dist/28));let o=Math.atan2(-r.dx,-r.dz)-e;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;const c=s>.72?"Сильный след":s>.38?"Слабый след":s>.12?"Далёкий фон":"Эфир пуст";return{strength:s,bearing:o,label:c,target:r,dist:r.dist}}function Ks(i,t=54,e=.12){const n=Math.abs(i-t);return{delta:n,locked:n<=e,clarity:Math.max(0,1-n/1.6)}}const Jl="sector54-world-02",mi={x:1.9,z:40.6,battery:!1,log:!1,look:!1,signal:!1,ferry:!1,tuned:!1,choice:null,postNote:!1,postSignal:!1};function ul(i=globalThis.localStorage){try{const t=JSON.parse(i.getItem(Jl));return!t||!Number.isFinite(t.x)||!Number.isFinite(t.z)?{...mi}:{...mi,...t,x:An(t.x,-60,57),z:An(t.z,-81,55)}}catch{return{...mi}}}function Vm(i,t,e=globalThis.localStorage){if(t)return!1;try{return e.setItem(Jl,JSON.stringify(i)),!0}catch{return!1}}function hl(i){return i.x!==mi.x||i.z!==mi.z||i.battery||i.choice||i.postSignal}const ut=i=>document.getElementById(i),fl=new URLSearchParams(location.search).get("view"),pn=Object.hasOwn(ll,fl)?ll[fl]:null;function Hm(){let i,t=null,e=!1;try{if(i=new om({canvas:ut("view"),antialias:!0,powerPreference:"high-performance"}),!i.getContext())throw new Error("WebGL недоступен")}catch{i=Lm(ut("view")),e=!0;const n=document.createElement("span");n.className="graphics-note",n.textContent="Упрощённая графика",ut("world").append(n)}i&&Gm(i,t,e)}function Gm(i,t,e){i.outputColorSpace=ke,i.toneMapping=Fa,i.toneMappingExposure=e?1.05:1.18,i.shadowMap&&(i.shadowMap.enabled=!e,i.shadowMap.type=pl);let n=Math.min(window.devicePixelRatio||1,2);i.setPixelRatio(n);const r=new ru;r.background=new jt("#0b0f14"),r.fog=new Xa("#1a242c",.017);const s=new ge(new Jn(190,40,24),new we({side:Ye,depthWrite:!1,fog:!1,uniforms:{sun:{value:new V(-.62,.08,-.74).normalize()},time:{value:0}},vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform vec3 sun;uniform float time;
   float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
   void main(){
    vec3 n=normalize(dir);float h=clamp(n.y,0.,1.);
    float g=max(0.,dot(n,sun));
    vec3 zenith=vec3(.05,.08,.14);
    vec3 mid=vec3(.14,.16,.22);
    vec3 horizon=vec3(.55,.32,.16);
    vec3 c=mix(horizon,mid,smoothstep(0.,.22,h));
    c=mix(c,zenith,smoothstep(.18,.78,h));
    c=mix(c,vec3(.55,.30,.14),pow(g,5.)*.42*(1.-h*.55));
    c+=vec3(.72,.38,.12)*pow(g,42.)*.16;
    float clouds=noise(n.xz*3.4+vec2(time*.008,0.))+.5*noise(n.xz*8.1-time*.006);
    float band=smoothstep(.04,.18,h)*(1.-smoothstep(.42,.72,h));
    c=mix(c,c+vec3(.08,.07,.06),smoothstep(.48,.78,clouds)*band*.55);
    float stars=step(.992,hash(floor(n.xz*180.+n.y*90.)))*smoothstep(.28,.7,h);
    c+=stars*.35;
    gl_FragColor=vec4(c,1.);
   }`}));s.renderOrder=-999,r.add(s);const a=new Je(54,innerWidth/innerHeight,.12,280),o=new gu("#9aafb2","#3a3228",1.22);r.add(o);const c=new Su("#d7c4a0",.52);r.add(c,c.target),c.castShadow=!e,c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:.5,far:140}),c.shadow.bias=-25e-5,c.shadow.normalBias=.03;const u=Sm(r),f=ym(r,u);if(Rm(r,f),Dm(r,f),Pm(r,f),Cm(r,f),wm(r,f),f.flush(),!e)for(const k of r.children.filter(dt=>dt.isPointLight&&dt.position.y>2.15&&dt.intensity>=18))Im(r,k.position.x,k.position.y,k.position.z,k.position.y>4?1.15:.82);const m=Um(r),h=[],p=[];r.traverse(k=>{k.userData.beacon&&h.push(k),k.userData.beaconLight&&p.push(k)});const _=Om(r),v=Bm(),d=zm();if(!e)try{t=new dm(i),t.addPass(new pm(r,a));const k=new ji(new $t(innerWidth,innerHeight),.18,.32,.92);t.addPass(k),t.addPass(new gm),t.setPixelRatio(n)}catch{t=null}let l=pn?{...mi,x:pn.x,z:pn.z,...pn.flags}:ul(),S=!1,y=!1,g=!1,b=!1,w=null,P="",D=pn?.yaw??.25,E=D,M=9.7,R=9.7,H=0,q=0,I=0,N=!1,U=D,O=0,F=0,Q=52.4,at="relay";const nt=new Set,vt={x:0,y:0,id:null},Ht=new V,zt=new V(l.x,1.15,l.z-2.7);m.player.position.set(l.x,$n(l.x,l.z),l.z);const L=Yr.map(k=>k.id),G=k=>k==="radio"?!!l.choice:!!l[k],j=new Map,xt=r.children.filter(k=>k.userData.part==="relay-roof"),Et=r.children.filter(k=>k.userData.part==="post-roof"),Vt=Yr.map(k=>{const dt=new ge(new cs(.34,.03,6,24).rotateX(Math.PI/2),new vn({color:"#e89b3c",transparent:!0,opacity:.55,toneMapped:!1}));dt.position.set(k.x,$n(k.x,k.z)+.09,k.z),dt.userData.pickup=!0,r.add(dt);const Dt=new ge(new Za(.13),new vn({color:"#66f0a5",toneMapped:!1}));return Dt.position.set(k.x,$n(k.x,k.z)+1.35,k.z),Dt.userData.pickup=!0,r.add(Dt),{item:dt,glow:Dt,a:k}}),se=ut("view"),tt=ut("joystick"),A=()=>Vm(l,pn);addEventListener("pagehide",A),document.addEventListener("visibilitychange",()=>{document.hidden&&A()});function _t(){const k=innerWidth,dt=innerHeight;a.aspect=k/dt,a.fov=k<630?61:54,a.updateProjectionMatrix(),i.setSize(k,dt,!1),t?.setSize(k,dt)}addEventListener("resize",_t),_t();const $=(k,dt)=>{k&&k.textContent!==dt&&(k.textContent=dt)};function mt(k){$(ut("feedback"),k),q=3.6}function st(){nt.clear(),vt.x=vt.y=0,tt.querySelector("i")&&(tt.querySelector("i").style.transform="")}const Pt=[ut("world").querySelector(".hud"),ut("mission"),ut("scanner"),ut("world").querySelector(".bottom"),tt,ut("use"),ut("touchActions")];function lt(){const k=!S||y||g||b;document.body.classList.toggle("panel-open",y||g||b);for(const dt of Pt)dt&&(dt.inert=k)}const rt=matchMedia("(pointer:coarse),(max-width:650px)");function Nt(k){ut("objectiveToggle").setAttribute("aria-expanded",String(k)),ut("objectiveBody").hidden=!k}Nt(!rt.matches),ut("objectiveToggle").onclick=()=>Nt(ut("objectiveBody").hidden);function It(k){k&&(!S||g||b)||(y=k,ut("mapbox").hidden=!k,ut("mapKey").setAttribute("aria-expanded",String(k)),lt(),st(),k?(C(),ut("closeMap").focus()):ut("mapKey").focus())}function C(){const k=L.filter(G).length;$(ut("findCount"),`Находки: ${k} / ${L.length}`);const dt=ut("hudCount");if(dt){const Dt=dt.querySelector("svg");dt.replaceChildren(),Dt&&dt.append(Dt),dt.append(`${k}/${L.length}`)}for(const[Dt,Yt]of j)Yt.dot.setAttribute("fill",G(Dt)?"#ffcd87":Yt.secret?"#78948e":"#c3d7c8"),Yt.text.hidden=Yt.secret&&!G(Dt),Yt.text.style.display=Yt.text.hidden?"none":"",$(Yt.li,G(Dt)?Yt.name:Yt.secret?"Неизвестная находка":Yt.name+" · не осмотрено"),Yt.li.dataset.done=String(G(Dt))}function x(k,dt,Dt,Yt=[]){g=!0,lt(),st(),ut("journal").hidden=!1,ut("entryKind").textContent=k,ut("entryTitle").textContent=dt,ut("entryText").textContent=Dt,ut("entryActions").replaceChildren();for(const[ee,oe]of Yt){const ye=document.createElement("button");ye.textContent=ee,ye.onclick=oe,ut("entryActions").append(ye)}ut("closeEntry").focus()}function z(){g=!1,ut("journal").hidden=!0,lt(),ut("mapKey").focus()}function Y(){let k="Найди источник сигнала",dt="Пройди вдоль путей к старому ретранслятору. По дороге осмотри станцию.";l.battery&&(k="Дойди до ретранслятора",dt="Лесная тропа уходит на север. Журнал на запасной платформе может помочь с настройкой."),l.log&&!l.tuned&&(k="Настрой 54-й канал",dt="Следуй по лесной дороге до вышки и войди в будку. Для пульта нужна батарея со станции."),l.tuned&&(k="Ответь на сигнал",dt="Кто-то вышел в эфир. Теперь реши, стоит ли называть своё имя."),l.choice&&(k=l.postNote?"Передай отметку на посту":"Найди дорожный пост",dt=l.postNote?"Войди в домик у шлагбаума и включи резервную рацию.":"Перейди Томь по мосту и сверни на север, к дорожному посту. Проверь журнал у шлагбаума."),l.postSignal&&(k="Кемерово услышало сигнал",dt="Дорожный пост оставил ориентир на будущее. Этот маршрут завершён; остальные находки доступны."),$(ut("objective"),k),$(ut("lead"),dt),C()}function et(k){at=k,b=!0,g=!1,ut("journal").hidden=!0,Q=k==="post"&&l.tuned?53.6:52.4,ut("freqSlider").value=String(Math.round(Q*10)),ut("radioDesk").hidden=!1,ut("radioTitle").textContent=k==="post"?"Резервная рация":"Пульт ретранслятора",ut("radioCopy").textContent=k==="post"?"Восточный пост слушает ту же частоту. Поймай 54.0 МГц и передай позывной.":"На шкале три привычных канала, но живой голос держится около 54.0 МГц.",lt(),st(),un(),ut("freqSlider").focus()}function K(){b=!1,ut("radioDesk").hidden=!0,lt(),d.setHiss(.1)}function Mt(){x("54-Й КАНАЛ","Живой голос","«Станция Кемерово. Я вижу свет у вышки. Если ты там, ответь»."+(l.ferry?" Ты сверяешься со схемой с причала: отмеченная на ней дорога ведёт к этой станции.":""),[["Ответить",()=>{l.choice="reply",A(),Y(),d.locked(),x("СВЯЗЬ УСТАНОВЛЕНА","Кто-то ответил","Ты называешься. После паузы голос отвечает: «Тогда я оставлю свет. Ищи нас за рекой».")}],["Оставить запись",()=>{l.choice="record",A(),Y(),d.locked(),x("ЗАПИСЬ СОХРАНЕНА","Следующему путнику","Ты оставляешь запись с координатами вышки. У двери на стене висит карта: через мост и дальше на север есть дорожный пост.")}]])}function ot(){if(!(!w||g||y||b||!S)){switch(F=.45,d.ui(),w.id){case"battery":l.battery=!0,A(),d.pickup(),x(w.kind,"Батарея для рации","В чемодане осталась рабочая батарея. Забираешь её с собой: без неё старый пульт не включится.");break;case"signal":l.signal=!0,A(),d.pickup(),x(w.kind,"Поезд не пришёл","«04:17. Семь раз дали зелёный. Состав так и не ответил. Если радио оживёт, спросите дежурного с другого берега».");break;case"ferry":l.ferry=!0,A(),d.pickup(),x(w.kind,"Ключ от парома","Под лампой лежит ключ с биркой «Кемерово» и клочок схемы. Паром унесло течением, но на схеме отмечен старый путь в обход. Ты отмечаешь находку на карте.");break;case"log":l.log=!0,A(),d.pickup(),x(w.kind,"Последняя запись","«04:17. Город пропал из эфира. Если нас будут искать, оставляем открытым 54-й канал».");break;case"look":l.look=!0,A(),x(w.kind,"Огни на другом берегу","Мост цел. Вдали за долиной всё ещё горят несколько окон. Отсюда лучше видно вышку: она севернее, на западном берегу.");break;case"postNote":l.postNote||(l.postNote=!0,A()),d.pickup(),x(w.kind,"Отметка в журнале","«Если эфир оборвётся, ищите резервную рацию в домике. Скажите: Восточный пост, мост цел. Это наш позывной»."+(l.ferry?" На обороте листа тот же знак, что на схеме с причала.":""));break;case"postSignal":{const k=jl(l);if(k==="sent"){x(w.kind,"Отметка передана","Кемерово приняло сообщение. На карте остался дорожный пост. Сам город впереди.");break}if(k==="no-signal"){x(w.kind,"Частота закрыта","Сначала ответь на 54-м канале у лесного ретранслятора на западном берегу. По этому ответу дежурный поймёт, что ты не случайный голос.");break}if(k==="no-note"){x(w.kind,"Нужен позывной","Посмотри журнал на ящике у шлагбаума. Там записано, что передать на частоте 54.");break}et("post");break}case"radio":if(l.choice){x(w.kind,l.choice==="reply"?"Кто-то ответил":"Следующему путнику","Радиозапись сохранена. За мостом есть дорожный пост. Поищи его на карте.");break}if(!l.battery){x(w.kind,"Нет питания","Нужна батарея. Вернись к чемодану у фасада станции. Батарея видна как маленькая янтарная метка.");break}if(l.tuned){Mt();break}et("relay");break}Y()}}function bt(k){S=!0,ut("intro").hidden=!0,document.body.classList.add("playing"),lt(),P="",st(),Y(),d.unlock(),mt(k?"Экспедиция продолжается. Сканер ловит слабые следы.":"Удерживай WASD для ходьбы. F — фонарь, сканер подскажет направление."),matchMedia("(pointer:coarse)").matches&&mt("Двигайся джойстиком. Проведи по сцене, чтобы повернуть камеру.")}pn?(ut("start").textContent=pn.button,ut("previewNote").hidden=!1,ut("returnGame").hidden=!1,ut("continue").hidden=!0):hl(l)&&(ut("continue").hidden=!1),ut("start").onclick=()=>{!pn&&hl(ul())&&!confirm("Начать заново? Текущее сохранение будет перезаписано после первых шагов.")||(pn||(l={...mi},A()),m.player.position.set(l.x,$n(l.x,l.z),l.z),bt(!1))},ut("continue").onclick=()=>bt(!0),ut("mapKey").onclick=()=>It(!y),ut("closeMap").onclick=()=>It(!1),ut("closeEntry").onclick=z,ut("use").onclick=ot,ut("touchUse").onclick=ot,ut("touchMap").onclick=()=>It(!y);const Ct=()=>{ut("soundKey").setAttribute("aria-pressed",String(d.enabled)),ut("soundKey").setAttribute("aria-label",d.enabled?"Выключить звук":"Включить звук"),ut("soundKey").classList.toggle("is-off",!d.enabled);const k=ut("soundKey").querySelector(".hud-label");k&&(k.textContent=d.enabled?"Звук":"Тишина")};ut("soundKey").onclick=()=>{d.unlock(),d.setEnabled(!d.enabled),Ct()};const ht=()=>{m.setFlashlight(!m.flashlight()),d.flash(),$(ut("flashState"),m.flashlight()?"Фонарь · вкл":"Фонарь · выкл"),ut("touchFlash").classList.toggle("is-on",m.flashlight()),ut("touchFlash").setAttribute("aria-pressed",String(m.flashlight()))};ut("touchFlash").classList.add("is-on"),ut("touchFlash").setAttribute("aria-pressed","true"),ut("touchFlash").onclick=ht,ut("zoomView").onclick=()=>{const k=R<11;R=k?12.8:9.7,$(ut("zoomView"),k?"Ближе":"Сверху")},ut("freqSlider").oninput=()=>{Q=Number(ut("freqSlider").value)/10,d.radioTick(),un()},ut("radioClose").onclick=K,ut("radioLock").onclick=()=>{const k=Ks(Q);if(!k.locked){ut("radioCopy").textContent="Шум не уходит. Подведи стрелку ближе к 54.0 МГц.",d.setHiss(1-k.clarity);return}d.locked(),d.setHiss(.05),at==="relay"?(l.tuned=!0,A(),Y(),K(),Mt()):(K(),x("ВОСТОЧНЫЙ ПОСТ",l.choice==="reply"?"Голос с вышки":"Своя же запись",l.choice==="reply"?"Ты узнаёшь голос с вышки. На этот раз помех почти нет.":"Из динамика звучит твоя же запись. Кто-то на другом конце повторяет координаты.",[["Передать: мост цел",()=>{l=Tm(l),A(),Y(),d.locked(),x("ГЛАВА ЗАВЕРШЕНА","Кемерово на связи","«Восточный пост, услышали. До города держись старого тракта. Мы оставим свет». На этом заканчивается первый маршрут.")}]]))};const St=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","KeyQ","KeyR"]);addEventListener("keydown",k=>{if(!(k.ctrlKey||k.altKey||k.metaKey)){if(d.unlock(),k.code==="Tab"&&(!S||g||y||b)){const Dt=[...ut(b?"radioDesk":g?"journal":y?"mapbox":"intro").querySelectorAll("button,a,summary,input")].filter(ee=>ee.getClientRects().length),Yt=Dt.indexOf(document.activeElement);Dt.length&&(Yt<0||k.shiftKey&&Yt===0||!k.shiftKey&&Yt===Dt.length-1)&&(k.preventDefault(),Dt[k.shiftKey?Dt.length-1:0].focus());return}if(k.code==="Escape"){b?K():g?z():y&&It(!1);return}if(b){(k.code==="ArrowLeft"||k.code==="ArrowRight")&&(k.preventDefault(),Q=An(Q+(k.code==="ArrowRight"?.1:-.1),52,56),ut("freqSlider").value=String(Math.round(Q*10)),un());return}!S||g||(k.code==="KeyM"&&!k.repeat&&(k.preventDefault(),It(!y)),!y&&(k.code==="KeyE"&&!k.repeat&&(k.preventDefault(),ot()),k.code==="KeyF"&&!k.repeat&&(k.preventDefault(),ht()),St.has(k.code)&&(k.preventDefault(),nt.add(k.code))))}}),addEventListener("keyup",k=>nt.delete(k.code)),addEventListener("blur",st),addEventListener("pointerdown",()=>d.unlock(),{once:!0});function Bt(k){const dt=tt.getBoundingClientRect(),Dt=k.clientX-dt.left-dt.width/2,Yt=k.clientY-dt.top-dt.height/2,ee=Math.hypot(Dt,Yt),oe=dt.width*.32,ye=Math.min(ee,oe);vt.x=ee?Dt/ee*ye/oe:0,vt.y=ee?Yt/ee*ye/oe:0,tt.querySelector("i").style.transform=`translate(${vt.x*oe}px,${vt.y*oe}px)`}tt.onpointerdown=k=>{!S||g||y||b||(vt.id=k.pointerId,tt.setPointerCapture(k.pointerId),Bt(k))},tt.onpointermove=k=>{vt.id===k.pointerId&&Bt(k)},tt.onlostpointercapture=tt.onpointercancel=tt.onpointerup=k=>{vt.id===k.pointerId&&(vt.id=null,vt.x=vt.y=0,tt.querySelector("i").style.transform="")};let Ut=null;se.onpointerdown=k=>{!S||g||y||b||(Ut={id:k.pointerId,x:k.clientX,y:k.clientY},se.setPointerCapture(k.pointerId))},se.onpointermove=k=>{Ut?.id===k.pointerId&&(E-=(k.clientX-Ut.x)*.006,Ut.x=k.clientX,Ut.y=k.clientY)},se.onpointerup=se.onpointercancel=se.onlostpointercapture=()=>{Ut=null},se.addEventListener("wheel",k=>{S&&!g&&!b&&(k.preventDefault(),R=An(R+k.deltaY*.012,7.4,17))},{passive:!1});const yt="http://www.w3.org/2000/svg",Ot=k=>89+k*1.78,B=k=>145+k*1.57;function pt(k,dt,Dt){const Yt=document.createElementNS(yt,dt);for(const[ee,oe]of Object.entries(Dt))Yt.setAttribute(ee,oe);return k.append(Yt),Yt}const gt=ut("mapTerrain"),Tt=ut("mapRoutes"),ft=["#243236","#2c3d40","#35484a","#415450","#53645c"],it=ft.map(()=>[]);for(let k=-92;k<59;k+=4)for(let dt=-52;dt<62;dt+=4){const Dt=kt(dt+2,k+2),Yt=An(Math.round(Dt*.49+1.6+.56*Math.sin(dt*.2+k*.15)),0,ft.length-1);it[Yt].push(`M${Ot(dt).toFixed(2)} ${B(k).toFixed(2)}h7.14v6.30h-7.14Z`)}for(let k=0;k<ft.length;k++)pt(gt,"path",{d:it[k].join(""),fill:ft[k]});const At=(k,dt,Dt,Yt,ee,oe)=>pt(k,"polyline",{points:dt.map(([ye,Oe])=>`${Ot(ye).toFixed(1)},${B(Oe).toFixed(1)}`).join(" "),fill:"none",stroke:Dt,"stroke-width":Yt,"stroke-dasharray":ee||"none","stroke-linejoin":"round","stroke-linecap":"round",opacity:oe??1}),qt=Array.from({length:41},(k,dt)=>{const Dt=-95+3.7*dt;return[Ue(Dt),Dt]});At(gt,qt,"#8eaeae",19),At(gt,qt,"#2d5564",17),At(gt,qt,"#92bec5",1,"1 3",.48),At(Tt,Sn,"#202d2d",5),At(Tt,Sn,"#deb88b",2.2),At(Tt,Rn,"#202d2d",4),At(Tt,Rn,"#bfaa89",1.8),At(Tt,vi,"#202d2d",4),At(Tt,vi,"#d4b68a",1.8),At(Tt,no,"#ddc399",1.6,"3 3"),At(Tt,[[41,-20],[43,-32]],"#ddc399",1.3,"2 3"),At(Tt,[[14.8,58],[14.8,-35]],"#a3b6b1",1.3,"3 2");const ne={battery:[-6,9],signal:[4,10],log:[-4,-6],look:[1,10],ferry:[0,-8],radio:[5,-7],postNote:[1,10],postSignal:[1,-8]};for(const k of Yr){const dt=document.createElementNS(yt,"circle"),Dt=document.createElementNS(yt,"text"),Yt=document.createElement("li"),[ee,oe]=ne[k.id],ye=k.id==="ferry"||k.id==="signal";dt.setAttribute("cx",Ot(k.x)),dt.setAttribute("cy",B(k.z)),dt.setAttribute("r",ye?"2.2":"3.2"),Dt.setAttribute("x",Ot(k.x)+ee),Dt.setAttribute("y",B(k.z)+oe),Dt.setAttribute("text-anchor",k.id==="look"||k.id==="ferry"||k.id.startsWith("post")?"end":"middle"),Dt.textContent=k.map,ut("mapPins").append(dt,Dt),ut("findList").append(Yt),j.set(k.id,{dot:dt,text:Dt,li:Yt,name:k.name,secret:ye})}C();const ie=ut("scope").getContext("2d"),Pe=ut("radioScope").getContext("2d");function Fe(k,dt){const Dt=ie,Yt=ut("scope").width,ee=ut("scope").height;Dt.fillStyle="#07110e",Dt.fillRect(0,0,Yt,ee),Dt.strokeStyle="#66f0a555",Dt.beginPath();for(let oe=0;oe<Yt;oe++){const ye=Math.sin(oe*.18+H*7)*(.18+k*.7)+Math.sin(oe*.51-H*11)*k*.25,Oe=ee/2+ye*ee*.38;oe?Dt.lineTo(oe,Oe):Dt.moveTo(oe,Oe)}Dt.stroke(),$(ut("scanLabel"),k>.12?Math.abs(dt)<.4?"След впереди":dt<0?"След левее":"След правее":"Эфир пуст"),ut("scanFill").style.width=`${Math.round(k*100)}%`,ut("scanNeedle").style.left=`${50+An(dt,-1.2,1.2)/1.2*46}%`}function un(){const k=Ks(Q);$(ut("freqValue"),Q.toFixed(1));const dt=Pe,Dt=ut("radioScope").width,Yt=ut("radioScope").height;dt.fillStyle="#07110e",dt.fillRect(0,0,Dt,Yt),dt.strokeStyle=k.locked?"#66f0a5":"#8fbf9a",dt.beginPath();for(let ee=0;ee<Dt;ee++){const oe=k.clarity,ye=(1-oe)*Math.sin(ee*.7+H*20)*.7+oe*Math.sin(ee*.09+H*3)*.45,Oe=Yt/2+ye*Yt*.4;ee?dt.lineTo(ee,Oe):dt.moveTo(ee,Oe)}dt.stroke(),d.setHiss(1-k.clarity),k.locked&&(ut("radioCopy").textContent="Частота села. Шипение почти исчезло — можно фиксировать канал.")}const Ke=(k,dt)=>Am(k,dt,f.solids);let an=performance.now(),Pn=0,tn=0,De=0;new jt;function on(k){const dt=Math.min(.05,Math.max(0,(k-an)/1e3));an=k,H+=dt,F=Math.max(0,F-dt);const Dt=S&&!g&&!y&&!b;E+=Dt?(+nt.has("KeyR")-+nt.has("KeyQ"))*dt*1.67:0,D=Bi(D,E,1-Math.exp(-11*dt)),M=Bi(M,R,1-Math.exp(-9*dt));const Yt=Dt?+(nt.has("KeyD")||nt.has("ArrowRight"))-+(nt.has("KeyA")||nt.has("ArrowLeft"))+vt.x:0,ee=Dt?+(nt.has("KeyS")||nt.has("ArrowDown"))-+(nt.has("KeyW")||nt.has("ArrowUp"))+vt.y:0,oe=Math.hypot(Yt,ee),ye=oe>1?1/oe:1,Oe=Math.cos(D),T=Math.sin(D),X=nt.has("ShiftLeft")||nt.has("ShiftRight"),Z=X?9.4:6.2,J=(Yt*Oe+ee*T)*ye,W=(ee*Oe-Yt*T)*ye;let ct=!1,wt=!1;if(oe>.05){const Jt=l.x+J*Z*dt,Me=l.z+W*Z*dt;if(Ke(Jt,l.z)&&(l.x=Jt,ct=!0),Ke(l.x,Me)&&(l.z=Me,ct=!0),ct){wt=!0;const ln=Math.atan2(-J,-W);U+=Math.atan2(Math.sin(ln-U),Math.cos(ln-U))*(1-Math.exp(-18*dt)),N=!0;const ue=Math.floor(H*(X?3.4:2.3));ue!==O&&(O=ue,d.foot(Fm(l.x,l.z),X))}}N&&performance.now()-I>660&&(N=!1,I=performance.now(),A());const Ft=Math.abs(l.x+4)<3.75&&l.z<-61.5&&l.z>-69;for(const Jt of xt)Jt.visible=!Ft;for(const Jt of Et)Jt.visible=!bm(l.x,l.z);const Lt=Bi(m.player.position.y,$n(l.x,l.z),1-Math.exp(-15*dt));m.update({dt,elapsed:H,moving:wt,running:X,heading:U,x:l.x,y:Lt,z:l.z,using:F>0}),f.windTime&&(f.windTime.value=H);const Xt=_.update(dt,H,l.x,l.z,r.fog,u.waterMat);o.intensity=Bi(o.intensity,Xt.hemi,1-Math.exp(-1.5*dt)),c.intensity=Bi(c.intensity,Xt.sun,1-Math.exp(-1.5*dt)),d.setZone(Zl(l.x,l.z));const Kt=S&&Dt?v.tick(l.x,l.z):null;Kt?(mt(Kt.text),d.echo(),Kt.id==="horn"&&d.horn(),d.setDrone(.8)):v.seen.size&&d.setDrone(.25);const Gt=[...Yr.filter(Jt=>!G(Jt.id)).map(Jt=>({...Jt,kind:"find"})),...v.events.filter(Jt=>!v.seen.has(Jt.id)).map(Jt=>({...Jt,kind:"echo"}))],Zt=km(l.x,l.z,U,Gt);S&&Fe(Zt.strength,Zt.bearing),d.setHiss(b?1-Ks(Q).clarity:.08+Zt.strength*.35),b&&un();const le=!S;le&&(De+=dt*.08,D=pn?.yaw??.55+Math.sin(De)*.18);const ve=M+(le?3.4:0),me=ve*(le?.34:.27)+(le?3.3:1.95);Ht.set(l.x-1.6*Math.sin(D),m.player.position.y+1.12,l.z-1.6*Math.cos(D)),zt.lerp(Ht,1-Math.exp(-9*dt)),a.position.set(zt.x+Math.sin(D)*ve,zt.y+me,zt.z+Math.cos(D)*ve),a.lookAt(zt),s.position.copy(a.position),s.material.uniforms?.time&&(s.material.uniforms.time.value=H),c.position.set(l.x-26,38,l.z+18),c.target.position.set(l.x,0,l.z);const fe=Math.sin(H*4.2)>.15;for(const Jt of h)Jt.material.color.set(fe?"#ff4a38":"#4a1814");for(const Jt of p)Jt.intensity=fe?18:1.2;let Wt=null,xe=2.8;for(const{a:Jt,item:Me,glow:ln}of Vt){const ue=Math.hypot(l.x-Jt.x,l.z-Jt.z),Ge=G(Jt.id),We=Jt.id==="ferry"||Jt.id==="signal";ln.visible=!Ge&&(!We||ue<8||Zt.strength>.45),Me.visible=!We||ue<8||Zt.strength>.4,Me.material.opacity=Ge?.14:.48+Math.sin(H*2.4)*.2,ln.rotation.y=H*1.15,ln.position.y=$n(Jt.x,Jt.z)+1.22+Math.sin(H*2.1)*.12,ue<xe&&(Wt=Jt,xe=ue)}if(w=Wt,ut("use").hidden=!w||!Dt,ut("touchUse").classList.toggle("is-ready",!!(w&&Dt)),w&&Dt){$(ut("use").lastElementChild,w.name),Ht.set(w.x,$n(w.x,w.z)+1.7,w.z).project(a);const Jt=innerWidth*(Ht.x+1)/2,Me=innerHeight*(1-Ht.y)/2;ut("target").hidden=Jt<74||Jt>innerWidth-74||Me<95||Me>innerHeight-65,ut("target").style.left=Jt+"px",ut("target").style.top=Me+"px",$(ut("target"),w.name)}else ut("target").hidden=!0;const re=Nm(l.x,l.z);if(S&&P!==re){P=re,$(ut("district"),re);const Jt=ut("districtLabel");Jt.getAnimations().forEach(Me=>Me.cancel()),matchMedia("(prefers-reduced-motion: reduce)").matches||Jt.animate([{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.76},{opacity:0}],{duration:2700,fill:"both"})}const He=["С","СЗ","З","ЮЗ","Ю","ЮВ","В","СВ"];$(ut("bearing"),He[(Math.round(D/(Math.PI/4))%8+8)%8]),y&&(ut("mapPlayer").setAttribute("cx",Ot(l.x)),ut("mapPlayer").setAttribute("cy",B(l.z))),q-=dt,q<=0&&ut("feedback").textContent&&(ut("feedback").textContent=""),t?t.render():i.render(r,a),k-tn>1e3?(tn&&Pn<18&&n>1.25&&(n=Math.max(1.25,n-.15),i.setPixelRatio(n),t?.setPixelRatio(n),_t()),tn=k,Pn=0):Pn++,requestAnimationFrame(on)}const Dn="Город замолчал в 04:17. На пустом перроне ещё горит свет. А старый ретранслятор зовёт кого-то по имени.";if(!matchMedia("(prefers-reduced-motion: reduce)").matches){ut("teletype").textContent="";let k=0;const dt=()=>{k<=Dn.length&&(ut("teletype").textContent=Dn.slice(0,k++),setTimeout(dt,12))};dt()}lt(),Y(),requestAnimationFrame(on)}Hm();

(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ar=1e3,Sl=1001,Cl=1002,su=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,te=1033,ne=33776,re=33777,A=33778,ie=33779,ae=35840,oe=35841,j=35842,se=35843,ce=36196,le=37492,ue=37496,de=37488,fe=37489,pe=37490,me=37491,he=37808,ge=37809,_e=37810,ve=37811,ye=37812,be=37813,xe=37814,Se=37815,Ce=37816,we=37817,Te=37818,Ee=37819,et=37820,tt=37821,nt=36492,rt=36494,it=36495,at=36283,ot=36284,st=36285,ct=36286,lt=2300,ut=2301,dt=2302,ft=2303,M=2400,pt=2401,mt=2402,ht=3200,gt=`srgb`,N=`srgb-linear`,_t=`linear`,P=`srgb`,vt=7680,yt=35044,bt=2e3;function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var St={};function Ct(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function F(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function I(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tt(...e){let t=e.join(` `);t in St||(St[t]=!0,F(...e))}var Et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},en=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nn=Math.PI/180,rn=180/Math.PI;function an(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tn[e&255]+tn[e>>8&255]+tn[e>>16&255]+tn[e>>24&255]+`-`+tn[t&255]+tn[t>>8&255]+`-`+tn[t>>16&15|64]+tn[t>>24&255]+`-`+tn[n&63|128]+tn[n>>8&255]+`-`+tn[n>>16&255]+tn[n>>24&255]+tn[r&255]+tn[r>>8&255]+tn[r>>16&255]+tn[r>>24&255]).toLowerCase()}function L(e,t,n){return Math.max(t,Math.min(n,e))}function on(e,t,n){return(1-n)*e+n*t}function sn(e){return 2**Math.floor(Math.log2(e))}function cn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ln(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function un(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:F(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(L(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fn.copy(this).projectOnVector(e),this.sub(fn)}reflect(e){return this.sub(fn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fn=new z,pn=new dn,B=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(mn.makeScale(e,t)),this}rotate(e){return Tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(mn.makeRotation(-e)),this}translate(e,t){return Tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(mn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mn=new B,hn=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gn=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),_n=function(){let e={enabled:!0,workingColorSpace:N,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=vn(e.r),e.g=vn(e.g),e.b=vn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_t:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[N]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:hn,fromXYZ:gn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:t,whitePoint:r,transfer:P,toXYZ:hn,fromXYZ:gn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),e}();function vn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function yn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var bn,xn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bn===void 0&&(bn=xt(`canvas`)),bn.width=e.width,bn.height=e.height;let t=bn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=bn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vn(t[e]/255)*255):t[e]=vn(t[e]);return{data:t,width:e.width,height:e.height}}return F(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Sn=0,Cn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sn++}),this.uuid=an(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(wn(r[t].image)):e.push(wn(r[t]))}else e=wn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function wn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(F(`Texture: Unable to serialize Texture.`),{})}var Tn=0,En=new z,er=class e extends en{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Sl,i=Sl,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=an(),this.name=``,this.source=new Cn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(En).x}get height(){return this.source.getSize(En).y}get depth(){return this.source.getSize(En).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){F(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ar:e.x-=Math.floor(e.x);break;case Sl:e.x=e.x<0?0:1;break;case Cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ar:e.y-=Math.floor(e.y);break;case Sl:e.y=e.y<0?0:1;break;case Cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};er.DEFAULT_IMAGE=null,er.DEFAULT_MAPPING=300,er.DEFAULT_ANISOTROPY=1;var tr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=L(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this.w=L(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this.w=L(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nr=class extends en{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tr(0,0,e,t),this.scissorTest=!1,this.viewport=new tr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new er({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Cn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},rr=class extends nr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=su,this.minFilter=su,this.wrapR=Sl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=su,this.minFilter=su,this.wrapR=Sl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},or=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/sr.setFromMatrixColumn(e,0).length(),i=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lr,e,ur)}lookAt(e,t,n){let r=this.elements;return pr.subVectors(e,t),pr.lengthSq()===0&&(pr.z=1),pr.normalize(),dr.crossVectors(n,pr),dr.lengthSq()===0&&(Math.abs(n.z)===1?pr.x+=1e-4:pr.z+=1e-4,pr.normalize(),dr.crossVectors(n,pr)),dr.normalize(),fr.crossVectors(pr,dr),r[0]=dr.x,r[4]=fr.x,r[8]=pr.x,r[1]=dr.y,r[5]=fr.y,r[9]=pr.y,r[2]=dr.z,r[6]=fr.z,r[10]=pr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],re=r[3],A=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*ee+c*re,i[4]=a*S+o*E+s*k+c*A,i[8]=a*C+o*D+s*te+c*ie,i[12]=a*w+o*O+s*ne+c*ae,i[1]=l*x+u*T+d*ee+f*re,i[5]=l*S+u*E+d*k+f*A,i[9]=l*C+u*D+d*te+f*ie,i[13]=l*w+u*O+d*ne+f*ae,i[2]=p*x+m*T+h*ee+g*re,i[6]=p*S+m*E+h*k+g*A,i[10]=p*C+m*D+h*te+g*ie,i[14]=p*w+m*O+h*ne+g*ae,i[3]=_*x+v*T+y*ee+b*re,i[7]=_*S+v*E+y*k+b*A,i[11]=_*C+v*D+y*te+b*ie,i[15]=_*w+v*O+y*ne+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=sr.set(r[0],r[1],r[2]).length(),o=sr.set(r[4],r[5],r[6]).length(),s=sr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),cr.copy(this);let c=1/a,l=1/o,u=1/s;return cr.elements[0]*=c,cr.elements[1]*=c,cr.elements[2]*=c,cr.elements[4]*=l,cr.elements[5]*=l,cr.elements[6]*=l,cr.elements[8]*=u,cr.elements[9]*=u,cr.elements[10]*=u,t.setFromRotationMatrix(cr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new z,cr=new or,lr=new z(0,0,0),ur=new z(1,1,1),dr=new z,fr=new z,pr=new z,mr=new or,hr=new dn,gr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(L(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-L(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(L(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-L(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(L(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-L(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:F(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hr.setFromEuler(this),this.setFromQuaternion(hr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gr.DEFAULT_ORDER=`XYZ`;var _r=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},vr=0,yr=new z,br=new dn,xr=new or,Sr=new z,Cr=new z,wr=new z,Tr=new dn,Er=new z(1,0,0),ei=new z(0,1,0),ti=new z(0,0,1),ni={type:`added`},ri={type:`removed`},ii={type:`childadded`,child:null},ai={type:`childremoved`,child:null},oi=!0,si=!0,ci=class e extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=an(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new gr,r=new dn,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new or},normalMatrix:{value:new B}}),this.matrix=new or,this.matrixWorld=new or,this.matrixAutoUpdate=oi,this.matrixWorldAutoUpdate=si,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(Er,e)}rotateY(e){return this.rotateOnAxis(ei,e)}rotateZ(e){return this.rotateOnAxis(ti,e)}translateOnAxis(e,t){return yr.copy(e).applyQuaternion(this.quaternion),this.position.add(yr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Er,e)}translateY(e){return this.translateOnAxis(ei,e)}translateZ(e){return this.translateOnAxis(ti,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sr.copy(e):Sr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(Cr,Sr,this.up):xr.lookAt(Sr,Cr,this.up),this.quaternion.setFromRotationMatrix(xr),r&&(xr.extractRotation(r.matrixWorld),br.setFromRotationMatrix(xr),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?I(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null):I(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,wr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Tr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),oi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),oi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),si}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),si=e}};ci.DEFAULT_UP=new z(0,1,0);var V=class extends ci{constructor(){super(),this.isGroup=!0,this.type=`Group`}},li={type:`move`},ui=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new V,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new V,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new V,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(li)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new V;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},di={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},fi={h:0,s:0,l:0},pi={h:0,s:0,l:0};function mi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_n.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_n.workingColorSpace){return this.r=e,this.g=t,this.b=n,_n.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_n.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=L(t,0,1),n=L(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=mi(i,r,e+1/3),this.g=mi(i,r,e),this.b=mi(i,r,e-1/3)}return _n.colorSpaceToWorking(this,r),this}setStyle(e,t=gt){function n(t){t!==void 0&&parseFloat(t)<1&&F(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:F(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);F(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=di[e.toLowerCase()];return n===void 0?F(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}copyLinearToSRGB(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return _n.workingToColorSpace(hi.copy(this),e),Math.round(L(hi.r*255,0,255))*65536+Math.round(L(hi.g*255,0,255))*256+Math.round(L(hi.b*255,0,255))}getHexString(e=gt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_n.workingColorSpace){_n.workingToColorSpace(hi.copy(this),t);let n=hi.r,r=hi.g,i=hi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=_n.workingColorSpace){return _n.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=gt){_n.workingToColorSpace(hi.copy(this),e);let t=hi.r,n=hi.g,r=hi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(pi),fi.s===0&&(fi.h=pi.h),pi.s===0&&(pi.h=fi.h);let n=on(fi.h,pi.h,t),r=on(fi.s,pi.s,t),i=on(fi.l,pi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new H;H.NAMES=di;var gi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new H(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_i=class extends ci{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gr,this.environmentIntensity=1,this.environmentRotation=new gr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new z,yi=new z,bi=new z,xi=new z,Si=new z,Ci=new z,wi=new z,Ti=new z,Ei=new z,ea=new z,ta=new tr,na=new tr,ra=new tr,ia=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),vi.subVectors(e,t),r.cross(vi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){vi.subVectors(r,t),yi.subVectors(n,t),bi.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(yi),s=vi.dot(bi),c=yi.dot(yi),l=yi.dot(bi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xi)!==null&&xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,xi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,xi.x),s.addScaledVector(a,xi.y),s.addScaledVector(o,xi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ta.setScalar(0),na.setScalar(0),ra.setScalar(0),ta.fromBufferAttribute(e,t),na.fromBufferAttribute(e,n),ra.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ta,i.x),a.addScaledVector(na,i.y),a.addScaledVector(ra,i.z),a}static isFrontFacing(e,t,n,r){return vi.subVectors(n,t),yi.subVectors(e,t),vi.cross(yi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),vi.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Si.subVectors(r,n),Ci.subVectors(i,n),Ti.subVectors(e,n);let s=Si.dot(Ti),c=Ci.dot(Ti);if(s<=0&&c<=0)return t.copy(n);Ei.subVectors(e,r);let l=Si.dot(Ei),u=Ci.dot(Ei);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Si,a);ea.subVectors(e,i);let f=Si.dot(ea),p=Ci.dot(ea);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ci,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return wi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(wi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Si,a).addScaledVector(Ci,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},aa=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,sa):sa.fromBufferAttribute(r,t),sa.applyMatrix4(e.matrixWorld),this.expandByPoint(sa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,sa),sa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ha),ga.subVectors(this.max,ha),la.subVectors(e.a,ha),ua.subVectors(e.b,ha),da.subVectors(e.c,ha),!ba(ya,la,ua,da,ga)))return!1;fa.subVectors(ua,la),pa.subVectors(da,ua),ma.subVectors(la,da);let t=[0,-fa.z,fa.y,0,-pa.z,pa.y,0,-ma.z,ma.y,fa.z,0,-fa.x,pa.z,0,-pa.x,ma.z,0,-ma.x,-fa.y,fa.x,0,-pa.y,pa.x,0,-ma.y,ma.x,0];return ba(t,la,ua,da,ga)?(_a.crossVectors(fa,pa),t=[_a.x,_a.y,_a.z],ba(t,la,ua,da,ga)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oa=[new z,new z,new z,new z,new z,new z,new z,new z],sa=new z,ca=new aa,la=new z,ua=new z,da=new z,fa=new z,pa=new z,ma=new z,ha=new z,ga=new z,_a=new z,va=new z,ya=[1,0,0,0,1,0,0,0,1];function ba(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){va.fromArray(e,a);let o=i.x*Math.abs(va.x)+i.y*Math.abs(va.y)+i.z*Math.abs(va.z),s=t.dot(va),c=n.dot(va),l=r.dot(va);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var xa=new z,Sa=new R,Ca=0,wa=class extends en{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ca++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:cn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix4(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyNormalMatrix(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.transformDirection(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.round(e*t)}},Ta=class extends wa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ea=class extends wa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},eo=class extends wa{constructor(e,t,n){super(new Float32Array(e),t,n)}},to=new aa,no=new z,ro=new z,io=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?to.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(no,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(ro)),this.expandByPoint(no.copy(e.center).sub(ro)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ao=0,oo=new or,so=new ci,co=new z,lo=new aa,uo=new aa,fo=new z,po=new z,mo=new z,ho=class e extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ao++}),this.uuid=an(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ea:Ta)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oo.makeRotationFromQuaternion(e),this.applyMatrix4(oo),this}rotateX(e){return oo.makeRotationX(e),this.applyMatrix4(oo),this}rotateY(e){return oo.makeRotationY(e),this.applyMatrix4(oo),this}rotateZ(e){return oo.makeRotationZ(e),this.applyMatrix4(oo),this}translate(e,t,n){return oo.makeTranslation(e,t,n),this.applyMatrix4(oo),this}scale(e,t,n){return oo.makeScale(e,t,n),this.applyMatrix4(oo),this}lookAt(e){return so.lookAt(e),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new eo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&F(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new aa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,lo.min),mo.addVectors(this.boundingBox.max,lo.max),this.boundingBox.expandByPoint(po),this.boundingBox.expandByPoint(mo)):(this.boundingBox.expandByPoint(lo.min),this.boundingBox.expandByPoint(lo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&I(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(lo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(lo.min,uo.min),mo.addVectors(lo.max,uo.max),lo.expandByPoint(po),lo.expandByPoint(mo)):(lo.expandByPoint(uo.min),lo.expandByPoint(uo.max))}lo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fo.fromBufferAttribute(a,t),o&&(co.fromBufferAttribute(e,t),fo.add(co)),r=Math.max(r,n.distanceToSquared(fo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&I(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){I(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new wa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new wa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fo.fromBufferAttribute(e,t),fo.normalize(),e.setXYZ(t,fo.x,fo.y,fo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new wa(a,r,i)}if(this.index===null)return F(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},go=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=yt,this.updateRanges=[],this.version=0,this.uuid=an()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_o(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_o(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _o(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=an()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var vo=new z,yo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:cn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix4(e),this.setXYZ(t,vo.x,vo.y,vo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyNormalMatrix(e),this.setXYZ(t,vo.x,vo.y,vo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.transformDirection(e),this.setXYZ(t,vo.x,vo.y,vo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ct(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new wa(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ct(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.data.array):Math.round(e*t)}},bo=new z,xo=new z,So=new B,Co=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=bo.subVectors(n,t).cross(xo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(bo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||So.getNormalMatrix(e),r=this.coplanarPoint(bo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wo=0,To=class extends en{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wo++}),this.uuid=an(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vt,this.stencilZFail=vt,this.stencilZPass=vt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){F(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Co().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Eo=class extends To{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},es,ts=new z,ns=new z,rs=new z,is=new R,as=new R,os=new or,ss=new z,cs=new z,ls=new z,us=new R,ds=new R,fs=new R,ps=class extends ci{constructor(e=new Eo){if(super(),this.isSprite=!0,this.type=`Sprite`,es===void 0){es=new ho;let e=new go(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);es.setIndex([0,1,2,0,2,3]),es.setAttribute(`position`,new yo(e,3,0,!1)),es.setAttribute(`uv`,new yo(e,2,3,!1))}this.geometry=es,this.material=e,this.center=new R(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&I(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ns.setFromMatrixScale(this.matrixWorld),os.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-rs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ms(ss.set(-.5,-.5,0),rs,a,ns,r,i),ms(cs.set(.5,-.5,0),rs,a,ns,r,i),ms(ls.set(.5,.5,0),rs,a,ns,r,i),us.set(0,0),ds.set(1,0),fs.set(1,1);let o=e.ray.intersectTriangle(ss,cs,ls,!1,ts);if(o===null&&(ms(cs.set(-.5,.5,0),rs,a,ns,r,i),ds.set(0,1),(o=e.ray.intersectTriangle(ss,ls,cs,!1,ts))===null))return;let s=e.ray.origin.distanceTo(ts);s<e.near||s>e.far||t.push({distance:s,point:ts.clone(),uv:ia.getInterpolation(ts,ss,cs,ls,us,ds,fs,new R),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ms(e,t,n,r,i,a){is.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?as.copy(is):(as.x=a*is.x-i*is.y,as.y=i*is.x+a*is.y),e.copy(t),e.x+=as.x,e.y+=as.y,e.applyMatrix4(os)}var hs=new z,gs=new z,_s=new z,vs=new z,ys=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){gs.copy(e).add(t).multiplyScalar(.5),_s.copy(t).sub(e).normalize(),vs.copy(this.origin).sub(gs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(_s),o=vs.dot(this.direction),s=-vs.dot(_s),c=vs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(gs).addScaledVector(_s,d),f}intersectSphere(e,t){if(e.radius<0)return null;hs.subVectors(e.center,this.origin);let n=hs.dot(this.direction),r=hs.dot(hs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,re;if(y>=b&&y>=x?(w=s,D=u,k=p,re=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,re=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,re=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let A=S/w,ie=C/w,ae=1/w,oe=T-A*D,j=E-ie*D,se=O-A*k,ce=ee-ie*k,le=te-A*re,ue=ne-ie*re,de=le*ce-ue*se,fe=oe*ue-j*le,pe=se*j-ce*oe;if(r){if(de<0||fe<0||pe<0)return null}else if((de<0||fe<0||pe<0)&&(de>0||fe>0||pe>0))return null;let me=de+fe+pe;if(me===0)return null;let he=ae*(de*D+fe*k+pe*re);return(me>0?he<0:he>0)?null:this.at(he/me,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bs=class extends To{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xs=new or,Ss=new ys,Cs=new io,ws=new z,Ts=new z,Es=new z,ec=new z,tc=new z,nc=new z,rc=new z,ic=new R,ac=new R,oc=new R,sc=new tr,cc=new tr,lc=new z,uc=new z,U=class extends ci{constructor(e=new ho,t=new bs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){cc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(sc.fromBufferAttribute(a[e],t),o?cc.addScaledVector(sc,r):cc.addScaledVector(sc.sub(n),r))}n.add(cc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(i),Ss.copy(e.ray).recast(e.near),Cs.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Cs,ws)===null||Ss.origin.distanceToSquared(ws)>(e.far-e.near)**2)||(xs.copy(i).invert(),Ss.copy(e.ray).applyMatrix4(xs),(n.boundingBox===null||Ss.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=dc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=dc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=dc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=dc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function dc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Ts),e.getVertexAttribute(`position`,c,Es),e.getVertexAttribute(`position`,l,ec);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;uc.copy(s),uc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(uc);return c<n.near||c>n.far?null:{distance:c,point:uc.clone(),object:e}}(e,t,n,r,Ts,Es,ec,lc);if(u){let t=new z;ia.getBarycoord(lc,Ts,Es,ec,t),i&&(e.getVertexAttribute(`uv`,s,ic),e.getVertexAttribute(`uv`,c,ac),e.getVertexAttribute(`uv`,l,oc),u.uv=new R().addScaledVector(ic,t.x).addScaledVector(ac,t.y).addScaledVector(oc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ic),e.getVertexAttribute(`uv1`,c,ac),e.getVertexAttribute(`uv1`,l,oc),u.uv1=new R().addScaledVector(ic,t.x).addScaledVector(ac,t.y).addScaledVector(oc,t.z)),o&&(e.getVertexAttribute(`normal`,s,tc),e.getVertexAttribute(`normal`,c,nc),e.getVertexAttribute(`normal`,l,rc),u.normal=new z().addScaledVector(tc,t.x).addScaledVector(nc,t.y).addScaledVector(rc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new z,materialIndex:0};ia.getNormal(Ts,Es,ec,n.normal),u.face=n,u.barycoord=t}return u}var fc=class extends er{constructor(e=null,t=1,n=1,r,i,a,o,s,c=su,l=su,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pc=new io,mc=new R(.5,.5),hc=new z,gc=class{constructor(e=new Co,t=new Co,n=new Co,r=new Co,i=new Co,a=new Co){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pc)}intersectsSprite(e){return pc.center.set(0,0,0),pc.radius=.7071067811865476+mc.distanceTo(e.center),pc.applyMatrix4(e.matrixWorld),this.intersectsSphere(pc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(hc.x=r.normal.x>0?e.max.x:e.min.x,hc.y=r.normal.y>0?e.max.y:e.min.y,hc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_c=new or,vc=class e{constructor(){this.coordinateSystem=bt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];_c.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new gc),n[e].setFromProjectionMatrix(_c,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new gc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},yc=class extends To{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bc=new z,xc=new z,Sc=new or,Cc=new ys,wc=new io,Tc=new z,Ec=new z,el=class extends ci{constructor(e=new ho,t=new yc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)bc.fromBufferAttribute(t,e-1),xc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=bc.distanceTo(xc);e.setAttribute(`lineDistance`,new eo(n,1))}else F(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(r),wc.radius+=i,e.ray.intersectsSphere(wc)===!1)return;Sc.copy(r).invert(),Cc.copy(e.ray).applyMatrix4(Sc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=tl(this,e,Cc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=tl(this,e,Cc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=tl(this,e,Cc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=tl(this,e,Cc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function tl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(bc.fromBufferAttribute(s,i),xc.fromBufferAttribute(s,a),n.distanceSqToSegment(bc,xc,Tc,Ec)>r)return;Tc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Tc);if(!(c<t.near||c>t.far))return{distance:c,point:Ec.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var nl=class extends To{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rl=new or,il=new ys,al=new io,ol=new z,sl=class extends ci{constructor(e=new ho,t=new nl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(r),al.radius+=i,e.ray.intersectsSphere(al)===!1)return;rl.copy(r).invert(),il.copy(e.ray).applyMatrix4(rl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ol.fromBufferAttribute(l,n),cl(ol,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ol.fromBufferAttribute(l,a),cl(ol,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function cl(e,t,n,r,i,a,o){let s=il.distanceSqToPoint(e);if(s<n){let n=new z;il.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ll=class extends er{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ul=class extends er{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},dl=class extends er{constructor(e,t,n=m,r,i,a,o=su,s=su,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fl=class extends dl{constructor(e,t=m,n=301,r,i,a=su,o=su,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pl=class extends er{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ml=class e extends ho{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new eo(c,3)),this.setAttribute(`normal`,new eo(l,3)),this.setAttribute(`uv`,new eo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hl=class e extends ho{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new z,l=new R;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new eo(a,3)),this.setAttribute(`normal`,new eo(o,3)),this.setAttribute(`uv`,new eo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gl=class e extends ho{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new eo(u,3)),this.setAttribute(`normal`,new eo(d,3)),this.setAttribute(`uv`,new eo(f,2));function _(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_l=class e extends gl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vl=class e extends ho{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new eo(i,3)),this.setAttribute(`normal`,new eo(i.slice(),3)),this.setAttribute(`uv`,new eo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},yl=class e extends vl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},bl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){F(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new R:new z);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new or;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(L(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(L(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xl=class extends bl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new R){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends xl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var wl=new z,Tl=new z,El=new n,eu=new n,tu=new n,nu=class extends bl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(Tl.subVectors(n[0],n[1]).add(n[0]),s=Tl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(wl.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=wl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),El.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),eu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),tu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(El.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),eu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),tu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(El.calc(o),eu.calc(o),tu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ru(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function iu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function au(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var ou=class extends bl{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(au(e,n.x,r.x,i.x,a.x),au(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},r=class extends bl{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(au(e,n.x,r.x,i.x,a.x),au(e,n.y,r.y,i.y,a.y),au(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cu=class extends bl{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lu=class extends bl{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new z){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uu=class extends bl{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=this.v0,r=this.v1,i=this.v2;return t.set(iu(e,n.x,r.x,i.x),iu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},du=class extends bl{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2;return t.set(iu(e,n.x,r.x,i.x),iu(e,n.y,r.y,i.y),iu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fu=class extends bl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(ru(a,o.x,s.x,c.x,l.x),ru(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}},pu=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:nu,CubicBezierCurve:ou,CubicBezierCurve3:r,EllipseCurve:xl,LineCurve:cu,LineCurve3:lu,QuadraticBezierCurve:uu,QuadraticBezierCurve3:du,SplineCurve:fu}),mu=class extends bl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new pu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new pu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},hu=class extends mu{constructor(e){super(),this.type=`Path`,this.currentPoint=new R,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new cu(this.currentPoint.clone(),new R(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new uu(this.currentPoint.clone(),new R(e,t),new R(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ou(this.currentPoint.clone(),new R(e,t),new R(n,r),new R(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new fu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new xl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gu=class extends hu{constructor(e){super(e),this.uuid=an(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new hu().fromJSON(n))}return this}};function _u(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=vu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=vu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(nd(o))}i.sort(Tu);for(let e=0;e<i.length;e++)n=Eu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return bu(a,o,n,s,c,l,0),o}function vu(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=pd(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=pd(i/r|0,e[i],e[i+1],a);return a&&sd(a,a.next)&&(md(a),a=a.next),a}function yu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(sd(n,n.next)||od(n.prev,n,n.next)===0)){if(md(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function bu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=td(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Su(e,r,i,a):xu(e))t.push(c.i,e.i,l.i),md(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=Cu(yu(e),t),bu(e,t,n,r,i,a,2)):o===2&&wu(e,t,n,r,i,a):bu(yu(e),t,n,r,i,a,1);break}}}function xu(e){let t=e.prev,n=e.next;if(od(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&id(r,o,i,s,a,c,p.x,p.y)&&od(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Su(e,t,n,r){let i=e.prev,a=e.next;if(od(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=td(f,p,t,n,r),_=td(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&id(o,l,s,u,c,d,v.x,v.y)&&od(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&id(o,l,s,u,c,d,y.x,y.y)&&od(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&id(o,l,s,u,c,d,v.x,v.y)&&od(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&id(o,l,s,u,c,d,y.x,y.y)&&od(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Cu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!sd(r,i)&&cd(r,n,n.next,i)&&dd(r,i)&&dd(i,r)&&(t.push(r.i,n.i,i.i),md(n),md(n.next),n=e=i),n=n.next}while(n!==e);return yu(n)}function wu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ad(o,e)){let s=fd(o,e);o=yu(o,o.next),s=yu(s,s.next),bu(o,t,n,r,i,a,0),bu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Tu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function Eu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(sd(e,n))return n;do{if(sd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&rd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);dd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ed(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=fd(n,e);return yu(r,r.next),yu(n,n.next)}function ed(e,t){return od(e.prev,e,t.prev)<0&&od(t.next,e,e.next)<0}function td(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function nd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function rd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function id(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&rd(e,t,n,r,i,a,o,s)}function ad(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&cd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(dd(e,t)&&dd(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(od(e.prev,e,t.prev)||od(e,t.prev,t))||sd(e,t)&&od(e.prev,e,e.next)>0&&od(t.prev,t,t.next)>0)}function od(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function sd(e,t){return e.x===t.x&&e.y===t.y}function cd(e,t,n,r){let i=ud(od(e,t,n)),a=ud(od(e,t,r)),o=ud(od(n,r,e)),s=ud(od(n,r,t));return!!(i!==a&&o!==s||i===0&&ld(e,n,t)||a===0&&ld(e,r,t)||o===0&&ld(n,e,r)||s===0&&ld(n,t,r))}function ld(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ud(e){return e>0?1:e<0?-1:0}function dd(e,t){return od(e.prev,e,e.next)<0?od(e,t,e.next)>=0&&od(e,e.prev,t)>=0:od(e,t,e.prev)<0||od(e,e.next,t)<0}function fd(e,t){let n=hd(e.i,e.x,e.y),r=hd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function pd(e,t,n,r){let i=hd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function md(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function hd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var gd=class{static triangulate(e,t,n=2){return _u(e,t,n)}},_d=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];vd(e),yd(n,e);let a=e.length;t.forEach(vd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,yd(n,t[e]);let o=gd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function vd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function yd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var bd=class e extends vl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},xd=class e extends ho{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new eo(p,3)),this.setAttribute(`normal`,new eo(m,3)),this.setAttribute(`uv`,new eo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Sd=class e extends ho{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new z,p=new R;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new eo(s,3)),this.setAttribute(`normal`,new eo(c,3)),this.setAttribute(`uv`,new eo(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Cd=class e extends ho{constructor(e=new gu([new R(0,.5),new R(-.5,-.5),new R(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new eo(r,3)),this.setAttribute(`normal`,new eo(i,3)),this.setAttribute(`uv`,new eo(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;_d.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];_d.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=_d.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},wd=class e extends ho{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new eo(p,3)),this.setAttribute(`normal`,new eo(m,3)),this.setAttribute(`uv`,new eo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Td=class e extends ho{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new eo(c,3)),this.setAttribute(`normal`,new eo(l,3)),this.setAttribute(`uv`,new eo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Ed=class e extends ho{constructor(e=new du(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,s=new z,c=new R,l=new z,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new eo(u,3)),this.setAttribute(`normal`,new eo(d,3)),this.setAttribute(`uv`,new eo(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new pu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ef(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(nf(i))i.isRenderTargetTexture?(F(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(nf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function tf(e){let t={};for(let n=0;n<e.length;n++){let r=ef(e[n]);for(let e in r)t[e]=r[e]}return t}function nf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_n.workingColorSpace}var af={clone:ef,merge:tf},of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cf=class extends To{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=of,this.fragmentShader=sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ef(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new tr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new or().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lf=class extends cf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},W=class extends To{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new H(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uf=class extends To{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ht,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},df=class extends To{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ff(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function pf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var mf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},hf=class extends mf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:M,endingEnd:M}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case pt:i=e,o=2*t-n;break;case mt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case pt:a=e,s=2*n-t;break;case mt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},gf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},_f=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vf=class extends mf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=xf(n,t,g,y,r);i[p]=yf(x,o,_,b,m)}return i}};function yf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function bf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function xf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=yf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=bf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Sf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ff(t,this.TimeBufferType),this.values=ff(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ff(e.times,Array),values:ff(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),pf(e.settings)&&(n.settings={inTangents:ff(e.settings.inTangents,Array),outTangents:ff(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _f(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lt:t=this.InterpolantFactoryMethodDiscrete;break;case ut:t=this.InterpolantFactoryMethodLinear;break;case dt:t=this.InterpolantFactoryMethodSmooth;break;case ft:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return F(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lt;case this.InterpolantFactoryMethodLinear:return ut;case this.InterpolantFactoryMethodSmooth:return dt;case this.InterpolantFactoryMethodBezier:return ft}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;pf(this.settings)&&(Cf(this.settings.inTangents,e),Cf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;pf(this.settings)&&(wf(this.settings.inTangents,e),wf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(I(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(I(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){I(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){I(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){I(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===dt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,pf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Cf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function wf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Sf.prototype.ValueTypeName=``,Sf.prototype.TimeBufferType=Float32Array,Sf.prototype.ValueBufferType=Float32Array,Sf.prototype.DefaultInterpolation=ut;var Tf=class extends Sf{constructor(e,t,n){super(e,t,n)}};Tf.prototype.ValueTypeName=`bool`,Tf.prototype.ValueBufferType=Array,Tf.prototype.DefaultInterpolation=lt,Tf.prototype.InterpolantFactoryMethodLinear=void 0,Tf.prototype.InterpolantFactoryMethodSmooth=void 0;var Ef=class extends Sf{constructor(e,t,n,r){super(e,t,n,r)}};Ef.prototype.ValueTypeName=`color`;var ep=class extends Sf{constructor(e,t,n,r){super(e,t,n,r)}};ep.prototype.ValueTypeName=`number`;var tp=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)dn.slerpFlat(i,0,a,c-o,a,c,s);return i}},np=class extends Sf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new tp(this.times,this.values,this.getValueSize(),e)}};np.prototype.ValueTypeName=`quaternion`,np.prototype.InterpolantFactoryMethodSmooth=void 0;var rp=class extends Sf{constructor(e,t,n){super(e,t,n)}};rp.prototype.ValueTypeName=`string`,rp.prototype.ValueBufferType=Array,rp.prototype.DefaultInterpolation=lt,rp.prototype.InterpolantFactoryMethodLinear=void 0,rp.prototype.InterpolantFactoryMethodSmooth=void 0;var ip=class extends Sf{constructor(e,t,n,r){super(e,t,n,r)}};ip.prototype.ValueTypeName=`vector`;var ap={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(op(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!op(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function op(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var sp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},cp=class{constructor(e){this.manager=e===void 0?sp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var lp=new WeakMap,up=class extends cp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ap.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=lp.get(a);e===void 0&&(e=[],lp.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=xt(`img`);function s(){l(),t&&t(this);let n=lp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}lp.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),ap.remove(`image:${e}`);let n=lp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}lp.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ap.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},dp=class extends cp{constructor(e){super(e)}load(e,t,n,r){let i=new er,a=new up(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},fp=class extends ci{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pp=class extends fp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mp=new or,hp=new z,gp=new z,_p=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new or,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gc,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new tr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hp.setFromMatrixPosition(e.matrixWorld),t.position.copy(hp),gp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){mp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vp=new z,yp=new dn,bp=new z,xp=class extends ci{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new or,this.projectionMatrix=new or,this.projectionMatrixInverse=new or,this.coordinateSystem=bt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vp,yp,bp),bp.x===1&&bp.y===1&&bp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vp,yp,bp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(vp,yp,bp),bp.x===1&&bp.y===1&&bp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vp,yp,bp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Sp=new z,Cp=new R,wp=new R,Tp=class extends xp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rn*2*Math.atan(Math.tan(nn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sp.x,Sp.y).multiplyScalar(-e/Sp.z),Sp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sp.x,Sp.y).multiplyScalar(-e/Sp.z)}getViewSize(e,t){return this.getViewBounds(e,Cp,wp),t.subVectors(wp,Cp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ep=class extends _p{constructor(){super(new Tp(90,1,.5,500)),this.isPointLightShadow=!0}},em=class extends fp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Ep}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},tm=class extends xp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nm=class extends _p{constructor(){super(new tm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rm=class extends fp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.shadow=new nm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},im=class extends fp{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},am=-90,om=1,sm=class extends ci{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tp(am,om,e,t);r.layers=this.layers,this.add(r);let i=new Tp(am,om,e,t);i.layers=this.layers,this.add(i);let a=new Tp(am,om,e,t);a.layers=this.layers,this.add(a);let o=new Tp(am,om,e,t);o.layers=this.layers,this.add(o);let s=new Tp(am,om,e,t);s.layers=this.layers,this.add(s);let c=new Tp(am,om,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cm=class extends Tp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lm=RegExp(`[\\[\\]\\.:\\/]`,`g`),um=`[^\\[\\]\\.:\\/]`,dm=`((?:WC+[\\/:])*)`.replace(`WC`,um),fm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,um),pm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,um),mm=RegExp(`^`+dm+`([^\\[\\]:\\/]+)?`+fm+pm+`$`),hm=[`material`,`materials`,`bones`,`map`],gm=[`__proto__`,`constructor`,`prototype`],_m=class{constructor(e,t,n){let r=n||vm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(lm,``)}static parseTrackName(e){let t=mm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);hm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){F(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(gm.includes(r)||gm.includes(n.objectIndex)||gm.includes(i)||gm.includes(a)){I(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){I(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){I(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){I(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){I(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){I(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){I(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){I(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vm.Composite=_m,vm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},vm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},vm.prototype.GetterByBindingType=[vm.prototype._getValue_direct,vm.prototype._getValue_array,vm.prototype._getValue_arrayElement,vm.prototype._getValue_toArray],vm.prototype.SetterByBindingTypeAndVersioning=[[vm.prototype._setValue_direct,vm.prototype._setValue_direct_setNeedsUpdate,vm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vm.prototype._setValue_array,vm.prototype._setValue_array_setNeedsUpdate,vm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vm.prototype._setValue_arrayElement,vm.prototype._setValue_arrayElement_setNeedsUpdate,vm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vm.prototype._setValue_fromArray,vm.prototype._setValue_fromArray_setNeedsUpdate,vm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ym=new or,bm=class{constructor(e,t,n=0,r=1/0){this.ray=new ys(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new _r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):I(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return ym.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ym),this}intersectObject(e,t=!0,n=[]){return Sm(e,this,n,t),n.sort(xm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Sm(e[r],this,n,t);return n.sort(xm),n}};function xm(e,t){return e.distance-t.distance}function Sm(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Sm(r[e],t,n,!0)}}function Cm(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case A:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:case se:return Math.max(e,16)*Math.max(t,8)/4;case ae:case j:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case pe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case nt:case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*8;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?F(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function wm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Tm(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Em={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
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
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
}`},eh=class extends rr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ll(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ml(5,5,5),i=new cf({name:`CubemapFromEquirect`,uniforms:ef(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new U(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new sm(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},th=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new sm(1,10,null),this._boxMesh=new U(new ml(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ah(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ih(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ah(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ih(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nh(e,t,n){return new eh(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:N,depthBuffer:n})}function rh(e,t,n){return new cf({name:e,uniforms:t,vertexShader:Em.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ih(e){return rh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ah(e){return rh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var oh=256,sh=256,ch=512,lh=class{constructor(e){this._cubeMapGenerator=new th(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(sn(6/i),16),oh),s=Math.min(2*a,sh),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=nh(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=rh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sn(n),sh),ch);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},G={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},uh={basic:{uniforms:tf([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:Em.meshbasic_vert,fragmentShader:Em.meshbasic_frag},lambert:{uniforms:tf([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:Em.meshlambert_vert,fragmentShader:Em.meshlambert_frag},phong:{uniforms:tf([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Em.meshphong_vert,fragmentShader:Em.meshphong_frag},standard:{uniforms:tf([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Em.meshphysical_vert,fragmentShader:Em.meshphysical_frag},toon:{uniforms:tf([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new H(0)}}]),vertexShader:Em.meshtoon_vert,fragmentShader:Em.meshtoon_frag},matcap:{uniforms:tf([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:Em.meshmatcap_vert,fragmentShader:Em.meshmatcap_frag},points:{uniforms:tf([G.points,G.fog]),vertexShader:Em.points_vert,fragmentShader:Em.points_frag},dashed:{uniforms:tf([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Em.linedashed_vert,fragmentShader:Em.linedashed_frag},depth:{uniforms:tf([G.common,G.displacementmap]),vertexShader:Em.depth_vert,fragmentShader:Em.depth_frag},normal:{uniforms:tf([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:Em.meshnormal_vert,fragmentShader:Em.meshnormal_frag},sprite:{uniforms:tf([G.sprite,G.fog]),vertexShader:Em.sprite_vert,fragmentShader:Em.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Em.background_vert,fragmentShader:Em.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:Em.backgroundCube_vert,fragmentShader:Em.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Em.cube_vert,fragmentShader:Em.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Em.equirect_vert,fragmentShader:Em.equirect_frag},distance:{uniforms:tf([G.common,G.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Em.distance_vert,fragmentShader:Em.distance_frag},shadow:{uniforms:tf([G.lights,G.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:Em.shadow_vert,fragmentShader:Em.shadow_frag}};uh.physical={uniforms:tf([uh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:Em.meshphysical_vert,fragmentShader:Em.meshphysical_frag};var dh={r:0,b:0,g:0},fh=new or,ph=new B;ph.set(-1,0,0,0,1,0,0,0,1);function mh(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new lh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(dh,rf(e)),n.buffers.color.setClear(dh.r,dh.g,dh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new U(new ml(1,1,1),new cf({name:`BackgroundCubeMaterial`,uniforms:ef(uh.backgroundCube.uniforms),vertexShader:uh.backgroundCube.vertexShader,fragmentShader:uh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ph),l.material.toneMapped=_n.getTransfer(i.colorSpace)!==P,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new U(new xd(2,2),new cf({name:`BackgroundMaterial`,uniforms:ef(uh.background.uniforms),vertexShader:uh.background.vertexShader,fragmentShader:uh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=_n.getTransfer(i.colorSpace)!==P,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function hh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function gh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function _h(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(F(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&F(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&F(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function vh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Co,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var yh=256,bh=3,xh=20,Sh=256,Ch=16,wh=3,Th=new z,Eh=new H,eg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new th(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Th}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Eh));let h=new sm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yh,sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?yh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nh(e,!1,!1),n=Math.log2(e)-bh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sh}u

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
	`),this._integrationMaterial=rh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ch}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ch);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-wh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Sh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xh}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function tg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new eg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new eg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new eh(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ng(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function rg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Ea:Ta)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ig(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ag(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:I(`WebGLInfo: Unknown draw mode:`,r)}}}}function og(e,t,n){let r=new WeakMap,i=new tr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new ir(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new R(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function sg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var cg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function lg(e,t,n,r,i,a){let o=new rr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ho;u.setAttribute(`position`,new eo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new eo([0,2,0,0,2,0],2));let d=new lf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new U(u,d),p=new tm(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new rr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new rr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new dl(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},_n.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=cg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ug=new er,dg=new dl(1,1),fg=new fl(1),pg=new ir,mg=new e,hg=new ll,gg=[],_g=[],vg=new Float32Array(16),yg=new Float32Array(9),bg=new Float32Array(4);function xg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=gg[i];if(a===void 0&&(a=new Float32Array(i),gg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Sg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Cg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function wg(e,t){let n=_g[t];n===void 0&&(n=new Int32Array(t),_g[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Tg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sg(n,t))return;e.uniform2fv(this.addr,t),Cg(n,t)}}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Sg(n,t))return;e.uniform3fv(this.addr,t),Cg(n,t)}}function t_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sg(n,t))return;e.uniform4fv(this.addr,t),Cg(n,t)}}function n_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Cg(n,t)}else{if(Sg(n,r))return;bg.set(r),e.uniformMatrix2fv(this.addr,!1,bg),Cg(n,r)}}function r_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Cg(n,t)}else{if(Sg(n,r))return;yg.set(r),e.uniformMatrix3fv(this.addr,!1,yg),Cg(n,r)}}function i_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Cg(n,t)}else{if(Sg(n,r))return;vg.set(r),e.uniformMatrix4fv(this.addr,!1,vg),Cg(n,r)}}function a_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function o_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sg(n,t))return;e.uniform2iv(this.addr,t),Cg(n,t)}}function s_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sg(n,t))return;e.uniform3iv(this.addr,t),Cg(n,t)}}function c_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sg(n,t))return;e.uniform4iv(this.addr,t),Cg(n,t)}}function l_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function u_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sg(n,t))return;e.uniform2uiv(this.addr,t),Cg(n,t)}}function d_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sg(n,t))return;e.uniform3uiv(this.addr,t),Cg(n,t)}}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sg(n,t))return;e.uniform4uiv(this.addr,t),Cg(n,t)}}function p_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function m_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?p_(dg):ug,n.setTexture2D(t||a,i)}function h_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||mg,i)}function g_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?p_(fg):hg,n.setTextureCube(t||a,i)}function __(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||pg,i)}function v_(e,t){e.uniform1fv(this.addr,t)}function y_(e,t){let n=xg(t,this.size,2);e.uniform2fv(this.addr,n)}function b_(e,t){let n=xg(t,this.size,3);e.uniform3fv(this.addr,n)}function x_(e,t){let n=xg(t,this.size,4);e.uniform4fv(this.addr,n)}function S_(e,t){let n=xg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function C_(e,t){let n=xg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function w_(e,t){let n=xg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function T_(e,t){e.uniform1iv(this.addr,t)}function E_(e,t){e.uniform2iv(this.addr,t)}function e1(e,t){e.uniform3iv(this.addr,t)}function t1(e,t){e.uniform4iv(this.addr,t)}function n1(e,t){e.uniform1uiv(this.addr,t)}function r1(e,t){e.uniform2uiv(this.addr,t)}function i1(e,t){e.uniform3uiv(this.addr,t)}function a1(e,t){e.uniform4uiv(this.addr,t)}function o1(e,t,n){let r=this.cache,i=t.length,a=wg(n,i),o;Sg(r,a)||(e.uniform1iv(this.addr,a),Cg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?p_(dg):ug;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function s1(e,t,n){let r=this.cache,i=t.length,a=wg(n,i);Sg(r,a)||(e.uniform1iv(this.addr,a),Cg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||mg,a[e])}function c1(e,t,n){let r=this.cache,i=t.length,a=wg(n,i),o;Sg(r,a)||(e.uniform1iv(this.addr,a),Cg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?p_(fg):hg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function l1(e,t,n){let r=this.cache,i=t.length,a=wg(n,i);Sg(r,a)||(e.uniform1iv(this.addr,a),Cg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||pg,a[e])}var u1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Tg;case 35664:return Eg;case 35665:return e_;case 35666:return t_;case 35674:return n_;case 35675:return r_;case 35676:return i_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return s_;case 35669:case 35673:return c_;case 5125:return l_;case 36294:return u_;case 36295:return d_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return __}}(t.type)}},d1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return v_;case 35664:return y_;case 35665:return b_;case 35666:return x_;case 35674:return S_;case 35675:return C_;case 35676:return w_;case 5124:case 35670:return T_;case 35667:case 35671:return E_;case 35668:case 35672:return e1;case 35669:case 35673:return t1;case 5125:return n1;case 36294:return r1;case 36295:return i1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return l1}}(t.type)}},f1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},p1=/(\w+)(\])?(\[|\.)?/g;function m1(e,t){e.seq.push(t),e.map[t.id]=t}function h1(e,t,n){let r=e.name,i=r.length;for(p1.lastIndex=0;;){let a=p1.exec(r),o=p1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){m1(n,l===void 0?new u1(s,e,t):new d1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new f1(s),m1(n,e)),n=e}}}var g1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);h1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var v1=37297,y1=0,b1=new B;function x1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var S1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},C1=new z;function w1(e){return e!==``}function T1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function E1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e0=/^[ \t]*#include +<([\w\d./]+)>/gm;function t0(e){return e.replace(e0,n0)}function n0(e,t){let n=Em[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return t0(n)}var r0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i0(e){return e.replace(r0,a0)}function a0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function o0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var s0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},c0={302:`ENVMAP_MODE_REFRACTION`},l0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function u0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return s0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:c0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:l0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(w1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w1).join(`
`)).length>0&&(g+=`
`)):(h=[o0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(w1).join(`
`),g=[o0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Em.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=S1[t];return n===void 0?(F(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Em.colorspace_pars_fragment,function(e,t){let n=function(e){_n._getMatrix(b1,_n.workingColorSpace,e);let t=`mat3( ${b1.elements.map(e=>e.toFixed(4))} )`;switch(_n.getTransfer(e)){case _t:return[t,`LinearTransferOETF`];case P:return[t,`sRGBTransferOETF`];default:return F(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(_n.getLuminanceCoefficients(C1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${C1.x.toFixed(4)}, ${C1.y.toFixed(4)}, ${C1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(w1).join(`
`)),o=t0(o),o=T1(o,n),o=E1(o,n),s=t0(s),s=T1(s,n),s=E1(s,n),o=i0(o),s=i0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=_1(i,i.VERTEX_SHADER,v),x=_1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=x1(i,b,`vertex`),n=x1(i,x,`fragment`);I(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):F(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new g1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,v1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=y1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var d0=0,f0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new p0(e),t.set(e,n)),n}},p0=class{constructor(e){this.id=d0++,this.code=e,this.usedTimes=0}};function m0(e,t,n,r,i,a){let o=new _r,s=new f0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&F(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=uh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),re=m.isInstancedMesh===!0,A=m.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,oe=!!x,j=oe&&x.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,he=i.anisotropy>0,ge=i.clearcoat>0,_e=i.diffuseRoughness>0,ve=i.dispersion>0,ye=i.retroreflectivity>0,be=i.iridescence>0,xe=i.sheen>0,Se=i.transmission>0,Ce=he&&!!i.anisotropyMap,we=ge&&!!i.clearcoatMap,Te=ge&&!!i.clearcoatNormalMap,Ee=ge&&!!i.clearcoatRoughnessMap,et=_e&&!!i.diffuseRoughnessMap,tt=be&&!!i.iridescenceMap,nt=be&&!!i.iridescenceThicknessMap,rt=xe&&!!i.sheenColorMap,it=xe&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=Se&&!!i.transmissionMap,lt=Se&&!!i.thicknessMap,ut=!!i.gradientMap,dt=!!i.alphaMap,ft=i.alphaTest>0,M=!!i.alphaHash,pt=!!i.extensions,mt=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(mt=e.toneMapping);let ht=j?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,gt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:A,batchingColor:A&&m._colorsTexture!==null,instancing:re,instancingColor:re&&m.instanceColor!==null,instancingMorph:re&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:_n.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapPMREM:j,envMapMaxLod:j?ht.length-1:null,envMapSize:j?ht[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:Ce,clearcoat:ge,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ee,diffuseRoughness:_e,diffuseRoughnessMap:et,dispersion:ve,retroreflection:ye,iridescence:be,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:xe,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:Se,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:M,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:fe&&p(i.emissiveMap.channel),metalnessMapUv:pe&&p(i.metalnessMap.channel),roughnessMapUv:me&&p(i.roughnessMap.channel),anisotropyMapUv:Ce&&p(i.anisotropyMap.channel),clearcoatMapUv:we&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Te&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:ct&&p(i.transmissionMap.channel),thicknessMapUv:lt&&p(i.thicknessMap.channel),alphaMapUv:dt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ue||he),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ie||dt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:mt,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&_n.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&_n.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:pt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(pt&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=uh[t];n=af.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new u0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function h0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function g0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||g0),r.length>1&&r.sort(t||_0),i.length>1&&i.sort(t||_0)}}}function y0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new v0,e.set(t,[i])):n>=r.length?(i=new v0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function b0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new H};break;case`SpotLight`:n={position:new z,direction:new z,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}var x0=0;function S0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function C0(e){let t=new b0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new or,o=new or;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(S0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=x0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function w0(e){let t=new C0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function T0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new w0(e),t.set(n,[a])):r>=i.length?(a=new w0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var E0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ev=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tv=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],nv=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],rv=new or,iv=new z,av=new z;function ov(e,t,n){let r=new gc,i=new R,a=new R,s=new tr,c=new uf,l=new df,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new cf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:E0,fragmentShader:ev}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new ho;v.setAttribute(`position`,new wa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new U(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(F(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){F(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){F(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new rr(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new dl(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=su,f.map.depthTexture.magFilter=su}else u.isPointLight?(f.map=new eh(i.x),f.map.depthTexture=new fl(i.x,m)):(f.map=new rr(i.x,i.y),f.map.depthTexture=new dl(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=su,f.map.depthTexture.magFilter=su);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),iv.setFromMatrixPosition(u.matrixWorld),e.position.copy(iv),av.copy(e.position),av.add(tv[t]),e.up.copy(nv[t]),e.lookAt(av),e.updateMatrixWorld(),n.makeTranslation(-iv.x,-iv.y,-iv.z),rv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(rv,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new rr(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function sv(e,t){let n=new function(){let t=!1,n=new tr,r=null,i=new tr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let re=null,A={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new tr().fromArray(ie),j=new tr().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ue(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:I(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:I(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:I(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:I(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(de[n],de[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function me(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ge(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),re!==t&&(e.activeTexture(t),re=t)},bindTexture:function(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ee-1:re);let i=A[r];i===void 0&&(i={type:void 0,texture:void 0},A[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=A[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){j.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),j.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},re=null,A={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,oe.set(0,0,e.canvas.width,e.canvas.height),j.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function cv(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new R,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):xt(`canvas`)}function C(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),F(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&F(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];F(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||F(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_t:_n.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,F(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function re(e){ie(e.target)}function A(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,re),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ae(t){t.removeEventListener(`dispose`,A),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let j=0;function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)F(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)F(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=pe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=_n.getPrimaries(_n.workingColorSpace),r=i.colorSpace===``?null:_n.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Ce(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(fe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let le={[ar]:e.REPEAT,[Sl]:e.CLAMP_TO_EDGE,[Cl]:e.MIRRORED_REPEAT},ue={[su]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Tt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=su,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:su),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=pe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=_n.getPrimaries(_n.workingColorSpace),r=i.colorSpace===``?null:_n.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=Ce(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);fe(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=Cm(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=Cm(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=we(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=we(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ge(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,xe(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);Se(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let l=s.__webglTexture,u=xe(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)Se(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(l.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_n.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&F(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):I(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=j;return e>=l.maxTextures&&F(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),j+=1,e},this.resetTextureUnits=function(){j=0},this.getTextureUnits=function(){return j},this.setTextureUnits=function(e){j=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,A),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&Se(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),fe(l,o),ge(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}y.clear(),g.clear()}}function lv(e,t){return{convert:function(n,r=``){let i,a=_n.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dv=`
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

}`,fv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cf({vertexShader:uv,fragmentShader:dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new U(new xd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pv=class extends en{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new fv,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new R,ee=null,k=null,te=new Tp;te.viewport=new tr;let ne=new Tp;ne.viewport=new tr;let re=[te,ne],A=new cm,ie=null,ae=null;function oe(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ie=null,ae=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,se),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new rr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new dl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new rr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=ne.near=te.near=t,A.far=ne.far=te.far=n,(ie!==A.near||ae!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ie=A.near,ae=A.far),A.layers.mask=e.layers.mask|6,te.layers.mask=A.layers.mask&-5,ne.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);A.projectionMatrix.copy(te.projectionMatrix),A.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let le=null,ue=new wm;ue.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=re[n];o===void 0&&(o=new Tp,o.layers.enable(n),o.viewport=new tr,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new pl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},mv=new or,hv=new B;hv.set(-1,0,0,0,1,0,0,0,1);function gv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(mv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(hv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,rf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function _v(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?F(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):F(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var vv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yv=null,bv=class{constructor(e={}){let{canvas:t=function(){let e=xt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},re=null,A=null,ie=[],ae=[],oe=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,se=!1,ce=null,le=null,ue=null,de=null;this._outputColorSpace=gt;let fe=0,pe=0,me=null,he=-1,ge=null,_e=new tr,ve=new tr,ye=null,be=new H(0),xe=0,Se=t.width,Ce=t.height,we=1,Te=null,Ee=null,et=new tr(0,0,Se,Ce),tt=new tr(0,0,Se,Ce),nt=!1,rt=new gc,it=new vc,at=!1,ot=!1,st=new or,ct=new z,lt=new tr,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function ft(){return me===null?we:1}let M=n;function pt(e,n){return t.getContext(e,n)}let mt,ht,N,_t,P,vt,yt,St,wt,Tt,Et,en,tn,nn,rn,an,L,on,sn,cn,ln,un,R;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,pn,!1),t.addEventListener(`webglcontextrestored`,B,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),M===null){let t=`webgl2`;if((M=pt(t,e))===null)throw pt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,B,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),I(`WebGLRenderer: `+e.message),e}function dn(){mt=new ng(M),mt.init(),ln=new lv(M,mt),ht=new _h(M,mt,e,ln),N=new sv(M,mt),ht.reversedDepthBuffer&&b&&N.buffers.depth.setReversed(!0),le=M.createFramebuffer(),ue=M.createFramebuffer(),de=M.createFramebuffer(),_t=new ag(M),P=new h0,vt=new cv(M,mt,N,P,ht,ln,_t),yt=new tg(j),St=new Tm(M),un=new hh(M,St),wt=new rg(M,St,_t,un),Tt=new sg(M,wt,St,un,_t),on=new og(M,ht,vt),rn=new vh(P),Et=new m0(j,yt,mt,ht,un,rn),en=new gv(j,P),tn=new y0,nn=new T0(mt),L=new mh(j,yt,N,Tt,S,u),an=new ov(j,Tt,ht),R=new _v(M,_t,ht,N),sn=new gh(M,mt,_t),cn=new ig(M,mt,_t),_t.programs=Et.programs,j.capabilities=ht,j.extensions=mt,j.properties=P,j.renderLists=tn,j.shadowMap=an,j.state=N,j.info=_t}C!==1009&&(oe=new lg(C,t.width,t.height,s,r,i));let fn=new pv(j,M);function pn(e){e.preventDefault(),Ct(`WebGLRenderer: Context Lost.`),se=!0}function B(){Ct(`WebGLRenderer: Context Restored.`),se=!1;let e=_t.autoReset,t=an.enabled,n=an.autoUpdate,r=an.needsUpdate,i=an.type;dn(),_t.autoReset=e,an.enabled=t,an.autoUpdate=n,an.needsUpdate=r,an.type=i}function mn(e){I(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=P.get(e).programs;t!==void 0&&(t.forEach(function(e){Et.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Et.releaseShaderCache(e)})(e),P.remove(e)}(t)}function gn(e,t,n,r){ce!==null&&e.isNodeMaterial&&ce.setObject(r,e),at===!0&&rn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nr(e,t,r),e.side=0,e.needsUpdate=!0,nr(e,t,r),e.side=2):nr(e,t,r)}this.xr=fn,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(e){e!==void 0&&e!==we&&(we=e,this.setSize(Se,Ce,!1))},this.getSize=function(e){return e.set(Se,Ce)},this.setSize=function(e,n,r=!0){fn.isPresenting?F(`WebGLRenderer: Can't change size while VR device is presenting.`):(Se=e,Ce=n,t.width=Math.floor(e*we),t.height=Math.floor(n*we),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Se*we,Ce*we).floor()},this.setDrawingBufferSize=function(e,n,r){Se=e,Ce=n,we=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)I(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){F(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}oe.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(_e)},this.getViewport=function(e){return e.copy(et)},this.setViewport=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),N.viewport(_e.copy(et).multiplyScalar(ft()).round())},this.getScissor=function(e){return e.copy(tt)},this.setScissor=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),N.scissor(ve.copy(tt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(e){N.setScissorTest(nt=e)},this.setOpaqueSort=function(e){Te=e},this.setTransparentSort=function(e){Ee=e},this.getClearColor=function(e){return e.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(me!==null){let t=me.texture.format;e=w.has(t)}if(e){let e=me.texture.type,t=T.has(e),n=L.getClearColor(),r=L.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,M.clearBufferuiv(M.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,M.clearBufferiv(M.COLOR,0,D))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ce=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,B,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),oe!==null&&oe.dispose(),L.dispose(),tn.dispose(),nn.dispose(),vt.dispose(),P.dispose(),yt.dispose(),Tt.dispose(),wt.dispose(),un.dispose(),R.dispose(),Et.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,yn),fn.removeEventListener(`sessionend`,bn),xn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ut);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ut),vt.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=me===null?j.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:_n.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=yt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(_=j.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=P.get(r),x=A.state.lights;if(at===!0&&(ot===!0||e!==ge)){let t=e===ge&&r.id===he;rn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==rn.numPlanes||b.numIntersection!==rn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===er(A.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=P.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):nr(r,t,i),ce&&r.isNodeMaterial&&ce.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(N.useProgram(w.program)&&(D=E=T=!0),r.id!==he&&(he=r.id,E=!0),T||ge!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(M,`projectionMatrix`,e.projectionMatrix),O.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(M,ct.setFromMatrixPosition(e.matrixWorld)),ht.logarithmicDepthBuffer&&O.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),ge!==e&&(ge=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(M,`sunShadowMap`,x.state.sunShadowMap,vt),x.state.directionalShadowMap.length>0&&O.setValue(M,`directionalShadowMap`,x.state.directionalShadowMap,vt),x.state.spotShadowMap.length>0&&O.setValue(M,`spotShadowMap`,x.state.spotShadowMap,vt),x.state.pointShadowMap.length>0&&O.setValue(M,`pointShadowMap`,x.state.pointShadowMap,vt)),i.isSkinnedMesh){O.setOptional(M,i,`bindMatrix`),O.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(M,`boneTexture`,e.boneTexture,vt))}i.isBatchedMesh&&(O.setOptional(M,i,`batchingTexture`),O.setValue(M,`batchingTexture`,i._matricesTexture,vt),O.setOptional(M,i,`batchingIdTexture`),O.setValue(M,`batchingIdTexture`,i._indirectTexture,vt),O.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(M,`batchingColorTexture`,i._colorsTexture,vt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&on.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(yv===null&&(yv=new fc(vv,16,16,ee,g),yv.name=`DFG_LUT`,yv.minFilter=o,yv.magFilter=o,yv.wrapS=Sl,yv.wrapT=Sl,yv.generateMipmaps=!1,yv.needsUpdate=!0),yv)),E){if(O.setValue(M,`toneMappingExposure`,j.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&en.refreshFogUniforms(k,a),en.refreshMaterialUniforms(k,r,we,Ce,A.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ne,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}g1.upload(M,ir(b),k,vt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(g1.upload(M,ir(b),k,vt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(M,`center`,i.center),O.setValue(M,`modelViewMatrix`,i.modelViewMatrix),O.setValue(M,`normalMatrix`,i.normalMatrix),O.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];R.update(n,w),R.bind(n,w)}}return w}(e,t,n,r,i);N.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=wt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;un.setup(i,r,c,n,l);let _,v=sn;if(l!==null&&(_=St.get(l),(v=cn).setIndex(_)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*ft()),v.setMode(M.LINES)):v.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*ft()),i.isLineSegments?v.setMode(M.LINES):i.isLineLoop?v.setMode(M.LINE_LOOP):v.setMode(M.LINE_STRIP)}else i.isPoints?v.setMode(M.POINTS):i.isSprite&&v.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(mt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?St.get(l).bytesPerElement:1,o=P.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),ce!==null&&ce.renderStart(e,t,n),A=nn.get(n),A.init(t),ae.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ce!==null&&ce.updateLights(A.state.lightsArray),ot=this.localClippingEnabled,(at=rn.init(this.clippingPlanes,ot))===!0&&rn.setGlobalState(this.clippingPlanes,t),ce!==null&&an.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gn(o,n,t,e),r.add(o)}else gn(i,n,t,e),r.add(i)}}),A=ae.pop(),ce!==null&&ce.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=P.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}mt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function yn(){xn.stop()}function bn(){xn.start()}let xn=new wm;function Sn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&lt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(st);let i=Tt.update(e),a=e.material;a.visible&&re.push(e,i,a,n,lt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Tt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),lt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),lt.copy(e.boundingSphere.center)),lt.applyMatrix4(e.matrixWorld).applyMatrix4(st)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&re.push(e,i,c,n,lt.z,s,t)}}else a.visible&&re.push(e,i,a,n,lt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Sn(i[e],t,n,r)}function Cn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),at===!0&&rn.setGlobalState(j.clippingPlanes,n),r&&N.viewport(_e.copy(r)),i.length>0&&Tn(i,t,n),a.length>0&&Tn(a,t,n),o.length>0&&Tn(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function wn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=mt.has(`EXT_color_buffer_half_float`)||mt.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new rr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ht.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_n.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||_e;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),u=j.getActiveCubeFace(),d=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(be),(xe=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),dt&&L.render(n);let f=j.toneMapping;j.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),at===!0&&rn.setGlobalState(j.clippingPlanes,r),Tn(e,n,r),vt.updateMultisampleRenderTarget(a),vt.updateRenderTargetMipmap(a),mt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,En(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(vt.updateMultisampleRenderTarget(a),vt.updateRenderTargetMipmap(a))}j.setRenderTarget(s,u,d),j.setClearColor(be,xe),p!==void 0&&(r.viewport=p),j.toneMapping=f}function Tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&En(o,t,n,s,l,c)}}function En(e,t,n,r,i,a){ce!==null&&i.isNodeMaterial&&ce.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function er(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nr(e,t,n){t.isScene!==!0&&(t=ut);let r=P.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=Et.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=Et.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=yt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ar(e,s),d}else s.uniforms=Et.getUniforms(e),ce!==null&&e.isNodeMaterial&&ce.build(e,n,s),e.onBeforeCompile(s,j),d=Et.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=rn.uniform),ar(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=er(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ir(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=g1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ar(e,t){let n=P.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function sr(e){let t=P.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ht.textureFormatReadable(e.format),t.__typeReadable=ht.textureTypeReadable(e.type)),t}xn.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&xn.setContext(self),this.setAnimationLoop=function(e){vn=e,fn.setAnimationLoop(e),e===null?xn.stop():xn.start()},fn.addEventListener(`sessionstart`,yn),fn.addEventListener(`sessionend`,bn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){I(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(se===!0)return;ce!==null&&ce.renderStart(e,t);let n=fn.enabled===!0&&fn.isPresenting===!0,r=oe!==null&&(me===null||n)&&oe.begin(j,me);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(oe===null||oe.isCompositing()===!1)&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,me),A=nn.get(e,ae.length),A.init(t),A.state.textureUnits=vt.getTextureUnits(),ae.push(A),st.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?it.setFromArrayCamera(t):rt.setFromProjectionMatrix(st,bt,t.reversedDepth),ot=this.localClippingEnabled,at=rn.init(this.clippingPlanes,ot),re=tn.get(e,ie.length),re.init(),ie.push(re),this.info.render.frame++,fn.enabled===!0&&fn.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&Sn(e,t,-1/0,j.sortObjects)}Sn(e,t,0,j.sortObjects),re.finish(),ce!==null&&ce.updateLights(A.state.lightsArray),j.sortObjects===!0&&re.sort(Te,Ee),(dt=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&L.addToRenderList(re,e),this.info.autoReset===!0&&this.info.reset(),at===!0&&rn.beginShadows();let i=A.state.shadowsArray;if(an.render(i,e,t),at===!0&&rn.endShadows(),(r&&oe.hasRenderPass())===!1){let n=re.opaque,r=re.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wn(n,r,e,i[t]);dt&&L.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Cn(re,e,n,n.viewport)}}else r.length>0&&wn(n,r,e,t),dt&&L.render(e),Cn(re,e,t)}me!==null&&pe===0&&(vt.updateMultisampleRenderTarget(me),vt.updateRenderTargetMipmap(me)),r&&oe.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),un.resetDefaultState(),he=-1,ge=null,ae.pop(),ae.length>0?(A=ae[ae.length-1],vt.setTextureUnits(A.state.textureUnits),at===!0&&rn.setGlobalState(j.clippingPlanes,A.state.camera)):A=null,ie.pop(),re=ie.length>0?ie[ie.length-1]:null,ce!==null&&ce.renderEnd()},this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return pe},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(e,t,n){let r=P.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),P.get(e.texture).__webglTexture=t,P.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=P.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){me=e,fe=t,pe=n;let r=null,i=!1,a=!1;if(e){let o=P.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest,N.viewport(_e),N.scissor(ve),N.setScissorTest(ye),he=-1;return}if(o.__webglFramebuffer===void 0)vt.setupRenderTarget(e);else if(o.__hasExternalTextures)vt.rebindTextures(e,P.get(e.texture).__webglTexture,P.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&P.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);vt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=P.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&vt.useMultisampledRTT(e)===!1?P.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest}else _e.copy(et).multiplyScalar(we).round(),ve.copy(tt).multiplyScalar(we).round(),ye=nt;if(n!==0&&(r=le),N.bindFramebuffer(M.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(_e),N.scissor(ve),N.setScissorTest(ye),i){let r=P.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=P.get(e.textures[r]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=P.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}he=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let u=sr(o);if(u.__formatReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,ln.convert(c),ln.convert(l),a)}finally{N.bindFramebuffer(M.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let f=sr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,ln.convert(u),ln.convert(d),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),N.bindFramebuffer(M.READ_FRAMEBUFFER,o);let m=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(M,m,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(p),M.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;vt.setTexture2D(e,0),N.activeTexture(M.TEXTURE0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ln.convert(t.format),_=ln.convert(t.type),v;t.isData3DTexture?(vt.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(vt.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(vt.setTexture2D(t,0),v=M.TEXTURE_2D),N.activeTexture(M.TEXTURE0),N.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(M.UNPACK_ROW_LENGTH),b=N.getParameter(M.UNPACK_IMAGE_HEIGHT),x=N.getParameter(M.UNPACK_SKIP_PIXELS),S=N.getParameter(M.UNPACK_SKIP_ROWS),C=N.getParameter(M.UNPACK_SKIP_IMAGES);N.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(M.UNPACK_SKIP_PIXELS,l),N.pixelStorei(M.UNPACK_SKIP_ROWS,u),N.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=P.get(e),r=P.get(t),h=P.get(n.__renderTarget),g=P.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||P.has(e)){let n=P.get(e),r=P.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,ue),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,de);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(M.UNPACK_ROW_LENGTH,y),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(M.UNPACK_SKIP_PIXELS,x),N.pixelStorei(M.UNPACK_SKIP_ROWS,S),N.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){P.get(e).__webglFramebuffer===void 0&&vt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?vt.setTextureCube(e,0):e.isData3DTexture?vt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?vt.setTexture2DArray(e,0):vt.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){fe=0,pe=0,me=null,N.reset(),un.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_n._getDrawingBufferColorSpace(e),t.unpackColorSpace=_n._getUnpackColorSpace()}};function xv(e){let t=e>>>0;return function(){t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function Sv(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function Cv(e,{srgb:t=!0,anisotropy:n=4}={}){let r=new ul(e);return t&&(r.colorSpace=gt),r.anisotropy=n,r.needsUpdate=!0,r}function wv(e,t,n,r,i){let a=e.createRadialGradient(t,n,0,t,n,r);a.addColorStop(0,i),a.addColorStop(.55,i.replace(/[\d.]+\)$/,e=>`${parseFloat(e)*.55})`)),a.addColorStop(1,i.replace(/[\d.]+\)$/,`0)`)),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill()}function Tv(e=7){let t=Sv(256,256),n=t.getContext(`2d`),r=xv(e);n.translate(128,128);for(let e=0;e<9;e++){let t=e/9*Math.PI*2+(r()-.5)*.35,i=58+r()*66,a=7+r()*11,o=n.createLinearGradient(0,0,Math.cos(t)*i,Math.sin(t)*i);o.addColorStop(0,`rgba(255,250,225,1)`),o.addColorStop(.28,`rgba(255,208,112,0.95)`),o.addColorStop(.65,`rgba(255,126,28,0.55)`),o.addColorStop(1,`rgba(255,80,10,0)`),n.fillStyle=o,n.beginPath(),n.moveTo(Math.cos(t)*i,Math.sin(t)*i),n.lineTo(Math.cos(t+Math.PI/2)*a,Math.sin(t+Math.PI/2)*a),n.lineTo(-Math.cos(t)*10,-Math.sin(t)*10),n.lineTo(Math.cos(t-Math.PI/2)*a,Math.sin(t-Math.PI/2)*a),n.closePath(),n.fill()}let i=n.createRadialGradient(0,0,0,0,0,70);return i.addColorStop(0,`rgba(255,255,248,1)`),i.addColorStop(.22,`rgba(255,236,170,0.98)`),i.addColorStop(.5,`rgba(255,150,50,0.6)`),i.addColorStop(1,`rgba(255,90,10,0)`),n.fillStyle=i,n.beginPath(),n.arc(0,0,74,0,Math.PI*2),n.fill(),Cv(t)}function Ev(e,t,n,r=1,i=.45){let a=xv(r);for(let r=0;r<46;r++)wv(e,a()*t,a()*n,8+a()*46,`rgba(72,54,34,${.04+a()*i*.2})`);for(let r=0;r<16;r++){e.strokeStyle=`rgba(38,30,22,${.1+a()*i*.25})`,e.lineWidth=1+a()*2;let r=a()*t,o=a()*n;e.beginPath(),e.moveTo(r,o),e.lineTo(r+(a()-.5)*120,o+(a()-.5)*8),e.stroke()}let o=e.createLinearGradient(0,0,0,n);o.addColorStop(0,`rgba(20,15,10,0.18)`),o.addColorStop(.5,`rgba(20,15,10,0)`),o.addColorStop(1,`rgba(20,15,10,0.3)`),e.fillStyle=o,e.fillRect(0,0,t,n)}function ey(e,t,n,r,i,a,o=800){e.fillStyle=a,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`${o} ${i}px Cairo, "Segoe UI", Tahoma, sans-serif`,e.direction=`rtl`,e.fillText(t,n,r)}function ty(e=`#a6382b`,t=`#e2d2b4`,n=3){let r=Sv(256,128),i=r.getContext(`2d`);for(let n=0;n<8;n++)i.fillStyle=n%2?t:e,i.fillRect(n*256/8,0,33,128);let a=xv(n);for(let e=0;e<28;e++)wv(i,a()*256,a()*128,8+a()*28,`rgba(52,38,24,${.04+a()*.1})`);i.globalAlpha=.08,i.fillStyle=`#000`;for(let e=0;e<128;e+=3)i.fillRect(0,e,256,1);return i.globalAlpha=1,Cv(r)}function ny(e=`#58614a`,t=null,n=9){let r=Sv(256,256),i=r.getContext(`2d`);i.fillStyle=e,i.fillRect(0,0,256,256);let a=xv(n);for(let e=0;e<70;e++)wv(i,a()*256,a()*256,4+a()*34,`rgba(30,24,16,${.03+a()*.1})`);for(let e=0;e<22;e++){let e=a()*256,t=a()*256;i.strokeStyle=`rgba(26,20,14,${.15+a()*.2})`,i.lineWidth=1+a()*2.5,i.beginPath(),i.moveTo(e,t),i.lineTo(e+(a()-.5)*30,t+8+a()*40),i.stroke()}return t&&(i.fillStyle=t,i.globalAlpha=.85,i.fillRect(0,0,256,12),i.fillRect(0,242,256,14),i.globalAlpha=1),Cv(r)}function ry(e=`AMMO 5.56`,t=`#e8c678`,n=`rgba(0,0,0,0)`){let r=Sv(256,96),i=r.getContext(`2d`);n!==`rgba(0,0,0,0)`&&(i.fillStyle=n,i.fillRect(0,0,256,96)),i.fillStyle=t,i.textAlign=`center`,i.textBaseline=`middle`,i.font=`700 34px Rajdhani, Arial, sans-serif`,i.fillText(e,128,50),i.strokeStyle=t,i.lineWidth=3,i.strokeRect(8,8,240,80),i.globalCompositeOperation=`destination-out`;let a=xv(88);for(let e=0;e<26;e++)i.fillStyle=`rgba(0,0,0,${.25+a()*.4})`,i.fillRect(a()*256,a()*96,2+a()*8,1+a()*3);return i.globalCompositeOperation=`source-over`,Cv(r)}var iy={sand_c:`sand_color.jpg`,sand_n:`sand_normal.jpg`,sand_r:`sand_rough.jpg`,sand_ao:`sand_ao.jpg`,brick_c:`brick_color.jpg`,brick_n:`brick_normal.jpg`,brick_r:`brick_rough.jpg`,concrete_c:`concrete_color.jpg`,concrete_n:`concrete_normal.jpg`,concrete_r:`concrete_rough.jpg`,metal_c:`metal_color.jpg`,metal_n:`metal_normal.jpg`,metal_r:`metal_rough.jpg`,wood_c:`wood_color.jpg`,wood_n:`wood_normal.jpg`,wood_r:`wood_rough.jpg`};async function ay(e,t){let n=Math.min(8,e.capabilities.getMaxAnisotropy()),r=new dp,i={},a=Object.entries(iy),o=0;await Promise.all(a.map(async([e,s])=>{let c=await r.loadAsync(`./textures/${s}`);c.colorSpace=e.endsWith(`_c`)?gt:``,c.wrapS=c.wrapT=ar,c.anisotropy=n,c.needsUpdate=!0,i[e]=c,o++,t?.(o/a.length)}));let s={sand:{name:`sand`,color:i.sand_c,normal:i.sand_n,rough:i.sand_r,ao:i.sand_ao},brick:{name:`brick`,color:i.brick_c,normal:i.brick_n,rough:i.brick_r},concrete:{name:`concrete`,color:i.concrete_c,normal:i.concrete_n,rough:i.concrete_r},metal:{name:`metal`,color:i.metal_c,normal:i.metal_n,rough:i.metal_r},wood:{name:`wood`,color:i.wood_c,normal:i.wood_n,rough:i.wood_r}},c=new Map;function l(e,t,r,i=0){if(!e)return null;let a=e.clone();return a.wrapS=a.wrapT=ar,a.repeat.set(t,r),a.rotation=i,a.anisotropy=n,a.needsUpdate=!0,a}function u(e,t={}){let{color:n=0xffffff,rx:r=1,ry:i=1,normalScale:a=1,roughness:o=1,metalness:u=0,env:d=.55,side:f=0,rotation:p=0,transparent:m=!1,opacity:h=1}=t,g=[e,n,r,i,a,o,u,d,f,p,m,h].join(`|`);if(c.has(g))return c.get(g);let _=s[e],v=new W({color:n,map:l(_.color,r,i,p),normalMap:l(_.normal,r,i,p),roughnessMap:l(_.rough,r,i,p),roughness:o,metalness:u,envMapIntensity:d,side:f,transparent:m,opacity:h});return v.normalScale.set(a,a),c.set(g,v),v}let d=function(){let e=Sv(160,160),t=e.getContext(`2d`),n=xv(3317);for(let e=0;e<16;e++){let e=n()*Math.PI*2,r=n()*34;wv(t,80+Math.cos(e)*r,80+Math.sin(e)*r,26+n()*28,`rgba(255,255,255,${.16+n()*.2})`)}return wv(t,80,80,62,`rgba(255,255,255,0.26)`),Cv(e)}(),f=function(){let e=Sv(128,128),t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.18,`rgba(255,255,255,0.85)`),n.addColorStop(.45,`rgba(255,255,255,0.3)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),Cv(e)}(),p=function(){let e=Sv(64,64),t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.3,`rgba(255,255,255,0.9)`),n.addColorStop(.6,`rgba(255,255,255,0.3)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),Cv(e)}(),m=Tv(7),h=Tv(19),g=function(){let e=Sv(256,256),t=e.getContext(`2d`);t.translate(128,128),t.shadowColor=`rgba(255,40,22,0.95)`,t.shadowBlur=12,t.strokeStyle=`#ff3a22`,t.fillStyle=`#ff4a2e`,t.lineWidth=7;for(let e=0;e<4;e++){let n=Math.PI/2*e+.24,r=(e+1)*(Math.PI/2)-.24;t.beginPath(),t.arc(0,0,74,n,r),t.stroke()}t.lineWidth=5;for(let e=0;e<4;e++){let n=Math.PI/2*e;t.beginPath(),t.moveTo(Math.cos(n)*58,Math.sin(n)*58),t.lineTo(Math.cos(n)*90,Math.sin(n)*90),t.stroke()}return t.beginPath(),t.arc(0,0,8.5,0,Math.PI*2),t.fill(),t.shadowBlur=0,t.fillStyle=`rgba(255,225,200,0.92)`,t.beginPath(),t.arc(0,0,3.2,0,Math.PI*2),t.fill(),Cv(e)}(),_=function(){let e=Sv(128,128),t=e.getContext(`2d`),n=xv(441);t.translate(64,64);let r=t.createRadialGradient(0,0,2,0,0,30);r.addColorStop(0,`rgba(5,5,4,0.98)`),r.addColorStop(.42,`rgba(14,12,10,0.92)`),r.addColorStop(.62,`rgba(46,39,31,0.55)`),r.addColorStop(1,`rgba(60,50,40,0)`),t.fillStyle=r,t.beginPath();for(let e=0;e<20;e++){let r=e/20*Math.PI*2,i=23+n()*12;t.lineTo(Math.cos(r)*i,Math.sin(r)*i)}t.closePath(),t.fill(),t.strokeStyle=`rgba(12,10,8,0.65)`;for(let e=0;e<6;e++){let e=n()*Math.PI*2,r=24+n()*26;t.lineWidth=1.2+n()*1.4,t.beginPath(),t.moveTo(Math.cos(e)*15,Math.sin(e)*15),t.lineTo(Math.cos(e+.1)*r*.65,Math.sin(e+.1)*r*.65),t.lineTo(Math.cos(e-.06)*r,Math.sin(e-.06)*r),t.stroke()}return Cv(e)}(),v=function(){let e=Sv(256,256),t=e.getContext(`2d`),n=xv(7723);for(let e=0;e<26;e++){let e=n()*Math.PI*2,r=20+n()*62,i=26+n()*34;wv(t,128+Math.cos(e)*r,128+Math.sin(e)*r,i,`rgba(6,5,4,${.1+n()*.14})`)}return wv(t,128,128,175,`rgba(8,7,6,0.5)`),Cv(e)}(),y=function(){let e=[`cafe`,`pharmacy`,`grocery`,`mechanic`,`warning`,`checkpoint`,`poster`],t={};return e.forEach(e=>{t[e]=function(e){let t=Sv(640,200),n=t.getContext(`2d`),r=1;if(e===`cafe`){r=11;let e=n.createLinearGradient(0,0,0,200);e.addColorStop(0,`#243b2d`),e.addColorStop(1,`#14251b`),n.fillStyle=e,n.fillRect(0,0,640,200),n.strokeStyle=`#d7b273`,n.lineWidth=5,n.strokeRect(12,12,616,176),n.lineWidth=2,n.strokeRect(23,23,594,154),ey(n,`مقهى النخيل`,320,86,92,`#f3dfb8`,900),ey(n,`شاي · قهوة · نعناع · مياه مثلجة`,320,156,30,`#d7b273`,600)}else if(e===`pharmacy`)r=21,n.fillStyle=`#e9e2d2`,n.fillRect(0,0,640,200),n.fillStyle=`#1f6a45`,n.fillRect(0,0,22,200),n.fillRect(618,0,22,200),n.fillStyle=`#2a8a58`,n.fillRect(62,78,82,26),n.fillRect(90,50,26,82),ey(n,`صيدلية الشفاء`,356,92,82,`#1c4a33`,900),ey(n,`دواء · إسعافات · مستلزمات طبية`,340,156,29,`#4a5c50`,600);else if(e===`grocery`)r=31,n.fillStyle=`#c79b3a`,n.fillRect(0,0,640,200),n.fillStyle=`#7e2218`,n.fillRect(0,0,640,24),n.fillRect(0,176,640,24),ey(n,`بقالة الأمل`,320,90,96,`#3d1b0d`,900),ey(n,`مواد غذائية · خضار · معلبات`,320,155,29,`#4e2d17`,700);else if(e===`mechanic`)r=41,n.fillStyle=`#20384d`,n.fillRect(0,0,640,200),n.strokeStyle=`#d9c7a4`,n.lineWidth=6,n.strokeRect(10,10,620,180),ey(n,`ورشة أبو علي`,320,80,86,`#f1e3c8`,900),ey(n,`ميكانيك · إطارات · كهرباء سيارات`,320,150,30,`#e7b55d`,600);else if(e===`warning`){r=51,n.fillStyle=`#e4b53c`,n.fillRect(0,0,640,200),n.fillStyle=`#17140d`,n.fillRect(0,0,640,28),n.fillRect(0,172,640,28);for(let e=0;e<18;e++)n.beginPath(),n.moveTo(e*44,0),n.lineTo(e*44+22,0),n.lineTo(e*44-8,28),n.lineTo(e*44-30,28),n.closePath(),n.fill(),n.beginPath(),n.moveTo(e*44,200),n.lineTo(e*44+22,200),n.lineTo(e*44-8,172),n.lineTo(e*44-30,172),n.closePath(),n.fill();ey(n,`منطقة عسكرية`,320,84,80,`#17140d`,900),ey(n,`ممنوع الاقتراب`,320,150,38,`#17140d`,800)}else if(e===`checkpoint`){r=61;let e=n.createLinearGradient(0,0,0,200);e.addColorStop(0,`#2e4d3a`),e.addColorStop(1,`#1a2e22`),n.fillStyle=e,n.fillRect(0,0,640,200),n.strokeStyle=`#d5b476`,n.lineWidth=4,n.strokeRect(9,9,622,182),ey(n,`نقطة العبور «الأمل»`,320,80,78,`#f1e3c8`,900),ey(n,`منطقة عملية — الوحدة 7`,320,150,31,`#e7b55d`,600)}else r=71,n.fillStyle=`#d8cdb7`,n.fillRect(0,0,640,200),n.fillStyle=`#8b2118`,n.fillRect(0,0,640,46),ey(n,`الجحيم الأسود`,320,118,92,`#3c1711`,900),ey(n,`لا مكان للضعفاء`,320,168,30,`#6d2a20`,700);return Ev(n,640,200,r,e===`pharmacy`||e===`checkpoint`?.5:.35),Cv(t,{anisotropy:8})}(e)}),t}(),b={red:ty(`#96332a`,`#dccaa8`,3),green:ty(`#2e644d`,`#d9cbab`,4),blue:ty(`#2d4f6b`,`#d8c9a7`,6),ochre:ty(`#b17a2e`,`#e2d3b4`,7)},x=function(){let e=Sv(256,64),t=e.getContext(`2d`);t.fillStyle=`#e0ad2f`,t.fillRect(0,0,256,64),t.fillStyle=`#191611`;for(let e=-64;e<300;e+=56)t.beginPath(),t.moveTo(e,64),t.lineTo(e+26,64),t.lineTo(e+54,0),t.lineTo(e+28,0),t.closePath(),t.fill();return Ev(t,256,64,5,.3),Cv(e)}(),S=ry(`5.56 MM · AMMO`),C=ry(`CARGO 07 · TAL AL-RAML`),w=ry(`MEDICAL · 07`,`#e8dfd0`),T=ry(`UNIT 7 · SHADOW`,`#e8dfd0`),E=function(){let e=Sv(128,160),t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,160);return n.addColorStop(0,`#ffd38a`),n.addColorStop(.5,`#e59d4a`),n.addColorStop(1,`#7b4a22`),t.fillStyle=n,t.fillRect(0,0,128,160),t.fillStyle=`rgba(60,30,15,0.35)`,t.beginPath(),t.moveTo(0,0),t.lineTo(46,0),t.quadraticCurveTo(20,80,10,160),t.lineTo(0,160),t.closePath(),t.fill(),t.beginPath(),t.moveTo(128,0),t.lineTo(82,0),t.quadraticCurveTo(108,80,118,160),t.lineTo(128,160),t.closePath(),t.fill(),t.fillStyle=`#2a1a0f`,t.fillRect(61,0,6,160),t.fillRect(0,78,128,6),t.strokeStyle=`#2a1a0f`,t.lineWidth=8,t.strokeRect(4,4,120,152),Cv(e)}(),D=function(){let e=Sv(512,160),t=e.getContext(`2d`),n=xv(9021);t.clearRect(0,0,512,160);let r=t.createLinearGradient(0,0,512,0);r.addColorStop(0,`#4f5528`),r.addColorStop(.5,`#6b6c32`),r.addColorStop(1,`#6e6a35`),t.strokeStyle=r,t.lineWidth=5,t.beginPath(),t.moveTo(0,80),t.quadraticCurveTo(256,75,512,80),t.stroke();for(let e=0;e<46;e++){let r=.06+e/46*.92,i=r*512,a=Math.sin(Math.PI*Math.min(1,r*1.08))*(160*.47)+8;for(let e of[-1,1]){let o=38+r*44,s=4.2+Math.sin(r*Math.PI)*2.4,c=96+Math.floor(n()*36)+(e>0?0:8),l=104+Math.floor(n()*30),u=46+Math.floor(n()*22),d=t.createLinearGradient(i,80,i+o,80+e*a);d.addColorStop(0,`rgb(${c-14},${l-8},${u})`),d.addColorStop(.6,`rgb(${c},${l},${u})`),d.addColorStop(1,`rgb(${c+22},${l+10},${u+18})`),t.strokeStyle=d,t.lineWidth=s,t.lineCap=`round`,t.beginPath(),t.moveTo(i,80),t.quadraticCurveTo(i+o*.45,80+e*a*.55,i+o,80+e*a),t.stroke()}}let i=Cv(e);return i.wrapS=Sl,i.wrapT=Sl,i}(),O=function(){let e=Sv(256,256),t=e.getContext(`2d`),n=xv(5519);for(let e=0;e<22;e++){let e=n()*Math.PI*2,r=n()*62;wv(t,128+Math.cos(e)*r,128+Math.sin(e)*r*.7,28+n()*38,`rgba(201,166,112,${.25+n()*.3})`)}wv(t,128,128,100,`rgba(203,169,116,0.5)`),t.globalCompositeOperation=`source-atop`;for(let e=0;e<900;e++){let e=150+Math.floor(n()*70);t.fillStyle=`rgba(${e},${e-28},${e-62},${.2+n()*.3})`,t.fillRect(n()*256,n()*256,1+n()*3,1+n()*3)}return t.globalCompositeOperation=`source-over`,Cv(e)}(),ee=function(){let e=Sv(256,256),t=e.getContext(`2d`),n=xv(1002);for(let e=0;e<40;e++)wv(t,n()*256,n()*256,1+n()*6,`rgba(255,255,255,${.05+n()*.12})`);let r=t.createRadialGradient(256,20,10,256,20,230);return r.addColorStop(0,`rgba(255,255,255,0.25)`),r.addColorStop(.5,`rgba(255,255,255,0.05)`),r.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=r,t.fillRect(0,0,256,256),Cv(e)}(),k=ny(`#545942`,`#c8b88f`,12),te=ny(`#3e6561`,`#b26a45`,15),ne=ny(`#31433f`,null,17),re={glass:new W({color:659476,roughness:.16,metalness:.62,envMapIntensity:1.25}),glassLit:new W({map:E,emissiveMap:E,emissive:0xffb266,emissiveIntensity:1.35,color:9201472,roughness:.35,metalness:.1}),windowFrame:u(`wood`,{color:4075040,rx:.8,ry:1.2,roughness:.95,env:.2}),sill:u(`concrete`,{color:0x9a8872,rx:1.2,ry:.4,roughness:1,env:.2}),woodFrame:u(`wood`,{color:5915439,rx:.8,ry:1.2,roughness:.92,env:.22}),shutterTeal:u(`wood`,{color:3104600,rx:.55,ry:1.1,roughness:.95,env:.2,rotation:Math.PI/2}),shutterBrown:u(`wood`,{color:6964521,rx:.55,ry:1.1,roughness:.95,env:.2,rotation:Math.PI/2}),shutterBlue:u(`wood`,{color:3494506,rx:.55,ry:1.1,roughness:.95,env:.2,rotation:Math.PI/2}),wood:u(`wood`,{color:9399366,rx:1.4,ry:1.4,roughness:.9,env:.25}),woodDark:u(`wood`,{color:4929060,rx:1.2,ry:1.2,roughness:.9,env:.25}),woodPlank:u(`wood`,{color:0x9a7a52,rx:2.4,ry:1.2,roughness:.95,env:.2}),crate:u(`wood`,{color:0x9c7b4c,rx:1.5,ry:1.5,roughness:.95,env:.2}),crateDark:u(`wood`,{color:6442035,rx:1.5,ry:1.5,roughness:.95,env:.2}),concrete:u(`concrete`,{color:0xb0a18c,rx:1.4,ry:1.4,roughness:1,env:.25}),concreteDark:u(`concrete`,{color:7826268,rx:1.2,ry:1.2,roughness:1,env:.22}),concreteLight:u(`concrete`,{color:0xcbbca4,rx:1.4,ry:1.4,roughness:1,env:.25}),barrier:u(`concrete`,{color:0xb9aa92,rx:1.6,ry:.7,roughness:1,env:.28}),sandbag:u(`sand`,{color:0xa78f6a,rx:2.6,ry:2.6,normalScale:1.3,roughness:1,env:.18}),sandbagDark:u(`sand`,{color:9336661,rx:2.6,ry:2.6,normalScale:1.3,roughness:1,env:.18}),palmBark:u(`wood`,{color:7034170,rx:.6,ry:2.2,normalScale:1.4,roughness:1,env:.18}),metalDark:u(`metal`,{color:3880755,rx:1.2,ry:1.2,metalness:.72,roughness:.8,env:.75}),metalBlack:u(`metal`,{color:1841689,rx:1.2,ry:1.2,metalness:.7,roughness:.62,env:.9}),metalRust:u(`metal`,{color:8147252,rx:1.5,ry:1.5,metalness:.5,roughness:.92,env:.55,normalScale:1.4}),metalRustDark:u(`metal`,{color:4862500,rx:1.5,ry:1.5,metalness:.55,roughness:.95,env:.5,normalScale:1.4}),metalChar:u(`metal`,{color:2367517,rx:1.5,ry:1.5,metalness:.5,roughness:.98,env:.45,normalScale:1.4}),metalTeal:u(`metal`,{color:4156004,rx:2,ry:2,metalness:.5,roughness:.82,env:.6,normalScale:1.5}),metalSteel:u(`metal`,{color:9211532,rx:1.2,ry:1.2,metalness:.85,roughness:.55,env:1}),metalWhite:u(`metal`,{color:0xc9c1b2,rx:1.2,ry:1.2,metalness:.35,roughness:.82,env:.5}),metalBlue:u(`metal`,{color:4019560,rx:1.2,ry:1.2,metalness:.45,roughness:.8,env:.55}),bullRed:u(`metal`,{color:0xa12b20,rx:1,ry:1,metalness:.45,roughness:.72,env:.55,normalScale:1.3}),olive:u(`metal`,{color:6054214,rx:1.2,ry:1.2,metalness:.35,roughness:.85,env:.45,normalScale:1.3}),ammoGreen:u(`metal`,{color:5134912,rx:1.4,ry:.8,metalness:.3,roughness:.8,env:.4,normalScale:1.2}),heliPaint:u(`metal`,{color:4936768,rx:1.6,ry:1.6,metalness:.5,roughness:.8,env:.65,normalScale:1.2}),heliDark:u(`metal`,{color:2369570,rx:1.4,ry:1.4,metalness:.55,roughness:.85,env:.55}),rubber:new W({color:1249809,roughness:.94,metalness:.05,envMapIntensity:.25}),clothOlive:new W({color:5659201,roughness:.96,metalness:0,envMapIntensity:.2}),clothDark:new W({color:2237471,roughness:.96,metalness:0,envMapIntensity:.2}),clothSand:new W({color:0xb29a73,roughness:.96,metalness:0,envMapIntensity:.2}),clothRed:new W({color:9383203,roughness:.96,metalness:0,envMapIntensity:.2}),clothCream:new W({color:0xd9c9a9,roughness:.96,metalness:0,envMapIntensity:.2}),clothBlue:new W({color:3033950,roughness:.96,metalness:0,envMapIntensity:.2}),clothGreen:new W({color:3955269,roughness:.96,metalness:0,envMapIntensity:.2}),emissiveWarm:new bs({color:0xffc677,toneMapped:!0}),emissiveRed:new bs({color:0xff3b26,toneMapped:!0}),wire:new W({color:1447187,roughness:.85,metalness:.3}),frond:new W({map:D,alphaTest:.38,side:2,roughness:.92,metalness:0,color:0xd6cfa8,envMapIntensity:.25}),frondDry:new W({map:D,alphaTest:.38,side:2,roughness:.95,metalness:0,color:0xc09a67,envMapIntensity:.2}),frondDark:new W({map:D,alphaTest:.38,side:2,roughness:.92,metalness:0,color:0xabb58f,envMapIntensity:.25})};re.frond.shadowSide=2,re.frondDry.shadowSide=2,re.frondDark.shadowSide=2;let A=new Map,ie=new Map;return{tex:i,sets:s,pbr:u,mats:re,signs:y,awnings:b,hazardMat:new W({map:x,roughness:.75,metalness:.25,envMapIntensity:.4}),sandPatchMat:new W({map:O,transparent:!0,depthWrite:!1,roughness:1,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,envMapIntensity:.2}),stencilMats:{ammo:new W({map:S,transparent:!0,alphaTest:.12,roughness:.9,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),cargo:new W({map:C,transparent:!0,alphaTest:.12,roughness:.8,metalness:.2}),medical:new W({map:w,transparent:!0,alphaTest:.12,roughness:.9,metalness:.1}),unit:new W({map:T,transparent:!0,alphaTest:.12,roughness:.9,metalness:.1})},windowGlow:E,signMat:function(e,t=.12){let n=`${e}|${t}`;if(A.has(n))return A.get(n);let r=new W({map:y[e],roughness:.82,metalness:.05,emissive:0xffffff,emissiveMap:y[e],emissiveIntensity:t,envMapIntensity:.35});return A.set(n,r),r},awningMat:function(e,t=1){let n=`${e}|${t}`;if(ie.has(n))return ie.get(n);let r=new W({map:l(b[e],t,1),roughness:.95,metalness:0,side:2,envMapIntensity:.2});return ie.set(n,r),r},paint:e=>new W({map:e===`olive`?k:e===`teal`?te:ne,roughness:.85,metalness:e===`door`?.25:.1,envMapIntensity:.35}),px:{smoke:d,glow:f,spark:p,muzzleA:m,muzzleB:h,reticle:g,bulletHole:_,scorch:v,hazard:x,frond:D,sandPatch:O,lensDirt:ee,windowGlow:E,awnings:b,signs:y,stencils:{ammo:S,cargo:C,medical:w,unit:T}}}}new z(0,1,0),new z(0,0,1);function K(e,t,n,r={}){let i=new U(t,n),a=r.pos||[0,0,0];return i.position.set(a[0],a[1],a[2]),r.rot&&i.rotation.set(r.rot[0],r.rot[1],r.rot[2],r.order||`XYZ`),r.scale&&(typeof r.scale==`number`?i.scale.setScalar(r.scale):i.scale.set(r.scale[0],r.scale[1],r.scale[2])),i.castShadow=r.cast!==!1,i.receiveShadow=r.receive!==!1,i.name=r.name||``,e.add(i),i}function q(e,t,n){return new ml(e,t,n)}function oy(e,t,n,r,i,a={}){let o=new z().subVectors(n,t),s=o.length(),c=new U(new ml(r,a.depth||r,s),i);return c.position.copy(t).addScaledVector(o,.5),c.quaternion.setFromUnitVectors(new z(0,0,1),o.normalize()),c.castShadow=a.cast!==!1,c.receiveShadow=a.receive!==!1,e.add(c),c}function sy(e,t,n,r,i,a,o={}){let s=new z().subVectors(n,t),c=new U(new gl(i,r,s.length(),o.radial||8,1,!1),a);return c.position.copy(t).addScaledVector(s,.5),c.quaternion.setFromUnitVectors(new z(0,1,0),s.normalize()),c.castShadow=o.cast!==!1,c.receiveShadow=o.receive!==!1,e.add(c),c}function cy(e,t){e.traverse(e=>{e.isMesh&&!e.userData.noShoot&&e.userData.explosive==null&&t.push(e)})}function ly(e,t){let n=new gu,r=e/2,i=Math.max(.01,t-r);return n.moveTo(-r,0),n.lineTo(r,0),n.lineTo(r,i),n.absarc(0,i,r,0,Math.PI,!1),n.lineTo(-r,0),n}function uy(e,t,n,r,i,a=0){switch(e){case`pz`:return{x:r,y:i,z:n/2+a,ry:0};case`nz`:return{x:-r,y:i,z:-n/2-a,ry:Math.PI};case`px`:return{x:t/2+a,y:i,z:-r,ry:Math.PI/2};default:return{x:-t/2-a,y:i,z:r,ry:-Math.PI/2}}}function dy(e,t,n,r,i=.04){let a=uy(t,e.w,e.d,n,r,i),o=new V;return o.position.set(a.x,a.y,a.z),o.rotation.y=a.ry,e.group.add(o),o}function fy(e,t){let{x:n,z:r,w:i,d:a,h:o,style:s=`stone`,tint:c=0xcfa476,rot:l=0,damage:u=.25,band:d=3.65,seed:f=1,colliderPad:p=.16,merlons:m=!1}=t,{mats:h,pbr:g}=e.mat,_=xv(f*7919+13),v=new V;v.position.set(n,0,r),v.rotation.y=l,e.root.add(v);let y=Math.max(1,Math.round(i/3.2)),b=Math.max(1,Math.round(a/3.2)),x=Math.max(1,Math.round(o/3)),S=s===`stone`,C=S?g(`brick`,{color:c,rx:y,ry:x,normalScale:1.7,roughness:1,env:.3}):g(`concrete`,{color:c,rx:y,ry:x,normalScale:1.15,roughness:1,env:.3}),w=S?g(`brick`,{color:c,rx:b,ry:x,normalScale:1.7,roughness:1,env:.3}):g(`concrete`,{color:c,rx:b,ry:x,normalScale:1.15,roughness:1,env:.3}),T=g(`concrete`,{color:0xa3917a,rx:2,ry:.6,roughness:1,env:.25}),E=K(v,q(i,o,a),[w,w,C,C,C,C],{pos:[0,o/2,0],name:`building-body`});e.shootables.push(E);let D=K(v,q(i+.26,.62,a+.26),g(`concrete`,{color:9404009,rx:2,ry:.5,normalScale:1.3,roughness:1,env:.25}),{pos:[0,.31,0],name:`plinth`});e.shootables.push(D),d&&d<o-1&&K(v,q(i+.12,.14,a+.12),T,{pos:[0,d,0],cast:!1});for(let e of[-1,1])for(let t of[-1,1])K(v,q(.3,o,.3),g(`concrete`,{color:0xb29c80,rx:.4,ry:Math.round(o/2.4),normalScale:1.2,roughness:1,env:.25}),{pos:[e*(i/2-.06),o/2,t*(a/2-.06)],cast:!1});let O=g(`brick`,{color:c,rx:1,ry:.45,normalScale:1.7,roughness:1,env:.3}),ee=g(`brick`,{color:c,rx:1,ry:.45,normalScale:1.7,roughness:1,env:.3}),k=(e,t)=>{let n=Math.max(2,Math.round(e/1.15)),r=e/n;for(let s=0;s<n;s++){let c=_(),l=.52+_()*.16;if(c<u*.62){if(_()<.45)continue;l=.14+_()*.28}let d=t===`w`?r-.03:.34,f=t===`w`?.34:r-.03,p=t===`w`?[-e/2+r*(s+.5),0]:[0,-e/2+r*(s+.5)],m=t===`w`?p[0]:0,h=t===`d`?p[1]:0;if(t===`w`)for(let e of[-1,1])s!==0&&s!==n-1&&K(v,q(d,l,f),O,{pos:[m,o+l/2,e*(a/2-.17)],cast:!0});else for(let e of[-1,1])s!==0&&s!==n-1&&K(v,q(f,l,d),ee,{pos:[e*(i/2-.17),o+l/2,h],cast:!0})}for(let n of[-1,1])t===`w`&&n*(e/2-.17)};k(i,`w`),k(a,`d`);for(let e of[-1,1])for(let t of[-1,1]){let n=.42+_()*.22;K(v,q(.38,n,.38),O,{pos:[e*(i/2-.19),o+n/2,t*(a/2-.19)]})}if(u>.35)for(let e=0;e<4;e++){let e=(_()<.5?-1:1)*(i/2-.3-_()*1.2),t=(_()<.5?-1:1)*(a/2-.3-_()*.4),n=.7+_()*.9,r=sy(v,new z(e,o-.05,t),new z(e+(_()-.5)*.9,o+n,t+(_()-.5)*.9),.035,.028,h.metalRustDark,{radial:5,cast:!0});r.userData.noShoot=!0}return e.addCollider(n,r,i+p*2,a+p*2,o,`building`,l),{group:v,w:i,d:a,h:o,x:n,z:r,rot:l,cfg:t}}function J(e,t,n,r,i,a={}){let{mats:o}=e.mat,{w:s=1,h:c=1.55,arched:l=!1,lit:u=!1,shutters:d=null,closed:f=!1,triplet:p=!1}=a,m=dy(t,n,r,i,.055),h=p?3:1;if(f){let e=o.metalRust;K(m,q(s+.18,c+.16,.1),o.woodDark,{cast:!1}),K(m,q(s,c,.06),e,{pos:[0,0,.04],cast:!1});for(let e=0;e<7;e++)K(m,q(s*.98,.035,.035),o.metalRustDark,{pos:[0,-c/2+(e+.5)*(c/7),.08],cast:!1});return}p&&s*3+.16;let g=new V;m.add(g);for(let e=0;e<h;e++){let t=h===1?0:(e-1)*(s+.08),n=new V;n.position.x=t,g.add(n);let r=u&&(h===1||e===1)?o.glassLit:o.glass;if(l){let e=new U(new Cd(ly(s+.2,c+.18)),o.sill);e.position.set(0,-c/2-.09,0),n.add(e);let t=new U(new Cd(ly(s,c)),r);t.position.set(0,-c/2,.025),n.add(t),K(n,q(.045,c*.9,.04),o.windowFrame,{pos:[0,-c*.05,.06],cast:!1}),K(n,q(s*.94,.045,.04),o.windowFrame,{pos:[0,.05,.06],cast:!1})}else{K(n,q(s+.2,.1,.12),o.sill,{pos:[0,c/2+.04,.02],cast:!1}),K(n,q(s+.2,.1,.12),o.sill,{pos:[0,-c/2-.04,.02],cast:!1}),K(n,q(.1,c+.16,.12),o.sill,{pos:[-s/2-.04,0,.02],cast:!1}),K(n,q(.1,c+.16,.12),o.sill,{pos:[s/2+.04,0,.02],cast:!1});let e=K(n,new xd(s,c),r,{pos:[0,0,.035],cast:!1});e.receiveShadow=!1,K(n,q(.05,c,.04),o.windowFrame,{pos:[0,0,.055],cast:!1}),K(n,q(s,.045,.04),o.windowFrame,{pos:[0,c*.14,.055],cast:!1}),K(n,q(s+.32,.08,.24),o.sill,{pos:[0,-c/2-.14,.08],cast:!1})}if(d){let e=d===`teal`?o.shutterTeal:d===`blue`?o.shutterBlue:o.shutterBrown,t=s*.34;for(let r of[-1,1])K(n,q(t,c*.98,.055),e,{pos:[r*(s/2+t/2+.14),0,.075],cast:!1}),K(n,q(.045,c*.9,.03),o.woodDark,{pos:[r*(s/2+t/2+.14),0,.11],cast:!1})}}}function py(e,t,n,r,i,a={}){let{mats:o}=e.mat,{w:s=1.15,h:c=2.35,arched:l=!1,style:u=`wood`,lit:d=!1}=a,f=dy(t,n,r,i+c/2,.07);if(u===`metal`?o.metalDark:o.woodDark,l){let e=new U(new Cd(ly(s+.28,c+.22)),o.sill);e.position.set(0,-c/2-.1,0),e.castShadow=!1,f.add(e);let t=new U(new Cd(ly(s,c)),u===`metal`?o.metalTeal:o.woodDark);t.position.set(0,-c/2,.025),f.add(t)}else K(f,q(s+.26,.12,.16),o.sill,{pos:[0,c/2+.08,.02],cast:!1}),K(f,q(.13,c+.18,.16),o.sill,{pos:[-s/2-.065,0,.02],cast:!1}),K(f,q(.13,c+.18,.16),o.sill,{pos:[s/2+.065,0,.02],cast:!1}),K(f,q(s,c,.07),u===`metal`?o.metalTeal:o.woodDark,{pos:[0,0,.03],cast:!1}),K(f,q(s*.72,c*.38,.03),u===`metal`?o.metalTeal:o.wood,{pos:[0,c*.21,.07],cast:!1}),K(f,q(s*.72,c*.32,.03),u===`metal`?o.metalTeal:o.wood,{pos:[0,-c*.22,.07],cast:!1});let p=K(f,new wd(.045,8,6),o.metalSteel,{pos:[s*.3,-c*.02,.11],cast:!1});p.receiveShadow=!1,K(f,q(s+.5,.16,.45),o.concrete,{pos:[0,-c/2-.08,.22],cast:!1}),d&&K(f,q(.14,.2,.1),o.emissiveWarm,{pos:[s/2+.35,c/2-.15,.13],cast:!1})}function my(e,t,n,r,i,a,o=2.6,s=.82,c={}){let{mats:l}=e.mat,u=dy(t,n,r,i,.065),d=c.frame||l.woodDark;K(u,q(o+.14,s+.14,.07),d,{cast:!0}),e.mat.signs[a];let f=e.mat.signMat(a,c.glow??.14),p=new U(new xd(o,s),f);if(p.position.z=.045,p.castShadow=!1,u.add(p),c.spots!==!1)for(let e of[-1,1]){let t=new z(e*o*.34,s/2+.08,.12),n=new z(e*o*.32,s/2+.32,.42),r=sy(u,t,n,.022,.022,l.metalBlack,{radial:5,cast:!1});r.userData.noShoot=!0,K(u,new wd(.055,7,5),l.emissiveWarm,{pos:[n.x,n.y-.03,n.z+.02],cast:!1})}}function hy(e,t,n,r,i,a,o,s,c={}){let{mats:l}=e.mat,u=c.tilt??.28,d=dy(t,n,r,i,.07),f=Math.max(1,Math.round(a/2.6*2)/2),p=e.mat.awningMat(s,f),m=K(d,q(a,.035,o),p,{pos:[0,-Math.sin(u)*o*.5,Math.cos(u)*o*.5],rot:[u,0,0]});e.shootables.push(m),K(d,q(a,.25,.025),p,{pos:[0,-Math.sin(u)*o-.11,Math.cos(u)*o+.01],cast:!1});for(let e of[-1,1]){let t=sy(d,new z(e*(a/2-.06),-.06,.02),new z(e*(a/2-.06),-Math.sin(u)*o-.01,Math.cos(u)*o),.018,.018,l.metalDark,{radial:5,cast:!1});t.userData.noShoot=!0}}function gy(e,t,n,r,i,a=3.8,o=1){let{mats:s}=e.mat,c=dy(t,n,r,i,.04),l=s.woodDark,u=K(c,q(a,.12,o),s.woodPlank,{pos:[0,0,o/2]});e.shootables.push(u);for(let e of[-.38,.38])K(c,q(.13,.3,.55),l,{pos:[e*a,-.2,.24],rot:[.5,0,0]});for(let e of[-1,1]){K(c,q(.085,1.04,.085),l,{pos:[e*(a/2-.04),.54,o-.04]}),K(c,q(.07,.075,o),l,{pos:[e*(a/2-.04),1,o/2]}),K(c,q(.065,.065,o),l,{pos:[e*(a/2-.04),.34,o/2]});for(let t=1;t<4;t++)K(c,q(.045,.66,.045),l,{pos:[e*(a/2-.04),.67,o*t/4],cast:!1})}K(c,q(a,.075,.075),l,{pos:[0,1.02,o-.04]}),K(c,q(a,.065,.065),l,{pos:[0,.34,o-.04]}),K(c,q(a-.18,.05,.05),l,{pos:[0,.68,o-.04],cast:!1});let d=Math.max(6,Math.round(a/.2));for(let e=1;e<d;e++){let t=-a/2+a*e/d;K(c,q(.042,.66,.042),l,{pos:[t,.68,o-.04],cast:!1})}let f=K(c,q(.92,.72,.025),s.clothRed,{pos:[a*.2,.72,o+.02],cast:!1});f.userData.noShoot=!0,K(c,q(.98,.05,.03),s.clothCream,{pos:[a*.2,.37,o+.022],cast:!1})}function _y(e,t,n,r,i){let{mats:a}=e.mat,o=dy(t,n,r,i,.24);K(o,q(.92,.56,.42),a.metalWhite),K(o,new gl(.21,.21,.045,16),a.metalDark,{pos:[.12,0,.22],rot:[Math.PI/2,0,0],cast:!1}),K(o,new Td(.21,.025,6,16),a.metalSteel,{pos:[.12,0,.245],cast:!1}),K(o,q(.08,.06,.5),a.metalDark,{pos:[-.3,.29,.12],cast:!1}),K(o,q(.08,.4,.06),a.metalDark,{pos:[-.38,-.45,-.12],cast:!1}),K(o,q(1.02,.05,.48),a.metalRustDark,{pos:[0,-.31,.02],cast:!1})}function vy(e,t,n={}){let{mats:r}=e.mat,{w:i,d:a,h:o,group:s}=t;if(n.waterTank){let[e,t]=n.waterTank,i=new V;i.position.set(e,o,t),s.add(i);for(let e of[-1,1])for(let t of[-1,1])K(i,q(.08,.55,.08),r.metalRustDark,{pos:[e*.42,.275,t*.42]});K(i,q(1.05,.06,1.05),r.metalRustDark,{pos:[0,.55,0]}),K(i,new gl(.55,.55,1.25,14),r.metalDark,{pos:[0,1.22,0]}),K(i,new gl(.57,.57,.06,14),r.metalRustDark,{pos:[0,1.3,0],cast:!1}),K(i,new gl(.2,.57,.22,14),r.metalRust,{pos:[0,1.96,0]})}if(n.dish){let[e,t,i=.5,a=.7]=n.dish,c=new V;c.position.set(e,o+.55,t),c.rotation.set(0,a,0),s.add(c),K(c,new gl(.045,.06,1.05,6),r.metalDark,{pos:[0,.45,0]}),K(c,q(.5,.05,.08),r.metalDark,{pos:[0,.93,0]});let l=new U(new wd(.62,16,8,0,Math.PI*2,0,Math.PI*.42),new W({color:0xc9c6bb,roughness:.6,metalness:.45,side:2,envMapIntensity:.8}));l.position.set(0,1.06,0),l.rotation.x=Math.PI*.62,l.rotation.z=i,c.add(l),c.add(K(c,new wd(.06,6,5),r.metalDark,{pos:[0,1.38,.34],cast:!1}))}if(n.antenna){let[e,t]=n.antenna;K(s,q(.06,2.6,.06),r.metalDark,{pos:[e,o+1.3,t]});for(let n=0;n<3;n++)K(s,q(.85-n*.16,.035,.035),r.metalDark,{pos:[e,o+1.55+n*.42,t],cast:!1})}}function yy(e,t=3.4,n=-2.3,r=-.32){let{mats:i}=e.mat,a=new V;a.position.set(t,0,n),a.rotation.y=r,e.root.add(a);let o=new V;o.rotation.z=.035,a.add(o),K(o,q(1.78,.26,4.42),i.metalChar,{pos:[0,.62,0]}),K(o,q(1.94,.48,4.5),i.metalRustDark,{pos:[0,.93,0]}),K(o,q(1.8,.12,1.32),i.metalRustDark,{pos:[0,1.25,1.55],rot:[-.035,0,.012]}),K(o,q(1.66,.05,1.05),i.metalChar,{pos:[.06,1.33,1.5],rot:[.07,.03,.05]}),K(o,q(1.84,.2,1.48),i.metalChar,{pos:[0,1.08,1.6]}),K(o,q(1.88,.5,1.64),i.metalRustDark,{pos:[0,1.34,.03]}),K(o,q(1.62,.58,1.34),i.metalChar,{pos:[0,1.56,-.03]}),K(o,q(1.7,.1,1.52),i.metalChar,{pos:[.03,1.95,-.05],rot:[0,0,-.025]});for(let e of[-1,1])K(o,q(.085,.7,.1),i.metalChar,{pos:[e*.85,1.63,.72],rot:[-.3,0,0]}),K(o,q(.085,.66,.1),i.metalChar,{pos:[e*.86,1.63,-.62]}),K(o,q(.07,.06,1.35),i.metalRustDark,{pos:[e*.87,1.29,.04]});for(let e of[-.42,.42])K(o,q(.5,.12,.5),i.metalRustDark,{pos:[e,1.36,-.18],rot:[-.08,0,0]}),K(o,q(.5,.54,.1),i.metalRustDark,{pos:[e,1.62,-.46],rot:[-.2,0,0]});K(o,new Td(.16,.026,6,14),i.metalChar,{pos:[-.42,1.6,.4],rot:[.95,0,0]});for(let e of[-.55,.3])K(o,q(1.42,.04,.045),i.metalRustDark,{pos:[0,2.04,e]});for(let e of[-.66,.66])K(o,q(.045,.04,1),i.metalRustDark,{pos:[e,2.04,-.1]});for(let e of[-1,1])K(o,q(.085,.52,1.72),i.metalRustDark,{pos:[e*.93,1.15,-1.36]}),K(o,q(.11,.06,1.74),i.metalChar,{pos:[e*.93,1.43,-1.36]});K(o,q(1.92,.5,.085),i.metalRustDark,{pos:[0,1.14,-2.22]}),K(o,q(1.8,.04,1.72),i.metalChar,{pos:[0,.94,-1.36]}),K(o,q(.72,.36,.52),i.crate,{pos:[.38,1,-1.5],rot:[0,.22,0]}),K(o,new gl(.23,.23,.7,12),i.olive,{pos:[-.36,1,-1.3],rot:[0,0,Math.PI/2]}).userData.noShoot=!0,K(o,q(1.05,.3,.07),i.metalChar,{pos:[0,1.06,2.27]});for(let e=-2;e<=2;e++)K(o,q(.06,.26,.05),i.metalRust,{pos:[e*.2,1.06,2.31],cast:!1});for(let e of[-1,1]){let t=K(o,new gl(.145,.145,.07,14),e<0?i.metalChar:i.glass,{pos:[e*.74,1.07,2.29],rot:[Math.PI/2,0,0],cast:!1});t.userData.noShoot=!0,K(o,new Td(.15,.025,6,14),i.metalRustDark,{pos:[e*.74,1.07,2.33],cast:!1}).userData.noShoot=!0}K(o,q(1.98,.16,.16),i.metalRustDark,{pos:[0,.76,2.32]}),K(o,q(1.9,.12,.14),i.metalRust,{pos:[0,.82,-2.3]}),K(o,q(.44,.14,.03),i.metalWhite,{pos:[0,.82,-2.38],cast:!1});for(let e of[-1,1])K(o,q(.2,.16,.04),i.emissiveRed,{pos:[e*.76,1.21,-2.27],cast:!1}).userData.noShoot=!0;for(let e of[-1,1])for(let t of[1.46,-1.46])K(o,q(.2,.2,.95),i.metalChar,{pos:[e*.95,.95,t]});for(let[e,t,n]of[[.96,.44,1.46],[-.96,.44,1.46],[.96,.44,-1.46]])K(o,new gl(.42,.42,.28,16),i.rubber,{pos:[e,t,n],rot:[0,0,Math.PI/2]}),K(o,new gl(.21,.21,.3,12),i.metalRust,{pos:[e,t,n],rot:[0,0,Math.PI/2],cast:!1});K(o,new gl(.19,.19,.09,12),i.metalRustDark,{pos:[-.98,.46,-1.46],rot:[0,0,Math.PI/2],cast:!1});for(let[t,n,r,i]of[[.7,1.3,1.2,.75],[-.9,.4,1,.6],[.4,-1.8,1.3,.65]])K(a,new hl(r,18),e.mat.sandPatchMat,{pos:[t,.03,n],rot:[-Math.PI/2,0,t*1.7],scale:[1,i,1],cast:!1,receive:!1}).userData.noShoot=!0;return cy(a,e.shootables),e.addCollider(t,n,3,4.9,1.9,`vehicle`,r),a}function by(e,t=-13.4,n=-26,r=.1){let{mats:i,px:a}=e.mat,o=new V;o.position.set(t,0,n),o.rotation.y=r,e.root.add(o);let s=2.55,c=i.metalTeal,l=K(o,q(s,2.6,7.4),c,{pos:[0,1.3800000000000001,0]});l.name=`container-body`;for(let e of[-1,1])for(let t of[-1,1])K(o,q(.16,2.66,.16),i.metalRustDark,{pos:[e*s/2,1.3800000000000001,t*7.4/2]});for(let e of[.12,2.64]){for(let t of[-1,1])K(o,q(.1,.14,7.44),i.metalRustDark,{pos:[t*s/2,e+.02,0]});for(let t of[-1,1])K(o,q(2.59,.14,.1),i.metalRustDark,{pos:[0,e+.02,t*7.4/2]})}for(let e=0;e<22;e++){let t=-3.35+e/21*6.7;for(let e of[-1,1])K(o,q(.075,2.2600000000000002,.17),c,{pos:[e*1.2999999999999998,1.3800000000000001,t],cast:!1})}for(let e=0;e<10;e++)K(o,q(2.25,.035,.14),i.metalTeal,{pos:[0,2.7,-3.2+e*.7],cast:!1});for(let e of[-1,1]){K(o,q(s/2-.09,2.3200000000000003,.08),i.metalTeal,{pos:[e*s/4,1.3800000000000001,3.73]});for(let t of[-.18,.18])K(o,q(.045,2.24,.05),i.metalSteel,{pos:[e*s/4+t,1.3800000000000001,3.79],cast:!1});K(o,q(.14,.06,.08),i.metalSteel,{pos:[e*.28,1.3800000000000001,3.81],cast:!1})}return K(o,q(.05,2.3000000000000003,.06),i.metalSteel,{pos:[0,1.3800000000000001,3.8200000000000003],cast:!1}),K(o,q(.36,.06,.08),i.metalSteel,{pos:[.2,1.32,3.8400000000000003],rot:[0,0,-.3],cast:!1}),K(o,new xd(3,.95),e.mat.stencilMats.cargo,{pos:[1.345,1.612,1.2],rot:[0,Math.PI/2,0],cast:!1}).userData.noShoot=!0,K(o,q(2.61,.9,1.1),i.metalRust,{pos:[.02,.62,-1.8],rot:[0,0,.01],cast:!1}).userData.noShoot=!0,K(o,q(1.4,.035,2.2),i.clothOlive,{pos:[.2,2.74,2],cast:!1}).userData.noShoot=!0,K(o,q(1.05,.75,1.05),i.crate,{pos:[1.955,.42,3.7-.8],rot:[0,.2,0]}),K(o,new xd(.8,.3),e.mat.stencilMats.ammo,{pos:[2.4749999999999996,.45,3.0700000000000003],rot:[0,Math.PI/2+.2,0],cast:!1}).userData.noShoot=!0,cy(o,e.shootables),e.addCollider(t,n,3.9499999999999997,7.7,2.6,`container`,r),o}function xy(e,t=12.2,n=-26.9,r=-.56){let{mats:i}=e.mat,a=new V;a.position.set(t,0,n),a.rotation.y=r,e.root.add(a);let o=new V;o.position.y=.12,o.rotation.z=.19,o.rotation.x=-.07,a.add(o);let s=new wd(1,18,12);K(o,s,i.heliPaint,{pos:[0,1.9,0],scale:[1.02,.96,1.95]}),K(o,s,i.heliPaint,{pos:[0,1.82,1.25],scale:[.86,.78,1]}),K(o,q(1.34,.5,2.8),i.heliDark,{pos:[0,1.32,.1]}),K(o,q(1.16,.42,1.42),i.heliDark,{pos:[0,2.7,-.05]}),K(o,new bd(.72,1),i.glass,{pos:[0,2,1.8],scale:[.98,.86,1.1]});for(let e of[-1,1])oy(o,new z(e*.74,1.48,1.32),new z(e*.52,2.58,1.32),.055,i.heliDark);oy(o,new z(-.52,2.56,1.32),new z(.52,2.56,1.32),.07,i.heliDark),K(o,q(.06,.78,.95),i.metalChar,{pos:[1,1.95,.42],rot:[0,0,.05],cast:!1}),K(o,q(.08,1.25,.88),i.heliPaint,{pos:[1.46,2.36,.45],rot:[0,0,-1.05]}),K(o,q(.05,.42,.62),i.glass,{pos:[-1.01,2.08,.55],rot:[0,0,.08],cast:!1}),K(o,q(.05,.42,.5),i.glass,{pos:[-.99,2.06,-.42],cast:!1}),K(o,q(2.07,.16,1.3),i.metalWhite,{pos:[0,1.92,-.75],cast:!1}).scale.set(1,1,1),sy(o,new z(0,2.06,-1.55),new z(0,2.62,-5.05),.33,.14,i.heliPaint,{radial:10}),K(o,q(.1,1.5,.92),i.heliPaint,{pos:[0,3.14,-5.02],rot:[-.42,0,0]}),K(o,q(1.62,.075,.5),i.heliPaint,{pos:[0,2.56,-4.46]}),K(o,new gl(.1,.1,.24,10),i.heliDark,{pos:[.16,3.02,-5.36],rot:[0,0,Math.PI/2]}),K(o,q(.035,1.35,.16),i.metalChar,{pos:[.3,3.36,-5.4],rot:[.35,0,.2]}),K(o,q(.035,.72,.15),i.metalChar,{pos:[.3,2.66,-5.3],rot:[-.5,0,-.2]});for(let e of[-1,1])K(o,new gl(.13,.16,.5,10),i.metalRustDark,{pos:[e*.62,2.72,-.7],rot:[1.12,0,0]});K(o,new gl(.13,.18,.46,10),i.heliDark,{pos:[0,3.14,.05]}),K(o,new gl(.33,.33,.12,12),i.heliDark,{pos:[0,3.4,.05]});let c=i.heliDark,l=[{ang:.35,len:5.3,droop:-.05},{ang:.35+Math.PI*.5,len:5.1,droop:.03},{ang:.35+Math.PI,len:4.2,droop:.05},{ang:.35+Math.PI*1.5,len:2.4,droop:.28}];for(let e of l){let t=new V;t.position.set(0,3.44,.05),t.rotation.y=e.ang,t.rotation.x=e.droop,o.add(t),K(t,q(.36,.045,e.len),c,{pos:[0,0,-e.len/2-.15]}),K(t,q(.42,.06,.3),c,{pos:[0,0,-.2],cast:!1})}for(let e of[-1,1])sy(o,new z(e*.96,.2,-1.55),new z(e*.96,.2,1.55),.075,.075,i.heliDark,{radial:7}),sy(o,new z(e*.9,.22,.85),new z(e*.72,1.12,.95),.055,.055,i.heliDark,{radial:6}),sy(o,new z(e*.9,.22,-.95),new z(e*.72,1.12,-.95),.055,.055,i.heliDark,{radial:6});K(o,new wd(.36,10,7),i.metalChar,{pos:[.25,1.33,2.16],scale:[1.3,.7,.8],rot:[.2,0,.3]});for(let[t,n,r,i]of[[.6,.6,2,1.1],[-1.3,-.7,1.7,.9],[.8,-1.8,1.6,.8]])K(a,new hl(r,20),e.mat.sandPatchMat,{pos:[t,.035,n],rot:[-Math.PI/2,0,t*2],scale:[1,i,1],cast:!1,receive:!1}).userData.noShoot=!0;return cy(a,e.shootables),e.addCollider(t,n,3.7,8.3,2.7,`heli`,r),a}var Sy={};function Cy(e=.35,t=.17,n=.23){let r=`${e.toFixed(2)}|${t.toFixed(2)}|${n.toFixed(2)}`;if(!Sy[r]){let i=new wd(1,9,6);i.scale(e,t,n),Sy[r]=i}return Sy[r]}function wy(e,t,n,r=0,i=4,a=2,o={}){let{mats:s}=e.mat,c=xv((o.seed||3)*977+11),l=new V;l.position.set(t,0,n),l.rotation.y=r,e.root.add(l);for(let e=0;e<a;e++){let t=e===a-1&&i>2&&o.ragged?i-1:i;for(let n=0;n<t;n++){let r=(n-(t-1)/2)*.6+(e%2?.156:0),i=c()>.38?s.sandbag:s.sandbagDark,a=new U(Cy(.35+c()*.03,.17,.23+c()*.02),i);a.position.set(r,.16+e*.27,(c()-.5)*.07),a.rotation.y=(c()-.5)*.24,a.rotation.z=(c()-.5)*.08,a.castShadow=!0,a.receiveShadow=!0,l.add(a)}}cy(l,e.shootables);let u=i*.6+.25,d=a*.27+.1;return e.addCollider(t,n,u,.62,d,`sandbag`,r),l}function Ty(e,t,n,r={}){let{mats:i}=e.mat,{explosive:a=!1,tone:o=`red`,fire:s=!1,rot:c=0}=r,l=a?i.bullRed:o===`blue`?i.metalBlue:o===`olive`?i.olive:i.metalRust,u=new V;u.position.set(t,0,n),u.rotation.y=c,e.root.add(u);let d=K(u,new gl(.31,.31,.9,16),l,{pos:[0,.47,0]});if(K(u,new gl(.335,.335,.045,16),i.metalDark,{pos:[0,.25,0],cast:!1}),K(u,new gl(.335,.335,.045,16),i.metalDark,{pos:[0,.69,0],cast:!1}),K(u,new gl(.3,.3,.035,16),i.metalDark,{pos:[0,.93,0],cast:!1}),K(u,new Td(.3,.022,5,16),i.metalDark,{pos:[0,.95,0],rot:[Math.PI/2,0,0],cast:!1}),K(u,new gl(.05,.05,.035,8),i.metalSteel,{pos:[.15,.96,.05],cast:!1}),a){K(u,new gl(.317,.317,.2,16,1,!0),e.mat.hazardMat,{pos:[0,.47,0],cast:!1}),K(u,q(.2,.2,.02),i.metalWhite,{pos:[0,.47,.322],rot:[0,0,Math.PI/4],cast:!1});let r={id:e.explosives.length+1,group:u,x:t,z:n,y:.5,radius:.55,alive:!0,hp:40,dmgRadius:6.8,damage:300,source:`barrel`};d.userData.explosiveRef=r,e.explosives.push(r),e.addCollider(t,n,.72,.72,.95,`barrel`,0)}else cy(u,e.shootables),e.addCollider(t,n,.72,.72,.95,`barrel`,0);return s&&e.fires.push({x:t,y:.98,z:n,size:1,barrel:!0,phase:Math.random()*10}),{group:u,body:d}}function Ey(e,t,n,r={}){let{mats:i,stencilMats:a}=e.mat,{size:o=1,rot:s=0,stack:c=1,dark:l=!1,stencil:u=null,seed:d=1}=r,f=xv(d*131+7),p=new V;p.position.set(t,0,n),p.rotation.y=s,e.root.add(p);let m=l?i.crateDark:i.crate,h=o*.92;for(let e=0;e<c;e++){let t=e*(h+.03),n=e===0?0:(f()-.5)*.5,r=new V;r.position.set(e===0?0:(f()-.5)*.12,t,e===0?0:(f()-.5)*.12),r.rotation.y=n,p.add(r),K(r,q(o,h,o),m,{pos:[0,h/2,0]}),K(r,q(o+.045,.075,o+.045),i.woodDark,{pos:[0,h-.055,0],cast:!1}),K(r,q(o+.045,.075,o+.045),i.woodDark,{pos:[0,.055,0],cast:!1});for(let e of[-1,1])K(r,q(.06,h,.06),i.woodDark,{pos:[e*(o/2-.015),h/2,o/2-.015],cast:!1}),K(r,q(.06,h,.06),i.woodDark,{pos:[e*(o/2-.015),h/2,-o/2+.015],cast:!1});if(u&&e===c-1){let e=a[u]||a.ammo;K(r,new xd(o*.72,o*.27),e,{pos:[0,h*.55,o/2+.008],cast:!1}).userData.noShoot=!0}}return cy(p,e.shootables),e.addCollider(t,n,o+.08,o+.08,c*(h+.03),`crate`,s),p}function e2(e,t,n,r=0){let{mats:i,stencilMats:a}=e.mat,o=new V;return o.position.set(t,0,n),o.rotation.y=r,e.root.add(o),K(o,q(1.05,.48,.56),i.ammoGreen,{pos:[0,.26,0]}),K(o,q(1.09,.055,.6),i.metalDark,{pos:[0,.5,0],cast:!1}),K(o,q(.045,.34,.6),i.metalDark,{pos:[-.33,.28,0],cast:!1}),K(o,q(.045,.34,.6),i.metalDark,{pos:[.33,.28,0],cast:!1}),K(o,q(.22,.05,.05),i.metalSteel,{pos:[0,.53,.2],cast:!1}),K(o,new xd(.74,.26),a.ammo,{pos:[0,.28,.287],cast:!1}).userData.noShoot=!0,K(o,new xd(.82,.3),a.ammo,{pos:[0,.532,0],rot:[-Math.PI/2,0,0],cast:!1}).userData.noShoot=!0,cy(o,e.shootables),e.addCollider(t,n,1.1,.62,.55,`crate`,r),o}function t2(e,t,n,r=0,i={}){let{mats:a}=e.mat,o=new V;o.position.set(t,0,n),o.rotation.y=r,e.root.add(o);let s=i.dark?a.concreteDark:a.barrier;K(o,q(2.2,.26,.64),s,{pos:[0,.13,0]}),K(o,q(2.2,.3,.44),s,{pos:[0,.41,0]}),K(o,q(2.2,.34,.22),s,{pos:[0,.73,0]});for(let t of[-1,1])K(o,new xd(.36,.2),e.mat.hazardMat,{pos:[t*.82,.52,.226],rot:[0,0,0],cast:!1}).userData.noShoot=!0,K(o,new xd(.36,.2),e.mat.hazardMat,{pos:[t*.82,.52,-.226],rot:[0,Math.PI,0],cast:!1}).userData.noShoot=!0;return cy(o,e.shootables),e.addCollider(t,n,2.24,.66,.9,`barrier`,r),o}function n2(e=2.7,t=.8){let n=new xd(e,t,8,1);n.translate(e/2,0,0);let r=n.attributes.position;for(let t=0;t<r.count;t++){let n=r.getX(t),i=Math.max(0,n/e);r.setY(t,r.getY(t)-i*i*e*.6),r.setZ(t,Math.sin(i*3)*.14*i)}return n.computeVertexNormals(),n}var r2={normal:n2(2.8,.86),long:n2(3.3,.95),short:n2(2.1,.72)};function i2(e,t,n,r={}){let{mats:i}=e.mat,{height:a=6.6,seed:o=1,collide:s=!0}=r,c=xv(o*3571+5),l=new V;l.position.set(t,0,n),e.root.add(l);let u=r.leanAng??c()*Math.PI*2,d=r.lean??.45+c()*.75,f=Math.cos(u)*d,p=Math.sin(u)*d,m=new z(0,0,0);for(let t=1;t<=8;t++){let n=t/8,r=new z(f*n*n,a*n,p*n*n),o=.27-.11*((t-1)/8),s=.27-.11*n,c=sy(l,m,r,o,s,i.palmBark,{radial:7});if(cy({traverse:e=>e(c)},e.shootables),t>1&&t<8){let e=K(l,new gl(.035,.05,.3,5),i.woodDark,{pos:[r.x+Math.cos(t*2.1)*.2,r.y,r.z+Math.sin(t*2.1)*.2],rot:[Math.cos(t*1.7)*.9,0,Math.sin(t*2.3)*.9],cast:!1});e.userData.noShoot=!0}m=r}let h=m.clone(),g=new V;g.position.copy(h),l.add(g);for(let e=0;e<11;e++){let t=e%3==0,n=new U(t?r2.long:e%3==1?r2.normal:r2.short,e%4==3?i.frondDark:i.frond);n.rotation.order=`YXZ`,n.rotation.y=e/11*Math.PI*2+(c()-.5)*.35,n.rotation.z=.28+c()*.42-(t?.08:0),n.rotation.x=(c()-.5)*.45,n.castShadow=!0,n.receiveShadow=!1,n.userData.noShoot=!0,g.add(n)}for(let e=0;e<3;e++){let e=new U(r2.short,i.frondDry);e.rotation.order=`YXZ`,e.rotation.y=c()*Math.PI*2,e.rotation.z=-.72-c()*.25,e.castShadow=!0,e.userData.noShoot=!0,g.add(e)}let _=K(g,new wd(.26,8,6),i.woodDark,{cast:!1});return _.userData.noShoot=!0,s&&e.addCollider(t,n,.62,.62,3,`tree`,0),l}function a2(e,t,n,r=0,i={}){let{mats:a,px:o}=e.mat,s=new V;s.position.set(t,0,n),s.rotation.y=r,e.root.add(s),K(s,new gl(.16,.22,.38,10),a.concreteDark,{pos:[0,.19,0]}),K(s,new gl(.06,.1,4.7,9),a.metalDark,{pos:[0,2.6,0]}),sy(s,new z(0,4.92,0),new z(0,5.18,.95),.055,.05,a.metalDark,{radial:6}),K(s,q(.32,.12,.58),a.metalDark,{pos:[0,5.15,1.12]});let c=K(s,q(.24,.05,.42),a.emissiveWarm,{pos:[0,5.085,1.12],cast:!1});c.userData.noShoot=!0,K(s,q(.36,.05,.12),a.metalRustDark,{pos:[0,5.23,1.12],cast:!1});let l=new ps(new Eo({map:o.glow,color:0xffb45e,transparent:!0,opacity:.65,blending:2,depthWrite:!1}));if(l.position.set(0,5.02,1.12),l.scale.set(1.7,1.7,1),s.add(l),cy(s,e.shootables),e.addCollider(t,n,.4,.4,4,`pole`,0),i.light){let i=t+Math.sin(r)*1.12,a=n+Math.cos(r)*1.12,o=new em(0xffb060,26,17,2);o.position.set(i,4.85,a),e.root.add(o),e.lamps.push({light:o,base:26,phase:Math.random()*10})}return s}function o2(e,t,n,r=0,i={}){let{mats:a}=e.mat,{matKey:o=`red`,seed:s=1,goods:c=`produce`}=i,l=xv(s*613+3),u=new V;u.position.set(t,0,n),u.rotation.y=r,e.root.add(u),K(u,q(2.6,.86,.86),a.wood,{pos:[0,.45,0]}),K(u,q(2.84,.07,1.04),a.woodPlank,{pos:[0,.92,.02]});for(let e of[-1,1])K(u,q(.08,.86,.06),a.woodDark,{pos:[e*.86,.45,.445],cast:!1});K(u,q(.08,2.55,.08),a.woodDark,{pos:[-1.28,1.28,-.42]}),K(u,q(.08,2.55,.08),a.woodDark,{pos:[1.28,1.28,-.42]}),K(u,q(.08,2.3,.08),a.woodDark,{pos:[-1.28,1.15,.44]}),K(u,q(.08,2.3,.08),a.woodDark,{pos:[1.28,1.15,.44]});let d=e.mat.awningMat(o,1);K(u,q(3,.035,1.75),d,{pos:[0,2.36,.3],rot:[.24,0,0]}),K(u,q(3,.24,.028),d,{pos:[0,2.11,1.16],cast:!1}),K(u,q(2.5,1.6,.03),d,{pos:[0,1.7,-.44],cast:!1});let f=q(.56,.22,.46);for(let e=0;e<3;e++){let t=(e-1)*.82;if(K(u,f,a.crateDark,{pos:[t,1.04,.12+(l()-.5)*.1],rot:[0,(l()-.5)*.2,0]}),c===`produce`){let n=[0xe07a22,0xd8b33a,0xa63a26,8100412,0xc75a2a];for(let r=0;r<6;r++){let i=new W({color:n[(e+r)%n.length],roughness:.72,metalness:0}),a=new U(new wd(.075+l()*.02,8,6),i);a.position.set(t+(l()-.5)*.36,1.18+l()*.05,.12+(l()-.5)*.26),a.castShadow=!0,a.userData.noShoot=!0,u.add(a)}}else for(let e=0;e<3;e++)K(u,new gl(.07,.07,.26,8),a.metalTeal,{pos:[t+(e-1)*.15,1.26,.12],rot:[0,0,(l()-.5)*.4],cast:!1}).userData.noShoot=!0}return sy(u,new z(.3,2.42,1.05),new z(.3,2.06,1.05),.014,.014,a.metalDark,{radial:4,cast:!1}),K(u,new wd(.11,8,6),a.emissiveWarm,{pos:[.3,2,1.05],cast:!1}).userData.noShoot=!0,cy(u,e.shootables),e.addCollider(t,n,2.95,1.2,2.2,`stall`,r),u}function s2(e,t,n,r=0,i=3){let{mats:a}=e.mat,o=new V;o.position.set(t,0,n),o.rotation.y=r,e.root.add(o);for(let e=0;e<i;e++){let t=K(o,new gl(.43,.43,.24,14),a.rubber,{pos:[e%2*.05-.02,.12+e*.245,e%2*-.04],rot:[0,e*.7,0]});K(o,new gl(.22,.22,.25,10),a.metalRustDark,{pos:[t.position.x,t.position.y,t.position.z],rot:[0,e*.7,0],cast:!1}).userData.noShoot=!0}return K(o,new gl(.43,.43,.24,14),a.rubber,{pos:[.62,.43,.18],rot:[Math.PI/2-.32,.5,0]}),cy(o,e.shootables),e.addCollider(t,n,1.15,1,.8,`prop`,r),o}function c2(e,t,n,r,i){let a=Math.cos(n),o=Math.sin(n);return{x:e+r*a+i*o,z:t-r*o+i*a}}function l2(e,t,n,r={}){let{mats:i}=e.mat,{w:a=24,h:o=4.8,d:s=1.15,gap:c=4.8,rot:l=0,sign:u=`checkpoint`,seed:d=1,towers:f=!0,crenels:p=!0,glow:m=.5,doorOpen:h=!0}=r,g=xv(d*4099+17),_=new V;_.position.set(t,0,n),_.rotation.y=l,e.root.add(_);let v=(a-c)/2,y=Math.max(1,Math.round(v/3.2)),b=Math.max(1,Math.round(o/3)),x=e.mat.pbr(`brick`,{color:0xb08c66,rx:y,ry:b,normalScale:1.7,roughness:1,env:.3}),S=e.mat.pbr(`concrete`,{color:0x9a856c,rx:2,ry:.6,roughness:1,env:.25});for(let e of[-1,1]){let t=e*(c/2+v/2);if(K(_,q(v,o,s),x,{pos:[t,o/2,0]}),K(_,q(v+.1,.5,s+.16),S,{pos:[t,.25,0]}),K(_,q(v+.08,.16,s+.12),S,{pos:[t,o-.42,0],cast:!1}),p){let e=Math.max(2,Math.floor(v/.95));for(let n=0;n<e;n+=2){let r=t-v/2+.5+v/e*n;g()<.12||K(_,q(v/e-.12,.5+g()*.14,s-.08),x,{pos:[r,o+.26,0]})}}}K(_,q(c+1,1.25,s+.2),x,{pos:[0,3.66,0]}),K(_,q(c+1.3,.2,s+.34),S,{pos:[0,4.38,0],cast:!1});for(let e of[-1,1])K(_,q(.55,.5,s+.1),S,{pos:[e*(c/2+.02),2.92,0],cast:!1}),K(_,q(.34,.42,s+.08),S,{pos:[e*(c/2+.34),3.04,0],cast:!1});for(let e=-2;e<=2;e++)e!==0&&K(_,q(.62,.52,s-.04),x,{pos:[+e,5.03,0]});if(u){K(_,q(4.7,1.2,.1),i.woodDark,{pos:[0,3.62,s/2+.16]});let t=new U(new xd(4.5,1.05),e.mat.signMat(u,m));t.position.set(0,3.62,s/2+.22),t.castShadow=!1,_.add(t);for(let t of[-1,1]){let n=new z(t*2.25,4.26,s/2+.3),r=new z(t*2.25,4.55,s/2+.62);sy(_,n,r,.03,.03,i.metalBlack,{radial:5,cast:!1}),K(_,new wd(.09,8,6),i.emissiveWarm,{pos:[r.x,r.y-.05,r.z+.02],cast:!1}).userData.noShoot=!0;let a=new ps(new Eo({map:e.mat.px.glow,color:0xffb45e,transparent:!0,opacity:.6,blending:2,depthWrite:!1}));a.position.set(r.x,r.y-.05,r.z+.04),a.scale.set(1,1,1),_.add(a)}}if(h){let e=c/2-.12;for(let t of[-1,1]){let n=new V;n.position.set(t*(c/2-.02),0,-s/2+.1),n.rotation.y=t*-1.12,_.add(n);let r=new V;r.position.x=-t*e/2,n.add(r),K(r,q(e,2.95,.12),i.woodDark,{pos:[0,1.52,0]});for(let t of[.55,1.48,2.45])K(r,q(e-.08,.13,.05),i.metalRustDark,{pos:[0,t,.075],cast:!1}),K(r,q(e-.08,.13,.05),i.metalRustDark,{pos:[0,t,-.075],cast:!1});K(r,new Td(.11,.025,6,10),i.metalSteel,{pos:[-t*(e/2-.25),1.35,.1],rot:[0,0,0],cast:!1})}}let C=o+1.5;if(f)for(let t of[-1,1]){let n=t*(a/2+.2);K(_,q(1.75,C,s+.9),x,{pos:[n,C/2,0]}),K(_,q(2.05,.22,s+1.2),S,{pos:[n,C+.1,0]}),K(_,q(.55,.5,.55),x,{pos:[n-.62,C+.42,s/2+.22]}),K(_,q(.55,.5,.55),x,{pos:[n+.62,C+.42,s/2+.22]}),K(_,q(.55,.5,.55),x,{pos:[n-.62,C+.42,-s/2-.22]}),K(_,q(.55,.5,.55),x,{pos:[n+.62,C+.42,-s/2-.22]}),K(_,q(.16,.7,.04),i.glass,{pos:[n,C-1.15,s/2+.46],cast:!1}).userData.noShoot=!0,K(_,new wd(.1,8,6),i.emissiveWarm,{pos:[n,C-.35,s/2+.55],cast:!1}).userData.noShoot=!0;let r=new ps(new Eo({map:e.mat.px.glow,color:0xffb45e,transparent:!0,opacity:.55,blending:2,depthWrite:!1}));r.position.set(n,C-.3,s/2+.6),r.scale.set(1.3,1.3,1),_.add(r)}cy(_,e.shootables);for(let r of[-1,1]){let i=c2(t,n,l,r*(c/2+v/2),0);if(e.addCollider(i.x,i.z,v,s+.2,o,`wall`,l),f){let i=c2(t,n,l,r*(a/2+.2),0);e.addCollider(i.x,i.z,1.85,s+1,C,`tower`,l)}}return _}function u2(e,t,n,r={}){let{mats:i}=e.mat,{height:a=5.6,color:o=3103297,rot:s=0,emblem:c=!1}=r,l=new V;l.position.set(t,0,n),l.rotation.y=s,e.root.add(l),K(l,new gl(.24,.3,.35,10),i.concreteDark,{pos:[0,.175,0]}),K(l,new gl(.045,.065,a,8),i.metalSteel,{pos:[0,a/2+.2,0]}),K(l,new wd(.09,8,6),i.emissiveWarm,{pos:[0,a+.26,0],cast:!1});let u=new xd(1.95,1.2,12,6);u.translate(.975,0,0);let d=new U(u,new W({color:o,roughness:.9,metalness:0,side:2,envMapIntensity:.2}));if(d.position.set(.06,a-.52,0),d.castShadow=!0,l.add(d),c){let e=K(d,new Sd(.16,.24,16),i.clothCream,{pos:[1,0,.012],cast:!1});e.userData.noShoot=!0}let f=u.attributes.position.array.slice();return e.animated.push(e=>{let t=u.attributes.position;for(let n=0;n<t.count;n++){let r=f[n*3],i=f[n*3+1],a=r/1.95;t.setZ(n,Math.sin(a*5.4-e*5)*.17*a+Math.sin(i*2.6+e*3.1)*.045*a),t.setY(n,i+Math.sin(a*3.3-e*4.1)*.05*a)}t.needsUpdate=!0,u.computeVertexNormals()}),e.addCollider(t,n,.45,.45,3,`pole`,0),l}function d2(e,t,n,r=0,i={}){let{mats:a}=e.mat,{h:o=5.2,lamp:s=!0}=i,c=new V;c.position.set(t,0,n),c.rotation.y=r,e.root.add(c);let l=a.woodDark,u=1.02;for(let e of[-1,1])for(let t of[-1,1])oy(c,new z(e*u,0,t*u),new z(e*.78,o,t*.78),.14,l,{depth:.14});for(let e of[-1,1])oy(c,new z(-1.02,.45,e*u),new z(.78,o-.5,e*.78),.07,l,{depth:.06}),oy(c,new z(u,.45,e*u),new z(-.78,o-.5,e*.78),.07,l,{depth:.06});for(let e of[-1,1])oy(c,new z(e*u,.45,-1.02),new z(e*.78,o-.5,.78),.07,l,{depth:.06}),oy(c,new z(e*u,.45,u),new z(e*.78,o-.5,-.78),.07,l,{depth:.06});K(c,q(2.2,.14,2.2),a.woodPlank,{pos:[0,o,0]}),K(c,q(2,.12,2),l,{pos:[0,o-.22,0],cast:!1});for(let e of[-1,1]){K(c,q(2.2,.08,.08),l,{pos:[0,o+.95,e*1.04]}),K(c,q(.08,.08,2.2),l,{pos:[e*1.04,o+.95,0]}),K(c,q(2.2,.06,.06),l,{pos:[0,o+.48,e*1.04],cast:!1}),K(c,q(.06,.06,2.2),l,{pos:[e*1.04,o+.48,0],cast:!1});for(let t of[-.52,0,.52])K(c,q(.07,.95,.07),l,{pos:[t,o+.48,e*1.04],cast:!1}),K(c,q(.07,.95,.07),l,{pos:[e*1.04,o+.48,t],cast:!1})}for(let e of[-1,1])for(let t of[-1,1])K(c,q(.09,1.65,.09),l,{pos:[+e,o+1.85,+t]});let d=K(c,new _l(1.95,.95,4),a.clothOlive,{pos:[0,o+3.1,0],rot:[0,Math.PI/4,0]});d.material=new W({color:5198137,roughness:.95,metalness:.05,envMapIntensity:.2}),K(c,q(2.55,.07,.07),l,{pos:[0,o+2.7,1.38],rot:[.62,0,0],cast:!1}),K(c,q(2.55,.07,.07),l,{pos:[0,o+2.7,-1.38],rot:[-.62,0,0],cast:!1}),K(c,q(.07,.07,2.55),l,{pos:[1.38,o+2.7,0],rot:[0,0,.62],cast:!1}),K(c,q(.07,.07,2.55),l,{pos:[-1.38,o+2.7,0],rot:[0,0,-.62],cast:!1});for(let e of[-1,1])oy(c,new z(e*.26,.05,-1.12),new z(e*.26,o,-.98),.065,l,{depth:.065});for(let e=1;e<15;e++){let t=e/15*o;K(c,q(.55,.055,.06),l,{pos:[0,t,-1.12+t/o*.14],cast:!1})}let f=a.sandbag;for(let e of[-.55,.55]){let t=K(c,new wd(1,8,6),f,{pos:[e,o+.16,.9],scale:[.34,.16,.22]});t.rotation.y=.1}if(s){K(c,new wd(.11,8,6),a.emissiveWarm,{pos:[0,o+2.35,0],cast:!1});let t=new ps(new Eo({map:e.mat.px.glow,color:0xffb45e,transparent:!0,opacity:.55,blending:2,depthWrite:!1}));t.position.set(0,o+2.3,0),t.scale.set(1.8,1.8,1),c.add(t)}return cy(c,e.shootables),e.addCollider(t,n,2.5,2.5,o+2.5,`tower`,r),c}function f2(e,t,n,r=0,i={}){let{mats:a}=e.mat,{color:o=5987137,w:s=4.2,len:c=3.4,h:l=2.55}=i,u=new V;u.position.set(t,0,n),u.rotation.y=r,e.root.add(u);let d=new W({color:o,roughness:.95,metalness:0,envMapIntensity:.2}),f=Math.atan2(l,s/2),p=Math.sqrt((s/2)**2+l*l);for(let e of[-1,1])K(u,q(p,.045,c),d,{pos:[s/4*e,l/2,0],rot:[0,0,e*-f]});let m=new gu;m.moveTo(-s/2,0),m.lineTo(s/2,0),m.lineTo(0,l),m.closePath();let h=K(u,new Cd(m),d,{pos:[0,.02,-c/2],cast:!1});h.material=new W({color:o,roughness:.95,side:2,envMapIntensity:.2});for(let e of[-1,1]){let t=K(u,new xd(1.45,2.1),d,{pos:[+e,1,c/2+.04],rot:[-.16,e*.62,e*.1]});t.material=new W({color:o,roughness:.95,side:2,envMapIntensity:.2})}K(u,new gl(.05,.05,c+.5,7),a.woodDark,{pos:[0,l+.02,0],rot:[Math.PI/2,0,0]});for(let e of[-1,1])for(let t of[-1,1])sy(u,new z(e*(s/2+.05),.25,c/2*t),new z(e*(s/2+.9),.03,t*(c/2+.5)),.02,.02,a.woodDark,{radial:4,cast:!1});return K(u,new wd(.11,8,6),a.emissiveWarm,{pos:[0,1.9,-.3],cast:!1}).userData.noShoot=!0,K(u,q(.8,.6,.8),a.crateDark,{pos:[.7,.32,.2],rot:[0,.3,0]}),cy(u,e.shootables),e.addCollider(t,n,s*.92,c,2,`tent`,r),u}function p2(e,t,n,r=2.2,i=1,a=16){let{mats:o}=e.mat,s=xv(i*7919+3),c=new V;e.root.add(c);let l=[o.concrete,o.concreteDark,o.barrier];for(let e=0;e<a;e++){let e=s()*Math.PI*2,i=Math.sqrt(s())*r,a=.14+s()*.26,o=.08+s()*.14,u=new U(q(a,o,.16+s()*.3),l[Math.floor(s()*l.length)]);u.position.set(t+Math.cos(e)*i,.02+o*.5,n+Math.sin(e)*i),u.rotation.set((s()-.5)*.5,s()*Math.PI,(s()-.5)*.5),u.castShadow=!1,u.receiveShadow=!0,u.userData.noShoot=!0,c.add(u)}for(let e=0;e<4;e++){let e=s()*Math.PI*2,i=Math.sqrt(s())*r*.8,a=.5+s()*.5,l=new z(t+Math.cos(e)*i,.04,n+Math.sin(e)*i),u=sy(c,l,new z(l.x+(s()-.5)*a,.04+s()*.08,l.z+(s()-.5)*a),.016,.013,o.metalRustDark,{radial:4,cast:!1});u.userData.noShoot=!0}return c}function m2(e,t,n,r,i,a={}){let{mats:o,px:s}=e.mat,{sag:c=1.5,y0:l=4.6,bulbs:u=9,seed:d=1}=a,f=xv(d*911+5),p=[];for(let e=0;e<=16;e++){let a=e/16;p.push(new z(t+(r-t)*a,l-Math.sin(Math.PI*a)*c,n+(i-n)*a))}let m=new nu(p),h=new U(new Ed(m,28,.016,4,!1),o.metalDark);h.userData.noShoot=!0,h.castShadow=!1,e.root.add(h);let g=new wd(.07,7,5),_=[0xffc070,0xffb04a,0xffd28a,0xff9a3c];for(let t=0;t<u;t++){let n=.08+t/(u-1)*.84+(f()-.5)*.02,r=m.getPoint(n),i=new U(g,new bs({color:_[t%_.length],toneMapped:!0}));i.position.set(r.x,r.y-.1,r.z),i.userData.noShoot=!0,e.root.add(i);let a=new ps(new Eo({map:s.glow,color:_[t%_.length],transparent:!0,opacity:.55,blending:2,depthWrite:!1}));a.position.set(r.x,r.y-.1,r.z),a.scale.set(.85,.85,1),e.root.add(a)}}function h2(e,t,n,r={}){let{mats:i}=e.mat,{height:a=15.5,rot:o=0}=r,s=new V;s.position.set(t,0,n),s.rotation.y=o,e.root.add(s);let c=e.mat.pbr(`brick`,{color:0xc39a70,rx:1,ry:4,normalScale:1.5,roughness:1,env:.25}),l=e.mat.pbr(`concrete`,{color:0xd2b48c,rx:1,ry:.6,roughness:1,env:.25});K(s,q(2.3,a*.62,2.3),c,{pos:[0,a*.31,0]}),K(s,q(2.6,.35,2.6),l,{pos:[0,a*.62,0],cast:!1}),K(s,new gl(1.35,1,.5,8),l,{pos:[0,a*.62+.5,0]}),K(s,new gl(1.5,1.5,.12,8),l,{pos:[0,a*.62+.78,0],cast:!1}),K(s,new gl(.72,.95,a*.3,8),c,{pos:[0,a*.62+.8+a*.15,0]}),K(s,new gl(1.15,1.15,.22,8),l,{pos:[0,a*.62+.8+a*.3+.05,0]});let u=a*.62+.8+a*.3+.16;K(s,new wd(.86,12,8,0,Math.PI*2,0,Math.PI/2),new W({color:9274472,roughness:.7,metalness:.15,envMapIntensity:.4}),{pos:[0,u,0],scale:[1,1.35,1]}),K(s,new gl(.035,.05,1.5,6),i.metalSteel,{pos:[0,u+1.75,0],cast:!1});for(let e of[.42,.52])for(let[t,n,r]of[[0,1.17,0],[1.17,0,Math.PI/2],[-1.17,0,-Math.PI/2]])K(s,new xd(.42,1),i.emissiveWarm,{pos:[t,a*e,n],rot:[0,r,0],cast:!1});return K(s,new xd(.34,1),i.emissiveWarm,{pos:[0,a*.62+2.2,.86],rot:[0,0,0],cast:!1}),s.traverse(e=>{e.isMesh&&(e.castShadow=!1,e.receiveShadow=!1,e.userData.noShoot=!0)}),s}var g2=[{id:`north`,x:0,z:-26.8,ways:[[0,-20.8],[-.4,-16.4]],weight:3},{id:`northL`,x:-2,z:-26.2,ways:[[-1,-20.8],[-1.1,-16.6]],weight:3},{id:`northR`,x:2,z:-26.4,ways:[[1.1,-20.8],[1,-16.6]],weight:3},{id:`west`,x:-15.8,z:-5.6,ways:[[-11.4,-5.6],[-9.3,-4.5]],weight:2},{id:`east`,x:15.4,z:-6,ways:[[11.4,-6],[9.4,-4.8]],weight:2},{id:`sw`,x:-13.4,z:7.25,ways:[[-10.4,7.25],[-8.6,6.3]],weight:2},{id:`se`,x:13.8,z:7.35,ways:[[10.2,7.35],[8.9,6.2]],weight:2}];function _2(e,t,n,r){return Math.atan2(n-e,r-t)}var v2=new z(-.52,.3,-.8).normalize();function y2(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function b2(e,t){let n=Math.hypot(e,t);if(n<36)return 0;let r=y2(36,130,n),i=2.6+2.2*Math.sin(e*.042+1.3)*Math.cos(t*.047-.4)+1.5*Math.sin((e-t)*.027),a=.35*Math.sin(e*.21+t*.13)*Math.cos(t*.17);return Math.max(0,r*(i+a))}async function x2(e,t){let n=new _i,r=new H(0xcf9566);n.fog=new gi(r,46,190),n.background=r.clone(),n.environment=function(e){let t=new _i,n=new wd(20,24,16),r=n.attributes.position,i=new Float32Array(r.count*3),a=new H(2902648),o=new H(0xb56c5c),s=new H(0xffc17d),c=new H(8018494),l=new H;for(let e=0;e<r.count;e++){let t=r.getY(e)/20;t>=0?t<.25?l.copy(s).lerp(o,y2(0,.25,t)):l.copy(o).lerp(a,y2(.25,.9,t)):l.copy(s).lerp(c,y2(0,.35,-t)),i[e*3]=l.r,i[e*3+1]=l.g,i[e*3+2]=l.b}n.setAttribute(`color`,new wa(i,3));let u=new U(n,new bs({vertexColors:!0,side:1}));t.add(u);let d=new U(new wd(1.6,12,8),new bs({color:0xffe0b0}));d.position.copy(v2).multiplyScalar(16),t.add(d);let f=new eg(e),p=f.fromScene(t,.04);return f.dispose(),n.dispose(),p.texture}(e),n.environmentIntensity=.5;let i=await ay(e,e=>t?.(.25+e*.45)),a=new rm(0xffb979,3.3);a.position.copy(v2).multiplyScalar(95),a.target.position.set(0,0,-2),n.add(a.target),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.camera.left=-34,a.shadow.camera.right=34,a.shadow.camera.top=38,a.shadow.camera.bottom=-34,a.shadow.camera.near=20,a.shadow.camera.far=170,a.shadow.bias=-6e-4,a.shadow.normalBias=.04,n.add(a);let o=new pp(0x9db6dc,0x9a6a44,.82);n.add(o);let s=new im(3943976,.35);n.add(s);let c=function(){let e={uTop:{value:new H(1583434)},uMid:{value:new H(8014418)},uHorizon:{value:new H(0xf2a05a)},uSunColor:{value:new H(0xffd29a)},uSunDir:{value:v2.clone()},uTime:{value:0}},t=new cf({uniforms:e,side:1,depthWrite:!1,fog:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uTop;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform float uTime;
      varying vec3 vDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0; float a = 0.5;
        for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + vec2(17.3, 9.2); a *= 0.5; }
        return v;
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uHorizon, uMid, smoothstep(-0.02, 0.22, h));
        col = mix(col, uTop, smoothstep(0.12, 0.72, h));
        float sd = max(dot(d, uSunDir), 0.0);
        col += uSunColor * (smoothstep(0.99925, 0.99978, sd) * 15.0 + pow(sd, 180.0) * 1.3 + pow(sd, 22.0) * 0.42 + pow(sd, 5.0) * 0.22);
        float haze = exp(-max(h, 0.0) * 7.0);
        col = mix(col, uHorizon, haze * 0.52);
        vec2 uv = d.xz / (max(h, 0.0) + 0.16);
        float n = fbm(uv * 1.2 + vec2(uTime * 0.006, 0.0));
        float n2 = fbm(uv * 3.1 - vec2(uTime * 0.011, 3.0));
        float clouds = smoothstep(0.5, 0.8, n * 0.72 + n2 * 0.28) * smoothstep(0.015, 0.22, h) * (1.0 - smoothstep(0.55, 0.95, h));
        vec3 cloudCol = mix(vec3(0.3, 0.22, 0.27), vec3(1.0, 0.62, 0.38), pow(sd, 2.0) * 0.85 + 0.2);
        col = mix(col, cloudCol, clouds * 0.72);
        float star = step(0.9974, hash(floor(d.xz / (abs(h) + 0.25) * 250.0)));
        col += vec3(0.8, 0.86, 1.0) * star * smoothstep(0.4, 0.85, h) * 0.5;
        gl_FragColor = vec4(col, 1.0);
      }
    `}),n=new U(new wd(420,40,24),t);return n.frustumCulled=!1,n.renderOrder=-10,n.userData.noShoot=!0,{mesh:n,uniforms:e}}();n.add(c.mesh);let l=[],u=[],d=[],f=[],p=[],m=[],h=g2;function g(e,t,n,r,i,a=`wall`,o=0){let s={x:e,z:t,w:n,d:r,h:i,type:a,rot:o,hw:n/2,hd:r/2,c:Math.cos(o),s:Math.sin(o),br:Math.hypot(n,r)/2};return l.push(s),s}let _={root:n,scene:n,mat:i,shootables:u,explosives:d,fires:f,lamps:p,animated:m,spawnPoints:h,addCollider:g,pbr:i.pbr},v=i.pbr(`sand`,{color:0xf0d9b2,rx:120,ry:120,normalScale:1.6,roughness:1,env:.16}),y=new xd(460,460,110,110);y.rotateX(-Math.PI/2);{let e=y.attributes.position;for(let t=0;t<e.count;t++)e.setY(t,b2(e.getX(t),e.getZ(t))-.02);y.computeVertexNormals()}let b=new U(y,v);b.receiveShadow=!0,b.userData.noShoot=!1,b.userData.isGround=!0,n.add(b),u.push(b);let x=i.pbr(`concrete`,{color:0xb7a188,rx:15,ry:19,normalScale:.9,roughness:1,env:.22}),S=new U(new xd(46,60),x);S.rotation.x=-Math.PI/2,S.position.set(0,.01,-2.5),S.receiveShadow=!0,n.add(S),u.push(S);let C=i.pbr(`concrete`,{color:9405556,rx:5,ry:2,normalScale:1.1,roughness:1,env:.2}),w=(e,t,r,i,a=0,o=.018,s=C)=>{let c=new U(new xd(r,i),s);return c.rotation.x=-Math.PI/2,c.rotation.z=a,c.position.set(e,o,t),c.receiveShadow=!0,n.add(c),u.push(c),c};w(0,-25.5,7.4,10,0,.02),w(-17.5,-5.6,14,3.2,0,.02),w(18,-6,14,3.2,0,.02),w(-16,7.25,13,2.7,0,.02),w(16.5,7.35,14,2.9,0,.02);{let e=xv(881),t=[[-9.6,-16,3.2],[9.2,-16.4,3],[-9.4,16.6,3.4],[9,16.3,3.2],[-15.5,-5,1.8],[15.6,-6.6,1.8],[-13.2,6.6,1.6],[13.5,7.8,1.6],[0,-20.2,2.4],[-21.8,-12,3.6],[21.5,-11,3.4],[-21.5,3,3.4],[21.5,2.5,3.4],[-20.5,16.5,3.6],[20.5,16.8,3.6]],r=new hl(1,20);t.forEach(([t,a,o],s)=>{let c=new U(r,i.sandPatchMat);c.rotation.x=-Math.PI/2,c.rotation.z=e()*Math.PI*2,c.position.set(t+(e()-.5)*1.2,.028+s*7e-4,a+(e()-.5)),c.scale.set(o*(.9+e()*.5),o*(.6+e()*.4),1),c.renderOrder=1,c.castShadow=!1,c.receiveShadow=!1,c.userData.noShoot=!0,n.add(c)})}t?.(.78),function(e){{let t=fy(e,{x:-12.4,z:-11.8,w:10.6,d:8.6,h:7.7,style:`stone`,tint:0xdcb184,band:0,damage:.26,seed:11});py(e,t,`pz`,2.9,.62,{w:1.15,h:2.35,arched:!0}),my(e,t,`pz`,2.9,3.42,`cafe`,2.9,.9,{glow:.3}),hy(e,t,`pz`,2.9,2.86,3.4,1.05,`red`),J(e,t,`pz`,-3.45,2.05,{w:.95,h:1.5,shutters:`teal`}),J(e,t,`pz`,-.75,2.05,{w:.95,h:1.5,shutters:`brown`}),gy(e,t,`pz`,2.9,4.06,3.2,.92),J(e,t,`pz`,2.9,5.12,{w:1.05,h:1.75,arched:!0,lit:!0}),J(e,t,`pz`,-3.45,5.25,{w:.95,h:1.45,shutters:`brown`}),J(e,t,`pz`,-.75,5.25,{w:.95,h:1.45,lit:!0}),_y(e,t,`pz`,-2.1,4.12),py(e,t,`px`,-2.75,.62,{w:1.1,h:2.3,style:`wood`}),J(e,t,`px`,-.4,2.05,{w:.95,h:1.5,shutters:`teal`}),J(e,t,`px`,2.45,2.05,{w:.95,h:1.5,lit:!0}),J(e,t,`px`,-2.75,5.25,{w:.95,h:1.45,shutters:`brown`}),J(e,t,`px`,-.2,5.25,{w:.95,h:1.45,shutters:`teal`}),J(e,t,`px`,2.45,5.25,{w:.95,h:1.45,shutters:`brown`}),_y(e,t,`px`,1.25,4.1),vy(e,t,{waterTank:[2.6,-1.2],antenna:[-3.4,-1.4],dish:[.2,2.4,.5,.9]})}{let t=fy(e,{x:12.6,z:-12.2,w:10.2,d:8.4,h:6.7,style:`concrete`,tint:0xd0b592,band:3.6,damage:.32,seed:12});py(e,t,`nx`,2.4,.62,{w:1.3,h:2.4,style:`metal`}),my(e,t,`nx`,2.4,3.45,`mechanic`,3,.9,{glow:.24}),hy(e,t,`nx`,2.4,2.9,3.1,.9,`blue`),J(e,t,`nx`,.3,2.15,{w:1.1,h:1.55,closed:!0}),J(e,t,`nx`,-2.65,2.15,{w:1.1,h:1.55,closed:!0}),J(e,t,`nx`,-2.8,4.98,{w:.9,h:1.3,shutters:`brown`}),J(e,t,`nx`,.2,4.98,{w:.9,h:1.3,shutters:`teal`}),J(e,t,`nx`,2.5,4.95,{w:.95,h:1.45,arched:!0,lit:!0}),_y(e,t,`nx`,-1.3,3.95),py(e,t,`pz`,.1,.62,{w:1.15,h:2.35,style:`wood`}),J(e,t,`pz`,-2.9,2.1,{w:.95,h:1.5,shutters:`teal`}),J(e,t,`pz`,2.95,2.1,{w:.95,h:1.5,lit:!0}),my(e,t,`pz`,-.9,4,`warning`,1.9,.6,{glow:.1,spots:!1}),J(e,t,`pz`,-2.8,4.98,{w:.9,h:1.35,shutters:`brown`}),J(e,t,`pz`,.1,4.98,{w:.9,h:1.35,lit:!0}),J(e,t,`pz`,3,4.98,{w:.9,h:1.35,shutters:`brown`}),_y(e,t,`pz`,1.55,3.95),vy(e,t,{waterTank:[2.9,1.9],antenna:[-3.3,1.7],dish:[-2.2,-1.9,.5,.6]})}{let t=fy(e,{x:-13.8,z:1,w:7,d:9.4,h:6.1,style:`stone`,tint:0xd8ab7e,band:0,damage:.24,seed:13});py(e,t,`px`,-1.2,.62,{w:1.15,h:2.35,style:`wood`}),my(e,t,`px`,-1.2,3.36,`pharmacy`,3.1,.9,{glow:.34}),hy(e,t,`px`,-1.2,2.86,3.4,.95,`green`),J(e,t,`px`,-3.35,2.05,{w:.9,h:1.45,shutters:`teal`}),J(e,t,`px`,.65,2.05,{w:.95,h:1.5,lit:!0}),J(e,t,`px`,2.55,2.05,{w:.9,h:1.45,shutters:`blue`}),J(e,t,`px`,-3.3,4.3,{w:.9,h:1.4,shutters:`teal`}),J(e,t,`px`,-.7,4.28,{w:.95,h:1.5,lit:!0,arched:!0}),J(e,t,`px`,1.7,4.3,{w:.9,h:1.4,shutters:`brown`}),J(e,t,`px`,3.7,4.3,{w:.7,h:1.35,closed:!1}),_y(e,t,`px`,3.6,3.35),J(e,t,`pz`,-1.6,4.3,{w:.9,h:1.4,shutters:`teal`}),J(e,t,`pz`,.7,4.3,{w:.9,h:1.4,shutters:`teal`}),my(e,t,`pz`,0,2.35,`poster`,2.3,.74,{glow:.08,spots:!1}),vy(e,t,{waterTank:[-1.6,1.4],antenna:[1.8,-2.3],dish:[1.6,2.5,.5,-.7]})}{let t=fy(e,{x:14,z:.8,w:7.2,d:9.6,h:7.3,style:`stone`,tint:0xd3b087,band:0,damage:.22,seed:14});py(e,t,`nx`,-1.5,.62,{w:1.2,h:2.4,style:`wood`}),my(e,t,`nx`,-1.5,3.4,`grocery`,3.2,.9,{glow:.3}),hy(e,t,`nx`,-1.5,2.88,3.5,1,`ochre`),J(e,t,`nx`,.55,2.05,{w:.95,h:1.5,lit:!0}),J(e,t,`nx`,2.75,2.05,{w:.9,h:1.45,shutters:`blue`}),J(e,t,`nx`,4.1,2.1,{w:.7,h:1.35}),gy(e,t,`nx`,-.9,4.22,3.3,.92),J(e,t,`nx`,-.9,4.98,{w:1,h:1.65,arched:!0,lit:!0}),J(e,t,`nx`,-3.55,4.98,{w:.9,h:1.35,shutters:`brown`}),J(e,t,`nx`,1.9,4.98,{w:.9,h:1.35,shutters:`teal`}),J(e,t,`nx`,4.05,5,{w:.72,h:1.4,arched:!0,lit:!0}),_y(e,t,`nx`,3.4,3.85),J(e,t,`pz`,-2,2.1,{w:1,h:1.5,closed:!0}),J(e,t,`pz`,1,2.1,{w:.95,h:1.5,lit:!0}),J(e,t,`pz`,-2,4.98,{w:.9,h:1.35,shutters:`brown`}),J(e,t,`pz`,1,4.98,{w:.9,h:1.35,shutters:`teal`}),vy(e,t,{waterTank:[1.9,1.8],antenna:[-2.6,2.5],dish:[-2.3,-1.6,.5,-.8]})}{let t=fy(e,{x:-13.2,z:12.8,w:8.4,d:8,h:5.7,style:`stone`,tint:0xc99c72,band:3.25,damage:.34,seed:15});py(e,t,`px`,-2.45,.62,{w:1.1,h:2.25,style:`wood`}),J(e,t,`px`,-.45,2,{w:.9,h:1.4,shutters:`teal`}),J(e,t,`px`,1.3,2,{w:1,h:1.5,lit:!0}),J(e,t,`px`,2.95,2,{w:.85,h:1.4,shutters:`brown`}),my(e,t,`px`,1.3,2.84,`warning`,1.7,.52,{glow:.08,spots:!1}),J(e,t,`px`,-2.45,4.2,{w:.9,h:1.3,shutters:`teal`}),J(e,t,`px`,.2,4.2,{w:.9,h:1.3,shutters:`brown`}),J(e,t,`px`,2.85,4.2,{w:.9,h:1.3,lit:!0}),vy(e,t,{waterTank:[1.8,1],antenna:[-2.2,-1.4]})}{let t=fy(e,{x:13.6,z:13,w:8,d:7.8,h:6.3,style:`concrete`,tint:0xd5ba98,band:0,damage:.28,seed:16});py(e,t,`nx`,2.3,.62,{w:1.1,h:2.3,style:`wood`}),hy(e,t,`nx`,2.3,2.84,2.8,.9,`blue`),J(e,t,`nx`,.4,2.05,{w:.95,h:1.5,lit:!0}),J(e,t,`nx`,-2.35,2.05,{w:.9,h:1.45,shutters:`teal`}),gy(e,t,`nx`,.3,3.72,2.9,.9),J(e,t,`nx`,.3,4.45,{w:.95,h:1.5,lit:!0,arched:!0}),J(e,t,`nx`,-2.35,4.45,{w:.9,h:1.4,shutters:`brown`}),J(e,t,`nx`,2.45,4.45,{w:.9,h:1.4,shutters:`blue`}),_y(e,t,`nx`,-.95,3.45),J(e,t,`nz`,-1.6,2.05,{w:.95,h:1.45,shutters:`brown`}),J(e,t,`nz`,1.4,2.05,{w:1,h:1.5,closed:!0}),J(e,t,`nz`,1.4,4.45,{w:.9,h:1.35,lit:!0}),vy(e,t,{waterTank:[-1.8,.9],dish:[2,-1.3,.5,2.2],antenna:[-2.6,-1.8]})}{for(let t of[{x:-24.5,z:-19.5,w:11,d:9,h:9.5,style:`concrete`,tint:0xbb9874,seed:31},{x:-15.2,z:-29,w:9.5,d:8,h:8.5,style:`stone`,tint:0xc59c70,seed:32},{x:14.8,z:-29.4,w:11,d:8.5,h:10.5,style:`concrete`,tint:0xb7936f,seed:33},{x:26,z:-18.2,w:9,d:11,h:8.8,style:`stone`,tint:0xc9a177,seed:34},{x:-25.5,z:-3.6,w:8.5,d:11,h:8,style:`stone`,tint:0xbd946b,seed:35},{x:-24.5,z:11.5,w:8,d:9.5,h:6.8,style:`concrete`,tint:0xc6a27e,seed:36},{x:26.2,z:-2.6,w:8.5,d:11.5,h:8.6,style:`stone`,tint:0xc69e75,seed:37},{x:26.6,z:12.2,w:8.5,d:10.5,h:7.4,style:`concrete`,tint:0xcca882,seed:38},{x:-13.8,z:27.4,w:11,d:8,h:8.2,style:`stone`,tint:0xc49b71,seed:39},{x:14.6,z:27.8,w:12,d:8,h:9.2,style:`concrete`,tint:0xcaa47c,seed:40}]){let n=fy(e,{...t,band:0,damage:.2,seed:t.seed,colliderPad:0}),r=t.x<-18?`px`:t.x>18?`nx`:`pz`,i=(t.seed*9301+49297)%233280,a=e=>(i*(e+1)*7.31%1+1)%1;J(e,n,r,-t.d*.26,t.h*.66,{w:.85,h:1.3,lit:a(1)>.35,shutters:a(2)>.5?`brown`:null}),J(e,n,r,t.d*.1,t.h*.66,{w:.85,h:1.3,lit:a(3)>.5,shutters:null}),J(e,n,r,t.d*.3,t.h*.34,{w:.85,h:1.3,lit:a(4)>.6,closed:a(5)>.7})}let t=fy(e,{x:.5,z:-39,w:20,d:9,h:11.5,style:`stone`,tint:0xc1986b,band:0,damage:.16,seed:45,colliderPad:0});for(let n=-4;n<=4;n++)J(e,t,`pz`,n*2,5,{w:.95,h:1.7,arched:!0,lit:n%2==0}),J(e,t,`pz`,n*2,8.6,{w:.85,h:1.4,shutters:n%3==0?`brown`:null,lit:n%3==1});py(e,t,`pz`,0,1.6,{w:2.2,h:3.2,arched:!0,style:`metal`});let n=new W({color:9142629,roughness:.62,metalness:.2,envMapIntensity:.45}),r=new U(new wd(3.4,18,10,0,Math.PI*2,0,Math.PI/2),n);r.position.set(-4.2,11.5,-39),r.scale.set(1,1.1,1),e.root.add(r);let i=new U(new gl(.05,.09,2,6),e.mat.metalSteel);i.position.set(-4.2,15.5,-39),e.root.add(i),h2(e,7.2,-36.4,{height:18,rot:.2}),h2(e,-25,-33,{height:15,rot:.6})}l2(e,0,-21.2,{w:25,h:5.3,d:1.15,gap:5.2,rot:0,sign:`checkpoint`,seed:5,glow:.6,towers:!0,doorOpen:!0}),l2(e,0,21,{w:25,h:4.7,d:1.1,gap:7.5,rot:Math.PI,sign:`checkpoint`,seed:3,glow:.48,towers:!0,doorOpen:!1}),yy(e,3,.4,-.5),by(e,-5.5,-11.3,.08),xy(e,7.1,-11.3,-.52),wy(e,-2.9,14.75,.07,4,2,{seed:4,ragged:!0}),wy(e,2.8,14.85,-.06,4,2,{seed:5,ragged:!0}),e2(e,-5.1,13.9,.35),e2(e,5.3,13.6,-.2),Ey(e,-6.2,14.3,{size:.95,rot:.25,stack:2,stencil:`unit`,seed:21}),Ey(e,6.6,14.1,{size:.9,rot:-.3,stack:1,dark:!0,seed:22}),s2(e,-7.7,13.2,.4,3),wy(e,-4.2,-.7,.5,4,2,{seed:6,ragged:!0}),wy(e,4.9,-5.1,-.32,3,2,{seed:7}),wy(e,-.9,8.7,.05,4,2,{seed:8,ragged:!0}),wy(e,-5.9,9.7,1.15,3,2,{seed:9}),t2(e,-3.1,3.3,.28),t2(e,.9,-4.7,-.32),t2(e,5.7,7.7,.95,{dark:!0}),t2(e,-7.3,11,1.25),Ey(e,5.7,3.5,{size:1,rot:.25,stack:2,stencil:`ammo`,seed:23}),Ey(e,6.75,3.55,{size:.8,rot:-.3,dark:!0,seed:24}),Ey(e,-6.3,-6.9,{size:1.05,rot:.1,stack:1,stencil:`cargo`,seed:25}),Ey(e,1.9,10.9,{size:.9,rot:.55,dark:!0,seed:26}),e2(e,2.65,11.35,1.4),o2(e,-8.55,2.35,Math.PI/2,{matKey:`red`,seed:2,goods:`produce`}),o2(e,8.6,3.45,-Math.PI/2,{matKey:`green`,seed:3,goods:`jars`}),Ty(e,-2.55,-8.8,{explosive:!0,rot:.2}),Ty(e,6.65,1.55,{explosive:!0,rot:.8}),Ty(e,-6.55,4.35,{explosive:!0,rot:.4}),Ty(e,4.25,10.35,{explosive:!0,rot:.1}),Ty(e,-5.9,7.45,{explosive:!0,rot:.7}),Ty(e,-8.45,.05,{tone:`rust`,rot:.3}),Ty(e,-7.78,.12,{tone:`blue`,rot:1.1}),Ty(e,-8.95,5.15,{tone:`olive`,rot:.2,fire:!0}),Ty(e,6.35,16.2,{tone:`rust`,rot:.5,fire:!0}),Ty(e,8.95,4.25,{tone:`blue`,rot:.7}),s2(e,8.85,12.45,.2,3),s2(e,2.6,6,1.1,2),p2(e,-1.4,-11.8,2,2,16),p2(e,5.1,5.2,2.2,3,14),p2(e,-7,11.4,1.9,4,14),p2(e,8.2,-4.3,2,5,12),p2(e,-8.4,-5.5,1.2,6,8),p2(e,.4,16.3,2.6,7,14),d2(e,-9.6,18.9,.12,{h:5}),d2(e,9.6,18.9,-.14,{h:5}),f2(e,-14.6,19.6,.15,{w:4.2,len:3.4,h:2.55}),f2(e,14.9,19.5,-.15,{w:4,len:3.2,h:2.45,color:6972488}),Ey(e,12.6,18.8,{size:.95,rot:.3,stack:2,stencil:`ammo`,seed:27}),Ey(e,13.7,18.5,{size:.85,rot:-.2,dark:!0,seed:28}),Ey(e,-11.6,19,{size:.9,rot:.4,stack:1,stencil:`unit`,seed:29}),u2(e,-4.9,19.2,{height:5.8,color:3103297,rot:-.55,emblem:!0}),u2(e,4.9,19.2,{height:5.8,color:9058858,rot:.6}),u2(e,-4.7,-19.3,{height:5.6,color:3103297,rot:.5,emblem:!0}),u2(e,4.7,-19.3,{height:5.6,color:0x9a7c4c,rot:-.55}),i2(e,-8.8,9.2,{height:6.9,seed:1,lean:.9}),i2(e,8.7,9.6,{height:7.3,seed:2,lean:.7}),i2(e,-8.7,-2.7,{height:6.3,seed:3,lean:.8}),i2(e,8.9,-1.6,{height:6.7,seed:4,lean:1}),i2(e,-6.4,17.5,{height:7.5,seed:5,lean:.9}),i2(e,6.4,17.6,{height:7.1,seed:6,lean:.8}),i2(e,-20.5,-13.5,{height:8,seed:7,lean:1.2}),i2(e,20.2,-12.6,{height:8.4,seed:8,lean:1.1}),i2(e,-19.8,5.2,{height:7.8,seed:9,lean:1}),i2(e,19.9,5.8,{height:7.4,seed:10,lean:.9}),i2(e,-17.5,-22.8,{height:7,seed:11,lean:1}),i2(e,18,-23.2,{height:7.6,seed:12,lean:1}),a2(e,-7.55,9.55,_2(-7.55,9.55,-2,4.5),{light:!0}),a2(e,8.85,8.75,_2(8.85,8.75,2.5,3.5),{light:!0}),a2(e,-2.95,-17.6,_2(-2.95,-17.6,0,-12),{light:!1}),a2(e,4.2,17.2,_2(4.2,17.2,0,11),{light:!1}),m2(e,-7.1,-8.15,7.3,-8.3,{y0:5.3,sag:1.25,bulbs:12,seed:1}),m2(e,-10.3,2,10.4,1.4,{y0:4.75,sag:1.55,bulbs:15,seed:2}),m2(e,-9,10.5,9.6,10.7,{y0:4.6,sag:1.35,bulbs:12,seed:3}),e.spawnPoints=g2}(_),t?.(.9);{let e=new W({color:0x9a7657,roughness:1,metalness:0,flatShading:!0,envMapIntensity:.15});for(let[t,r,i,a,o]of[[-130,-160,42,34,1.7],[150,-150,36,28,1.4],[-190,-30,38,24,1.5],[190,20,46,30,1.4],[-150,140,40,22,1.5],[140,160,34,20,1.3]]){let s=new U(new gl(i*.7*o,i*o,a,9,3),e);s.position.set(t,a/2-3,r),s.userData.noShoot=!0,s.castShadow=!1,s.receiveShadow=!1,s.frustumCulled=!1,n.add(s)}let t=new yl(1,0),r=xv(4421);for(let i=0;i<16;i++){let i=r()*Math.PI*2,a=27+r()*11,o=Math.cos(i)*a,s=Math.sin(i)*a,c=.5+r()*1.3,l=new U(t,e);l.position.set(o,b2(o,s)+c*.35,s),l.scale.set(c*(1+r()),c*(.6+r()*.5),c*(1+r())),l.rotation.set(r()*3,r()*3,r()*3),l.castShadow=!0,l.receiveShadow=!0,l.userData.noShoot=!0,n.add(l)}}let T=new ho,E=new Float32Array(1260),D=[];{let e=xv(7781);for(let t=0;t<420;t++)E[t*3]=(e()-.5)*46,E[t*3+1]=.3+e()*6.5,E[t*3+2]=-24+e()*46,D.push({vx:.25+e()*.5,vy:(e()-.5)*.1,ph:e()*20,amp:.25+e()*.5})}T.setAttribute(`position`,new wa(E,3));let O=new nl({map:i.px.glow,color:0xffd9a8,size:.13,transparent:!0,opacity:.55,depthWrite:!1,blending:2,sizeAttenuation:!0,fog:!0}),ee=new sl(T,O);ee.frustumCulled=!1,n.add(ee);let k=[{x:-27,y:13,z:-36,size:7.5,acc:0,rate:.3},{x:31,y:11,z:-27,size:8.5,acc:.1,rate:.34},{x:23,y:8,z:33,size:6,acc:.2,rate:.36}];function te(e,t,n){c.uniforms.uTime.value=t;let r=te.camera;r&&c.mesh.position.copy(r.position);for(let n of m)n(t,e);for(let e of p)e.light.intensity=e.base*(.9+.07*Math.sin(t*9+e.phase)+.05*Math.sin(t*23+e.phase*2));let i=T.attributes.position.array;for(let n=0;n<420;n++){let r=D[n];i[n*3]+=(r.vx+Math.sin(t*.5+r.ph)*.25)*e,i[n*3+1]+=(r.vy+Math.sin(t*.7+r.ph)*.12*r.amp)*e,i[n*3+2]+=(.12+Math.cos(t*.4+r.ph)*.22)*e,i[n*3]>23&&(i[n*3]=-23),i[n*3+2]>22&&(i[n*3+2]=-26),i[n*3+1]>7&&(i[n*3+1]=.25),i[n*3+1]<.15&&(i[n*3+1]=6.5)}if(T.attributes.position.needsUpdate=!0,n){for(let t of f)t.acc=(t.acc||0)+e,t.acc>.085&&(t.acc=0,n.firePuff(t.x,t.y,t.z,t.size||1)),t.smAcc=(t.smAcc||0)+e,t.smAcc>.42&&(t.smAcc=0,n.ambientSmoke(t.x,t.y+.9,t.z,.75,3814189,.42,1.1));for(let t of k)t.acc+=e,t.acc>t.rate&&(t.acc=0,n.ambientSmoke(t.x+(Math.random()-.5)*3,t.y+Math.random()*1.5,t.z+(Math.random()-.5)*3,t.size,4865332,.4,2.2,1.4))}}return{scene:n,sun:a,hemi:o,amb:s,sky:c,ground:b,dust:ee,mat:i,colliders:l,shootables:u,explosives:d,fires:f,lamps:p,animated:m,spawnPoints:h,bounds:{minX:-10.3,maxX:10.3,minZ:-15.6,maxZ:16.1},smokeColumns:k,resolveCircle:function(e,t){for(let n=0;n<2;n++)for(let n=0;n<l.length;n++){let r=l[n],i=e.x-r.x,a=e.z-r.z,o=r.br+t+.2;if(i>o||i<-o||a>o||a<-o)continue;let s=i*r.c-a*r.s,c=i*r.s+a*r.c,u=Math.max(-r.hw,Math.min(r.hw,s)),d=Math.max(-r.hd,Math.min(r.hd,c)),f=s-u,p=c-d,m=f*f+p*p;if(!(m>=t*t)){if(m>1e-8){let e=Math.sqrt(m),n=t-e;s+=f/e*n,c+=p/e*n}else r.hw-Math.abs(s)<r.hd-Math.abs(c)?s=(s<0?-1:1)*(r.hw+t):c=(c<0?-1:1)*(r.hd+t);e.x=r.x+s*r.c+c*r.s,e.z=r.z-s*r.s+c*r.c}}return e},lineBlocked:function(e,t,n,r,i,a){let o=r-e,s=a-n;for(let r=0;r<l.length;r++){let a=l[r];if(a.h<.55)continue;let c=e-a.x,u=n-a.z,d=c*a.c-u*a.s,f=c*a.s+u*a.c,p=o*a.c-s*a.s,m=o*a.s+s*a.c,h=0,g=1;if(Math.abs(p)<1e-8){if(d<-a.hw||d>a.hw)continue}else{let e=(-a.hw-d)/p,t=(a.hw-d)/p;if(e>t){let n=e;e=t,t=n}if(e>h&&(h=e),t<g&&(g=t),h>g)continue}if(Math.abs(m)<1e-8){if(f<-a.hd||f>a.hd)continue}else{let e=(-a.hd-f)/m,t=(a.hd-f)/m;if(e>t){let n=e;e=t,t=n}if(e>h&&(h=e),t<g&&(g=t),h>g)continue}if(t+(i-t)*h<a.h+.02)return!0}return!1},update:te,applyQuality:function(e){let t=e===`high`,n=e===`low`;a.castShadow=!n;let r=t?2048:1024;a.shadow.mapSize.x!==r&&(a.shadow.mapSize.set(r,r),a.shadow.map&&(a.shadow.map.dispose(),a.shadow.map=null)),O.size=n?.1:.13,T.setDrawRange(0,n?200:420)},addCollider:g,SUN_DIR:v2,fires:f}}var S2=(e,t,n)=>Math.max(t,Math.min(n,e)),C2=4.75,w2=7.15,T2=2.55,E2=16.5,e4=5.65,t4=1.68,n4=class{constructor(e,t,n,r={}){this.camera=e,this.world=t,this.audio=n,this.hooks=r,this.camera.rotation.order=`YXZ`,this.pos=new z(0,0,15.16),this.vel=new z,this.yaw=0,this.pitch=0,this.punchPitch=0,this.punchYaw=0,this.radius=.42,this.onGround=!0,this.crouching=!1,this.crouchT=0,this.sprinting=!1,this.speed2D=0,this.adsFactor=0,this.alive=!0,this.health=100,this.maxHealth=100,this.timeSinceDamage=99,this.regening=!1,this.hbTimer=.5,this.deadT=0,this.stepDist=0,this.bobPhase=0,this.bobAmp=0,this.bobX=0,this.bobY=0,this.landDip=0,this.shake=0,this.time=0,this.lookDX=0,this.lookDY=0,this.swayX=0,this.swayY=0,this.recoilKickPitch=0,this.sensitivity=1,this.bobActive=!0}reset(){this.pos.set(0,0,15.16),this.vel.set(0,0,0),this.yaw=0,this.pitch=-.015,this.punchPitch=0,this.punchYaw=0,this.onGround=!0,this.crouching=!1,this.crouchT=0,this.sprinting=!1,this.speed2D=0,this.adsFactor=0,this.alive=!0,this.health=100,this.timeSinceDamage=99,this.regening=!1,this.deadT=0,this.stepDist=0,this.bobPhase=0,this.bobAmp=0,this.bobX=0,this.bobY=0,this.landDip=0,this.shake=0,this.lookDX=0,this.lookDY=0,this.swayX=0,this.swayY=0,this.camera.fov=74,this.camera.updateProjectionMatrix(),this.syncCamera()}look(e,t,n=1){if(!this.alive)return;let r=.00215*n;this.yaw-=e*r,this.pitch=S2(this.pitch-t*r,-1.32,1.32),this.lookDX+=e,this.lookDY+=t}turn(e,t){this.alive&&(this.yaw+=e,this.pitch=S2(this.pitch+t,-1.32,1.32))}addRecoil(e,t){this.punchPitch+=e,this.punchYaw+=t,this.recoilKickPitch=Math.min(.5,this.recoilKickPitch+e)}addShake(e){this.shake=Math.min(1.2,Math.max(this.shake,e))}heal(e){this.alive&&(this.health=Math.min(this.maxHealth,this.health+e))}damage(e,t=null,n=null){if(!this.alive)return!1;let r=e*(this.crouching?.86:1);return this.health=Math.max(0,this.health-r),this.timeSinceDamage=0,this.addShake(Math.min(.6,.18+r*.016)),this.audio.hurt(),this.hooks.onDamage?.(r,t,n),this.health<=0&&(this.alive=!1,this.deadT=0,this.hooks.onDeath?.()),!0}update(e,t,n=0){if(this.time+=e,this.adsFactor=n,!this.alive){this.deadT+=e,this.vel.set(0,0,0),this.syncCamera();return}let r=Math.min(1,e*11);this.swayX+=(S2(this.lookDX,-50,50)*-.0011-this.swayX)*r,this.swayY+=(S2(this.lookDY,-50,50)*-9e-4-this.swayY)*r,this.lookDX=0,this.lookDY=0;let i=!!t.crouch;i!==this.crouching&&(this.crouching=i,this.onGround&&(this.audio.footstep(!1),this.hooks.onStanceChange?.(this.crouching))),this.crouchT+=(+!!this.crouching-this.crouchT)*Math.min(1,e*10);let a=t.moveX||0,o=t.moveZ||0,s=Math.hypot(a,o);s>1&&(a/=s,o/=s);let c=!!t.sprint&&o>.3&&!this.crouching&&n<.3&&this.onGround;this.sprinting=c;let l=C2;this.crouching?l=T2:c&&(l=w2),n>.01&&(l*=1-.4*n);let u=-Math.sin(this.yaw),d=-Math.cos(this.yaw),f=Math.cos(this.yaw),p=-Math.sin(this.yaw),m=(u*o+f*a)*l,h=(d*o+p*a)*l,g=this.onGround?s>.05?11.5:14:2.6,_=1-Math.exp(-g*e);this.vel.x+=(m-this.vel.x)*_,this.vel.z+=(h-this.vel.z)*_,t.jump&&this.onGround&&(this.vel.y=e4,this.onGround=!1,this.landDip=0),this.vel.y-=E2*e,this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.world.resolveCircle(this.pos,this.radius);let v=this.world.bounds;this.pos.x=S2(this.pos.x,v.minX,v.maxX),this.pos.z=S2(this.pos.z,v.minZ,v.maxZ),this.pos.y+=this.vel.y*e,this.pos.y<=0?(!this.onGround&&this.vel.y<-2.5&&(this.audio.land(),this.landDip=Math.min(.15,-this.vel.y*.015),this.addShake(Math.min(.22,-this.vel.y*.02))),this.pos.y=0,this.vel.y=0,this.onGround=!0):this.onGround=!1,this.landDip*=Math.exp(-9*e);let y=Math.hypot(this.vel.x,this.vel.z);if(this.speed2D=y,this.onGround&&y>.6){this.stepDist+=y*e;let t=c?2.35:this.crouching?1.85:1.72;this.stepDist>t&&(this.stepDist=0,this.audio.footstep(c)),this.bobPhase+=e*(c?11.6:8.7)*Math.min(1.25,y/4.4)}else this.stepDist=Math.min(this.stepDist,1.2);let b=(this.onGround&&y>.45?c?1.35:1:0)*(1-.78*n)*(this.crouching?.35:1);this.bobAmp+=(b-this.bobAmp)*Math.min(1,e*8),this.bobX=Math.cos(this.bobPhase)*.021*this.bobAmp,this.bobY=Math.sin(this.bobPhase*2)*.017*this.bobAmp,Math.min(1,e*8),this.punchPitch+=(0-this.punchPitch)*(1-Math.exp(-7.5*e)),this.punchYaw+=(0-this.punchYaw)*(1-Math.exp(-8.5*e)),this.recoilKickPitch*=Math.exp(-9*e),this.shake*=Math.exp(-6.5*e),this.shake<.001&&(this.shake=0),this.timeSinceDamage+=e,this.regening=!1,this.timeSinceDamage>4.6&&this.health<this.maxHealth&&(this.health=Math.min(this.maxHealth,this.health+8.5*e),this.regening=!0),this.health<34?(this.hbTimer-=e,this.hbTimer<=0&&(this.hbTimer=1.05,this.audio.heartbeat())):this.hbTimer=.35,this.syncCamera()}syncCamera(){let e=this.camera,t=t4+-.5999999999999999*this.crouchT,n=this.pos.x+this.bobX,r=this.pos.y+t-this.landDip+this.bobY,i=this.pos.z,a=0,o=this.pitch+this.punchPitch+this.swayY*.35,s=this.yaw+this.punchYaw+this.swayX*.35;if(!this.alive){let e=this.deadT,t=Math.min(1,e/.55);r-=t*1.05,a=t*.75,o-=t*.55}if(this.shake>0){let e=this.time,t=this.shake;n+=Math.sin(e*51.3)*.02*t,r+=Math.sin(e*43.7+1.2)*.018*t,o+=Math.sin(e*39.1+.4)*.018*t,s+=Math.sin(e*47.6)*.016*t,a+=Math.sin(e*33.3)*.03*t}let c=Math.cos(this.yaw),l=-Math.sin(this.yaw),u=this.vel.x*c+this.vel.z*l;a+=-u*.0045*(1-this.adsFactor*.6),e.position.set(n,r,i),e.rotation.set(o,s,a)}forwardVector(e=new z){return e.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}rightVector(e=new z){return e.set(Math.cos(this.yaw),0,-Math.sin(this.yaw))}},r4=74,i4=e=>(e=Math.min(1,Math.max(0,e)))*e*(3-2*e),a4={rifle:{id:`rifle`,nameAr:`M4A1 — صقر`,nameEn:`M4A1 SOC · 5.56`,short:`M4A1`,modeAr:`تلقائي`,auto:!0,fireRate:.092,magSize:30,reserveStart:150,maxReserve:270,reloadTime:1.85,damage:27,headMult:2.25,spreadHip:1.5,spreadAds:.26,spreadMove:1.15,bloomPerShot:.25,bloomMax:1.85,recoilPitch:.0105,recoilYaw:.0052,adsFov:50,adsTime:.17,range:190,audioKind:`rifle`,vmHip:[.185,-.2,-.36],vmAds:[0,0,-.305],vmRotHip:[.015,.075,.02],vmScale:.95,flashSize:.32,reticleScale:.15,muzzleWorld:[.62,.13,.115]},pistol:{id:`pistol`,nameAr:`P9 — عقرب`,nameEn:`P9 TACTICAL · 9MM`,short:`P9`,modeAr:`نصف تلقائي`,auto:!1,fireRate:.155,magSize:15,reserveStart:60,maxReserve:120,reloadTime:1.35,damage:37,headMult:2.3,spreadHip:1.1,spreadAds:.22,spreadMove:.9,bloomPerShot:.55,bloomMax:2.4,recoilPitch:.019,recoilYaw:.0062,adsFov:63,adsTime:.13,range:110,audioKind:`pistol`,vmHip:[.165,-.17,-.42],vmAds:[0,-.004,-.345],vmRotHip:[.01,.05,.01],vmScale:1,flashSize:.2,reticleScale:.08,muzzleWorld:[.42,.12,.11]}};function o4(e,t,n,r,i,a,o,s,c=0,l=0,u=0){let d=new U(new ml(t,n,r),i);return d.position.set(a,o,s),d.rotation.set(c,l,u),e.add(d),d}function s4(e,t,n,r,i,a,o,s,c=0,l=0,u=0,d=12){let f=new U(new gl(t,n,r,d),i);return f.position.set(a,o,s),f.rotation.set(c,l,u),e.add(f),f}var c4=new z,l4=new z,u4=new z,d4=new z(0,1,0);function f4(e,t,n,r,i,a=10){c4.set(t[0],t[1],t[2]),l4.set(n[0],n[1],n[2]),u4.subVectors(l4,c4);let o=u4.length(),s=new U(new gl(r*.86,r,o,a),i);return s.position.copy(c4).addScaledVector(u4,.5),s.quaternion.setFromUnitVectors(d4,u4.normalize()),e.add(s),s}var p4=class{constructor(e,t,n){this.pxRef=t,this.scene=new _i,this.scene.environment=n,this.scene.environmentIntensity=.55,this.camera=new Tp(r4,1,.01,8);let r=new pp(0xffe2c4,4601387,1.25);this.scene.add(r);let i=new rm(0xffb377,2.35);i.position.set(-1.4,1.8,.9),this.scene.add(i);let a=new rm(9286399,.7);a.position.set(1.6,.5,-1.2),this.scene.add(a),this.scene.add(new im(4207660,.55)),this.m={metal:new W({color:2237738,metalness:.86,roughness:.36}),metalDark:new W({color:1052947,metalness:.78,roughness:.46}),polymer:new W({color:2500130,metalness:.12,roughness:.82}),tan:new W({color:0x9a8863,metalness:.08,roughness:.84}),accent:new W({color:0xc78f45,metalness:.8,roughness:.34}),glove:new W({color:3814185,metalness:.05,roughness:.92}),sleeve:new W({color:5133376,metalness:.02,roughness:.95}),lens:new W({color:1181702,metalness:.4,roughness:.15,transparent:!0,opacity:.55})},this.root=new V,this.scene.add(this.root),this.rifle=this.buildRifle(),this.rifle.position.set(0,0,0),this.rifle.scale.setScalar(a4.rifle.vmScale),this.root.add(this.rifle),this.pistol=this.buildPistol(),this.pistol.scale.setScalar(a4.pistol.vmScale),this.pistol.visible=!1,this.root.add(this.pistol);let o=new Eo({map:t.muzzleA,color:0xffffff,transparent:!0,blending:2,depthWrite:!1,opacity:0});this.flashSprite=new ps(o),this.flashSprite.visible=!1,this.flashSprite.renderOrder=5,this.rifle.add(this.flashSprite);let s=[0,-.085,-.72];this.flashSprite.position.set(s[0],s[1],s[2]),this.reticle=new U(new xd(1,1),new bs({map:t.reticle,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.reticle.position.set(0,0,-.6),this.reticle.renderOrder=999,this.reticle.visible=!1,this.camera.add(this.reticle),this.scene.add(this.camera),this.weaponId=`rifle`,this.kick=0,this.flashTimer=0,this.reloadProgress=-1,this.switchLower=0,this.grenadeAnim=0,this.adsEase=0,this.time=0,this.curPos=new z(...a4.rifle.vmHip),this.curRot=new z(...a4.rifle.vmRotHip)}buildRifle(){let e=new V,t=this.m;o4(e,.056,.07,.3,t.metal,0,-.076,-.02),o4(e,.05,.055,.2,t.metalDark,0,-.126,.015),o4(e,.018,.02,.11,t.metal,.034,-.06,-.01),o4(e,.01,.014,.05,t.accent,.036,-.1,.03),o4(e,.054,.064,.3,t.polymer,0,-.083,-.315);for(let n=0;n<4;n++)o4(e,.058,.01,.045,t.metalDark,0,-.083,-.22-n*.062);o4(e,.036,.012,.37,t.metalDark,0,-.048,-.25);for(let n=0;n<9;n++)o4(e,.04,.007,.022,t.metal,0,-.041,-.1-n*.038);s4(e,.011,.011,.2,t.metalDark,0,-.085,-.555,Math.PI/2),s4(e,.019,.019,.075,t.metal,0,-.085,-.675,Math.PI/2,0,0,10);for(let n=0;n<3;n++)o4(e,.04,.009,.012,t.metalDark,0,-.074,-.655-n*.018);return s4(e,.017,.017,.17,t.metalDark,0,-.095,.2,Math.PI/2),o4(e,.046,.115,.18,t.polymer,0,-.128,.32),o4(e,.052,.14,.028,t.polymer,0,-.138,.42),o4(e,.042,.02,.2,t.metalDark,0,-.062,.26),o4(e,.044,.13,.056,t.polymer,0,-.2,.075,-.3),o4(e,.008,.05,.05,t.metalDark,0,-.165,.012),o4(e,.012,.034,.013,t.accent,0,-.155,.012,.25),this.rifleMag=new V,e.add(this.rifleMag),o4(this.rifleMag,.032,.12,.066,t.tan,0,-.225,-.04,-.16),o4(this.rifleMag,.032,.09,.062,t.tan,0,-.32,-.058,-.42),o4(this.rifleMag,.034,.018,.07,t.metalDark,0,-.365,-.075,-.42),s4(e,.016,.019,.11,t.polymer,0,-.155,-.3,.15),o4(e,.052,.022,.095,t.metalDark,0,-.036,-.02),o4(e,.009,.07,.062,t.metal,-.034,.006,-.035),o4(e,.009,.07,.062,t.metal,.034,.006,-.035),o4(e,.077,.01,.062,t.metal,0,.045,-.035),o4(e,.055,.004,.004,t.accent,0,-.024,-.062),o4(e,.066,.044,.002,t.lens,0,.008,-.012),o4(e,.03,.012,.03,t.metalDark,0,-.014,.13),o4(e,.062,.08,.08,t.glove,.008,-.205,.085,-.28),o4(e,.052,.024,.07,t.glove,-.016,-.172,.035,-.2),f4(e,[.02,-.245,.125],[.18,-.43,.54],.048,t.sleeve),o4(e,.064,.064,.095,t.glove,-.026,-.132,-.3,.08,0,.28),o4(e,.052,.03,.08,t.glove,.012,-.106,-.3,0,0,-.32),f4(e,[-.06,-.165,-.265],[-.27,-.41,.18],.05,t.sleeve),e}buildPistol(){let e=new V,t=this.m;o4(e,.036,.048,.215,t.metal,0,-.028,-.035);for(let n=0;n<5;n++)o4(e,.038,.034,.006,t.metalDark,0,-.03,.032+n*.011);return o4(e,.007,.013,.014,t.metalDark,.011,.002,.06),o4(e,.007,.013,.014,t.metalDark,-.011,.002,.06),o4(e,.008,.012,.02,t.accent,0,.001,-.13),s4(e,.011,.011,.034,t.metalDark,0,-.028,-.152,Math.PI/2),o4(e,.034,.036,.17,t.polymer,0,-.067,-.02),o4(e,.03,.02,.085,t.metalDark,0,-.086,-.092),o4(e,.037,.14,.065,t.polymer,0,-.15,.055,-.22),o4(e,.04,.1,.04,t.tan,0,-.15,.064,-.22),o4(e,.043,.018,.076,t.metalDark,0,-.216,.09,-.22),o4(e,.008,.045,.07,t.metalDark,0,-.11,.008),o4(e,.012,.034,.012,t.accent,0,-.1,.022,.3),o4(e,.066,.11,.088,t.glove,.015,-.15,.068,-.22),o4(e,.05,.05,.07,t.glove,-.024,-.132,.03,-.1,.2,.2),f4(e,[.03,-.2,.105],[.21,-.41,.5],.048,t.sleeve),f4(e,[-.045,-.16,.03],[-.25,-.41,.4],.047,t.sleeve),e}setWeapon(e){this.weaponId=e,this.rifle.visible=e===`rifle`,this.pistol.visible=e===`pistol`,(e===`rifle`?this.rifle:this.pistol).add(this.flashSprite),this.flashSprite.position.set(0,e===`rifle`?-.085:-.028,e===`rifle`?-.725:-.175)}flash(e){let t=a4[e];this.flashTimer=.055,this.flashSprite.material.map=Math.random()<.5?this.pxRef.muzzleA:this.pxRef.muzzleB,this.flashSprite.material.rotation=Math.random()*Math.PI*2;let n=t.flashSize*(.85+Math.random()*.45);this.flashSprite.scale.set(n,n,1),this.flashSprite.visible=!0,this.flashSprite.material.opacity=1}update(e,t){let{def:n,adsT:r,player:i,reloading:a,reloadProgress:o,switchLower:s,grenadeAnim:c,onSwitch:l}=t;this.pxRef||=t.px,this.time+=e,l&&this.setWeapon(n.id),this.kick*=Math.exp(-13*e),this.kick<.002&&(this.kick=0),this.flashTimer>0&&(this.flashTimer-=e,this.flashTimer<=0?this.flashSprite.visible=!1:this.flashSprite.material.opacity=Math.min(1,this.flashTimer/.055+.2)),this.grenadeAnim+=((c||0)-this.grenadeAnim)*Math.min(1,e*10),this.reloadProgress=a?o:-1,this.switchLower=s,this.adsEase=i4(r);let u=this.adsEase,d=n.vmHip,f=n.vmAds,p=i.bobAmp,m=Math.sin(i.bobPhase)*.012*p,h=Math.abs(Math.cos(i.bobPhase))*-.012*p,g=d[0]+(f[0]-d[0])*u+m+i.swayX*.35,_=d[1]+(f[1]-d[1])*u+h+i.swayY*.28,v=d[2]+(f[2]-d[2])*u,y=n.vmRotHip[0]*(1-u)+i.swayY*.5,b=n.vmRotHip[1]*(1-u)+i.swayX*.8,x=n.vmRotHip[2]*(1-u)+i.swayX*.5+m*1.4;if(v+=.05*this.kick*(1-.45*u),_+=.008*this.kick,y+=.07*this.kick*(1-.55*u),x+=.025*this.kick*(Math.random()-.5),this.reloadProgress>=0&&this.reloadProgress<=1){let e=this.reloadProgress,t=Math.sin(Math.PI*Math.min(1,e*1.02));if(_-=.14*t,v+=.05*t,y-=.36*t,x+=.42*t,b+=.12*t,this.rifleMag){let t=Math.min(1,Math.max(0,(e-.1)/.48)),n=e>.1&&e<.6?Math.sin(t*Math.PI):0;this.rifleMag.position.y=-n*.24,this.rifleMag.position.z=-n*.06,this.rifleMag.visible=!(e>.3&&e<.46)}}else this.rifleMag&&(this.rifleMag.position.set(0,0,0),this.rifleMag.visible=!0);if(_-=.34*s,y-=.55*s,x+=.12*s,this.grenadeAnim>.01){let e=Math.sin(Math.PI*Math.min(1,this.grenadeAnim));_-=.1*e,x-=.3*e,y-=.15*e}this.root.position.set(g,_,v),this.root.rotation.set(y,b,x);let S=i4((r-.35)/.65)*(a?.2:1);this.reticle.visible=S>.01,this.reticle.material.opacity=S*.95;let C=n.reticleScale;this.reticle.scale.set(C,C,1)}},m4=class{constructor({camera:e,player:t,audio:n,mat:r,env:i,hooks:a={}}){this.camera=e,this.player=t,this.audio=n,this.hooks=a,this.vm=new p4(r,r.px,i),this.vm.pxRef=r.px,this.ammo={},this.id=`rifle`,this.phase=`ready`;for(let e of Object.keys(a4))this.ammo[e]={mag:a4[e].magSize,reserve:a4[e].reserveStart};this.grenades=2,this.maxGrenades=3,this.reset()}get def(){return a4[this.id]}get curAmmo(){return this.ammo[this.id]}reset(){for(let e of Object.keys(a4))this.ammo[e].mag=a4[e].magSize,this.ammo[e].reserve=a4[e].reserveStart;this.grenades=2,this.id=`rifle`,this.phase=`ready`,this.fireCooldown=0,this.reloadT=0,this.reloadDur=1,this.reloadStage=0,this.reloadTransferred=!1,this.switchT=0,this.switchTarget=null,this.switchSwapped=!1,this.switchLower=0,this.triggerLatched=!1,this.emptyTimer=0,this.bloom=0,this.lastShotT=-10,this.adsT=0,this.adsFov=r4,this.grenadeCooldown=0,this.grenadeAnim=0,this.viewKick=0,this.spreadDeg=1.5,this.time=0,this.vm.setWeapon(`rifle`),this.hooks.onWeaponSwitch?.(this.def),this.hooks.onAmmoChange?.()}startReload(){if(this.phase!==`ready`)return!1;let e=this.curAmmo;return e.mag>=this.def.magSize||e.reserve<=0?!1:(this.phase=`reloading`,this.reloadT=0,this.reloadDur=this.def.reloadTime,this.reloadStage=0,this.reloadTransferred=!1,this.audio.reload(`start`),!0)}switchWeapon(e){return!a4[e]||e===this.id||this.phase===`switching`?!1:(this.phase=`switching`,this.switchT=0,this.switchTarget=e,this.switchSwapped=!1,this.reloadT=0,this.audio.weaponSwitch(),!0)}tryGrenade(){if(this.grenades<=0||this.grenadeCooldown>0||this.phase===`switching`)return!1;this.grenades--,this.grenadeCooldown=.85,this.grenadeAnim=1;let e=this.camera.position.clone(),t=this.camera.getWorldDirection(new z);return t.y+=.17,t.normalize(),this.audio.grenadeThrow(),this.hooks.onThrowGrenade?.(e,t),this.hooks.onAmmoChange?.(),!0}addAmmo(e,t){let n=!1,r=this.ammo.rifle,i=this.ammo.pistol;return e>0&&r.reserve<a4.rifle.maxReserve&&(r.reserve=Math.min(a4.rifle.maxReserve,r.reserve+e),n=!0),t>0&&i.reserve<a4.pistol.maxReserve&&(i.reserve=Math.min(a4.pistol.maxReserve,i.reserve+t),n=!0),n&&this.hooks.onAmmoChange?.(),n}addGrenade(){return this.grenades>=this.maxGrenades?!1:(this.grenades++,this.hooks.onAmmoChange?.(),!0)}computeSpread(){let e=this.def,t=Math.min(1.4,this.player.speed2D/4.75),n=e.spreadHip*(1-this.adsT)+e.spreadAds*this.adsT;return n+=e.spreadMove*t*(1-.55*this.adsT),this.player.onGround||(n+=1.9),this.player.crouching&&(n*=.75),n+this.bloom}tryFire(){if(this.phase!==`ready`||this.fireCooldown>0||!this.player.alive)return;let e=this.def,t=this.curAmmo;if(t.mag<=0){this.audio.dryFire(),this.fireCooldown=.18,t.reserve>0&&this.startReload();return}t.mag--,this.fireCooldown=e.fireRate,this.lastShotT=this.time,this.emptyTimer=0;let n=this.camera;n.getWorldDirection(h4),g4.setFromMatrixColumn(n.matrixWorld,0).normalize(),_4.setFromMatrixColumn(n.matrixWorld,1).normalize();let r=this.spreadDeg*Math.PI/180,i=Math.random()*Math.PI*2,a=Math.sqrt(Math.random())*r;v4.copy(h4).addScaledVector(g4,Math.cos(i)*a).addScaledVector(_4,Math.sin(i)*a).normalize();let o=y4.copy(n.position),s=e.muzzleWorld;b4.copy(n.position).addScaledVector(h4,s[0]).addScaledVector(g4,s[1]).addScaledVector(_4,-s[2]),this.bloom=Math.min(e.bloomMax,this.bloom+e.bloomPerShot),this.viewKick=1,this.player.addRecoil(e.recoilPitch*(.72+.28*this.adsT)*(this.player.crouching?.82:1),(Math.random()-.5)*2*e.recoilYaw*(.7+.3*this.adsT)),this.player.addShake(.05*e.recoilPitch/.01),this.audio.gunshot(e.audioKind),this.vm.flash(e.id),this.hooks.onShot?.(e,o.clone(),v4.clone(),h4.clone(),g4.clone(),b4.clone()),this.hooks.onAmmoChange?.(),t.mag===0&&t.reserve>0&&(this.emptyTimer=.001)}update(e,t){this.time+=e,this.fireCooldown=Math.max(0,this.fireCooldown-e),this.grenadeCooldown=Math.max(0,this.grenadeCooldown-e),this.grenadeAnim=Math.max(0,this.grenadeAnim-e*2.6),this.time-this.lastShotT>.06&&(this.bloom=Math.max(0,this.bloom-e*4.2)),t.switchPressed&&this.switchWeapon(this.id===`rifle`?`pistol`:`rifle`),t.weaponSelect&&this.switchWeapon(t.weaponSelect);let n=!1;if(this.phase===`switching`?(this.switchT+=e,!this.switchSwapped&&this.switchT>=.23&&(this.switchSwapped=!0,this.id=this.switchTarget,this.switchTarget=null,this.bloom=0,this.triggerLatched=!0,n=!0,this.hooks.onWeaponSwitch?.(this.def),this.hooks.onAmmoChange?.()),this.switchT>=.48?(this.phase=`ready`,this.switchT=0,this.switchLower=0):this.switchLower=this.switchT<.23?i4(this.switchT/.23):1-i4((this.switchT-.23)/.25)):this.switchLower=0,this.phase===`reloading`){this.reloadT+=e;let t=Math.min(1,this.reloadT/this.reloadDur),n=[[.1,`magOut`],[.5,`magIn`],[.8,`bolt`],[.97,`done`]];for(;this.reloadStage<n.length&&t>=n[this.reloadStage][0];)this.audio.reload(n[this.reloadStage][1]),this.reloadStage++;if(!this.reloadTransferred&&t>=.6){let e=this.curAmmo,t=Math.min(this.def.magSize-e.mag,e.reserve);e.mag+=t,e.reserve-=t,this.reloadTransferred=!0,this.hooks.onAmmoChange?.()}t>=1&&(this.phase=`ready`,this.reloadT=0,this.reloadStage=0)}let r=this.def,i=t.ads&&this.phase===`ready`&&!this.player.sprinting&&this.player.alive&&this.player.onGround?1:0,a=1-Math.exp(-e/Math.max(.02,r.adsTime/2.6));this.adsT+=(i-this.adsT)*a,this.adsT<.002&&(this.adsT=0),this.adsT>.998&&(this.adsT=1);let o=i4(this.adsT),s=r4+(r.adsFov-r4)*o;this.adsFov=s,Math.abs(this.camera.fov-s)>.02&&(this.camera.fov=s,this.camera.updateProjectionMatrix()),this.spreadDeg=this.computeSpread(),t.reloadPressed&&this.startReload(),t.grenadePressed&&this.tryGrenade(),this.phase===`ready`&&this.player.alive?t.fire?r.auto?this.tryFire():this.triggerLatched||(this.triggerLatched=!0,this.tryFire()):this.triggerLatched=!1:t.fire||(this.triggerLatched=!1);let c=this.curAmmo;this.phase===`ready`&&c.mag===0&&c.reserve>0?(this.emptyTimer+=e,(this.emptyTimer>.32||t.fire&&this.emptyTimer>0)&&this.startReload()&&(this.emptyTimer=0)):this.phase!==`ready`&&(this.emptyTimer=0);let l=this.phase===`reloading`,u=l?Math.min(1,this.reloadT/this.reloadDur):0;this.vm.update(e,{def:r,adsT:this.adsT,player:this.player,reloading:l,reloadProgress:u,switchLower:this.switchLower,grenadeAnim:this.grenadeAnim,onSwitch:n,px:this.vm.pxRef}),this.vm.camera.fov=s,this.vm.camera.updateProjectionMatrix()}render(e){let t=e.autoClear;e.autoClear=!1,e.clearDepth(),e.render(this.vm.scene,this.vm.camera),e.autoClear=t}},h4=new z,g4=new z,_4=new z,v4=new z,y4=new z,b4=new z,x4=(e,t,n)=>Math.max(t,Math.min(n,e)),S4=(e,t)=>e+Math.random()*(t-e),C4={rifle:{name:`مشاة الميليشيا`,weapon:`AK`,hp:80,speed:2.55,scale:1,radius:.38,score:100,damage:7,burst:3,burstGap:.14,burstRest:1.45,range:32,idealMin:7,idealMax:15,hitBase:.4,hitFalloff:.011,headMult:1},runner:{name:`مهاجم سريع`,weapon:`SMG`,hp:54,speed:3.75,scale:.94,radius:.34,score:130,damage:5,burst:4,burstGap:.085,burstRest:1.1,range:22,idealMin:4,idealMax:8,hitBase:.32,hitFalloff:.018,headMult:1},heavy:{name:`حارس ثقيل`,weapon:`PKM`,hp:300,speed:1.55,scale:1.14,radius:.46,score:260,damage:11,burst:6,burstGap:.105,burstRest:1.8,range:36,idealMin:6,idealMax:13,hitBase:.34,hitFalloff:.008,headMult:.62},boss:{name:`قائد الجحيم الأسود`,weapon:`RPD`,hp:760,speed:1.65,scale:1.28,radius:.5,score:900,damage:13,burst:8,burstGap:.095,burstRest:1.5,range:44,idealMin:6,idealMax:14,hitBase:.38,hitFalloff:.0065,headMult:.7}},w4={rifle:{cloth:4935736,cloth2:2895654,vest:3487020,head:1842458,accent:0xa52d20,metal:1908513,skin:0x9c7556,boot:1512463,glass:790546},runner:{cloth:7100994,cloth2:3945255,vest:3090977,head:2630172,accent:0xb53223,metal:1908513,skin:0xa57e5c,boot:1709585,glass:790546},heavy:{cloth:3159085,cloth2:1842714,vest:2303264,head:1711129,accent:0xab2b1d,metal:2500652,skin:9202256,boot:1183757,glass:592910},boss:{cloth:2367004,cloth2:1315088,vest:1906196,head:2169624,accent:0xc63a1f,metal:3287588,skin:0xcfc6b5,boot:1052172,glass:723208}},T4=new Map;function E4(e,t,n){let r=`b|${e.toFixed(3)}|${t.toFixed(3)}|${n.toFixed(3)}`,i=T4.get(r);return i||(i=new ml(e,t,n),T4.set(r,i)),i}function e3(e,t,n,r=8){let i=`c|${e.toFixed(3)}|${t.toFixed(3)}|${n.toFixed(3)}|${r}`,a=T4.get(i);return a||(a=new gl(e,t,n,r),T4.set(i,a)),a}function t3(e,t=10,n=8,r=0,i=Math.PI*2,a=0,o=Math.PI){let s=`p|${e.toFixed(3)}|${t}|${n}|${r.toFixed(2)}|${i.toFixed(2)}|${a.toFixed(2)}|${o.toFixed(2)}`,c=T4.get(s);return c||(c=new wd(e,t,n,r,i,a,o),T4.set(s,c)),c}function n3(e,t,n,r,i,a,o=0,s=0,c=0,l=1,u=1,d=1){let f=new U(t,n);return f.position.set(r,i,a),f.rotation.set(o,s,c),f.scale.set(l,u,d),f.castShadow=!0,f.receiveShadow=!0,e.add(f),f}function Y(e,t,n,r,i,a,o,s,c=0,l=0,u=0){return n3(e,E4(t,n,r),i,a,o,s,c,l,u)}var r3=new z,i3=new z,a3=new z,o3=new z(0,1,0);function s3(e,t,n,r,i,a){r3.set(t[0],t[1],t[2]),i3.set(n[0],n[1],n[2]),a3.subVectors(i3,r3);let o=new U(function(e,t,n){let r=`s|${e.toFixed(3)}|${t.toFixed(3)}|${n.toFixed(2)}`,i=T4.get(r);return i||(i=new ml(e,n,t),T4.set(r,i)),i}(r,i,a3.length()),a);return o.position.copy(r3).addScaledVector(a3,.5),o.quaternion.setFromUnitVectors(o3,a3.normalize()),o.castShadow=!0,e.add(o),o}var c3=new bs({color:526342,transparent:!0,opacity:.7,depthWrite:!1}),l3={rifle:new bs({color:0xff6a45,depthWrite:!1}),runner:new bs({color:0xff8a4a,depthWrite:!1}),heavy:new bs({color:0xff8a26,depthWrite:!1}),boss:new bs({color:0xff3d26,depthWrite:!1})},u3=null,d3={ammo:new W({color:5529406,roughness:.65,metalness:.35,envMapIntensity:.5}),brass:new W({color:0xd6a44a,roughness:.35,metalness:.8,envMapIntensity:.9}),white:new W({color:0xe6dfd0,roughness:.7,metalness:.05,envMapIntensity:.4}),green:new W({color:3116882,roughness:.6,metalness:.1,envMapIntensity:.4}),dark:new W({color:1776920,roughness:.6,metalness:.5,envMapIntensity:.4})},f3=null;function p3(e,t=null){let n=new V;if(e===`ammo`){let e=n3(n,E4(.4,.24,.27),d3.ammo,0,0,0);e.receiveShadow=!1,n3(n,E4(.42,.05,.29),d3.dark,0,.12,0),n3(n,E4(.3,.04,.07),d3.brass,0,.15,.02),n3(n,E4(.09,.11,.28),d3.brass,.09,.02,.002),n3(n,E4(.09,.11,.28),d3.brass,-.09,.02,.002)}else e===`med`?(n3(n,E4(.36,.26,.26),d3.white,0,0,0),n3(n,E4(.2,.06,.03),d3.green,0,0,.14),n3(n,E4(.06,.2,.03),d3.green,0,0,.14),n3(n,E4(.38,.045,.28),d3.dark,0,.09,0)):(n3(n,t3(.115,10,8),d3.dark,0,0,0),n3(n,e3(.045,.05,.07,8),d3.brass,0,.15,0),n3(n,E4(.05,.07,.02),d3.brass,.07,.15,0));f3||={};let r=e===`med`?8257448:e===`ammo`?0xffc76a:0xff9a55;f3[e]?t&&f3[e].map!==t&&(f3[e].map=t,f3[e].needsUpdate=!0):f3[e]=new Eo({map:t,color:r,transparent:!0,opacity:.5,blending:2,depthWrite:!1});let i=new ps(f3[e]);return i.scale.set(1.15,1.15,1),i.position.y=.02,n.add(i),n}var m3=1,h3=class{constructor(e,t,n){this.mgr=e,this.typeKey=t,this.cfg=C4[t],this.id=m3++,this.hp=this.cfg.hp,this.maxHp=this.cfg.hp,this.scale=this.cfg.scale,this.radius=this.cfg.radius,this.waypoints=(n.ways||[]).map(e=>({x:e[0],z:e[1]})),this.wpIndex=0,this.state=`active`,this.speed=this.cfg.speed*(.92+Math.random()*.16),this.yaw=Math.atan2(-n.x,-n.z),this.walkPhase=Math.random()*10,this.moveAmt=0,this.hitFlash=0,this.flashActive=!1,this.hitStun=0,this.los=!1,this.losTimer=Math.random()*.14,this.dist=99,this.burstLeft=0,this.burstTimer=0,this.fireCooldown=.7+Math.random()*1.1,this.strafeDir=Math.random()<.5?-1:1,this.strafeTimer=1.2+Math.random()*2,this.deadT=0,this.fallRoll=(Math.random()-.5)*.5,this.removed=!1,this._probe={x:0,z:0};let r=function(e,t){let n=w4[e],r={},i=[];for(let[e,t]of Object.entries(n)){let n=new W({color:t,roughness:e===`metal`?.48:e===`skin`?.78:e===`glass`?.2:.92,metalness:e===`metal`?.65:e===`glass`?.6:.04,envMapIntensity:.32});[`cloth`,`cloth2`,`vest`,`head`,`skin`].includes(e)&&(n.emissive=new H(0xff5a2e),n.emissiveIntensity=0,i.push(n)),r[e]=n}let a=new V;a.rotation.order=`YXZ`;let o=t=>{let n=new V;return n.position.set(t*.115,.96,0),a.add(n),Y(n,.172,.46,.2,r.cloth,0,-.23,0),Y(n,.142,.42,.17,r.cloth2,0,-.63,.004),Y(n,.16,.13,.3,r.boot,0,-.895,.055),(e===`heavy`||e===`boss`)&&(Y(n,.185,.17,.21,r.vest,0,-.42,.035),e===`boss`&&Y(n,.19,.06,.215,r.accent,0,-.45,.04)),n},s=o(-1),c=o(1),l=new V;a.add(l),Y(l,.4,.2,.26,r.cloth2,0,1.03,0),Y(l,.46,.12,.29,r.cloth2,0,1.12,0),Y(l,.44,.54,.27,r.cloth,0,1.37,0),Y(l,.5,.42,.33,r.vest,0,1.37,.005);for(let e of[-.15,0,.15])Y(l,.115,.15,.075,r.vest,e,1.245,.19),Y(l,.118,.026,.08,r.cloth2,e,1.305,.192);if((e===`rifle`||e===`heavy`)&&Y(l,.2,.1,.045,r.accent,0,1.47,.19),e===`runner`?(Y(l,.075,.62,.02,r.accent,0,1.38,.182,0,0,.62),Y(l,.26,.3,.12,r.cloth2,0,1.36,-.19)):(Y(l,.3,.36,.16,r.cloth2,0,1.38,-.21),n3(l,e3(.062,.062,.33,8),r.cloth,0,1.59,-.2,0,0,Math.PI/2),Y(l,.24,.1,.06,r.cloth2,0,1.23,-.29)),e===`heavy`||e===`boss`){Y(l,.56,.12,.3,r.vest,0,1.57,0);for(let e of[-1,1])Y(l,.2,.14,.3,r.vest,e*.3,1.59,0,0,0,e*-.18),Y(l,.17,.055,.27,r.accent,e*.31,1.66,0,0,0,e*-.18);Y(l,.32,.2,.05,r.metal,0,1.44,.185)}if(e===`boss`){Y(l,.58,.98,.04,r.cloth2,0,1.04,-.2,.16),Y(l,.6,.08,.045,r.accent,0,.57,-.29,.16),Y(l,.06,.18,.03,r.accent,0,1.44,.215),Y(l,.18,.06,.03,r.accent,0,1.47,.215);for(let e of[-1,1])n3(l,e3(.035,.06,.16,6),r.metal,e*.16,1.82,0,0,0,e*-.35)}let u=new V;u.position.set(0,1.66,0),l.add(u),n3(u,e3(.072,.088,.11,8),r.cloth2,0,.02,0),n3(u,t3(.132,10,8),r.head,0,.14,.005,0,0,0,1,1.1,1.02),e!==`boss`&&(Y(u,.175,.058,.03,r.skin,0,.16,.125),Y(u,.03,.02,.02,r.head,-.052,.164,.142),Y(u,.03,.02,.02,r.head,.052,.164,.142),n3(u,e3(.135,.158,.12,9),r.cloth2,0,.035,0)),e===`rifle`?(n3(u,e3(.14,.142,.05,10),r.accent,0,.205,.005,.06),Y(u,.075,.23,.022,r.accent,.045,.07,-.14,.3,0,.14)):e===`runner`?n3(u,e3(.115,.158,.06,10),r.accent,.012,.255,-.005,.05,0,.13):e===`heavy`?(n3(u,t3(.165,10,6,0,Math.PI*2,0,Math.PI/2),r.metal,0,.2,0,0,0,0,1,.95,1.06),n3(u,e3(.168,.178,.045,10),r.vest,0,.205,0,0,0,0,1,1,1.06),Y(u,.22,.14,.035,r.glass,0,.125,.122),Y(u,.2,.02,.04,r.metal,0,.19,.128),Y(u,.14,.02,.02,r.accent,0,.135,.142)):e===`boss`&&(n3(u,e3(.09,.19,.27,8),r.cloth2,0,.23,-.02,.08),Y(u,.195,.22,.06,r.skin,0,.135,.105),Y(u,.06,.062,.03,r.cloth2,-.05,.155,.135),Y(u,.06,.062,.03,r.cloth2,.05,.155,.135),Y(u,.03,.02,.02,r.accent,-.05,.155,.148),Y(u,.03,.02,.02,r.accent,.05,.155,.148),Y(u,.11,.02,.02,r.cloth2,0,.06,.138));let d=[.29,1.54,0],f=[.36,1.2,.1],p=[.12,1.26,.3],m=[-.29,1.54,0],h=[-.34,1.22,.2],g=[-.04,1.3,.5];s3(l,d,f,.135,.155,r.cloth),s3(l,f,p,.115,.13,r.cloth2),s3(l,m,h,.135,.155,r.cloth),s3(l,h,g,.115,.13,r.cloth2),Y(l,.105,.115,.115,r.head,p[0]-.02,p[1]-.035,p[2]),Y(l,.105,.105,.11,r.head,g[0]-.02,g[1]-.02,g[2]+.01);let _=[(m[0]+h[0])/2,(m[1]+h[1])/2+.04,(m[2]+h[2])/2];Y(l,.152,.075,.17,r.accent,_[0],_[1],_[2],.25,0,.12);let v=new V,y;return l.add(v),e===`heavy`||e===`boss`?(Y(v,.085,.125,.62,r.metal,.08,1.28,.36),n3(v,e3(.03,.03,.62,8),r.metal,.08,1.3,.86,Math.PI/2),n3(v,e3(.044,.044,.09,8),r.metal,.08,1.3,1.14,Math.PI/2),n3(v,e3(.13,.13,.09,12),r.metal,.19,1.22,.4,0,0,Math.PI/2),Y(v,.05,.13,.26,r.cloth2,.08,1.22,-.02,.08),Y(v,.07,.16,.09,r.metal,.08,1.14,.4),Y(v,.04,.02,.5,r.cloth2,.08,1.345,.82),y=[.08,1.3,1.2]):e===`runner`?(Y(v,.052,.085,.32,r.metal,.08,1.26,.3),n3(v,e3(.016,.016,.17,7),r.metal,.08,1.27,.54,Math.PI/2),Y(v,.036,.23,.05,r.metal,.08,1.125,.31,.16),Y(v,.04,.1,.17,r.metal,.08,1.22,.07),Y(v,.04,.07,.05,r.cloth2,.08,1.18,.26,-.25),y=[.08,1.27,.63]):(Y(v,.055,.09,.46,r.metal,.08,1.26,.32),n3(v,e3(.02,.02,.34,7),r.metal,.08,1.275,.7,Math.PI/2),n3(v,e3(.028,.028,.07,7),r.metal,.08,1.275,.87,Math.PI/2),Y(v,.05,.11,.2,r.cloth2,.08,1.2,.02,.06),Y(v,.04,.17,.06,r.metal,.08,1.13,.36,.26),Y(v,.04,.05,.2,r.cloth2,.08,1.31,.5),y=[.08,1.275,.92]),{group:a,body:l,legL:s,legR:c,flashMats:i,mats:r,ownMats:Object.values(r),muzzle:y}}(t,this.cfg);this.group=r.group,this.body=r.body,this.legL=r.legL,this.legR=r.legR,this.flashMats=r.flashMats,this.ownMats=r.ownMats,this.muzzleLocal=r.muzzle,this.pos=this.group.position,this.pos.set(n.x,0,n.z),this.group.rotation.y=this.yaw,this.group.scale.setScalar(this.scale),e.scene.add(this.group),this.bar=function(e){u3||=new ml(1,1,1);let t=new V,n=new U(u3,c3);n.scale.set(.64,.075,.001),t.add(n);let r=new U(u3,l3[e]);return r.scale.set(.56,.045,.001),r.position.set(0,0,.002),t.add(r),t.userData.fill=r,t.renderOrder=30,t}(t),this.barFill=this.bar.userData.fill,this.bar.visible=t===`heavy`||t===`boss`,e.scene.add(this.bar)}rayHit(e,t,n){let r=this.scale,i=this.pos.x,a=this.pos.y,o=this.pos.z,s=[[`head`,a+1.8*r,.2*r],[`chest`,a+1.33*r,.37*r],[`hips`,a+.97*r,.3*r],[`legs`,a+.5*r,.27*r]],c=null;for(let[r,a,l]of s){let s=e.x-i,u=e.y-a,d=e.z-o,f=-(s*t.x+u*t.y+d*t.z);if(f<0||f>n)continue;let p=s*s+u*u+d*d-f*f;if(p>l*l)continue;let m=f-Math.sqrt(Math.max(0,l*l-p));m<0||(!c||m<c.t)&&(c={enemy:this,t:m,zone:r,point:new z(e.x+t.x*m,e.y+t.y*m,e.z+t.z*m)})}return c}takeDamage(e,t={}){if(this.state!==`active`)return null;let n=t.zone===`head`,r=e*(n?this.cfg.headMult:1);this.hp-=r,this.hitFlash=.13,this.flashActive=!0;for(let e of this.flashMats)e.emissiveIntensity=1.6;return this.hitStun=Math.max(this.hitStun,n||this.typeKey===`runner`?.15:.07),this.hp<=0?(this.die(t),{killed:!0,headshot:n,damage:r,type:this.typeKey,enemy:this}):{killed:!1,headshot:n,damage:r,type:this.typeKey,enemy:this}}die(e={}){this.state=`dying`,this.deadT=0,this.burstLeft=0,this.los=!1,this.bar.visible=!1;for(let e of this.flashMats)e.emissiveIntensity=0;this.mgr.onKill(this,e)}remove(){if(!this.removed){this.removed=!0,this.mgr.scene.remove(this.group),this.mgr.scene.remove(this.bar);for(let e of this.ownMats)e.dispose()}}steer(e,t){let n=this.mgr.world,r=this.radius+.05,i=this._probe,a=(e,t,a)=>(i.x=this.pos.x+e*a,i.z=this.pos.z+t*a,n.resolveCircle(i,r),Math.hypot(i.x-(this.pos.x+e*a),i.z-(this.pos.z+t*a)));if(a(e,t,1.45)<.05)return[e,t,1];let o=-1e9,s=e,c=t,l=Math.atan2(e,t);for(let e of[.5,-.5,.95,-.95,1.45,-1.45,2.05,-2.05]){let t=l+e,n=Math.sin(t),r=Math.cos(t),i=a(n,r,1.45),u=a(n,r,.75),d=Math.cos(e)*1.3-i*2.2-u*.9;d>o&&(o=d,s=n,c=r)}return[s,c,o]}update(e,t,n){if(this.state===`dying`){this.deadT+=e;let t=(e=>(e=Math.min(1,Math.max(0,e)))*e*(3-2*e))(Math.min(1,this.deadT/.5));this.group.rotation.x=-1.42*t,this.group.rotation.z=this.fallRoll*t,this.deadT>2&&(this.pos.y-=e*.6),this.deadT>3&&this.remove();return}if(this.removed)return;if(this.flashActive){this.hitFlash-=e;let t=Math.max(0,this.hitFlash/.13);for(let e of this.flashMats)e.emissiveIntensity=t*1.6;if(this.hitFlash<=0){this.flashActive=!1;for(let e of this.flashMats)e.emissiveIntensity=0}}this.hitStun=Math.max(0,this.hitStun-e);let r=this.cfg,i=this.mgr.world,a=t.pos.x-this.pos.x,o=t.pos.z-this.pos.z;if(this.dist=Math.hypot(a,o),this.losTimer-=e,this.losTimer<=0){this.losTimer=.12+Math.random()*.07;let e=1.6*this.scale,n=t.pos.y+1.18-t.crouchT*.38;this.los=t.alive&&!i.lineBlocked(this.pos.x,e,this.pos.z,t.pos.x,n,t.pos.z)}let s=0,c=0,l=a/(this.dist||1),u=o/(this.dist||1),d=1,f=!1;if(this.wpIndex<this.waypoints.length){let e=this.waypoints[this.wpIndex],t=e.x-this.pos.x,n=e.z-this.pos.z,r=Math.hypot(t,n);r<.85?this.wpIndex++:(s=t/r,c=n/r,l=s,u=c)}if(this.wpIndex>=this.waypoints.length){f=!0;let t=a/(this.dist||1),n=o/(this.dist||1);l=t,u=n,this.typeKey===`runner`?this.dist>r.idealMin?(s=t,c=n):this.dist<3.2?(s=-t,c=-n,d=.8):(s=-n*this.strafeDir,c=t*this.strafeDir,d=.6):!this.los||this.dist>r.idealMax?(s=t,c=n):this.dist<r.idealMin?(s=-t,c=-n,d=.65):(s=-n*this.strafeDir,c=t*this.strafeDir,d=.5),this.strafeTimer-=e,this.strafeTimer<=0&&(this.strafeTimer=1.4+Math.random()*2.2,this.strafeDir=Math.random()<.5?-1:1)}this.hitStun>0&&(c=s=0);let p=!1;if(s!==0||c!==0){let t=0,n=0;for(let e of this.mgr.enemies){if(e===this||e.state!==`active`)continue;let r=this.pos.x-e.pos.x,i=this.pos.z-e.pos.z,a=r*r+i*i,o=this.radius+e.radius+.45;if(a>4e-4&&a<o*o){let e=Math.sqrt(a),s=(o-e)/o*1.5;t+=r/e*s,n+=i/e*s}}s+=t,c+=n;let r=Math.hypot(s,c);if(r<.001)c=s=0;else{s/=r,c/=r;let[t,n]=this.steer(s,c),a=this.speed*d*(this.burstLeft>0?.72:1);this.pos.x+=t*a*e,this.pos.z+=n*a*e,i.resolveCircle(this.pos,this.radius),p=!0}}if(this.pos.x=x4(this.pos.x,-18.4,18.4),this.pos.z=x4(this.pos.z,-28.6,18.4),this.dist<this.radius+.55&&this.dist>.001){let e=this.radius+.55-this.dist;this.pos.x-=a/this.dist*e,this.pos.z-=o/this.dist*e}this.moveAmt+=(+!!p-this.moveAmt)*Math.min(1,e*9);let m=Math.atan2(l,u)-this.yaw;m=Math.atan2(Math.sin(m),Math.cos(m)),this.yaw+=m*Math.min(1,e*7),this.group.rotation.y=this.yaw,this.walkPhase+=e*(5+this.speed*this.moveAmt)*this.moveAmt*1.25;let h=Math.sin(this.walkPhase)*.62*this.moveAmt;if(this.legL.rotation.x=h,this.legR.rotation.x=-h,this.body.position.y=Math.abs(Math.sin(this.walkPhase))*.028*this.moveAmt,this.burstLeft>0&&(this.body.rotation.x=(Math.random()-.5)*.012),this.fireCooldown-=e,this.burstLeft>0?(this.burstTimer-=e,this.burstTimer<=0&&(this.burstTimer=r.burstGap,this.burstLeft--,this.los&&t.alive&&this.mgr.enemyShoot(this,t),this.burstLeft===0&&(this.fireCooldown=r.burstRest*(.8+Math.random()*.45)))):f&&this.los&&t.alive&&this.hitStun<=0&&this.dist<r.range&&this.fireCooldown<=0&&(this.burstLeft=r.burst,this.burstTimer=0,this.fireCooldown=.2),this.typeKey===`heavy`||this.typeKey===`boss`||this.hp<this.maxHp){this.bar.visible=!0,this.bar.position.set(this.pos.x,this.pos.y+2.18*this.scale,this.pos.z),this.bar.quaternion.copy(n.quaternion);let e=Math.sqrt(this.scale);this.bar.scale.setScalar(e);let t=x4(this.hp/this.maxHp,0,1);this.barFill.scale.x=Math.max(1e-4,.56*t),this.barFill.position.x=-.28*(1-t)}else this.bar.visible&&(this.bar.visible=!1)}},g3=class{constructor(e,t,n,r,i={}){this.scene=e,this.world=t,this.audio=n,this.effects=r,this.hooks=i,this.enemies=[],this.pickups=[],this.time=0,this.onEnemyKilled=null}reset(){for(let e of this.enemies)e.remove();this.enemies.length=0;for(let e of this.pickups)this.scene.remove(e.mesh);this.pickups.length=0}spawn(e,t){let n=new h3(this,e,t);return this.enemies.push(n),n}get aliveCount(){let e=0;for(let t of this.enemies)t.state===`active`&&!t.removed&&e++;return e}raycast(e,t,n){let r=null;for(let i of this.enemies){if(i.state!==`active`||i.removed)continue;let a=i.rayHit(e,t,n);a&&(!r||a.t<r.t)&&(r=a)}return r}damageInRadius(e,t,n,r,i){let a=[];for(let o of this.enemies){if(o.state!==`active`||o.removed)continue;let s=Math.hypot(o.pos.x-e,o.pos.z-t);if(s>n+o.radius)continue;let c=x4(1-s/(n+o.radius)*.75,.2,1),l=o.takeDamage(r*c,{zone:`body`,source:i,explosion:!0});l&&a.push(l)}return a}onKill(e,t){if(this.onEnemyKilled?.(e,t),this.effects.dustImpact(e.pos.x,.25,e.pos.z,0,1,0,0x9c8a71),t&&t.noDrop)return;let n=[],r=e.typeKey;r===`boss`?n.push(`ammo`,`med`,`grenade`):r===`heavy`?(n.push(`ammo`),Math.random()<.65&&n.push(`med`),Math.random()<.25&&n.push(`grenade`)):r===`runner`?(Math.random()<.3&&n.push(`ammo`),Math.random()<.13&&n.push(`med`),Math.random()<.04&&n.push(`grenade`)):(Math.random()<.42&&n.push(`ammo`),Math.random()<.17&&n.push(`med`),Math.random()<.05&&n.push(`grenade`)),n.forEach((t,n)=>{let r=Math.random()*Math.PI*2,i=.4+Math.random()*.9+n*.25,a=e.pos.x+Math.cos(r)*i,o=e.pos.z+Math.sin(r)*i;a=x4(a,-18,18),o=x4(o,-28,18),this.spawnPickup(t,a,o)})}spawnPickup(e,t,n){let r=p3(e,this.effects?.px?.glow||null);r.position.set(t,.32,n),r.scale.setScalar(1.15),r.traverse(e=>{e.isMesh&&(e.castShadow=!1,e.receiveShadow=!1)}),this.scene.add(r),this.pickups.push({type:e,mesh:r,x:t,z:n,life:28,phase:Math.random()*6,baseY:.36})}enemyShoot(e,t){let n=e.cfg,r=e.scale,i=Math.sin(e.yaw),a=Math.cos(e.yaw),o=e.muzzleLocal,s=new z(e.pos.x+i*o[2]*r+a*o[0]*r,e.pos.y+o[1]*r,e.pos.z+a*o[2]*r-i*o[0]*r),c=new z(t.pos.x,t.pos.y+1.22-t.crouchT*.42,t.pos.z),l=new z().subVectors(c,s).normalize(),u=new z().crossVectors(l,o3).normalize();u.lengthSq()<.01&&u.set(1,0,0);let d=new z().crossVectors(u,l).normalize(),f=Math.max(.06,n.hitBase-Math.max(0,e.dist-5)*n.hitFalloff);t.crouching&&(f*=.8),t.speed2D>5.5?f*=.68:t.speed2D>1.5&&(f*=.84),f=Math.min(.62,f);let p=Math.random()<f,m=c.clone();if(p)m.addScaledVector(u,S4(-.22,.22)).addScaledVector(d,S4(-.2,.28));else{let e=Math.random()<.5?-1:1;m.addScaledVector(u,e*S4(.45,1.35)).addScaledVector(d,S4(-.5,.75))}this.effects.tracer(s,m,0xffbe6e,.075,.8),Math.random()<.65&&this.effects.flash(s.x,s.y,s.z,0xffa24a,24,.06,9);let h=e.pos.x-t.pos.x,g=e.pos.z-t.pos.z,_=Math.cos(t.yaw),v=-Math.sin(t.yaw),y=x4((h*_+g*v)/(Math.hypot(h,g)||1)*.8,-.85,.85),b=Math.hypot(h,g);this.audio.gunshot(n.weapon===`SMG`?`pistol`:`rifle`,{dist:b,pan:y,enemy:!0}),p?t.damage(n.damage,e.pos.x,e.pos.z):b<28&&Math.random()<.4&&this.audio.bulletWhiz(x4(y+S4(-.3,.3),-1,1))}update(e,t,n){this.time+=e;for(let r of this.enemies)r.update(e,t,n);if(this.enemies.some(e=>e.removed)){let e=0;for(let t=0;t<this.enemies.length;t++)this.enemies[t].removed||(this.enemies[e++]=this.enemies[t]);this.enemies.length=e}for(let n=this.pickups.length-1;n>=0;n--){let r=this.pickups[n];r.life-=e;let i=r.mesh;i.position.set(r.x,r.baseY+Math.sin(this.time*2.6+r.phase)*.07,r.z),i.rotation.y+=e*1.6;let a=r.life<4?Math.sin(this.time*11+r.phase)>0?1:.25:1;i.scale.setScalar(1.15*(r.life<1?Math.max(.2,r.life):1)*a);let o=t.pos.x-r.x,s=t.pos.z-r.z;r.life>0&&t.alive&&o*o+s*s<2.1025&&this.hooks.collectPickup?.(r.type,r)?(this.audio.pickup(),this.effects.sparks(r.x,.4,r.z,0,1,0,5,r.type===`med`?9306032:0xffc56a),this.scene.remove(i),this.pickups.splice(n,1)):r.life<=0&&(this.scene.remove(i),this.pickups.splice(n,1))}}},_3=new z;new dn;var v3=class{constructor(e,t){this.scene=e,this.px=t.px,this.time=0,this.rand=Math.random,this.MAX_P=150,this.parts=[],this.partCursor=0;for(let t=0;t<this.MAX_P;t++){let t=new Eo({map:this.px.smoke,transparent:!0,depthWrite:!1,opacity:0}),n=new ps(t);n.visible=!1,n.frustumCulled=!1,e.add(n),this.parts.push({s:n,m:t,active:!1})}this.MAX_HOLES=46,this.holes=[],this.holeCursor=0;let n=new bs({map:this.px.bulletHole,transparent:!0,depthWrite:!1,opacity:.95,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:!0}),r=new xd(.16,.16);for(let t=0;t<this.MAX_HOLES;t++){let t=new U(r,n);t.visible=!1,t.renderOrder=3,t.frustumCulled=!1,e.add(t),this.holes.push(t)}this.MAX_SCORCH=8,this.scorches=[],this.scorchCursor=0;let i=new xd(1,1);i.rotateX(-Math.PI/2);for(let t=0;t<this.MAX_SCORCH;t++){let t=new U(i,new bs({map:this.px.scorch,transparent:!0,depthWrite:!1,opacity:0,toneMapped:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));t.visible=!1,t.renderOrder=2,t.frustumCulled=!1,e.add(t),this.scorches.push(t)}this.MAX_TRACERS=28,this.tracers=[],this.tracerCursor=0;for(let t=0;t<this.MAX_TRACERS;t++){let t=new ho;t.setAttribute(`position`,new wa(new Float32Array(6),3));let n=new yc({color:0xffd28a,transparent:!0,opacity:0,blending:2,depthWrite:!1}),r=new el(t,n);r.frustumCulled=!1,r.visible=!1,e.add(r),this.tracers.push({line:r,geo:t,mat:n,active:!1,age:0,life:.07})}this.lights=[];for(let t=0;t<3;t++){let t=new em(0xffa24a,0,26,2);t.position.set(0,3,0),e.add(t),this.lights.push({light:t,active:!1,age:0,life:.3,peak:0})}this.lightCursor=0}spawn(e){let t=null;for(let e=0;e<this.MAX_P;e++){let n=(this.partCursor+e)%this.MAX_P;if(!this.parts[n].active){t=this.parts[n],this.partCursor=(n+1)%this.MAX_P;break}}t||(t=this.parts[this.partCursor],this.partCursor=(this.partCursor+1)%this.MAX_P),t.active=!0,t.age=0,t.life=e.life??.6,t.sx=e.x,t.sy=e.y,t.sz=e.z,t.vx=e.vx??0,t.vy=e.vy??0,t.vz=e.vz??0,t.grav=e.grav??0,t.drag=e.drag??1.5,t.s0=e.s0??.2,t.s1=e.s1??e.s0??.4,t.op=e.op??.6,t.fadeIn=e.fadeIn??Math.min(.08,t.life*.2),t.rot=e.rot??(this.rand()-.5)*.8,t.rotSpeed=e.rotSpeed??(this.rand()-.5)*.9,t.blend=e.blend||`normal`,t.tint=e.tint??0xffffff,t.floor=e.floor??null;let n=t.m;n.map=this.px[e.tex||`smoke`],n.blending=t.blend===`add`?2:1,n.color.set(t.tint),n.opacity=0,n.rotation=t.rot,n.depthTest=e.depthTest!==!1,t.s.visible=!0,t.s.position.set(t.sx,t.sy,t.sz);let r=t.s0*(e.scaleMul??1);return t.s.scale.set(r,r*(e.aspect??1),1),t.emissiveAdd=e.emissiveAdd||!1,t}dustImpact(e,t,n,r=0,i=1,a=0,o=0xa89680){let s=3+Math.floor(this.rand()*2);for(let c=0;c<s;c++)this.spawn({x:e+r*.04,y:t+i*.04,z:n+a*.04,vx:r*(.8+this.rand()*1.2)+(this.rand()-.5)*1.2,vy:Math.abs(i)*(.6+this.rand()*.8)+.35+this.rand()*.5,vz:a*(.8+this.rand()*1.2)+(this.rand()-.5)*1.2,life:.5+this.rand()*.5,s0:.12+this.rand()*.08,s1:.6+this.rand()*.45,tex:`smoke`,tint:o,op:.42,grav:-.25,drag:1.9,fadeIn:.03});this.spawn({x:e,y:t,z:n,vx:r*.5,vy:.4,vz:a*.5,life:.3,s0:.1,s1:.22,tex:`smoke`,tint:4208431,op:.5,drag:2})}bloodBurst(e,t,n,r=0,i=0,a=0,o=!1){let s=o?6:4;for(let c=0;c<s;c++)this.spawn({x:e,y:t,z:n,vx:r*(1.2+this.rand()*2)+(this.rand()-.5)*1.6,vy:i*1.2+.4+this.rand()*1.1,vz:a*(1.2+this.rand()*2)+(this.rand()-.5)*1.6,life:.35+this.rand()*.35,s0:.09,s1:(o?.62:.42)+this.rand()*.2,tex:`smoke`,tint:c%3==0?5904400:4002317,op:.62,grav:-1.2,drag:2.4,fadeIn:.015});this.dustImpact(e,t,n,r,.2,a,8679518)}muzzleSmoke(e,t,n,r=0,i=0){this.spawn({x:e+r*.3,y:t,z:n+i*.3,vx:r*1.4+(this.rand()-.5)*.3,vy:.4+this.rand()*.3,vz:i*1.4+(this.rand()-.5)*.3,life:.42+this.rand()*.2,s0:.12,s1:.55,tex:`smoke`,tint:0xb8aa98,op:.22,drag:2.2,fadeIn:.02})}sparks(e,t,n,r=0,i=1,a=0,o=4,s=0xffc477){for(let c=0;c<o;c++)this.spawn({x:e,y:t,z:n,vx:r*(1+this.rand()*3)+(this.rand()-.5)*5,vy:i*2+this.rand()*3.2,vz:a*(1+this.rand()*3)+(this.rand()-.5)*5,life:.18+this.rand()*.22,s0:.09,s1:.02,tex:`spark`,tint:s,op:.95,blend:`add`,grav:9,drag:.8,fadeIn:.005,rotSpeed:2})}bulletHole(e,t,n,r=0,i=1,a=0,o=1){let s=this.holes[this.holeCursor],c=this.holeCursor;this.holeCursor=(this.holeCursor+1)%this.MAX_HOLES,s.visible=!0,s.position.set(e+r*.014,t+i*.014,n+a*.014),_3.set(e+r,t+i,n+a),s.lookAt(_3),s.rotateZ(this.rand()*Math.PI*2);let l=(.85+this.rand()*.5)*o;s.scale.set(l,l,1),s.renderOrder=3+c%3*.01}scorch(e,t,n=2.6){let r=this.scorches[this.scorchCursor],i=this.scorchCursor;this.scorchCursor=(this.scorchCursor+1)%this.MAX_SCORCH,r.visible=!0,r.position.set(e,.04+i*.0015,t),r.rotation.y=this.rand()*Math.PI*2,r.scale.set(n*2.1,1,n*2.1),r.material.opacity=.9}tracer(e,t,n=0xffd48c,r=.065,i=.85){let a=this.tracers[this.tracerCursor];this.tracerCursor=(this.tracerCursor+1)%this.MAX_TRACERS;let o=a.geo.attributes.position.array;o[0]=e.x,o[1]=e.y,o[2]=e.z,o[3]=t.x,o[4]=t.y,o[5]=t.z,a.geo.attributes.position.needsUpdate=!0,a.mat.color.set(n),a.mat.opacity=i,a.line.visible=!0,a.active=!0,a.age=0,a.life=r,a.opacity=i}flash(e,t,n,r=0xffa24a,i=260,a=.32,o=26){let s=this.lights[this.lightCursor];this.lightCursor=(this.lightCursor+1)%this.lights.length,s.light.color.set(r),s.light.distance=o,s.light.intensity=i,s.light.position.set(e,t,n),s.active=!0,s.age=0,s.life=a,s.peak=i}explosion(e,t,n,r={}){let i=r.power??1,a=r.radius??6;this.spawn({x:e,y:t+.4,z:n,life:.2,s0:2.2*i,s1:9.5*i,tex:`glow`,tint:0xffe0a8,op:1,blend:`add`,drag:0,fadeIn:.01}),this.spawn({x:e,y:t+.5,z:n,life:.3,s0:1.2*i,s1:5.5*i,tex:`muzzleA`,tint:0xffb055,op:.95,blend:`add`,drag:0,rotSpeed:1.4,fadeIn:.01});for(let r=0;r<10;r++){let i=this.rand()*Math.PI*2,a=this.rand()*1.4;this.spawn({x:e+Math.cos(i)*a*.5,y:t+.3+this.rand()*.7,z:n+Math.sin(i)*a*.5,vx:Math.cos(i)*(1.6+this.rand()*3.2),vy:1.4+this.rand()*3,vz:Math.sin(i)*(1.6+this.rand()*3.2),life:.36+this.rand()*.34,s0:.9+this.rand()*.6,s1:3.1+this.rand()*1.5,tex:r%3==0?`muzzleB`:`glow`,tint:r%2?0xff8a2e:0xffc068,op:.9,blend:`add`,grav:-1,drag:2.6,fadeIn:.02})}for(let r=0;r<12;r++){let i=this.rand()*Math.PI*2,o=this.rand()*a*.32;this.spawn({x:e+Math.cos(i)*o,y:t+.4+this.rand()*1.2,z:n+Math.sin(i)*o,vx:Math.cos(i)*(.5+this.rand()*1.4),vy:.7+this.rand()*1.7,vz:Math.sin(i)*(.5+this.rand()*1.4),life:1.2+this.rand()*1.4,s0:1+this.rand()*.8,s1:3.6+this.rand()*2,tex:`smoke`,tint:r%3==0?2893346:4931896,op:.62,grav:-.15,drag:.9,fadeIn:.05,rotSpeed:.35})}this.sparks(e,t+.3,n,0,1,0,18,0xffb463);for(let t=0;t<8;t++){let r=t/8*Math.PI*2+this.rand()*.4;this.spawn({x:e+Math.cos(r)*a*.35,y:.2,z:n+Math.sin(r)*a*.35,vx:Math.cos(r)*2.4,vy:.25,vz:Math.sin(r)*2.4,life:1.1+this.rand()*.7,s0:.6,s1:2.4,tex:`smoke`,tint:0x9c876d,op:.36,drag:1.7,grav:0,fadeIn:.04})}this.scorch(e,n,a*.42*i),this.flash(e,t+1.4,n,0xffa24a,420*i,.34,28)}firePuff(e,t,n,r=1){let i=(this.rand()-.5)*.24,a=(this.rand()-.5)*.24;this.spawn({x:e+i,y:t+.05,z:n+a,vx:(this.rand()-.5)*.35,vy:.9+this.rand()*.7,vz:(this.rand()-.5)*.35,life:.24+this.rand()*.22,s0:(.28+this.rand()*.2)*r,s1:(.06+this.rand()*.1)*r,tex:this.rand()<.35?`muzzleB`:`glow`,tint:this.rand()<.4?0xffb040:0xff7a22,op:.7,blend:`add`,drag:.5,fadeIn:.02,scaleMul:1.7,rotSpeed:1.2}),this.rand()<.14&&this.spawn({x:e+i,y:t+.2,z:n+a,vx:(this.rand()-.5)*.6,vy:1.4+this.rand()*1.2,vz:(this.rand()-.5)*.6,life:.7+this.rand()*.5,s0:.05,s1:.02,tex:`spark`,tint:0xffa040,op:.9,blend:`add`,drag:.4})}ambientSmoke(e,t,n,r=1,i=4865332,a=.4,o=3,s=1.2){this.spawn({x:e,y:t,z:n,vx:.3+(this.rand()-.5)*.2,vy:s,vz:(this.rand()-.5)*.2,life:o+this.rand()*.8,s0:r*.45,s1:r*1.9,tex:`smoke`,tint:i,op:a,drag:.12,fadeIn:.3,rotSpeed:.12})}update(e){this.time+=e;for(let t of this.parts){if(!t.active)continue;if(t.age+=e,t.age>=t.life){t.active=!1,t.s.visible=!1;continue}let n=t.age/t.life,r=Math.exp(-t.drag*e);t.vx*=r,t.vz*=r,t.vy=t.vy*r-t.grav*e,t.sx+=t.vx*e,t.sy+=t.vy*e,t.sz+=t.vz*e,t.floor!=null&&t.sy<t.floor&&(t.sy=t.floor,t.vy=0);let i=1-(1-n)*(1-n),a=t.s0+(t.s1-t.s0)*i;t.s.position.set(t.sx,t.sy,t.sz),t.s.scale.set(a,a,1);let o=t.op;n<t.fadeIn&&t.fadeIn>0&&(o*=n/t.fadeIn),n>.55&&(o*=Math.max(0,1-(n-.55)/.45)),t.m.opacity=o,t.rot+=t.rotSpeed*e,t.m.rotation=t.rot}for(let t of this.tracers)t.active&&(t.age+=e,t.age>=t.life?(t.active=!1,t.line.visible=!1):t.mat.opacity=t.opacity*(1-t.age/t.life));for(let t of this.lights){if(!t.active)continue;if(t.age+=e,t.age>=t.life){t.active=!1,t.light.intensity=0;continue}let n=t.age/t.life;t.light.intensity=t.peak*(1-n)*(1-n)}}reset(){for(let e of this.parts)e.active=!1,e.s.visible=!1;for(let e of this.holes)e.visible=!1;for(let e of this.scorches)e.visible=!1,e.material.opacity=0;for(let e of this.tracers)e.active=!1,e.line.visible=!1;for(let e of this.lights)e.active=!1,e.light.intensity=0}},y3=class{constructor(){this.ctx=null,this.ready=!1,this.sfxOn=!0,this.musicOn=!0,this.paused=!1,this._lastStep=0,this._ambTimer=null,this._windGain=null,this._droneGain=null}async init(){if(this.ctx){this.ctx.state===`suspended`&&await this.ctx.resume().catch(()=>{});return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{this.ctx=new e}catch{return}let t=this.ctx;t.state===`suspended`&&await t.resume().catch(()=>{}),this.master=t.createGain(),this.master.gain.value=.85,this.compressor=t.createDynamicsCompressor(),this.compressor.threshold.value=-16,this.compressor.knee.value=18,this.compressor.ratio.value=5,this.compressor.attack.value=.003,this.compressor.release.value=.22,this.master.connect(this.compressor),this.compressor.connect(t.destination),this.sfxGain=t.createGain(),this.sfxGain.gain.value=+!!this.sfxOn,this.sfxGain.connect(this.master),this.musicGain=t.createGain(),this.musicGain.gain.value=+!!this.musicOn,this.musicGain.connect(this.master),this.convolver=t.createConvolver(),this.convolver.buffer=this._makeImpulse(2.4,2.8),this.reverbGain=t.createGain(),this.reverbGain.gain.value=.52,this.convolver.connect(this.reverbGain),this.reverbGain.connect(this.master),this.reverbSend=t.createGain(),this.reverbSend.gain.value=.3,this.reverbSend.connect(this.convolver),this.noiseBuffer=this._makeNoise(2.5),this.ready=!0,this._startAmbient(),this._scheduleAmbientEvents()}_makeNoise(e){let t=this.ctx,n=Math.floor(t.sampleRate*e),r=t.createBuffer(1,n,t.sampleRate),i=r.getChannelData(0),a=0;for(let e=0;e<n;e++){let t=Math.random()*2-1;a=(a+.02*t)/1.02,i[e]=t*.72+a*2.6}return r}_makeImpulse(e,t){let n=this.ctx,r=n.sampleRate,i=Math.floor(r*e),a=n.createBuffer(2,i,r);for(let e=0;e<2;e++){let n=a.getChannelData(e);for(let e=0;e<i;e++){let a=e/i,o=e<r*.08&&Math.random()<.004?(Math.random()*2-1)*.9:0;n[e]=((Math.random()*2-1)*.55+o)*(1-a)**t}}return a}_startAmbient(){let e=this.ctx,t=e.createBufferSource();t.buffer=this.noiseBuffer,t.loop=!0;let n=e.createBiquadFilter();n.type=`bandpass`,n.frequency.value=340,n.Q.value=.55;let r=e.createGain();r.gain.value=.085,t.connect(n).connect(r).connect(this.musicGain);let i=e.createOscillator();i.frequency.value=.09;let a=e.createGain();a.gain.value=.045,i.connect(a).connect(r.gain),i.start();let o=e.createOscillator();o.frequency.value=.053;let s=e.createGain();s.gain.value=130,o.connect(s).connect(n.frequency),o.start();let c=e.createBufferSource();c.buffer=this.noiseBuffer,c.loop=!0;let l=e.createBiquadFilter();l.type=`highpass`,l.frequency.value=2400;let u=e.createGain();u.gain.value=.017,c.connect(l).connect(u).connect(this.musicGain),c.start(),this._windGain=r;let d=e.createGain();d.gain.value=.075;let f=e.createBiquadFilter();f.type=`lowpass`,f.frequency.value=170,f.Q.value=1.2,f.connect(d).connect(this.musicGain);for(let[t,n,r]of[[43.65,`sine`,.5],[65.41,`triangle`,.24],[87.31,`sine`,.16],[130.81,`sawtooth`,.045]]){let i=e.createOscillator();i.type=n,i.frequency.value=t;let a=e.createGain();a.gain.value=r,i.connect(a).connect(f),i.start()}let p=e.createOscillator();p.frequency.value=.06;let m=e.createGain();m.gain.value=55,p.connect(m).connect(f.frequency),p.start(),this._droneGain=d,this._droneFilter=f}_scheduleAmbientEvents(){let e=()=>{if(this.ctx&&this.ctx.state===`running`&&!this.paused){let e=Math.random();e<.5?this.distantArtillery():e<.8?this.distantBurst():this.radioStatic(.18,.035)}this._ambTimer=window.setTimeout(e,4200+Math.random()*5200)};this._ambTimer=window.setTimeout(e,3200)}setPaused(e){if(this.paused=e,!this.ctx)return;let t=this.ctx.currentTime;this.musicGain&&this.musicGain.gain.setTargetAtTime(e?.28:+!!this.musicOn,t,.12),this.sfxGain&&this.sfxGain.gain.setTargetAtTime(e?0:+!!this.sfxOn,t,.05)}setSfx(e){this.sfxOn=e,this.sfxGain&&this.sfxGain.gain.setTargetAtTime(this.paused?0:+!!e,this.ctx.currentTime,.04)}setMusic(e){if(this.musicOn=e,this.musicGain){let t=this.paused?e?.28:0:+!!e;this.musicGain.gain.setTargetAtTime(t,this.ctx.currentTime,.12)}}suspend(){this.ctx&&this.ctx.state===`running`&&this.ctx.suspend().catch(()=>{})}resume(){this.ctx&&this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{})}_noise(e,t,n,{type:r=`highpass`,freq:i=800,q:a=.7,pan:o=0,dest:s=null,rev:c=0,rate:l=1,attack:u=.002,curve:d=2.2}={}){let f=this.ctx,p=f.createBufferSource();p.buffer=this.noiseBuffer,p.playbackRate.value=l;let m=f.createBiquadFilter();m.type=r,m.frequency.value=i,m.Q.value=a;let h=f.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),e+u),h.gain.exponentialRampToValueAtTime(1e-4,e+u+t*d),p.connect(m).connect(h);let g=h;if(o&&f.createStereoPanner){let e=f.createStereoPanner();e.pan.value=o,h.connect(e),g=e}if(g.connect(s||this.sfxGain),c>0){let e=f.createGain();e.gain.value=c,g.connect(e).connect(this.reverbSend)}return p.start(e,Math.random()*1.6,t*d+u+.04),{src:p,f:m,g:h}}_tone(e,{f0:t=440,f1:n=t,dur:r=.1,peak:i=.3,type:a=`sine`,pan:o=0,rev:s=0,attack:c=.004,curve:l=2,dest:u=null}={}){let d=this.ctx,f=d.createOscillator();f.type=a,f.frequency.setValueAtTime(t,e),f.frequency.exponentialRampToValueAtTime(Math.max(1,n),e+r);let p=d.createGain();p.gain.setValueAtTime(1e-4,e),p.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),e+c),p.gain.exponentialRampToValueAtTime(1e-4,e+r*l),f.connect(p);let m=p;if(o&&d.createStereoPanner){let e=d.createStereoPanner();e.pan.value=o,p.connect(e),m=e}if(m.connect(u||this.sfxGain),s>0){let e=d.createGain();e.gain.value=s,m.connect(e).connect(this.reverbSend)}return f.start(e),f.stop(e+r*l+.05),{o:f,g:p}}_ok(){return this.ready&&this.ctx&&this.ctx.state===`running`}gunshot(e=`rifle`,{dist:t=0,pan:n=0,enemy:r=!1}={}){if(!this._ok()||!this.sfxOn)return;let i=this.ctx.currentTime+.002,a=r?Math.max(.12,1/(1+t*.085)):1,o=(r?.62:.92)*a,s=e===`rifle`,c=r?5200:8200;this._noise(i,s?.13:.075,.95*o,{type:`bandpass`,freq:s?2600:3100,q:.55,pan:n,rev:r?.28:.22,attack:.001,curve:1.8}),this._noise(i,s?.06:.04,.85*o,{type:`highpass`,freq:s?1600:2200,q:.6,pan:n,attack:5e-4,curve:1.6}),this._noise(i+.004,s?.2:.11,.6*o,{type:`lowpass`,freq:c,q:.8,pan:n,rev:.2,attack:.001,curve:2}),this._tone(i,{f0:s?185:230,f1:s?46:74,dur:s?.15:.085,peak:s?.95*o:.72*o,type:`sine`,pan:n,curve:1.8,attack:.001}),r||(this._noise(i+(s?.045:.03),.03,.22,{type:`bandpass`,freq:3600,q:2.2,pan:0,curve:1.5}),this._tone(i+(s?.048:.032),{f0:1500,f1:720,dur:.028,peak:.07,type:`square`,curve:2.2})),this._noise(i+.02,.42,.2*o,{type:`lowpass`,freq:r?700:1100,q:.6,pan:n,rev:.55,attack:.015,curve:1.4,rate:.6})}dryFire(){if(!this._ok())return;let e=this.ctx.currentTime;this._noise(e,.025,.22,{type:`highpass`,freq:2600,q:2,curve:1.5}),this._tone(e,{f0:900,f1:420,dur:.03,peak:.08,type:`square`,curve:2})}reload(e,t=1){if(!this._ok()||!this.sfxOn)return;let n=this.ctx.currentTime;e===`start`?(this._noise(n+.05,.08,.2,{type:`bandpass`,freq:1800,q:1.2,dest:this.sfxGain}),this._tone(n+.12,{f0:520,f1:240,dur:.05,peak:.08,type:`square`,curve:1.8})):e===`magOut`?(this._noise(n,.06,.3,{type:`bandpass`,freq:1200,q:1.5,rev:.1}),this._tone(n,{f0:340,f1:160,dur:.07,peak:.1,type:`triangle`})):e===`magIn`?(this._noise(n,.045,.4,{type:`bandpass`,freq:1900,q:2.5,rev:.12}),this._tone(n,{f0:260,f1:130,dur:.06,peak:.16,type:`square`}),this._noise(n+.07,.035,.3,{type:`highpass`,freq:3e3,q:1.5,rev:.1})):e===`bolt`?(this._noise(n,.055,.42,{type:`bandpass`,freq:2400,q:2.2,rev:.15}),this._tone(n+.05,{f0:720,f1:380,dur:.045,peak:.18,type:`square`}),this._noise(n+.1,.05,.36,{type:`bandpass`,freq:1700,q:2,rev:.12})):e===`done`&&this._noise(n,.035,.16,{type:`highpass`,freq:3200,q:2})}weaponSwitch(){if(!this._ok()||!this.sfxOn)return;let e=this.ctx.currentTime;this._noise(e,.16,.13,{type:`bandpass`,freq:900,q:.8,attack:.04,curve:1.6}),this._noise(e+.27,.05,.25,{type:`bandpass`,freq:2300,q:2,rev:.1}),this._tone(e+.3,{f0:620,f1:300,dur:.04,peak:.08,type:`square`})}grenadeThrow(){if(!this._ok()||!this.sfxOn)return;let e=this.ctx.currentTime;this._noise(e,.18,.16,{type:`bandpass`,freq:700,q:.7,attack:.03,curve:1.7}),this._tone(e+.05,{f0:180,f1:80,dur:.09,peak:.12,type:`triangle`}),this._tone(e+.1,{f0:2800,f1:2e3,dur:.09,peak:.06,type:`sine`,curve:2.5})}grenadeBounce(){if(!this._ok()||!this.sfxOn)return;let e=this.ctx.currentTime;this._tone(e,{f0:480,f1:260,dur:.045,peak:.08,type:`triangle`,curve:2}),this._noise(e,.03,.1,{type:`bandpass`,freq:1900,q:2,curve:1.6})}explosion({dist:e=0,pan:t=0,power:n=1}={}){if(!this._ok()||!this.sfxOn)return;let r=this.ctx.currentTime+.004,i=n*Math.max(.18,1/(1+e*.055));this._noise(r,.12,+i,{type:`highpass`,freq:900,q:.5,pan:t,rev:.5,attack:.001,curve:1.8});let a=this._noise(r,1.15,.95*i,{type:`lowpass`,freq:1500,q:.8,pan:t,rev:.75,attack:.003,curve:1.6,rate:.72});a.f.frequency.setValueAtTime(1600,r),a.f.frequency.exponentialRampToValueAtTime(90,r+.9),this._tone(r,{f0:92,f1:24,dur:.85,peak:1.15*i,type:`sine`,pan:t,curve:1.6,rev:.3,attack:.002}),this._tone(r+.02,{f0:160,f1:38,dur:.25,peak:.6*i,type:`triangle`,pan:t,curve:1.8});for(let e=0;e<8;e++){let e=.15+Math.random()*.65;this._noise(r+e,.04+Math.random()*.05,(.12+Math.random()*.14)*i,{type:`bandpass`,freq:1400+Math.random()*2600,q:1.4,pan:t+(Math.random()-.5)*.5,rev:.2,curve:1.6})}}bulletWhiz(e=0){if(!this._ok()||!this.sfxOn)return;let t=this.ctx.currentTime,n=this._noise(t,.09,.22,{type:`bandpass`,freq:3600,q:3.2,pan:e,attack:.03,curve:1.4,rev:.15});n.f.frequency.setValueAtTime(4800,t),n.f.frequency.exponentialRampToValueAtTime(1300,t+.12)}impact(e=`dust`,t=0,n=0){if(!this._ok()||!this.sfxOn)return;let r=this.ctx.currentTime,i=Math.max(.08,1/(1+t*.12));e===`metal`?(this._tone(r,{f0:1700+Math.random()*900,f1:600+Math.random()*300,dur:.12,peak:.12*i,type:`triangle`,pan:n,curve:2.2,rev:.25}),this._noise(r,.035,.2*i,{type:`highpass`,freq:3500,q:1.2,pan:n,curve:1.5})):e===`flesh`?this._noise(r,.06,.2*i,{type:`lowpass`,freq:700,q:1,pan:n,curve:1.6}):this._noise(r,.06,.16*i,{type:`bandpass`,freq:800,q:.8,pan:n,curve:1.5,rev:.12})}hitmarker(e=!1,t=!1){if(!this._ok()||!this.sfxOn)return;let n=this.ctx.currentTime;this._tone(n,{f0:e?2e3:1350,f1:e?2700:1500,dur:.035,peak:.16,type:`square`,curve:2.2,attack:.001}),e&&this._tone(n+.045,{f0:2500,f1:3200,dur:.045,peak:.12,type:`square`,curve:2.2,attack:.001}),t&&(this._tone(n+.055,{f0:620,f1:240,dur:.11,peak:.26,type:`triangle`,curve:1.9}),this._noise(n+.055,.12,.2,{type:`bandpass`,freq:500,q:.9,curve:1.7,rev:.25}))}hurt(){if(!this._ok()||!this.sfxOn)return;let e=this.ctx.currentTime;this._tone(e,{f0:120,f1:48,dur:.2,peak:.45,type:`sine`,curve:1.8}),this._noise(e,.13,.28,{type:`lowpass`,freq:480,q:.8,curve:1.6}),this._noise(e+.02,.06,.1,{type:`bandpass`,freq:2200,q:2.5,curve:1.8})}heartbeat(){if(!this._ok()||!this.sfxOn)return;let e=this.ctx.currentTime;this._tone(e,{f0:58,f1:40,dur:.14,peak:.34,type:`sine`,curve:1.8}),this._tone(e+.19,{f0:52,f1:36,dur:.16,peak:.24,type:`sine`,curve:1.8})}footstep(e=!1){if(!this._ok()||!this.sfxOn)return;let t=this.ctx.currentTime;if(t-this._lastStep<.18)return;this._lastStep=t;let n=e?.14:.085;this._noise(t,.075,n,{type:`lowpass`,freq:300+Math.random()*130,q:.9,attack:.004,curve:1.8}),this._noise(t+.018,.05,n*.4,{type:`bandpass`,freq:1500+Math.random()*500,q:.8,attack:.004,curve:1.5})}land(){if(!this._ok()||!this.sfxOn)return;let e=this.ctx.currentTime;this._noise(e,.11,.24,{type:`lowpass`,freq:260,q:.8,curve:1.8}),this._tone(e,{f0:95,f1:45,dur:.1,peak:.2,type:`sine`})}pickup(){if(!this._ok()||!this.sfxOn)return;let e=this.ctx.currentTime;this._tone(e,{f0:660,f1:720,dur:.07,peak:.12,type:`triangle`,curve:2.2}),this._tone(e+.08,{f0:880,f1:1040,dur:.11,peak:.12,type:`triangle`,curve:2.2}),this._noise(e,.06,.13,{type:`bandpass`,freq:1600,q:1.6,curve:1.6})}radioStatic(e=.16,t=.08){if(!this._ok())return;let n=this.ctx.currentTime;this._noise(n,e,t,{type:`bandpass`,freq:2300,q:.9,curve:1.4,attack:.005})}distantArtillery(){if(!this._ok())return;let e=this.ctx.currentTime+Math.random()*.5,t=(Math.random()-.5)*1.4;this._tone(e,{f0:72,f1:26,dur:1.1,peak:.2+Math.random()*.12,type:`sine`,pan:t,curve:1.7,rev:.6,attack:.02}),this._noise(e,1.4,.22,{type:`lowpass`,freq:190,q:.7,pan:t,rev:.75,attack:.03,curve:1.5,rate:.55})}distantBurst(){if(!this._ok())return;let e=this.ctx.currentTime;for(let t=0;t<4;t++)this._noise(e+t*.09+Math.random()*.03,.09,.06,{type:`bandpass`,freq:1300+Math.random()*800,q:.8,pan:(Math.random()-.5)*1.2,rev:.6,curve:1.4,rate:.65})}waveStart(e=1){if(!this._ok()||!this.sfxOn)return;let t=this.ctx.currentTime;this._noise(t,.25,.13,{type:`bandpass`,freq:2100,q:.8,curve:1.3,attack:.01}),this._tone(t+.16,{f0:880,f1:880,dur:.08,peak:.11,type:`square`,curve:1.8,rev:.15}),this._tone(t+.27,{f0:1175,f1:1175,dur:.12,peak:.11,type:`square`,curve:1.8,rev:.15}),this._tone(t+.5,{f0:73,f1:62,dur:1.5,peak:.26,type:`sine`,rev:.5,attack:.08,curve:1.5}),this._tone(t+.5,{f0:110,f1:96,dur:1.3,peak:.13,type:`triangle`,rev:.4,attack:.06,curve:1.5}),e>=4&&this._tone(t+.85,{f0:55,f1:48,dur:1.6,peak:.3,type:`sine`,rev:.45,attack:.05,curve:1.5})}waveClear(){if(!this._ok()||!this.sfxOn)return;let e=this.ctx.currentTime;this._noise(e,.2,.09,{type:`bandpass`,freq:2e3,q:.8,attack:.01,curve:1.3}),[523.25,659.25,783.99,1046.5].forEach((t,n)=>{this._tone(e+.14+n*.1,{f0:t,f1:t,dur:.28,peak:.08,type:`triangle`,curve:2.2,rev:.3,attack:.01})})}victory(){if(!this._ok()||!this.sfxOn)return;let e=this.ctx.currentTime;[[130.81,196,261.63],[146.83,220,293.66],[174.61,261.63,349.23],[196,293.66,392]].forEach((t,n)=>{t.forEach(t=>this._tone(e+n*.42,{f0:t,f1:t,dur:1.8,peak:.07,type:`triangle`,attack:.12,curve:1.4,rev:.45}))}),this._tone(e,{f0:65.4,f1:65.4,dur:2.6,peak:.2,type:`sine`,attack:.1,rev:.5,curve:1.3})}defeat(){if(!this._ok()||!this.sfxOn)return;let e=this.ctx.currentTime;[110,98,82.4,65.4].forEach((t,n)=>{this._tone(e+n*.36,{f0:t,f1:t*.94,dur:1.3,peak:.18,type:`sawtooth`,attack:.05,curve:1.5,rev:.4}),this._tone(e+n*.36,{f0:t/2,f1:t/2,dur:1.4,peak:.22,type:`sine`,attack:.04,curve:1.4,rev:.3})}),this._noise(e,1.7,.22,{type:`lowpass`,freq:220,q:.7,attack:.12,curve:1.2,rev:.5,rate:.5})}uiClick(){if(!this._ok())return;let e=this.ctx.currentTime;this._tone(e,{f0:620,f1:840,dur:.035,peak:.06,type:`triangle`,curve:2})}radioBeep(){if(!this._ok()||!this.sfxOn)return;let e=this.ctx.currentTime;this._tone(e,{f0:1040,f1:1040,dur:.06,peak:.07,type:`square`,curve:1.8}),this._tone(e+.09,{f0:780,f1:780,dur:.08,peak:.06,type:`square`,curve:1.8})}},X=e=>document.getElementById(e),b3=(e,t,n)=>Math.max(t,Math.min(n,e)),x3=e=>String(e).padStart(2,`0`),S3=e=>Math.round(e).toLocaleString(`en-US`),C3=e=>`${x3(Math.floor(e/60))}:${x3(Math.floor(e%60))}`,w3=(e,t)=>{e&&e.textContent!==t&&(e.textContent=t)},T3=()=>new Promise(e=>requestAnimationFrame(()=>e())),E3=e=>new Promise(t=>setTimeout(t,e));function e6(e,t){try{let n=localStorage.getItem(e);return n?JSON.parse(n):t}catch{return t}}function t6(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}var n6=X(`game-canvas`),r6=X(`loading-screen`),i6=X(`load-bar-fill`),a6=X(`load-status`),o6=X(`menu`),s6=X(`hud`),c6=X(`pause`),l6=X(`result`),u6=X(`mobile-controls`),d6=X(`lock-hint`),f6=X(`fx-flash`),p6=X(`fx-damage`),m6=X(`fx-lowhealth`),Z={hudWave:X(`hud-wave`),hudEnemies:X(`hud-enemies`),hudWaveFill:X(`hud-wave-fill`),hudScore:X(`hud-score`),hudKills:X(`hud-kills`),waveBanner:X(`wave-banner`),wbKicker:document.querySelector(`#wave-banner .wb-kicker`),wbTitle:X(`wb-title`),wbSub:X(`wb-sub`),subtitle:X(`subtitle`),subtitleSpeaker:X(`subtitle-speaker`),subtitleText:X(`subtitle-text`),killfeed:X(`killfeed`),crosshair:X(`crosshair`),hitmarker:X(`hitmarker`),reloadRing:X(`reload-ring`),reloadRingFg:X(`reload-ring-fg`),damageArrow:X(`damage-arrow`),spreadToast:X(`spread-toast`),healthNum:X(`hud-health-num`),healthFill:X(`hud-health-fill`),healthBar:document.querySelector(`.health-bar`),stanceLabel:X(`stance-label`),regenLabel:X(`regen-label`),weaponAr:X(`hud-weapon-ar`),weaponEn:X(`hud-weapon-en`),weaponSvgRifle:X(`weapon-svg-rifle`),weaponSvgPistol:X(`weapon-svg-pistol`),ammoMag:X(`hud-ammo-mag`),ammoReserve:X(`hud-ammo-reserve`),fireMode:X(`hud-fire-mode`),ammoPips:X(`ammo-pips`),ammoCount:document.querySelector(`.ammo-count`),grenades:X(`hud-grenades`),tGrenadeCount:X(`tbtn-grenade-count`),pauseSub:X(`pause-sub`),resultCard:document.querySelector(`#result .result-card`),resultStamp:X(`result-stamp`),resultKicker:X(`result-kicker`),resultTitle:X(`result-title`),resultDesc:X(`result-desc`),resultRank:X(`result-rank`),resultScore:X(`result-score`),resultKills:X(`result-kills`),resultHeadshots:X(`result-headshots`),resultAccuracy:X(`result-accuracy`),resultWaves:X(`result-waves`),resultTime:X(`result-time`),resultBest:X(`result-best`),menuBestScore:X(`menu-best-score`),menuBestRank:X(`menu-best-rank`),settingsModal:X(`settings-modal`),controlsModal:X(`controls-modal`),setSens:X(`set-sens`),setSensVal:X(`set-sens-val`),setQuality:X(`set-quality`),setSfx:X(`set-sfx`),setMusic:X(`set-music`),joystick:X(`joystick`),joyKnob:X(`joystick-knob`),btnGrenade:X(`btn-grenade`),btnSwitch:X(`btn-switch`),btnCrouch:X(`btn-crouch`),btnJump:X(`btn-jump`),btnReload:X(`btn-reload`),btnAds:X(`btn-ads`),btnFire:X(`btn-fire`)},h6=`sandstorm-zero-hour-settings-v1`,g6=`sandstorm-zero-hour-best-v1`,_6={low:1,medium:1.35,high:2},v6=/Android|iPhone|iPad|iPod|Mobile|Silk|Kindle/i.test(navigator.userAgent||``),y6=window.matchMedia?.(`(pointer: coarse)`).matches??!1,b6=v6||y6,x6={sens:1,quality:b6?`medium`:`high`,sfx:!0,music:!0},S6=e6(h6,null),C6={...x6};S6&&typeof S6==`object`&&(typeof S6.sens==`number`&&(C6.sens=b3(S6.sens,.3,2)),[`low`,`medium`,`high`].includes(S6.quality)&&(C6.quality=S6.quality),typeof S6.sfx==`boolean`&&(C6.sfx=S6.sfx),typeof S6.music==`boolean`&&(C6.music=S6.music));var w6=new y3;w6.setSfx(C6.sfx),w6.setMusic(C6.music);var T6=null,E6=null,eb=null,Q=null,tb=null,nb=null,rb=null,ib=[],ab=`loading`,ob=performance.now(),sb=0,cb=0,lb=0,ub=!1,db=!1,fb=!1,pb=!1,mb=!1,hb=!1,gb=!1,_b=!1,vb=0,yb=new Set,bb={x:0,y:0,len:0},xb={reload:!1,grenade:!1,switchWeapon:!1,weaponSelect:null},Sb={score:0,kills:0,headshots:0,shots:0,hits:0},Cb=0,wb=``,Tb=0,Eb=0,e8=0,t8=0,n8=0,r8=``,i8=[],a8=[{title:`الموجة الأولى`,sub:`استطلاع مسلح — صد الهجوم`,radio:`حركة مشاة من البوابة الشمالية. لا تدعهم يقتربون من نقطة العبور.`,order:[`rifle`,`rifle`,`runner`,`rifle`,`rifle`,`rifle`],interval:1.35,maxAlive:4},{title:`الموجة الثانية`,sub:`تعزيزات من الأزقة الجانبية`,radio:`تعزيزات قادمة من الأزقة الجانبية — راقب الجناحين.`,order:[`runner`,`rifle`,`runner`,`rifle`,`heavy`,`rifle`,`runner`,`rifle`],interval:1.15,maxAlive:5},{title:`الموجة الثالثة`,sub:`اندفاع سريع — حافظ على موقعك`,radio:`مهاجمون سريعون! حافظ على مسافة آمنة واستخدم التحصينات.`,order:[`runner`,`runner`,`rifle`,`runner`,`heavy`,`rifle`,`runner`,`rifle`,`rifle`,`heavy`],interval:1,maxAlive:6},{title:`الموجة الرابعة`,sub:`حرس ثقيل يتقدم — استخدم القنابل`,radio:`حرس ثقيل يتقدم. استهدف الرؤوس أو استخدم البراميل الحمراء.`,order:[`rifle`,`heavy`,`runner`,`runner`,`rifle`,`heavy`,`runner`,`rifle`,`rifle`,`runner`,`rifle`],interval:.92,maxAlive:6},{title:`الموجة الأخيرة`,sub:`قائد الجحيم الأسود — اقضِ عليه`,radio:`القائد يتقدم من البوابة الشمالية مع حرسه. أسقطه مهما كلّف الثمن.`,order:[`boss`,`rifle`,`runner`,`heavy`,`rifle`,`runner`,`heavy`,`runner`,`rifle`,`rifle`],interval:1.25,maxAlive:6}],o8=[`أحسنت. موجتهم انكسرت… لكن هناك المزيد.`,`الجناحان آمنان مؤقتاً. أعد التلقيم واستعد.`,`ثلاث موجات صمدتها. لا تتراخَ الآن.`,`تبقّت الموجة الأخيرة — القائد قادم.`],$={phase:`idle`,index:0,queue:[],total:0,spawnTimer:0,breakT:0,maxAlive:4};function s8(){document.body.classList.toggle(`is-mobile`,b6),document.body.classList.toggle(`landscape`,window.innerWidth>=window.innerHeight),document.body.classList.toggle(`portrait`,window.innerWidth<window.innerHeight)}function c8(){if(!T6)return;let e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight);T6.setSize(e,t,!1),E6&&(E6.aspect=e/t,E6.updateProjectionMatrix()),tb?.vm?.camera&&(tb.vm.camera.aspect=e/t,tb.vm.camera.updateProjectionMatrix()),document.body.classList.toggle(`landscape`,e>=t),document.body.classList.toggle(`portrait`,e<t)}function l8(){if(!T6)return;let e=_6[C6.quality]||2;T6.setPixelRatio(Math.min(window.devicePixelRatio||1,e)),eb&&eb.applyQuality(C6.quality),c8()}function u8(){let e=e6(g6,null);return!e||typeof e.score!=`number`?null:e}function d8(){let e=u8();if(e&&e.score>0){Z.menuBestScore.textContent=S3(e.score);let t=[`أعلى تقدير: ${e.rank}`,`${S3(e.kills||0)} قتلة`];e.victory&&t.push(`مهمة مكتملة`),Z.menuBestRank.textContent=t.join(` · `)}else Z.menuBestScore.textContent=`—`,Z.menuBestRank.textContent=`لم تُنفَّذ أي مهمة بعد`}function f8(){if(!Z.setSens)return;Z.setSens.value=String(C6.sens),Z.setSensVal.textContent=Number(C6.sens).toFixed(2);let e=(C6.sens-.3)/1.7*100;Z.setSens.style.setProperty(`--fill`,`${e.toFixed(1)}%`),Z.setQuality.querySelectorAll(`button`).forEach(e=>{e.classList.toggle(`active`,e.dataset.q===C6.quality)}),Z.setSfx.classList.toggle(`on`,C6.sfx),Z.setSfx.setAttribute(`aria-checked`,String(C6.sfx)),Z.setMusic.classList.toggle(`on`,C6.music),Z.setMusic.setAttribute(`aria-checked`,String(C6.music))}function p8(){t6(h6,C6)}function m8(){w6.setSfx(C6.sfx),w6.setMusic(C6.music),w6.setPaused(ab===`paused`)}function h8(){let e=b6&&ab===`playing`;u6.classList.toggle(`hidden`,!e),u6.setAttribute(`aria-hidden`,String(!e))}function g8(){let e=ab===`playing`&&!b6&&!ub;d6.classList.toggle(`show`,e)}function _8(e){ab=e,o6.classList.toggle(`hidden`,ab!==`menu`),s6.classList.toggle(`hidden`,ab!==`playing`&&ab!==`paused`),c6.classList.toggle(`hidden`,ab!==`paused`),l6.classList.toggle(`hidden`,ab!==`result`),document.body.dataset.state=ab,h8(),g8()}function v8(e=1,t=.55){f6.style.transition=`none`,f6.style.opacity=String(e),f6.offsetWidth,f6.style.transition=`opacity ${t}s ease`,f6.style.opacity=`0`}function y8({num:e=null,kicker:t=null,title:n,sub:r,clear:i=!1,danger:a=!1}){e==null?t&&(Z.wbKicker.textContent=t):Z.wbKicker.innerHTML=`WAVE <span id="wb-num">${x3(e)}</span> / ${x3(a8.length)}`,Z.wbTitle.textContent=n,Z.wbSub.textContent=r||``,Z.waveBanner.classList.remove(`show`,`clear`,`danger`),Z.waveBanner.offsetWidth,Z.waveBanner.classList.add(`show`),Z.waveBanner.classList.toggle(`clear`,i),Z.waveBanner.classList.toggle(`danger`,a),clearTimeout(e8),e8=setTimeout(()=>Z.waveBanner.classList.remove(`show`),4100)}function b8(e,t,n=4400){w3(Z.subtitleSpeaker,e),w3(Z.subtitleText,t),Z.subtitle.classList.add(`show`),clearTimeout(Tb),Tb=setTimeout(()=>Z.subtitle.classList.remove(`show`),n)}function x8(e,t=1500){Z.spreadToast.textContent=e,Z.spreadToast.classList.add(`show`),clearTimeout(Eb),Eb=setTimeout(()=>Z.spreadToast.classList.remove(`show`),t)}function S8(e){w8();let t=X(e);t&&(t.classList.remove(`hidden`),w6.uiClick())}function C8(e){let t=X(e);t&&t.classList.add(`hidden`)}function w8(){Z.settingsModal.classList.add(`hidden`),Z.controlsModal.classList.add(`hidden`)}var T8=!1;function E8(){T8||(T8=!0,w6.init().then(()=>{m8()}))}function ex(){yb.clear(),_b=db=pb=fb=!1,xb.reload=!1,xb.grenade=!1,xb.switchWeapon=!1,xb.weaponSelect=null,bb.x=0,bb.y=0,bb.len=0,Z.joyKnob.style.transform=``,Z.joystick.classList.remove(`active`),Z.btnFire.classList.remove(`pressed`),ax=null}function tx(){gb=hb=mb=!1,Z.btnAds.classList.remove(`on`),Z.btnCrouch.classList.remove(`on`),Z.btnFire.classList.remove(`pressed`)}function nx(){if(!(b6||ab!==`playing`)&&document.pointerLockElement!==n6)try{let e=n6.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}}function rx(){if(document.pointerLockElement===n6)try{let e=document.exitPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}}window.addEventListener(`pointerdown`,E8,{once:!0,capture:!0}),window.addEventListener(`keydown`,E8,{once:!0,capture:!0}),document.addEventListener(`pointerlockchange`,()=>{ub=document.pointerLockElement===n6,g8(),ub||(pb=fb=!1,ab===`playing`&&!b6&&Sx())}),document.addEventListener(`mousemove`,e=>{ub&&ab===`playing`&&Q&&Q.look(e.movementX||0,e.movementY||0,C6.sens)}),document.addEventListener(`mousedown`,e=>{ub&&ab===`playing`&&(e.button===0?fb=!0:e.button===2&&(pb=!0))}),document.addEventListener(`mouseup`,e=>{e.button===0?fb=!1:e.button===2&&(pb=!1)}),document.addEventListener(`contextmenu`,e=>e.preventDefault());var ix=new Set([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`KeyR`,`KeyG`,`KeyQ`,`KeyC`,`KeyP`,`Space`,`ShiftLeft`,`ShiftRight`,`ControlLeft`,`ControlRight`,`Digit1`,`Digit2`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`]);window.addEventListener(`keydown`,e=>{if(ab===`playing`){if(ix.has(e.code)&&e.preventDefault(),e.repeat)return;switch(yb.add(e.code),e.code){case`Space`:_b=!0;break;case`KeyR`:xb.reload=!0;break;case`Digit1`:xb.weaponSelect=`rifle`;break;case`Digit2`:xb.weaponSelect=`pistol`;break;case`KeyQ`:xb.switchWeapon=!0;break;case`KeyG`:xb.grenade=!0;break;case`KeyC`:gb=!gb,w6.footstep(!1);break;case`Escape`:case`KeyP`:Sx()}}else if(e.code===`Escape`){if(!Z.settingsModal.classList.contains(`hidden`)){C8(`settings-modal`);return}if(!Z.controlsModal.classList.contains(`hidden`)){C8(`controls-modal`);return}ab===`paused`&&Cx()}}),window.addEventListener(`keyup`,e=>{yb.delete(e.code)}),window.addEventListener(`blur`,()=>{db=pb=fb=!1,ab===`playing`&&!b6&&Sx()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&ab===`playing`&&Sx()});var ax=null,ox=0,sx=0,cx=1.45;function lx(e){e.pointerId===ax&&(ax=null)}n6.addEventListener(`pointerdown`,e=>{if(ab===`playing`&&Q){if(e.pointerType===`touch`){if(b6||(b6=!0,document.body.classList.add(`is-mobile`),ex(),h8(),g8(),rx()),ax===null){ax=e.pointerId,ox=e.clientX,sx=e.clientY;try{n6.setPointerCapture(e.pointerId)}catch{}}e.preventDefault()}else e.pointerType===`mouse`&&nx()}}),n6.addEventListener(`pointermove`,e=>{if(e.pointerId!==ax||ab!==`playing`||!Q)return;let t=e.clientX-ox,n=e.clientY-sx;ox=e.clientX,sx=e.clientY,Q.look(t*cx,n*cx,C6.sens*.92)}),n6.addEventListener(`pointerup`,lx),n6.addEventListener(`pointercancel`,lx),n6.addEventListener(`lostpointercapture`,lx),n6.addEventListener(`click`,()=>{ab===`playing`&&!b6?nx():ab===`playing`&&!ub&&d6.classList.remove(`show`)});var ux=null,dx=0,fx=0,px=40;function mx(e,t){let n=e-dx,r=t-fx,i=Math.hypot(n,r);i>px&&(n=n/i*px,r=r/i*px),Z.joyKnob.style.transform=`translate(${n.toFixed(1)}px, ${r.toFixed(1)}px)`,bb.x=n/px,bb.y=r/px,bb.len=Math.min(1,Math.hypot(bb.x,bb.y))}function hx(){ux=null,bb.x=0,bb.y=0,bb.len=0,Z.joyKnob.style.transform=``,Z.joystick.classList.remove(`active`)}Z.joystick.addEventListener(`pointerdown`,e=>{if(ab!==`playing`)return;e.preventDefault(),e.stopPropagation(),ux=e.pointerId;let t=Z.joystick.getBoundingClientRect();dx=t.left+t.width/2,fx=t.top+t.height/2,px=t.width*.36,Z.joystick.classList.add(`active`);try{Z.joystick.setPointerCapture(e.pointerId)}catch{}mx(e.clientX,e.clientY)}),Z.joystick.addEventListener(`pointermove`,e=>{e.pointerId===ux&&(e.preventDefault(),mx(e.clientX,e.clientY))});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])Z.joystick.addEventListener(e,e=>{e.pointerId===ux&&hx()});function gx(e,t,n){let r=t=>{e.classList.remove(`pressed`),n&&n(t)};e.addEventListener(`pointerdown`,n=>{if(ab===`playing`){n.preventDefault(),n.stopPropagation();try{e.setPointerCapture(n.pointerId)}catch{}e.classList.add(`pressed`),t&&t(n)}}),e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`lostpointercapture`,r)}gx(Z.btnFire,()=>{db=!0},()=>{db=!1}),gx(Z.btnReload,()=>{xb.reload=!0}),gx(Z.btnSwitch,()=>{xb.switchWeapon=!0}),gx(Z.btnGrenade,()=>{xb.grenade=!0}),gx(Z.btnJump,()=>{_b=!0}),Z.btnAds.addEventListener(`pointerdown`,e=>{ab===`playing`&&(e.preventDefault(),e.stopPropagation(),mb=!mb,Z.btnAds.classList.toggle(`on`,mb),w6.uiClick())}),Z.btnCrouch.addEventListener(`pointerdown`,e=>{ab===`playing`&&(e.preventDefault(),e.stopPropagation(),hb=!hb,Z.btnCrouch.classList.toggle(`on`,hb),w6.footstep(!1))}),X(`btn-start`).addEventListener(`click`,()=>{w6.uiClick(),xx()}),X(`btn-controls`).addEventListener(`click`,()=>S8(`controls-modal`)),X(`btn-settings`).addEventListener(`click`,()=>S8(`settings-modal`)),X(`btn-pause`).addEventListener(`click`,()=>Sx()),X(`btn-resume`).addEventListener(`click`,()=>{w6.uiClick(),Cx()}),X(`btn-pause-settings`).addEventListener(`click`,()=>S8(`settings-modal`)),X(`btn-restart`).addEventListener(`click`,()=>{w6.uiClick(),xx()}),X(`btn-exit`).addEventListener(`click`,()=>{w6.uiClick(),wx()}),X(`btn-again`).addEventListener(`click`,()=>{w6.uiClick(),xx()}),X(`btn-result-menu`).addEventListener(`click`,()=>{w6.uiClick(),wx()}),document.querySelectorAll(`[data-close]`).forEach(e=>{e.addEventListener(`click`,()=>C8(e.dataset.close))});for(let e of[Z.settingsModal,Z.controlsModal])e.addEventListener(`pointerdown`,t=>{t.target===e&&e.classList.add(`hidden`)});document.querySelectorAll(`.modal .segmented button, .modal .switch`).forEach(e=>{e.addEventListener(`click`,()=>w6.uiClick())}),Z.setSens.addEventListener(`input`,()=>{C6.sens=b3(parseFloat(Z.setSens.value)||1,.3,2),f8(),p8()}),Z.setQuality.querySelectorAll(`button`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.q;[`low`,`medium`,`high`].includes(t)&&(C6.quality=t,f8(),l8(),p8())})}),Z.setSfx.addEventListener(`click`,()=>{C6.sfx=!C6.sfx,f8(),m8(),p8()}),Z.setMusic.addEventListener(`click`,()=>{C6.music=!C6.music,f8(),m8(),p8()});function _x(){for(let e of eb.explosives)e.alive=!0,e.hp=40,e.group.visible=!0;eb.colliders.length=0;for(let e of ib)eb.colliders.push(e)}function vx(){n8=t8=0,p6.style.setProperty(`--damage`,`0`),m6.classList.remove(`active`),Z.damageArrow.style.opacity=`0`,Z.waveBanner.classList.remove(`show`,`clear`,`danger`),Z.subtitle.classList.remove(`show`),Z.killfeed.innerHTML=``,Z.spreadToast.classList.remove(`show`),Z.hitmarker.classList.remove(`show`,`head`,`kill`),Z.reloadRing.classList.remove(`show`),Z.crosshair.classList.remove(`enemy`,`ads`),Z.healthBar.classList.remove(`low`),Z.regenLabel.classList.remove(`warn`)}function yx(){w3(Z.hudScore,S3(Sb.score)),w3(Z.hudKills,String(Sb.kills))}function bx(){if(!tb)return;let e=tb.def,t=tb.curAmmo;w3(Z.ammoMag,String(t.mag)),w3(Z.ammoReserve,String(t.reserve)),w3(Z.weaponAr,e.nameAr),w3(Z.weaponEn,e.nameEn),w3(Z.fireMode,e.modeAr),Z.weaponSvgRifle.classList.toggle(`hidden`,e.id!==`rifle`),Z.weaponSvgPistol.classList.toggle(`hidden`,e.id!==`pistol`),w3(Z.grenades,String(tb.grenades)),w3(Z.tGrenadeCount,String(tb.grenades));let n=`${e.id}:${e.magSize}`;if(n!==r8){r8=n,Z.ammoPips.innerHTML=``,i8=[];for(let t=0;t<e.magSize;t++){let e=document.createElement(`i`);Z.ammoPips.appendChild(e),i8.push(e)}}for(let e=0;e<i8.length;e++)i8[e].classList.toggle(`spent`,e>=t.mag);Z.ammoCount.classList.toggle(`low`,t.mag<=Math.max(2,Math.ceil(e.magSize*.2)))}function xx(){eb&&(w8(),ex(),tx(),_x(),rb.reset(),nb.reset(),g5(),o5.length=0,Sb.score=0,Sb.kills=0,Sb.headshots=0,Sb.shots=0,Sb.hits=0,Cb=vb=lb=0,wb=``,Q.reset(),tb.reset(),vx(),yx(),bx(),$.phase=`idle`,$.index=0,$.queue=[],$.total=0,$.spawnTimer=0,$.breakT=0,_8(`playing`),T8=!0,w6.init().then(()=>{m8(),ab===`playing`&&w6.setPaused(!1)}),w6.setPaused(!1),ob=performance.now(),v8(.9,.65),Ex(0),nx())}function Sx(){ab===`playing`&&(ex(),_8(`paused`),Z.pauseSub.textContent=`الموجة ${Math.min(a8.length,$.index+1)} / ${a8.length} · النقاط ${S3(Sb.score)}`,w6.setPaused(!0),rx())}function Cx(){ab===`paused`&&(w8(),tx(),_8(`playing`),w6.setPaused(!1),ob=performance.now(),nx())}function wx(){eb&&(ex(),tx(),w8(),_x(),rb.reset(),nb.reset(),g5(),o5.length=0,Q.reset(),tb.reset(),vx(),$.phase=`idle`,$.queue=[],$.total=0,_8(`menu`),rx(),w6.setPaused(!1),sb=0,E6.fov=56,E6.updateProjectionMatrix(),C5(0),d8(),v8(.75,.5))}function Tx(e){ab===`playing`&&(e&&(Sb.score+=1500+Math.round(Q.health)*10),yx(),ex(),tx(),function(e){let t=function(e){let t=Sb.score;return e?t>=9200?`S`:t>=7400?`A`:t>=5200?`B`:`C`:t>=4500?`B`:t>=2500?`C`:`D`}(e),n=Sb.shots>0?Math.round(Sb.hits/Sb.shots*100):0,r=e?a8.length:Cb;Z.resultCard.classList.toggle(`defeat`,!e),Z.resultStamp.textContent=e?`تمت المهمة`:`فشلت المهمة`,Z.resultKicker.textContent=e?`تقرير العمليات · المهمة 01`:`تقرير العمليات · خسارة ميدانية`,Z.resultTitle.textContent=e?`صمدتَ حتى الفجر`:`سقط خط الدفاع`,Z.resultDesc.textContent=e?`تم تأمين نقطة العبور «الأمل». غادرت آخر موجات الميليشيا الميدان، وبقي العلم مرفوعاً فوق تل الرمل.`:`سقطتَ في الموجة ${Math.min(a8.length,$.index+1)} من ${a8.length}. الميليشيا تزحف نحو نقطة العبور… أعد التلقيم وحاول مرة أخرى.`,Z.resultRank.textContent=t,Z.resultScore.textContent=S3(Sb.score),Z.resultKills.textContent=S3(Sb.kills),Z.resultHeadshots.textContent=S3(Sb.headshots),Z.resultAccuracy.textContent=`${n}%`,Z.resultWaves.textContent=`${r} / ${a8.length}`,Z.resultTime.textContent=C3(lb);let i=u8(),a=!i||Sb.score>i.score;a&&t6(g6,{score:Math.round(Sb.score),rank:t,kills:Sb.kills,victory:e,time:Math.round(lb)});let o=u8();Z.resultBest.classList.toggle(`new`,a),Z.resultBest.textContent=a?`أفضل نتيجة شخصية: ${S3(o.score)} — رقم قياسي جديد!`:`أفضل نتيجة شخصية: ${S3(o.score)} (${o.rank})`}(e),_8(`result`),rx(),e?w6.victory():w6.defeat())}function Ex(e){let t=a8[e];t&&($.index=e,$.phase=`intro`,$.breakT=e===0?2.6:2,$.queue=t.order.slice(),$.total=t.order.length,$.spawnTimer=0,$.maxAlive=t.maxAlive,y8({num:e+1,title:t.title,sub:t.sub,danger:e===a8.length-1}),w6.waveStart(e+1),b8(`القيادة`,t.radio,5200))}var e5=new bm,t5=new z,n5=new z(0,1,0),r5=new z,i5=new z,a5=[],o5=[],s5=new W({color:4016691,roughness:.55,metalness:.45}),c5=new wd(.078,10,8);function l5(e,t){let n=e-Q.pos.x,r=t-Q.pos.z,i=Math.hypot(n,r)||1,a=Math.cos(Q.yaw),o=-Math.sin(Q.yaw);return b3((n*a+r*o)/i*.85,-.9,.9)}function u5(e,t){return Math.hypot(e-Q.pos.x,t-Q.pos.z)}function d5(e,t,n,r,i,a){let o=e.x-n,s=e.y-r,c=e.z-i,l=o*t.x+s*t.y+c*t.z,u=o*o+s*s+c*c-a*a,d=l*l-u;if(d<0)return-1;let f=Math.sqrt(d),p=-l-f;if(p>=0)return p;let m=-l+f;return m>=0?m:-1}function f5(e,t){Z.hitmarker.classList.remove(`show`,`head`,`kill`),Z.hitmarker.offsetWidth,Z.hitmarker.classList.toggle(`head`,!!e),Z.hitmarker.classList.toggle(`kill`,!!t),Z.hitmarker.classList.add(`show`)}function p5(e,t={}){Sb.kills++;let n=t.zone===`head`;n&&Sb.headshots++,Sb.score+=e.cfg.score+(n?50:0),yx();let r=`M4A1`,i=``;t.source===`barrel`?(r=`برميل متفجر`,i=`boom`):t.source===`grenade`?(r=`قنبلة يدوية`,i=`boom`):a4[t.source]&&(r=a4[t.source].short);let a=document.createElement(`div`);a.className=`kf-item${n?` head`:``}`,i&&a.classList.add(i);let o=document.createElement(`span`);o.className=`kf-actor`,o.textContent=`فارس`;let s=document.createElement(`span`);s.className=`kf-icon`,s.textContent=n?`◎`:`✕`;let c=document.createElement(`span`);c.className=`kf-weapon`,c.textContent=r;let l=document.createElement(`span`);for(l.className=`kf-victim`,l.textContent=e.cfg.name,a.append(o,s,c,l),Z.killfeed.prepend(a);Z.killfeed.children.length>5;)Z.killfeed.removeChild(Z.killfeed.lastChild);setTimeout(()=>{a.classList.add(`leave`),setTimeout(()=>a.remove(),420)},4200),e.typeKey===`boss`&&(w6.radioBeep(),b8(`القيادة`,`القائد سقط! الميليشيا تتراجع — أنهِ ما بقي!`,4400),Q.addShake(.5))}function m5(e,t,n,r,i,a){Sb.shots++,e5.set(t,n),e5.far=e.range;let o=e5.intersectObjects(eb.shootables,!1),s=o.length?o[0]:null,c=s?s.distance:e.range,l=nb.raycast(t,n,Math.min(e.range,c)),u=l?l.t:1/0,d=null,f=1/0,p;for(let e of eb.explosives){if(!e.alive)continue;let r=d5(t,n,e.x,e.y,e.z,.47);r>=0&&r<f&&r<c&&(f=r,d=e)}if(d&&f<u)p=t.clone().addScaledVector(n,f),rb.sparks(p.x,p.y,p.z,-n.x,-n.y,-n.z,6,0xffc477),w6.impact(`metal`,u5(p.x,p.z),l5(p.x,p.z)),d.hp-=e.damage,f5(!1,!1),d.hp<=0&&h5(d,e.id);else if(l&&u<=c){p=l.point.clone();let t=l.zone,r=e.damage*(t===`head`?e.headMult:t===`legs`?.82:1),i=l.enemy.takeDamage(r,{zone:t,source:e.id});Sb.hits++,rb.bloodBurst(p.x,p.y,p.z,-n.x,-n.y,-n.z,t===`head`||l.enemy.typeKey===`heavy`||!!i?.killed),w6.impact(`flesh`,0,0),i&&(f5(t===`head`,i.killed),w6.hitmarker(t===`head`,i.killed))}else if(s){p=s.point.clone(),s.face?t5.copy(s.face.normal).transformDirection(s.object.matrixWorld):t5.copy(n5),t5.dot(n)>0&&t5.multiplyScalar(-1);let t=!!s.object.userData.isGround;rb.bulletHole(p.x,p.y,p.z,t5.x,t5.y,t5.z,e.id===`rifle`?1:.9),rb.dustImpact(p.x,p.y,p.z,t5.x,t5.y,t5.z,t?0xb29a7b:0xa6917a),Math.random()<.35&&rb.sparks(p.x,p.y,p.z,t5.x,t5.y,t5.z,3,0xffc477),w6.impact(`dust`,u5(p.x,p.z),l5(p.x,p.z))}else p=t.clone().addScaledVector(n,e.range*.55);rb.tracer(a,p,0xffd08a,.06,.8),rb.muzzleSmoke(a.x,a.y,a.z,r.x,r.z),rb.flash(a.x,a.y,a.z,16754e3,55,.06,9)}function h5(e,t=`barrel`){if(!e.alive)return;e.alive=!1,e.group.visible=!1;let n=eb.colliders.findIndex(t=>t.type===`barrel`&&Math.abs(t.x-e.x)<.06&&Math.abs(t.z-e.z)<.06);n>=0&&eb.colliders.splice(n,1);let r=u5(e.x,e.z);rb.explosion(e.x,e.y,e.z,{power:1.15,radius:e.dmgRadius+.8}),w6.explosion({dist:r,pan:l5(e.x,e.z),power:1.2}),Q.addShake(.9*b3(1-r/22,0,1)),nb.damageInRadius(e.x,e.z,e.dmgRadius,e.damage,t);for(let t of eb.explosives)t.alive&&t!==e&&Math.hypot(t.x-e.x,t.z-e.z)<=5.6&&o5.push({rec:t,t:.17+Math.random()*.08,source:`chain`});Q.alive&&r<e.dmgRadius*.72&&Q.damage(46*(1-r/(e.dmgRadius*.72)),e.x,e.z)}function g5(){for(let e of a5)eb.scene.remove(e.mesh);a5.length=0}function _5(e,t){let n=new U(c5,s5);n.castShadow=!0;let r=e.clone().addScaledVector(t,.5);r.y-=.14,n.position.copy(r),eb.scene.add(n),a5.push({mesh:n,pos:r,vel:t.clone().multiplyScalar(15.2),fuse:2.15,bounceCd:0,spin:new z((Math.random()-.5)*14,(Math.random()-.5)*9,(Math.random()-.5)*14)})}function v5(e,t){eb.scene.remove(e.mesh),t!=null&&a5.splice(t,1);let n=e.pos.x,r=e.pos.z,i=Math.max(.28,e.pos.y),a=u5(n,r);rb.explosion(n,i,r,{power:1.35,radius:7.4}),w6.explosion({dist:a,pan:l5(n,r),power:1.3}),Q.addShake(+b3(1-a/24,0,1)),t8=Math.max(t8,.3*b3(1-a/12,0,1)),nb.damageInRadius(n,r,7,245,`grenade`);for(let e of eb.explosives)e.alive&&Math.hypot(e.x-n,e.z-r)<=5.8&&o5.push({rec:e,t:.14+Math.random()*.08,source:`chain`});Q.alive&&a<5&&Q.damage(36*(1-a/5),n,r)}function y5(e,t,n){if(t8=Math.min(1,t8+.22+e*.022),t!=null&&n!=null){let e=t-Q.pos.x,r=n-Q.pos.z,i=-Math.sin(Q.yaw),a=-Math.cos(Q.yaw),o=Math.cos(Q.yaw),s=-Math.sin(Q.yaw),c=e*i+r*a,l=e*o+r*s,u=Math.atan2(l,c)*180/Math.PI;Z.damageArrow.style.setProperty(`--deg`,`${u.toFixed(1)}deg`)}n8=1.15,Z.damageArrow.style.opacity=`1`}function b5(){vb=1.7,fb=db=!1,Z.btnFire.classList.remove(`pressed`),m6.classList.remove(`active`),b8(`القيادة`,`فارس؟! فارس، أجب! … فقدنا الإشارة.`,2200)}function x5(e){return Q.alive?e===`ammo`?tb.addAmmo(45,22)?(x8(`ذخيرة إضافية — مخزن معاد تعبئته`,1500),!0):!1:e===`med`?Q.health>=Q.maxHealth-.5?!1:(Q.heal(38),x8(`حقيبة إسعاف — +38 صحة`,1500),!0):e===`grenade`&&tb.addGrenade()?(x8(`قنبلة يدوية إضافية`,1400),!0):!1:!1}function S5(e){tb&&(bx(),Z.subtitle.classList.remove(`show`),Z.crosshair.classList.remove(`ads`))}function C5(){let e=sb,t=3.3+Math.sin(e*.085)*.8,n=2.72+Math.sin(e*.13)*.1,r=15.5+Math.cos(e*.07)*.3;E6.position.set(t,n,r),E6.lookAt(-3.5+Math.sin(e*.06)*.9,2.35,-11.5)}function w5(e){lb+=e,cb+=e;let t=(yb.has(`KeyD`)||yb.has(`ArrowRight`)?1:0)-(yb.has(`KeyA`)||yb.has(`ArrowLeft`)?1:0),n=(yb.has(`KeyW`)||yb.has(`ArrowUp`)?1:0)-(yb.has(`KeyS`)||yb.has(`ArrowDown`)?1:0),r=Q.alive&&(gb||yb.has(`ControlLeft`)||yb.has(`ControlRight`)||hb),i=yb.has(`ShiftLeft`)||yb.has(`ShiftRight`)||bb.len>.86,a={moveX:b3(t+bb.x,-1,1),moveZ:b3(n-bb.y,-1,1),sprint:i,crouch:r,jump:_b&&Q.alive,ads:(pb||mb)&&Q.alive||!1,fire:(fb||db)&&Q.alive||!1,reloadPressed:xb.reload,grenadePressed:xb.grenade,switchPressed:xb.switchWeapon,weaponSelect:xb.weaponSelect};_b=!1,xb.reload=!1,xb.grenade=!1,xb.switchWeapon=!1,xb.weaponSelect=null,Q.update(e,a,tb.adsT),tb.update(e,a),nb.update(e,Q,E6),function(e){for(let t=a5.length-1;t>=0;t--){let n=a5[t];n.fuse-=e,n.bounceCd=Math.max(0,n.bounceCd-e),n.vel.y-=15.5*e;let r=n.pos.x+n.vel.x*e,i=n.pos.z+n.vel.z*e;i5.set(r,0,i),eb.resolveCircle(i5,.16);let a=Math.abs(i5.x-r)>5e-4,o=Math.abs(i5.z-i)>5e-4;a&&(n.vel.x*=-.42),o&&(n.vel.z*=-.42),(a||o)&&n.bounceCd<=0&&(w6.grenadeBounce(),n.bounceCd=.12),n.pos.x=i5.x,n.pos.z=i5.z,n.pos.y+=n.vel.y*e,n.pos.y<.085&&(n.pos.y=.085,n.vel.y<-1.3&&n.bounceCd<=0&&(w6.grenadeBounce(),n.bounceCd=.1),n.vel.y=Math.abs(n.vel.y)*.36,n.vel.y<.65&&(n.vel.y=0),n.vel.x*=.62,n.vel.z*=.62),n.mesh.position.copy(n.pos),n.mesh.rotation.x+=n.spin.x*e,n.mesh.rotation.y+=n.spin.y*e,n.mesh.rotation.z+=n.spin.z*e,n.fuse<=0&&v5(n,t)}}(e),function(e){for(let t=o5.length-1;t>=0;t--){let n=o5[t];n.t-=e,n.t<=0&&(o5.splice(t,1),h5(n.rec,n.source))}}(e),function(e){if($.phase===`idle`||$.phase===`victory`){$.phase===`victory`&&($.breakT-=e,$.breakT<=0&&Tx(!0));return}if($.phase===`intro`){$.breakT-=e,$.breakT<=0&&($.phase=`combat`,$.spawnTimer=.15);return}if($.phase===`cleared`){$.breakT-=e,$.breakT<=0&&Ex($.index+1);return}$.spawnTimer-=e;let t=nb.aliveCount;if($.queue.length>0&&t<$.maxAlive&&$.spawnTimer<=0){let e=$.queue.shift(),t=function(e){let t=eb.spawnPoints||g2,n;if((n=e===`boss`||e===`heavy`?t.filter(e=>e.id.startsWith(`north`)):e===`runner`?t.filter(e=>!e.id.startsWith(`north`)):t.slice()).length>1){let e=n.filter(e=>e.id!==wb);e.length&&(n=e)}let r=0;for(let e of n)r+=e.weight||1;let i=Math.random()*r;for(let e of n)if((i-=e.weight||1)<=0)return e;return n[n.length-1]||t[0]}(e);wb=t.id,nb.spawn(e,t),$.spawnTimer=a8[$.index].interval*(.82+Math.random()*.36),rb.dustImpact(t.x,.2,t.z,0,1,0,0x9c8a71),e===`boss`&&(b8(`القيادة`,`إنه قائد «الجحيم الأسود»! أسقطه مهما كلّف الثمن.`,5200),Q.addShake(.28),x8(`القائد — هدف عالي القيمة`,2200))}$.queue.length===0&&nb.aliveCount===0&&function(){Cb=$.index+1;let e=250+$.index*75;Sb.score+=e,yx(),Cb>=a8.length?($.phase=`victory`,$.breakT=2.2,y8({kicker:`MISSION COMPLETE`,title:`تم صد الهجوم`,sub:`نقطة العبور «الأمل» آمنة`,clear:!0}),w6.waveClear(),b8(`القيادة`,`الميدان آمن! أحسنت يا «ظل» — عودة سالمة.`,4600)):($.phase=`cleared`,$.breakT=4.7,y8({kicker:`WAVE CLEARED`,title:`تم صد الموجة`,sub:`استعد — ${a8[$.index+1].title} قادمة`,clear:!0}),w6.waveClear(),b8(`القيادة`,o8[$.index]||o8[0],4e3))}()}(e),rb.update(e),eb.update(e,cb,rb),function(e){t8>.002?(t8=Math.max(0,t8-e*1.55),p6.style.setProperty(`--damage`,b3(t8,0,1).toFixed(3))):t8!==0&&(t8=0,p6.style.setProperty(`--damage`,`0`)),n8>0&&((n8-=e)<=0?Z.damageArrow.style.opacity=`0`:Z.damageArrow.style.opacity=String(b3(n8/.45,0,1).toFixed(2)));let t=b3(4+tb.spreadDeg*7.2,4,38);Z.crosshair.style.setProperty(`--gap`,`${t.toFixed(1)}px`);let n=tb.adsT>.6||tb.phase===`switching`||!Q.alive;if(Z.crosshair.classList.toggle(`ads`,n),!n){E6.getWorldDirection(r5);let e=nb.raycast(E6.position,r5,70);Z.crosshair.classList.toggle(`enemy`,!!e)}let r=tb.phase===`reloading`;if(Z.reloadRing.classList.toggle(`show`,r),r){let e=b3(tb.reloadT/tb.reloadDur,0,1);Z.reloadRingFg.style.strokeDashoffset=(169.65*(1-e)).toFixed(1)}m6.classList.toggle(`active`,Q.alive&&Q.health<34)}(e),function(){let e=Math.max(0,Math.round(Q.health));Z.healthNum.textContent!==String(e)&&(Z.healthNum.textContent=String(e),Z.healthFill.style.width=`${b3(Q.health,0,100).toFixed(1)}%`,Z.healthBar.classList.toggle(`low`,e<34),Z.regenLabel.classList.toggle(`warn`,e<34),Z.healthNum.style.color=e<34?`var(--red)`:``),w3(Z.stanceLabel,Q.crouching?`منخفض`:Q.sprinting?`ركض`:`واقف`),w3(Z.regenLabel,e<34?`حرجة — ابحث عن تغطية`:Q.regening?`الدرع الحيوي يتجدد`:`الدرع الحيوي مستقر`);let t=Math.min(a8.length,$.index+1);w3(Z.hudWave,String(t));let n=$.phase===`cleared`||$.phase===`victory`||$.phase===`idle`?0:$.queue.length+nb.aliveCount;w3(Z.hudEnemies,String(n));let r=0;$.phase===`cleared`||$.phase===`victory`?r=100:$.total>0&&(r=b3(($.total-n)/$.total,0,1)*100),Z.hudWaveFill.style.width=`${r.toFixed(1)}%`}(),function(){let e=E5,t=T5.width,n=T5.height,r=t/2;e.clearRect(0,0,t,n);let i=(-Q.yaw*180/Math.PI%360+360)%360;e.textAlign=`center`,e.textBaseline=`middle`;let a=Math.floor((i-70)/5)*5;for(let o=a;o<=i+70;o+=5){let a=(o%360+360)%360,s=r+(o-i)*4,c=b3((1-Math.abs(s-r)/(t/2))*2.4,0,1);if(c<=.02)continue;let l=a%15==0,u=a%90==0,d=a%45==0&&!u;e.globalAlpha=c*(u?1:l?.9:.5),e.strokeStyle=u?`#ffcf8c`:`#f4ecdf`,e.lineWidth=u?2:1.1,e.beginPath(),e.moveTo(s,n-3),e.lineTo(s,n-(l?17:9)),e.stroke(),u?(e.fillStyle=`#ffb347`,e.font=`700 21px Rajdhani, Cairo, sans-serif`,e.fillText(e7[a/90],s,21)):d?(e.fillStyle=`rgba(244,236,223,0.82)`,e.font=`700 12px Rajdhani, Cairo, sans-serif`,e.fillText(t7[((a-45)/90+4)%4],s,24)):l&&(e.fillStyle=`rgba(244,236,223,0.55)`,e.font=`600 11px Rajdhani, sans-serif`,e.fillText(String(a).padStart(3,`0`),s,28))}if(e.globalAlpha=1,nb)for(let t of nb.enemies){if(t.state!==`active`||t.removed)continue;let a=t.pos.x-Q.pos.x,o=t.pos.z-Q.pos.z,s=Math.atan2(a,-o)*180/Math.PI-i;if(s=(s+540)%360-180,Math.abs(s)>63)continue;let c=r+s*4,l=t.typeKey===`boss`;e.fillStyle=l?`#ff3d26`:`rgba(255,96,64,0.92)`,e.beginPath(),e.arc(c,n-8,l?4.4:3,0,Math.PI*2),e.fill()}e.globalAlpha=1,e.fillStyle=`#ffb347`,e.beginPath(),e.moveTo(r,n-2),e.lineTo(r-4,n-10),e.lineTo(r+4,n-10),e.closePath(),e.fill()}(),function(){let e=r7,t=n7.width,n=n7.height,r=t/2,i=n/2,a=t/(o7*2),o=e=>r+(e-i7)*a,s=e=>i+(e-a7)*a;e.clearRect(0,0,t,n),e.save(),e.beginPath(),e.arc(r,i,r-2,0,Math.PI*2),e.clip();let c=e.createRadialGradient(r,i*.86,16,r,i,r*1.1);c.addColorStop(0,`#1c1f16`),c.addColorStop(1,`#090b08`),e.fillStyle=c,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(255,179,71,0.07)`,e.lineWidth=1,e.beginPath();for(let r=-24;r<=24;r+=8)e.moveTo(o(r),0),e.lineTo(o(r),n),e.moveTo(0,s(r-4)),e.lineTo(t,s(r-4));e.stroke();for(let t of eb.colliders)t.h<2.2||Math.abs(t.x)>27||t.z<-36||t.z>26||(e.save(),e.translate(o(t.x),s(t.z)),e.rotate(-t.rot),e.fillStyle=`rgba(130,113,88,0.36)`,e.strokeStyle=`rgba(212,187,146,0.24)`,e.lineWidth=1,e.fillRect(-t.hw*a,-t.hd*a,t.w*a,t.d*a),e.strokeRect(-t.hw*a,-t.hd*a,t.w*a,t.d*a),e.restore());let l=eb.bounds;e.strokeStyle=`rgba(255,179,71,0.24)`,e.lineWidth=1.5,e.setLineDash([6,5]),e.strokeRect(o(l.minX),s(l.minZ),(l.maxX-l.minX)*a,(l.maxZ-l.minZ)*a),e.setLineDash([]);for(let t of eb.explosives){if(!t.alive)continue;let n=o(t.x),r=s(t.z);e.save(),e.translate(n,r),e.rotate(Math.PI/4),e.fillStyle=`rgba(255,92,58,0.9)`,e.fillRect(-3.2,-3.2,6.4,6.4),e.restore()}if(nb)for(let t of nb.pickups){let n=o(t.x),r=s(t.z),i=.75+.25*Math.sin(cb*6+t.phase);e.fillStyle=t.type===`med`?`#7dffa8`:t.type===`ammo`?`#ffc76a`:`#ff9a55`,e.globalAlpha=t.life<5?i:.95,e.beginPath(),e.arc(n,r,4.2,0,Math.PI*2),e.fill(),e.globalAlpha=1,e.strokeStyle=`rgba(0,0,0,0.45)`,e.lineWidth=1.5,e.stroke()}if(nb)for(let t of nb.enemies){if(t.state!==`active`||t.removed)continue;let n=o(t.pos.x),r=s(t.pos.z),i=t.typeKey===`boss`,a=t.typeKey===`heavy`,c=i?8:a?6.3:4.8;if(e.fillStyle=i?`#ff4a2c`:`#ff6a45`,e.beginPath(),e.arc(n,r,c,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(20,6,3,0.8)`,e.lineWidth=2,e.stroke(),i||a){e.strokeStyle=i?`rgba(255,74,44,0.65)`:`rgba(255,140,90,0.5)`,e.lineWidth=i?2.2:1.5;let a=c+4+Math.sin(cb*5+t.id)*1.6;e.beginPath(),e.arc(n,r,a,0,Math.PI*2),e.stroke()}}let u=o(Q.pos.x),d=s(Q.pos.z);e.save(),e.translate(u,d),e.rotate(-Q.yaw);let f=e.createRadialGradient(0,0,2,0,0,104);f.addColorStop(0,`rgba(255,179,71,0.36)`),f.addColorStop(1,`rgba(255,179,71,0)`),e.fillStyle=f,e.beginPath(),e.moveTo(0,0),e.arc(0,0,104,-Math.PI/2-.58,-Math.PI/2+.58),e.closePath(),e.fill(),e.fillStyle=`#ffb347`,e.strokeStyle=`#140e07`,e.lineWidth=3,e.beginPath(),e.moveTo(0,-11),e.lineTo(8,9),e.lineTo(0,4.5),e.lineTo(-8,9),e.closePath(),e.fill(),e.stroke(),e.restore();let p=e.createRadialGradient(r,i,r*.62,r,i,r);p.addColorStop(0,`rgba(0,0,0,0)`),p.addColorStop(1,`rgba(0,0,0,0.55)`),e.fillStyle=p,e.fillRect(0,0,t,n),e.restore()}(),ab===`playing`&&!Q.alive&&(vb-=e)<=0&&Tx(!1)}var T5=X(`compass`),E5=T5.getContext(`2d`),e7=[`N`,`E`,`S`,`W`],t7=[`NE`,`SE`,`SW`,`NW`],n7=X(`minimap`),r7=n7.getContext(`2d`),i7=0,a7=-4,o7=25.5;function s7(e){requestAnimationFrame(s7);let t=Math.min(.05,Math.max(1e-4,(e-ob)/1e3));ob=e,eb&&T6&&E6&&(ab===`playing`?w5(t):ab===`menu`?(sb+=t,cb+=t,C5(t),eb.update(t,cb,rb),rb.update(t)):ab===`result`&&(cb+=t,eb.update(t,cb,rb),rb.update(t)),T6.render(eb.scene,E6),tb&&(ab===`playing`||ab===`paused`)&&Q.alive&&tb.render(T6))}function c7(e,t){let n=b3(e,0,1);i6.style.width=`${(n*100).toFixed(1)}%`,t&&(a6.textContent=t)}window.__sandstorm={get state(){return ab},get player(){return Q},get weapons(){return tb},get enemies(){return nb},get world(){return eb},get stats(){return Sb},get wave(){return $},get camera(){return E6},get touchMode(){return b6},start:()=>xx(),pause:()=>Sx(),resume:()=>Cx(),menu:()=>wx(),explodeNearest:()=>{if(!eb||!Q)return;let e=null,t=1/0;for(let n of eb.explosives){if(!n.alive)continue;let r=Math.hypot(n.x-Q.pos.x,n.z-Q.pos.z);r<t&&(t=r,e=n)}e&&h5(e,`barrel`)},grant:(e=1)=>{if(nb)for(let t=0;t<e;t++)nb.spawnPickup(t%2?`med`:`ammo`,Q.pos.x+.5-t*.6,Q.pos.z-1.2)},step:(e=1/60)=>{if(!eb||!Q||!tb||!nb||!rb)return null;if(ab!==`playing`)return{steps:0,state:ab,phase:$.phase,enemies:nb.aliveCount};let t=b3(Number(e)||0,0,600),n=0;for(;t>1e-6&&ab===`playing`;){let e=Math.min(.05,t);w5(e),t-=e,n++}return{steps:n,state:ab,phase:$.phase,waveIndex:$.index,remaining:$.queue.length+nb.aliveCount,enemies:nb.aliveCount,health:Math.round(Q.health)}}},async function(){s8(),f8(),d8(),E6=new Tp(56,window.innerWidth/Math.max(1,window.innerHeight),.06,700),E6.rotation.order=`YXZ`;try{T6=new bv({canvas:n6,antialias:!0,alpha:!1,powerPreference:`high-performance`,stencil:!1})}catch(e){console.error(e),a6.textContent=`تعذّر تشغيل الرسوميات ثلاثية الأبعاد على هذا الجهاز.`;return}T6.outputColorSpace=gt,T6.toneMapping=4,T6.toneMappingExposure=1.08,T6.shadowMap.enabled=!0,T6.shadowMap.type=1,T6.setClearColor(1709328,1),window.addEventListener(`resize`,c8),window.addEventListener(`orientationchange`,()=>setTimeout(c8,160));try{c7(.03,`جارٍ تجهيز ساحة العمليات…`),await T3(),eb=await x2(T6,e=>{let t=.04+e*.82,n=`جارٍ تحميل المواد والأنسجة…`;e>.3&&(n=`جارٍ بناء بلدة تل الرمل…`),e>.6&&(n=`جارٍ نصب المباني والتحصينات…`),e>.86&&(n=`جارٍ تجهيز الأسلحة والمؤثرات…`),c7(t,n)}),ib=eb.colliders.slice(),eb.update.camera=E6,c7(.9,`جارٍ تجهيز المؤثرات الصوتية…`),await T3(),rb=new v3(eb.scene,eb.mat),w6.setSfx(C6.sfx),w6.setMusic(C6.music),Q=new n4(E6,eb,w6,{onDamage:y5,onDeath:b5,onStanceChange:()=>{}}),tb=new m4({camera:E6,player:Q,audio:w6,mat:eb.mat,env:eb.scene.environment,hooks:{onShot:m5,onThrowGrenade:_5,onAmmoChange:bx,onWeaponSwitch:S5}}),nb=new g3(eb.scene,eb,w6,rb,{collectPickup:x5}),nb.onEnemyKilled=p5,Q.reset(),tb.reset(),bx(),yx(),l8(),f8(),c7(.97,`جارٍ معايرة الإضاءة والسماء…`),await T3(),sb=0,C5(0),eb.update(.016,0,rb),rb.update(0),c7(1,`اكتمل التجهيز — جاهز للتنفيذ`),await T3(),await E3(320),r6.classList.add(`fade`),_8(`menu`),s8(),d8(),v8(.6,.8),setTimeout(()=>r6.classList.add(`hidden`),650),ob=performance.now(),requestAnimationFrame(s7)}catch(e){console.error(`[Sandstorm] boot failed`,e),a6.textContent=`تعذّر تجهيز الميدان — أعد تحميل الصفحة.`}}();
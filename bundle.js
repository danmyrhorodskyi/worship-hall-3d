var I5="172",CJ={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},wJ={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},B5=0,JU=1,P5=2;var QU=1,L$=2,v6=3,C6=0,l9=1,E9=2,G6=0,_Q=1,$U=2,KU=3,UU=4,A5=5,w7=100,C5=101,w5=102,T5=103,j5=104,S5=200,y5=201,v5=202,f5=203,x5=204,b5=205,h5=206,g5=207,p5=208,u5=209,m5=210,d5=211,l5=212,c5=213,n5=214,I$=0,B$=1,P$=2,LQ=3,A$=4,C$=5,w$=6,T$=7,s5=0,i5=1,o5=2,FJ=0,a5=1,r5=2,t5=3,j$=4,e5=5,Jq=6,Qq=7;var T7=301,nJ=302,j7=303,S$=304,IQ=306,BQ=1000,c9=1001,$q=1002,S7=1003,Kq=1004;var PQ=1005;var f6=1006,y$=1007;var y7=1008;var TJ=1009,Uq=1010,Zq=1011,AQ=1012,ZU=1013,v7=1014,D6=1015,x6=1016,qU=1017,YU=1018,f7=1020,qq=35902,Yq=1021,Nq=1022,b6=1023,Xq=1024,Wq=1025,v$=1026,CQ=1027,Eq=1028,NU=1029,Fq=1030,XU=1031;var WU=1033,f$=33776,x$=33777,b$=33778,h$=33779,EU=35840,FU=35841,OU=35842,VU=35843,HU=36196,GU=37492,DU=37496,RU=37808,zU=37809,MU=37810,kU=37811,_U=37812,LU=37813,IU=37814,BU=37815,PU=37816,AU=37817,CU=37818,wU=37819,TU=37820,jU=37821,g$=36492,SU=36494,yU=36495,Oq=36283,vU=36284,fU=36285,xU=36286;var Vq=3201;var Hq=0,Gq=1,sJ="",J6="srgb",iJ="srgb-linear",bU="linear",l8="srgb";var L9=7680,hU=7681;var oJ=514;var gU=519,Dq=512,Rq=513,zq=514,pU=515,Mq=516,kq=517,_q=518,Lq=519;var uU="300 es",Iq=2000;class OJ{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){if(this._listeners===void 0)return!1;let $=this._listeners;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){if(this._listeners===void 0)return;let K=this._listeners[J];if(K!==void 0){let U=K.indexOf(Q);if(U!==-1)K.splice(U,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let $=this._listeners[J.type];if($!==void 0){J.target=this;let K=$.slice(0);for(let U=0,Z=K.length;U<Z;U++)K[U].call(this,J);J.target=null}}}var v9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eZ=1234567,VQ=Math.PI/180,lJ=180/Math.PI;function aJ(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(v9[J&255]+v9[J>>8&255]+v9[J>>16&255]+v9[J>>24&255]+"-"+v9[Q&255]+v9[Q>>8&255]+"-"+v9[Q>>16&15|64]+v9[Q>>24&255]+"-"+v9[$&63|128]+v9[$>>8&255]+"-"+v9[$>>16&255]+v9[$>>24&255]+v9[K&255]+v9[K>>8&255]+v9[K>>16&255]+v9[K>>24&255]).toLowerCase()}function E8(J,Q,$){return Math.max(Q,Math.min($,J))}function mU(J,Q){return(J%Q+Q)%Q}function wY(J,Q,$,K,U){return K+(J-Q)*(U-K)/($-Q)}function TY(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function HQ(J,Q,$){return(1-$)*J+$*Q}function jY(J,Q,$,K){return HQ(J,Q,1-Math.exp(-$*K))}function SY(J,Q=1){return Q-Math.abs(mU(J,Q*2)-Q)}function yY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function vY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function fY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function xY(J,Q){return J+Math.random()*(Q-J)}function bY(J){return J*(0.5-Math.random())}function hY(J){if(J!==void 0)eZ=J;let Q=eZ+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function gY(J){return J*VQ}function pY(J){return J*lJ}function uY(J){return(J&J-1)===0&&J!==0}function mY(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function dY(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function lY(J,Q,$,K,U){let{cos:Z,sin:q}=Math,Y=Z($/2),X=q($/2),N=Z((Q+K)/2),W=q((Q+K)/2),F=Z((Q-K)/2),E=q((Q-K)/2),O=Z((K-Q)/2),R=q((K-Q)/2);switch(U){case"XYX":J.set(Y*W,X*F,X*E,Y*N);break;case"YZY":J.set(X*E,Y*W,X*F,Y*N);break;case"ZXZ":J.set(X*F,X*E,Y*W,Y*N);break;case"XZX":J.set(Y*W,X*R,X*O,Y*N);break;case"YXY":J.set(X*O,Y*W,X*R,Y*N);break;case"ZYZ":J.set(X*R,X*O,Y*W,Y*N);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+U)}}function B7(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw new Error("Invalid component type.")}}function d9(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw new Error("Invalid component type.")}}var V8={DEG2RAD:VQ,RAD2DEG:lJ,generateUUID:aJ,clamp:E8,euclideanModulo:mU,mapLinear:wY,inverseLerp:TY,lerp:HQ,damp:jY,pingpong:SY,smoothstep:yY,smootherstep:vY,randInt:fY,randFloat:xY,randFloatSpread:bY,seededRandom:hY,degToRad:gY,radToDeg:pY,isPowerOfTwo:uY,ceilPowerOfTwo:mY,floorPowerOfTwo:dY,setQuaternionFromProperEuler:lY,normalize:d9,denormalize:B7};class P0{constructor(J=0,Q=0){P0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6],this.y=K[1]*Q+K[4]*$+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=E8(this.x,J.x,Q.x),this.y=E8(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=E8(this.x,J,Q),this.y=E8(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(E8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(E8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),K=Math.sin(Q),U=this.x-J.x,Z=this.y-J.y;return this.x=U*$-Z*K+J.x,this.y=U*K+Z*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class F8{constructor(J,Q,$,K,U,Z,q,Y,X){if(F8.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,K,U,Z,q,Y,X)}set(J,Q,$,K,U,Z,q,Y,X){let N=this.elements;return N[0]=J,N[1]=K,N[2]=q,N[3]=Q,N[4]=U,N[5]=Y,N[6]=$,N[7]=Z,N[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,U=this.elements,Z=$[0],q=$[3],Y=$[6],X=$[1],N=$[4],W=$[7],F=$[2],E=$[5],O=$[8],R=K[0],G=K[3],V=K[6],H=K[1],k=K[4],D=K[7],M=K[2],B=K[5],L=K[8];return U[0]=Z*R+q*H+Y*M,U[3]=Z*G+q*k+Y*B,U[6]=Z*V+q*D+Y*L,U[1]=X*R+N*H+W*M,U[4]=X*G+N*k+W*B,U[7]=X*V+N*D+W*L,U[2]=F*R+E*H+O*M,U[5]=F*G+E*k+O*B,U[8]=F*V+E*D+O*L,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],K=J[2],U=J[3],Z=J[4],q=J[5],Y=J[6],X=J[7],N=J[8];return Q*Z*N-Q*q*X-$*U*N+$*q*Y+K*U*X-K*Z*Y}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],U=J[3],Z=J[4],q=J[5],Y=J[6],X=J[7],N=J[8],W=N*Z-q*X,F=q*Y-N*U,E=X*U-Z*Y,O=Q*W+$*F+K*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/O;return J[0]=W*R,J[1]=(K*X-N*$)*R,J[2]=(q*$-K*Z)*R,J[3]=F*R,J[4]=(N*Q-K*Y)*R,J[5]=(K*U-q*Q)*R,J[6]=E*R,J[7]=($*Y-X*Q)*R,J[8]=(Z*Q-$*U)*R,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,K,U,Z,q){let Y=Math.cos(U),X=Math.sin(U);return this.set($*Y,$*X,-$*(Y*Z+X*q)+Z+J,-K*X,K*Y,-K*(-X*Z+Y*q)+q+Q,0,0,1),this}scale(J,Q){return this.premultiply(PK.makeScale(J,Q)),this}rotate(J){return this.premultiply(PK.makeRotation(-J)),this}translate(J,Q){return this.premultiply(PK.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<9;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var PK=new F8;function dU(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function RQ(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function Bq(){let J=RQ("canvas");return J.style.display="block",J}var J5={};function rJ(J){if(J in J5)return;J5[J]=!0,console.warn(J)}function Pq(J,Q,$){return new Promise(function(K,U){function Z(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:U();break;case J.TIMEOUT_EXPIRED:setTimeout(Z,$);break;default:K()}}setTimeout(Z,$)})}function Aq(J){let Q=J.elements;Q[2]=0.5*Q[2]+0.5*Q[3],Q[6]=0.5*Q[6]+0.5*Q[7],Q[10]=0.5*Q[10]+0.5*Q[11],Q[14]=0.5*Q[14]+0.5*Q[15]}function Cq(J){let Q=J.elements;if(Q[11]===-1)Q[10]=-Q[10]-1,Q[14]=-Q[14];else Q[10]=-Q[10],Q[14]=-Q[14]+1}var Q5=new F8().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),$5=new F8().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function cY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(U,Z,q){if(this.enabled===!1||Z===q||!Z||!q)return U;if(this.spaces[Z].transfer==="srgb")U.r=WJ(U.r),U.g=WJ(U.g),U.b=WJ(U.b);if(this.spaces[Z].primaries!==this.spaces[q].primaries)U.applyMatrix3(this.spaces[Z].toXYZ),U.applyMatrix3(this.spaces[q].fromXYZ);if(this.spaces[q].transfer==="srgb")U.r=A7(U.r),U.g=A7(U.g),U.b=A7(U.b);return U},fromWorkingColorSpace:function(U,Z){return this.convert(U,this.workingColorSpace,Z)},toWorkingColorSpace:function(U,Z){return this.convert(U,Z,this.workingColorSpace)},getPrimaries:function(U){return this.spaces[U].primaries},getTransfer:function(U){if(U==="")return"linear";return this.spaces[U].transfer},getLuminanceCoefficients:function(U,Z=this.workingColorSpace){return U.fromArray(this.spaces[Z].luminanceCoefficients)},define:function(U){Object.assign(this.spaces,U)},_getMatrix:function(U,Z,q){return U.copy(this.spaces[Z].toXYZ).multiply(this.spaces[q].fromXYZ)},_getDrawingBufferColorSpace:function(U){return this.spaces[U].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(U=this.workingColorSpace){return this.spaces[U].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:Q5,fromXYZ:$5,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:Q5,fromXYZ:$5,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var P8=cY();function WJ(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function A7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var O7;class lU{static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let Q;if(J instanceof HTMLCanvasElement)Q=J;else{if(O7===void 0)O7=RQ("canvas");O7.width=J.width,O7.height=J.height;let $=O7.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);Q=O7}if(Q.width>2048||Q.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Q.toDataURL("image/jpeg",0.6);else return Q.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=RQ("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let K=$.getImageData(0,0,J.width,J.height),U=K.data;for(let Z=0;Z<U.length;Z++)U[Z]=WJ(U[Z]/255)*255;return $.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(WJ(Q[$]/255)*255);else Q[$]=WJ(Q[$]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var nY=0;class p${constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nY++}),this.uuid=aJ(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},K=this.data;if(K!==null){let U;if(Array.isArray(K)){U=[];for(let Z=0,q=K.length;Z<q;Z++)if(K[Z].isDataTexture)U.push(AK(K[Z].image));else U.push(AK(K[Z]))}else U=AK(K);$.url=U}if(!Q)J.images[this.uuid]=$;return $}}function AK(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return lU.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var sY=0;class y9 extends OJ{constructor(J=y9.DEFAULT_IMAGE,Q=y9.DEFAULT_MAPPING,$=1001,K=1001,U=1006,Z=1008,q=1023,Y=1009,X=y9.DEFAULT_ANISOTROPY,N=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:sY++}),this.uuid=aJ(),this.name="",this.source=new p$(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=K,this.magFilter=U,this.minFilter=Z,this.anisotropy=X,this.format=q,this.internalFormat=null,this.type=Y,this.offset=new P0(0,0),this.repeat=new P0(1,1),this.center=new P0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new F8,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=N,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}y9.DEFAULT_IMAGE=null;y9.DEFAULT_MAPPING=300;y9.DEFAULT_ANISOTROPY=1;class h8{constructor(J=0,Q=0,$=0,K=1){h8.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=$,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,K){return this.x=J,this.y=Q,this.z=$,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,U=this.w,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*K+Z[12]*U,this.y=Z[1]*Q+Z[5]*$+Z[9]*K+Z[13]*U,this.z=Z[2]*Q+Z[6]*$+Z[10]*K+Z[14]*U,this.w=Z[3]*Q+Z[7]*$+Z[11]*K+Z[15]*U,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,K,U,Z=0.01,q=0.1,Y=J.elements,X=Y[0],N=Y[4],W=Y[8],F=Y[1],E=Y[5],O=Y[9],R=Y[2],G=Y[6],V=Y[10];if(Math.abs(N-F)<0.01&&Math.abs(W-R)<0.01&&Math.abs(O-G)<0.01){if(Math.abs(N+F)<0.1&&Math.abs(W+R)<0.1&&Math.abs(O+G)<0.1&&Math.abs(X+E+V-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let k=(X+1)/2,D=(E+1)/2,M=(V+1)/2,B=(N+F)/4,L=(W+R)/4,I=(O+G)/4;if(k>D&&k>M)if(k<0.01)$=0,K=0.707106781,U=0.707106781;else $=Math.sqrt(k),K=B/$,U=L/$;else if(D>M)if(D<0.01)$=0.707106781,K=0,U=0.707106781;else K=Math.sqrt(D),$=B/K,U=I/K;else if(M<0.01)$=0.707106781,K=0.707106781,U=0;else U=Math.sqrt(M),$=L/U,K=I/U;return this.set($,K,U,Q),this}let H=Math.sqrt((G-O)*(G-O)+(W-R)*(W-R)+(F-N)*(F-N));if(Math.abs(H)<0.001)H=1;return this.x=(G-O)/H,this.y=(W-R)/H,this.z=(F-N)/H,this.w=Math.acos((X+E+V-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=E8(this.x,J.x,Q.x),this.y=E8(this.y,J.y,Q.y),this.z=E8(this.z,J.z,Q.z),this.w=E8(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=E8(this.x,J,Q),this.y=E8(this.y,J,Q),this.z=E8(this.z,J,Q),this.w=E8(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(E8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cU extends OJ{constructor(J=1,Q=1,$={}){super();this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=1,this.scissor=new h8(0,0,J,Q),this.scissorTest=!1,this.viewport=new h8(0,0,J,Q);let K={width:J,height:Q,depth:1};$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},$);let U=new y9(K,$.mapping,$.wrapS,$.wrapT,$.magFilter,$.minFilter,$.format,$.type,$.anisotropy,$.colorSpace);U.flipY=!1,U.generateMipmaps=$.generateMipmaps,U.internalFormat=$.internalFormat,this.textures=[];let Z=$.count;for(let q=0;q<Z;q++)this.textures[q]=U.clone(),this.textures[q].isRenderTargetTexture=!0,this.textures[q].renderTarget=this;this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,U=this.textures.length;K<U;K++)this.textures[K].image.width=J,this.textures[K].image.height=Q,this.textures[K].image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let $=0,K=J.textures.length;$<K;$++)this.textures[$]=J.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let Q=Object.assign({},J.texture.image);if(this.texture.source=new p$(Q),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class VJ extends cU{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class u$ extends y9{constructor(J=null,Q=1,$=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class nU extends y9{constructor(J=null,Q=1,$=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class n9{constructor(J=0,Q=0,$=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=K}static slerpFlat(J,Q,$,K,U,Z,q){let Y=$[K+0],X=$[K+1],N=$[K+2],W=$[K+3],F=U[Z+0],E=U[Z+1],O=U[Z+2],R=U[Z+3];if(q===0){J[Q+0]=Y,J[Q+1]=X,J[Q+2]=N,J[Q+3]=W;return}if(q===1){J[Q+0]=F,J[Q+1]=E,J[Q+2]=O,J[Q+3]=R;return}if(W!==R||Y!==F||X!==E||N!==O){let G=1-q,V=Y*F+X*E+N*O+W*R,H=V>=0?1:-1,k=1-V*V;if(k>Number.EPSILON){let M=Math.sqrt(k),B=Math.atan2(M,V*H);G=Math.sin(G*B)/M,q=Math.sin(q*B)/M}let D=q*H;if(Y=Y*G+F*D,X=X*G+E*D,N=N*G+O*D,W=W*G+R*D,G===1-q){let M=1/Math.sqrt(Y*Y+X*X+N*N+W*W);Y*=M,X*=M,N*=M,W*=M}}J[Q]=Y,J[Q+1]=X,J[Q+2]=N,J[Q+3]=W}static multiplyQuaternionsFlat(J,Q,$,K,U,Z){let q=$[K],Y=$[K+1],X=$[K+2],N=$[K+3],W=U[Z],F=U[Z+1],E=U[Z+2],O=U[Z+3];return J[Q]=q*O+N*W+Y*E-X*F,J[Q+1]=Y*O+N*F+X*W-q*E,J[Q+2]=X*O+N*E+q*F-Y*W,J[Q+3]=N*O-q*W-Y*F-X*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,K){return this._x=J,this._y=Q,this._z=$,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:K,_z:U,_order:Z}=J,q=Math.cos,Y=Math.sin,X=q($/2),N=q(K/2),W=q(U/2),F=Y($/2),E=Y(K/2),O=Y(U/2);switch(Z){case"XYZ":this._x=F*N*W+X*E*O,this._y=X*E*W-F*N*O,this._z=X*N*O+F*E*W,this._w=X*N*W-F*E*O;break;case"YXZ":this._x=F*N*W+X*E*O,this._y=X*E*W-F*N*O,this._z=X*N*O-F*E*W,this._w=X*N*W+F*E*O;break;case"ZXY":this._x=F*N*W-X*E*O,this._y=X*E*W+F*N*O,this._z=X*N*O+F*E*W,this._w=X*N*W-F*E*O;break;case"ZYX":this._x=F*N*W-X*E*O,this._y=X*E*W+F*N*O,this._z=X*N*O-F*E*W,this._w=X*N*W+F*E*O;break;case"YZX":this._x=F*N*W+X*E*O,this._y=X*E*W+F*N*O,this._z=X*N*O-F*E*W,this._w=X*N*W-F*E*O;break;case"XZY":this._x=F*N*W-X*E*O,this._y=X*E*W-F*N*O,this._z=X*N*O+F*E*W,this._w=X*N*W+F*E*O;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+Z)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,K=Math.sin($);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],K=Q[4],U=Q[8],Z=Q[1],q=Q[5],Y=Q[9],X=Q[2],N=Q[6],W=Q[10],F=$+q+W;if(F>0){let E=0.5/Math.sqrt(F+1);this._w=0.25/E,this._x=(N-Y)*E,this._y=(U-X)*E,this._z=(Z-K)*E}else if($>q&&$>W){let E=2*Math.sqrt(1+$-q-W);this._w=(N-Y)/E,this._x=0.25*E,this._y=(K+Z)/E,this._z=(U+X)/E}else if(q>W){let E=2*Math.sqrt(1+q-$-W);this._w=(U-X)/E,this._x=(K+Z)/E,this._y=0.25*E,this._z=(Y+N)/E}else{let E=2*Math.sqrt(1+W-$-q);this._w=(Z-K)/E,this._x=(U+X)/E,this._y=(Y+N)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<Number.EPSILON)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(E8(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let K=Math.min(1,Q/$);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:K,_z:U,_w:Z}=J,q=Q._x,Y=Q._y,X=Q._z,N=Q._w;return this._x=$*N+Z*q+K*X-U*Y,this._y=K*N+Z*Y+U*q-$*X,this._z=U*N+Z*X+$*Y-K*q,this._w=Z*N-$*q-K*Y-U*X,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let $=this._x,K=this._y,U=this._z,Z=this._w,q=Z*J._w+$*J._x+K*J._y+U*J._z;if(q<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,q=-q;else this.copy(J);if(q>=1)return this._w=Z,this._x=$,this._y=K,this._z=U,this;let Y=1-q*q;if(Y<=Number.EPSILON){let E=1-Q;return this._w=E*Z+Q*this._w,this._x=E*$+Q*this._x,this._y=E*K+Q*this._y,this._z=E*U+Q*this._z,this.normalize(),this}let X=Math.sqrt(Y),N=Math.atan2(X,q),W=Math.sin((1-Q)*N)/X,F=Math.sin(Q*N)/X;return this._w=Z*W+this._w*F,this._x=$*W+this._x*F,this._y=K*W+this._y*F,this._z=U*W+this._z*F,this._onChangeCallback(),this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),K=Math.sqrt(1-$),U=Math.sqrt($);return this.set(K*Math.sin(J),K*Math.cos(J),U*Math.sin(Q),U*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class j{constructor(J=0,Q=0,$=0){j.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(K5.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(K5.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,K=this.z,U=J.elements;return this.x=U[0]*Q+U[3]*$+U[6]*K,this.y=U[1]*Q+U[4]*$+U[7]*K,this.z=U[2]*Q+U[5]*$+U[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,U=J.elements,Z=1/(U[3]*Q+U[7]*$+U[11]*K+U[15]);return this.x=(U[0]*Q+U[4]*$+U[8]*K+U[12])*Z,this.y=(U[1]*Q+U[5]*$+U[9]*K+U[13])*Z,this.z=(U[2]*Q+U[6]*$+U[10]*K+U[14])*Z,this}applyQuaternion(J){let Q=this.x,$=this.y,K=this.z,U=J.x,Z=J.y,q=J.z,Y=J.w,X=2*(Z*K-q*$),N=2*(q*Q-U*K),W=2*(U*$-Z*Q);return this.x=Q+Y*X+Z*W-q*N,this.y=$+Y*N+q*X-U*W,this.z=K+Y*W+U*N-Z*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,K=this.z,U=J.elements;return this.x=U[0]*Q+U[4]*$+U[8]*K,this.y=U[1]*Q+U[5]*$+U[9]*K,this.z=U[2]*Q+U[6]*$+U[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=E8(this.x,J.x,Q.x),this.y=E8(this.y,J.y,Q.y),this.z=E8(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=E8(this.x,J,Q),this.y=E8(this.y,J,Q),this.z=E8(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(E8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:K,z:U}=J,Z=Q.x,q=Q.y,Y=Q.z;return this.x=K*Y-U*q,this.y=U*Z-$*Y,this.z=$*q-K*Z,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return CK.copy(this).projectOnVector(J),this.sub(CK)}reflect(J){return this.sub(CK.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(E8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,K=this.z-J.z;return Q*Q+$*$+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let K=Math.sin(Q)*J;return this.x=K*Math.sin($),this.y=Math.cos(Q)*J,this.z=K*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var CK=new j,K5=new n9;class tJ{constructor(J=new j(1/0,1/0,1/0),Q=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(L6.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(L6.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=L6.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let U=$.getAttribute("position");if(Q===!0&&U!==void 0&&J.isInstancedMesh!==!0)for(let Z=0,q=U.count;Z<q;Z++){if(J.isMesh===!0)J.getVertexPosition(Z,L6);else L6.fromBufferAttribute(U,Z);L6.applyMatrix4(J.matrixWorld),this.expandByPoint(L6)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();Q$.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();Q$.copy($.boundingBox)}Q$.applyMatrix4(J.matrixWorld),this.union(Q$)}}let K=J.children;for(let U=0,Z=K.length;U<Z;U++)this.expandByObject(K[U],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,L6),L6.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(XQ),$$.subVectors(this.max,XQ),V7.subVectors(J.a,XQ),H7.subVectors(J.b,XQ),G7.subVectors(J.c,XQ),_J.subVectors(H7,V7),LJ.subVectors(G7,H7),pJ.subVectors(V7,G7);let Q=[0,-_J.z,_J.y,0,-LJ.z,LJ.y,0,-pJ.z,pJ.y,_J.z,0,-_J.x,LJ.z,0,-LJ.x,pJ.z,0,-pJ.x,-_J.y,_J.x,0,-LJ.y,LJ.x,0,-pJ.y,pJ.x,0];if(!wK(Q,V7,H7,G7,$$))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!wK(Q,V7,H7,G7,$$))return!1;return K$.crossVectors(_J,LJ),Q=[K$.x,K$.y,K$.z],wK(Q,V7,H7,G7,$$)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,L6).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(L6).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return KJ[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),KJ[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),KJ[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),KJ[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),KJ[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),KJ[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),KJ[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),KJ[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(KJ),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var KJ=[new j,new j,new j,new j,new j,new j,new j,new j],L6=new j,Q$=new tJ,V7=new j,H7=new j,G7=new j,_J=new j,LJ=new j,pJ=new j,XQ=new j,$$=new j,K$=new j,uJ=new j;function wK(J,Q,$,K,U){for(let Z=0,q=J.length-3;Z<=q;Z+=3){uJ.fromArray(J,Z);let Y=U.x*Math.abs(uJ.x)+U.y*Math.abs(uJ.y)+U.z*Math.abs(uJ.z),X=Q.dot(uJ),N=$.dot(uJ),W=K.dot(uJ);if(Math.max(-Math.max(X,N,W),Math.min(X,N,W))>Y)return!1}return!0}var iY=new tJ,WQ=new j,TK=new j;class wQ{constructor(J=new j,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else iY.setFromPoints(J).getCenter($);let K=0;for(let U=0,Z=J.length;U<Z;U++)K=Math.max(K,$.distanceToSquared(J[U]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;WQ.subVectors(J,this.center);let Q=WQ.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),K=($-this.radius)*0.5;this.center.addScaledVector(WQ,K/$),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else TK.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(WQ.copy(J.center).add(TK)),this.expandByPoint(WQ.copy(J.center).sub(TK));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var UJ=new j,jK=new j,U$=new j,IJ=new j,SK=new j,Z$=new j,yK=new j;class TQ{constructor(J=new j,Q=new j(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,UJ)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=UJ.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return UJ.copy(this.origin).addScaledVector(this.direction,Q),UJ.distanceToSquared(J)}distanceSqToSegment(J,Q,$,K){jK.copy(J).add(Q).multiplyScalar(0.5),U$.copy(Q).sub(J).normalize(),IJ.copy(this.origin).sub(jK);let U=J.distanceTo(Q)*0.5,Z=-this.direction.dot(U$),q=IJ.dot(this.direction),Y=-IJ.dot(U$),X=IJ.lengthSq(),N=Math.abs(1-Z*Z),W,F,E,O;if(N>0)if(W=Z*Y-q,F=Z*q-Y,O=U*N,W>=0)if(F>=-O)if(F<=O){let R=1/N;W*=R,F*=R,E=W*(W+Z*F+2*q)+F*(Z*W+F+2*Y)+X}else F=U,W=Math.max(0,-(Z*F+q)),E=-W*W+F*(F+2*Y)+X;else F=-U,W=Math.max(0,-(Z*F+q)),E=-W*W+F*(F+2*Y)+X;else if(F<=-O)W=Math.max(0,-(-Z*U+q)),F=W>0?-U:Math.min(Math.max(-U,-Y),U),E=-W*W+F*(F+2*Y)+X;else if(F<=O)W=0,F=Math.min(Math.max(-U,-Y),U),E=F*(F+2*Y)+X;else W=Math.max(0,-(Z*U+q)),F=W>0?U:Math.min(Math.max(-U,-Y),U),E=-W*W+F*(F+2*Y)+X;else F=Z>0?-U:U,W=Math.max(0,-(Z*F+q)),E=-W*W+F*(F+2*Y)+X;if($)$.copy(this.origin).addScaledVector(this.direction,W);if(K)K.copy(jK).addScaledVector(U$,F);return E}intersectSphere(J,Q){UJ.subVectors(J.center,this.origin);let $=UJ.dot(this.direction),K=UJ.dot(UJ)-$*$,U=J.radius*J.radius;if(K>U)return null;let Z=Math.sqrt(U-K),q=$-Z,Y=$+Z;if(Y<0)return null;if(q<0)return this.at(Y,Q);return this.at(q,Q)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,K,U,Z,q,Y,X=1/this.direction.x,N=1/this.direction.y,W=1/this.direction.z,F=this.origin;if(X>=0)$=(J.min.x-F.x)*X,K=(J.max.x-F.x)*X;else $=(J.max.x-F.x)*X,K=(J.min.x-F.x)*X;if(N>=0)U=(J.min.y-F.y)*N,Z=(J.max.y-F.y)*N;else U=(J.max.y-F.y)*N,Z=(J.min.y-F.y)*N;if($>Z||U>K)return null;if(U>$||isNaN($))$=U;if(Z<K||isNaN(K))K=Z;if(W>=0)q=(J.min.z-F.z)*W,Y=(J.max.z-F.z)*W;else q=(J.max.z-F.z)*W,Y=(J.min.z-F.z)*W;if($>Y||q>K)return null;if(q>$||$!==$)$=q;if(Y<K||K!==K)K=Y;if(K<0)return null;return this.at($>=0?$:K,Q)}intersectsBox(J){return this.intersectBox(J,UJ)!==null}intersectTriangle(J,Q,$,K,U){SK.subVectors(Q,J),Z$.subVectors($,J),yK.crossVectors(SK,Z$);let Z=this.direction.dot(yK),q;if(Z>0){if(K)return null;q=1}else if(Z<0)q=-1,Z=-Z;else return null;IJ.subVectors(this.origin,J);let Y=q*this.direction.dot(Z$.crossVectors(IJ,Z$));if(Y<0)return null;let X=q*this.direction.dot(SK.cross(IJ));if(X<0)return null;if(Y+X>Z)return null;let N=-q*IJ.dot(yK);if(N<0)return null;return this.at(N/Z,U)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class v8{constructor(J,Q,$,K,U,Z,q,Y,X,N,W,F,E,O,R,G){if(v8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,K,U,Z,q,Y,X,N,W,F,E,O,R,G)}set(J,Q,$,K,U,Z,q,Y,X,N,W,F,E,O,R,G){let V=this.elements;return V[0]=J,V[4]=Q,V[8]=$,V[12]=K,V[1]=U,V[5]=Z,V[9]=q,V[13]=Y,V[2]=X,V[6]=N,V[10]=W,V[14]=F,V[3]=E,V[7]=O,V[11]=R,V[15]=G,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new v8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,$=J.elements,K=1/D7.setFromMatrixColumn(J,0).length(),U=1/D7.setFromMatrixColumn(J,1).length(),Z=1/D7.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*K,Q[1]=$[1]*K,Q[2]=$[2]*K,Q[3]=0,Q[4]=$[4]*U,Q[5]=$[5]*U,Q[6]=$[6]*U,Q[7]=0,Q[8]=$[8]*Z,Q[9]=$[9]*Z,Q[10]=$[10]*Z,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,K=J.y,U=J.z,Z=Math.cos($),q=Math.sin($),Y=Math.cos(K),X=Math.sin(K),N=Math.cos(U),W=Math.sin(U);if(J.order==="XYZ"){let F=Z*N,E=Z*W,O=q*N,R=q*W;Q[0]=Y*N,Q[4]=-Y*W,Q[8]=X,Q[1]=E+O*X,Q[5]=F-R*X,Q[9]=-q*Y,Q[2]=R-F*X,Q[6]=O+E*X,Q[10]=Z*Y}else if(J.order==="YXZ"){let F=Y*N,E=Y*W,O=X*N,R=X*W;Q[0]=F+R*q,Q[4]=O*q-E,Q[8]=Z*X,Q[1]=Z*W,Q[5]=Z*N,Q[9]=-q,Q[2]=E*q-O,Q[6]=R+F*q,Q[10]=Z*Y}else if(J.order==="ZXY"){let F=Y*N,E=Y*W,O=X*N,R=X*W;Q[0]=F-R*q,Q[4]=-Z*W,Q[8]=O+E*q,Q[1]=E+O*q,Q[5]=Z*N,Q[9]=R-F*q,Q[2]=-Z*X,Q[6]=q,Q[10]=Z*Y}else if(J.order==="ZYX"){let F=Z*N,E=Z*W,O=q*N,R=q*W;Q[0]=Y*N,Q[4]=O*X-E,Q[8]=F*X+R,Q[1]=Y*W,Q[5]=R*X+F,Q[9]=E*X-O,Q[2]=-X,Q[6]=q*Y,Q[10]=Z*Y}else if(J.order==="YZX"){let F=Z*Y,E=Z*X,O=q*Y,R=q*X;Q[0]=Y*N,Q[4]=R-F*W,Q[8]=O*W+E,Q[1]=W,Q[5]=Z*N,Q[9]=-q*N,Q[2]=-X*N,Q[6]=E*W+O,Q[10]=F-R*W}else if(J.order==="XZY"){let F=Z*Y,E=Z*X,O=q*Y,R=q*X;Q[0]=Y*N,Q[4]=-W,Q[8]=X*N,Q[1]=F*W+R,Q[5]=Z*N,Q[9]=E*W-O,Q[2]=O*W-E,Q[6]=q*N,Q[10]=R*W+F}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(oY,J,aY)}lookAt(J,Q,$){let K=this.elements;if(q6.subVectors(J,Q),q6.lengthSq()===0)q6.z=1;if(q6.normalize(),BJ.crossVectors($,q6),BJ.lengthSq()===0){if(Math.abs($.z)===1)q6.x+=0.0001;else q6.z+=0.0001;q6.normalize(),BJ.crossVectors($,q6)}return BJ.normalize(),q$.crossVectors(q6,BJ),K[0]=BJ.x,K[4]=q$.x,K[8]=q6.x,K[1]=BJ.y,K[5]=q$.y,K[9]=q6.y,K[2]=BJ.z,K[6]=q$.z,K[10]=q6.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,U=this.elements,Z=$[0],q=$[4],Y=$[8],X=$[12],N=$[1],W=$[5],F=$[9],E=$[13],O=$[2],R=$[6],G=$[10],V=$[14],H=$[3],k=$[7],D=$[11],M=$[15],B=K[0],L=K[4],I=K[8],C=K[12],z=K[1],_=K[5],S=K[9],x=K[13],b=K[2],p=K[6],g=K[10],d=K[14],i=K[3],s=K[7],X0=K[11],W0=K[15];return U[0]=Z*B+q*z+Y*b+X*i,U[4]=Z*L+q*_+Y*p+X*s,U[8]=Z*I+q*S+Y*g+X*X0,U[12]=Z*C+q*x+Y*d+X*W0,U[1]=N*B+W*z+F*b+E*i,U[5]=N*L+W*_+F*p+E*s,U[9]=N*I+W*S+F*g+E*X0,U[13]=N*C+W*x+F*d+E*W0,U[2]=O*B+R*z+G*b+V*i,U[6]=O*L+R*_+G*p+V*s,U[10]=O*I+R*S+G*g+V*X0,U[14]=O*C+R*x+G*d+V*W0,U[3]=H*B+k*z+D*b+M*i,U[7]=H*L+k*_+D*p+M*s,U[11]=H*I+k*S+D*g+M*X0,U[15]=H*C+k*x+D*d+M*W0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],K=J[8],U=J[12],Z=J[1],q=J[5],Y=J[9],X=J[13],N=J[2],W=J[6],F=J[10],E=J[14],O=J[3],R=J[7],G=J[11],V=J[15];return O*(+U*Y*W-K*X*W-U*q*F+$*X*F+K*q*E-$*Y*E)+R*(+Q*Y*E-Q*X*F+U*Z*F-K*Z*E+K*X*N-U*Y*N)+G*(+Q*X*W-Q*q*E-U*Z*W+$*Z*E+U*q*N-$*X*N)+V*(-K*q*N-Q*Y*W+Q*q*F+K*Z*W-$*Z*F+$*Y*N)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],U=J[3],Z=J[4],q=J[5],Y=J[6],X=J[7],N=J[8],W=J[9],F=J[10],E=J[11],O=J[12],R=J[13],G=J[14],V=J[15],H=W*G*X-R*F*X+R*Y*E-q*G*E-W*Y*V+q*F*V,k=O*F*X-N*G*X-O*Y*E+Z*G*E+N*Y*V-Z*F*V,D=N*R*X-O*W*X+O*q*E-Z*R*E-N*q*V+Z*W*V,M=O*W*Y-N*R*Y-O*q*F+Z*R*F+N*q*G-Z*W*G,B=Q*H+$*k+K*D+U*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/B;return J[0]=H*L,J[1]=(R*F*U-W*G*U-R*K*E+$*G*E+W*K*V-$*F*V)*L,J[2]=(q*G*U-R*Y*U+R*K*X-$*G*X-q*K*V+$*Y*V)*L,J[3]=(W*Y*U-q*F*U-W*K*X+$*F*X+q*K*E-$*Y*E)*L,J[4]=k*L,J[5]=(N*G*U-O*F*U+O*K*E-Q*G*E-N*K*V+Q*F*V)*L,J[6]=(O*Y*U-Z*G*U-O*K*X+Q*G*X+Z*K*V-Q*Y*V)*L,J[7]=(Z*F*U-N*Y*U+N*K*X-Q*F*X-Z*K*E+Q*Y*E)*L,J[8]=D*L,J[9]=(O*W*U-N*R*U-O*$*E+Q*R*E+N*$*V-Q*W*V)*L,J[10]=(Z*R*U-O*q*U+O*$*X-Q*R*X-Z*$*V+Q*q*V)*L,J[11]=(N*q*U-Z*W*U-N*$*X+Q*W*X+Z*$*E-Q*q*E)*L,J[12]=M*L,J[13]=(N*R*K-O*W*K+O*$*F-Q*R*F-N*$*G+Q*W*G)*L,J[14]=(O*q*K-Z*R*K-O*$*Y+Q*R*Y+Z*$*G-Q*q*G)*L,J[15]=(Z*W*K-N*q*K+N*$*Y-Q*W*Y-Z*$*F+Q*q*F)*L,this}scale(J){let Q=this.elements,$=J.x,K=J.y,U=J.z;return Q[0]*=$,Q[4]*=K,Q[8]*=U,Q[1]*=$,Q[5]*=K,Q[9]*=U,Q[2]*=$,Q[6]*=K,Q[10]*=U,Q[3]*=$,Q[7]*=K,Q[11]*=U,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,K))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),K=Math.sin(Q),U=1-$,Z=J.x,q=J.y,Y=J.z,X=U*Z,N=U*q;return this.set(X*Z+$,X*q-K*Y,X*Y+K*q,0,X*q+K*Y,N*q+$,N*Y-K*Z,0,X*Y-K*q,N*Y+K*Z,U*Y*Y+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,K,U,Z){return this.set(1,$,U,0,J,1,Z,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,$){let K=this.elements,U=Q._x,Z=Q._y,q=Q._z,Y=Q._w,X=U+U,N=Z+Z,W=q+q,F=U*X,E=U*N,O=U*W,R=Z*N,G=Z*W,V=q*W,H=Y*X,k=Y*N,D=Y*W,M=$.x,B=$.y,L=$.z;return K[0]=(1-(R+V))*M,K[1]=(E+D)*M,K[2]=(O-k)*M,K[3]=0,K[4]=(E-D)*B,K[5]=(1-(F+V))*B,K[6]=(G+H)*B,K[7]=0,K[8]=(O+k)*L,K[9]=(G-H)*L,K[10]=(1-(F+R))*L,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,$){let K=this.elements,U=D7.set(K[0],K[1],K[2]).length(),Z=D7.set(K[4],K[5],K[6]).length(),q=D7.set(K[8],K[9],K[10]).length();if(this.determinant()<0)U=-U;J.x=K[12],J.y=K[13],J.z=K[14],I6.copy(this);let X=1/U,N=1/Z,W=1/q;return I6.elements[0]*=X,I6.elements[1]*=X,I6.elements[2]*=X,I6.elements[4]*=N,I6.elements[5]*=N,I6.elements[6]*=N,I6.elements[8]*=W,I6.elements[9]*=W,I6.elements[10]*=W,Q.setFromRotationMatrix(I6),$.x=U,$.y=Z,$.z=q,this}makePerspective(J,Q,$,K,U,Z,q=2000){let Y=this.elements,X=2*U/(Q-J),N=2*U/($-K),W=(Q+J)/(Q-J),F=($+K)/($-K),E,O;if(q===2000)E=-(Z+U)/(Z-U),O=-2*Z*U/(Z-U);else if(q===2001)E=-Z/(Z-U),O=-Z*U/(Z-U);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+q);return Y[0]=X,Y[4]=0,Y[8]=W,Y[12]=0,Y[1]=0,Y[5]=N,Y[9]=F,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=E,Y[14]=O,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,$,K,U,Z,q=2000){let Y=this.elements,X=1/(Q-J),N=1/($-K),W=1/(Z-U),F=(Q+J)*X,E=($+K)*N,O,R;if(q===2000)O=(Z+U)*W,R=-2*W;else if(q===2001)O=U*W,R=-1*W;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+q);return Y[0]=2*X,Y[4]=0,Y[8]=0,Y[12]=-F,Y[1]=0,Y[5]=2*N,Y[9]=0,Y[13]=-E,Y[2]=0,Y[6]=0,Y[10]=R,Y[14]=-O,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<16;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var D7=new j,I6=new v8,oY=new j(0,0,0),aY=new j(1,1,1),BJ=new j,q$=new j,q6=new j,U5=new v8,Z5=new n9;class A6{constructor(J=0,Q=0,$=0,K=A6.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,K=this._order){return this._x=J,this._y=Q,this._z=$,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let K=J.elements,U=K[0],Z=K[4],q=K[8],Y=K[1],X=K[5],N=K[9],W=K[2],F=K[6],E=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(E8(q,-1,1)),Math.abs(q)<0.9999999)this._x=Math.atan2(-N,E),this._z=Math.atan2(-Z,U);else this._x=Math.atan2(F,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-E8(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(q,E),this._z=Math.atan2(Y,X);else this._y=Math.atan2(-W,U),this._z=0;break;case"ZXY":if(this._x=Math.asin(E8(F,-1,1)),Math.abs(F)<0.9999999)this._y=Math.atan2(-W,E),this._z=Math.atan2(-Z,X);else this._y=0,this._z=Math.atan2(Y,U);break;case"ZYX":if(this._y=Math.asin(-E8(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(F,E),this._z=Math.atan2(Y,U);else this._x=0,this._z=Math.atan2(-Z,X);break;case"YZX":if(this._z=Math.asin(E8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-N,X),this._y=Math.atan2(-W,U);else this._x=0,this._y=Math.atan2(q,E);break;case"XZY":if(this._z=Math.asin(-E8(Z,-1,1)),Math.abs(Z)<0.9999999)this._x=Math.atan2(F,X),this._y=Math.atan2(q,U);else this._x=Math.atan2(-N,E),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return U5.makeRotationFromQuaternion(J),this.setFromRotationMatrix(U5,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return Z5.setFromEuler(this),this.setFromQuaternion(Z5,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}A6.DEFAULT_ORDER="XYZ";class m${constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var rY=0,q5=new j,R7=new n9,ZJ=new v8,Y$=new j,EQ=new j,tY=new j,eY=new n9,Y5=new j(1,0,0),N5=new j(0,1,0),X5=new j(0,0,1),W5={type:"added"},JN={type:"removed"},z7={type:"childadded",child:null},vK={type:"childremoved",child:null};class Y9 extends OJ{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:rY++}),this.uuid=aJ(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Y9.DEFAULT_UP.clone();let J=new j,Q=new A6,$=new n9,K=new j(1,1,1);function U(){$.setFromEuler(Q,!1)}function Z(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(U),$._onChange(Z),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new v8},normalMatrix:{value:new F8}}),this.matrix=new v8,this.matrixWorld=new v8,this.matrixAutoUpdate=Y9.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Y9.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new m$,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return R7.setFromAxisAngle(J,Q),this.quaternion.multiply(R7),this}rotateOnWorldAxis(J,Q){return R7.setFromAxisAngle(J,Q),this.quaternion.premultiply(R7),this}rotateX(J){return this.rotateOnAxis(Y5,J)}rotateY(J){return this.rotateOnAxis(N5,J)}rotateZ(J){return this.rotateOnAxis(X5,J)}translateOnAxis(J,Q){return q5.copy(J).applyQuaternion(this.quaternion),this.position.add(q5.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(Y5,J)}translateY(J){return this.translateOnAxis(N5,J)}translateZ(J){return this.translateOnAxis(X5,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(ZJ.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)Y$.copy(J);else Y$.set(J,Q,$);let K=this.parent;if(this.updateWorldMatrix(!0,!1),EQ.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)ZJ.lookAt(EQ,Y$,this.up);else ZJ.lookAt(Y$,EQ,this.up);if(this.quaternion.setFromRotationMatrix(ZJ),K)ZJ.extractRotation(K.matrixWorld),R7.setFromRotationMatrix(ZJ),this.quaternion.premultiply(R7.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(W5),z7.child=J,this.dispatchEvent(z7),z7.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(JN),vK.child=J,this.dispatchEvent(vK),vK.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),ZJ.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),ZJ.multiply(J.parent.matrixWorld);return J.applyMatrix4(ZJ),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(W5),z7.child=J,this.dispatchEvent(z7),z7.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,K=this.children.length;$<K;$++){let Z=this.children[$].getObjectByProperty(J,Q);if(Z!==void 0)return Z}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let K=this.children;for(let U=0,Z=K.length;U<Z;U++)K[U].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(EQ,J,tY),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(EQ,eY,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let K=this.children;for(let U=0,Z=K.length;U<Z;U++)K[U].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,this.name!=="")K.name=this.name;if(this.castShadow===!0)K.castShadow=!0;if(this.receiveShadow===!0)K.receiveShadow=!0;if(this.visible===!1)K.visible=!1;if(this.frustumCulled===!1)K.frustumCulled=!1;if(this.renderOrder!==0)K.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.matrixAutoUpdate===!1)K.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(K.type="InstancedMesh",K.count=this.count,K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.visibility=this._visibility,K.active=this._active,K.bounds=this._bounds.map((q)=>({boxInitialized:q.boxInitialized,boxMin:q.box.min.toArray(),boxMax:q.box.max.toArray(),sphereInitialized:q.sphereInitialized,sphereRadius:q.sphere.radius,sphereCenter:q.sphere.center.toArray()})),K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.geometryCount=this._geometryCount,K.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere={center:K.boundingSphere.center.toArray(),radius:K.boundingSphere.radius};if(this.boundingBox!==null)K.boundingBox={min:K.boundingBox.min.toArray(),max:K.boundingBox.max.toArray()}}function U(q,Y){if(q[Y.uuid]===void 0)q[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=U(J.geometries,this.geometry);let q=this.geometry.parameters;if(q!==void 0&&q.shapes!==void 0){let Y=q.shapes;if(Array.isArray(Y))for(let X=0,N=Y.length;X<N;X++){let W=Y[X];U(J.shapes,W)}else U(J.shapes,Y)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)U(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let q=[];for(let Y=0,X=this.material.length;Y<X;Y++)q.push(U(J.materials,this.material[Y]));K.material=q}else K.material=U(J.materials,this.material);if(this.children.length>0){K.children=[];for(let q=0;q<this.children.length;q++)K.children.push(this.children[q].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let q=0;q<this.animations.length;q++){let Y=this.animations[q];K.animations.push(U(J.animations,Y))}}if(Q){let q=Z(J.geometries),Y=Z(J.materials),X=Z(J.textures),N=Z(J.images),W=Z(J.shapes),F=Z(J.skeletons),E=Z(J.animations),O=Z(J.nodes);if(q.length>0)$.geometries=q;if(Y.length>0)$.materials=Y;if(X.length>0)$.textures=X;if(N.length>0)$.images=N;if(W.length>0)$.shapes=W;if(F.length>0)$.skeletons=F;if(E.length>0)$.animations=E;if(O.length>0)$.nodes=O}return $.object=K,$;function Z(q){let Y=[];for(let X in q){let N=q[X];delete N.metadata,Y.push(N)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let K=J.children[$];this.add(K.clone())}return this}}Y9.DEFAULT_UP=new j(0,1,0);Y9.DEFAULT_MATRIX_AUTO_UPDATE=!0;Y9.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var B6=new j,qJ=new j,fK=new j,YJ=new j,M7=new j,k7=new j,E5=new j,xK=new j,bK=new j,hK=new j,gK=new h8,pK=new h8,uK=new h8;class H6{constructor(J=new j,Q=new j,$=new j){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,K){K.subVectors($,Q),B6.subVectors(J,Q),K.cross(B6);let U=K.lengthSq();if(U>0)return K.multiplyScalar(1/Math.sqrt(U));return K.set(0,0,0)}static getBarycoord(J,Q,$,K,U){B6.subVectors(K,Q),qJ.subVectors($,Q),fK.subVectors(J,Q);let Z=B6.dot(B6),q=B6.dot(qJ),Y=B6.dot(fK),X=qJ.dot(qJ),N=qJ.dot(fK),W=Z*X-q*q;if(W===0)return U.set(0,0,0),null;let F=1/W,E=(X*Y-q*N)*F,O=(Z*N-q*Y)*F;return U.set(1-E-O,O,E)}static containsPoint(J,Q,$,K){if(this.getBarycoord(J,Q,$,K,YJ)===null)return!1;return YJ.x>=0&&YJ.y>=0&&YJ.x+YJ.y<=1}static getInterpolation(J,Q,$,K,U,Z,q,Y){if(this.getBarycoord(J,Q,$,K,YJ)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(U,YJ.x),Y.addScaledVector(Z,YJ.y),Y.addScaledVector(q,YJ.z),Y}static getInterpolatedAttribute(J,Q,$,K,U,Z){return gK.setScalar(0),pK.setScalar(0),uK.setScalar(0),gK.fromBufferAttribute(J,Q),pK.fromBufferAttribute(J,$),uK.fromBufferAttribute(J,K),Z.setScalar(0),Z.addScaledVector(gK,U.x),Z.addScaledVector(pK,U.y),Z.addScaledVector(uK,U.z),Z}static isFrontFacing(J,Q,$,K){return B6.subVectors($,Q),qJ.subVectors(J,Q),B6.cross(qJ).dot(K)<0?!0:!1}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,K){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,$,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return B6.subVectors(this.c,this.b),qJ.subVectors(this.a,this.b),B6.cross(qJ).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return H6.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return H6.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,K,U){return H6.getInterpolation(J,this.a,this.b,this.c,Q,$,K,U)}containsPoint(J){return H6.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return H6.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,K=this.b,U=this.c,Z,q;M7.subVectors(K,$),k7.subVectors(U,$),xK.subVectors(J,$);let Y=M7.dot(xK),X=k7.dot(xK);if(Y<=0&&X<=0)return Q.copy($);bK.subVectors(J,K);let N=M7.dot(bK),W=k7.dot(bK);if(N>=0&&W<=N)return Q.copy(K);let F=Y*W-N*X;if(F<=0&&Y>=0&&N<=0)return Z=Y/(Y-N),Q.copy($).addScaledVector(M7,Z);hK.subVectors(J,U);let E=M7.dot(hK),O=k7.dot(hK);if(O>=0&&E<=O)return Q.copy(U);let R=E*X-Y*O;if(R<=0&&X>=0&&O<=0)return q=X/(X-O),Q.copy($).addScaledVector(k7,q);let G=N*O-E*W;if(G<=0&&W-N>=0&&E-O>=0)return E5.subVectors(U,K),q=(W-N)/(W-N+(E-O)),Q.copy(K).addScaledVector(E5,q);let V=1/(G+R+F);return Z=R*V,q=F*V,Q.copy($).addScaledVector(M7,Z).addScaledVector(k7,q)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var wq={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},PJ={h:0,s:0,l:0},N$={h:0,s:0,l:0};function mK(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class q8{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,P8.toWorkingColorSpace(this,Q),this}setRGB(J,Q,$,K=P8.workingColorSpace){return this.r=J,this.g=Q,this.b=$,P8.toWorkingColorSpace(this,K),this}setHSL(J,Q,$,K=P8.workingColorSpace){if(J=mU(J,1),Q=E8(Q,0,1),$=E8($,0,1),Q===0)this.r=this.g=this.b=$;else{let U=$<=0.5?$*(1+Q):$+Q-$*Q,Z=2*$-U;this.r=mK(Z,U,J+0.3333333333333333),this.g=mK(Z,U,J),this.b=mK(Z,U,J-0.3333333333333333)}return P8.toWorkingColorSpace(this,K),this}setStyle(J,Q="srgb"){function $(U){if(U===void 0)return;if(parseFloat(U)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let U,Z=K[1],q=K[2];switch(Z){case"rgb":case"rgba":if(U=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(q))return $(U[4]),this.setRGB(Math.min(255,parseInt(U[1],10))/255,Math.min(255,parseInt(U[2],10))/255,Math.min(255,parseInt(U[3],10))/255,Q);if(U=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(q))return $(U[4]),this.setRGB(Math.min(100,parseInt(U[1],10))/100,Math.min(100,parseInt(U[2],10))/100,Math.min(100,parseInt(U[3],10))/100,Q);break;case"hsl":case"hsla":if(U=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(q))return $(U[4]),this.setHSL(parseFloat(U[1])/360,parseFloat(U[2])/100,parseFloat(U[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let U=K[1],Z=U.length;if(Z===3)return this.setRGB(parseInt(U.charAt(0),16)/15,parseInt(U.charAt(1),16)/15,parseInt(U.charAt(2),16)/15,Q);else if(Z===6)return this.setHex(parseInt(U,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=wq[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=WJ(J.r),this.g=WJ(J.g),this.b=WJ(J.b),this}copyLinearToSRGB(J){return this.r=A7(J.r),this.g=A7(J.g),this.b=A7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return P8.fromWorkingColorSpace(f9.copy(this),J),Math.round(E8(f9.r*255,0,255))*65536+Math.round(E8(f9.g*255,0,255))*256+Math.round(E8(f9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=P8.workingColorSpace){P8.fromWorkingColorSpace(f9.copy(this),Q);let{r:$,g:K,b:U}=f9,Z=Math.max($,K,U),q=Math.min($,K,U),Y,X,N=(q+Z)/2;if(q===Z)Y=0,X=0;else{let W=Z-q;switch(X=N<=0.5?W/(Z+q):W/(2-Z-q),Z){case $:Y=(K-U)/W+(K<U?6:0);break;case K:Y=(U-$)/W+2;break;case U:Y=($-K)/W+4;break}Y/=6}return J.h=Y,J.s=X,J.l=N,J}getRGB(J,Q=P8.workingColorSpace){return P8.fromWorkingColorSpace(f9.copy(this),Q),J.r=f9.r,J.g=f9.g,J.b=f9.b,J}getStyle(J="srgb"){P8.fromWorkingColorSpace(f9.copy(this),J);let{r:Q,g:$,b:K}=f9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(K*255)})`}offsetHSL(J,Q,$){return this.getHSL(PJ),this.setHSL(PJ.h+J,PJ.s+Q,PJ.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(PJ),J.getHSL(N$);let $=HQ(PJ.h,N$.h,Q),K=HQ(PJ.s,N$.s,Q),U=HQ(PJ.l,N$.l,Q);return this.setHSL($,K,U),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,K=this.b,U=J.elements;return this.r=U[0]*Q+U[3]*$+U[6]*K,this.g=U[1]*Q+U[4]*$+U[7]*K,this.b=U[2]*Q+U[5]*$+U[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var f9=new q8;q8.NAMES=wq;var QN=0;class eJ extends OJ{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:QN++}),this.uuid=aJ(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q8(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set($);else if(K&&K.isVector3&&($&&$.isVector3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.shadowSide!==null)$.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)$.blending=this.blending;if(this.side!==0)$.side=this.side;if(this.vertexColors===!0)$.vertexColors=!0;if(this.opacity<1)$.opacity=this.opacity;if(this.transparent===!0)$.transparent=!0;if(this.blendSrc!==204)$.blendSrc=this.blendSrc;if(this.blendDst!==205)$.blendDst=this.blendDst;if(this.blendEquation!==100)$.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)$.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)$.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)$.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)$.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)$.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)$.depthFunc=this.depthFunc;if(this.depthTest===!1)$.depthTest=this.depthTest;if(this.depthWrite===!1)$.depthWrite=this.depthWrite;if(this.colorWrite===!1)$.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)$.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)$.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)$.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)$.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)$.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)$.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)$.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)$.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)$.rotation=this.rotation;if(this.polygonOffset===!0)$.polygonOffset=!0;if(this.polygonOffsetFactor!==0)$.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)$.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)$.linewidth=this.linewidth;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.dithering===!0)$.dithering=!0;if(this.alphaTest>0)$.alphaTest=this.alphaTest;if(this.alphaHash===!0)$.alphaHash=!0;if(this.alphaToCoverage===!0)$.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)$.premultipliedAlpha=!0;if(this.forceSinglePass===!0)$.forceSinglePass=!0;if(this.wireframe===!0)$.wireframe=!0;if(this.wireframeLinewidth>1)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)$.flatShading=!0;if(this.visible===!1)$.visible=!1;if(this.toneMapped===!1)$.toneMapped=!1;if(this.fog===!1)$.fog=!1;if(Object.keys(this.userData).length>0)$.userData=this.userData;function K(U){let Z=[];for(let q in U){let Y=U[q];delete Y.metadata,Z.push(Y)}return Z}if(Q){let U=K(J.textures),Z=K(J.images);if(U.length>0)$.textures=U;if(Z.length>0)$.images=Z}return $}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let K=Q.length;$=new Array(K);for(let U=0;U!==K;++U)$[U]=Q[U].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class b9 extends eJ{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new q8(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new A6,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var XJ=$N();function $N(){let J=new ArrayBuffer(4),Q=new Float32Array(J),$=new Uint32Array(J),K=new Uint32Array(512),U=new Uint32Array(512);for(let X=0;X<256;++X){let N=X-127;if(N<-27)K[X]=0,K[X|256]=32768,U[X]=24,U[X|256]=24;else if(N<-14)K[X]=1024>>-N-14,K[X|256]=1024>>-N-14|32768,U[X]=-N-1,U[X|256]=-N-1;else if(N<=15)K[X]=N+15<<10,K[X|256]=N+15<<10|32768,U[X]=13,U[X|256]=13;else if(N<128)K[X]=31744,K[X|256]=64512,U[X]=24,U[X|256]=24;else K[X]=31744,K[X|256]=64512,U[X]=13,U[X|256]=13}let Z=new Uint32Array(2048),q=new Uint32Array(64),Y=new Uint32Array(64);for(let X=1;X<1024;++X){let N=X<<13,W=0;while((N&8388608)===0)N<<=1,W-=8388608;N&=-8388609,W+=947912704,Z[X]=N|W}for(let X=1024;X<2048;++X)Z[X]=939524096+(X-1024<<13);for(let X=1;X<31;++X)q[X]=X<<23;q[31]=1199570944,q[32]=2147483648;for(let X=33;X<63;++X)q[X]=2147483648+(X-32<<23);q[63]=3347054592;for(let X=1;X<64;++X)if(X!==32)Y[X]=1024;return{floatView:Q,uint32View:$,baseTable:K,shiftTable:U,mantissaTable:Z,exponentTable:q,offsetTable:Y}}function KN(J){if(Math.abs(J)>65504)console.warn("THREE.DataUtils.toHalfFloat(): Value out of range.");J=E8(J,-65504,65504),XJ.floatView[0]=J;let Q=XJ.uint32View[0],$=Q>>23&511;return XJ.baseTable[$]+((Q&8388607)>>XJ.shiftTable[$])}function UN(J){let Q=J>>10;return XJ.uint32View[0]=XJ.mantissaTable[XJ.offsetTable[Q]+(J&1023)]+XJ.exponentTable[Q],XJ.floatView[0]}var x7={toHalfFloat:KN,fromHalfFloat:UN},D9=new j,X$=new P0;class x9{constructor(J,Q,$=!1){if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let K=0,U=this.itemSize;K<U;K++)this.array[J+K]=Q.array[$+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)X$.fromBufferAttribute(this,Q),X$.applyMatrix3(J),this.setXY(Q,X$.x,X$.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)D9.fromBufferAttribute(this,Q),D9.applyMatrix3(J),this.setXYZ(Q,D9.x,D9.y,D9.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)D9.fromBufferAttribute(this,Q),D9.applyMatrix4(J),this.setXYZ(Q,D9.x,D9.y,D9.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)D9.fromBufferAttribute(this,Q),D9.applyNormalMatrix(J),this.setXYZ(Q,D9.x,D9.y,D9.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)D9.fromBufferAttribute(this,Q),D9.transformDirection(J),this.setXYZ(Q,D9.x,D9.y,D9.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=B7($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=d9($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=B7(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=d9(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=B7(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=d9(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=B7(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=d9(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=B7(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=d9(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=d9(Q,this.array),$=d9($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J*=this.itemSize,this.normalized)Q=d9(Q,this.array),$=d9($,this.array),K=d9(K,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this}setXYZW(J,Q,$,K,U){if(J*=this.itemSize,this.normalized)Q=d9(Q,this.array),$=d9($,this.array),K=d9(K,this.array),U=d9(U,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this.array[J+3]=U,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class d$ extends x9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class l$ extends x9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class M8 extends x9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var ZN=0,V6=new v8,dK=new Y9,_7=new j,Y6=new tJ,FQ=new tJ,C9=new j;class R9 extends OJ{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ZN++}),this.uuid=aJ(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((dU(J))?l$:d$)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let U=new F8().getNormalMatrix(J);$.applyNormalMatrix(U),$.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return V6.makeRotationFromQuaternion(J),this.applyMatrix4(V6),this}rotateX(J){return V6.makeRotationX(J),this.applyMatrix4(V6),this}rotateY(J){return V6.makeRotationY(J),this.applyMatrix4(V6),this}rotateZ(J){return V6.makeRotationZ(J),this.applyMatrix4(V6),this}translate(J,Q,$){return V6.makeTranslation(J,Q,$),this.applyMatrix4(V6),this}scale(J,Q,$){return V6.makeScale(J,Q,$),this.applyMatrix4(V6),this}lookAt(J){return dK.lookAt(J),dK.updateMatrix(),this.applyMatrix4(dK.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_7).negate(),this.translate(_7.x,_7.y,_7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let K=0,U=J.length;K<U;K++){let Z=J[K];$.push(Z.x,Z.y,Z.z||0)}this.setAttribute("position",new M8($,3))}else{let $=Math.min(J.length,Q.count);for(let K=0;K<$;K++){let U=J[K];Q.setXYZ(K,U.x,U.y,U.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new tJ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,K=Q.length;$<K;$++){let U=Q[$];if(Y6.setFromBufferAttribute(U),this.morphTargetsRelative)C9.addVectors(this.boundingBox.min,Y6.min),this.boundingBox.expandByPoint(C9),C9.addVectors(this.boundingBox.max,Y6.max),this.boundingBox.expandByPoint(C9);else this.boundingBox.expandByPoint(Y6.min),this.boundingBox.expandByPoint(Y6.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new wQ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(J){let $=this.boundingSphere.center;if(Y6.setFromBufferAttribute(J),Q)for(let U=0,Z=Q.length;U<Z;U++){let q=Q[U];if(FQ.setFromBufferAttribute(q),this.morphTargetsRelative)C9.addVectors(Y6.min,FQ.min),Y6.expandByPoint(C9),C9.addVectors(Y6.max,FQ.max),Y6.expandByPoint(C9);else Y6.expandByPoint(FQ.min),Y6.expandByPoint(FQ.max)}Y6.getCenter($);let K=0;for(let U=0,Z=J.count;U<Z;U++)C9.fromBufferAttribute(J,U),K=Math.max(K,$.distanceToSquared(C9));if(Q)for(let U=0,Z=Q.length;U<Z;U++){let q=Q[U],Y=this.morphTargetsRelative;for(let X=0,N=q.count;X<N;X++){if(C9.fromBufferAttribute(q,X),Y)_7.fromBufferAttribute(J,X),C9.add(_7);K=Math.max(K,$.distanceToSquared(C9))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:K,uv:U}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new x9(new Float32Array(4*$.count),4));let Z=this.getAttribute("tangent"),q=[],Y=[];for(let I=0;I<$.count;I++)q[I]=new j,Y[I]=new j;let X=new j,N=new j,W=new j,F=new P0,E=new P0,O=new P0,R=new j,G=new j;function V(I,C,z){X.fromBufferAttribute($,I),N.fromBufferAttribute($,C),W.fromBufferAttribute($,z),F.fromBufferAttribute(U,I),E.fromBufferAttribute(U,C),O.fromBufferAttribute(U,z),N.sub(X),W.sub(X),E.sub(F),O.sub(F);let _=1/(E.x*O.y-O.x*E.y);if(!isFinite(_))return;R.copy(N).multiplyScalar(O.y).addScaledVector(W,-E.y).multiplyScalar(_),G.copy(W).multiplyScalar(E.x).addScaledVector(N,-O.x).multiplyScalar(_),q[I].add(R),q[C].add(R),q[z].add(R),Y[I].add(G),Y[C].add(G),Y[z].add(G)}let H=this.groups;if(H.length===0)H=[{start:0,count:J.count}];for(let I=0,C=H.length;I<C;++I){let z=H[I],_=z.start,S=z.count;for(let x=_,b=_+S;x<b;x+=3)V(J.getX(x+0),J.getX(x+1),J.getX(x+2))}let k=new j,D=new j,M=new j,B=new j;function L(I){M.fromBufferAttribute(K,I),B.copy(M);let C=q[I];k.copy(C),k.sub(M.multiplyScalar(M.dot(C))).normalize(),D.crossVectors(B,C);let _=D.dot(Y[I])<0?-1:1;Z.setXYZW(I,k.x,k.y,k.z,_)}for(let I=0,C=H.length;I<C;++I){let z=H[I],_=z.start,S=z.count;for(let x=_,b=_+S;x<b;x+=3)L(J.getX(x+0)),L(J.getX(x+1)),L(J.getX(x+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new x9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let F=0,E=$.count;F<E;F++)$.setXYZ(F,0,0,0);let K=new j,U=new j,Z=new j,q=new j,Y=new j,X=new j,N=new j,W=new j;if(J)for(let F=0,E=J.count;F<E;F+=3){let O=J.getX(F+0),R=J.getX(F+1),G=J.getX(F+2);K.fromBufferAttribute(Q,O),U.fromBufferAttribute(Q,R),Z.fromBufferAttribute(Q,G),N.subVectors(Z,U),W.subVectors(K,U),N.cross(W),q.fromBufferAttribute($,O),Y.fromBufferAttribute($,R),X.fromBufferAttribute($,G),q.add(N),Y.add(N),X.add(N),$.setXYZ(O,q.x,q.y,q.z),$.setXYZ(R,Y.x,Y.y,Y.z),$.setXYZ(G,X.x,X.y,X.z)}else for(let F=0,E=Q.count;F<E;F+=3)K.fromBufferAttribute(Q,F+0),U.fromBufferAttribute(Q,F+1),Z.fromBufferAttribute(Q,F+2),N.subVectors(Z,U),W.subVectors(K,U),N.cross(W),$.setXYZ(F+0,N.x,N.y,N.z),$.setXYZ(F+1,N.x,N.y,N.z),$.setXYZ(F+2,N.x,N.y,N.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)C9.fromBufferAttribute(J,Q),C9.normalize(),J.setXYZ(Q,C9.x,C9.y,C9.z)}toNonIndexed(){function J(q,Y){let{array:X,itemSize:N,normalized:W}=q,F=new X.constructor(Y.length*N),E=0,O=0;for(let R=0,G=Y.length;R<G;R++){if(q.isInterleavedBufferAttribute)E=Y[R]*q.data.stride+q.offset;else E=Y[R]*N;for(let V=0;V<N;V++)F[O++]=X[E++]}return new x9(F,N,W)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new R9,$=this.index.array,K=this.attributes;for(let q in K){let Y=K[q],X=J(Y,$);Q.setAttribute(q,X)}let U=this.morphAttributes;for(let q in U){let Y=[],X=U[q];for(let N=0,W=X.length;N<W;N++){let F=X[N],E=J(F,$);Y.push(E)}Q.morphAttributes[q]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let Z=this.groups;for(let q=0,Y=Z.length;q<Y;q++){let X=Z[q];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let Y=this.parameters;for(let X in Y)if(Y[X]!==void 0)J[X]=Y[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let Y in $){let X=$[Y];J.data.attributes[Y]=X.toJSON(J.data)}let K={},U=!1;for(let Y in this.morphAttributes){let X=this.morphAttributes[Y],N=[];for(let W=0,F=X.length;W<F;W++){let E=X[W];N.push(E.toJSON(J.data))}if(N.length>0)K[Y]=N,U=!0}if(U)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let Z=this.groups;if(Z.length>0)J.data.groups=JSON.parse(JSON.stringify(Z));let q=this.boundingSphere;if(q!==null)J.data.boundingSphere={center:q.center.toArray(),radius:q.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone(Q));let K=J.attributes;for(let X in K){let N=K[X];this.setAttribute(X,N.clone(Q))}let U=J.morphAttributes;for(let X in U){let N=[],W=U[X];for(let F=0,E=W.length;F<E;F++)N.push(W[F].clone(Q));this.morphAttributes[X]=N}this.morphTargetsRelative=J.morphTargetsRelative;let Z=J.groups;for(let X=0,N=Z.length;X<N;X++){let W=Z[X];this.addGroup(W.start,W.count,W.materialIndex)}let q=J.boundingBox;if(q!==null)this.boundingBox=q.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var F5=new v8,mJ=new TQ,W$=new wQ,O5=new j,E$=new j,F$=new j,O$=new j,lK=new j,V$=new j,V5=new j,H$=new j;class w extends Y9{constructor(J=new R9,Q=new b9){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let U=0,Z=K.length;U<Z;U++){let q=K[U].name||String(U);this.morphTargetInfluences.push(0),this.morphTargetDictionary[q]=U}}}}getVertexPosition(J,Q){let $=this.geometry,K=$.attributes.position,U=$.morphAttributes.position,Z=$.morphTargetsRelative;Q.fromBufferAttribute(K,J);let q=this.morphTargetInfluences;if(U&&q){V$.set(0,0,0);for(let Y=0,X=U.length;Y<X;Y++){let N=q[Y],W=U[Y];if(N===0)continue;if(lK.fromBufferAttribute(W,J),Z)V$.addScaledVector(lK,N);else V$.addScaledVector(lK.sub(Q),N)}Q.add(V$)}return Q}raycast(J,Q){let $=this.geometry,K=this.material,U=this.matrixWorld;if(K===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(W$.copy($.boundingSphere),W$.applyMatrix4(U),mJ.copy(J.ray).recast(J.near),W$.containsPoint(mJ.origin)===!1){if(mJ.intersectSphere(W$,O5)===null)return;if(mJ.origin.distanceToSquared(O5)>(J.far-J.near)**2)return}if(F5.copy(U).invert(),mJ.copy(J.ray).applyMatrix4(F5),$.boundingBox!==null){if(mJ.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,mJ)}_computeIntersections(J,Q,$){let K,U=this.geometry,Z=this.material,q=U.index,Y=U.attributes.position,X=U.attributes.uv,N=U.attributes.uv1,W=U.attributes.normal,F=U.groups,E=U.drawRange;if(q!==null)if(Array.isArray(Z))for(let O=0,R=F.length;O<R;O++){let G=F[O],V=Z[G.materialIndex],H=Math.max(G.start,E.start),k=Math.min(q.count,Math.min(G.start+G.count,E.start+E.count));for(let D=H,M=k;D<M;D+=3){let B=q.getX(D),L=q.getX(D+1),I=q.getX(D+2);if(K=G$(this,V,J,$,X,N,W,B,L,I),K)K.faceIndex=Math.floor(D/3),K.face.materialIndex=G.materialIndex,Q.push(K)}}else{let O=Math.max(0,E.start),R=Math.min(q.count,E.start+E.count);for(let G=O,V=R;G<V;G+=3){let H=q.getX(G),k=q.getX(G+1),D=q.getX(G+2);if(K=G$(this,Z,J,$,X,N,W,H,k,D),K)K.faceIndex=Math.floor(G/3),Q.push(K)}}else if(Y!==void 0)if(Array.isArray(Z))for(let O=0,R=F.length;O<R;O++){let G=F[O],V=Z[G.materialIndex],H=Math.max(G.start,E.start),k=Math.min(Y.count,Math.min(G.start+G.count,E.start+E.count));for(let D=H,M=k;D<M;D+=3){let B=D,L=D+1,I=D+2;if(K=G$(this,V,J,$,X,N,W,B,L,I),K)K.faceIndex=Math.floor(D/3),K.face.materialIndex=G.materialIndex,Q.push(K)}}else{let O=Math.max(0,E.start),R=Math.min(Y.count,E.start+E.count);for(let G=O,V=R;G<V;G+=3){let H=G,k=G+1,D=G+2;if(K=G$(this,Z,J,$,X,N,W,H,k,D),K)K.faceIndex=Math.floor(G/3),Q.push(K)}}}}function qN(J,Q,$,K,U,Z,q,Y){let X;if(Q.side===1)X=K.intersectTriangle(q,Z,U,!0,Y);else X=K.intersectTriangle(U,Z,q,Q.side===0,Y);if(X===null)return null;H$.copy(Y),H$.applyMatrix4(J.matrixWorld);let N=$.ray.origin.distanceTo(H$);if(N<$.near||N>$.far)return null;return{distance:N,point:H$.clone(),object:J}}function G$(J,Q,$,K,U,Z,q,Y,X,N){J.getVertexPosition(Y,E$),J.getVertexPosition(X,F$),J.getVertexPosition(N,O$);let W=qN(J,Q,$,K,E$,F$,O$,V5);if(W){let F=new j;if(H6.getBarycoord(V5,E$,F$,O$,F),U)W.uv=H6.getInterpolatedAttribute(U,Y,X,N,F,new P0);if(Z)W.uv1=H6.getInterpolatedAttribute(Z,Y,X,N,F,new P0);if(q){if(W.normal=H6.getInterpolatedAttribute(q,Y,X,N,F,new j),W.normal.dot(K.direction)>0)W.normal.multiplyScalar(-1)}let E={a:Y,b:X,c:N,normal:new j,materialIndex:0};H6.getNormal(E$,F$,O$,E.normal),W.face=E,W.barycoord=F}return W}class u extends R9{constructor(J=1,Q=1,$=1,K=1,U=1,Z=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:K,heightSegments:U,depthSegments:Z};let q=this;K=Math.floor(K),U=Math.floor(U),Z=Math.floor(Z);let Y=[],X=[],N=[],W=[],F=0,E=0;O("z","y","x",-1,-1,$,Q,J,Z,U,0),O("z","y","x",1,-1,$,Q,-J,Z,U,1),O("x","z","y",1,1,J,$,Q,K,Z,2),O("x","z","y",1,-1,J,$,-Q,K,Z,3),O("x","y","z",1,-1,J,Q,$,K,U,4),O("x","y","z",-1,-1,J,Q,-$,K,U,5),this.setIndex(Y),this.setAttribute("position",new M8(X,3)),this.setAttribute("normal",new M8(N,3)),this.setAttribute("uv",new M8(W,2));function O(R,G,V,H,k,D,M,B,L,I,C){let z=D/L,_=M/I,S=D/2,x=M/2,b=B/2,p=L+1,g=I+1,d=0,i=0,s=new j;for(let X0=0;X0<g;X0++){let W0=X0*_-x;for(let G0=0;G0<p;G0++){let C0=G0*z-S;s[R]=C0*H,s[G]=W0*k,s[V]=b,X.push(s.x,s.y,s.z),s[R]=0,s[G]=0,s[V]=B>0?1:-1,N.push(s.x,s.y,s.z),W.push(G0/L),W.push(1-X0/I),d+=1}}for(let X0=0;X0<I;X0++)for(let W0=0;W0<L;W0++){let G0=F+W0+p*X0,C0=F+W0+p*(X0+1),o=F+(W0+1)+p*(X0+1),K0=F+(W0+1)+p*X0;Y.push(G0,C0,K0),Y.push(C0,o,K0),i+=6}q.addGroup(E,i,C),E+=i,F+=d}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new u(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function J7(J){let Q={};for(let $ in J){Q[$]={};for(let K in J[$]){let U=J[$][K];if(U&&(U.isColor||U.isMatrix3||U.isMatrix4||U.isVector2||U.isVector3||U.isVector4||U.isTexture||U.isQuaternion))if(U.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][K]=null;else Q[$][K]=U.clone();else if(Array.isArray(U))Q[$][K]=U.slice();else Q[$][K]=U}}return Q}function h9(J){let Q={};for(let $=0;$<J.length;$++){let K=J7(J[$]);for(let U in K)Q[U]=K[U]}return Q}function YN(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function sU(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return P8.workingColorSpace}var Tq={clone:J7,merge:h9},NN=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,XN=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class h6 extends eJ{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=NN,this.fragmentShader=XN,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=J7(J.uniforms),this.uniformsGroups=YN(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let Z=this.uniforms[K].value;if(Z&&Z.isTexture)Q.uniforms[K]={type:"t",value:Z.toJSON(J).uuid};else if(Z&&Z.isColor)Q.uniforms[K]={type:"c",value:Z.getHex()};else if(Z&&Z.isVector2)Q.uniforms[K]={type:"v2",value:Z.toArray()};else if(Z&&Z.isVector3)Q.uniforms[K]={type:"v3",value:Z.toArray()};else if(Z&&Z.isVector4)Q.uniforms[K]={type:"v4",value:Z.toArray()};else if(Z&&Z.isMatrix3)Q.uniforms[K]={type:"m3",value:Z.toArray()};else if(Z&&Z.isMatrix4)Q.uniforms[K]={type:"m4",value:Z.toArray()};else Q.uniforms[K]={value:Z}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let K in this.extensions)if(this.extensions[K]===!0)$[K]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}}class c$ extends Y9{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new v8,this.projectionMatrix=new v8,this.projectionMatrixInverse=new v8,this.coordinateSystem=2000}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var AJ=new j,H5=new P0,G5=new P0;class w9 extends c${constructor(J=50,Q=1,$=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=lJ*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(VQ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return lJ*2*Math.atan(Math.tan(VQ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){AJ.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(AJ.x,AJ.y).multiplyScalar(-J/AJ.z),AJ.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(AJ.x,AJ.y).multiplyScalar(-J/AJ.z)}getViewSize(J,Q){return this.getViewBounds(J,H5,G5),Q.subVectors(G5,H5)}setViewOffset(J,Q,$,K,U,Z){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=U,this.view.height=Z,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(VQ*0.5*this.fov)/this.zoom,$=2*Q,K=this.aspect*$,U=-0.5*K,Z=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:X}=Z;U+=Z.offsetX*K/Y,Q-=Z.offsetY*$/X,K*=Z.width/Y,$*=Z.height/X}let q=this.filmOffset;if(q!==0)U+=J*q/this.getFilmWidth();this.projectionMatrix.makePerspective(U,U+K,Q,Q-$,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var L7=-90,I7=1;class iU extends Y9{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new w9(L7,I7,J,Q);K.layers=this.layers,this.add(K);let U=new w9(L7,I7,J,Q);U.layers=this.layers,this.add(U);let Z=new w9(L7,I7,J,Q);Z.layers=this.layers,this.add(Z);let q=new w9(L7,I7,J,Q);q.layers=this.layers,this.add(q);let Y=new w9(L7,I7,J,Q);Y.layers=this.layers,this.add(Y);let X=new w9(L7,I7,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,K,U,Z,q,Y]=Q;for(let X of Q)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),U.up.set(0,0,-1),U.lookAt(0,1,0),Z.up.set(0,0,1),Z.lookAt(0,-1,0),q.up.set(0,1,0),q.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),U.up.set(0,0,1),U.lookAt(0,1,0),Z.up.set(0,0,-1),Z.lookAt(0,-1,0),q.up.set(0,-1,0),q.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[U,Z,q,Y,X,N]=this.children,W=J.getRenderTarget(),F=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),O=J.xr.enabled;J.xr.enabled=!1;let R=$.texture.generateMipmaps;$.texture.generateMipmaps=!1,J.setRenderTarget($,0,K),J.render(Q,U),J.setRenderTarget($,1,K),J.render(Q,Z),J.setRenderTarget($,2,K),J.render(Q,q),J.setRenderTarget($,3,K),J.render(Q,Y),J.setRenderTarget($,4,K),J.render(Q,X),$.texture.generateMipmaps=R,J.setRenderTarget($,5,K),J.render(Q,N),J.setRenderTarget(W,F,E),J.xr.enabled=O,$.texture.needsPMREMUpdate=!0}}class n$ extends y9{constructor(J,Q,$,K,U,Z,q,Y,X,N){J=J!==void 0?J:[],Q=Q!==void 0?Q:301;super(J,Q,$,K,U,Z,q,Y,X,N);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class oU extends VJ{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},K=[$,$,$,$,$,$];this.texture=new n$(K,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Q.generateMipmaps!==void 0?Q.generateMipmaps:!1,this.texture.minFilter=Q.minFilter!==void 0?Q.minFilter:1006}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new u(5,5,5),U=new h6({name:"CubemapFromEquirect",uniforms:J7($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:1,blending:0});U.uniforms.tEquirect.value=Q;let Z=new w(K,U),q=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new iU(1,10,this).update(J,Z),Q.minFilter=q,Z.geometry.dispose(),Z.material.dispose(),this}clear(J,Q,$,K){let U=J.getRenderTarget();for(let Z=0;Z<6;Z++)J.setRenderTarget(this,Z),J.clear(Q,$,K);J.setRenderTarget(U)}}class jQ{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new q8(J),this.density=Q}clone(){return new jQ(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Q7 extends Y9{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new A6,this.environmentIntensity=1,this.environmentRotation=new A6,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}class aU extends y9{constructor(J=null,Q=1,$=1,K,U,Z,q,Y,X=1003,N=1003,W,F){super(null,Z,q,Y,X,N,K,U,W,F);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var cK=new j,WN=new j,EN=new F8;class P6{constructor(J=new j(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,K){return this.normal.set(J,Q,$),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let K=cK.subVectors($,Q).cross(WN.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let $=J.delta(cK),K=this.normal.dot($);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let U=-(J.start.dot(this.normal)+this.constant)/K;if(U<0||U>1)return null;return Q.copy(J.start).addScaledVector($,U)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||EN.getNormalMatrix(J),K=this.coplanarPoint(cK).applyMatrix4(J),U=this.normal.applyMatrix3($).normalize();return this.constant=-K.dot(U),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var dJ=new wQ,D$=new j;class SQ{constructor(J=new P6,Q=new P6,$=new P6,K=new P6,U=new P6,Z=new P6){this.planes=[J,Q,$,K,U,Z]}set(J,Q,$,K,U,Z){let q=this.planes;return q[0].copy(J),q[1].copy(Q),q[2].copy($),q[3].copy(K),q[4].copy(U),q[5].copy(Z),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000){let $=this.planes,K=J.elements,U=K[0],Z=K[1],q=K[2],Y=K[3],X=K[4],N=K[5],W=K[6],F=K[7],E=K[8],O=K[9],R=K[10],G=K[11],V=K[12],H=K[13],k=K[14],D=K[15];if($[0].setComponents(Y-U,F-X,G-E,D-V).normalize(),$[1].setComponents(Y+U,F+X,G+E,D+V).normalize(),$[2].setComponents(Y+Z,F+N,G+O,D+H).normalize(),$[3].setComponents(Y-Z,F-N,G-O,D-H).normalize(),$[4].setComponents(Y-q,F-W,G-R,D-k).normalize(),Q===2000)$[5].setComponents(Y+q,F+W,G+R,D+k).normalize();else if(Q===2001)$[5].setComponents(q,W,R,k).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();dJ.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();dJ.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(dJ)}intersectsSprite(J){return dJ.center.set(0,0,0),dJ.radius=0.7071067811865476,dJ.applyMatrix4(J.matrixWorld),this.intersectsSphere(dJ)}intersectsSphere(J){let Q=this.planes,$=J.center,K=-J.radius;for(let U=0;U<6;U++)if(Q[U].distanceToPoint($)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let K=Q[$];if(D$.x=K.normal.x>0?J.max.x:J.min.x,D$.y=K.normal.y>0?J.max.y:J.min.y,D$.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(D$)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class f0 extends Y9{constructor(){super();this.isGroup=!0,this.type="Group"}}class yQ extends y9{constructor(J,Q,$,K,U,Z,q,Y,X){super(J,Q,$,K,U,Z,q,Y,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class s$ extends y9{constructor(J,Q,$,K,U,Z,q,Y,X,N=1026){if(N!==1026&&N!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if($===void 0&&N===1026)$=1014;if($===void 0&&N===1027)$=1020;super(null,K,U,Z,q,Y,N,$,X);this.isDepthTexture=!0,this.image={width:J,height:Q},this.magFilter=q!==void 0?q:1003,this.minFilter=Y!==void 0?Y:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class R6{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,K=this.getPoint(0),U=0;Q.push(0);for(let Z=1;Z<=J;Z++)$=this.getPoint(Z/J),U+=$.distanceTo(K),Q.push(U),K=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q){let $=this.getLengths(),K=0,U=$.length,Z;if(Q)Z=Q;else Z=J*$[U-1];let q=0,Y=U-1,X;while(q<=Y)if(K=Math.floor(q+(Y-q)/2),X=$[K]-Z,X<0)q=K+1;else if(X>0)Y=K-1;else{Y=K;break}if(K=Y,$[K]===Z)return K/(U-1);let N=$[K],F=$[K+1]-N,E=(Z-N)/F;return(K+E)/(U-1)}getTangent(J,Q){let K=J-0.0001,U=J+0.0001;if(K<0)K=0;if(U>1)U=1;let Z=this.getPoint(K),q=this.getPoint(U),Y=Q||(Z.isVector2?new P0:new j);return Y.copy(q).sub(Z).normalize(),Y}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q){let $=new j,K=[],U=[],Z=[],q=new j,Y=new v8;for(let E=0;E<=J;E++){let O=E/J;K[E]=this.getTangentAt(O,new j)}U[0]=new j,Z[0]=new j;let X=Number.MAX_VALUE,N=Math.abs(K[0].x),W=Math.abs(K[0].y),F=Math.abs(K[0].z);if(N<=X)X=N,$.set(1,0,0);if(W<=X)X=W,$.set(0,1,0);if(F<=X)$.set(0,0,1);q.crossVectors(K[0],$).normalize(),U[0].crossVectors(K[0],q),Z[0].crossVectors(K[0],U[0]);for(let E=1;E<=J;E++){if(U[E]=U[E-1].clone(),Z[E]=Z[E-1].clone(),q.crossVectors(K[E-1],K[E]),q.length()>Number.EPSILON){q.normalize();let O=Math.acos(E8(K[E-1].dot(K[E]),-1,1));U[E].applyMatrix4(Y.makeRotationAxis(q,O))}Z[E].crossVectors(K[E],U[E])}if(Q===!0){let E=Math.acos(E8(U[0].dot(U[J]),-1,1));if(E/=J,K[0].dot(q.crossVectors(U[0],U[J]))>0)E=-E;for(let O=1;O<=J;O++)U[O].applyMatrix4(Y.makeRotationAxis(K[O],E*O)),Z[O].crossVectors(K[O],U[O])}return{tangents:K,normals:U,binormals:Z}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class vQ extends R6{constructor(J=0,Q=0,$=1,K=1,U=0,Z=Math.PI*2,q=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=K,this.aStartAngle=U,this.aEndAngle=Z,this.aClockwise=q,this.aRotation=Y}getPoint(J,Q=new P0){let $=Q,K=Math.PI*2,U=this.aEndAngle-this.aStartAngle,Z=Math.abs(U)<Number.EPSILON;while(U<0)U+=K;while(U>K)U-=K;if(U<Number.EPSILON)if(Z)U=0;else U=K;if(this.aClockwise===!0&&!Z)if(U===K)U=-K;else U=U-K;let q=this.aStartAngle+J*U,Y=this.aX+this.xRadius*Math.cos(q),X=this.aY+this.yRadius*Math.sin(q);if(this.aRotation!==0){let N=Math.cos(this.aRotation),W=Math.sin(this.aRotation),F=Y-this.aX,E=X-this.aY;Y=F*N-E*W+this.aX,X=F*W+E*N+this.aY}return $.set(Y,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class rU extends vQ{constructor(J,Q,$,K,U,Z){super(J,Q,$,$,K,U,Z);this.isArcCurve=!0,this.type="ArcCurve"}}function tU(){let J=0,Q=0,$=0,K=0;function U(Z,q,Y,X){J=Z,Q=Y,$=-3*Z+3*q-2*Y-X,K=2*Z-2*q+Y+X}return{initCatmullRom:function(Z,q,Y,X,N){U(q,Y,N*(Y-Z),N*(X-q))},initNonuniformCatmullRom:function(Z,q,Y,X,N,W,F){let E=(q-Z)/N-(Y-Z)/(N+W)+(Y-q)/W,O=(Y-q)/W-(X-q)/(W+F)+(X-Y)/F;E*=W,O*=W,U(q,Y,E,O)},calc:function(Z){let q=Z*Z,Y=q*Z;return J+Q*Z+$*q+K*Y}}}var R$=new j,nK=new tU,sK=new tU,iK=new tU;class b7 extends R6{constructor(J=[],Q=!1,$="centripetal",K=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=K}getPoint(J,Q=new j){let $=Q,K=this.points,U=K.length,Z=(U-(this.closed?0:1))*J,q=Math.floor(Z),Y=Z-q;if(this.closed)q+=q>0?0:(Math.floor(Math.abs(q)/U)+1)*U;else if(Y===0&&q===U-1)q=U-2,Y=1;let X,N;if(this.closed||q>0)X=K[(q-1)%U];else R$.subVectors(K[0],K[1]).add(K[0]),X=R$;let W=K[q%U],F=K[(q+1)%U];if(this.closed||q+2<U)N=K[(q+2)%U];else R$.subVectors(K[U-1],K[U-2]).add(K[U-1]),N=R$;if(this.curveType==="centripetal"||this.curveType==="chordal"){let E=this.curveType==="chordal"?0.5:0.25,O=Math.pow(X.distanceToSquared(W),E),R=Math.pow(W.distanceToSquared(F),E),G=Math.pow(F.distanceToSquared(N),E);if(R<0.0001)R=1;if(O<0.0001)O=R;if(G<0.0001)G=R;nK.initNonuniformCatmullRom(X.x,W.x,F.x,N.x,O,R,G),sK.initNonuniformCatmullRom(X.y,W.y,F.y,N.y,O,R,G),iK.initNonuniformCatmullRom(X.z,W.z,F.z,N.z,O,R,G)}else if(this.curveType==="catmullrom")nK.initCatmullRom(X.x,W.x,F.x,N.x,this.tension),sK.initCatmullRom(X.y,W.y,F.y,N.y,this.tension),iK.initCatmullRom(X.z,W.z,F.z,N.z,this.tension);return $.set(nK.calc(Y),sK.calc(Y),iK.calc(Y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new j().fromArray(K))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function D5(J,Q,$,K,U){let Z=(K-Q)*0.5,q=(U-$)*0.5,Y=J*J,X=J*Y;return(2*$-2*K+Z+q)*X+(-3*$+3*K-2*Z-q)*Y+Z*J+$}function FN(J,Q){let $=1-J;return $*$*Q}function ON(J,Q){return 2*(1-J)*J*Q}function VN(J,Q){return J*J*Q}function GQ(J,Q,$,K){return FN(J,Q)+ON(J,$)+VN(J,K)}function HN(J,Q){let $=1-J;return $*$*$*Q}function GN(J,Q){let $=1-J;return 3*$*$*J*Q}function DN(J,Q){return 3*(1-J)*J*J*Q}function RN(J,Q){return J*J*J*Q}function DQ(J,Q,$,K,U){return HN(J,Q)+GN(J,$)+DN(J,K)+RN(J,U)}class i$ extends R6{constructor(J=new P0,Q=new P0,$=new P0,K=new P0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new P0){let $=Q,K=this.v0,U=this.v1,Z=this.v2,q=this.v3;return $.set(DQ(J,K.x,U.x,Z.x,q.x),DQ(J,K.y,U.y,Z.y,q.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class eU extends R6{constructor(J=new j,Q=new j,$=new j,K=new j){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new j){let $=Q,K=this.v0,U=this.v1,Z=this.v2,q=this.v3;return $.set(DQ(J,K.x,U.x,Z.x,q.x),DQ(J,K.y,U.y,Z.y,q.y),DQ(J,K.z,U.z,Z.z,q.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class o$ extends R6{constructor(J=new P0,Q=new P0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new P0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new P0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class JZ extends R6{constructor(J=new j,Q=new j){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new j){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new j){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class a$ extends R6{constructor(J=new P0,Q=new P0,$=new P0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new P0){let $=Q,K=this.v0,U=this.v1,Z=this.v2;return $.set(GQ(J,K.x,U.x,Z.x),GQ(J,K.y,U.y,Z.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class r$ extends R6{constructor(J=new j,Q=new j,$=new j){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new j){let $=Q,K=this.v0,U=this.v1,Z=this.v2;return $.set(GQ(J,K.x,U.x,Z.x),GQ(J,K.y,U.y,Z.y),GQ(J,K.z,U.z,Z.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class t$ extends R6{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new P0){let $=Q,K=this.points,U=(K.length-1)*J,Z=Math.floor(U),q=U-Z,Y=K[Z===0?Z:Z-1],X=K[Z],N=K[Z>K.length-2?K.length-1:Z+1],W=K[Z>K.length-3?K.length-1:Z+2];return $.set(D5(q,Y.x,X.x,N.x,W.x),D5(q,Y.y,X.y,N.y,W.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new P0().fromArray(K))}return this}}var _$=Object.freeze({__proto__:null,ArcCurve:rU,CatmullRomCurve3:b7,CubicBezierCurve:i$,CubicBezierCurve3:eU,EllipseCurve:vQ,LineCurve:o$,LineCurve3:JZ,QuadraticBezierCurve:a$,QuadraticBezierCurve3:r$,SplineCurve:t$});class QZ extends R6{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _$[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),K=this.getCurveLengths(),U=0;while(U<K.length){if(K[U]>=$){let Z=K[U]-$,q=this.curves[U],Y=q.getLength(),X=Y===0?0:1-Z/Y;return q.getPointAt(X,Q)}U++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,K=this.curves.length;$<K;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let K=0,U=this.curves;K<U.length;K++){let Z=U[K],q=Z.isEllipseCurve?J*2:Z.isLineCurve||Z.isLineCurve3?1:Z.isSplineCurve?J*Z.points.length:J,Y=Z.getPoints(q);for(let X=0;X<Y.length;X++){let N=Y[X];if($&&$.equals(N))continue;Q.push(N),$=N}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let K=J.curves[Q];this.curves.push(K.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let K=this.curves[Q];J.curves.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let K=J.curves[Q];this.curves.push(new _$[K.type]().fromJSON(K))}return this}}class C7 extends QZ{constructor(J){super();if(this.type="Path",this.currentPoint=new P0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new o$(this.currentPoint.clone(),new P0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,K){let U=new a$(this.currentPoint.clone(),new P0(J,Q),new P0($,K));return this.curves.push(U),this.currentPoint.set($,K),this}bezierCurveTo(J,Q,$,K,U,Z){let q=new i$(this.currentPoint.clone(),new P0(J,Q),new P0($,K),new P0(U,Z));return this.curves.push(q),this.currentPoint.set(U,Z),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new t$(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,K,U,Z){let q=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc(J+q,Q+Y,$,K,U,Z),this}absarc(J,Q,$,K,U,Z){return this.absellipse(J,Q,$,$,K,U,Z),this}ellipse(J,Q,$,K,U,Z,q,Y){let X=this.currentPoint.x,N=this.currentPoint.y;return this.absellipse(J+X,Q+N,$,K,U,Z,q,Y),this}absellipse(J,Q,$,K,U,Z,q,Y){let X=new vQ(J,Q,$,K,U,Z,q,Y);if(this.curves.length>0){let W=X.getPoint(0);if(!W.equals(this.currentPoint))this.lineTo(W.x,W.y)}this.curves.push(X);let N=X.getPoint(1);return this.currentPoint.copy(N),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class g6 extends R9{constructor(J=1,Q=32,$=0,K=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:K},Q=Math.max(3,Q);let U=[],Z=[],q=[],Y=[],X=new j,N=new P0;Z.push(0,0,0),q.push(0,0,1),Y.push(0.5,0.5);for(let W=0,F=3;W<=Q;W++,F+=3){let E=$+W/Q*K;X.x=J*Math.cos(E),X.y=J*Math.sin(E),Z.push(X.x,X.y,X.z),q.push(0,0,1),N.x=(Z[F]/J+1)/2,N.y=(Z[F+1]/J+1)/2,Y.push(N.x,N.y)}for(let W=1;W<=Q;W++)U.push(W,W+1,0);this.setIndex(U),this.setAttribute("position",new M8(Z,3)),this.setAttribute("normal",new M8(q,3)),this.setAttribute("uv",new M8(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new g6(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class a0 extends R9{constructor(J=1,Q=1,$=1,K=32,U=1,Z=!1,q=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:K,heightSegments:U,openEnded:Z,thetaStart:q,thetaLength:Y};let X=this;K=Math.floor(K),U=Math.floor(U);let N=[],W=[],F=[],E=[],O=0,R=[],G=$/2,V=0;if(H(),Z===!1){if(J>0)k(!0);if(Q>0)k(!1)}this.setIndex(N),this.setAttribute("position",new M8(W,3)),this.setAttribute("normal",new M8(F,3)),this.setAttribute("uv",new M8(E,2));function H(){let D=new j,M=new j,B=0,L=(Q-J)/$;for(let I=0;I<=U;I++){let C=[],z=I/U,_=z*(Q-J)+J;for(let S=0;S<=K;S++){let x=S/K,b=x*Y+q,p=Math.sin(b),g=Math.cos(b);M.x=_*p,M.y=-z*$+G,M.z=_*g,W.push(M.x,M.y,M.z),D.set(p,L,g).normalize(),F.push(D.x,D.y,D.z),E.push(x,1-z),C.push(O++)}R.push(C)}for(let I=0;I<K;I++)for(let C=0;C<U;C++){let z=R[C][I],_=R[C+1][I],S=R[C+1][I+1],x=R[C][I+1];if(J>0||C!==0)N.push(z,_,x),B+=3;if(Q>0||C!==U-1)N.push(_,S,x),B+=3}X.addGroup(V,B,0),V+=B}function k(D){let M=O,B=new P0,L=new j,I=0,C=D===!0?J:Q,z=D===!0?1:-1;for(let S=1;S<=K;S++)W.push(0,G*z,0),F.push(0,z,0),E.push(0.5,0.5),O++;let _=O;for(let S=0;S<=K;S++){let b=S/K*Y+q,p=Math.cos(b),g=Math.sin(b);L.x=C*g,L.y=G*z,L.z=C*p,W.push(L.x,L.y,L.z),F.push(0,z,0),B.x=p*0.5+0.5,B.y=g*0.5*z+0.5,E.push(B.x,B.y),O++}for(let S=0;S<K;S++){let x=M+S,b=_+S;if(D===!0)N.push(b,b+1,x);else N.push(b+1,b,x);I+=3}X.addGroup(V,I,D===!0?1:2),V+=I}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new a0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class c8 extends C7{constructor(J){super(J);this.uuid=aJ(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,K=this.holes.length;$<K;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let K=J.holes[Q];this.holes.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let K=this.holes[Q];J.holes.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let K=J.holes[Q];this.holes.push(new C7().fromJSON(K))}return this}}var zN={triangulate:function(J,Q,$=2){let K=Q&&Q.length,U=K?Q[0]*$:J.length,Z=jq(J,0,U,$,!0),q=[];if(!Z||Z.next===Z.prev)return q;let Y,X,N,W,F,E,O;if(K)Z=IN(J,Q,Z,$);if(J.length>80*$){Y=N=J[0],X=W=J[1];for(let R=$;R<U;R+=$){if(F=J[R],E=J[R+1],F<Y)Y=F;if(E<X)X=E;if(F>N)N=F;if(E>W)W=E}O=Math.max(N-Y,W-X),O=O!==0?32767/O:0}return zQ(Z,q,$,Y,X,O,0),q}};function jq(J,Q,$,K,U){let Z,q;if(U===fN(J,Q,$,K)>0)for(Z=Q;Z<$;Z+=K)q=R5(Z,J[Z],J[Z+1],q);else for(Z=$-K;Z>=Q;Z-=K)q=R5(Z,J[Z],J[Z+1],q);if(q&&e$(q,q.next))kQ(q),q=q.next;return q}function cJ(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,K;do if(K=!1,!$.steiner&&(e$($,$.next)||J9($.prev,$,$.next)===0)){if(kQ($),$=Q=$.prev,$===$.next)break;K=!0}else $=$.next;while(K||$!==Q);return Q}function zQ(J,Q,$,K,U,Z,q){if(!J)return;if(!q&&Z)wN(J,K,U,Z);let Y=J,X,N;while(J.prev!==J.next){if(X=J.prev,N=J.next,Z?kN(J,K,U,Z):MN(J)){Q.push(X.i/$|0),Q.push(J.i/$|0),Q.push(N.i/$|0),kQ(J),J=N.next,Y=N.next;continue}if(J=N,J===Y){if(!q)zQ(cJ(J),Q,$,K,U,Z,1);else if(q===1)J=_N(cJ(J),Q,$),zQ(J,Q,$,K,U,Z,2);else if(q===2)LN(J,Q,$,K,U,Z);break}}}function MN(J){let Q=J.prev,$=J,K=J.next;if(J9(Q,$,K)>=0)return!1;let U=Q.x,Z=$.x,q=K.x,Y=Q.y,X=$.y,N=K.y,W=U<Z?U<q?U:q:Z<q?Z:q,F=Y<X?Y<N?Y:N:X<N?X:N,E=U>Z?U>q?U:q:Z>q?Z:q,O=Y>X?Y>N?Y:N:X>N?X:N,R=K.next;while(R!==Q){if(R.x>=W&&R.x<=E&&R.y>=F&&R.y<=O&&P7(U,Y,Z,X,q,N,R.x,R.y)&&J9(R.prev,R,R.next)>=0)return!1;R=R.next}return!0}function kN(J,Q,$,K){let U=J.prev,Z=J,q=J.next;if(J9(U,Z,q)>=0)return!1;let Y=U.x,X=Z.x,N=q.x,W=U.y,F=Z.y,E=q.y,O=Y<X?Y<N?Y:N:X<N?X:N,R=W<F?W<E?W:E:F<E?F:E,G=Y>X?Y>N?Y:N:X>N?X:N,V=W>F?W>E?W:E:F>E?F:E,H=rK(O,R,Q,$,K),k=rK(G,V,Q,$,K),D=J.prevZ,M=J.nextZ;while(D&&D.z>=H&&M&&M.z<=k){if(D.x>=O&&D.x<=G&&D.y>=R&&D.y<=V&&D!==U&&D!==q&&P7(Y,W,X,F,N,E,D.x,D.y)&&J9(D.prev,D,D.next)>=0)return!1;if(D=D.prevZ,M.x>=O&&M.x<=G&&M.y>=R&&M.y<=V&&M!==U&&M!==q&&P7(Y,W,X,F,N,E,M.x,M.y)&&J9(M.prev,M,M.next)>=0)return!1;M=M.nextZ}while(D&&D.z>=H){if(D.x>=O&&D.x<=G&&D.y>=R&&D.y<=V&&D!==U&&D!==q&&P7(Y,W,X,F,N,E,D.x,D.y)&&J9(D.prev,D,D.next)>=0)return!1;D=D.prevZ}while(M&&M.z<=k){if(M.x>=O&&M.x<=G&&M.y>=R&&M.y<=V&&M!==U&&M!==q&&P7(Y,W,X,F,N,E,M.x,M.y)&&J9(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function _N(J,Q,$){let K=J;do{let U=K.prev,Z=K.next.next;if(!e$(U,Z)&&Sq(U,K,K.next,Z)&&MQ(U,Z)&&MQ(Z,U))Q.push(U.i/$|0),Q.push(K.i/$|0),Q.push(Z.i/$|0),kQ(K),kQ(K.next),K=J=Z;K=K.next}while(K!==J);return cJ(K)}function LN(J,Q,$,K,U,Z){let q=J;do{let Y=q.next.next;while(Y!==q.prev){if(q.i!==Y.i&&SN(q,Y)){let X=yq(q,Y);q=cJ(q,q.next),X=cJ(X,X.next),zQ(q,Q,$,K,U,Z,0),zQ(X,Q,$,K,U,Z,0);return}Y=Y.next}q=q.next}while(q!==J)}function IN(J,Q,$,K){let U=[],Z,q,Y,X,N;for(Z=0,q=Q.length;Z<q;Z++){if(Y=Q[Z]*K,X=Z<q-1?Q[Z+1]*K:J.length,N=jq(J,Y,X,K,!1),N===N.next)N.steiner=!0;U.push(jN(N))}U.sort(BN);for(Z=0;Z<U.length;Z++)$=PN(U[Z],$);return $}function BN(J,Q){return J.x-Q.x}function PN(J,Q){let $=AN(J,Q);if(!$)return Q;let K=yq($,J);return cJ(K,K.next),cJ($,$.next)}function AN(J,Q){let $=Q,K=-1/0,U,Z=J.x,q=J.y;do{if(q<=$.y&&q>=$.next.y&&$.next.y!==$.y){let E=$.x+(q-$.y)*($.next.x-$.x)/($.next.y-$.y);if(E<=Z&&E>K){if(K=E,U=$.x<$.next.x?$:$.next,E===Z)return U}}$=$.next}while($!==Q);if(!U)return null;let Y=U,X=U.x,N=U.y,W=1/0,F;$=U;do{if(Z>=$.x&&$.x>=X&&Z!==$.x&&P7(q<N?Z:K,q,X,N,q<N?K:Z,q,$.x,$.y)){if(F=Math.abs(q-$.y)/(Z-$.x),MQ($,J)&&(F<W||F===W&&($.x>U.x||$.x===U.x&&CN(U,$))))U=$,W=F}$=$.next}while($!==Y);return U}function CN(J,Q){return J9(J.prev,J,Q.prev)<0&&J9(Q.next,J,J.next)<0}function wN(J,Q,$,K){let U=J;do{if(U.z===0)U.z=rK(U.x,U.y,Q,$,K);U.prevZ=U.prev,U.nextZ=U.next,U=U.next}while(U!==J);U.prevZ.nextZ=null,U.prevZ=null,TN(U)}function TN(J){let Q,$,K,U,Z,q,Y,X,N=1;do{$=J,J=null,Z=null,q=0;while($){q++,K=$,Y=0;for(Q=0;Q<N;Q++)if(Y++,K=K.nextZ,!K)break;X=N;while(Y>0||X>0&&K){if(Y!==0&&(X===0||!K||$.z<=K.z))U=$,$=$.nextZ,Y--;else U=K,K=K.nextZ,X--;if(Z)Z.nextZ=U;else J=U;U.prevZ=Z,Z=U}$=K}Z.nextZ=null,N*=2}while(q>1);return J}function rK(J,Q,$,K,U){return J=(J-$)*U|0,Q=(Q-K)*U|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function jN(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function P7(J,Q,$,K,U,Z,q,Y){return(U-q)*(Q-Y)>=(J-q)*(Z-Y)&&(J-q)*(K-Y)>=($-q)*(Q-Y)&&($-q)*(Z-Y)>=(U-q)*(K-Y)}function SN(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!yN(J,Q)&&(MQ(J,Q)&&MQ(Q,J)&&vN(J,Q)&&(J9(J.prev,J,Q.prev)||J9(J,Q.prev,Q))||e$(J,Q)&&J9(J.prev,J,J.next)>0&&J9(Q.prev,Q,Q.next)>0)}function J9(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function e$(J,Q){return J.x===Q.x&&J.y===Q.y}function Sq(J,Q,$,K){let U=M$(J9(J,Q,$)),Z=M$(J9(J,Q,K)),q=M$(J9($,K,J)),Y=M$(J9($,K,Q));if(U!==Z&&q!==Y)return!0;if(U===0&&z$(J,$,Q))return!0;if(Z===0&&z$(J,K,Q))return!0;if(q===0&&z$($,J,K))return!0;if(Y===0&&z$($,Q,K))return!0;return!1}function z$(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function M$(J){return J>0?1:J<0?-1:0}function yN(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&Sq($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function MQ(J,Q){return J9(J.prev,J,J.next)<0?J9(J,Q,J.next)>=0&&J9(J,J.prev,Q)>=0:J9(J,Q,J.prev)<0||J9(J,J.next,Q)<0}function vN(J,Q){let $=J,K=!1,U=(J.x+Q.x)/2,Z=(J.y+Q.y)/2;do{if($.y>Z!==$.next.y>Z&&$.next.y!==$.y&&U<($.next.x-$.x)*(Z-$.y)/($.next.y-$.y)+$.x)K=!K;$=$.next}while($!==J);return K}function yq(J,Q){let $=new tK(J.i,J.x,J.y),K=new tK(Q.i,Q.x,Q.y),U=J.next,Z=Q.prev;return J.next=Q,Q.prev=J,$.next=U,U.prev=$,K.next=$,$.prev=K,Z.next=K,K.prev=Z,K}function R5(J,Q,$,K){let U=new tK(J,Q,$);if(!K)U.prev=U,U.next=U;else U.next=K.next,U.prev=K,K.next.prev=U,K.next=U;return U}function kQ(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function tK(J,Q,$){this.i=J,this.x=Q,this.y=$,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function fN(J,Q,$,K){let U=0;for(let Z=Q,q=$-K;Z<$;Z+=K)U+=(J[q]-J[Z])*(J[Z+1]+J[q+1]),q=Z;return U}class EJ{static area(J){let Q=J.length,$=0;for(let K=Q-1,U=0;U<Q;K=U++)$+=J[K].x*J[U].y-J[U].x*J[K].y;return $*0.5}static isClockWise(J){return EJ.area(J)<0}static triangulateShape(J,Q){let $=[],K=[],U=[];z5(J),M5($,J);let Z=J.length;Q.forEach(z5);for(let Y=0;Y<Q.length;Y++)K.push(Z),Z+=Q[Y].length,M5($,Q[Y]);let q=zN.triangulate($,K);for(let Y=0;Y<q.length;Y+=3)U.push(q.slice(Y,Y+3));return U}}function z5(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function M5(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class g9 extends R9{constructor(J=new c8([new P0(0.5,0.5),new P0(-0.5,0.5),new P0(-0.5,-0.5),new P0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,K=[],U=[];for(let q=0,Y=J.length;q<Y;q++){let X=J[q];Z(X)}this.setAttribute("position",new M8(K,3)),this.setAttribute("uv",new M8(U,2)),this.computeVertexNormals();function Z(q){let Y=[],X=Q.curveSegments!==void 0?Q.curveSegments:12,N=Q.steps!==void 0?Q.steps:1,W=Q.depth!==void 0?Q.depth:1,F=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,E=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,O=Q.bevelSize!==void 0?Q.bevelSize:E-0.1,R=Q.bevelOffset!==void 0?Q.bevelOffset:0,G=Q.bevelSegments!==void 0?Q.bevelSegments:3,V=Q.extrudePath,H=Q.UVGenerator!==void 0?Q.UVGenerator:xN,k,D=!1,M,B,L,I;if(V)k=V.getSpacedPoints(N),D=!0,F=!1,M=V.computeFrenetFrames(N,!1),B=new j,L=new j,I=new j;if(!F)G=0,E=0,O=0,R=0;let C=q.extractPoints(X),z=C.shape,_=C.holes;if(!EJ.isClockWise(z)){z=z.reverse();for(let a=0,E0=_.length;a<E0;a++){let y=_[a];if(EJ.isClockWise(y))_[a]=y.reverse()}}let x=EJ.triangulateShape(z,_),b=z;for(let a=0,E0=_.length;a<E0;a++){let y=_[a];z=z.concat(y)}function p(a,E0,y){if(!E0)console.error("THREE.ExtrudeGeometry: vec does not exist");return a.clone().addScaledVector(E0,y)}let g=z.length,d=x.length;function i(a,E0,y){let Q0,U0,S0,q0=a.x-E0.x,x0=a.y-E0.y,M0=y.x-a.x,k0=y.y-a.y,f=q0*q0+x0*x0,P=q0*k0-x0*M0;if(Math.abs(P)>Number.EPSILON){let c=Math.sqrt(f),$0=Math.sqrt(M0*M0+k0*k0),N0=E0.x-x0/c,J0=E0.y+q0/c,c0=y.x-k0/$0,T0=y.y+M0/$0,w0=((c0-N0)*k0-(T0-J0)*M0)/(q0*k0-x0*M0);Q0=N0+q0*w0-a.x,U0=J0+x0*w0-a.y;let o0=Q0*Q0+U0*U0;if(o0<=2)return new P0(Q0,U0);else S0=Math.sqrt(o0/2)}else{let c=!1;if(q0>Number.EPSILON){if(M0>Number.EPSILON)c=!0}else if(q0<-Number.EPSILON){if(M0<-Number.EPSILON)c=!0}else if(Math.sign(x0)===Math.sign(k0))c=!0;if(c)Q0=-x0,U0=q0,S0=Math.sqrt(f);else Q0=q0,U0=x0,S0=Math.sqrt(f/2)}return new P0(Q0/S0,U0/S0)}let s=[];for(let a=0,E0=b.length,y=E0-1,Q0=a+1;a<E0;a++,y++,Q0++){if(y===E0)y=0;if(Q0===E0)Q0=0;s[a]=i(b[a],b[y],b[Q0])}let X0=[],W0,G0=s.concat();for(let a=0,E0=_.length;a<E0;a++){let y=_[a];W0=[];for(let Q0=0,U0=y.length,S0=U0-1,q0=Q0+1;Q0<U0;Q0++,S0++,q0++){if(S0===U0)S0=0;if(q0===U0)q0=0;W0[Q0]=i(y[Q0],y[S0],y[q0])}X0.push(W0),G0=G0.concat(W0)}for(let a=0;a<G;a++){let E0=a/G,y=E*Math.cos(E0*Math.PI/2),Q0=O*Math.sin(E0*Math.PI/2)+R;for(let U0=0,S0=b.length;U0<S0;U0++){let q0=p(b[U0],s[U0],Q0);H0(q0.x,q0.y,-y)}for(let U0=0,S0=_.length;U0<S0;U0++){let q0=_[U0];W0=X0[U0];for(let x0=0,M0=q0.length;x0<M0;x0++){let k0=p(q0[x0],W0[x0],Q0);H0(k0.x,k0.y,-y)}}}let C0=O+R;for(let a=0;a<g;a++){let E0=F?p(z[a],G0[a],C0):z[a];if(!D)H0(E0.x,E0.y,0);else L.copy(M.normals[0]).multiplyScalar(E0.x),B.copy(M.binormals[0]).multiplyScalar(E0.y),I.copy(k[0]).add(L).add(B),H0(I.x,I.y,I.z)}for(let a=1;a<=N;a++)for(let E0=0;E0<g;E0++){let y=F?p(z[E0],G0[E0],C0):z[E0];if(!D)H0(y.x,y.y,W/N*a);else L.copy(M.normals[a]).multiplyScalar(y.x),B.copy(M.binormals[a]).multiplyScalar(y.y),I.copy(k[a]).add(L).add(B),H0(I.x,I.y,I.z)}for(let a=G-1;a>=0;a--){let E0=a/G,y=E*Math.cos(E0*Math.PI/2),Q0=O*Math.sin(E0*Math.PI/2)+R;for(let U0=0,S0=b.length;U0<S0;U0++){let q0=p(b[U0],s[U0],Q0);H0(q0.x,q0.y,W+y)}for(let U0=0,S0=_.length;U0<S0;U0++){let q0=_[U0];W0=X0[U0];for(let x0=0,M0=q0.length;x0<M0;x0++){let k0=p(q0[x0],W0[x0],Q0);if(!D)H0(k0.x,k0.y,W+y);else H0(k0.x,k0.y+k[N-1].y,k[N-1].x+y)}}}o(),K0();function o(){let a=K.length/3;if(F){let E0=0,y=g*E0;for(let Q0=0;Q0<d;Q0++){let U0=x[Q0];Z0(U0[2]+y,U0[1]+y,U0[0]+y)}E0=N+G*2,y=g*E0;for(let Q0=0;Q0<d;Q0++){let U0=x[Q0];Z0(U0[0]+y,U0[1]+y,U0[2]+y)}}else{for(let E0=0;E0<d;E0++){let y=x[E0];Z0(y[2],y[1],y[0])}for(let E0=0;E0<d;E0++){let y=x[E0];Z0(y[0]+g*N,y[1]+g*N,y[2]+g*N)}}$.addGroup(a,K.length/3-a,0)}function K0(){let a=K.length/3,E0=0;B0(b,E0),E0+=b.length;for(let y=0,Q0=_.length;y<Q0;y++){let U0=_[y];B0(U0,E0),E0+=U0.length}$.addGroup(a,K.length/3-a,1)}function B0(a,E0){let y=a.length;while(--y>=0){let Q0=y,U0=y-1;if(U0<0)U0=a.length-1;for(let S0=0,q0=N+G*2;S0<q0;S0++){let x0=g*S0,M0=g*(S0+1),k0=E0+Q0+x0,f=E0+U0+x0,P=E0+U0+M0,c=E0+Q0+M0;D0(k0,f,P,c)}}}function H0(a,E0,y){Y.push(a),Y.push(E0),Y.push(y)}function Z0(a,E0,y){I0(a),I0(E0),I0(y);let Q0=K.length/3,U0=H.generateTopUV($,K,Q0-3,Q0-2,Q0-1);L0(U0[0]),L0(U0[1]),L0(U0[2])}function D0(a,E0,y,Q0){I0(a),I0(E0),I0(Q0),I0(E0),I0(y),I0(Q0);let U0=K.length/3,S0=H.generateSideWallUV($,K,U0-6,U0-3,U0-2,U0-1);L0(S0[0]),L0(S0[1]),L0(S0[3]),L0(S0[1]),L0(S0[2]),L0(S0[3])}function I0(a){K.push(Y[a*3+0]),K.push(Y[a*3+1]),K.push(Y[a*3+2])}function L0(a){U.push(a.x),U.push(a.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return bN(Q,$,J)}static fromJSON(J,Q){let $=[];for(let U=0,Z=J.shapes.length;U<Z;U++){let q=Q[J.shapes[U]];$.push(q)}let K=J.options.extrudePath;if(K!==void 0)J.options.extrudePath=new _$[K.type]().fromJSON(K);return new g9($,J.options)}}var xN={generateTopUV:function(J,Q,$,K,U){let Z=Q[$*3],q=Q[$*3+1],Y=Q[K*3],X=Q[K*3+1],N=Q[U*3],W=Q[U*3+1];return[new P0(Z,q),new P0(Y,X),new P0(N,W)]},generateSideWallUV:function(J,Q,$,K,U,Z){let q=Q[$*3],Y=Q[$*3+1],X=Q[$*3+2],N=Q[K*3],W=Q[K*3+1],F=Q[K*3+2],E=Q[U*3],O=Q[U*3+1],R=Q[U*3+2],G=Q[Z*3],V=Q[Z*3+1],H=Q[Z*3+2];if(Math.abs(Y-W)<Math.abs(q-N))return[new P0(q,1-X),new P0(N,1-F),new P0(E,1-R),new P0(G,1-H)];else return[new P0(Y,1-X),new P0(W,1-F),new P0(O,1-R),new P0(V,1-H)]}};function bN(J,Q,$){if($.shapes=[],Array.isArray(J))for(let K=0,U=J.length;K<U;K++){let Z=J[K];$.shapes.push(Z.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class L8 extends R9{constructor(J=1,Q=1,$=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:K};let U=J/2,Z=Q/2,q=Math.floor($),Y=Math.floor(K),X=q+1,N=Y+1,W=J/q,F=Q/Y,E=[],O=[],R=[],G=[];for(let V=0;V<N;V++){let H=V*F-Z;for(let k=0;k<X;k++){let D=k*W-U;O.push(D,-H,0),R.push(0,0,1),G.push(k/q),G.push(1-V/Y)}}for(let V=0;V<Y;V++)for(let H=0;H<q;H++){let k=H+X*V,D=H+X*(V+1),M=H+1+X*(V+1),B=H+1+X*V;E.push(k,D,B),E.push(D,M,B)}this.setIndex(E),this.setAttribute("position",new M8(O,3)),this.setAttribute("normal",new M8(R,3)),this.setAttribute("uv",new M8(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new L8(J.width,J.height,J.widthSegments,J.heightSegments)}}class fQ extends R9{constructor(J=0.5,Q=1,$=32,K=1,U=0,Z=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:K,thetaStart:U,thetaLength:Z},$=Math.max(3,$),K=Math.max(1,K);let q=[],Y=[],X=[],N=[],W=J,F=(Q-J)/K,E=new j,O=new P0;for(let R=0;R<=K;R++){for(let G=0;G<=$;G++){let V=U+G/$*Z;E.x=W*Math.cos(V),E.y=W*Math.sin(V),Y.push(E.x,E.y,E.z),X.push(0,0,1),O.x=(E.x/Q+1)/2,O.y=(E.y/Q+1)/2,N.push(O.x,O.y)}W+=F}for(let R=0;R<K;R++){let G=R*($+1);for(let V=0;V<$;V++){let H=V+G,k=H,D=H+$+1,M=H+$+2,B=H+1;q.push(k,D,B),q.push(D,M,B)}}this.setIndex(q),this.setAttribute("position",new M8(Y,3)),this.setAttribute("normal",new M8(X,3)),this.setAttribute("uv",new M8(N,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new fQ(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class p9 extends R9{constructor(J=new c8([new P0(0,0.5),new P0(-0.5,-0.5),new P0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],K=[],U=[],Z=[],q=0,Y=0;if(Array.isArray(J)===!1)X(J);else for(let N=0;N<J.length;N++)X(J[N]),this.addGroup(q,Y,N),q+=Y,Y=0;this.setIndex($),this.setAttribute("position",new M8(K,3)),this.setAttribute("normal",new M8(U,3)),this.setAttribute("uv",new M8(Z,2));function X(N){let W=K.length/3,F=N.extractPoints(Q),E=F.shape,O=F.holes;if(EJ.isClockWise(E)===!1)E=E.reverse();for(let G=0,V=O.length;G<V;G++){let H=O[G];if(EJ.isClockWise(H)===!0)O[G]=H.reverse()}let R=EJ.triangulateShape(E,O);for(let G=0,V=O.length;G<V;G++){let H=O[G];E=E.concat(H)}for(let G=0,V=E.length;G<V;G++){let H=E[G];K.push(H.x,H.y,0),U.push(0,0,1),Z.push(H.x,H.y)}for(let G=0,V=R.length;G<V;G++){let H=R[G],k=H[0]+W,D=H[1]+W,M=H[2]+W;$.push(k,D,M),Y+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return hN(Q,J)}static fromJSON(J,Q){let $=[];for(let K=0,U=J.shapes.length;K<U;K++){let Z=Q[J.shapes[K]];$.push(Z)}return new p9($,J.curveSegments)}}function hN(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,K=J.length;$<K;$++){let U=J[$];Q.shapes.push(U.uuid)}else Q.shapes.push(J.uuid);return Q}class h7 extends R9{constructor(J=1,Q=32,$=16,K=0,U=Math.PI*2,Z=0,q=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:K,phiLength:U,thetaStart:Z,thetaLength:q},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let Y=Math.min(Z+q,Math.PI),X=0,N=[],W=new j,F=new j,E=[],O=[],R=[],G=[];for(let V=0;V<=$;V++){let H=[],k=V/$,D=0;if(V===0&&Z===0)D=0.5/Q;else if(V===$&&Y===Math.PI)D=-0.5/Q;for(let M=0;M<=Q;M++){let B=M/Q;W.x=-J*Math.cos(K+B*U)*Math.sin(Z+k*q),W.y=J*Math.cos(Z+k*q),W.z=J*Math.sin(K+B*U)*Math.sin(Z+k*q),O.push(W.x,W.y,W.z),F.copy(W).normalize(),R.push(F.x,F.y,F.z),G.push(B+D,1-k),H.push(X++)}N.push(H)}for(let V=0;V<$;V++)for(let H=0;H<Q;H++){let k=N[V][H+1],D=N[V][H],M=N[V+1][H],B=N[V+1][H+1];if(V!==0||Z>0)E.push(k,D,B);if(V!==$-1||Y<Math.PI)E.push(D,M,B)}this.setIndex(E),this.setAttribute("position",new M8(O,3)),this.setAttribute("normal",new M8(R,3)),this.setAttribute("uv",new M8(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new h7(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class z6 extends R9{constructor(J=1,Q=0.4,$=12,K=48,U=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:K,arc:U},$=Math.floor($),K=Math.floor(K);let Z=[],q=[],Y=[],X=[],N=new j,W=new j,F=new j;for(let E=0;E<=$;E++)for(let O=0;O<=K;O++){let R=O/K*U,G=E/$*Math.PI*2;W.x=(J+Q*Math.cos(G))*Math.cos(R),W.y=(J+Q*Math.cos(G))*Math.sin(R),W.z=Q*Math.sin(G),q.push(W.x,W.y,W.z),N.x=J*Math.cos(R),N.y=J*Math.sin(R),F.subVectors(W,N).normalize(),Y.push(F.x,F.y,F.z),X.push(O/K),X.push(E/$)}for(let E=1;E<=$;E++)for(let O=1;O<=K;O++){let R=(K+1)*E+O-1,G=(K+1)*(E-1)+O-1,V=(K+1)*(E-1)+O,H=(K+1)*E+O;Z.push(R,G,H),Z.push(G,V,H)}this.setIndex(Z),this.setAttribute("position",new M8(q,3)),this.setAttribute("normal",new M8(Y,3)),this.setAttribute("uv",new M8(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new z6(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class g7 extends R9{constructor(J=new r$(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),Q=64,$=1,K=8,U=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:K,closed:U};let Z=J.computeFrenetFrames(Q,U);this.tangents=Z.tangents,this.normals=Z.normals,this.binormals=Z.binormals;let q=new j,Y=new j,X=new P0,N=new j,W=[],F=[],E=[],O=[];R(),this.setIndex(O),this.setAttribute("position",new M8(W,3)),this.setAttribute("normal",new M8(F,3)),this.setAttribute("uv",new M8(E,2));function R(){for(let k=0;k<Q;k++)G(k);G(U===!1?Q:0),H(),V()}function G(k){N=J.getPointAt(k/Q,N);let D=Z.normals[k],M=Z.binormals[k];for(let B=0;B<=K;B++){let L=B/K*Math.PI*2,I=Math.sin(L),C=-Math.cos(L);Y.x=C*D.x+I*M.x,Y.y=C*D.y+I*M.y,Y.z=C*D.z+I*M.z,Y.normalize(),F.push(Y.x,Y.y,Y.z),q.x=N.x+$*Y.x,q.y=N.y+$*Y.y,q.z=N.z+$*Y.z,W.push(q.x,q.y,q.z)}}function V(){for(let k=1;k<=Q;k++)for(let D=1;D<=K;D++){let M=(K+1)*(k-1)+(D-1),B=(K+1)*k+(D-1),L=(K+1)*k+D,I=(K+1)*(k-1)+D;O.push(M,B,I),O.push(B,L,I)}}function H(){for(let k=0;k<=Q;k++)for(let D=0;D<=K;D++)X.x=k/Q,X.y=D/K,E.push(X.x,X.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new g7(new _$[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class g0 extends eJ{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new q8(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q8(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new A6,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class JK extends g0{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new P0(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return E8(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new q8(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new q8(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new q8(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessRange=[...J.iridescenceThicknessRange],this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class $Z extends eJ{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class KZ extends eJ{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function k$(J,Q,$){if(!J||!$&&J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function gN(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class p7{constructor(J,Q,$,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,K=Q[$],U=Q[$-1];$:{J:{let Z;Q:{K:if(!(J<K)){for(let q=$+2;;){if(K===void 0){if(J<U)break K;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===q)break;if(U=K,K=Q[++$],J<K)break J}Z=Q.length;break Q}if(!(J>=U)){let q=Q[1];if(J<q)$=2,U=q;for(let Y=$-2;;){if(U===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(K=U,U=Q[--$-1],J>=U)break J}Z=$,$=0;break Q}break $}while($<Z){let q=$+Z>>>1;if(J<Q[q])Z=q;else $=q+1}if(K=Q[$],U=Q[$-1],U===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,U,K)}return this.interpolate_($,U,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,K=this.valueSize,U=J*K;for(let Z=0;Z!==K;++Z)Q[Z]=$[U+Z];return Q}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class UZ extends p7{constructor(J,Q,$,K){super(J,Q,$,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let K=this.parameterPositions,U=J-2,Z=J+1,q=K[U],Y=K[Z];if(q===void 0)switch(this.getSettings_().endingStart){case 2401:U=J,q=2*Q-$;break;case 2402:U=K.length-2,q=Q+K[U]-K[U+1];break;default:U=J,q=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:Z=J,Y=2*$-Q;break;case 2402:Z=1,Y=$+K[1]-K[0];break;default:Z=J-1,Y=Q}let X=($-Q)*0.5,N=this.valueSize;this._weightPrev=X/(Q-q),this._weightNext=X/(Y-$),this._offsetPrev=U*N,this._offsetNext=Z*N}interpolate_(J,Q,$,K){let U=this.resultBuffer,Z=this.sampleValues,q=this.valueSize,Y=J*q,X=Y-q,N=this._offsetPrev,W=this._offsetNext,F=this._weightPrev,E=this._weightNext,O=($-Q)/(K-Q),R=O*O,G=R*O,V=-F*G+2*F*R-F*O,H=(1+F)*G+(-1.5-2*F)*R+(-0.5+F)*O+1,k=(-1-E)*G+(1.5+E)*R+0.5*O,D=E*G-E*R;for(let M=0;M!==q;++M)U[M]=V*Z[N+M]+H*Z[X+M]+k*Z[Y+M]+D*Z[W+M];return U}}class ZZ extends p7{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let U=this.resultBuffer,Z=this.sampleValues,q=this.valueSize,Y=J*q,X=Y-q,N=($-Q)/(K-Q),W=1-N;for(let F=0;F!==q;++F)U[F]=Z[X+F]*W+Z[Y+F]*N;return U}}class qZ extends p7{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class w6{constructor(J,Q,$,K){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=k$(Q,this.TimeBufferType),this.values=k$($,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:k$(J.times,Array),values:k$(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)$.interpolation=K}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new qZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new ZZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new UZ(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return console.warn("THREE.KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]*=J}return this}trim(J,Q){let $=this.times,K=$.length,U=0,Z=K-1;while(U!==K&&$[U]<J)++U;while(Z!==-1&&$[Z]>Q)--Z;if(++Z,U!==0||Z!==K){if(U>=Z)Z=Math.max(Z,1),U=Z-1;let q=this.getValueSize();this.times=$.slice(U,Z),this.values=this.values.slice(U*q,Z*q)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,K=this.values,U=$.length;if(U===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let Z=null;for(let q=0;q!==U;q++){let Y=$[q];if(typeof Y==="number"&&isNaN(Y)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,q,Y),J=!1;break}if(Z!==null&&Z>Y){console.error("THREE.KeyframeTrack: Out of order keys.",this,q,Y,Z),J=!1;break}Z=Y}if(K!==void 0){if(gN(K))for(let q=0,Y=K.length;q!==Y;++q){let X=K[q];if(isNaN(X)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,q,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),K=this.getInterpolation()===2302,U=J.length-1,Z=1;for(let q=1;q<U;++q){let Y=!1,X=J[q],N=J[q+1];if(X!==N&&(q!==1||X!==J[0]))if(!K){let W=q*$,F=W-$,E=W+$;for(let O=0;O!==$;++O){let R=Q[W+O];if(R!==Q[F+O]||R!==Q[E+O]){Y=!0;break}}}else Y=!0;if(Y){if(q!==Z){J[Z]=J[q];let W=q*$,F=Z*$;for(let E=0;E!==$;++E)Q[F+E]=Q[W+E]}++Z}}if(U>0){J[Z]=J[U];for(let q=U*$,Y=Z*$,X=0;X!==$;++X)Q[Y+X]=Q[q+X];++Z}if(Z!==J.length)this.times=J.slice(0,Z),this.values=Q.slice(0,Z*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);return K.createInterpolant=this.createInterpolant,K}}w6.prototype.TimeBufferType=Float32Array;w6.prototype.ValueBufferType=Float32Array;w6.prototype.DefaultInterpolation=2301;class $7 extends w6{constructor(J,Q,$){super(J,Q,$)}}$7.prototype.ValueTypeName="bool";$7.prototype.ValueBufferType=Array;$7.prototype.DefaultInterpolation=2300;$7.prototype.InterpolantFactoryMethodLinear=void 0;$7.prototype.InterpolantFactoryMethodSmooth=void 0;class YZ extends w6{}YZ.prototype.ValueTypeName="color";class NZ extends w6{}NZ.prototype.ValueTypeName="number";class XZ extends p7{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let U=this.resultBuffer,Z=this.sampleValues,q=this.valueSize,Y=($-Q)/(K-Q),X=J*q;for(let N=X+q;X!==N;X+=4)n9.slerpFlat(U,0,Z,X-q,Z,X,Y);return U}}class QK extends w6{InterpolantFactoryMethodLinear(J){return new XZ(this.times,this.values,this.getValueSize(),J)}}QK.prototype.ValueTypeName="quaternion";QK.prototype.InterpolantFactoryMethodSmooth=void 0;class K7 extends w6{constructor(J,Q,$){super(J,Q,$)}}K7.prototype.ValueTypeName="string";K7.prototype.ValueBufferType=Array;K7.prototype.DefaultInterpolation=2300;K7.prototype.InterpolantFactoryMethodLinear=void 0;K7.prototype.InterpolantFactoryMethodSmooth=void 0;class WZ extends w6{}WZ.prototype.ValueTypeName="vector";var eK={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};class EZ{constructor(J,Q,$){let K=this,U=!1,Z=0,q=0,Y=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this.itemStart=function(N){if(q++,U===!1){if(K.onStart!==void 0)K.onStart(N,Z,q)}U=!0},this.itemEnd=function(N){if(Z++,K.onProgress!==void 0)K.onProgress(N,Z,q);if(Z===q){if(U=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(N){if(K.onError!==void 0)K.onError(N)},this.resolveURL=function(N){if(Y)return Y(N);return N},this.setURLModifier=function(N){return Y=N,this},this.addHandler=function(N,W){return X.push(N,W),this},this.removeHandler=function(N){let W=X.indexOf(N);if(W!==-1)X.splice(W,2);return this},this.getHandler=function(N){for(let W=0,F=X.length;W<F;W+=2){let E=X[W],O=X[W+1];if(E.global)E.lastIndex=0;if(E.test(N))return O}return null}}}var vq=new EZ;class xQ{constructor(J){this.manager=J!==void 0?J:vq,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let $=this;return new Promise(function(K,U){$.load(J,K,Q,U)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}xQ.DEFAULT_MATERIAL_NAME="__DEFAULT";var NJ={};class fq extends Error{constructor(J,Q){super(J);this.response=Q}}class FZ extends xQ{constructor(J){super(J)}load(J,Q,$,K){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let U=eK.get(J);if(U!==void 0)return this.manager.itemStart(J),setTimeout(()=>{if(Q)Q(U);this.manager.itemEnd(J)},0),U;if(NJ[J]!==void 0){NJ[J].push({onLoad:Q,onProgress:$,onError:K});return}NJ[J]=[],NJ[J].push({onLoad:Q,onProgress:$,onError:K});let Z=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),q=this.mimeType,Y=this.responseType;fetch(Z).then((X)=>{if(X.status===200||X.status===0){if(X.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream==="undefined"||X.body===void 0||X.body.getReader===void 0)return X;let N=NJ[J],W=X.body.getReader(),F=X.headers.get("X-File-Size")||X.headers.get("Content-Length"),E=F?parseInt(F):0,O=E!==0,R=0,G=new ReadableStream({start(V){H();function H(){W.read().then(({done:k,value:D})=>{if(k)V.close();else{R+=D.byteLength;let M=new ProgressEvent("progress",{lengthComputable:O,loaded:R,total:E});for(let B=0,L=N.length;B<L;B++){let I=N[B];if(I.onProgress)I.onProgress(M)}V.enqueue(D),H()}},(k)=>{V.error(k)})}}});return new Response(G)}else throw new fq(`fetch for "${X.url}" responded with ${X.status}: ${X.statusText}`,X)}).then((X)=>{switch(Y){case"arraybuffer":return X.arrayBuffer();case"blob":return X.blob();case"document":return X.text().then((N)=>{return new DOMParser().parseFromString(N,q)});case"json":return X.json();default:if(q===void 0)return X.text();else{let W=/charset="?([^;"\s]*)"?/i.exec(q),F=W&&W[1]?W[1].toLowerCase():void 0,E=new TextDecoder(F);return X.arrayBuffer().then((O)=>E.decode(O))}}}).then((X)=>{eK.add(J,X);let N=NJ[J];delete NJ[J];for(let W=0,F=N.length;W<F;W++){let E=N[W];if(E.onLoad)E.onLoad(X)}}).catch((X)=>{let N=NJ[J];if(N===void 0)throw this.manager.itemError(J),X;delete NJ[J];for(let W=0,F=N.length;W<F;W++){let E=N[W];if(E.onError)E.onError(X)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}}class $K extends xQ{constructor(J){super(J)}load(J,Q,$,K){let U=this,Z=new aU,q=new FZ(this.manager);return q.setResponseType("arraybuffer"),q.setRequestHeader(this.requestHeader),q.setPath(this.path),q.setWithCredentials(U.withCredentials),q.load(J,function(Y){let X;try{X=U.parse(Y)}catch(N){if(K!==void 0)K(N);else{console.error(N);return}}if(X.image!==void 0)Z.image=X.image;else if(X.data!==void 0)Z.image.width=X.width,Z.image.height=X.height,Z.image.data=X.data;if(Z.wrapS=X.wrapS!==void 0?X.wrapS:1001,Z.wrapT=X.wrapT!==void 0?X.wrapT:1001,Z.magFilter=X.magFilter!==void 0?X.magFilter:1006,Z.minFilter=X.minFilter!==void 0?X.minFilter:1006,Z.anisotropy=X.anisotropy!==void 0?X.anisotropy:1,X.colorSpace!==void 0)Z.colorSpace=X.colorSpace;if(X.flipY!==void 0)Z.flipY=X.flipY;if(X.format!==void 0)Z.format=X.format;if(X.type!==void 0)Z.type=X.type;if(X.mipmaps!==void 0)Z.mipmaps=X.mipmaps,Z.minFilter=1008;if(X.mipmapCount===1)Z.minFilter=1006;if(X.generateMipmaps!==void 0)Z.generateMipmaps=X.generateMipmaps;if(Z.needsUpdate=!0,Q)Q(Z,X)},$,K),Z}}class u7 extends Y9{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new q8(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class m7 extends u7{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Y9.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q8(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var oK=new v8,k5=new j,_5=new j;class KK{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new P0(512,512),this.map=null,this.mapPass=null,this.matrix=new v8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new SQ,this._frameExtents=new P0(1,1),this._viewportCount=1,this._viewports=[new h8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,$=this.matrix;k5.setFromMatrixPosition(J.matrixWorld),Q.position.copy(k5),_5.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(_5),Q.updateMatrixWorld(),oK.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oK),$.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),$.multiply(oK)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class xq extends KK{constructor(){super(new w9(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(J){let Q=this.camera,$=lJ*2*J.angle*this.focus,K=this.mapSize.width/this.mapSize.height,U=J.distance||Q.far;if($!==Q.fov||K!==Q.aspect||U!==Q.far)Q.fov=$,Q.aspect=K,Q.far=U,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class T6 extends u7{constructor(J,Q,$=0,K=Math.PI/3,U=0,Z=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Y9.DEFAULT_UP),this.updateMatrix(),this.target=new Y9,this.distance=$,this.angle=K,this.penumbra=U,this.decay=Z,this.map=null,this.shadow=new xq}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var L5=new v8,OQ=new j,aK=new j;class bq extends KK{constructor(){super(new w9(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new P0(4,2),this._viewportCount=6,this._viewports=[new h8(2,1,1,1),new h8(0,1,1,1),new h8(3,1,1,1),new h8(1,1,1,1),new h8(3,0,1,1),new h8(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(J,Q=0){let $=this.camera,K=this.matrix,U=J.distance||$.far;if(U!==$.far)$.far=U,$.updateProjectionMatrix();OQ.setFromMatrixPosition(J.matrixWorld),$.position.copy(OQ),aK.copy($.position),aK.add(this._cubeDirections[Q]),$.up.copy(this._cubeUps[Q]),$.lookAt(aK),$.updateMatrixWorld(),K.makeTranslation(-OQ.x,-OQ.y,-OQ.z),L5.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(L5)}}class p6 extends u7{constructor(J,Q,$=0,K=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=K,this.shadow=new bq}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class UK extends c${constructor(J=-1,Q=1,$=1,K=-1,U=0.1,Z=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=K,this.near=U,this.far=Z,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,K,U,Z){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=U,this.view.height=Z,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,K=(this.top+this.bottom)/2,U=$-J,Z=$+J,q=K+Q,Y=K-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,N=(this.top-this.bottom)/this.view.fullHeight/this.zoom;U+=X*this.view.offsetX,Z=U+X*this.view.width,q-=N*this.view.offsetY,Y=q-N*this.view.height}this.projectionMatrix.makeOrthographic(U,Z,q,Y,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class hq extends KK{constructor(){super(new UK(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class jJ extends u7{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Y9.DEFAULT_UP),this.updateMatrix(),this.target=new Y9,this.shadow=new hq}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class OZ extends w9{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}var VZ="\\[\\]\\.:\\/",pN=new RegExp("["+VZ+"]","g"),HZ="[^"+VZ+"]",uN="[^"+VZ.replace("\\.","")+"]",mN=/((?:WC+[\/:])*)/.source.replace("WC",HZ),dN=/(WCOD+)?/.source.replace("WCOD",uN),lN=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",HZ),cN=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",HZ),nN=new RegExp("^"+mN+dN+lN+cN+"$"),sN=["material","materials","bones","map"];class gq{constructor(J,Q,$){let K=$||b8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,K=this._bindings[$];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let K=this._targetGroup.nCachedObjects_,U=$.length;K!==U;++K)$[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class b8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||b8.parseTrackName(Q),this.node=b8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new b8(J,Q,$);else return new b8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(pN,"")}static parseTrackName(J){let Q=nN.exec(J);if(Q===null)throw new Error("PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=$.nodeName&&$.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let U=$.nodeName.substring(K+1);if(sN.indexOf(U)!==-1)$.nodeName=$.nodeName.substring(0,K),$.objectName=U}if($.propertyName===null||$.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(U){for(let Z=0;Z<U.length;Z++){let q=U[Z];if(q.name===Q||q.uuid===Q)return q;let Y=$(q.children);if(Y)return Y}return null},K=$(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,U=$.length;K!==U;++K)J[Q++]=$[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,U=$.length;K!==U;++K)$[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,U=$.length;K!==U;++K)$[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,U=$.length;K!==U;++K)$[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,K=Q.propertyName,U=Q.propertyIndex;if(!J)J=b8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if($){let X=Q.objectIndex;switch($){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let N=0;N<J.length;N++)if(J[N].name===X){X=N;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let Z=J[K];if(Z===void 0){let X=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+X+"."+K+" but it wasn't found.",J);return}let q=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)q=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)q=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(U!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[U]!==void 0)U=J.morphTargetDictionary[U]}Y=this.BindingType.ArrayElement,this.resolvedProperty=Z,this.propertyIndex=U}else if(Z.fromArray!==void 0&&Z.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=Z;else if(Array.isArray(Z))Y=this.BindingType.EntireArray,this.resolvedProperty=Z;else this.propertyName=K;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][q]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}b8.Composite=gq;b8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};b8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};b8.prototype.GetterByBindingType=[b8.prototype._getValue_direct,b8.prototype._getValue_array,b8.prototype._getValue_arrayElement,b8.prototype._getValue_toArray];b8.prototype.SetterByBindingTypeAndVersioning=[[b8.prototype._setValue_direct,b8.prototype._setValue_direct_setNeedsUpdate,b8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[b8.prototype._setValue_array,b8.prototype._setValue_array_setNeedsUpdate,b8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[b8.prototype._setValue_arrayElement,b8.prototype._setValue_arrayElement_setNeedsUpdate,b8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[b8.prototype._setValue_fromArray,b8.prototype._setValue_fromArray_setNeedsUpdate,b8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PV=new Float32Array(1);class bQ{constructor(J=1,Q=0,$=0){return this.radius=J,this.phi=Q,this.theta=$,this}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=E8(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(E8(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class ZK extends OJ{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function GZ(J,Q,$,K){let U=iN(K);switch($){case 1021:return J*Q;case 1024:return J*Q;case 1025:return J*Q*2;case 1028:return J*Q/U.components*U.byteLength;case 1029:return J*Q/U.components*U.byteLength;case 1030:return J*Q*2/U.components*U.byteLength;case 1031:return J*Q*2/U.components*U.byteLength;case 1022:return J*Q*3/U.components*U.byteLength;case 1023:return J*Q*4/U.components*U.byteLength;case 1033:return J*Q*4/U.components*U.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function iN(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));if(typeof window!=="undefined")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="172";function X1(){let J=null,Q=!1,$=null,K=null;function U(Z,q){$(Z,q),K=J.requestAnimationFrame(U)}return{start:function(){if(Q===!0)return;if($===null)return;K=J.requestAnimationFrame(U),Q=!0},stop:function(){J.cancelAnimationFrame(K),Q=!1},setAnimationLoop:function(Z){$=Z},setContext:function(Z){J=Z}}}function QX(J){let Q=new WeakMap;function $(Y,X){let{array:N,usage:W}=Y,F=N.byteLength,E=J.createBuffer();J.bindBuffer(X,E),J.bufferData(X,N,W),Y.onUploadCallback();let O;if(N instanceof Float32Array)O=J.FLOAT;else if(N instanceof Uint16Array)if(Y.isFloat16BufferAttribute)O=J.HALF_FLOAT;else O=J.UNSIGNED_SHORT;else if(N instanceof Int16Array)O=J.SHORT;else if(N instanceof Uint32Array)O=J.UNSIGNED_INT;else if(N instanceof Int32Array)O=J.INT;else if(N instanceof Int8Array)O=J.BYTE;else if(N instanceof Uint8Array)O=J.UNSIGNED_BYTE;else if(N instanceof Uint8ClampedArray)O=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+N);return{buffer:E,type:O,bytesPerElement:N.BYTES_PER_ELEMENT,version:Y.version,size:F}}function K(Y,X,N){let{array:W,updateRanges:F}=X;if(J.bindBuffer(N,Y),F.length===0)J.bufferSubData(N,0,W);else{F.sort((O,R)=>O.start-R.start);let E=0;for(let O=1;O<F.length;O++){let R=F[E],G=F[O];if(G.start<=R.start+R.count+1)R.count=Math.max(R.count,G.start+G.count-R.start);else++E,F[E]=G}F.length=E+1;for(let O=0,R=F.length;O<R;O++){let G=F[O];J.bufferSubData(N,G.start*W.BYTES_PER_ELEMENT,W,G.start,G.count)}X.clearUpdateRanges()}X.onUploadCallback()}function U(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function Z(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let X=Q.get(Y);if(X)J.deleteBuffer(X.buffer),Q.delete(Y)}function q(Y,X){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let W=Q.get(Y);if(!W||W.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let N=Q.get(Y);if(N===void 0)Q.set(Y,$(Y,X));else if(N.version<Y.version){if(N.size!==Y.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(N.buffer,Y,X),N.version=Y.version}}return{get:U,remove:Z,update:q}}var $X=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,KX=`#ifdef USE_ALPHAHASH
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
#endif`,UX=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ZX=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qX=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,YX=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,NX=`#ifdef USE_AOMAP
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
#endif`,XX=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,WX=`#ifdef USE_BATCHING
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
#endif`,EX=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,FX=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,OX=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,VX=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,HX=`#ifdef USE_IRIDESCENCE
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
#endif`,GX=`#ifdef USE_BUMPMAP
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
#endif`,DX=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,RX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,MX=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kX=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_X=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,LX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,IX=`#if defined( USE_COLOR_ALPHA )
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
#endif`,BX=`#define PI 3.141592653589793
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
} // validated`,PX=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,AX=`vec3 transformedNormal = objectNormal;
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
#endif`,CX=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wX=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,TX=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jX=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,SX="gl_FragColor = linearToOutputTexel( gl_FragColor );",yX=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vX=`#ifdef USE_ENVMAP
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
#endif`,fX=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xX=`#ifdef USE_ENVMAP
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
#endif`,bX=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hX=`#ifdef USE_ENVMAP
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
#endif`,gX=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pX=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uX=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mX=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dX=`#ifdef USE_GRADIENTMAP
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
}`,lX=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cX=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sX=`uniform bool receiveShadow;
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
#endif`,iX=`#ifdef USE_ENVMAP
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
#endif`,oX=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rX=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eX=`PhysicalMaterial material;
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
#endif`,JW=`struct PhysicalMaterial {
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
}`,QW=`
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
#endif`,$W=`#if defined( RE_IndirectDiffuse )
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
#endif`,KW=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,UW=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ZW=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qW=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,YW=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,NW=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,XW=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,WW=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,EW=`#if defined( USE_POINTS_UV )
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
#endif`,FW=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,OW=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,VW=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,HW=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,GW=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DW=`#ifdef USE_MORPHTARGETS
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
#endif`,RW=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zW=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,MW=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kW=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_W=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LW=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,IW=`#ifdef USE_NORMALMAP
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
#endif`,BW=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,PW=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,AW=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,CW=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wW=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,TW=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jW=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,SW=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yW=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vW=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fW=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xW=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bW=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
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
#endif`,hW=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gW=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pW=`float getShadowMask() {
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
}`,uW=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mW=`#ifdef USE_SKINNING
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
#endif`,dW=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lW=`#ifdef USE_SKINNING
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
#endif`,cW=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nW=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sW=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iW=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oW=`#ifdef USE_TRANSMISSION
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
#endif`,aW=`#ifdef USE_TRANSMISSION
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
#endif`,rW=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tW=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eW=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,QE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$E=`uniform sampler2D t2D;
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
}`,KE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ZE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YE=`#include <common>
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
}`,NE=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,XE=`#define DISTANCE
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
}`,WE=`#define DISTANCE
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
}`,EE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,FE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OE=`uniform float scale;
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
}`,VE=`uniform vec3 diffuse;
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
}`,HE=`#include <common>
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
}`,GE=`uniform vec3 diffuse;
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
}`,DE=`#define LAMBERT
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
}`,RE=`#define LAMBERT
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
}`,zE=`#define MATCAP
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
}`,ME=`#define MATCAP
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
}`,kE=`#define NORMAL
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
}`,_E=`#define NORMAL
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
}`,LE=`#define PHONG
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
}`,IE=`#define PHONG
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
}`,BE=`#define STANDARD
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
}`,PE=`#define STANDARD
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
}`,AE=`#define TOON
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
}`,CE=`#define TOON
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
}`,wE=`uniform float size;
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
}`,TE=`uniform vec3 diffuse;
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
}`,jE=`#include <common>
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
}`,SE=`uniform vec3 color;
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
}`,yE=`uniform float rotation;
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
}`,vE=`uniform vec3 diffuse;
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
}`,H8={alphahash_fragment:$X,alphahash_pars_fragment:KX,alphamap_fragment:UX,alphamap_pars_fragment:ZX,alphatest_fragment:qX,alphatest_pars_fragment:YX,aomap_fragment:NX,aomap_pars_fragment:XX,batching_pars_vertex:WX,batching_vertex:EX,begin_vertex:FX,beginnormal_vertex:OX,bsdfs:VX,iridescence_fragment:HX,bumpmap_pars_fragment:GX,clipping_planes_fragment:DX,clipping_planes_pars_fragment:RX,clipping_planes_pars_vertex:zX,clipping_planes_vertex:MX,color_fragment:kX,color_pars_fragment:_X,color_pars_vertex:LX,color_vertex:IX,common:BX,cube_uv_reflection_fragment:PX,defaultnormal_vertex:AX,displacementmap_pars_vertex:CX,displacementmap_vertex:wX,emissivemap_fragment:TX,emissivemap_pars_fragment:jX,colorspace_fragment:SX,colorspace_pars_fragment:yX,envmap_fragment:vX,envmap_common_pars_fragment:fX,envmap_pars_fragment:xX,envmap_pars_vertex:bX,envmap_physical_pars_fragment:iX,envmap_vertex:hX,fog_vertex:gX,fog_pars_vertex:pX,fog_fragment:uX,fog_pars_fragment:mX,gradientmap_pars_fragment:dX,lightmap_pars_fragment:lX,lights_lambert_fragment:cX,lights_lambert_pars_fragment:nX,lights_pars_begin:sX,lights_toon_fragment:oX,lights_toon_pars_fragment:aX,lights_phong_fragment:rX,lights_phong_pars_fragment:tX,lights_physical_fragment:eX,lights_physical_pars_fragment:JW,lights_fragment_begin:QW,lights_fragment_maps:$W,lights_fragment_end:KW,logdepthbuf_fragment:UW,logdepthbuf_pars_fragment:ZW,logdepthbuf_pars_vertex:qW,logdepthbuf_vertex:YW,map_fragment:NW,map_pars_fragment:XW,map_particle_fragment:WW,map_particle_pars_fragment:EW,metalnessmap_fragment:FW,metalnessmap_pars_fragment:OW,morphinstance_vertex:VW,morphcolor_vertex:HW,morphnormal_vertex:GW,morphtarget_pars_vertex:DW,morphtarget_vertex:RW,normal_fragment_begin:zW,normal_fragment_maps:MW,normal_pars_fragment:kW,normal_pars_vertex:_W,normal_vertex:LW,normalmap_pars_fragment:IW,clearcoat_normal_fragment_begin:BW,clearcoat_normal_fragment_maps:PW,clearcoat_pars_fragment:AW,iridescence_pars_fragment:CW,opaque_fragment:wW,packing:TW,premultiplied_alpha_fragment:jW,project_vertex:SW,dithering_fragment:yW,dithering_pars_fragment:vW,roughnessmap_fragment:fW,roughnessmap_pars_fragment:xW,shadowmap_pars_fragment:bW,shadowmap_pars_vertex:hW,shadowmap_vertex:gW,shadowmask_pars_fragment:pW,skinbase_vertex:uW,skinning_pars_vertex:mW,skinning_vertex:dW,skinnormal_vertex:lW,specularmap_fragment:cW,specularmap_pars_fragment:nW,tonemapping_fragment:sW,tonemapping_pars_fragment:iW,transmission_fragment:oW,transmission_pars_fragment:aW,uv_pars_fragment:rW,uv_pars_vertex:tW,uv_vertex:eW,worldpos_vertex:JE,background_vert:QE,background_frag:$E,backgroundCube_vert:KE,backgroundCube_frag:UE,cube_vert:ZE,cube_frag:qE,depth_vert:YE,depth_frag:NE,distanceRGBA_vert:XE,distanceRGBA_frag:WE,equirect_vert:EE,equirect_frag:FE,linedashed_vert:OE,linedashed_frag:VE,meshbasic_vert:HE,meshbasic_frag:GE,meshlambert_vert:DE,meshlambert_frag:RE,meshmatcap_vert:zE,meshmatcap_frag:ME,meshnormal_vert:kE,meshnormal_frag:_E,meshphong_vert:LE,meshphong_frag:IE,meshphysical_vert:BE,meshphysical_frag:PE,meshtoon_vert:AE,meshtoon_frag:CE,points_vert:wE,points_frag:TE,shadow_vert:jE,shadow_frag:SE,sprite_vert:yE,sprite_frag:vE},u0={common:{diffuse:{value:new q8(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new F8},alphaMap:{value:null},alphaMapTransform:{value:new F8},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new F8}},envmap:{envMap:{value:null},envMapRotation:{value:new F8},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new F8}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new F8}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new F8},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new F8},normalScale:{value:new P0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new F8},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new F8}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new F8}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new F8}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new q8(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new q8(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new F8},alphaTest:{value:0},uvTransform:{value:new F8}},sprite:{diffuse:{value:new q8(16777215)},opacity:{value:1},center:{value:new P0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new F8},alphaMap:{value:null},alphaMapTransform:{value:new F8},alphaTest:{value:0}}},u6={basic:{uniforms:h9([u0.common,u0.specularmap,u0.envmap,u0.aomap,u0.lightmap,u0.fog]),vertexShader:H8.meshbasic_vert,fragmentShader:H8.meshbasic_frag},lambert:{uniforms:h9([u0.common,u0.specularmap,u0.envmap,u0.aomap,u0.lightmap,u0.emissivemap,u0.bumpmap,u0.normalmap,u0.displacementmap,u0.fog,u0.lights,{emissive:{value:new q8(0)}}]),vertexShader:H8.meshlambert_vert,fragmentShader:H8.meshlambert_frag},phong:{uniforms:h9([u0.common,u0.specularmap,u0.envmap,u0.aomap,u0.lightmap,u0.emissivemap,u0.bumpmap,u0.normalmap,u0.displacementmap,u0.fog,u0.lights,{emissive:{value:new q8(0)},specular:{value:new q8(1118481)},shininess:{value:30}}]),vertexShader:H8.meshphong_vert,fragmentShader:H8.meshphong_frag},standard:{uniforms:h9([u0.common,u0.envmap,u0.aomap,u0.lightmap,u0.emissivemap,u0.bumpmap,u0.normalmap,u0.displacementmap,u0.roughnessmap,u0.metalnessmap,u0.fog,u0.lights,{emissive:{value:new q8(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:H8.meshphysical_vert,fragmentShader:H8.meshphysical_frag},toon:{uniforms:h9([u0.common,u0.aomap,u0.lightmap,u0.emissivemap,u0.bumpmap,u0.normalmap,u0.displacementmap,u0.gradientmap,u0.fog,u0.lights,{emissive:{value:new q8(0)}}]),vertexShader:H8.meshtoon_vert,fragmentShader:H8.meshtoon_frag},matcap:{uniforms:h9([u0.common,u0.bumpmap,u0.normalmap,u0.displacementmap,u0.fog,{matcap:{value:null}}]),vertexShader:H8.meshmatcap_vert,fragmentShader:H8.meshmatcap_frag},points:{uniforms:h9([u0.points,u0.fog]),vertexShader:H8.points_vert,fragmentShader:H8.points_frag},dashed:{uniforms:h9([u0.common,u0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:H8.linedashed_vert,fragmentShader:H8.linedashed_frag},depth:{uniforms:h9([u0.common,u0.displacementmap]),vertexShader:H8.depth_vert,fragmentShader:H8.depth_frag},normal:{uniforms:h9([u0.common,u0.bumpmap,u0.normalmap,u0.displacementmap,{opacity:{value:1}}]),vertexShader:H8.meshnormal_vert,fragmentShader:H8.meshnormal_frag},sprite:{uniforms:h9([u0.sprite,u0.fog]),vertexShader:H8.sprite_vert,fragmentShader:H8.sprite_frag},background:{uniforms:{uvTransform:{value:new F8},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:H8.background_vert,fragmentShader:H8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new F8}},vertexShader:H8.backgroundCube_vert,fragmentShader:H8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:H8.cube_vert,fragmentShader:H8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:H8.equirect_vert,fragmentShader:H8.equirect_frag},distanceRGBA:{uniforms:h9([u0.common,u0.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:H8.distanceRGBA_vert,fragmentShader:H8.distanceRGBA_frag},shadow:{uniforms:h9([u0.lights,u0.fog,{color:{value:new q8(0)},opacity:{value:1}}]),vertexShader:H8.shadow_vert,fragmentShader:H8.shadow_frag}};u6.physical={uniforms:h9([u6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new F8},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new F8},clearcoatNormalScale:{value:new P0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new F8},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new F8},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new F8},sheen:{value:0},sheenColor:{value:new q8(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new F8},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new F8},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new F8},transmissionSamplerSize:{value:new P0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new F8},attenuationDistance:{value:0},attenuationColor:{value:new q8(0)},specularColor:{value:new q8(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new F8},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new F8},anisotropyVector:{value:new P0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new F8}}]),vertexShader:H8.meshphysical_vert,fragmentShader:H8.meshphysical_frag};var qK={r:0,b:0,g:0},U7=new A6,fE=new v8;function xE(J,Q,$,K,U,Z,q){let Y=new q8(0),X=Z===!0?0:1,N,W,F=null,E=0,O=null;function R(D){let M=D.isScene===!0?D.background:null;if(M&&M.isTexture)M=(D.backgroundBlurriness>0?$:Q).get(M);return M}function G(D){let M=!1,B=R(D);if(B===null)H(Y,X);else if(B&&B.isColor)H(B,1),M=!0;let L=J.xr.getEnvironmentBlendMode();if(L==="additive")K.buffers.color.setClear(0,0,0,1,q);else if(L==="alpha-blend")K.buffers.color.setClear(0,0,0,0,q);if(J.autoClear||M)K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function V(D,M){let B=R(M);if(B&&(B.isCubeTexture||B.mapping===IQ)){if(W===void 0)W=new w(new u(1,1,1),new h6({name:"BackgroundCubeMaterial",uniforms:J7(u6.backgroundCube.uniforms),vertexShader:u6.backgroundCube.vertexShader,fragmentShader:u6.backgroundCube.fragmentShader,side:l9,depthTest:!1,depthWrite:!1,fog:!1})),W.geometry.deleteAttribute("normal"),W.geometry.deleteAttribute("uv"),W.onBeforeRender=function(L,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(W.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),U.update(W);if(U7.copy(M.backgroundRotation),U7.x*=-1,U7.y*=-1,U7.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1)U7.y*=-1,U7.z*=-1;if(W.material.uniforms.envMap.value=B,W.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,W.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,W.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,W.material.uniforms.backgroundRotation.value.setFromMatrix4(fE.makeRotationFromEuler(U7)),W.material.toneMapped=P8.getTransfer(B.colorSpace)!==l8,F!==B||E!==B.version||O!==J.toneMapping)W.material.needsUpdate=!0,F=B,E=B.version,O=J.toneMapping;W.layers.enableAll(),D.unshift(W,W.geometry,W.material,0,0,null)}else if(B&&B.isTexture){if(N===void 0)N=new w(new L8(2,2),new h6({name:"BackgroundMaterial",uniforms:J7(u6.background.uniforms),vertexShader:u6.background.vertexShader,fragmentShader:u6.background.fragmentShader,side:C6,depthTest:!1,depthWrite:!1,fog:!1})),N.geometry.deleteAttribute("normal"),Object.defineProperty(N.material,"map",{get:function(){return this.uniforms.t2D.value}}),U.update(N);if(N.material.uniforms.t2D.value=B,N.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,N.material.toneMapped=P8.getTransfer(B.colorSpace)!==l8,B.matrixAutoUpdate===!0)B.updateMatrix();if(N.material.uniforms.uvTransform.value.copy(B.matrix),F!==B||E!==B.version||O!==J.toneMapping)N.material.needsUpdate=!0,F=B,E=B.version,O=J.toneMapping;N.layers.enableAll(),D.unshift(N,N.geometry,N.material,0,0,null)}}function H(D,M){D.getRGB(qK,sU(J)),K.buffers.color.setClear(qK.r,qK.g,qK.b,M,q)}function k(){if(W!==void 0)W.geometry.dispose(),W.material.dispose();if(N!==void 0)N.geometry.dispose(),N.material.dispose()}return{getClearColor:function(){return Y},setClearColor:function(D,M=1){Y.set(D),X=M,H(Y,X)},getClearAlpha:function(){return X},setClearAlpha:function(D){X=D,H(Y,X)},render:G,addToRenderList:V,dispose:k}}function bE(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},U=E(null),Z=U,q=!1;function Y(_,S,x,b,p){let g=!1,d=F(b,x,S);if(Z!==d)Z=d,N(Z.object);if(g=O(_,b,x,p),g)R(_,b,x,p);if(p!==null)Q.update(p,J.ELEMENT_ARRAY_BUFFER);if(g||q){if(q=!1,M(_,S,x,b),p!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(p).buffer)}}function X(){return J.createVertexArray()}function N(_){return J.bindVertexArray(_)}function W(_){return J.deleteVertexArray(_)}function F(_,S,x){let b=x.wireframe===!0,p=K[_.id];if(p===void 0)p={},K[_.id]=p;let g=p[S.id];if(g===void 0)g={},p[S.id]=g;let d=g[b];if(d===void 0)d=E(X()),g[b]=d;return d}function E(_){let S=[],x=[],b=[];for(let p=0;p<$;p++)S[p]=0,x[p]=0,b[p]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:x,attributeDivisors:b,object:_,attributes:{},index:null}}function O(_,S,x,b){let p=Z.attributes,g=S.attributes,d=0,i=x.getAttributes();for(let s in i)if(i[s].location>=0){let W0=p[s],G0=g[s];if(G0===void 0){if(s==="instanceMatrix"&&_.instanceMatrix)G0=_.instanceMatrix;if(s==="instanceColor"&&_.instanceColor)G0=_.instanceColor}if(W0===void 0)return!0;if(W0.attribute!==G0)return!0;if(G0&&W0.data!==G0.data)return!0;d++}if(Z.attributesNum!==d)return!0;if(Z.index!==b)return!0;return!1}function R(_,S,x,b){let p={},g=S.attributes,d=0,i=x.getAttributes();for(let s in i)if(i[s].location>=0){let W0=g[s];if(W0===void 0){if(s==="instanceMatrix"&&_.instanceMatrix)W0=_.instanceMatrix;if(s==="instanceColor"&&_.instanceColor)W0=_.instanceColor}let G0={};if(G0.attribute=W0,W0&&W0.data)G0.data=W0.data;p[s]=G0,d++}Z.attributes=p,Z.attributesNum=d,Z.index=b}function G(){let _=Z.newAttributes;for(let S=0,x=_.length;S<x;S++)_[S]=0}function V(_){H(_,0)}function H(_,S){let{newAttributes:x,enabledAttributes:b,attributeDivisors:p}=Z;if(x[_]=1,b[_]===0)J.enableVertexAttribArray(_),b[_]=1;if(p[_]!==S)J.vertexAttribDivisor(_,S),p[_]=S}function k(){let{newAttributes:_,enabledAttributes:S}=Z;for(let x=0,b=S.length;x<b;x++)if(S[x]!==_[x])J.disableVertexAttribArray(x),S[x]=0}function D(_,S,x,b,p,g,d){if(d===!0)J.vertexAttribIPointer(_,S,x,p,g);else J.vertexAttribPointer(_,S,x,b,p,g)}function M(_,S,x,b){G();let p=b.attributes,g=x.getAttributes(),d=S.defaultAttributeValues;for(let i in g){let s=g[i];if(s.location>=0){let X0=p[i];if(X0===void 0){if(i==="instanceMatrix"&&_.instanceMatrix)X0=_.instanceMatrix;if(i==="instanceColor"&&_.instanceColor)X0=_.instanceColor}if(X0!==void 0){let{normalized:W0,itemSize:G0}=X0,C0=Q.get(X0);if(C0===void 0)continue;let{buffer:o,type:K0,bytesPerElement:B0}=C0,H0=K0===J.INT||K0===J.UNSIGNED_INT||X0.gpuType===ZU;if(X0.isInterleavedBufferAttribute){let Z0=X0.data,D0=Z0.stride,I0=X0.offset;if(Z0.isInstancedInterleavedBuffer){for(let L0=0;L0<s.locationSize;L0++)H(s.location+L0,Z0.meshPerAttribute);if(_.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=Z0.meshPerAttribute*Z0.count}else for(let L0=0;L0<s.locationSize;L0++)V(s.location+L0);J.bindBuffer(J.ARRAY_BUFFER,o);for(let L0=0;L0<s.locationSize;L0++)D(s.location+L0,G0/s.locationSize,K0,W0,D0*B0,(I0+G0/s.locationSize*L0)*B0,H0)}else{if(X0.isInstancedBufferAttribute){for(let Z0=0;Z0<s.locationSize;Z0++)H(s.location+Z0,X0.meshPerAttribute);if(_.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=X0.meshPerAttribute*X0.count}else for(let Z0=0;Z0<s.locationSize;Z0++)V(s.location+Z0);J.bindBuffer(J.ARRAY_BUFFER,o);for(let Z0=0;Z0<s.locationSize;Z0++)D(s.location+Z0,G0/s.locationSize,K0,W0,G0*B0,G0/s.locationSize*Z0*B0,H0)}}else if(d!==void 0){let W0=d[i];if(W0!==void 0)switch(W0.length){case 2:J.vertexAttrib2fv(s.location,W0);break;case 3:J.vertexAttrib3fv(s.location,W0);break;case 4:J.vertexAttrib4fv(s.location,W0);break;default:J.vertexAttrib1fv(s.location,W0)}}}}k()}function B(){C();for(let _ in K){let S=K[_];for(let x in S){let b=S[x];for(let p in b)W(b[p].object),delete b[p];delete S[x]}delete K[_]}}function L(_){if(K[_.id]===void 0)return;let S=K[_.id];for(let x in S){let b=S[x];for(let p in b)W(b[p].object),delete b[p];delete S[x]}delete K[_.id]}function I(_){for(let S in K){let x=K[S];if(x[_.id]===void 0)continue;let b=x[_.id];for(let p in b)W(b[p].object),delete b[p];delete x[_.id]}}function C(){if(z(),q=!0,Z===U)return;Z=U,N(Z.object)}function z(){U.geometry=null,U.program=null,U.wireframe=!1}return{setup:Y,reset:C,resetDefaultState:z,dispose:B,releaseStatesOfGeometry:L,releaseStatesOfProgram:I,initAttributes:G,enableAttribute:V,disableUnusedAttributes:k}}function hE(J,Q,$){let K;function U(N){K=N}function Z(N,W){J.drawArrays(K,N,W),$.update(W,K,1)}function q(N,W,F){if(F===0)return;J.drawArraysInstanced(K,N,W,F),$.update(W,K,F)}function Y(N,W,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,N,0,W,0,F);let O=0;for(let R=0;R<F;R++)O+=W[R];$.update(O,K,1)}function X(N,W,F,E){if(F===0)return;let O=Q.get("WEBGL_multi_draw");if(O===null)for(let R=0;R<N.length;R++)q(N[R],W[R],E[R]);else{O.multiDrawArraysInstancedWEBGL(K,N,0,W,0,E,0,F);let R=0;for(let G=0;G<F;G++)R+=W[G]*E[G];$.update(R,K,1)}}this.setMode=U,this.render=Z,this.renderInstances=q,this.renderMultiDraw=Y,this.renderMultiDrawInstances=X}function gE(J,Q,$,K){let U;function Z(){if(U!==void 0)return U;if(Q.has("EXT_texture_filter_anisotropic")===!0){let I=Q.get("EXT_texture_filter_anisotropic");U=J.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else U=0;return U}function q(I){if(I!==b6&&K.convert(I)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(I){let C=I===x6&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(I!==TJ&&K.convert(I)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==D6&&!C)return!1;return!0}function X(I){if(I==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";I="mediump"}if(I==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let N=$.precision!==void 0?$.precision:"highp",W=X(N);if(W!==N)console.warn("THREE.WebGLRenderer:",N,"not supported, using",W,"instead."),N=W;let F=$.logarithmicDepthBuffer===!0,E=$.reverseDepthBuffer===!0&&Q.has("EXT_clip_control"),O=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),G=J.getParameter(J.MAX_TEXTURE_SIZE),V=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),H=J.getParameter(J.MAX_VERTEX_ATTRIBS),k=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),D=J.getParameter(J.MAX_VARYING_VECTORS),M=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),B=R>0,L=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Z,getMaxPrecision:X,textureFormatReadable:q,textureTypeReadable:Y,precision:N,logarithmicDepthBuffer:F,reverseDepthBuffer:E,maxTextures:O,maxVertexTextures:R,maxTextureSize:G,maxCubemapSize:V,maxAttributes:H,maxVertexUniforms:k,maxVaryings:D,maxFragmentUniforms:M,vertexTextures:B,maxSamples:L}}function pE(J){let Q=this,$=null,K=0,U=!1,Z=!1,q=new P6,Y=new F8,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(F,E){let O=F.length!==0||E||K!==0||U;return U=E,K=F.length,O},this.beginShadows=function(){Z=!0,W(null)},this.endShadows=function(){Z=!1},this.setGlobalState=function(F,E){$=W(F,E,0)},this.setState=function(F,E,O){let{clippingPlanes:R,clipIntersection:G,clipShadows:V}=F,H=J.get(F);if(!U||R===null||R.length===0||Z&&!V)if(Z)W(null);else N();else{let k=Z?0:K,D=k*4,M=H.clippingState||null;X.value=M,M=W(R,E,D,O);for(let B=0;B!==D;++B)M[B]=$[B];H.clippingState=M,this.numIntersection=G?this.numPlanes:0,this.numPlanes+=k}};function N(){if(X.value!==$)X.value=$,X.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function W(F,E,O,R){let G=F!==null?F.length:0,V=null;if(G!==0){if(V=X.value,R!==!0||V===null){let H=O+G*4,k=E.matrixWorldInverse;if(Y.getNormalMatrix(k),V===null||V.length<H)V=new Float32Array(H);for(let D=0,M=O;D!==G;++D,M+=4)q.copy(F[D]).applyMatrix4(k,Y),q.normal.toArray(V,M),V[M+3]=q.constant}X.value=V,X.needsUpdate=!0}return Q.numPlanes=G,Q.numIntersection=0,V}}function uE(J){let Q=new WeakMap;function $(q,Y){if(Y===j7)q.mapping=T7;else if(Y===S$)q.mapping=nJ;return q}function K(q){if(q&&q.isTexture){let Y=q.mapping;if(Y===j7||Y===S$)if(Q.has(q)){let X=Q.get(q).texture;return $(X,q.mapping)}else{let X=q.image;if(X&&X.height>0){let N=new oU(X.height);return N.fromEquirectangularTexture(J,q),Q.set(q,N),q.addEventListener("dispose",U),$(N.texture,q.mapping)}else return null}}return q}function U(q){let Y=q.target;Y.removeEventListener("dispose",U);let X=Q.get(Y);if(X!==void 0)Q.delete(Y),X.dispose()}function Z(){Q=new WeakMap}return{get:K,dispose:Z}}var l7=4,pq=[0.125,0.215,0.35,0.446,0.526,0.582],Y7=20,DZ=new UK,uq=new q8,RZ=null,zZ=0,MZ=0,kZ=!1,q7=(1+Math.sqrt(5))/2,d7=1/q7,mq=[new j(-q7,d7,0),new j(q7,d7,0),new j(-d7,0,q7),new j(d7,0,q7),new j(0,q7,-d7),new j(0,q7,d7),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)];class pQ{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,$=0.1,K=100){RZ=this._renderer.getRenderTarget(),zZ=this._renderer.getActiveCubeFace(),MZ=this._renderer.getActiveMipmapLevel(),kZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let U=this._allocateTargets();if(U.depthBuffer=!0,this._sceneToCubeUV(J,$,K,U),Q>0)this._blur(U,0,0,Q);return this._applyPMREM(U),this._cleanup(U),U}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=cq(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=lq(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(RZ,zZ,MZ),this._renderer.xr.enabled=kZ,J.scissorTest=!1,YK(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===T7||J.mapping===nJ)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);RZ=this._renderer.getRenderTarget(),zZ=this._renderer.getActiveCubeFace(),MZ=this._renderer.getActiveMipmapLevel(),kZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:f6,minFilter:f6,generateMipmaps:!1,type:x6,format:b6,colorSpace:iJ,depthBuffer:!1},K=dq(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=dq(J,Q,$);let{_lodMax:U}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mE(U)),this._blurMaterial=dE(U,J,Q)}return K}_compileMaterial(J){let Q=new w(this._lodPlanes[0],J);this._renderer.compile(Q,DZ)}_sceneToCubeUV(J,Q,$,K){let q=new w9(90,1,Q,$),Y=[1,-1,1,1,1,1],X=[1,1,1,-1,-1,-1],N=this._renderer,W=N.autoClear,F=N.toneMapping;N.getClearColor(uq),N.toneMapping=FJ,N.autoClear=!1;let E=new b9({name:"PMREM.Background",side:l9,depthWrite:!1,depthTest:!1}),O=new w(new u,E),R=!1,G=J.background;if(G){if(G.isColor)E.color.copy(G),J.background=null,R=!0}else E.color.copy(uq),R=!0;for(let V=0;V<6;V++){let H=V%3;if(H===0)q.up.set(0,Y[V],0),q.lookAt(X[V],0,0);else if(H===1)q.up.set(0,0,Y[V]),q.lookAt(0,X[V],0);else q.up.set(0,Y[V],0),q.lookAt(0,0,X[V]);let k=this._cubeSize;if(YK(K,H*k,V>2?k:0,k,k),N.setRenderTarget(K),R)N.render(O,q);N.render(J,q)}O.geometry.dispose(),O.material.dispose(),N.toneMapping=F,N.autoClear=W,J.background=G}_textureToCubeUV(J,Q){let $=this._renderer,K=J.mapping===T7||J.mapping===nJ;if(K){if(this._cubemapMaterial===null)this._cubemapMaterial=cq();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=lq();let U=K?this._cubemapMaterial:this._equirectMaterial,Z=new w(this._lodPlanes[0],U),q=U.uniforms;q.envMap.value=J;let Y=this._cubeSize;YK(Q,0,0,3*Y,2*Y),$.setRenderTarget(Q),$.render(Z,DZ)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let K=this._lodPlanes.length;for(let U=1;U<K;U++){let Z=Math.sqrt(this._sigmas[U]*this._sigmas[U]-this._sigmas[U-1]*this._sigmas[U-1]),q=mq[(K-U-1)%mq.length];this._blur(J,U-1,U,Z,q)}Q.autoClear=$}_blur(J,Q,$,K,U){let Z=this._pingPongRenderTarget;this._halfBlur(J,Z,Q,$,K,"latitudinal",U),this._halfBlur(Z,J,$,$,K,"longitudinal",U)}_halfBlur(J,Q,$,K,U,Z,q){let Y=this._renderer,X=this._blurMaterial;if(Z!=="latitudinal"&&Z!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let N=3,W=new w(this._lodPlanes[K],X),F=X.uniforms,E=this._sizeLods[$]-1,O=isFinite(U)?Math.PI/(2*E):2*Math.PI/(2*Y7-1),R=U/O,G=isFinite(U)?1+Math.floor(N*R):Y7;if(G>Y7)console.warn(`sigmaRadians, ${U}, is too large and will clip, as it requested ${G} samples when the maximum is set to ${Y7}`);let V=[],H=0;for(let L=0;L<Y7;++L){let I=L/R,C=Math.exp(-I*I/2);if(V.push(C),L===0)H+=C;else if(L<G)H+=2*C}for(let L=0;L<V.length;L++)V[L]=V[L]/H;if(F.envMap.value=J.texture,F.samples.value=G,F.weights.value=V,F.latitudinal.value=Z==="latitudinal",q)F.poleAxis.value=q;let{_lodMax:k}=this;F.dTheta.value=O,F.mipInt.value=k-$;let D=this._sizeLods[K],M=3*D*(K>k-l7?K-k+l7:0),B=4*(this._cubeSize-D);YK(Q,M,B,3*D,2*D),Y.setRenderTarget(Q),Y.render(W,DZ)}}function mE(J){let Q=[],$=[],K=[],U=J,Z=J-l7+1+pq.length;for(let q=0;q<Z;q++){let Y=Math.pow(2,U);$.push(Y);let X=1/Y;if(q>J-l7)X=pq[q-J+l7-1];else if(q===0)X=0;K.push(X);let N=1/(Y-2),W=-N,F=1+N,E=[W,W,F,W,F,F,W,W,F,F,W,F],O=6,R=6,G=3,V=2,H=1,k=new Float32Array(G*R*O),D=new Float32Array(V*R*O),M=new Float32Array(H*R*O);for(let L=0;L<O;L++){let I=L%3*2/3-1,C=L>2?0:-1,z=[I,C,0,I+0.6666666666666666,C,0,I+0.6666666666666666,C+1,0,I,C,0,I+0.6666666666666666,C+1,0,I,C+1,0];k.set(z,G*R*L),D.set(E,V*R*L);let _=[L,L,L,L,L,L];M.set(_,H*R*L)}let B=new R9;if(B.setAttribute("position",new x9(k,G)),B.setAttribute("uv",new x9(D,V)),B.setAttribute("faceIndex",new x9(M,H)),Q.push(B),U>l7)U--}return{lodPlanes:Q,sizeLods:$,sigmas:K}}function dq(J,Q,$){let K=new VJ(J,Q,$);return K.texture.mapping=IQ,K.texture.name="PMREM.cubeUv",K.scissorTest=!0,K}function YK(J,Q,$,K,U){J.viewport.set(Q,$,K,U),J.scissor.set(Q,$,K,U)}function dE(J,Q,$){let K=new Float32Array(Y7),U=new j(0,1,0);return new h6({name:"SphericalGaussianBlur",defines:{n:Y7,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:K},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:U}},vertexShader:IZ(),fragmentShader:`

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
		`,blending:G6,depthTest:!1,depthWrite:!1})}function lq(){return new h6({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:IZ(),fragmentShader:`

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
		`,blending:G6,depthTest:!1,depthWrite:!1})}function cq(){return new h6({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:IZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:G6,depthTest:!1,depthWrite:!1})}function IZ(){return`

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
	`}function lE(J){let Q=new WeakMap,$=null;function K(Y){if(Y&&Y.isTexture){let X=Y.mapping,N=X===j7||X===S$,W=X===T7||X===nJ;if(N||W){let F=Q.get(Y),E=F!==void 0?F.texture.pmremVersion:0;if(Y.isRenderTargetTexture&&Y.pmremVersion!==E){if($===null)$=new pQ(J);return F=N?$.fromEquirectangular(Y,F):$.fromCubemap(Y,F),F.texture.pmremVersion=Y.pmremVersion,Q.set(Y,F),F.texture}else if(F!==void 0)return F.texture;else{let O=Y.image;if(N&&O&&O.height>0||W&&O&&U(O)){if($===null)$=new pQ(J);return F=N?$.fromEquirectangular(Y):$.fromCubemap(Y),F.texture.pmremVersion=Y.pmremVersion,Q.set(Y,F),Y.addEventListener("dispose",Z),F.texture}else return null}}}return Y}function U(Y){let X=0,N=6;for(let W=0;W<N;W++)if(Y[W]!==void 0)X++;return X===N}function Z(Y){let X=Y.target;X.removeEventListener("dispose",Z);let N=Q.get(X);if(N!==void 0)Q.delete(X),N.dispose()}function q(){if(Q=new WeakMap,$!==null)$.dispose(),$=null}return{get:K,dispose:q}}function cE(J){let Q={};function $(K){if(Q[K]!==void 0)return Q[K];let U;switch(K){case"WEBGL_depth_texture":U=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":U=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":U=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":U=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:U=J.getExtension(K)}return Q[K]=U,U}return{has:function(K){return $(K)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(K){let U=$(K);if(U===null)rJ("THREE.WebGLRenderer: "+K+" extension not supported.");return U}}}function nE(J,Q,$,K){let U={},Z=new WeakMap;function q(F){let E=F.target;if(E.index!==null)Q.remove(E.index);for(let R in E.attributes)Q.remove(E.attributes[R]);E.removeEventListener("dispose",q),delete U[E.id];let O=Z.get(E);if(O)Q.remove(O),Z.delete(E);if(K.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0)delete E._maxInstanceCount;$.memory.geometries--}function Y(F,E){if(U[E.id]===!0)return E;return E.addEventListener("dispose",q),U[E.id]=!0,$.memory.geometries++,E}function X(F){let E=F.attributes;for(let O in E)Q.update(E[O],J.ARRAY_BUFFER)}function N(F){let E=[],O=F.index,R=F.attributes.position,G=0;if(O!==null){let k=O.array;G=O.version;for(let D=0,M=k.length;D<M;D+=3){let B=k[D+0],L=k[D+1],I=k[D+2];E.push(B,L,L,I,I,B)}}else if(R!==void 0){let k=R.array;G=R.version;for(let D=0,M=k.length/3-1;D<M;D+=3){let B=D+0,L=D+1,I=D+2;E.push(B,L,L,I,I,B)}}else return;let V=new((dU(E))?l$:d$)(E,1);V.version=G;let H=Z.get(F);if(H)Q.remove(H);Z.set(F,V)}function W(F){let E=Z.get(F);if(E){let O=F.index;if(O!==null){if(E.version<O.version)N(F)}}else N(F);return Z.get(F)}return{get:Y,update:X,getWireframeAttribute:W}}function sE(J,Q,$){let K;function U(E){K=E}let Z,q;function Y(E){Z=E.type,q=E.bytesPerElement}function X(E,O){J.drawElements(K,O,Z,E*q),$.update(O,K,1)}function N(E,O,R){if(R===0)return;J.drawElementsInstanced(K,O,Z,E*q,R),$.update(O,K,R)}function W(E,O,R){if(R===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,O,0,Z,E,0,R);let V=0;for(let H=0;H<R;H++)V+=O[H];$.update(V,K,1)}function F(E,O,R,G){if(R===0)return;let V=Q.get("WEBGL_multi_draw");if(V===null)for(let H=0;H<E.length;H++)N(E[H]/q,O[H],G[H]);else{V.multiDrawElementsInstancedWEBGL(K,O,0,Z,E,0,G,0,R);let H=0;for(let k=0;k<R;k++)H+=O[k]*G[k];$.update(H,K,1)}}this.setMode=U,this.setIndex=Y,this.render=X,this.renderInstances=N,this.renderMultiDraw=W,this.renderMultiDrawInstances=F}function iE(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function K(Z,q,Y){switch($.calls++,q){case J.TRIANGLES:$.triangles+=Y*(Z/3);break;case J.LINES:$.lines+=Y*(Z/2);break;case J.LINE_STRIP:$.lines+=Y*(Z-1);break;case J.LINE_LOOP:$.lines+=Y*Z;break;case J.POINTS:$.points+=Y*Z;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",q);break}}function U(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:U,update:K}}function oE(J,Q,$){let K=new WeakMap,U=new h8;function Z(q,Y,X){let N=q.morphTargetInfluences,W=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,F=W!==void 0?W.length:0,E=K.get(Y);if(E===void 0||E.count!==F){let z=function(){I.dispose(),K.delete(Y),Y.removeEventListener("dispose",z)};if(E!==void 0)E.texture.dispose();let O=Y.morphAttributes.position!==void 0,R=Y.morphAttributes.normal!==void 0,G=Y.morphAttributes.color!==void 0,V=Y.morphAttributes.position||[],H=Y.morphAttributes.normal||[],k=Y.morphAttributes.color||[],D=0;if(O===!0)D=1;if(R===!0)D=2;if(G===!0)D=3;let M=Y.attributes.position.count*D,B=1;if(M>Q.maxTextureSize)B=Math.ceil(M/Q.maxTextureSize),M=Q.maxTextureSize;let L=new Float32Array(M*B*4*F),I=new u$(L,M,B,F);I.type=D6,I.needsUpdate=!0;let C=D*4;for(let _=0;_<F;_++){let S=V[_],x=H[_],b=k[_],p=M*B*4*_;for(let g=0;g<S.count;g++){let d=g*C;if(O===!0)U.fromBufferAttribute(S,g),L[p+d+0]=U.x,L[p+d+1]=U.y,L[p+d+2]=U.z,L[p+d+3]=0;if(R===!0)U.fromBufferAttribute(x,g),L[p+d+4]=U.x,L[p+d+5]=U.y,L[p+d+6]=U.z,L[p+d+7]=0;if(G===!0)U.fromBufferAttribute(b,g),L[p+d+8]=U.x,L[p+d+9]=U.y,L[p+d+10]=U.z,L[p+d+11]=b.itemSize===4?U.w:1}}E={count:F,texture:I,size:new P0(M,B)},K.set(Y,E),Y.addEventListener("dispose",z)}if(q.isInstancedMesh===!0&&q.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",q.morphTexture,$);else{let O=0;for(let G=0;G<N.length;G++)O+=N[G];let R=Y.morphTargetsRelative?1:1-O;X.getUniforms().setValue(J,"morphTargetBaseInfluence",R),X.getUniforms().setValue(J,"morphTargetInfluences",N)}X.getUniforms().setValue(J,"morphTargetsTexture",E.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:Z}}function aE(J,Q,$,K){let U=new WeakMap;function Z(X){let N=K.render.frame,W=X.geometry,F=Q.get(X,W);if(U.get(F)!==N)Q.update(F),U.set(F,N);if(X.isInstancedMesh){if(X.hasEventListener("dispose",Y)===!1)X.addEventListener("dispose",Y);if(U.get(X)!==N){if($.update(X.instanceMatrix,J.ARRAY_BUFFER),X.instanceColor!==null)$.update(X.instanceColor,J.ARRAY_BUFFER);U.set(X,N)}}if(X.isSkinnedMesh){let E=X.skeleton;if(U.get(E)!==N)E.update(),U.set(E,N)}return F}function q(){U=new WeakMap}function Y(X){let N=X.target;if(N.removeEventListener("dispose",Y),$.remove(N.instanceMatrix),N.instanceColor!==null)$.remove(N.instanceColor)}return{update:Z,dispose:q}}var W1=new y9,nq=new s$(1,1),E1=new u$,F1=new nU,O1=new n$,sq=[],iq=[],oq=new Float32Array(16),aq=new Float32Array(9),rq=new Float32Array(4);function c7(J,Q,$){let K=J[0];if(K<=0||K>0)return J;let U=Q*$,Z=sq[U];if(Z===void 0)Z=new Float32Array(U),sq[U]=Z;if(Q!==0){K.toArray(Z,0);for(let q=1,Y=0;q!==Q;++q)Y+=$,J[q].toArray(Z,Y)}return Z}function I9(J,Q){if(J.length!==Q.length)return!1;for(let $=0,K=J.length;$<K;$++)if(J[$]!==Q[$])return!1;return!0}function B9(J,Q){for(let $=0,K=Q.length;$<K;$++)J[$]=Q[$]}function WK(J,Q){let $=iq[Q];if($===void 0)$=new Int32Array(Q),iq[Q]=$;for(let K=0;K!==Q;++K)$[K]=J.allocateTextureUnit();return $}function rE(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function tE(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(I9($,Q))return;J.uniform2fv(this.addr,Q),B9($,Q)}}function eE(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(I9($,Q))return;J.uniform3fv(this.addr,Q),B9($,Q)}}function JF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(I9($,Q))return;J.uniform4fv(this.addr,Q),B9($,Q)}}function QF(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(I9($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),B9($,Q)}else{if(I9($,K))return;rq.set(K),J.uniformMatrix2fv(this.addr,!1,rq),B9($,K)}}function $F(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(I9($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),B9($,Q)}else{if(I9($,K))return;aq.set(K),J.uniformMatrix3fv(this.addr,!1,aq),B9($,K)}}function KF(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(I9($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),B9($,Q)}else{if(I9($,K))return;oq.set(K),J.uniformMatrix4fv(this.addr,!1,oq),B9($,K)}}function UF(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function ZF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(I9($,Q))return;J.uniform2iv(this.addr,Q),B9($,Q)}}function qF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(I9($,Q))return;J.uniform3iv(this.addr,Q),B9($,Q)}}function YF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(I9($,Q))return;J.uniform4iv(this.addr,Q),B9($,Q)}}function NF(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function XF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(I9($,Q))return;J.uniform2uiv(this.addr,Q),B9($,Q)}}function WF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(I9($,Q))return;J.uniform3uiv(this.addr,Q),B9($,Q)}}function EF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(I9($,Q))return;J.uniform4uiv(this.addr,Q),B9($,Q)}}function FF(J,Q,$){let K=this.cache,U=$.allocateTextureUnit();if(K[0]!==U)J.uniform1i(this.addr,U),K[0]=U;let Z;if(this.type===J.SAMPLER_2D_SHADOW)nq.compareFunction=pU,Z=nq;else Z=W1;$.setTexture2D(Q||Z,U)}function OF(J,Q,$){let K=this.cache,U=$.allocateTextureUnit();if(K[0]!==U)J.uniform1i(this.addr,U),K[0]=U;$.setTexture3D(Q||F1,U)}function VF(J,Q,$){let K=this.cache,U=$.allocateTextureUnit();if(K[0]!==U)J.uniform1i(this.addr,U),K[0]=U;$.setTextureCube(Q||O1,U)}function HF(J,Q,$){let K=this.cache,U=$.allocateTextureUnit();if(K[0]!==U)J.uniform1i(this.addr,U),K[0]=U;$.setTexture2DArray(Q||E1,U)}function GF(J){switch(J){case 5126:return rE;case 35664:return tE;case 35665:return eE;case 35666:return JF;case 35674:return QF;case 35675:return $F;case 35676:return KF;case 5124:case 35670:return UF;case 35667:case 35671:return ZF;case 35668:case 35672:return qF;case 35669:case 35673:return YF;case 5125:return NF;case 36294:return XF;case 36295:return WF;case 36296:return EF;case 35678:case 36198:case 36298:case 36306:case 35682:return FF;case 35679:case 36299:case 36307:return OF;case 35680:case 36300:case 36308:case 36293:return VF;case 36289:case 36303:case 36311:case 36292:return HF}}function DF(J,Q){J.uniform1fv(this.addr,Q)}function RF(J,Q){let $=c7(Q,this.size,2);J.uniform2fv(this.addr,$)}function zF(J,Q){let $=c7(Q,this.size,3);J.uniform3fv(this.addr,$)}function MF(J,Q){let $=c7(Q,this.size,4);J.uniform4fv(this.addr,$)}function kF(J,Q){let $=c7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function _F(J,Q){let $=c7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function LF(J,Q){let $=c7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function IF(J,Q){J.uniform1iv(this.addr,Q)}function BF(J,Q){J.uniform2iv(this.addr,Q)}function PF(J,Q){J.uniform3iv(this.addr,Q)}function AF(J,Q){J.uniform4iv(this.addr,Q)}function CF(J,Q){J.uniform1uiv(this.addr,Q)}function wF(J,Q){J.uniform2uiv(this.addr,Q)}function TF(J,Q){J.uniform3uiv(this.addr,Q)}function jF(J,Q){J.uniform4uiv(this.addr,Q)}function SF(J,Q,$){let K=this.cache,U=Q.length,Z=WK($,U);if(!I9(K,Z))J.uniform1iv(this.addr,Z),B9(K,Z);for(let q=0;q!==U;++q)$.setTexture2D(Q[q]||W1,Z[q])}function yF(J,Q,$){let K=this.cache,U=Q.length,Z=WK($,U);if(!I9(K,Z))J.uniform1iv(this.addr,Z),B9(K,Z);for(let q=0;q!==U;++q)$.setTexture3D(Q[q]||F1,Z[q])}function vF(J,Q,$){let K=this.cache,U=Q.length,Z=WK($,U);if(!I9(K,Z))J.uniform1iv(this.addr,Z),B9(K,Z);for(let q=0;q!==U;++q)$.setTextureCube(Q[q]||O1,Z[q])}function fF(J,Q,$){let K=this.cache,U=Q.length,Z=WK($,U);if(!I9(K,Z))J.uniform1iv(this.addr,Z),B9(K,Z);for(let q=0;q!==U;++q)$.setTexture2DArray(Q[q]||E1,Z[q])}function xF(J){switch(J){case 5126:return DF;case 35664:return RF;case 35665:return zF;case 35666:return MF;case 35674:return kF;case 35675:return _F;case 35676:return LF;case 5124:case 35670:return IF;case 35667:case 35671:return BF;case 35668:case 35672:return PF;case 35669:case 35673:return AF;case 5125:return CF;case 36294:return wF;case 36295:return TF;case 36296:return jF;case 35678:case 36198:case 36298:case 36306:case 35682:return SF;case 35679:case 36299:case 36307:return yF;case 35680:case 36300:case 36308:case 36293:return vF;case 36289:case 36303:case 36311:case 36292:return fF}}class V1{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=GF(Q.type)}}class H1{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=xF(Q.type)}}class G1{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let K=this.seq;for(let U=0,Z=K.length;U!==Z;++U){let q=K[U];q.setValue(J,Q[q.id],$)}}}var _Z=/(\w+)(\])?(\[|\.)?/g;function tq(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function bF(J,Q,$){let K=J.name,U=K.length;_Z.lastIndex=0;while(!0){let Z=_Z.exec(K),q=_Z.lastIndex,Y=Z[1],X=Z[2]==="]",N=Z[3];if(X)Y=Y|0;if(N===void 0||N==="["&&q+2===U){tq($,N===void 0?new V1(Y,J,Q):new H1(Y,J,Q));break}else{let F=$.map[Y];if(F===void 0)F=new G1(Y),tq($,F);$=F}}}class gQ{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let U=J.getActiveUniform(Q,K),Z=J.getUniformLocation(Q,U.name);bF(U,Z,this)}}setValue(J,Q,$,K){let U=this.map[Q];if(U!==void 0)U.setValue(J,$,K)}setOptional(J,Q,$){let K=Q[$];if(K!==void 0)this.setValue(J,$,K)}static upload(J,Q,$,K){for(let U=0,Z=Q.length;U!==Z;++U){let q=Q[U],Y=$[q.id];if(Y.needsUpdate!==!1)q.setValue(J,Y.value,K)}}static seqWithValue(J,Q){let $=[];for(let K=0,U=J.length;K!==U;++K){let Z=J[K];if(Z.id in Q)$.push(Z)}return $}}function eq(J,Q,$){let K=J.createShader(Q);return J.shaderSource(K,$),J.compileShader(K),K}var hF=37297,gF=0;function pF(J,Q){let $=J.split(`
`),K=[],U=Math.max(Q-6,0),Z=Math.min(Q+6,$.length);for(let q=U;q<Z;q++){let Y=q+1;K.push(`${Y===Q?">":" "} ${Y}: ${$[q]}`)}return K.join(`
`)}var J1=new F8;function uF(J){P8._getMatrix(J1,P8.workingColorSpace,J);let Q=`mat3( ${J1.elements.map(($)=>$.toFixed(4))} )`;switch(P8.getTransfer(J)){case bU:return[Q,"LinearTransferOETF"];case l8:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function Q1(J,Q,$){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),U=J.getShaderInfoLog(Q).trim();if(K&&U==="")return"";let Z=/ERROR: 0:(\d+)/.exec(U);if(Z){let q=parseInt(Z[1]);return $.toUpperCase()+`

`+U+`

`+pF(J.getShaderSource(Q),q)}else return U}function mF(J,Q){let $=uF(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}function dF(J,Q){let $;switch(Q){case a5:$="Linear";break;case r5:$="Reinhard";break;case t5:$="Cineon";break;case j$:$="ACESFilmic";break;case Jq:$="AgX";break;case Qq:$="Neutral";break;case e5:$="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),$="Linear"}return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var NK=new j;function lF(){P8.getLuminanceCoefficients(NK);let J=NK.x.toFixed(4),Q=NK.y.toFixed(4),$=NK.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function cF(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hQ).join(`
`)}function nF(J){let Q=[];for(let $ in J){let K=J[$];if(K===!1)continue;Q.push("#define "+$+" "+K)}return Q.join(`
`)}function sF(J,Q){let $={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let U=0;U<K;U++){let Z=J.getActiveAttrib(Q,U),q=Z.name,Y=1;if(Z.type===J.FLOAT_MAT2)Y=2;if(Z.type===J.FLOAT_MAT3)Y=3;if(Z.type===J.FLOAT_MAT4)Y=4;$[q]={type:Z.type,location:J.getAttribLocation(Q,q),locationSize:Y}}return $}function hQ(J){return J!==""}function $1(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function K1(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var iF=/^[ \t]*#include +<([\w\d./]+)>/gm;function LZ(J){return J.replace(iF,aF)}var oF=new Map;function aF(J,Q){let $=H8[Q];if($===void 0){let K=oF.get(Q);if(K!==void 0)$=H8[K],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,K);else throw new Error("Can not resolve #include <"+Q+">")}return LZ($)}var rF=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function U1(J){return J.replace(rF,tF)}function tF(J,Q,$,K){let U="";for(let Z=parseInt(Q);Z<parseInt($);Z++)U+=K.replace(/\[\s*i\s*\]/g,"[ "+Z+" ]").replace(/UNROLLED_LOOP_INDEX/g,Z);return U}function Z1(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}function eF(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===QU)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===L$)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===v6)Q="SHADOWMAP_TYPE_VSM";return Q}function JO(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case T7:case nJ:Q="ENVMAP_TYPE_CUBE";break;case IQ:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function QO(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case nJ:Q="ENVMAP_MODE_REFRACTION";break}return Q}function $O(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case s5:Q="ENVMAP_BLENDING_MULTIPLY";break;case i5:Q="ENVMAP_BLENDING_MIX";break;case o5:Q="ENVMAP_BLENDING_ADD";break}return Q}function KO(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,K=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:K,maxMip:$}}function UO(J,Q,$,K){let U=J.getContext(),Z=$.defines,q=$.vertexShader,Y=$.fragmentShader,X=eF($),N=JO($),W=QO($),F=$O($),E=KO($),O=cF($),R=nF(Z),G=U.createProgram(),V,H,k=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(V=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R].filter(hQ).join(`
`),V.length>0)V+=`
`;if(H=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R].filter(hQ).join(`
`),H.length>0)H+=`
`}else V=[Z1($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+W:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(hQ).join(`
`),H=[Z1($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.envMap?"#define "+W:"",$.envMap?"#define "+F:"",E?"#define CUBEUV_TEXEL_WIDTH "+E.texelWidth:"",E?"#define CUBEUV_TEXEL_HEIGHT "+E.texelHeight:"",E?"#define CUBEUV_MAX_MIP "+E.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor||$.batchingColor?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==FJ?"#define TONE_MAPPING":"",$.toneMapping!==FJ?H8.tonemapping_pars_fragment:"",$.toneMapping!==FJ?dF("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",H8.colorspace_pars_fragment,mF("linearToOutputTexel",$.outputColorSpace),lF(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(hQ).join(`
`);if(q=LZ(q),q=$1(q,$),q=K1(q,$),Y=LZ(Y),Y=$1(Y,$),Y=K1(Y,$),q=U1(q),Y=U1(Y),$.isRawShaderMaterial!==!0)k=`#version 300 es
`,V=[O,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+V,H=["#define varying in",$.glslVersion===uU?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===uU?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+H;let D=k+V+q,M=k+H+Y,B=eq(U,U.VERTEX_SHADER,D),L=eq(U,U.FRAGMENT_SHADER,M);if(U.attachShader(G,B),U.attachShader(G,L),$.index0AttributeName!==void 0)U.bindAttribLocation(G,0,$.index0AttributeName);else if($.morphTargets===!0)U.bindAttribLocation(G,0,"position");U.linkProgram(G);function I(S){if(J.debug.checkShaderErrors){let x=U.getProgramInfoLog(G).trim(),b=U.getShaderInfoLog(B).trim(),p=U.getShaderInfoLog(L).trim(),g=!0,d=!0;if(U.getProgramParameter(G,U.LINK_STATUS)===!1)if(g=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(U,G,B,L);else{let i=Q1(U,B,"vertex"),s=Q1(U,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+U.getError()+" - VALIDATE_STATUS "+U.getProgramParameter(G,U.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+x+`
`+i+`
`+s)}else if(x!=="")console.warn("THREE.WebGLProgram: Program Info Log:",x);else if(b===""||p==="")d=!1;if(d)S.diagnostics={runnable:g,programLog:x,vertexShader:{log:b,prefix:V},fragmentShader:{log:p,prefix:H}}}U.deleteShader(B),U.deleteShader(L),C=new gQ(U,G),z=sF(U,G)}let C;this.getUniforms=function(){if(C===void 0)I(this);return C};let z;this.getAttributes=function(){if(z===void 0)I(this);return z};let _=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(_===!1)_=U.getProgramParameter(G,hF);return _},this.destroy=function(){K.releaseStatesOfProgram(this),U.deleteProgram(G),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=gF++,this.cacheKey=Q,this.usedTimes=1,this.program=G,this.vertexShader=B,this.fragmentShader=L,this}var ZO=0;class D1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:$}=J,K=this._getShaderStage(Q),U=this._getShaderStage($),Z=this._getShaderCacheForMaterial(J);if(Z.has(K)===!1)Z.add(K),K.usedTimes++;if(Z.has(U)===!1)Z.add(U),U.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new R1(J),Q.set(J,$);return $}}class R1{constructor(J){this.id=ZO++,this.code=J,this.usedTimes=0}}function qO(J,Q,$,K,U,Z,q){let Y=new m$,X=new D1,N=new Set,W=[],F=U.logarithmicDepthBuffer,E=U.vertexTextures,O=U.precision,R={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function G(z){if(N.add(z),z===0)return"uv";return`uv${z}`}function V(z,_,S,x,b){let p=x.fog,g=b.geometry,d=z.isMeshStandardMaterial?x.environment:null,i=(z.isMeshStandardMaterial?$:Q).get(z.envMap||d),s=!!i&&i.mapping===IQ?i.image.height:null,X0=R[z.type];if(z.precision!==null){if(O=U.getMaxPrecision(z.precision),O!==z.precision)console.warn("THREE.WebGLProgram.getParameters:",z.precision,"not supported, using",O,"instead.")}let W0=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,G0=W0!==void 0?W0.length:0,C0=0;if(g.morphAttributes.position!==void 0)C0=1;if(g.morphAttributes.normal!==void 0)C0=2;if(g.morphAttributes.color!==void 0)C0=3;let o,K0,B0,H0;if(X0){let k8=u6[X0];o=k8.vertexShader,K0=k8.fragmentShader}else o=z.vertexShader,K0=z.fragmentShader,X.update(z),B0=X.getVertexShaderID(z),H0=X.getFragmentShaderID(z);let Z0=J.getRenderTarget(),D0=J.state.buffers.depth.getReversed(),I0=b.isInstancedMesh===!0,L0=b.isBatchedMesh===!0,a=!!z.map,E0=!!z.matcap,y=!!i,Q0=!!z.aoMap,U0=!!z.lightMap,S0=!!z.bumpMap,q0=!!z.normalMap,x0=!!z.displacementMap,M0=!!z.emissiveMap,k0=!!z.metalnessMap,f=!!z.roughnessMap,P=z.anisotropy>0,c=z.clearcoat>0,$0=z.dispersion>0,N0=z.iridescence>0,J0=z.sheen>0,c0=z.transmission>0,T0=P&&!!z.anisotropyMap,w0=c&&!!z.clearcoatMap,o0=c&&!!z.clearcoatNormalMap,O0=c&&!!z.clearcoatRoughnessMap,_0=N0&&!!z.iridescenceMap,e0=N0&&!!z.iridescenceThicknessMap,d0=J0&&!!z.sheenColorMap,h0=J0&&!!z.sheenRoughnessMap,$8=!!z.specularMap,J8=!!z.specularColorMap,T8=!!z.specularIntensityMap,m=c0&&!!z.transmissionMap,R0=c0&&!!z.thicknessMap,Y0=!!z.gradientMap,F0=!!z.alphaMap,y0=z.alphaTest>0,v0=!!z.alphaHash,Q8=!!z.extensions,A8=FJ;if(z.toneMapped){if(Z0===null||Z0.isXRRenderTarget===!0)A8=J.toneMapping}let g8={shaderID:X0,shaderType:z.type,shaderName:z.name,vertexShader:o,fragmentShader:K0,defines:z.defines,customVertexShaderID:B0,customFragmentShaderID:H0,isRawShaderMaterial:z.isRawShaderMaterial===!0,glslVersion:z.glslVersion,precision:O,batching:L0,batchingColor:L0&&b._colorsTexture!==null,instancing:I0,instancingColor:I0&&b.instanceColor!==null,instancingMorph:I0&&b.morphTexture!==null,supportsVertexTextures:E,outputColorSpace:Z0===null?J.outputColorSpace:Z0.isXRRenderTarget===!0?Z0.texture.colorSpace:iJ,alphaToCoverage:!!z.alphaToCoverage,map:a,matcap:E0,envMap:y,envMapMode:y&&i.mapping,envMapCubeUVHeight:s,aoMap:Q0,lightMap:U0,bumpMap:S0,normalMap:q0,displacementMap:E&&x0,emissiveMap:M0,normalMapObjectSpace:q0&&z.normalMapType===Gq,normalMapTangentSpace:q0&&z.normalMapType===Hq,metalnessMap:k0,roughnessMap:f,anisotropy:P,anisotropyMap:T0,clearcoat:c,clearcoatMap:w0,clearcoatNormalMap:o0,clearcoatRoughnessMap:O0,dispersion:$0,iridescence:N0,iridescenceMap:_0,iridescenceThicknessMap:e0,sheen:J0,sheenColorMap:d0,sheenRoughnessMap:h0,specularMap:$8,specularColorMap:J8,specularIntensityMap:T8,transmission:c0,transmissionMap:m,thicknessMap:R0,gradientMap:Y0,opaque:z.transparent===!1&&z.blending===_Q&&z.alphaToCoverage===!1,alphaMap:F0,alphaTest:y0,alphaHash:v0,combine:z.combine,mapUv:a&&G(z.map.channel),aoMapUv:Q0&&G(z.aoMap.channel),lightMapUv:U0&&G(z.lightMap.channel),bumpMapUv:S0&&G(z.bumpMap.channel),normalMapUv:q0&&G(z.normalMap.channel),displacementMapUv:x0&&G(z.displacementMap.channel),emissiveMapUv:M0&&G(z.emissiveMap.channel),metalnessMapUv:k0&&G(z.metalnessMap.channel),roughnessMapUv:f&&G(z.roughnessMap.channel),anisotropyMapUv:T0&&G(z.anisotropyMap.channel),clearcoatMapUv:w0&&G(z.clearcoatMap.channel),clearcoatNormalMapUv:o0&&G(z.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O0&&G(z.clearcoatRoughnessMap.channel),iridescenceMapUv:_0&&G(z.iridescenceMap.channel),iridescenceThicknessMapUv:e0&&G(z.iridescenceThicknessMap.channel),sheenColorMapUv:d0&&G(z.sheenColorMap.channel),sheenRoughnessMapUv:h0&&G(z.sheenRoughnessMap.channel),specularMapUv:$8&&G(z.specularMap.channel),specularColorMapUv:J8&&G(z.specularColorMap.channel),specularIntensityMapUv:T8&&G(z.specularIntensityMap.channel),transmissionMapUv:m&&G(z.transmissionMap.channel),thicknessMapUv:R0&&G(z.thicknessMap.channel),alphaMapUv:F0&&G(z.alphaMap.channel),vertexTangents:!!g.attributes.tangent&&(q0||P),vertexColors:z.vertexColors,vertexAlphas:z.vertexColors===!0&&!!g.attributes.color&&g.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!g.attributes.uv&&(a||F0),fog:!!p,useFog:z.fog===!0,fogExp2:!!p&&p.isFogExp2,flatShading:z.flatShading===!0,sizeAttenuation:z.sizeAttenuation===!0,logarithmicDepthBuffer:F,reverseDepthBuffer:D0,skinning:b.isSkinnedMesh===!0,morphTargets:g.morphAttributes.position!==void 0,morphNormals:g.morphAttributes.normal!==void 0,morphColors:g.morphAttributes.color!==void 0,morphTargetsCount:G0,morphTextureStride:C0,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:q.numPlanes,numClipIntersection:q.numIntersection,dithering:z.dithering,shadowMapEnabled:J.shadowMap.enabled&&S.length>0,shadowMapType:J.shadowMap.type,toneMapping:A8,decodeVideoTexture:a&&z.map.isVideoTexture===!0&&P8.getTransfer(z.map.colorSpace)===l8,decodeVideoTextureEmissive:M0&&z.emissiveMap.isVideoTexture===!0&&P8.getTransfer(z.emissiveMap.colorSpace)===l8,premultipliedAlpha:z.premultipliedAlpha,doubleSided:z.side===E9,flipSided:z.side===l9,useDepthPacking:z.depthPacking>=0,depthPacking:z.depthPacking||0,index0AttributeName:z.index0AttributeName,extensionClipCullDistance:Q8&&z.extensions.clipCullDistance===!0&&K.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q8&&z.extensions.multiDraw===!0||L0)&&K.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:K.has("KHR_parallel_shader_compile"),customProgramCacheKey:z.customProgramCacheKey()};return g8.vertexUv1s=N.has(1),g8.vertexUv2s=N.has(2),g8.vertexUv3s=N.has(3),N.clear(),g8}function H(z){let _=[];if(z.shaderID)_.push(z.shaderID);else _.push(z.customVertexShaderID),_.push(z.customFragmentShaderID);if(z.defines!==void 0)for(let S in z.defines)_.push(S),_.push(z.defines[S]);if(z.isRawShaderMaterial===!1)k(_,z),D(_,z),_.push(J.outputColorSpace);return _.push(z.customProgramCacheKey),_.join()}function k(z,_){z.push(_.precision),z.push(_.outputColorSpace),z.push(_.envMapMode),z.push(_.envMapCubeUVHeight),z.push(_.mapUv),z.push(_.alphaMapUv),z.push(_.lightMapUv),z.push(_.aoMapUv),z.push(_.bumpMapUv),z.push(_.normalMapUv),z.push(_.displacementMapUv),z.push(_.emissiveMapUv),z.push(_.metalnessMapUv),z.push(_.roughnessMapUv),z.push(_.anisotropyMapUv),z.push(_.clearcoatMapUv),z.push(_.clearcoatNormalMapUv),z.push(_.clearcoatRoughnessMapUv),z.push(_.iridescenceMapUv),z.push(_.iridescenceThicknessMapUv),z.push(_.sheenColorMapUv),z.push(_.sheenRoughnessMapUv),z.push(_.specularMapUv),z.push(_.specularColorMapUv),z.push(_.specularIntensityMapUv),z.push(_.transmissionMapUv),z.push(_.thicknessMapUv),z.push(_.combine),z.push(_.fogExp2),z.push(_.sizeAttenuation),z.push(_.morphTargetsCount),z.push(_.morphAttributeCount),z.push(_.numDirLights),z.push(_.numPointLights),z.push(_.numSpotLights),z.push(_.numSpotLightMaps),z.push(_.numHemiLights),z.push(_.numRectAreaLights),z.push(_.numDirLightShadows),z.push(_.numPointLightShadows),z.push(_.numSpotLightShadows),z.push(_.numSpotLightShadowsWithMaps),z.push(_.numLightProbes),z.push(_.shadowMapType),z.push(_.toneMapping),z.push(_.numClippingPlanes),z.push(_.numClipIntersection),z.push(_.depthPacking)}function D(z,_){if(Y.disableAll(),_.supportsVertexTextures)Y.enable(0);if(_.instancing)Y.enable(1);if(_.instancingColor)Y.enable(2);if(_.instancingMorph)Y.enable(3);if(_.matcap)Y.enable(4);if(_.envMap)Y.enable(5);if(_.normalMapObjectSpace)Y.enable(6);if(_.normalMapTangentSpace)Y.enable(7);if(_.clearcoat)Y.enable(8);if(_.iridescence)Y.enable(9);if(_.alphaTest)Y.enable(10);if(_.vertexColors)Y.enable(11);if(_.vertexAlphas)Y.enable(12);if(_.vertexUv1s)Y.enable(13);if(_.vertexUv2s)Y.enable(14);if(_.vertexUv3s)Y.enable(15);if(_.vertexTangents)Y.enable(16);if(_.anisotropy)Y.enable(17);if(_.alphaHash)Y.enable(18);if(_.batching)Y.enable(19);if(_.dispersion)Y.enable(20);if(_.batchingColor)Y.enable(21);if(z.push(Y.mask),Y.disableAll(),_.fog)Y.enable(0);if(_.useFog)Y.enable(1);if(_.flatShading)Y.enable(2);if(_.logarithmicDepthBuffer)Y.enable(3);if(_.reverseDepthBuffer)Y.enable(4);if(_.skinning)Y.enable(5);if(_.morphTargets)Y.enable(6);if(_.morphNormals)Y.enable(7);if(_.morphColors)Y.enable(8);if(_.premultipliedAlpha)Y.enable(9);if(_.shadowMapEnabled)Y.enable(10);if(_.doubleSided)Y.enable(11);if(_.flipSided)Y.enable(12);if(_.useDepthPacking)Y.enable(13);if(_.dithering)Y.enable(14);if(_.transmission)Y.enable(15);if(_.sheen)Y.enable(16);if(_.opaque)Y.enable(17);if(_.pointsUvs)Y.enable(18);if(_.decodeVideoTexture)Y.enable(19);if(_.decodeVideoTextureEmissive)Y.enable(20);if(_.alphaToCoverage)Y.enable(21);z.push(Y.mask)}function M(z){let _=R[z.type],S;if(_){let x=u6[_];S=Tq.clone(x.uniforms)}else S=z.uniforms;return S}function B(z,_){let S;for(let x=0,b=W.length;x<b;x++){let p=W[x];if(p.cacheKey===_){S=p,++S.usedTimes;break}}if(S===void 0)S=new UO(J,_,z,Z),W.push(S);return S}function L(z){if(--z.usedTimes===0){let _=W.indexOf(z);W[_]=W[W.length-1],W.pop(),z.destroy()}}function I(z){X.remove(z)}function C(){X.dispose()}return{getParameters:V,getProgramCacheKey:H,getUniforms:M,acquireProgram:B,releaseProgram:L,releaseShaderCache:I,programs:W,dispose:C}}function YO(){let J=new WeakMap;function Q(q){return J.has(q)}function $(q){let Y=J.get(q);if(Y===void 0)Y={},J.set(q,Y);return Y}function K(q){J.delete(q)}function U(q,Y,X){J.get(q)[Y]=X}function Z(){J=new WeakMap}return{has:Q,get:$,remove:K,update:U,dispose:Z}}function NO(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function q1(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function Y1(){let J=[],Q=0,$=[],K=[],U=[];function Z(){Q=0,$.length=0,K.length=0,U.length=0}function q(F,E,O,R,G,V){let H=J[Q];if(H===void 0)H={id:F.id,object:F,geometry:E,material:O,groupOrder:R,renderOrder:F.renderOrder,z:G,group:V},J[Q]=H;else H.id=F.id,H.object=F,H.geometry=E,H.material=O,H.groupOrder=R,H.renderOrder=F.renderOrder,H.z=G,H.group=V;return Q++,H}function Y(F,E,O,R,G,V){let H=q(F,E,O,R,G,V);if(O.transmission>0)K.push(H);else if(O.transparent===!0)U.push(H);else $.push(H)}function X(F,E,O,R,G,V){let H=q(F,E,O,R,G,V);if(O.transmission>0)K.unshift(H);else if(O.transparent===!0)U.unshift(H);else $.unshift(H)}function N(F,E){if($.length>1)$.sort(F||NO);if(K.length>1)K.sort(E||q1);if(U.length>1)U.sort(E||q1)}function W(){for(let F=Q,E=J.length;F<E;F++){let O=J[F];if(O.id===null)break;O.id=null,O.object=null,O.geometry=null,O.material=null,O.group=null}}return{opaque:$,transmissive:K,transparent:U,init:Z,push:Y,unshift:X,finish:W,sort:N}}function XO(){let J=new WeakMap;function Q(K,U){let Z=J.get(K),q;if(Z===void 0)q=new Y1,J.set(K,[q]);else if(U>=Z.length)q=new Y1,Z.push(q);else q=Z[U];return q}function $(){J=new WeakMap}return{get:Q,dispose:$}}function WO(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={direction:new j,color:new q8};break;case"SpotLight":$={position:new j,direction:new j,color:new q8,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new j,color:new q8,distance:0,decay:0};break;case"HemisphereLight":$={direction:new j,skyColor:new q8,groundColor:new q8};break;case"RectAreaLight":$={color:new q8,position:new j,halfWidth:new j,halfHeight:new j};break}return J[Q.id]=$,$}}}function EO(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var FO=0;function OO(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function VO(J){let Q=new WO,$=EO(),K={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let N=0;N<9;N++)K.probe.push(new j);let U=new j,Z=new v8,q=new v8;function Y(N){let W=0,F=0,E=0;for(let z=0;z<9;z++)K.probe[z].set(0,0,0);let O=0,R=0,G=0,V=0,H=0,k=0,D=0,M=0,B=0,L=0,I=0;N.sort(OO);for(let z=0,_=N.length;z<_;z++){let S=N[z],x=S.color,b=S.intensity,p=S.distance,g=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)W+=x.r*b,F+=x.g*b,E+=x.b*b;else if(S.isLightProbe){for(let d=0;d<9;d++)K.probe[d].addScaledVector(S.sh.coefficients[d],b);I++}else if(S.isDirectionalLight){let d=Q.get(S);if(d.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let i=S.shadow,s=$.get(S);s.shadowIntensity=i.intensity,s.shadowBias=i.bias,s.shadowNormalBias=i.normalBias,s.shadowRadius=i.radius,s.shadowMapSize=i.mapSize,K.directionalShadow[O]=s,K.directionalShadowMap[O]=g,K.directionalShadowMatrix[O]=S.shadow.matrix,k++}K.directional[O]=d,O++}else if(S.isSpotLight){let d=Q.get(S);d.position.setFromMatrixPosition(S.matrixWorld),d.color.copy(x).multiplyScalar(b),d.distance=p,d.coneCos=Math.cos(S.angle),d.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),d.decay=S.decay,K.spot[G]=d;let i=S.shadow;if(S.map){if(K.spotLightMap[B]=S.map,B++,i.updateMatrices(S),S.castShadow)L++}if(K.spotLightMatrix[G]=i.matrix,S.castShadow){let s=$.get(S);s.shadowIntensity=i.intensity,s.shadowBias=i.bias,s.shadowNormalBias=i.normalBias,s.shadowRadius=i.radius,s.shadowMapSize=i.mapSize,K.spotShadow[G]=s,K.spotShadowMap[G]=g,M++}G++}else if(S.isRectAreaLight){let d=Q.get(S);d.color.copy(x).multiplyScalar(b),d.halfWidth.set(S.width*0.5,0,0),d.halfHeight.set(0,S.height*0.5,0),K.rectArea[V]=d,V++}else if(S.isPointLight){let d=Q.get(S);if(d.color.copy(S.color).multiplyScalar(S.intensity),d.distance=S.distance,d.decay=S.decay,S.castShadow){let i=S.shadow,s=$.get(S);s.shadowIntensity=i.intensity,s.shadowBias=i.bias,s.shadowNormalBias=i.normalBias,s.shadowRadius=i.radius,s.shadowMapSize=i.mapSize,s.shadowCameraNear=i.camera.near,s.shadowCameraFar=i.camera.far,K.pointShadow[R]=s,K.pointShadowMap[R]=g,K.pointShadowMatrix[R]=S.shadow.matrix,D++}K.point[R]=d,R++}else if(S.isHemisphereLight){let d=Q.get(S);d.skyColor.copy(S.color).multiplyScalar(b),d.groundColor.copy(S.groundColor).multiplyScalar(b),K.hemi[H]=d,H++}}if(V>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=u0.LTC_FLOAT_1,K.rectAreaLTC2=u0.LTC_FLOAT_2;else K.rectAreaLTC1=u0.LTC_HALF_1,K.rectAreaLTC2=u0.LTC_HALF_2;K.ambient[0]=W,K.ambient[1]=F,K.ambient[2]=E;let C=K.hash;if(C.directionalLength!==O||C.pointLength!==R||C.spotLength!==G||C.rectAreaLength!==V||C.hemiLength!==H||C.numDirectionalShadows!==k||C.numPointShadows!==D||C.numSpotShadows!==M||C.numSpotMaps!==B||C.numLightProbes!==I)K.directional.length=O,K.spot.length=G,K.rectArea.length=V,K.point.length=R,K.hemi.length=H,K.directionalShadow.length=k,K.directionalShadowMap.length=k,K.pointShadow.length=D,K.pointShadowMap.length=D,K.spotShadow.length=M,K.spotShadowMap.length=M,K.directionalShadowMatrix.length=k,K.pointShadowMatrix.length=D,K.spotLightMatrix.length=M+B-L,K.spotLightMap.length=B,K.numSpotLightShadowsWithMaps=L,K.numLightProbes=I,C.directionalLength=O,C.pointLength=R,C.spotLength=G,C.rectAreaLength=V,C.hemiLength=H,C.numDirectionalShadows=k,C.numPointShadows=D,C.numSpotShadows=M,C.numSpotMaps=B,C.numLightProbes=I,K.version=FO++}function X(N,W){let F=0,E=0,O=0,R=0,G=0,V=W.matrixWorldInverse;for(let H=0,k=N.length;H<k;H++){let D=N[H];if(D.isDirectionalLight){let M=K.directional[F];M.direction.setFromMatrixPosition(D.matrixWorld),U.setFromMatrixPosition(D.target.matrixWorld),M.direction.sub(U),M.direction.transformDirection(V),F++}else if(D.isSpotLight){let M=K.spot[O];M.position.setFromMatrixPosition(D.matrixWorld),M.position.applyMatrix4(V),M.direction.setFromMatrixPosition(D.matrixWorld),U.setFromMatrixPosition(D.target.matrixWorld),M.direction.sub(U),M.direction.transformDirection(V),O++}else if(D.isRectAreaLight){let M=K.rectArea[R];M.position.setFromMatrixPosition(D.matrixWorld),M.position.applyMatrix4(V),q.identity(),Z.copy(D.matrixWorld),Z.premultiply(V),q.extractRotation(Z),M.halfWidth.set(D.width*0.5,0,0),M.halfHeight.set(0,D.height*0.5,0),M.halfWidth.applyMatrix4(q),M.halfHeight.applyMatrix4(q),R++}else if(D.isPointLight){let M=K.point[E];M.position.setFromMatrixPosition(D.matrixWorld),M.position.applyMatrix4(V),E++}else if(D.isHemisphereLight){let M=K.hemi[G];M.direction.setFromMatrixPosition(D.matrixWorld),M.direction.transformDirection(V),G++}}}return{setup:Y,setupView:X,state:K}}function N1(J){let Q=new VO(J),$=[],K=[];function U(W){N.camera=W,$.length=0,K.length=0}function Z(W){$.push(W)}function q(W){K.push(W)}function Y(){Q.setup($)}function X(W){Q.setupView($,W)}let N={lightsArray:$,shadowsArray:K,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:U,state:N,setupLights:Y,setupLightsView:X,pushLight:Z,pushShadow:q}}function HO(J){let Q=new WeakMap;function $(U,Z=0){let q=Q.get(U),Y;if(q===void 0)Y=new N1(J),Q.set(U,[Y]);else if(Z>=q.length)Y=new N1(J),q.push(Y);else Y=q[Z];return Y}function K(){Q=new WeakMap}return{get:$,dispose:K}}var GO=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DO=`uniform sampler2D shadow_pass;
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
}`;function RO(J,Q,$){let K=new SQ,U=new P0,Z=new P0,q=new h8,Y=new $Z({depthPacking:Vq}),X=new KZ,N={},W=$.maxTextureSize,F={[C6]:l9,[l9]:C6,[E9]:E9},E=new h6({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P0},radius:{value:4}},vertexShader:GO,fragmentShader:DO}),O=E.clone();O.defines.HORIZONTAL_PASS=1;let R=new R9;R.setAttribute("position",new x9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let G=new w(R,E),V=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=QU;let H=this.type;this.render=function(L,I,C){if(V.enabled===!1)return;if(V.autoUpdate===!1&&V.needsUpdate===!1)return;if(L.length===0)return;let z=J.getRenderTarget(),_=J.getActiveCubeFace(),S=J.getActiveMipmapLevel(),x=J.state;x.setBlending(G6),x.buffers.color.setClear(1,1,1,1),x.buffers.depth.setTest(!0),x.setScissorTest(!1);let b=H!==v6&&this.type===v6,p=H===v6&&this.type!==v6;for(let g=0,d=L.length;g<d;g++){let i=L[g],s=i.shadow;if(s===void 0){console.warn("THREE.WebGLShadowMap:",i,"has no shadow.");continue}if(s.autoUpdate===!1&&s.needsUpdate===!1)continue;U.copy(s.mapSize);let X0=s.getFrameExtents();if(U.multiply(X0),Z.copy(s.mapSize),U.x>W||U.y>W){if(U.x>W)Z.x=Math.floor(W/X0.x),U.x=Z.x*X0.x,s.mapSize.x=Z.x;if(U.y>W)Z.y=Math.floor(W/X0.y),U.y=Z.y*X0.y,s.mapSize.y=Z.y}if(s.map===null||b===!0||p===!0){let G0=this.type!==v6?{minFilter:S7,magFilter:S7}:{};if(s.map!==null)s.map.dispose();s.map=new VJ(U.x,U.y,G0),s.map.texture.name=i.name+".shadowMap",s.camera.updateProjectionMatrix()}J.setRenderTarget(s.map),J.clear();let W0=s.getViewportCount();for(let G0=0;G0<W0;G0++){let C0=s.getViewport(G0);q.set(Z.x*C0.x,Z.y*C0.y,Z.x*C0.z,Z.y*C0.w),x.viewport(q),s.updateMatrices(i,G0),K=s.getFrustum(),M(I,C,s.camera,i,this.type)}if(s.isPointLightShadow!==!0&&this.type===v6)k(s,C);s.needsUpdate=!1}H=this.type,V.needsUpdate=!1,J.setRenderTarget(z,_,S)};function k(L,I){let C=Q.update(G);if(E.defines.VSM_SAMPLES!==L.blurSamples)E.defines.VSM_SAMPLES=L.blurSamples,O.defines.VSM_SAMPLES=L.blurSamples,E.needsUpdate=!0,O.needsUpdate=!0;if(L.mapPass===null)L.mapPass=new VJ(U.x,U.y);E.uniforms.shadow_pass.value=L.map.texture,E.uniforms.resolution.value=L.mapSize,E.uniforms.radius.value=L.radius,J.setRenderTarget(L.mapPass),J.clear(),J.renderBufferDirect(I,null,C,E,G,null),O.uniforms.shadow_pass.value=L.mapPass.texture,O.uniforms.resolution.value=L.mapSize,O.uniforms.radius.value=L.radius,J.setRenderTarget(L.map),J.clear(),J.renderBufferDirect(I,null,C,O,G,null)}function D(L,I,C,z){let _=null,S=C.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(S!==void 0)_=S;else if(_=C.isPointLight===!0?X:Y,J.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let x=_.uuid,b=I.uuid,p=N[x];if(p===void 0)p={},N[x]=p;let g=p[b];if(g===void 0)g=_.clone(),p[b]=g,I.addEventListener("dispose",B);_=g}if(_.visible=I.visible,_.wireframe=I.wireframe,z===v6)_.side=I.shadowSide!==null?I.shadowSide:I.side;else _.side=I.shadowSide!==null?I.shadowSide:F[I.side];if(_.alphaMap=I.alphaMap,_.alphaTest=I.alphaTest,_.map=I.map,_.clipShadows=I.clipShadows,_.clippingPlanes=I.clippingPlanes,_.clipIntersection=I.clipIntersection,_.displacementMap=I.displacementMap,_.displacementScale=I.displacementScale,_.displacementBias=I.displacementBias,_.wireframeLinewidth=I.wireframeLinewidth,_.linewidth=I.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let x=J.properties.get(_);x.light=C}return _}function M(L,I,C,z,_){if(L.visible===!1)return;if(L.layers.test(I.layers)&&(L.isMesh||L.isLine||L.isPoints)){if((L.castShadow||L.receiveShadow&&_===v6)&&(!L.frustumCulled||K.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,L.matrixWorld);let b=Q.update(L),p=L.material;if(Array.isArray(p)){let g=b.groups;for(let d=0,i=g.length;d<i;d++){let s=g[d],X0=p[s.materialIndex];if(X0&&X0.visible){let W0=D(L,X0,z,_);L.onBeforeShadow(J,L,I,C,b,W0,s),J.renderBufferDirect(C,null,b,W0,L,s),L.onAfterShadow(J,L,I,C,b,W0,s)}}}else if(p.visible){let g=D(L,p,z,_);L.onBeforeShadow(J,L,I,C,b,g,null),J.renderBufferDirect(C,null,b,g,L,null),L.onAfterShadow(J,L,I,C,b,g,null)}}}let x=L.children;for(let b=0,p=x.length;b<p;b++)M(x[b],I,C,z,_)}function B(L){L.target.removeEventListener("dispose",B);for(let C in N){let z=N[C],_=L.target.uuid;if(_ in z)z[_].dispose(),delete z[_]}}}var zO={[I$]:B$,[P$]:w$,[A$]:T$,[LQ]:C$,[B$]:I$,[w$]:P$,[T$]:A$,[C$]:LQ};function MO(J,Q){function $(){let m=!1,R0=new h8,Y0=null,F0=new h8(0,0,0,0);return{setMask:function(y0){if(Y0!==y0&&!m)J.colorMask(y0,y0,y0,y0),Y0=y0},setLocked:function(y0){m=y0},setClear:function(y0,v0,Q8,A8,g8){if(g8===!0)y0*=A8,v0*=A8,Q8*=A8;if(R0.set(y0,v0,Q8,A8),F0.equals(R0)===!1)J.clearColor(y0,v0,Q8,A8),F0.copy(R0)},reset:function(){m=!1,Y0=null,F0.set(-1,0,0,0)}}}function K(){let m=!1,R0=!1,Y0=null,F0=null,y0=null;return{setReversed:function(v0){if(R0!==v0){let Q8=Q.get("EXT_clip_control");if(R0)Q8.clipControlEXT(Q8.LOWER_LEFT_EXT,Q8.ZERO_TO_ONE_EXT);else Q8.clipControlEXT(Q8.LOWER_LEFT_EXT,Q8.NEGATIVE_ONE_TO_ONE_EXT);let A8=y0;y0=null,this.setClear(A8)}R0=v0},getReversed:function(){return R0},setTest:function(v0){if(v0)Z0(J.DEPTH_TEST);else D0(J.DEPTH_TEST)},setMask:function(v0){if(Y0!==v0&&!m)J.depthMask(v0),Y0=v0},setFunc:function(v0){if(R0)v0=zO[v0];if(F0!==v0){switch(v0){case I$:J.depthFunc(J.NEVER);break;case B$:J.depthFunc(J.ALWAYS);break;case P$:J.depthFunc(J.LESS);break;case LQ:J.depthFunc(J.LEQUAL);break;case A$:J.depthFunc(J.EQUAL);break;case C$:J.depthFunc(J.GEQUAL);break;case w$:J.depthFunc(J.GREATER);break;case T$:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}F0=v0}},setLocked:function(v0){m=v0},setClear:function(v0){if(y0!==v0){if(R0)v0=1-v0;J.clearDepth(v0),y0=v0}},reset:function(){m=!1,Y0=null,F0=null,y0=null,R0=!1}}}function U(){let m=!1,R0=null,Y0=null,F0=null,y0=null,v0=null,Q8=null,A8=null,g8=null;return{setTest:function(k8){if(!m)if(k8)Z0(J.STENCIL_TEST);else D0(J.STENCIL_TEST)},setMask:function(k8){if(R0!==k8&&!m)J.stencilMask(k8),R0=k8},setFunc:function(k8,Q9,$9){if(Y0!==k8||F0!==Q9||y0!==$9)J.stencilFunc(k8,Q9,$9),Y0=k8,F0=Q9,y0=$9},setOp:function(k8,Q9,$9){if(v0!==k8||Q8!==Q9||A8!==$9)J.stencilOp(k8,Q9,$9),v0=k8,Q8=Q9,A8=$9},setLocked:function(k8){m=k8},setClear:function(k8){if(g8!==k8)J.clearStencil(k8),g8=k8},reset:function(){m=!1,R0=null,Y0=null,F0=null,y0=null,v0=null,Q8=null,A8=null,g8=null}}}let Z=new $,q=new K,Y=new U,X=new WeakMap,N=new WeakMap,W={},F={},E=new WeakMap,O=[],R=null,G=!1,V=null,H=null,k=null,D=null,M=null,B=null,L=null,I=new q8(0,0,0),C=0,z=!1,_=null,S=null,x=null,b=null,p=null,g=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),d=!1,i=0,s=J.getParameter(J.VERSION);if(s.indexOf("WebGL")!==-1)i=parseFloat(/^WebGL (\d)/.exec(s)[1]),d=i>=1;else if(s.indexOf("OpenGL ES")!==-1)i=parseFloat(/^OpenGL ES (\d)/.exec(s)[1]),d=i>=2;let X0=null,W0={},G0=J.getParameter(J.SCISSOR_BOX),C0=J.getParameter(J.VIEWPORT),o=new h8().fromArray(G0),K0=new h8().fromArray(C0);function B0(m,R0,Y0,F0){let y0=new Uint8Array(4),v0=J.createTexture();J.bindTexture(m,v0),J.texParameteri(m,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(m,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let Q8=0;Q8<Y0;Q8++)if(m===J.TEXTURE_3D||m===J.TEXTURE_2D_ARRAY)J.texImage3D(R0,0,J.RGBA,1,1,F0,0,J.RGBA,J.UNSIGNED_BYTE,y0);else J.texImage2D(R0+Q8,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,y0);return v0}let H0={};H0[J.TEXTURE_2D]=B0(J.TEXTURE_2D,J.TEXTURE_2D,1),H0[J.TEXTURE_CUBE_MAP]=B0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),H0[J.TEXTURE_2D_ARRAY]=B0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),H0[J.TEXTURE_3D]=B0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),Z.setClear(0,0,0,1),q.setClear(1),Y.setClear(0),Z0(J.DEPTH_TEST),q.setFunc(LQ),S0(!1),q0(JU),Z0(J.CULL_FACE),Q0(G6);function Z0(m){if(W[m]!==!0)J.enable(m),W[m]=!0}function D0(m){if(W[m]!==!1)J.disable(m),W[m]=!1}function I0(m,R0){if(F[m]!==R0){if(J.bindFramebuffer(m,R0),F[m]=R0,m===J.DRAW_FRAMEBUFFER)F[J.FRAMEBUFFER]=R0;if(m===J.FRAMEBUFFER)F[J.DRAW_FRAMEBUFFER]=R0;return!0}return!1}function L0(m,R0){let Y0=O,F0=!1;if(m){if(Y0=E.get(R0),Y0===void 0)Y0=[],E.set(R0,Y0);let y0=m.textures;if(Y0.length!==y0.length||Y0[0]!==J.COLOR_ATTACHMENT0){for(let v0=0,Q8=y0.length;v0<Q8;v0++)Y0[v0]=J.COLOR_ATTACHMENT0+v0;Y0.length=y0.length,F0=!0}}else if(Y0[0]!==J.BACK)Y0[0]=J.BACK,F0=!0;if(F0)J.drawBuffers(Y0)}function a(m){if(R!==m)return J.useProgram(m),R=m,!0;return!1}let E0={[w7]:J.FUNC_ADD,[C5]:J.FUNC_SUBTRACT,[w5]:J.FUNC_REVERSE_SUBTRACT};E0[T5]=J.MIN,E0[j5]=J.MAX;let y={[S5]:J.ZERO,[y5]:J.ONE,[v5]:J.SRC_COLOR,[x5]:J.SRC_ALPHA,[m5]:J.SRC_ALPHA_SATURATE,[p5]:J.DST_COLOR,[h5]:J.DST_ALPHA,[f5]:J.ONE_MINUS_SRC_COLOR,[b5]:J.ONE_MINUS_SRC_ALPHA,[u5]:J.ONE_MINUS_DST_COLOR,[g5]:J.ONE_MINUS_DST_ALPHA,[d5]:J.CONSTANT_COLOR,[l5]:J.ONE_MINUS_CONSTANT_COLOR,[c5]:J.CONSTANT_ALPHA,[n5]:J.ONE_MINUS_CONSTANT_ALPHA};function Q0(m,R0,Y0,F0,y0,v0,Q8,A8,g8,k8){if(m===G6){if(G===!0)D0(J.BLEND),G=!1;return}if(G===!1)Z0(J.BLEND),G=!0;if(m!==A5){if(m!==V||k8!==z){if(H!==w7||M!==w7)J.blendEquation(J.FUNC_ADD),H=w7,M=w7;if(k8)switch(m){case _Q:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case $U:J.blendFunc(J.ONE,J.ONE);break;case KU:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case UU:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",m);break}else switch(m){case _Q:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case $U:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case KU:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case UU:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",m);break}k=null,D=null,B=null,L=null,I.set(0,0,0),C=0,V=m,z=k8}return}if(y0=y0||R0,v0=v0||Y0,Q8=Q8||F0,R0!==H||y0!==M)J.blendEquationSeparate(E0[R0],E0[y0]),H=R0,M=y0;if(Y0!==k||F0!==D||v0!==B||Q8!==L)J.blendFuncSeparate(y[Y0],y[F0],y[v0],y[Q8]),k=Y0,D=F0,B=v0,L=Q8;if(A8.equals(I)===!1||g8!==C)J.blendColor(A8.r,A8.g,A8.b,g8),I.copy(A8),C=g8;V=m,z=!1}function U0(m,R0){m.side===E9?D0(J.CULL_FACE):Z0(J.CULL_FACE);let Y0=m.side===l9;if(R0)Y0=!Y0;S0(Y0),m.blending===_Q&&m.transparent===!1?Q0(G6):Q0(m.blending,m.blendEquation,m.blendSrc,m.blendDst,m.blendEquationAlpha,m.blendSrcAlpha,m.blendDstAlpha,m.blendColor,m.blendAlpha,m.premultipliedAlpha),q.setFunc(m.depthFunc),q.setTest(m.depthTest),q.setMask(m.depthWrite),Z.setMask(m.colorWrite);let F0=m.stencilWrite;if(Y.setTest(F0),F0)Y.setMask(m.stencilWriteMask),Y.setFunc(m.stencilFunc,m.stencilRef,m.stencilFuncMask),Y.setOp(m.stencilFail,m.stencilZFail,m.stencilZPass);M0(m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits),m.alphaToCoverage===!0?Z0(J.SAMPLE_ALPHA_TO_COVERAGE):D0(J.SAMPLE_ALPHA_TO_COVERAGE)}function S0(m){if(_!==m){if(m)J.frontFace(J.CW);else J.frontFace(J.CCW);_=m}}function q0(m){if(m!==B5){if(Z0(J.CULL_FACE),m!==S)if(m===JU)J.cullFace(J.BACK);else if(m===P5)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else D0(J.CULL_FACE);S=m}function x0(m){if(m!==x){if(d)J.lineWidth(m);x=m}}function M0(m,R0,Y0){if(m){if(Z0(J.POLYGON_OFFSET_FILL),b!==R0||p!==Y0)J.polygonOffset(R0,Y0),b=R0,p=Y0}else D0(J.POLYGON_OFFSET_FILL)}function k0(m){if(m)Z0(J.SCISSOR_TEST);else D0(J.SCISSOR_TEST)}function f(m){if(m===void 0)m=J.TEXTURE0+g-1;if(X0!==m)J.activeTexture(m),X0=m}function P(m,R0,Y0){if(Y0===void 0)if(X0===null)Y0=J.TEXTURE0+g-1;else Y0=X0;let F0=W0[Y0];if(F0===void 0)F0={type:void 0,texture:void 0},W0[Y0]=F0;if(F0.type!==m||F0.texture!==R0){if(X0!==Y0)J.activeTexture(Y0),X0=Y0;J.bindTexture(m,R0||H0[m]),F0.type=m,F0.texture=R0}}function c(){let m=W0[X0];if(m!==void 0&&m.type!==void 0)J.bindTexture(m.type,null),m.type=void 0,m.texture=void 0}function $0(){try{J.compressedTexImage2D.apply(J,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function N0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function J0(){try{J.texSubImage2D.apply(J,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function c0(){try{J.texSubImage3D.apply(J,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function T0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function w0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function o0(){try{J.texStorage2D.apply(J,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function O0(){try{J.texStorage3D.apply(J,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function _0(){try{J.texImage2D.apply(J,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function e0(){try{J.texImage3D.apply(J,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function d0(m){if(o.equals(m)===!1)J.scissor(m.x,m.y,m.z,m.w),o.copy(m)}function h0(m){if(K0.equals(m)===!1)J.viewport(m.x,m.y,m.z,m.w),K0.copy(m)}function $8(m,R0){let Y0=N.get(R0);if(Y0===void 0)Y0=new WeakMap,N.set(R0,Y0);let F0=Y0.get(m);if(F0===void 0)F0=J.getUniformBlockIndex(R0,m.name),Y0.set(m,F0)}function J8(m,R0){let F0=N.get(R0).get(m);if(X.get(R0)!==F0)J.uniformBlockBinding(R0,F0,m.__bindingPointIndex),X.set(R0,F0)}function T8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),q.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),W={},X0=null,W0={},F={},E=new WeakMap,O=[],R=null,G=!1,V=null,H=null,k=null,D=null,M=null,B=null,L=null,I=new q8(0,0,0),C=0,z=!1,_=null,S=null,x=null,b=null,p=null,o.set(0,0,J.canvas.width,J.canvas.height),K0.set(0,0,J.canvas.width,J.canvas.height),Z.reset(),q.reset(),Y.reset()}return{buffers:{color:Z,depth:q,stencil:Y},enable:Z0,disable:D0,bindFramebuffer:I0,drawBuffers:L0,useProgram:a,setBlending:Q0,setMaterial:U0,setFlipSided:S0,setCullFace:q0,setLineWidth:x0,setPolygonOffset:M0,setScissorTest:k0,activeTexture:f,bindTexture:P,unbindTexture:c,compressedTexImage2D:$0,compressedTexImage3D:N0,texImage2D:_0,texImage3D:e0,updateUBOMapping:$8,uniformBlockBinding:J8,texStorage2D:o0,texStorage3D:O0,texSubImage2D:J0,texSubImage3D:c0,compressedTexSubImage2D:T0,compressedTexSubImage3D:w0,scissor:d0,viewport:h0,reset:T8}}function kO(J,Q,$,K,U,Z,q){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),N=new P0,W=new WeakMap,F,E=new WeakMap,O=!1;try{O=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(f){}function R(f,P){return O?new OffscreenCanvas(f,P):RQ("canvas")}function G(f,P,c){let $0=1,N0=k0(f);if(N0.width>c||N0.height>c)$0=c/Math.max(N0.width,N0.height);if($0<1)if(typeof HTMLImageElement!=="undefined"&&f instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&f instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&f instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&f instanceof VideoFrame){let J0=Math.floor($0*N0.width),c0=Math.floor($0*N0.height);if(F===void 0)F=R(J0,c0);let T0=P?R(J0,c0):F;return T0.width=J0,T0.height=c0,T0.getContext("2d").drawImage(f,0,0,J0,c0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N0.width+"x"+N0.height+") to ("+J0+"x"+c0+")."),T0}else{if("data"in f)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N0.width+"x"+N0.height+").");return f}return f}function V(f){return f.generateMipmaps}function H(f){J.generateMipmap(f)}function k(f){if(f.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(f.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(f.isWebGLArrayRenderTarget||f.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function D(f,P,c,$0,N0=!1){if(f!==null){if(J[f]!==void 0)return J[f];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+f+"'")}let J0=P;if(P===J.RED){if(c===J.FLOAT)J0=J.R32F;if(c===J.HALF_FLOAT)J0=J.R16F;if(c===J.UNSIGNED_BYTE)J0=J.R8}if(P===J.RED_INTEGER){if(c===J.UNSIGNED_BYTE)J0=J.R8UI;if(c===J.UNSIGNED_SHORT)J0=J.R16UI;if(c===J.UNSIGNED_INT)J0=J.R32UI;if(c===J.BYTE)J0=J.R8I;if(c===J.SHORT)J0=J.R16I;if(c===J.INT)J0=J.R32I}if(P===J.RG){if(c===J.FLOAT)J0=J.RG32F;if(c===J.HALF_FLOAT)J0=J.RG16F;if(c===J.UNSIGNED_BYTE)J0=J.RG8}if(P===J.RG_INTEGER){if(c===J.UNSIGNED_BYTE)J0=J.RG8UI;if(c===J.UNSIGNED_SHORT)J0=J.RG16UI;if(c===J.UNSIGNED_INT)J0=J.RG32UI;if(c===J.BYTE)J0=J.RG8I;if(c===J.SHORT)J0=J.RG16I;if(c===J.INT)J0=J.RG32I}if(P===J.RGB_INTEGER){if(c===J.UNSIGNED_BYTE)J0=J.RGB8UI;if(c===J.UNSIGNED_SHORT)J0=J.RGB16UI;if(c===J.UNSIGNED_INT)J0=J.RGB32UI;if(c===J.BYTE)J0=J.RGB8I;if(c===J.SHORT)J0=J.RGB16I;if(c===J.INT)J0=J.RGB32I}if(P===J.RGBA_INTEGER){if(c===J.UNSIGNED_BYTE)J0=J.RGBA8UI;if(c===J.UNSIGNED_SHORT)J0=J.RGBA16UI;if(c===J.UNSIGNED_INT)J0=J.RGBA32UI;if(c===J.BYTE)J0=J.RGBA8I;if(c===J.SHORT)J0=J.RGBA16I;if(c===J.INT)J0=J.RGBA32I}if(P===J.RGB){if(c===J.UNSIGNED_INT_5_9_9_9_REV)J0=J.RGB9_E5}if(P===J.RGBA){let c0=N0?bU:P8.getTransfer($0);if(c===J.FLOAT)J0=J.RGBA32F;if(c===J.HALF_FLOAT)J0=J.RGBA16F;if(c===J.UNSIGNED_BYTE)J0=c0===l8?J.SRGB8_ALPHA8:J.RGBA8;if(c===J.UNSIGNED_SHORT_4_4_4_4)J0=J.RGBA4;if(c===J.UNSIGNED_SHORT_5_5_5_1)J0=J.RGB5_A1}if(J0===J.R16F||J0===J.R32F||J0===J.RG16F||J0===J.RG32F||J0===J.RGBA16F||J0===J.RGBA32F)Q.get("EXT_color_buffer_float");return J0}function M(f,P){let c;if(f){if(P===null||P===v7||P===f7)c=J.DEPTH24_STENCIL8;else if(P===D6)c=J.DEPTH32F_STENCIL8;else if(P===AQ)c=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(P===null||P===v7||P===f7)c=J.DEPTH_COMPONENT24;else if(P===D6)c=J.DEPTH_COMPONENT32F;else if(P===AQ)c=J.DEPTH_COMPONENT16;return c}function B(f,P){if(V(f)===!0||f.isFramebufferTexture&&f.minFilter!==S7&&f.minFilter!==f6)return Math.log2(Math.max(P.width,P.height))+1;else if(f.mipmaps!==void 0&&f.mipmaps.length>0)return f.mipmaps.length;else if(f.isCompressedTexture&&Array.isArray(f.image))return P.mipmaps.length;else return 1}function L(f){let P=f.target;if(P.removeEventListener("dispose",L),C(P),P.isVideoTexture)W.delete(P)}function I(f){let P=f.target;P.removeEventListener("dispose",I),_(P)}function C(f){let P=K.get(f);if(P.__webglInit===void 0)return;let c=f.source,$0=E.get(c);if($0){let N0=$0[P.__cacheKey];if(N0.usedTimes--,N0.usedTimes===0)z(f);if(Object.keys($0).length===0)E.delete(c)}K.remove(f)}function z(f){let P=K.get(f);J.deleteTexture(P.__webglTexture);let c=f.source,$0=E.get(c);delete $0[P.__cacheKey],q.memory.textures--}function _(f){let P=K.get(f);if(f.depthTexture)f.depthTexture.dispose(),K.remove(f.depthTexture);if(f.isWebGLCubeRenderTarget)for(let $0=0;$0<6;$0++){if(Array.isArray(P.__webglFramebuffer[$0]))for(let N0=0;N0<P.__webglFramebuffer[$0].length;N0++)J.deleteFramebuffer(P.__webglFramebuffer[$0][N0]);else J.deleteFramebuffer(P.__webglFramebuffer[$0]);if(P.__webglDepthbuffer)J.deleteRenderbuffer(P.__webglDepthbuffer[$0])}else{if(Array.isArray(P.__webglFramebuffer))for(let $0=0;$0<P.__webglFramebuffer.length;$0++)J.deleteFramebuffer(P.__webglFramebuffer[$0]);else J.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer)J.deleteRenderbuffer(P.__webglDepthbuffer);if(P.__webglMultisampledFramebuffer)J.deleteFramebuffer(P.__webglMultisampledFramebuffer);if(P.__webglColorRenderbuffer){for(let $0=0;$0<P.__webglColorRenderbuffer.length;$0++)if(P.__webglColorRenderbuffer[$0])J.deleteRenderbuffer(P.__webglColorRenderbuffer[$0])}if(P.__webglDepthRenderbuffer)J.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let c=f.textures;for(let $0=0,N0=c.length;$0<N0;$0++){let J0=K.get(c[$0]);if(J0.__webglTexture)J.deleteTexture(J0.__webglTexture),q.memory.textures--;K.remove(c[$0])}K.remove(f)}let S=0;function x(){S=0}function b(){let f=S;if(f>=U.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+f+" texture units while this GPU supports only "+U.maxTextures);return S+=1,f}function p(f){let P=[];return P.push(f.wrapS),P.push(f.wrapT),P.push(f.wrapR||0),P.push(f.magFilter),P.push(f.minFilter),P.push(f.anisotropy),P.push(f.internalFormat),P.push(f.format),P.push(f.type),P.push(f.generateMipmaps),P.push(f.premultiplyAlpha),P.push(f.flipY),P.push(f.unpackAlignment),P.push(f.colorSpace),P.join()}function g(f,P){let c=K.get(f);if(f.isVideoTexture)x0(f);if(f.isRenderTargetTexture===!1&&f.version>0&&c.__version!==f.version){let $0=f.image;if($0===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($0.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K0(c,f,P);return}}$.bindTexture(J.TEXTURE_2D,c.__webglTexture,J.TEXTURE0+P)}function d(f,P){let c=K.get(f);if(f.version>0&&c.__version!==f.version){K0(c,f,P);return}$.bindTexture(J.TEXTURE_2D_ARRAY,c.__webglTexture,J.TEXTURE0+P)}function i(f,P){let c=K.get(f);if(f.version>0&&c.__version!==f.version){K0(c,f,P);return}$.bindTexture(J.TEXTURE_3D,c.__webglTexture,J.TEXTURE0+P)}function s(f,P){let c=K.get(f);if(f.version>0&&c.__version!==f.version){B0(c,f,P);return}$.bindTexture(J.TEXTURE_CUBE_MAP,c.__webglTexture,J.TEXTURE0+P)}let X0={[BQ]:J.REPEAT,[c9]:J.CLAMP_TO_EDGE,[$q]:J.MIRRORED_REPEAT},W0={[S7]:J.NEAREST,[Kq]:J.NEAREST_MIPMAP_NEAREST,[PQ]:J.NEAREST_MIPMAP_LINEAR,[f6]:J.LINEAR,[y$]:J.LINEAR_MIPMAP_NEAREST,[y7]:J.LINEAR_MIPMAP_LINEAR},G0={[Dq]:J.NEVER,[Lq]:J.ALWAYS,[Rq]:J.LESS,[pU]:J.LEQUAL,[zq]:J.EQUAL,[_q]:J.GEQUAL,[Mq]:J.GREATER,[kq]:J.NOTEQUAL};function C0(f,P){if(P.type===D6&&Q.has("OES_texture_float_linear")===!1&&(P.magFilter===f6||P.magFilter===y$||P.magFilter===PQ||P.magFilter===y7||P.minFilter===f6||P.minFilter===y$||P.minFilter===PQ||P.minFilter===y7))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(f,J.TEXTURE_WRAP_S,X0[P.wrapS]),J.texParameteri(f,J.TEXTURE_WRAP_T,X0[P.wrapT]),f===J.TEXTURE_3D||f===J.TEXTURE_2D_ARRAY)J.texParameteri(f,J.TEXTURE_WRAP_R,X0[P.wrapR]);if(J.texParameteri(f,J.TEXTURE_MAG_FILTER,W0[P.magFilter]),J.texParameteri(f,J.TEXTURE_MIN_FILTER,W0[P.minFilter]),P.compareFunction)J.texParameteri(f,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(f,J.TEXTURE_COMPARE_FUNC,G0[P.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===S7)return;if(P.minFilter!==PQ&&P.minFilter!==y7)return;if(P.type===D6&&Q.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||K.get(P).__currentAnisotropy){let c=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(f,c.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,U.getMaxAnisotropy())),K.get(P).__currentAnisotropy=P.anisotropy}}}function o(f,P){let c=!1;if(f.__webglInit===void 0)f.__webglInit=!0,P.addEventListener("dispose",L);let $0=P.source,N0=E.get($0);if(N0===void 0)N0={},E.set($0,N0);let J0=p(P);if(J0!==f.__cacheKey){if(N0[J0]===void 0)N0[J0]={texture:J.createTexture(),usedTimes:0},q.memory.textures++,c=!0;N0[J0].usedTimes++;let c0=N0[f.__cacheKey];if(c0!==void 0){if(N0[f.__cacheKey].usedTimes--,c0.usedTimes===0)z(P)}f.__cacheKey=J0,f.__webglTexture=N0[J0].texture}return c}function K0(f,P,c){let $0=J.TEXTURE_2D;if(P.isDataArrayTexture||P.isCompressedArrayTexture)$0=J.TEXTURE_2D_ARRAY;if(P.isData3DTexture)$0=J.TEXTURE_3D;let N0=o(f,P),J0=P.source;$.bindTexture($0,f.__webglTexture,J.TEXTURE0+c);let c0=K.get(J0);if(J0.version!==c0.__version||N0===!0){$.activeTexture(J.TEXTURE0+c);let T0=P8.getPrimaries(P8.workingColorSpace),w0=P.colorSpace===sJ?null:P8.getPrimaries(P.colorSpace),o0=P.colorSpace===sJ||T0===w0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,P.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,P.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,o0);let O0=G(P.image,!1,U.maxTextureSize);O0=M0(P,O0);let _0=Z.convert(P.format,P.colorSpace),e0=Z.convert(P.type),d0=D(P.internalFormat,_0,e0,P.colorSpace,P.isVideoTexture);C0($0,P);let h0,$8=P.mipmaps,J8=P.isVideoTexture!==!0,T8=c0.__version===void 0||N0===!0,m=J0.dataReady,R0=B(P,O0);if(P.isDepthTexture){if(d0=M(P.format===CQ,P.type),T8)if(J8)$.texStorage2D(J.TEXTURE_2D,1,d0,O0.width,O0.height);else $.texImage2D(J.TEXTURE_2D,0,d0,O0.width,O0.height,0,_0,e0,null)}else if(P.isDataTexture)if($8.length>0){if(J8&&T8)$.texStorage2D(J.TEXTURE_2D,R0,d0,$8[0].width,$8[0].height);for(let Y0=0,F0=$8.length;Y0<F0;Y0++)if(h0=$8[Y0],J8){if(m)$.texSubImage2D(J.TEXTURE_2D,Y0,0,0,h0.width,h0.height,_0,e0,h0.data)}else $.texImage2D(J.TEXTURE_2D,Y0,d0,h0.width,h0.height,0,_0,e0,h0.data);P.generateMipmaps=!1}else if(J8){if(T8)$.texStorage2D(J.TEXTURE_2D,R0,d0,O0.width,O0.height);if(m)$.texSubImage2D(J.TEXTURE_2D,0,0,0,O0.width,O0.height,_0,e0,O0.data)}else $.texImage2D(J.TEXTURE_2D,0,d0,O0.width,O0.height,0,_0,e0,O0.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){if(J8&&T8)$.texStorage3D(J.TEXTURE_2D_ARRAY,R0,d0,$8[0].width,$8[0].height,O0.depth);for(let Y0=0,F0=$8.length;Y0<F0;Y0++)if(h0=$8[Y0],P.format!==b6)if(_0!==null)if(J8){if(m)if(P.layerUpdates.size>0){let y0=GZ(h0.width,h0.height,P.format,P.type);for(let v0 of P.layerUpdates){let Q8=h0.data.subarray(v0*y0/h0.data.BYTES_PER_ELEMENT,(v0+1)*y0/h0.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Y0,0,0,v0,h0.width,h0.height,1,_0,Q8)}P.clearLayerUpdates()}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Y0,0,0,0,h0.width,h0.height,O0.depth,_0,h0.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,Y0,d0,h0.width,h0.height,O0.depth,0,h0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(J8){if(m)$.texSubImage3D(J.TEXTURE_2D_ARRAY,Y0,0,0,0,h0.width,h0.height,O0.depth,_0,e0,h0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,Y0,d0,h0.width,h0.height,O0.depth,0,_0,e0,h0.data)}else{if(J8&&T8)$.texStorage2D(J.TEXTURE_2D,R0,d0,$8[0].width,$8[0].height);for(let Y0=0,F0=$8.length;Y0<F0;Y0++)if(h0=$8[Y0],P.format!==b6)if(_0!==null)if(J8){if(m)$.compressedTexSubImage2D(J.TEXTURE_2D,Y0,0,0,h0.width,h0.height,_0,h0.data)}else $.compressedTexImage2D(J.TEXTURE_2D,Y0,d0,h0.width,h0.height,0,h0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(J8){if(m)$.texSubImage2D(J.TEXTURE_2D,Y0,0,0,h0.width,h0.height,_0,e0,h0.data)}else $.texImage2D(J.TEXTURE_2D,Y0,d0,h0.width,h0.height,0,_0,e0,h0.data)}else if(P.isDataArrayTexture)if(J8){if(T8)$.texStorage3D(J.TEXTURE_2D_ARRAY,R0,d0,O0.width,O0.height,O0.depth);if(m)if(P.layerUpdates.size>0){let Y0=GZ(O0.width,O0.height,P.format,P.type);for(let F0 of P.layerUpdates){let y0=O0.data.subarray(F0*Y0/O0.data.BYTES_PER_ELEMENT,(F0+1)*Y0/O0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,F0,O0.width,O0.height,1,_0,e0,y0)}P.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,O0.width,O0.height,O0.depth,_0,e0,O0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,d0,O0.width,O0.height,O0.depth,0,_0,e0,O0.data);else if(P.isData3DTexture)if(J8){if(T8)$.texStorage3D(J.TEXTURE_3D,R0,d0,O0.width,O0.height,O0.depth);if(m)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,O0.width,O0.height,O0.depth,_0,e0,O0.data)}else $.texImage3D(J.TEXTURE_3D,0,d0,O0.width,O0.height,O0.depth,0,_0,e0,O0.data);else if(P.isFramebufferTexture){if(T8)if(J8)$.texStorage2D(J.TEXTURE_2D,R0,d0,O0.width,O0.height);else{let{width:Y0,height:F0}=O0;for(let y0=0;y0<R0;y0++)$.texImage2D(J.TEXTURE_2D,y0,d0,Y0,F0,0,_0,e0,null),Y0>>=1,F0>>=1}}else if($8.length>0){if(J8&&T8){let Y0=k0($8[0]);$.texStorage2D(J.TEXTURE_2D,R0,d0,Y0.width,Y0.height)}for(let Y0=0,F0=$8.length;Y0<F0;Y0++)if(h0=$8[Y0],J8){if(m)$.texSubImage2D(J.TEXTURE_2D,Y0,0,0,_0,e0,h0)}else $.texImage2D(J.TEXTURE_2D,Y0,d0,_0,e0,h0);P.generateMipmaps=!1}else if(J8){if(T8){let Y0=k0(O0);$.texStorage2D(J.TEXTURE_2D,R0,d0,Y0.width,Y0.height)}if(m)$.texSubImage2D(J.TEXTURE_2D,0,0,0,_0,e0,O0)}else $.texImage2D(J.TEXTURE_2D,0,d0,_0,e0,O0);if(V(P))H($0);if(c0.__version=J0.version,P.onUpdate)P.onUpdate(P)}f.__version=P.version}function B0(f,P,c){if(P.image.length!==6)return;let $0=o(f,P),N0=P.source;$.bindTexture(J.TEXTURE_CUBE_MAP,f.__webglTexture,J.TEXTURE0+c);let J0=K.get(N0);if(N0.version!==J0.__version||$0===!0){$.activeTexture(J.TEXTURE0+c);let c0=P8.getPrimaries(P8.workingColorSpace),T0=P.colorSpace===sJ?null:P8.getPrimaries(P.colorSpace),w0=P.colorSpace===sJ||c0===T0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,P.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,P.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,w0);let o0=P.isCompressedTexture||P.image[0].isCompressedTexture,O0=P.image[0]&&P.image[0].isDataTexture,_0=[];for(let F0=0;F0<6;F0++){if(!o0&&!O0)_0[F0]=G(P.image[F0],!0,U.maxCubemapSize);else _0[F0]=O0?P.image[F0].image:P.image[F0];_0[F0]=M0(P,_0[F0])}let e0=_0[0],d0=Z.convert(P.format,P.colorSpace),h0=Z.convert(P.type),$8=D(P.internalFormat,d0,h0,P.colorSpace),J8=P.isVideoTexture!==!0,T8=J0.__version===void 0||$0===!0,m=N0.dataReady,R0=B(P,e0);C0(J.TEXTURE_CUBE_MAP,P);let Y0;if(o0){if(J8&&T8)$.texStorage2D(J.TEXTURE_CUBE_MAP,R0,$8,e0.width,e0.height);for(let F0=0;F0<6;F0++){Y0=_0[F0].mipmaps;for(let y0=0;y0<Y0.length;y0++){let v0=Y0[y0];if(P.format!==b6)if(d0!==null)if(J8){if(m)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,y0,0,0,v0.width,v0.height,d0,v0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,y0,$8,v0.width,v0.height,0,v0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(J8){if(m)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,y0,0,0,v0.width,v0.height,d0,h0,v0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,y0,$8,v0.width,v0.height,0,d0,h0,v0.data)}}}else{if(Y0=P.mipmaps,J8&&T8){if(Y0.length>0)R0++;let F0=k0(_0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,R0,$8,F0.width,F0.height)}for(let F0=0;F0<6;F0++)if(O0){if(J8){if(m)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,0,0,0,_0[F0].width,_0[F0].height,d0,h0,_0[F0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,0,$8,_0[F0].width,_0[F0].height,0,d0,h0,_0[F0].data);for(let y0=0;y0<Y0.length;y0++){let Q8=Y0[y0].image[F0].image;if(J8){if(m)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,y0+1,0,0,Q8.width,Q8.height,d0,h0,Q8.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,y0+1,$8,Q8.width,Q8.height,0,d0,h0,Q8.data)}}else{if(J8){if(m)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,0,0,0,d0,h0,_0[F0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,0,$8,d0,h0,_0[F0]);for(let y0=0;y0<Y0.length;y0++){let v0=Y0[y0];if(J8){if(m)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,y0+1,0,0,d0,h0,v0.image[F0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,y0+1,$8,d0,h0,v0.image[F0])}}}if(V(P))H(J.TEXTURE_CUBE_MAP);if(J0.__version=N0.version,P.onUpdate)P.onUpdate(P)}f.__version=P.version}function H0(f,P,c,$0,N0,J0){let c0=Z.convert(c.format,c.colorSpace),T0=Z.convert(c.type),w0=D(c.internalFormat,c0,T0,c.colorSpace),o0=K.get(P),O0=K.get(c);if(O0.__renderTarget=P,!o0.__hasExternalTextures){let _0=Math.max(1,P.width>>J0),e0=Math.max(1,P.height>>J0);if(N0===J.TEXTURE_3D||N0===J.TEXTURE_2D_ARRAY)$.texImage3D(N0,J0,w0,_0,e0,P.depth,0,c0,T0,null);else $.texImage2D(N0,J0,w0,_0,e0,0,c0,T0,null)}if($.bindFramebuffer(J.FRAMEBUFFER,f),q0(P))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,$0,N0,O0.__webglTexture,0,S0(P));else if(N0===J.TEXTURE_2D||N0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&N0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,$0,N0,O0.__webglTexture,J0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function Z0(f,P,c){if(J.bindRenderbuffer(J.RENDERBUFFER,f),P.depthBuffer){let $0=P.depthTexture,N0=$0&&$0.isDepthTexture?$0.type:null,J0=M(P.stencilBuffer,N0),c0=P.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,T0=S0(P);if(q0(P))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,T0,J0,P.width,P.height);else if(c)J.renderbufferStorageMultisample(J.RENDERBUFFER,T0,J0,P.width,P.height);else J.renderbufferStorage(J.RENDERBUFFER,J0,P.width,P.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,c0,J.RENDERBUFFER,f)}else{let $0=P.textures;for(let N0=0;N0<$0.length;N0++){let J0=$0[N0],c0=Z.convert(J0.format,J0.colorSpace),T0=Z.convert(J0.type),w0=D(J0.internalFormat,c0,T0,J0.colorSpace),o0=S0(P);if(c&&q0(P)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,o0,w0,P.width,P.height);else if(q0(P))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,o0,w0,P.width,P.height);else J.renderbufferStorage(J.RENDERBUFFER,w0,P.width,P.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function D0(f,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if($.bindFramebuffer(J.FRAMEBUFFER,f),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $0=K.get(P.depthTexture);if($0.__renderTarget=P,!$0.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0;g(P.depthTexture,0);let N0=$0.__webglTexture,J0=S0(P);if(P.depthTexture.format===v$)if(q0(P))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,N0,0,J0);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,N0,0);else if(P.depthTexture.format===CQ)if(q0(P))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,N0,0,J0);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,N0,0);else throw new Error("Unknown depthTexture format")}function I0(f){let P=K.get(f),c=f.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==f.depthTexture){let $0=f.depthTexture;if(P.__depthDisposeCallback)P.__depthDisposeCallback();if($0){let N0=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,$0.removeEventListener("dispose",N0)};$0.addEventListener("dispose",N0),P.__depthDisposeCallback=N0}P.__boundDepthTexture=$0}if(f.depthTexture&&!P.__autoAllocateDepthBuffer){if(c)throw new Error("target.depthTexture not supported in Cube render targets");D0(P.__webglFramebuffer,f)}else if(c){P.__webglDepthbuffer=[];for(let $0=0;$0<6;$0++)if($.bindFramebuffer(J.FRAMEBUFFER,P.__webglFramebuffer[$0]),P.__webglDepthbuffer[$0]===void 0)P.__webglDepthbuffer[$0]=J.createRenderbuffer(),Z0(P.__webglDepthbuffer[$0],f,!1);else{let N0=f.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,J0=P.__webglDepthbuffer[$0];J.bindRenderbuffer(J.RENDERBUFFER,J0),J.framebufferRenderbuffer(J.FRAMEBUFFER,N0,J.RENDERBUFFER,J0)}}else if($.bindFramebuffer(J.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=J.createRenderbuffer(),Z0(P.__webglDepthbuffer,f,!1);else{let $0=f.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,N0=P.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,N0),J.framebufferRenderbuffer(J.FRAMEBUFFER,$0,J.RENDERBUFFER,N0)}$.bindFramebuffer(J.FRAMEBUFFER,null)}function L0(f,P,c){let $0=K.get(f);if(P!==void 0)H0($0.__webglFramebuffer,f,f.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(c!==void 0)I0(f)}function a(f){let P=f.texture,c=K.get(f),$0=K.get(P);f.addEventListener("dispose",I);let N0=f.textures,J0=f.isWebGLCubeRenderTarget===!0,c0=N0.length>1;if(!c0){if($0.__webglTexture===void 0)$0.__webglTexture=J.createTexture();$0.__version=P.version,q.memory.textures++}if(J0){c.__webglFramebuffer=[];for(let T0=0;T0<6;T0++)if(P.mipmaps&&P.mipmaps.length>0){c.__webglFramebuffer[T0]=[];for(let w0=0;w0<P.mipmaps.length;w0++)c.__webglFramebuffer[T0][w0]=J.createFramebuffer()}else c.__webglFramebuffer[T0]=J.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){c.__webglFramebuffer=[];for(let T0=0;T0<P.mipmaps.length;T0++)c.__webglFramebuffer[T0]=J.createFramebuffer()}else c.__webglFramebuffer=J.createFramebuffer();if(c0)for(let T0=0,w0=N0.length;T0<w0;T0++){let o0=K.get(N0[T0]);if(o0.__webglTexture===void 0)o0.__webglTexture=J.createTexture(),q.memory.textures++}if(f.samples>0&&q0(f)===!1){c.__webglMultisampledFramebuffer=J.createFramebuffer(),c.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,c.__webglMultisampledFramebuffer);for(let T0=0;T0<N0.length;T0++){let w0=N0[T0];c.__webglColorRenderbuffer[T0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,c.__webglColorRenderbuffer[T0]);let o0=Z.convert(w0.format,w0.colorSpace),O0=Z.convert(w0.type),_0=D(w0.internalFormat,o0,O0,w0.colorSpace,f.isXRRenderTarget===!0),e0=S0(f);J.renderbufferStorageMultisample(J.RENDERBUFFER,e0,_0,f.width,f.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+T0,J.RENDERBUFFER,c.__webglColorRenderbuffer[T0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),f.depthBuffer)c.__webglDepthRenderbuffer=J.createRenderbuffer(),Z0(c.__webglDepthRenderbuffer,f,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(J0){$.bindTexture(J.TEXTURE_CUBE_MAP,$0.__webglTexture),C0(J.TEXTURE_CUBE_MAP,P);for(let T0=0;T0<6;T0++)if(P.mipmaps&&P.mipmaps.length>0)for(let w0=0;w0<P.mipmaps.length;w0++)H0(c.__webglFramebuffer[T0][w0],f,P,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+T0,w0);else H0(c.__webglFramebuffer[T0],f,P,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+T0,0);if(V(P))H(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(c0){for(let T0=0,w0=N0.length;T0<w0;T0++){let o0=N0[T0],O0=K.get(o0);if($.bindTexture(J.TEXTURE_2D,O0.__webglTexture),C0(J.TEXTURE_2D,o0),H0(c.__webglFramebuffer,f,o0,J.COLOR_ATTACHMENT0+T0,J.TEXTURE_2D,0),V(o0))H(J.TEXTURE_2D)}$.unbindTexture()}else{let T0=J.TEXTURE_2D;if(f.isWebGL3DRenderTarget||f.isWebGLArrayRenderTarget)T0=f.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(T0,$0.__webglTexture),C0(T0,P),P.mipmaps&&P.mipmaps.length>0)for(let w0=0;w0<P.mipmaps.length;w0++)H0(c.__webglFramebuffer[w0],f,P,J.COLOR_ATTACHMENT0,T0,w0);else H0(c.__webglFramebuffer,f,P,J.COLOR_ATTACHMENT0,T0,0);if(V(P))H(T0);$.unbindTexture()}if(f.depthBuffer)I0(f)}function E0(f){let P=f.textures;for(let c=0,$0=P.length;c<$0;c++){let N0=P[c];if(V(N0)){let J0=k(f),c0=K.get(N0).__webglTexture;$.bindTexture(J0,c0),H(J0),$.unbindTexture()}}}let y=[],Q0=[];function U0(f){if(f.samples>0){if(q0(f)===!1){let{textures:P,width:c,height:$0}=f,N0=J.COLOR_BUFFER_BIT,J0=f.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,c0=K.get(f),T0=P.length>1;if(T0)for(let w0=0;w0<P.length;w0++)$.bindFramebuffer(J.FRAMEBUFFER,c0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+w0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,c0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+w0,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,c0.__webglMultisampledFramebuffer),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,c0.__webglFramebuffer);for(let w0=0;w0<P.length;w0++){if(f.resolveDepthBuffer){if(f.depthBuffer)N0|=J.DEPTH_BUFFER_BIT;if(f.stencilBuffer&&f.resolveStencilBuffer)N0|=J.STENCIL_BUFFER_BIT}if(T0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,c0.__webglColorRenderbuffer[w0]);let o0=K.get(P[w0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,o0,0)}if(J.blitFramebuffer(0,0,c,$0,0,0,c,$0,N0,J.NEAREST),X===!0){if(y.length=0,Q0.length=0,y.push(J.COLOR_ATTACHMENT0+w0),f.depthBuffer&&f.resolveDepthBuffer===!1)y.push(J0),Q0.push(J0),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,Q0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,y)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),T0)for(let w0=0;w0<P.length;w0++){$.bindFramebuffer(J.FRAMEBUFFER,c0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+w0,J.RENDERBUFFER,c0.__webglColorRenderbuffer[w0]);let o0=K.get(P[w0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,c0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+w0,J.TEXTURE_2D,o0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,c0.__webglMultisampledFramebuffer)}else if(f.depthBuffer&&f.resolveDepthBuffer===!1&&X){let P=f.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[P])}}}function S0(f){return Math.min(U.maxSamples,f.samples)}function q0(f){let P=K.get(f);return f.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function x0(f){let P=q.render.frame;if(W.get(f)!==P)W.set(f,P),f.update()}function M0(f,P){let{colorSpace:c,format:$0,type:N0}=f;if(f.isCompressedTexture===!0||f.isVideoTexture===!0)return P;if(c!==iJ&&c!==sJ)if(P8.getTransfer(c)===l8){if($0!==b6||N0!==TJ)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",c);return P}function k0(f){if(typeof HTMLImageElement!=="undefined"&&f instanceof HTMLImageElement)N.width=f.naturalWidth||f.width,N.height=f.naturalHeight||f.height;else if(typeof VideoFrame!=="undefined"&&f instanceof VideoFrame)N.width=f.displayWidth,N.height=f.displayHeight;else N.width=f.width,N.height=f.height;return N}this.allocateTextureUnit=b,this.resetTextureUnits=x,this.setTexture2D=g,this.setTexture2DArray=d,this.setTexture3D=i,this.setTextureCube=s,this.rebindTextures=L0,this.setupRenderTarget=a,this.updateRenderTargetMipmap=E0,this.updateMultisampleRenderTarget=U0,this.setupDepthRenderbuffer=I0,this.setupFrameBufferTexture=H0,this.useMultisampledRTT=q0}function _O(J,Q){function $(K,U=sJ){let Z,q=P8.getTransfer(U);if(K===TJ)return J.UNSIGNED_BYTE;if(K===qU)return J.UNSIGNED_SHORT_4_4_4_4;if(K===YU)return J.UNSIGNED_SHORT_5_5_5_1;if(K===qq)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===Uq)return J.BYTE;if(K===Zq)return J.SHORT;if(K===AQ)return J.UNSIGNED_SHORT;if(K===ZU)return J.INT;if(K===v7)return J.UNSIGNED_INT;if(K===D6)return J.FLOAT;if(K===x6)return J.HALF_FLOAT;if(K===Yq)return J.ALPHA;if(K===Nq)return J.RGB;if(K===b6)return J.RGBA;if(K===Xq)return J.LUMINANCE;if(K===Wq)return J.LUMINANCE_ALPHA;if(K===v$)return J.DEPTH_COMPONENT;if(K===CQ)return J.DEPTH_STENCIL;if(K===Eq)return J.RED;if(K===NU)return J.RED_INTEGER;if(K===Fq)return J.RG;if(K===XU)return J.RG_INTEGER;if(K===WU)return J.RGBA_INTEGER;if(K===f$||K===x$||K===b$||K===h$)if(q===l8)if(Z=Q.get("WEBGL_compressed_texture_s3tc_srgb"),Z!==null){if(K===f$)return Z.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===x$)return Z.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===b$)return Z.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===h$)return Z.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Z=Q.get("WEBGL_compressed_texture_s3tc"),Z!==null){if(K===f$)return Z.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===x$)return Z.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===b$)return Z.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===h$)return Z.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===EU||K===FU||K===OU||K===VU)if(Z=Q.get("WEBGL_compressed_texture_pvrtc"),Z!==null){if(K===EU)return Z.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===FU)return Z.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===OU)return Z.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===VU)return Z.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===HU||K===GU||K===DU)if(Z=Q.get("WEBGL_compressed_texture_etc"),Z!==null){if(K===HU||K===GU)return q===l8?Z.COMPRESSED_SRGB8_ETC2:Z.COMPRESSED_RGB8_ETC2;if(K===DU)return q===l8?Z.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Z.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(K===RU||K===zU||K===MU||K===kU||K===_U||K===LU||K===IU||K===BU||K===PU||K===AU||K===CU||K===wU||K===TU||K===jU)if(Z=Q.get("WEBGL_compressed_texture_astc"),Z!==null){if(K===RU)return q===l8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Z.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===zU)return q===l8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Z.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===MU)return q===l8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Z.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===kU)return q===l8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Z.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===_U)return q===l8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Z.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===LU)return q===l8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Z.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===IU)return q===l8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Z.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===BU)return q===l8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Z.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===PU)return q===l8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Z.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===AU)return q===l8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Z.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===CU)return q===l8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Z.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===wU)return q===l8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Z.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===TU)return q===l8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Z.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===jU)return q===l8?Z.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Z.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===g$||K===SU||K===yU)if(Z=Q.get("EXT_texture_compression_bptc"),Z!==null){if(K===g$)return q===l8?Z.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Z.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===SU)return Z.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===yU)return Z.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===Oq||K===vU||K===fU||K===xU)if(Z=Q.get("EXT_texture_compression_rgtc"),Z!==null){if(K===g$)return Z.COMPRESSED_RED_RGTC1_EXT;if(K===vU)return Z.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===fU)return Z.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===xU)return Z.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===f7)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:$}}var LO={type:"move"};class XK{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new f0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new f0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new f0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let K=null,U=null,Z=null,q=this._targetRay,Y=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){Z=!0;for(let R of J.hand.values()){let G=Q.getJointPose(R,$),V=this._getHandJoint(X,R);if(G!==null)V.matrix.fromArray(G.transform.matrix),V.matrix.decompose(V.position,V.rotation,V.scale),V.matrixWorldNeedsUpdate=!0,V.jointRadius=G.radius;V.visible=G!==null}let N=X.joints["index-finger-tip"],W=X.joints["thumb-tip"],F=N.position.distanceTo(W.position),E=0.02,O=0.005;if(X.inputState.pinching&&F>E+O)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&F<=E-O)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(U=Q.getPose(J.gripSpace,$),U!==null){if(Y.matrix.fromArray(U.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,U.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(U.linearVelocity);else Y.hasLinearVelocity=!1;if(U.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(U.angularVelocity);else Y.hasAngularVelocity=!1}}if(q!==null){if(K=Q.getPose(J.targetRaySpace,$),K===null&&U!==null)K=U;if(K!==null){if(q.matrix.fromArray(K.transform.matrix),q.matrix.decompose(q.position,q.rotation,q.scale),q.matrixWorldNeedsUpdate=!0,K.linearVelocity)q.hasLinearVelocity=!0,q.linearVelocity.copy(K.linearVelocity);else q.hasLinearVelocity=!1;if(K.angularVelocity)q.hasAngularVelocity=!0,q.angularVelocity.copy(K.angularVelocity);else q.hasAngularVelocity=!1;this.dispatchEvent(LO)}}}if(q!==null)q.visible=K!==null;if(Y!==null)Y.visible=U!==null;if(X!==null)X.visible=Z!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new f0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var IO=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BO=`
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

}`;class z1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q,$){if(this.texture===null){let K=new y9,U=J.properties.get(K);if(U.__webglTexture=Q.texture,Q.depthNear!==$.depthNear||Q.depthFar!==$.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=K}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new h6({vertexShader:IO,fragmentShader:BO,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new w(new L8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class M1 extends OJ{constructor(J,Q){super();let $=this,K=null,U=1,Z=null,q="local-floor",Y=1,X=null,N=null,W=null,F=null,E=null,O=null,R=new z1,G=Q.getContextAttributes(),V=null,H=null,k=[],D=[],M=new P0,B=null,L=new w9;L.viewport=new h8;let I=new w9;I.viewport=new h8;let C=[L,I],z=new OZ,_=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(o){let K0=k[o];if(K0===void 0)K0=new XK,k[o]=K0;return K0.getTargetRaySpace()},this.getControllerGrip=function(o){let K0=k[o];if(K0===void 0)K0=new XK,k[o]=K0;return K0.getGripSpace()},this.getHand=function(o){let K0=k[o];if(K0===void 0)K0=new XK,k[o]=K0;return K0.getHandSpace()};function x(o){let K0=D.indexOf(o.inputSource);if(K0===-1)return;let B0=k[K0];if(B0!==void 0)B0.update(o.inputSource,o.frame,X||Z),B0.dispatchEvent({type:o.type,data:o.inputSource})}function b(){K.removeEventListener("select",x),K.removeEventListener("selectstart",x),K.removeEventListener("selectend",x),K.removeEventListener("squeeze",x),K.removeEventListener("squeezestart",x),K.removeEventListener("squeezeend",x),K.removeEventListener("end",b),K.removeEventListener("inputsourceschange",p);for(let o=0;o<k.length;o++){let K0=D[o];if(K0===null)continue;D[o]=null,k[o].disconnect(K0)}_=null,S=null,R.reset(),J.setRenderTarget(V),E=null,F=null,W=null,K=null,H=null,C0.stop(),$.isPresenting=!1,J.setPixelRatio(B),J.setSize(M.width,M.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(o){if(U=o,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(o){if(q=o,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||Z},this.setReferenceSpace=function(o){X=o},this.getBaseLayer=function(){return F!==null?F:E},this.getBinding=function(){return W},this.getFrame=function(){return O},this.getSession=function(){return K},this.setSession=async function(o){if(K=o,K!==null){if(V=J.getRenderTarget(),K.addEventListener("select",x),K.addEventListener("selectstart",x),K.addEventListener("selectend",x),K.addEventListener("squeeze",x),K.addEventListener("squeezestart",x),K.addEventListener("squeezeend",x),K.addEventListener("end",b),K.addEventListener("inputsourceschange",p),G.xrCompatible!==!0)await Q.makeXRCompatible();if(B=J.getPixelRatio(),J.getSize(M),!(K.enabledFeatures!==void 0&&K.enabledFeatures.includes("layers"))){let B0={antialias:G.antialias,alpha:!0,depth:G.depth,stencil:G.stencil,framebufferScaleFactor:U};E=new XRWebGLLayer(K,Q,B0),K.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),H=new VJ(E.framebufferWidth,E.framebufferHeight,{format:b6,type:TJ,colorSpace:J.outputColorSpace,stencilBuffer:G.stencil})}else{let B0=null,H0=null,Z0=null;if(G.depth)Z0=G.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,B0=G.stencil?CQ:v$,H0=G.stencil?f7:v7;let D0={colorFormat:Q.RGBA8,depthFormat:Z0,scaleFactor:U};W=new XRWebGLBinding(K,Q),F=W.createProjectionLayer(D0),K.updateRenderState({layers:[F]}),J.setPixelRatio(1),J.setSize(F.textureWidth,F.textureHeight,!1),H=new VJ(F.textureWidth,F.textureHeight,{format:b6,type:TJ,depthTexture:new s$(F.textureWidth,F.textureHeight,H0,void 0,void 0,void 0,void 0,void 0,void 0,B0),stencilBuffer:G.stencil,colorSpace:J.outputColorSpace,samples:G.antialias?4:0,resolveDepthBuffer:F.ignoreDepthValues===!1})}H.isXRRenderTarget=!0,this.setFoveation(Y),X=null,Z=await K.requestReferenceSpace(q),C0.setContext(K),C0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function p(o){for(let K0=0;K0<o.removed.length;K0++){let B0=o.removed[K0],H0=D.indexOf(B0);if(H0>=0)D[H0]=null,k[H0].disconnect(B0)}for(let K0=0;K0<o.added.length;K0++){let B0=o.added[K0],H0=D.indexOf(B0);if(H0===-1){for(let D0=0;D0<k.length;D0++)if(D0>=D.length){D.push(B0),H0=D0;break}else if(D[D0]===null){D[D0]=B0,H0=D0;break}if(H0===-1)break}let Z0=k[H0];if(Z0)Z0.connect(B0)}}let g=new j,d=new j;function i(o,K0,B0){g.setFromMatrixPosition(K0.matrixWorld),d.setFromMatrixPosition(B0.matrixWorld);let H0=g.distanceTo(d),Z0=K0.projectionMatrix.elements,D0=B0.projectionMatrix.elements,I0=Z0[14]/(Z0[10]-1),L0=Z0[14]/(Z0[10]+1),a=(Z0[9]+1)/Z0[5],E0=(Z0[9]-1)/Z0[5],y=(Z0[8]-1)/Z0[0],Q0=(D0[8]+1)/D0[0],U0=I0*y,S0=I0*Q0,q0=H0/(-y+Q0),x0=q0*-y;if(K0.matrixWorld.decompose(o.position,o.quaternion,o.scale),o.translateX(x0),o.translateZ(q0),o.matrixWorld.compose(o.position,o.quaternion,o.scale),o.matrixWorldInverse.copy(o.matrixWorld).invert(),Z0[10]===-1)o.projectionMatrix.copy(K0.projectionMatrix),o.projectionMatrixInverse.copy(K0.projectionMatrixInverse);else{let M0=I0+q0,k0=L0+q0,f=U0-x0,P=S0+(H0-x0),c=a*L0/k0*M0,$0=E0*L0/k0*M0;o.projectionMatrix.makePerspective(f,P,c,$0,M0,k0),o.projectionMatrixInverse.copy(o.projectionMatrix).invert()}}function s(o,K0){if(K0===null)o.matrixWorld.copy(o.matrix);else o.matrixWorld.multiplyMatrices(K0.matrixWorld,o.matrix);o.matrixWorldInverse.copy(o.matrixWorld).invert()}this.updateCamera=function(o){if(K===null)return;let{near:K0,far:B0}=o;if(R.texture!==null){if(R.depthNear>0)K0=R.depthNear;if(R.depthFar>0)B0=R.depthFar}if(z.near=I.near=L.near=K0,z.far=I.far=L.far=B0,_!==z.near||S!==z.far)K.updateRenderState({depthNear:z.near,depthFar:z.far}),_=z.near,S=z.far;L.layers.mask=o.layers.mask|2,I.layers.mask=o.layers.mask|4,z.layers.mask=L.layers.mask|I.layers.mask;let H0=o.parent,Z0=z.cameras;s(z,H0);for(let D0=0;D0<Z0.length;D0++)s(Z0[D0],H0);if(Z0.length===2)i(z,L,I);else z.projectionMatrix.copy(L.projectionMatrix);X0(o,z,H0)};function X0(o,K0,B0){if(B0===null)o.matrix.copy(K0.matrixWorld);else o.matrix.copy(B0.matrixWorld),o.matrix.invert(),o.matrix.multiply(K0.matrixWorld);if(o.matrix.decompose(o.position,o.quaternion,o.scale),o.updateMatrixWorld(!0),o.projectionMatrix.copy(K0.projectionMatrix),o.projectionMatrixInverse.copy(K0.projectionMatrixInverse),o.isPerspectiveCamera)o.fov=lJ*2*Math.atan(1/o.projectionMatrix.elements[5]),o.zoom=1}this.getCamera=function(){return z},this.getFoveation=function(){if(F===null&&E===null)return;return Y},this.setFoveation=function(o){if(Y=o,F!==null)F.fixedFoveation=o;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=o},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(z)};let W0=null;function G0(o,K0){if(N=K0.getViewerPose(X||Z),O=K0,N!==null){let B0=N.views;if(E!==null)J.setRenderTargetFramebuffer(H,E.framebuffer),J.setRenderTarget(H);let H0=!1;if(B0.length!==z.cameras.length)z.cameras.length=0,H0=!0;for(let D0=0;D0<B0.length;D0++){let I0=B0[D0],L0=null;if(E!==null)L0=E.getViewport(I0);else{let E0=W.getViewSubImage(F,I0);if(L0=E0.viewport,D0===0)J.setRenderTargetTextures(H,E0.colorTexture,F.ignoreDepthValues?void 0:E0.depthStencilTexture),J.setRenderTarget(H)}let a=C[D0];if(a===void 0)a=new w9,a.layers.enable(D0),a.viewport=new h8,C[D0]=a;if(a.matrix.fromArray(I0.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.projectionMatrix.fromArray(I0.projectionMatrix),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.viewport.set(L0.x,L0.y,L0.width,L0.height),D0===0)z.matrix.copy(a.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale);if(H0===!0)z.cameras.push(a)}let Z0=K.enabledFeatures;if(Z0&&Z0.includes("depth-sensing")){let D0=W.getDepthInformation(B0[0]);if(D0&&D0.isValid&&D0.texture)R.init(J,D0,K.renderState)}}for(let B0=0;B0<k.length;B0++){let H0=D[B0],Z0=k[B0];if(H0!==null&&Z0!==void 0)Z0.update(H0,K0,X||Z)}if(W0)W0(o,K0);if(K0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:K0});O=null}let C0=new X1;C0.setAnimationLoop(G0),this.setAnimationLoop=function(o){W0=o},this.dispose=function(){}}}var Z7=new A6,PO=new v8;function AO(J,Q){function $(V,H){if(V.matrixAutoUpdate===!0)V.updateMatrix();H.value.copy(V.matrix)}function K(V,H){if(H.color.getRGB(V.fogColor.value,sU(J)),H.isFog)V.fogNear.value=H.near,V.fogFar.value=H.far;else if(H.isFogExp2)V.fogDensity.value=H.density}function U(V,H,k,D,M){if(H.isMeshBasicMaterial)Z(V,H);else if(H.isMeshLambertMaterial)Z(V,H);else if(H.isMeshToonMaterial)Z(V,H),F(V,H);else if(H.isMeshPhongMaterial)Z(V,H),W(V,H);else if(H.isMeshStandardMaterial){if(Z(V,H),E(V,H),H.isMeshPhysicalMaterial)O(V,H,M)}else if(H.isMeshMatcapMaterial)Z(V,H),R(V,H);else if(H.isMeshDepthMaterial)Z(V,H);else if(H.isMeshDistanceMaterial)Z(V,H),G(V,H);else if(H.isMeshNormalMaterial)Z(V,H);else if(H.isLineBasicMaterial){if(q(V,H),H.isLineDashedMaterial)Y(V,H)}else if(H.isPointsMaterial)X(V,H,k,D);else if(H.isSpriteMaterial)N(V,H);else if(H.isShadowMaterial)V.color.value.copy(H.color),V.opacity.value=H.opacity;else if(H.isShaderMaterial)H.uniformsNeedUpdate=!1}function Z(V,H){if(V.opacity.value=H.opacity,H.color)V.diffuse.value.copy(H.color);if(H.emissive)V.emissive.value.copy(H.emissive).multiplyScalar(H.emissiveIntensity);if(H.map)V.map.value=H.map,$(H.map,V.mapTransform);if(H.alphaMap)V.alphaMap.value=H.alphaMap,$(H.alphaMap,V.alphaMapTransform);if(H.bumpMap){if(V.bumpMap.value=H.bumpMap,$(H.bumpMap,V.bumpMapTransform),V.bumpScale.value=H.bumpScale,H.side===l9)V.bumpScale.value*=-1}if(H.normalMap){if(V.normalMap.value=H.normalMap,$(H.normalMap,V.normalMapTransform),V.normalScale.value.copy(H.normalScale),H.side===l9)V.normalScale.value.negate()}if(H.displacementMap)V.displacementMap.value=H.displacementMap,$(H.displacementMap,V.displacementMapTransform),V.displacementScale.value=H.displacementScale,V.displacementBias.value=H.displacementBias;if(H.emissiveMap)V.emissiveMap.value=H.emissiveMap,$(H.emissiveMap,V.emissiveMapTransform);if(H.specularMap)V.specularMap.value=H.specularMap,$(H.specularMap,V.specularMapTransform);if(H.alphaTest>0)V.alphaTest.value=H.alphaTest;let k=Q.get(H),D=k.envMap,M=k.envMapRotation;if(D){if(V.envMap.value=D,Z7.copy(M),Z7.x*=-1,Z7.y*=-1,Z7.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1)Z7.y*=-1,Z7.z*=-1;V.envMapRotation.value.setFromMatrix4(PO.makeRotationFromEuler(Z7)),V.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,V.reflectivity.value=H.reflectivity,V.ior.value=H.ior,V.refractionRatio.value=H.refractionRatio}if(H.lightMap)V.lightMap.value=H.lightMap,V.lightMapIntensity.value=H.lightMapIntensity,$(H.lightMap,V.lightMapTransform);if(H.aoMap)V.aoMap.value=H.aoMap,V.aoMapIntensity.value=H.aoMapIntensity,$(H.aoMap,V.aoMapTransform)}function q(V,H){if(V.diffuse.value.copy(H.color),V.opacity.value=H.opacity,H.map)V.map.value=H.map,$(H.map,V.mapTransform)}function Y(V,H){V.dashSize.value=H.dashSize,V.totalSize.value=H.dashSize+H.gapSize,V.scale.value=H.scale}function X(V,H,k,D){if(V.diffuse.value.copy(H.color),V.opacity.value=H.opacity,V.size.value=H.size*k,V.scale.value=D*0.5,H.map)V.map.value=H.map,$(H.map,V.uvTransform);if(H.alphaMap)V.alphaMap.value=H.alphaMap,$(H.alphaMap,V.alphaMapTransform);if(H.alphaTest>0)V.alphaTest.value=H.alphaTest}function N(V,H){if(V.diffuse.value.copy(H.color),V.opacity.value=H.opacity,V.rotation.value=H.rotation,H.map)V.map.value=H.map,$(H.map,V.mapTransform);if(H.alphaMap)V.alphaMap.value=H.alphaMap,$(H.alphaMap,V.alphaMapTransform);if(H.alphaTest>0)V.alphaTest.value=H.alphaTest}function W(V,H){V.specular.value.copy(H.specular),V.shininess.value=Math.max(H.shininess,0.0001)}function F(V,H){if(H.gradientMap)V.gradientMap.value=H.gradientMap}function E(V,H){if(V.metalness.value=H.metalness,H.metalnessMap)V.metalnessMap.value=H.metalnessMap,$(H.metalnessMap,V.metalnessMapTransform);if(V.roughness.value=H.roughness,H.roughnessMap)V.roughnessMap.value=H.roughnessMap,$(H.roughnessMap,V.roughnessMapTransform);if(H.envMap)V.envMapIntensity.value=H.envMapIntensity}function O(V,H,k){if(V.ior.value=H.ior,H.sheen>0){if(V.sheenColor.value.copy(H.sheenColor).multiplyScalar(H.sheen),V.sheenRoughness.value=H.sheenRoughness,H.sheenColorMap)V.sheenColorMap.value=H.sheenColorMap,$(H.sheenColorMap,V.sheenColorMapTransform);if(H.sheenRoughnessMap)V.sheenRoughnessMap.value=H.sheenRoughnessMap,$(H.sheenRoughnessMap,V.sheenRoughnessMapTransform)}if(H.clearcoat>0){if(V.clearcoat.value=H.clearcoat,V.clearcoatRoughness.value=H.clearcoatRoughness,H.clearcoatMap)V.clearcoatMap.value=H.clearcoatMap,$(H.clearcoatMap,V.clearcoatMapTransform);if(H.clearcoatRoughnessMap)V.clearcoatRoughnessMap.value=H.clearcoatRoughnessMap,$(H.clearcoatRoughnessMap,V.clearcoatRoughnessMapTransform);if(H.clearcoatNormalMap){if(V.clearcoatNormalMap.value=H.clearcoatNormalMap,$(H.clearcoatNormalMap,V.clearcoatNormalMapTransform),V.clearcoatNormalScale.value.copy(H.clearcoatNormalScale),H.side===l9)V.clearcoatNormalScale.value.negate()}}if(H.dispersion>0)V.dispersion.value=H.dispersion;if(H.iridescence>0){if(V.iridescence.value=H.iridescence,V.iridescenceIOR.value=H.iridescenceIOR,V.iridescenceThicknessMinimum.value=H.iridescenceThicknessRange[0],V.iridescenceThicknessMaximum.value=H.iridescenceThicknessRange[1],H.iridescenceMap)V.iridescenceMap.value=H.iridescenceMap,$(H.iridescenceMap,V.iridescenceMapTransform);if(H.iridescenceThicknessMap)V.iridescenceThicknessMap.value=H.iridescenceThicknessMap,$(H.iridescenceThicknessMap,V.iridescenceThicknessMapTransform)}if(H.transmission>0){if(V.transmission.value=H.transmission,V.transmissionSamplerMap.value=k.texture,V.transmissionSamplerSize.value.set(k.width,k.height),H.transmissionMap)V.transmissionMap.value=H.transmissionMap,$(H.transmissionMap,V.transmissionMapTransform);if(V.thickness.value=H.thickness,H.thicknessMap)V.thicknessMap.value=H.thicknessMap,$(H.thicknessMap,V.thicknessMapTransform);V.attenuationDistance.value=H.attenuationDistance,V.attenuationColor.value.copy(H.attenuationColor)}if(H.anisotropy>0){if(V.anisotropyVector.value.set(H.anisotropy*Math.cos(H.anisotropyRotation),H.anisotropy*Math.sin(H.anisotropyRotation)),H.anisotropyMap)V.anisotropyMap.value=H.anisotropyMap,$(H.anisotropyMap,V.anisotropyMapTransform)}if(V.specularIntensity.value=H.specularIntensity,V.specularColor.value.copy(H.specularColor),H.specularColorMap)V.specularColorMap.value=H.specularColorMap,$(H.specularColorMap,V.specularColorMapTransform);if(H.specularIntensityMap)V.specularIntensityMap.value=H.specularIntensityMap,$(H.specularIntensityMap,V.specularIntensityMapTransform)}function R(V,H){if(H.matcap)V.matcap.value=H.matcap}function G(V,H){let k=Q.get(H).light;V.referencePosition.value.setFromMatrixPosition(k.matrixWorld),V.nearDistance.value=k.shadow.camera.near,V.farDistance.value=k.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:U}}function CO(J,Q,$,K){let U={},Z={},q=[],Y=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function X(k,D){let M=D.program;K.uniformBlockBinding(k,M)}function N(k,D){let M=U[k.id];if(M===void 0)R(k),M=W(k),U[k.id]=M,k.addEventListener("dispose",V);let B=D.program;K.updateUBOMapping(k,B);let L=Q.render.frame;if(Z[k.id]!==L)E(k),Z[k.id]=L}function W(k){let D=F();k.__bindingPointIndex=D;let M=J.createBuffer(),B=k.__size,L=k.usage;return J.bindBuffer(J.UNIFORM_BUFFER,M),J.bufferData(J.UNIFORM_BUFFER,B,L),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,D,M),M}function F(){for(let k=0;k<Y;k++)if(q.indexOf(k)===-1)return q.push(k),k;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function E(k){let D=U[k.id],M=k.uniforms,B=k.__cache;J.bindBuffer(J.UNIFORM_BUFFER,D);for(let L=0,I=M.length;L<I;L++){let C=Array.isArray(M[L])?M[L]:[M[L]];for(let z=0,_=C.length;z<_;z++){let S=C[z];if(O(S,L,z,B)===!0){let x=S.__offset,b=Array.isArray(S.value)?S.value:[S.value],p=0;for(let g=0;g<b.length;g++){let d=b[g],i=G(d);if(typeof d==="number"||typeof d==="boolean")S.__data[0]=d,J.bufferSubData(J.UNIFORM_BUFFER,x+p,S.__data);else if(d.isMatrix3)S.__data[0]=d.elements[0],S.__data[1]=d.elements[1],S.__data[2]=d.elements[2],S.__data[3]=0,S.__data[4]=d.elements[3],S.__data[5]=d.elements[4],S.__data[6]=d.elements[5],S.__data[7]=0,S.__data[8]=d.elements[6],S.__data[9]=d.elements[7],S.__data[10]=d.elements[8],S.__data[11]=0;else d.toArray(S.__data,p),p+=i.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,x,S.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function O(k,D,M,B){let L=k.value,I=D+"_"+M;if(B[I]===void 0){if(typeof L==="number"||typeof L==="boolean")B[I]=L;else B[I]=L.clone();return!0}else{let C=B[I];if(typeof L==="number"||typeof L==="boolean"){if(C!==L)return B[I]=L,!0}else if(C.equals(L)===!1)return C.copy(L),!0}return!1}function R(k){let D=k.uniforms,M=0,B=16;for(let I=0,C=D.length;I<C;I++){let z=Array.isArray(D[I])?D[I]:[D[I]];for(let _=0,S=z.length;_<S;_++){let x=z[_],b=Array.isArray(x.value)?x.value:[x.value];for(let p=0,g=b.length;p<g;p++){let d=b[p],i=G(d),s=M%B,X0=s%i.boundary,W0=s+X0;if(M+=X0,W0!==0&&B-W0<i.storage)M+=B-W0;x.__data=new Float32Array(i.storage/Float32Array.BYTES_PER_ELEMENT),x.__offset=M,M+=i.storage}}}let L=M%B;if(L>0)M+=B-L;return k.__size=M,k.__cache={},this}function G(k){let D={boundary:0,storage:0};if(typeof k==="number"||typeof k==="boolean")D.boundary=4,D.storage=4;else if(k.isVector2)D.boundary=8,D.storage=8;else if(k.isVector3||k.isColor)D.boundary=16,D.storage=12;else if(k.isVector4)D.boundary=16,D.storage=16;else if(k.isMatrix3)D.boundary=48,D.storage=48;else if(k.isMatrix4)D.boundary=64,D.storage=64;else if(k.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",k);return D}function V(k){let D=k.target;D.removeEventListener("dispose",V);let M=q.indexOf(D.__bindingPointIndex);q.splice(M,1),J.deleteBuffer(U[D.id]),delete U[D.id],delete Z[D.id]}function H(){for(let k in U)J.deleteBuffer(U[k]);q=[],U={},Z={}}return{bind:X,update:N,dispose:H}}class BZ{constructor(J={}){let{canvas:Q=Bq(),context:$=null,depth:K=!0,stencil:U=!1,alpha:Z=!1,antialias:q=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:X=!1,powerPreference:N="default",failIfMajorPerformanceCaveat:W=!1,reverseDepthBuffer:F=!1}=J;this.isWebGLRenderer=!0;let E;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=$.getContextAttributes().alpha}else E=Z;let O=new Uint32Array(4),R=new Int32Array(4),G=null,V=null,H=[],k=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=J6,this.toneMapping=FJ,this.toneMappingExposure=1;let D=this,M=!1,B=0,L=0,I=null,C=-1,z=null,_=new h8,S=new h8,x=null,b=new q8(0),p=0,g=Q.width,d=Q.height,i=1,s=null,X0=null,W0=new h8(0,0,g,d),G0=new h8(0,0,g,d),C0=!1,o=new SQ,K0=!1,B0=!1;this.transmissionResolutionScale=1;let H0=new v8,Z0=new v8,D0=new j,I0=new h8,L0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},a=!1;function E0(){return I===null?i:1}let y=$;function Q0(T,l){return Q.getContext(T,l)}try{let T={alpha:!0,depth:K,stencil:U,antialias:q,premultipliedAlpha:Y,preserveDrawingBuffer:X,powerPreference:N,failIfMajorPerformanceCaveat:W};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${I5}`);if(Q.addEventListener("webglcontextlost",Y0,!1),Q.addEventListener("webglcontextrestored",F0,!1),Q.addEventListener("webglcontextcreationerror",y0,!1),y===null){if(y=Q0("webgl2",T),y===null)if(Q0("webgl2"))throw new Error("Error creating WebGL context with your selected attributes.");else throw new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let U0,S0,q0,x0,M0,k0,f,P,c,$0,N0,J0,c0,T0,w0,o0,O0,_0,e0,d0,h0,$8,J8,T8;function m(){if(U0=new cE(y),U0.init(),$8=new _O(y,U0),S0=new gE(y,U0,J,$8),q0=new MO(y,U0),S0.reverseDepthBuffer&&F)q0.buffers.depth.setReversed(!0);x0=new iE(y),M0=new YO,k0=new kO(y,U0,q0,M0,S0,$8,x0),f=new uE(D),P=new lE(D),c=new QX(y),J8=new bE(y,c),$0=new nE(y,c,x0,J8),N0=new aE(y,$0,c,x0),e0=new oE(y,S0,k0),o0=new pE(M0),J0=new qO(D,f,P,U0,S0,J8,o0),c0=new AO(D,M0),T0=new XO,w0=new HO(U0),_0=new xE(D,f,P,q0,N0,E,Y),O0=new RO(D,N0,S0),T8=new CO(y,x0,S0,q0),d0=new hE(y,U0,x0),h0=new sE(y,U0,x0),x0.programs=J0.programs,D.capabilities=S0,D.extensions=U0,D.properties=M0,D.renderLists=T0,D.shadowMap=O0,D.state=q0,D.info=x0}m();let R0=new M1(D,y);this.xr=R0,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let T=U0.get("WEBGL_lose_context");if(T)T.loseContext()},this.forceContextRestore=function(){let T=U0.get("WEBGL_lose_context");if(T)T.restoreContext()},this.getPixelRatio=function(){return i},this.setPixelRatio=function(T){if(T===void 0)return;i=T,this.setSize(g,d,!1)},this.getSize=function(T){return T.set(g,d)},this.setSize=function(T,l,e=!0){if(R0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(g=T,d=l,Q.width=Math.floor(T*i),Q.height=Math.floor(l*i),e===!0)Q.style.width=T+"px",Q.style.height=l+"px";this.setViewport(0,0,T,l)},this.getDrawingBufferSize=function(T){return T.set(g*i,d*i).floor()},this.setDrawingBufferSize=function(T,l,e){g=T,d=l,i=e,Q.width=Math.floor(T*e),Q.height=Math.floor(l*e),this.setViewport(0,0,T,l)},this.getCurrentViewport=function(T){return T.copy(_)},this.getViewport=function(T){return T.copy(W0)},this.setViewport=function(T,l,e,r){if(T.isVector4)W0.set(T.x,T.y,T.z,T.w);else W0.set(T,l,e,r);q0.viewport(_.copy(W0).multiplyScalar(i).round())},this.getScissor=function(T){return T.copy(G0)},this.setScissor=function(T,l,e,r){if(T.isVector4)G0.set(T.x,T.y,T.z,T.w);else G0.set(T,l,e,r);q0.scissor(S.copy(G0).multiplyScalar(i).round())},this.getScissorTest=function(){return C0},this.setScissorTest=function(T){q0.setScissorTest(C0=T)},this.setOpaqueSort=function(T){s=T},this.setTransparentSort=function(T){X0=T},this.getClearColor=function(T){return T.copy(_0.getClearColor())},this.setClearColor=function(){_0.setClearColor.apply(_0,arguments)},this.getClearAlpha=function(){return _0.getClearAlpha()},this.setClearAlpha=function(){_0.setClearAlpha.apply(_0,arguments)},this.clear=function(T=!0,l=!0,e=!0){let r=0;if(T){let n=!1;if(I!==null){let z0=I.texture.format;n=z0===WU||z0===XU||z0===NU}if(n){let z0=I.texture.type,j0=z0===TJ||z0===v7||z0===AQ||z0===f7||z0===qU||z0===YU,l0=_0.getClearColor(),m0=_0.getClearAlpha(),s0=l0.r,K8=l0.g,i0=l0.b;if(j0)O[0]=s0,O[1]=K8,O[2]=i0,O[3]=m0,y.clearBufferuiv(y.COLOR,0,O);else R[0]=s0,R[1]=K8,R[2]=i0,R[3]=m0,y.clearBufferiv(y.COLOR,0,R)}else r|=y.COLOR_BUFFER_BIT}if(l)r|=y.DEPTH_BUFFER_BIT;if(e)r|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);y.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",Y0,!1),Q.removeEventListener("webglcontextrestored",F0,!1),Q.removeEventListener("webglcontextcreationerror",y0,!1),_0.dispose(),T0.dispose(),w0.dispose(),M0.dispose(),f.dispose(),P.dispose(),N0.dispose(),J8.dispose(),T8.dispose(),J0.dispose(),R0.dispose(),R0.removeEventListener("sessionstart",$9),R0.removeEventListener("sessionend",n8),Y8.stop()};function Y0(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function F0(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let T=x0.autoReset,l=O0.enabled,e=O0.autoUpdate,r=O0.needsUpdate,n=O0.type;m(),x0.autoReset=T,O0.enabled=l,O0.autoUpdate=e,O0.needsUpdate=r,O0.type=n}function y0(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function v0(T){let l=T.target;l.removeEventListener("dispose",v0),Q8(l)}function Q8(T){A8(T),M0.remove(T)}function A8(T){let l=M0.get(T).programs;if(l!==void 0){if(l.forEach(function(e){J0.releaseProgram(e)}),T.isShaderMaterial)J0.releaseShaderCache(T)}}this.renderBufferDirect=function(T,l,e,r,n,z0){if(l===null)l=L0;let j0=n.isMesh&&n.matrixWorld.determinant()<0,l0=c6(T,l,e,r,n);q0.setMaterial(r,j0);let m0=e.index,s0=1;if(r.wireframe===!0){if(m0=$0.getWireframeAttribute(e),m0===void 0)return;s0=2}let K8=e.drawRange,i0=e.attributes.position,N8=K8.start*s0,O8=(K8.start+K8.count)*s0;if(z0!==null)N8=Math.max(N8,z0.start*s0),O8=Math.min(O8,(z0.start+z0.count)*s0);if(m0!==null)N8=Math.max(N8,0),O8=Math.min(O8,m0.count);else if(i0!==void 0&&i0!==null)N8=Math.max(N8,0),O8=Math.min(O8,i0.count);let x8=O8-N8;if(x8<0||x8===1/0)return;J8.setup(n,r,l0,e,m0);let j8,X8=d0;if(m0!==null)j8=c.get(m0),X8=h0,X8.setIndex(j8);if(n.isMesh)if(r.wireframe===!0)q0.setLineWidth(r.wireframeLinewidth*E0()),X8.setMode(y.LINES);else X8.setMode(y.TRIANGLES);else if(n.isLine){let r0=r.linewidth;if(r0===void 0)r0=1;if(q0.setLineWidth(r0*E0()),n.isLineSegments)X8.setMode(y.LINES);else if(n.isLineLoop)X8.setMode(y.LINE_LOOP);else X8.setMode(y.LINE_STRIP)}else if(n.isPoints)X8.setMode(y.POINTS);else if(n.isSprite)X8.setMode(y.TRIANGLES);if(n.isBatchedMesh)if(n._multiDrawInstances!==null)X8.renderMultiDrawInstances(n._multiDrawStarts,n._multiDrawCounts,n._multiDrawCount,n._multiDrawInstances);else if(!U0.get("WEBGL_multi_draw")){let{_multiDrawStarts:r0,_multiDrawCounts:s8,_multiDrawCount:G8}=n,N9=m0?c.get(m0).bytesPerElement:1,j9=M0.get(r).currentProgram.getUniforms();for(let F9=0;F9<G8;F9++)j9.setValue(y,"_gl_DrawID",F9),X8.render(r0[F9]/N9,s8[F9])}else X8.renderMultiDraw(n._multiDrawStarts,n._multiDrawCounts,n._multiDrawCount);else if(n.isInstancedMesh)X8.renderInstances(N8,x8,n.count);else if(e.isInstancedBufferGeometry){let r0=e._maxInstanceCount!==void 0?e._maxInstanceCount:1/0,s8=Math.min(e.instanceCount,r0);X8.renderInstances(N8,x8,s8)}else X8.render(N8,x8)};function g8(T,l,e){if(T.transparent===!0&&T.side===E9&&T.forceSinglePass===!1)T.side=l9,T.needsUpdate=!0,M6(T,l,e),T.side=C6,T.needsUpdate=!0,M6(T,l,e),T.side=E9;else M6(T,l,e)}this.compile=function(T,l,e=null){if(e===null)e=T;if(V=w0.get(e),V.init(l),k.push(V),e.traverseVisible(function(n){if(n.isLight&&n.layers.test(l.layers)){if(V.pushLight(n),n.castShadow)V.pushShadow(n)}}),T!==e)T.traverseVisible(function(n){if(n.isLight&&n.layers.test(l.layers)){if(V.pushLight(n),n.castShadow)V.pushShadow(n)}});V.setupLights();let r=new Set;return T.traverse(function(n){if(!(n.isMesh||n.isPoints||n.isLine||n.isSprite))return;let z0=n.material;if(z0)if(Array.isArray(z0))for(let j0=0;j0<z0.length;j0++){let l0=z0[j0];g8(l0,e,n),r.add(l0)}else g8(z0,e,n),r.add(z0)}),k.pop(),V=null,r},this.compileAsync=function(T,l,e=null){let r=this.compile(T,l,e);return new Promise((n)=>{function z0(){if(r.forEach(function(j0){if(M0.get(j0).currentProgram.isReady())r.delete(j0)}),r.size===0){n(T);return}setTimeout(z0,10)}if(U0.get("KHR_parallel_shader_compile")!==null)z0();else setTimeout(z0,10)})};let k8=null;function Q9(T){if(k8)k8(T)}function $9(){Y8.stop()}function n8(){Y8.start()}let Y8=new X1;if(Y8.setAnimationLoop(Q9),typeof self!=="undefined")Y8.setContext(self);this.setAnimationLoop=function(T){k8=T,R0.setAnimationLoop(T),T===null?Y8.stop():Y8.start()},R0.addEventListener("sessionstart",$9),R0.addEventListener("sessionend",n8),this.render=function(T,l){if(l!==void 0&&l.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(l.parent===null&&l.matrixWorldAutoUpdate===!0)l.updateMatrixWorld();if(R0.enabled===!0&&R0.isPresenting===!0){if(R0.cameraAutoUpdate===!0)R0.updateCamera(l);l=R0.getCamera()}if(T.isScene===!0)T.onBeforeRender(D,T,l,I);if(V=w0.get(T,k.length),V.init(l),k.push(V),Z0.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),o.setFromProjectionMatrix(Z0),B0=this.localClippingEnabled,K0=o0.init(this.clippingPlanes,B0),G=T0.get(T,H.length),G.init(),H.push(G),R0.enabled===!0&&R0.isPresenting===!0){let z0=D.xr.getDepthSensingMesh();if(z0!==null)y8(z0,l,-1/0,D.sortObjects)}if(y8(T,l,0,D.sortObjects),G.finish(),D.sortObjects===!0)G.sort(s,X0);if(a=R0.enabled===!1||R0.isPresenting===!1||R0.hasDepthSensing()===!1,a)_0.addToRenderList(G,T);if(this.info.render.frame++,K0===!0)o0.beginShadows();let e=V.state.shadowsArray;if(O0.render(e,T,l),K0===!0)o0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:r,transmissive:n}=G;if(V.setupLights(),l.isArrayCamera){let z0=l.cameras;if(n.length>0)for(let j0=0,l0=z0.length;j0<l0;j0++){let m0=z0[j0];z9(r,n,T,m0)}if(a)_0.render(T);for(let j0=0,l0=z0.length;j0<l0;j0++){let m0=z0[j0];m8(G,T,m0,m0.viewport)}}else{if(n.length>0)z9(r,n,T,l);if(a)_0.render(T);m8(G,T,l)}if(I!==null&&L===0)k0.updateMultisampleRenderTarget(I),k0.updateRenderTargetMipmap(I);if(T.isScene===!0)T.onAfterRender(D,T,l);if(J8.resetDefaultState(),C=-1,z=null,k.pop(),k.length>0){if(V=k[k.length-1],K0===!0)o0.setGlobalState(D.clippingPlanes,V.state.camera)}else V=null;if(H.pop(),H.length>0)G=H[H.length-1];else G=null};function y8(T,l,e,r){if(T.visible===!1)return;if(T.layers.test(l.layers)){if(T.isGroup)e=T.renderOrder;else if(T.isLOD){if(T.autoUpdate===!0)T.update(l)}else if(T.isLight){if(V.pushLight(T),T.castShadow)V.pushShadow(T)}else if(T.isSprite){if(!T.frustumCulled||o.intersectsSprite(T)){if(r)I0.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Z0);let j0=N0.update(T),l0=T.material;if(l0.visible)G.push(T,j0,l0,e,I0.z,null)}}else if(T.isMesh||T.isLine||T.isPoints){if(!T.frustumCulled||o.intersectsObject(T)){let j0=N0.update(T),l0=T.material;if(r){if(T.boundingSphere!==void 0){if(T.boundingSphere===null)T.computeBoundingSphere();I0.copy(T.boundingSphere.center)}else{if(j0.boundingSphere===null)j0.computeBoundingSphere();I0.copy(j0.boundingSphere.center)}I0.applyMatrix4(T.matrixWorld).applyMatrix4(Z0)}if(Array.isArray(l0)){let m0=j0.groups;for(let s0=0,K8=m0.length;s0<K8;s0++){let i0=m0[s0],N8=l0[i0.materialIndex];if(N8&&N8.visible)G.push(T,j0,N8,e,I0.z,i0)}}else if(l0.visible)G.push(T,j0,l0,e,I0.z,null)}}}let z0=T.children;for(let j0=0,l0=z0.length;j0<l0;j0++)y8(z0[j0],l,e,r)}function m8(T,l,e,r){let{opaque:n,transmissive:z0,transparent:j0}=T;if(V.setupLightsView(e),K0===!0)o0.setGlobalState(D.clippingPlanes,e);if(r)q0.viewport(_.copy(r));if(n.length>0)K9(n,l,e);if(z0.length>0)K9(z0,l,e);if(j0.length>0)K9(j0,l,e);q0.buffers.depth.setTest(!0),q0.buffers.depth.setMask(!0),q0.buffers.color.setMask(!0),q0.setPolygonOffset(!1)}function z9(T,l,e,r){if((e.isScene===!0?e.overrideMaterial:null)!==null)return;if(V.state.transmissionRenderTarget[r.id]===void 0)V.state.transmissionRenderTarget[r.id]=new VJ(1,1,{generateMipmaps:!0,type:U0.has("EXT_color_buffer_half_float")||U0.has("EXT_color_buffer_float")?x6:TJ,minFilter:y7,samples:4,stencilBuffer:U,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:P8.workingColorSpace});let z0=V.state.transmissionRenderTarget[r.id],j0=r.viewport||_;z0.setSize(j0.z*D.transmissionResolutionScale,j0.w*D.transmissionResolutionScale);let l0=D.getRenderTarget();if(D.setRenderTarget(z0),D.getClearColor(b),p=D.getClearAlpha(),p<1)D.setClearColor(16777215,0.5);if(D.clear(),a)_0.render(e);let m0=D.toneMapping;D.toneMapping=FJ;let s0=r.viewport;if(r.viewport!==void 0)r.viewport=void 0;if(V.setupLightsView(r),K0===!0)o0.setGlobalState(D.clippingPlanes,r);if(K9(T,e,r),k0.updateMultisampleRenderTarget(z0),k0.updateRenderTargetMipmap(z0),U0.has("WEBGL_multisampled_render_to_texture")===!1){let K8=!1;for(let i0=0,N8=l.length;i0<N8;i0++){let O8=l[i0],x8=O8.object,j8=O8.geometry,X8=O8.material,r0=O8.group;if(X8.side===E9&&x8.layers.test(r.layers)){let s8=X8.side;X8.side=l9,X8.needsUpdate=!0,M9(x8,e,r,j8,X8,r0),X8.side=s8,X8.needsUpdate=!0,K8=!0}}if(K8===!0)k0.updateMultisampleRenderTarget(z0),k0.updateRenderTargetMipmap(z0)}if(D.setRenderTarget(l0),D.setClearColor(b,p),s0!==void 0)r.viewport=s0;D.toneMapping=m0}function K9(T,l,e){let r=l.isScene===!0?l.overrideMaterial:null;for(let n=0,z0=T.length;n<z0;n++){let j0=T[n],l0=j0.object,m0=j0.geometry,s0=r===null?j0.material:r,K8=j0.group;if(l0.layers.test(e.layers))M9(l0,l,e,m0,s0,K8)}}function M9(T,l,e,r,n,z0){if(T.onBeforeRender(D,l,e,r,n,z0),T.modelViewMatrix.multiplyMatrices(e.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),n.onBeforeRender(D,l,e,r,T,z0),n.transparent===!0&&n.side===E9&&n.forceSinglePass===!1)n.side=l9,n.needsUpdate=!0,D.renderBufferDirect(e,l,r,n,T,z0),n.side=C6,n.needsUpdate=!0,D.renderBufferDirect(e,l,r,n,T,z0),n.side=E9;else D.renderBufferDirect(e,l,r,n,T,z0);T.onAfterRender(D,l,e,r,n,z0)}function M6(T,l,e){if(l.isScene!==!0)l=L0;let r=M0.get(T),n=V.state.lights,z0=V.state.shadowsArray,j0=n.state.version,l0=J0.getParameters(T,n.state,z0,l,e),m0=J0.getProgramCacheKey(l0),s0=r.programs;if(r.environment=T.isMeshStandardMaterial?l.environment:null,r.fog=l.fog,r.envMap=(T.isMeshStandardMaterial?P:f).get(T.envMap||r.environment),r.envMapRotation=r.environment!==null&&T.envMap===null?l.environmentRotation:T.envMapRotation,s0===void 0)T.addEventListener("dispose",v0),s0=new Map,r.programs=s0;let K8=s0.get(m0);if(K8!==void 0){if(r.currentProgram===K8&&r.lightsStateVersion===j0)return u9(T,l0),K8}else l0.uniforms=J0.getUniforms(T),T.onBeforeCompile(l0,D),K8=J0.acquireProgram(l0,m0),s0.set(m0,K8),r.uniforms=l0.uniforms;let i0=r.uniforms;if(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)i0.clippingPlanes=o0.uniform;if(u9(T,l0),r.needsLights=T9(T),r.lightsStateVersion=j0,r.needsLights)i0.ambientLightColor.value=n.state.ambient,i0.lightProbe.value=n.state.probe,i0.directionalLights.value=n.state.directional,i0.directionalLightShadows.value=n.state.directionalShadow,i0.spotLights.value=n.state.spot,i0.spotLightShadows.value=n.state.spotShadow,i0.rectAreaLights.value=n.state.rectArea,i0.ltc_1.value=n.state.rectAreaLTC1,i0.ltc_2.value=n.state.rectAreaLTC2,i0.pointLights.value=n.state.point,i0.pointLightShadows.value=n.state.pointShadow,i0.hemisphereLights.value=n.state.hemi,i0.directionalShadowMap.value=n.state.directionalShadowMap,i0.directionalShadowMatrix.value=n.state.directionalShadowMatrix,i0.spotShadowMap.value=n.state.spotShadowMap,i0.spotLightMatrix.value=n.state.spotLightMatrix,i0.spotLightMap.value=n.state.spotLightMap,i0.pointShadowMap.value=n.state.pointShadowMap,i0.pointShadowMatrix.value=n.state.pointShadowMatrix;return r.currentProgram=K8,r.uniformsList=null,K8}function X6(T){if(T.uniformsList===null){let l=T.currentProgram.getUniforms();T.uniformsList=gQ.seqWithValue(l.seq,T.uniforms)}return T.uniformsList}function u9(T,l){let e=M0.get(T);e.outputColorSpace=l.outputColorSpace,e.batching=l.batching,e.batchingColor=l.batchingColor,e.instancing=l.instancing,e.instancingColor=l.instancingColor,e.instancingMorph=l.instancingMorph,e.skinning=l.skinning,e.morphTargets=l.morphTargets,e.morphNormals=l.morphNormals,e.morphColors=l.morphColors,e.morphTargetsCount=l.morphTargetsCount,e.numClippingPlanes=l.numClippingPlanes,e.numIntersection=l.numClipIntersection,e.vertexAlphas=l.vertexAlphas,e.vertexTangents=l.vertexTangents,e.toneMapping=l.toneMapping}function c6(T,l,e,r,n){if(l.isScene!==!0)l=L0;k0.resetTextureUnits();let z0=l.fog,j0=r.isMeshStandardMaterial?l.environment:null,l0=I===null?D.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:iJ,m0=(r.isMeshStandardMaterial?P:f).get(r.envMap||j0),s0=r.vertexColors===!0&&!!e.attributes.color&&e.attributes.color.itemSize===4,K8=!!e.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),i0=!!e.morphAttributes.position,N8=!!e.morphAttributes.normal,O8=!!e.morphAttributes.color,x8=FJ;if(r.toneMapped){if(I===null||I.isXRRenderTarget===!0)x8=D.toneMapping}let j8=e.morphAttributes.position||e.morphAttributes.normal||e.morphAttributes.color,X8=j8!==void 0?j8.length:0,r0=M0.get(r),s8=V.state.lights;if(K0===!0){if(B0===!0||T!==z){let D8=T===z&&r.id===C;o0.setState(r,T,D8)}}let G8=!1;if(r.version===r0.__version){if(r0.needsLights&&r0.lightsStateVersion!==s8.state.version)G8=!0;else if(r0.outputColorSpace!==l0)G8=!0;else if(n.isBatchedMesh&&r0.batching===!1)G8=!0;else if(!n.isBatchedMesh&&r0.batching===!0)G8=!0;else if(n.isBatchedMesh&&r0.batchingColor===!0&&n.colorTexture===null)G8=!0;else if(n.isBatchedMesh&&r0.batchingColor===!1&&n.colorTexture!==null)G8=!0;else if(n.isInstancedMesh&&r0.instancing===!1)G8=!0;else if(!n.isInstancedMesh&&r0.instancing===!0)G8=!0;else if(n.isSkinnedMesh&&r0.skinning===!1)G8=!0;else if(!n.isSkinnedMesh&&r0.skinning===!0)G8=!0;else if(n.isInstancedMesh&&r0.instancingColor===!0&&n.instanceColor===null)G8=!0;else if(n.isInstancedMesh&&r0.instancingColor===!1&&n.instanceColor!==null)G8=!0;else if(n.isInstancedMesh&&r0.instancingMorph===!0&&n.morphTexture===null)G8=!0;else if(n.isInstancedMesh&&r0.instancingMorph===!1&&n.morphTexture!==null)G8=!0;else if(r0.envMap!==m0)G8=!0;else if(r.fog===!0&&r0.fog!==z0)G8=!0;else if(r0.numClippingPlanes!==void 0&&(r0.numClippingPlanes!==o0.numPlanes||r0.numIntersection!==o0.numIntersection))G8=!0;else if(r0.vertexAlphas!==s0)G8=!0;else if(r0.vertexTangents!==K8)G8=!0;else if(r0.morphTargets!==i0)G8=!0;else if(r0.morphNormals!==N8)G8=!0;else if(r0.morphColors!==O8)G8=!0;else if(r0.toneMapping!==x8)G8=!0;else if(r0.morphTargetsCount!==X8)G8=!0}else G8=!0,r0.__version=r.version;let N9=r0.currentProgram;if(G8===!0)N9=M6(r,l,n);let j9=!1,F9=!1,W6=!1,V0=N9.getUniforms(),Z8=r0.uniforms;if(q0.useProgram(N9.program))j9=!0,F9=!0,W6=!0;if(r.id!==C)C=r.id,F9=!0;if(j9||z!==T){if(q0.buffers.depth.getReversed())H0.copy(T.projectionMatrix),Aq(H0),Cq(H0),V0.setValue(y,"projectionMatrix",H0);else V0.setValue(y,"projectionMatrix",T.projectionMatrix);V0.setValue(y,"viewMatrix",T.matrixWorldInverse);let B8=V0.map.cameraPosition;if(B8!==void 0)B8.setValue(y,D0.setFromMatrixPosition(T.matrixWorld));if(S0.logarithmicDepthBuffer)V0.setValue(y,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2));if(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)V0.setValue(y,"isOrthographic",T.isOrthographicCamera===!0);if(z!==T)z=T,F9=!0,W6=!0}if(n.isSkinnedMesh){V0.setOptional(y,n,"bindMatrix"),V0.setOptional(y,n,"bindMatrixInverse");let D8=n.skeleton;if(D8){if(D8.boneTexture===null)D8.computeBoneTexture();V0.setValue(y,"boneTexture",D8.boneTexture,k0)}}if(n.isBatchedMesh){if(V0.setOptional(y,n,"batchingTexture"),V0.setValue(y,"batchingTexture",n._matricesTexture,k0),V0.setOptional(y,n,"batchingIdTexture"),V0.setValue(y,"batchingIdTexture",n._indirectTexture,k0),V0.setOptional(y,n,"batchingColorTexture"),n._colorsTexture!==null)V0.setValue(y,"batchingColorTexture",n._colorsTexture,k0)}let a8=e.morphAttributes;if(a8.position!==void 0||a8.normal!==void 0||a8.color!==void 0)e0.update(n,e,N9);if(F9||r0.receiveShadow!==n.receiveShadow)r0.receiveShadow=n.receiveShadow,V0.setValue(y,"receiveShadow",n.receiveShadow);if(r.isMeshGouraudMaterial&&r.envMap!==null)Z8.envMap.value=m0,Z8.flipEnvMap.value=m0.isCubeTexture&&m0.isRenderTargetTexture===!1?-1:1;if(r.isMeshStandardMaterial&&r.envMap===null&&l.environment!==null)Z8.envMapIntensity.value=l.environmentIntensity;if(F9){if(V0.setValue(y,"toneMappingExposure",D.toneMappingExposure),r0.needsLights)n6(Z8,W6);if(z0&&r.fog===!0)c0.refreshFogUniforms(Z8,z0);c0.refreshMaterialUniforms(Z8,r,i,d,V.state.transmissionRenderTarget[T.id]),gQ.upload(y,X6(r0),Z8,k0)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0)gQ.upload(y,X6(r0),Z8,k0),r.uniformsNeedUpdate=!1;if(r.isSpriteMaterial)V0.setValue(y,"center",n.center);if(V0.setValue(y,"modelViewMatrix",n.modelViewMatrix),V0.setValue(y,"normalMatrix",n.normalMatrix),V0.setValue(y,"modelMatrix",n.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let D8=r.uniformsGroups;for(let B8=0,r8=D8.length;B8<r8;B8++){let A0=D8[B8];T8.update(A0,N9),T8.bind(A0,N9)}}return N9}function n6(T,l){T.ambientLightColor.needsUpdate=l,T.lightProbe.needsUpdate=l,T.directionalLights.needsUpdate=l,T.directionalLightShadows.needsUpdate=l,T.pointLights.needsUpdate=l,T.pointLightShadows.needsUpdate=l,T.spotLights.needsUpdate=l,T.spotLightShadows.needsUpdate=l,T.rectAreaLights.needsUpdate=l,T.hemisphereLights.needsUpdate=l}function T9(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,l,e){M0.get(T.texture).__webglTexture=l,M0.get(T.depthTexture).__webglTexture=e;let r=M0.get(T);if(r.__hasExternalTextures=!0,r.__autoAllocateDepthBuffer=e===void 0,!r.__autoAllocateDepthBuffer){if(U0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),r.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(T,l){let e=M0.get(T);e.__webglFramebuffer=l,e.__useDefaultFramebuffer=l===void 0};let HJ=y.createFramebuffer();this.setRenderTarget=function(T,l=0,e=0){I=T,B=l,L=e;let r=!0,n=null,z0=!1,j0=!1;if(T){let m0=M0.get(T);if(m0.__useDefaultFramebuffer!==void 0)q0.bindFramebuffer(y.FRAMEBUFFER,null),r=!1;else if(m0.__webglFramebuffer===void 0)k0.setupRenderTarget(T);else if(m0.__hasExternalTextures)k0.rebindTextures(T,M0.get(T.texture).__webglTexture,M0.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let i0=T.depthTexture;if(m0.__boundDepthTexture!==i0){if(i0!==null&&M0.has(i0)&&(T.width!==i0.image.width||T.height!==i0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k0.setupDepthRenderbuffer(T)}}let s0=T.texture;if(s0.isData3DTexture||s0.isDataArrayTexture||s0.isCompressedArrayTexture)j0=!0;let K8=M0.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget){if(Array.isArray(K8[l]))n=K8[l][e];else n=K8[l];z0=!0}else if(T.samples>0&&k0.useMultisampledRTT(T)===!1)n=M0.get(T).__webglMultisampledFramebuffer;else if(Array.isArray(K8))n=K8[e];else n=K8;_.copy(T.viewport),S.copy(T.scissor),x=T.scissorTest}else _.copy(W0).multiplyScalar(i).floor(),S.copy(G0).multiplyScalar(i).floor(),x=C0;if(e!==0)n=HJ;if(q0.bindFramebuffer(y.FRAMEBUFFER,n)&&r)q0.drawBuffers(T,n);if(q0.viewport(_),q0.scissor(S),q0.setScissorTest(x),z0){let m0=M0.get(T.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+l,m0.__webglTexture,e)}else if(j0){let m0=M0.get(T.texture),s0=l;y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,m0.__webglTexture,e,s0)}else if(T!==null&&e!==0){let m0=M0.get(T.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,m0.__webglTexture,e)}C=-1},this.readRenderTargetPixels=function(T,l,e,r,n,z0,j0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let l0=M0.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&j0!==void 0)l0=l0[j0];if(l0){q0.bindFramebuffer(y.FRAMEBUFFER,l0);try{let m0=T.texture,s0=m0.format,K8=m0.type;if(!S0.textureFormatReadable(s0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!S0.textureTypeReadable(K8)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(l>=0&&l<=T.width-r&&(e>=0&&e<=T.height-n))y.readPixels(l,e,r,n,$8.convert(s0),$8.convert(K8),z0)}finally{let m0=I!==null?M0.get(I).__webglFramebuffer:null;q0.bindFramebuffer(y.FRAMEBUFFER,m0)}}},this.readRenderTargetPixelsAsync=async function(T,l,e,r,n,z0,j0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let l0=M0.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&j0!==void 0)l0=l0[j0];if(l0){let m0=T.texture,s0=m0.format,K8=m0.type;if(!S0.textureFormatReadable(s0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!S0.textureTypeReadable(K8))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(l>=0&&l<=T.width-r&&(e>=0&&e<=T.height-n)){q0.bindFramebuffer(y.FRAMEBUFFER,l0);let i0=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,i0),y.bufferData(y.PIXEL_PACK_BUFFER,z0.byteLength,y.STREAM_READ),y.readPixels(l,e,r,n,$8.convert(s0),$8.convert(K8),0);let N8=I!==null?M0.get(I).__webglFramebuffer:null;q0.bindFramebuffer(y.FRAMEBUFFER,N8);let O8=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await Pq(y,O8,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,i0),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,z0),y.deleteBuffer(i0),y.deleteSync(O8),z0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,l=null,e=0){if(T.isTexture!==!0)rJ("WebGLRenderer: copyFramebufferToTexture function signature has changed."),l=arguments[0]||null,T=arguments[1];let r=Math.pow(2,-e),n=Math.floor(T.image.width*r),z0=Math.floor(T.image.height*r),j0=l!==null?l.x:0,l0=l!==null?l.y:0;k0.setTexture2D(T,0),y.copyTexSubImage2D(y.TEXTURE_2D,e,0,0,j0,l0,n,z0),q0.unbindTexture()};let j6=y.createFramebuffer(),s6=y.createFramebuffer();if(this.copyTextureToTexture=function(T,l,e=null,r=null,n=0,z0=null){if(T.isTexture!==!0)rJ("WebGLRenderer: copyTextureToTexture function signature has changed."),r=arguments[0]||null,T=arguments[1],l=arguments[2],z0=arguments[3]||0,e=null;if(z0===null)if(n!==0)rJ("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),z0=n,n=0;else z0=0;let j0,l0,m0,s0,K8,i0,N8,O8,x8,j8=T.isCompressedTexture?T.mipmaps[z0]:T.image;if(e!==null)j0=e.max.x-e.min.x,l0=e.max.y-e.min.y,m0=e.isBox3?e.max.z-e.min.z:1,s0=e.min.x,K8=e.min.y,i0=e.isBox3?e.min.z:0;else{let a8=Math.pow(2,-n);if(j0=Math.floor(j8.width*a8),l0=Math.floor(j8.height*a8),T.isDataArrayTexture)m0=j8.depth;else if(T.isData3DTexture)m0=Math.floor(j8.depth*a8);else m0=1;s0=0,K8=0,i0=0}if(r!==null)N8=r.x,O8=r.y,x8=r.z;else N8=0,O8=0,x8=0;let X8=$8.convert(l.format),r0=$8.convert(l.type),s8;if(l.isData3DTexture)k0.setTexture3D(l,0),s8=y.TEXTURE_3D;else if(l.isDataArrayTexture||l.isCompressedArrayTexture)k0.setTexture2DArray(l,0),s8=y.TEXTURE_2D_ARRAY;else k0.setTexture2D(l,0),s8=y.TEXTURE_2D;y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,l.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,l.unpackAlignment);let G8=y.getParameter(y.UNPACK_ROW_LENGTH),N9=y.getParameter(y.UNPACK_IMAGE_HEIGHT),j9=y.getParameter(y.UNPACK_SKIP_PIXELS),F9=y.getParameter(y.UNPACK_SKIP_ROWS),W6=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,j8.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,j8.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,s0),y.pixelStorei(y.UNPACK_SKIP_ROWS,K8),y.pixelStorei(y.UNPACK_SKIP_IMAGES,i0);let V0=T.isDataArrayTexture||T.isData3DTexture,Z8=l.isDataArrayTexture||l.isData3DTexture;if(T.isDepthTexture){let a8=M0.get(T),D8=M0.get(l),B8=M0.get(a8.__renderTarget),r8=M0.get(D8.__renderTarget);q0.bindFramebuffer(y.READ_FRAMEBUFFER,B8.__webglFramebuffer),q0.bindFramebuffer(y.DRAW_FRAMEBUFFER,r8.__webglFramebuffer);for(let A0=0;A0<m0;A0++){if(V0)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,M0.get(T).__webglTexture,n,i0+A0),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,M0.get(l).__webglTexture,z0,x8+A0);y.blitFramebuffer(s0,K8,j0,l0,N8,O8,j0,l0,y.DEPTH_BUFFER_BIT,y.NEAREST)}q0.bindFramebuffer(y.READ_FRAMEBUFFER,null),q0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(n!==0||T.isRenderTargetTexture||M0.has(T)){let a8=M0.get(T),D8=M0.get(l);q0.bindFramebuffer(y.READ_FRAMEBUFFER,j6),q0.bindFramebuffer(y.DRAW_FRAMEBUFFER,s6);for(let B8=0;B8<m0;B8++){if(V0)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,a8.__webglTexture,n,i0+B8);else y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,a8.__webglTexture,n);if(Z8)y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,D8.__webglTexture,z0,x8+B8);else y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,D8.__webglTexture,z0);if(n!==0)y.blitFramebuffer(s0,K8,j0,l0,N8,O8,j0,l0,y.COLOR_BUFFER_BIT,y.NEAREST);else if(Z8)y.copyTexSubImage3D(s8,z0,N8,O8,x8+B8,s0,K8,j0,l0);else y.copyTexSubImage2D(s8,z0,N8,O8,s0,K8,j0,l0)}q0.bindFramebuffer(y.READ_FRAMEBUFFER,null),q0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(Z8)if(T.isDataTexture||T.isData3DTexture)y.texSubImage3D(s8,z0,N8,O8,x8,j0,l0,m0,X8,r0,j8.data);else if(l.isCompressedArrayTexture)y.compressedTexSubImage3D(s8,z0,N8,O8,x8,j0,l0,m0,X8,j8.data);else y.texSubImage3D(s8,z0,N8,O8,x8,j0,l0,m0,X8,r0,j8);else if(T.isDataTexture)y.texSubImage2D(y.TEXTURE_2D,z0,N8,O8,j0,l0,X8,r0,j8.data);else if(T.isCompressedTexture)y.compressedTexSubImage2D(y.TEXTURE_2D,z0,N8,O8,j8.width,j8.height,X8,j8.data);else y.texSubImage2D(y.TEXTURE_2D,z0,N8,O8,j0,l0,X8,r0,j8);if(y.pixelStorei(y.UNPACK_ROW_LENGTH,G8),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,N9),y.pixelStorei(y.UNPACK_SKIP_PIXELS,j9),y.pixelStorei(y.UNPACK_SKIP_ROWS,F9),y.pixelStorei(y.UNPACK_SKIP_IMAGES,W6),z0===0&&l.generateMipmaps)y.generateMipmap(s8);q0.unbindTexture()},this.copyTextureToTexture3D=function(T,l,e=null,r=null,n=0){if(T.isTexture!==!0)rJ("WebGLRenderer: copyTextureToTexture3D function signature has changed."),e=arguments[0]||null,r=arguments[1]||null,T=arguments[2],l=arguments[3],n=arguments[4]||0;return rJ('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,l,e,r,n)},this.initRenderTarget=function(T){if(M0.get(T).__webglFramebuffer===void 0)k0.setupRenderTarget(T)},this.initTexture=function(T){if(T.isCubeTexture)k0.setTextureCube(T,0);else if(T.isData3DTexture)k0.setTexture3D(T,0);else if(T.isDataArrayTexture||T.isCompressedArrayTexture)k0.setTexture2DArray(T,0);else k0.setTexture2D(T,0);q0.unbindTexture()},this.resetState=function(){B=0,L=0,I=null,q0.reset(),J8.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Iq}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorspace=P8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=P8._getUnpackColorSpace()}}var k1={type:"change"},AZ={type:"start"},L1={type:"end"},EK=new TQ,_1=new P6,wO=Math.cos(70*V8.DEG2RAD),P9=new j,Q6=2*Math.PI,u8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},PZ=0.000001;class CZ extends ZK{constructor(J,Q=null){super(J,Q);if(this.state=u8.NONE,this.enabled=!0,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:CJ.ROTATE,MIDDLE:CJ.DOLLY,RIGHT:CJ.PAN},this.touches={ONE:wJ.ROTATE,TWO:wJ.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new n9,this._lastTargetPosition=new j,this._quat=new n9().setFromUnitVectors(J.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bQ,this._sphericalDelta=new bQ,this._scale=1,this._panOffset=new j,this._rotateStart=new P0,this._rotateEnd=new P0,this._rotateDelta=new P0,this._panStart=new P0,this._panEnd=new P0,this._panDelta=new P0,this._dollyStart=new P0,this._dollyEnd=new P0,this._dollyDelta=new P0,this._dollyDirection=new j,this._mouse=new P0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=jO.bind(this),this._onPointerDown=TO.bind(this),this._onPointerUp=SO.bind(this),this._onContextMenu=gO.bind(this),this._onMouseWheel=fO.bind(this),this._onKeyDown=xO.bind(this),this._onTouchStart=bO.bind(this),this._onTouchMove=hO.bind(this),this._onMouseDown=yO.bind(this),this._onMouseMove=vO.bind(this),this._interceptControlDown=pO.bind(this),this._interceptControlUp=uO.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(k1),this.update(),this.state=u8.NONE}update(J=null){let Q=this.object.position;if(P9.copy(Q).sub(this.target),P9.applyQuaternion(this._quat),this._spherical.setFromVector3(P9),this.autoRotate&&this.state===u8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,K=this.maxAzimuthAngle;if(isFinite($)&&isFinite(K)){if($<-Math.PI)$+=Q6;else if($>Math.PI)$-=Q6;if(K<-Math.PI)K+=Q6;else if(K>Math.PI)K-=Q6;if($<=K)this._spherical.theta=Math.max($,Math.min(K,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+K)/2?Math.max($,this._spherical.theta):Math.min(K,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let U=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Z=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),U=Z!=this._spherical.radius}if(P9.setFromSpherical(this._spherical),P9.applyQuaternion(this._quatInverse),Q.copy(this.target).add(P9),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Z=null;if(this.object.isPerspectiveCamera){let q=P9.length();Z=this._clampDistance(q*this._scale);let Y=q-Z;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),U=!!Y}else if(this.object.isOrthographicCamera){let q=new j(this._mouse.x,this._mouse.y,0);q.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),U=Y!==this.object.zoom;let X=new j(this._mouse.x,this._mouse.y,0);X.unproject(this.object),this.object.position.sub(X).add(q),this.object.updateMatrixWorld(),Z=P9.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Z!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Z).add(this.object.position);else if(EK.origin.copy(this.object.position),EK.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(EK.direction))<wO)this.object.lookAt(this.target);else _1.setFromNormalAndCoplanarPoint(this.object.up,this.target),EK.intersectPlane(_1,this.target)}else if(this.object.isOrthographicCamera){let Z=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Z!==this.object.zoom)this.object.updateProjectionMatrix(),U=!0}if(this._scale=1,this._performCursorZoom=!1,U||this._lastPosition.distanceToSquared(this.object.position)>PZ||8*(1-this._lastQuaternion.dot(this.object.quaternion))>PZ||this._lastTargetPosition.distanceToSquared(this.target)>PZ)return this.dispatchEvent(k1),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return Q6/60*this.autoRotateSpeed*J;else return Q6/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){P9.setFromMatrixColumn(Q,0),P9.multiplyScalar(-J),this._panOffset.add(P9)}_panUp(J,Q){if(this.screenSpacePanning===!0)P9.setFromMatrixColumn(Q,1);else P9.setFromMatrixColumn(Q,0),P9.crossVectors(this.object.up,P9);P9.multiplyScalar(J),this._panOffset.add(P9)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let K=this.object.position;P9.copy(K).sub(this.target);let U=P9.length();U*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*U/$.clientHeight,this.object.matrix),this._panUp(2*Q*U/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),K=J-$.left,U=Q-$.top,Z=$.width,q=$.height;this._mouse.x=K/Z*2-1,this._mouse.y=-(U/q)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientX),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(Q6*this._rotateDelta.x/Q.clientHeight),this._rotateUp(Q6*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(Q6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-Q6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(Q6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-Q6*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._rotateStart.set($,K)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._panStart.set($,K)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,K=J.pageY-Q.y,U=Math.sqrt($*$+K*K);this._dollyStart.set(0,U)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),K=0.5*(J.pageX+$.x),U=0.5*(J.pageY+$.y);this._rotateEnd.set(K,U)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(Q6*this._rotateDelta.x/Q.clientHeight),this._rotateUp(Q6*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._panEnd.set($,K)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,K=J.pageY-Q.y,U=Math.sqrt($*$+K*K);this._dollyEnd.set(0,U),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Z=(J.pageX+Q.x)*0.5,q=(J.pageY+Q.y)*0.5;this._updateZoomParameters(Z,q)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new P0,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function TO(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J)}function jO(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function SO(J){switch(this._removePointer(J),this._pointers.length){case 0:this.domElement.releasePointerCapture(J.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(L1),this.state=u8.NONE;break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function yO(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case CJ.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=u8.DOLLY;break;case CJ.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=u8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=u8.ROTATE}break;case CJ.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=u8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=u8.PAN}break;default:this.state=u8.NONE}if(this.state!==u8.NONE)this.dispatchEvent(AZ)}function vO(J){switch(this.state){case u8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case u8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case u8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function fO(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==u8.NONE)return;J.preventDefault(),this.dispatchEvent(AZ),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(L1)}function xO(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function bO(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case wJ.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(J),this.state=u8.TOUCH_ROTATE;break;case wJ.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(J),this.state=u8.TOUCH_PAN;break;default:this.state=u8.NONE}break;case 2:switch(this.touches.TWO){case wJ.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=u8.TOUCH_DOLLY_PAN;break;case wJ.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=u8.TOUCH_DOLLY_ROTATE;break;default:this.state=u8.NONE}break;default:this.state=u8.NONE}if(this.state!==u8.NONE)this.dispatchEvent(AZ)}function hO(J){switch(this._trackPointer(J),this.state){case u8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case u8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case u8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case u8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=u8.NONE}}function gO(J){if(this.enabled===!1)return;J.preventDefault()}function pO(J){if(J.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function uO(J){if(J.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class wZ extends Q7{constructor(){super();let J=new u;J.deleteAttribute("uv");let Q=new g0({side:l9}),$=new g0,K=new p6(16777215,900,28,2);K.position.set(0.418,16.199,0.3),this.add(K);let U=new w(J,Q);U.position.set(-0.757,13.219,0.717),U.scale.set(31.713,28.305,28.591),this.add(U);let Z=new w(J,$);Z.position.set(-10.906,2.009,1.846),Z.rotation.set(0,-0.195,0),Z.scale.set(2.328,7.905,4.651),this.add(Z);let q=new w(J,$);q.position.set(-5.607,-0.754,-0.758),q.rotation.set(0,0.994,0),q.scale.set(1.97,1.534,3.955),this.add(q);let Y=new w(J,$);Y.position.set(6.167,0.857,7.803),Y.rotation.set(0,0.561,0),Y.scale.set(3.927,6.285,3.687),this.add(Y);let X=new w(J,$);X.position.set(-2.017,0.018,6.124),X.rotation.set(0,0.333,0),X.scale.set(2.002,4.566,2.064),this.add(X);let N=new w(J,$);N.position.set(2.291,-0.756,-2.621),N.rotation.set(0,-0.286,0),N.scale.set(1.546,1.552,1.496),this.add(N);let W=new w(J,$);W.position.set(-2.193,-0.369,-5.547),W.rotation.set(0,0.516,0),W.scale.set(3.875,3.487,2.986),this.add(W);let F=new w(J,s7(50));F.position.set(-16.116,14.37,8.208),F.scale.set(0.1,2.428,2.739),this.add(F);let E=new w(J,s7(50));E.position.set(-16.109,18.021,-8.207),E.scale.set(0.1,2.425,2.751),this.add(E);let O=new w(J,s7(17));O.position.set(14.904,12.198,-1.832),O.scale.set(0.15,4.265,6.331),this.add(O);let R=new w(J,s7(43));R.position.set(-0.462,8.89,14.52),R.scale.set(4.38,5.441,0.088),this.add(R);let G=new w(J,s7(20));G.position.set(3.235,11.486,-12.541),G.scale.set(2.5,2,0.1),this.add(G);let V=new w(J,s7(100));V.position.set(0,20,0),V.scale.set(1,0.1,1),this.add(V)}dispose(){let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function s7(J){let Q=new b9;return Q.color.setScalar(J),Q}class TZ extends $K{constructor(J){super(J);this.type=x6}parse(J){let Z=function(I,C){switch(I){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(C||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(C||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(C||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(C||""))}},W=function(I,C,z){C=!C?1024:C;let S=I.pos,x=-1,b=0,p="",g=String.fromCharCode.apply(null,new Uint16Array(I.subarray(S,S+128)));while(0>(x=g.indexOf(`
`))&&b<C&&S<I.byteLength)p+=g,b+=g.length,S+=128,g+=String.fromCharCode.apply(null,new Uint16Array(I.subarray(S,S+128)));if(-1<x){if(z!==!1)I.pos+=b+x+1;return p+g.slice(0,x)}return!1},F=function(I){let C=/^#\?(\S+)/,z=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,_=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,S=/^\s*FORMAT=(\S+)\s*$/,x=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,b={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},p,g;if(I.pos>=I.byteLength||!(p=W(I)))Z(1,"no header found");if(!(g=p.match(C)))Z(3,"bad initial token");b.valid|=1,b.programtype=g[1],b.string+=p+`
`;while(!0){if(p=W(I),p===!1)break;if(b.string+=p+`
`,p.charAt(0)==="#"){b.comments+=p+`
`;continue}if(g=p.match(z))b.gamma=parseFloat(g[1]);if(g=p.match(_))b.exposure=parseFloat(g[1]);if(g=p.match(S))b.valid|=2,b.format=g[1];if(g=p.match(x))b.valid|=4,b.height=parseInt(g[1],10),b.width=parseInt(g[2],10);if(b.valid&2&&b.valid&4)break}if(!(b.valid&2))Z(3,"missing format specifier");if(!(b.valid&4))Z(3,"missing image size specifier");return b},E=function(I,C,z){let _=C;if(_<8||_>32767||(I[0]!==2||I[1]!==2||I[2]&128))return new Uint8Array(I);if(_!==(I[2]<<8|I[3]))Z(3,"wrong scanline width");let S=new Uint8Array(4*C*z);if(!S.length)Z(4,"unable to allocate buffer space");let x=0,b=0,p=4*_,g=new Uint8Array(4),d=new Uint8Array(p),i=z;while(i>0&&b<I.byteLength){if(b+4>I.byteLength)Z(1);if(g[0]=I[b++],g[1]=I[b++],g[2]=I[b++],g[3]=I[b++],g[0]!=2||g[1]!=2||(g[2]<<8|g[3])!=_)Z(3,"bad rgbe scanline format");let s=0,X0;while(s<p&&b<I.byteLength){X0=I[b++];let G0=X0>128;if(G0)X0-=128;if(X0===0||s+X0>p)Z(3,"bad scanline data");if(G0){let C0=I[b++];for(let o=0;o<X0;o++)d[s++]=C0}else d.set(I.subarray(b,b+X0),s),s+=X0,b+=X0}let W0=_;for(let G0=0;G0<W0;G0++){let C0=0;S[x]=d[G0+C0],C0+=_,S[x+1]=d[G0+C0],C0+=_,S[x+2]=d[G0+C0],C0+=_,S[x+3]=d[G0+C0],x+=4}i--}return S},O=function(I,C,z,_){let S=I[C+3],x=Math.pow(2,S-128)/255;z[_+0]=I[C+0]*x,z[_+1]=I[C+1]*x,z[_+2]=I[C+2]*x,z[_+3]=1},R=function(I,C,z,_){let S=I[C+3],x=Math.pow(2,S-128)/255;z[_+0]=x7.toHalfFloat(Math.min(I[C+0]*x,65504)),z[_+1]=x7.toHalfFloat(Math.min(I[C+1]*x,65504)),z[_+2]=x7.toHalfFloat(Math.min(I[C+2]*x,65504)),z[_+3]=x7.toHalfFloat(1)},G=new Uint8Array(J);G.pos=0;let V=F(G),H=V.width,k=V.height,D=E(G.subarray(G.pos),H,k),M,B,L;switch(this.type){case D6:L=D.length/4;let I=new Float32Array(L*4);for(let z=0;z<L;z++)O(D,z*4,I,z*4);M=I,B=D6;break;case x6:L=D.length/4;let C=new Uint16Array(L*4);for(let z=0;z<L;z++)R(D,z*4,C,z*4);M=C,B=x6;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:H,height:k,data:M,header:V.string,gamma:V.gamma,exposure:V.exposure,type:B}}setDataType(J){return this.type=J,this}load(J,Q,$,K){function U(Z,q){switch(Z.type){case D6:case x6:Z.colorSpace=iJ,Z.minFilter=f6,Z.magFilter=f6,Z.generateMipmaps=!1,Z.flipY=!0;break}if(Q)Q(Z,q)}return super.load(J,U,$,K)}}var I1=new j,mO=new n9,B1=new j;class jZ extends Y9{constructor(J=document.createElement("div")){super();this.isCSS3DObject=!0,this.element=J,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(Q){if(Q.element instanceof Q.element.ownerDocument.defaultView.Element&&Q.element.parentNode!==null)Q.element.remove()})})}copy(J,Q){return super.copy(J,Q),this.element=J.element.cloneNode(!0),this}}var m6=new v8,dO=new v8;class SZ{constructor(J={}){let Q=this,$,K,U,Z,q={camera:{style:""},objects:new WeakMap},Y=J.element!==void 0?J.element:document.createElement("div");Y.style.overflow="hidden",this.domElement=Y;let X=document.createElement("div");X.style.transformOrigin="0 0",X.style.pointerEvents="none",Y.appendChild(X);let N=document.createElement("div");N.style.transformStyle="preserve-3d",X.appendChild(N),this.getSize=function(){return{width:$,height:K}},this.render=function(G,V){let H=V.projectionMatrix.elements[5]*Z;if(V.view&&V.view.enabled)X.style.transform=`translate( ${-V.view.offsetX*($/V.view.width)}px, ${-V.view.offsetY*(K/V.view.height)}px )`,X.style.transform+=`scale( ${V.view.fullWidth/V.view.width}, ${V.view.fullHeight/V.view.height} )`;else X.style.transform="";if(G.matrixWorldAutoUpdate===!0)G.updateMatrixWorld();if(V.parent===null&&V.matrixWorldAutoUpdate===!0)V.updateMatrixWorld();let k,D;if(V.isOrthographicCamera)k=-(V.right+V.left)/2,D=(V.top+V.bottom)/2;let M=V.view&&V.view.enabled?V.view.height/V.view.fullHeight:1,B=V.isOrthographicCamera?`scale( ${M} )scale(`+H+")translate("+W(k)+"px,"+W(D)+"px)"+F(V.matrixWorldInverse):`scale( ${M} )translateZ(`+H+"px)"+F(V.matrixWorldInverse),I=(V.isPerspectiveCamera?"perspective("+H+"px) ":"")+B+"translate("+U+"px,"+Z+"px)";if(q.camera.style!==I)N.style.transform=I,q.camera.style=I;R(G,G,V,B)},this.setSize=function(G,V){$=G,K=V,U=$/2,Z=K/2,Y.style.width=G+"px",Y.style.height=V+"px",X.style.width=G+"px",X.style.height=V+"px",N.style.width=G+"px",N.style.height=V+"px"};function W(G){return Math.abs(G)<0.0000000001?0:G}function F(G){let V=G.elements;return"matrix3d("+W(V[0])+","+W(-V[1])+","+W(V[2])+","+W(V[3])+","+W(V[4])+","+W(-V[5])+","+W(V[6])+","+W(V[7])+","+W(V[8])+","+W(-V[9])+","+W(V[10])+","+W(V[11])+","+W(V[12])+","+W(-V[13])+","+W(V[14])+","+W(V[15])+")"}function E(G){let V=G.elements;return"translate(-50%,-50%)"+("matrix3d("+W(V[0])+","+W(V[1])+","+W(V[2])+","+W(V[3])+","+W(-V[4])+","+W(-V[5])+","+W(-V[6])+","+W(-V[7])+","+W(V[8])+","+W(V[9])+","+W(V[10])+","+W(V[11])+","+W(V[12])+","+W(V[13])+","+W(V[14])+","+W(V[15])+")")}function O(G){if(G.isCSS3DObject)G.element.style.display="none";for(let V=0,H=G.children.length;V<H;V++)O(G.children[V])}function R(G,V,H,k){if(G.visible===!1){O(G);return}if(G.isCSS3DObject){let D=G.layers.test(H.layers)===!0,M=G.element;if(M.style.display=D===!0?"":"none",D===!0){G.onBeforeRender(Q,V,H);let B;if(G.isCSS3DSprite){if(m6.copy(H.matrixWorldInverse),m6.transpose(),G.rotation2D!==0)m6.multiply(dO.makeRotationZ(G.rotation2D));G.matrixWorld.decompose(I1,mO,B1),m6.setPosition(I1),m6.scale(B1),m6.elements[3]=0,m6.elements[7]=0,m6.elements[11]=0,m6.elements[15]=1,B=E(m6)}else B=E(G.matrixWorld);let L=q.objects.get(G);if(L===void 0||L.style!==B){M.style.transform=B;let I={style:B};q.objects.set(G,I)}if(M.parentNode!==N)N.appendChild(M);G.onAfterRender(Q,V,H)}}for(let D=0,M=G.children.length;D<M;D++)R(G.children[D],V,H,k)}}}function FK(J,Q,$=!0){let{halfL:K,halfW:U,wallThick:Z=0.2,audHeight:q,bsHeight:Y=q,prosceniumX:X=-1/0,centerY:N=q*0.5}=Q,W=J.x<X?Y:q,F=J.x>=-K-0.04&&J.x<=K+0.04,E=J.z>=-U-0.04&&J.z<=U+0.04,O=J.y>=-0.25&&J.y<=W+0.04,R=F&&E&&O,G=J.x,V=J.y-N,H=J.z,k=Math.hypot(G,H),D=Math.max(0.001,k),M=G/D,B=H/D;if(!$)return{inside:R,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!0,nx:R?0:M,nz:R?0:B,enabled:!1};if(R)return{inside:!0,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!0,nx:0,nz:0,enabled:!0};let L=Math.atan2(V,D),I=0.375,C=0.46,z=1.18,_=J.x>=-K-Z&&J.x<=K+Z&&J.z>=-U-Z&&J.z<=U+Z&&J.y>W,S=_||J.y>Y+0.35&&L>C;if(_||L>z)return{inside:!1,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!1,nx:M,nz:B,enabled:!0};let x=J.x>K+0.04&&M>I,b=J.x<-K-0.04&&M<-I,p=J.z>U+0.04&&B>I,g=J.z<-U-0.04&&B<-I;if(!x&&!b&&!p&&!g){if(J.z>U+0.04)p=!0;else if(J.z<-U-0.04)g=!0;else if(J.x>K+0.04)x=!0;else if(J.x<-K-0.04)b=!0}return{inside:!1,posX:!x,negX:!b,posZ:!p,negZ:!g,roof:!S,nx:M,nz:B,enabled:!0}}function uQ(J,Q){let $=new f0,K=new w(new a0(0.12,0.118,0.125,18),J.darkMetal);K.rotation.x=Math.PI/2,K.position.set(0,0,0),K.castShadow=!0,$.add(K);for(let X=0;X<12;X++){let N=X*Math.PI*2/12,W=new w(new u(0.012,0.016,0.11),J.darkMetal);W.position.set(Math.cos(N)*0.122,Math.sin(N)*0.122,-0.004),W.rotation.z=N,$.add(W)}let U=new w(new a0(0.116,0.095,0.04,16),J.darkMetal);U.rotation.x=Math.PI/2,U.position.set(0,0,-0.08),U.castShadow=!0,$.add(U);let Z=new L8(0.078,0.04);for(let X of[-1,1]){let N=new w(Z,J.freeColorBadge);N.position.set(X*0.128,0.018,0.004),N.rotation.y=X>0?Math.PI/2:-Math.PI/2,$.add(N)}let q=new w(new z6(0.116,0.01,8,22),J.darkMetal);q.position.set(0,0,0.062),$.add(q);let Y=new w(new g6(0.11,20),Q);return Y.position.set(0,0,0.065),$.add(Y),$}function OK(J,Q,$,K,U){let Z=Math.max(0,Q)+Math.max(0,U),q=Math.max(0,$)+Math.max(0,U)*0.985,Y=Math.max(0,K)+Math.max(0,U)*0.95,X=Math.max(Z,q,Y);if(X<=0.0001)return J.setRGB(0,0,0,J6),0;let N=X>1?1/X:1;return J.setRGB(Z*N,q*N,Y*N,J6),Math.min(1.45,Math.min(1,X)+Math.max(0,X-1)*0.22)}var SJ=[{k:2700,r:1,g:0.72,b:0.44},{k:3200,r:1,g:0.8,b:0.57},{k:4500,r:1,g:0.93,b:0.84},{k:5600,r:0.99,g:0.99,b:1},{k:6500,r:0.84,g:0.92,b:1}];function P1(J,Q){let $=Math.max(2700,Math.min(6500,Number.isFinite(J)?J:4500)),K=SJ[0],U=SJ[SJ.length-1];for(let W=0;W<SJ.length-1;W++)if($>=SJ[W].k&&$<=SJ[W+1].k){K=SJ[W],U=SJ[W+1];break}let Z=Math.max(1,U.k-K.k),q=($-K.k)/Z,Y=K.r+(U.r-K.r)*q,X=K.g+(U.g-K.g)*q,N=K.b+(U.b-K.b)*q;return Q.setRGB(Y,X,N,J6),Q}function C1(J,Q=!1){let $=J[0].index!==null,K=new Set(Object.keys(J[0].attributes)),U=new Set(Object.keys(J[0].morphAttributes)),Z={},q={},Y=J[0].morphTargetsRelative,X=new R9,N=0;for(let W=0;W<J.length;++W){let F=J[W],E=0;if($!==(F.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+W+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let O in F.attributes){if(!K.has(O))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+W+'. All geometries must have compatible attributes; make sure "'+O+'" attribute exists among all geometries, or in none of them.'),null;if(Z[O]===void 0)Z[O]=[];Z[O].push(F.attributes[O]),E++}if(E!==K.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+W+". Make sure all geometries have the same number of attributes."),null;if(Y!==F.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+W+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let O in F.morphAttributes){if(!U.has(O))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+W+".  .morphAttributes must be consistent throughout all geometries."),null;if(q[O]===void 0)q[O]=[];q[O].push(F.morphAttributes[O])}if(Q){let O;if($)O=F.index.count;else if(F.attributes.position!==void 0)O=F.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+W+". The geometry must have either an index or a position attribute"),null;X.addGroup(N,O,W),N+=O}}if($){let W=0,F=[];for(let E=0;E<J.length;++E){let O=J[E].index;for(let R=0;R<O.count;++R)F.push(O.getX(R)+W);W+=J[E].attributes.position.count}X.setIndex(F)}for(let W in Z){let F=A1(Z[W]);if(!F)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+W+" attribute."),null;X.setAttribute(W,F)}for(let W in q){let F=q[W][0].length;if(F===0)break;X.morphAttributes=X.morphAttributes||{},X.morphAttributes[W]=[];for(let E=0;E<F;++E){let O=[];for(let G=0;G<q[W].length;++G)O.push(q[W][G][E]);let R=A1(O);if(!R)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+W+" morphAttribute."),null;X.morphAttributes[W].push(R)}}return X}function A1(J){let Q,$,K,U=-1,Z=0;for(let N=0;N<J.length;++N){let W=J[N];if(Q===void 0)Q=W.array.constructor;if(Q!==W.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=W.itemSize;if($!==W.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(K===void 0)K=W.normalized;if(K!==W.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(U===-1)U=W.gpuType;if(U!==W.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;Z+=W.count*$}let q=new Q(Z),Y=new x9(q,$,K),X=0;for(let N=0;N<J.length;++N){let W=J[N];if(W.isInterleavedBufferAttribute){let F=X/$;for(let E=0,O=W.count;E<O;E++)for(let R=0;R<$;R++){let G=W.getComponent(E,R);Y.setComponent(E+F,R,G)}}else q.set(W.array,X);X+=W.count*$}if(U!==void 0)Y.gpuType=U;return Y}function $6(J,Q=[]){J.updateMatrixWorld(!0);let $=J.matrixWorld.clone().invert(),K=new Set;for(let W of Q){if(!W)continue;W.traverse((F)=>K.add(F))}let U=new Map;J.traverse((W)=>{if(!W.isMesh||K.has(W))return;if(Array.isArray(W.material))return;if(W.matrixWorld.determinant()<0)return;let F=`${W.material.uuid}|${W.castShadow?1:0}|${W.receiveShadow?1:0}`,E=U.get(F);if(!E)E={material:W.material,castShadow:W.castShadow,receiveShadow:W.receiveShadow,meshes:[]},U.set(F,E);E.meshes.push(W)});let Z=new f0;Z.name="MergedStaticGeometry",J.add(Z);let q=new Set,Y=new v8;for(let W of U.values()){if(W.meshes.length<2)continue;let F=[],E=!0;for(let G of W.meshes){if(!G.geometry||!G.geometry.attributes?.position){E=!1;break}let V=G.geometry.index?G.geometry.toNonIndexed():G.geometry.clone();if(!V.attributes.normal)V.computeVertexNormals();if(!V.attributes.uv)V.setAttribute("uv",new M8(new Float32Array(V.attributes.position.count*2),2));for(let H of Object.keys(V.attributes))if(H!=="position"&&H!=="normal"&&H!=="uv")V.deleteAttribute(H);V.morphAttributes={},Y.multiplyMatrices($,G.matrixWorld),V.applyMatrix4(Y),F.push(V)}if(!E||F.length<2){for(let G of F)G.dispose();continue}let O=C1(F,!1);for(let G of F)G.dispose();if(!O)continue;let R=new w(O,W.material);R.castShadow=W.castShadow,R.receiveShadow=W.receiveShadow,Z.add(R);for(let G of W.meshes)G.parent?.remove(G),q.add(G.geometry)}let X=new Set;J.traverse((W)=>{if(W.isMesh&&W.geometry)X.add(W.geometry)});for(let W of q)if(!X.has(W))W.dispose();function N(W){if(!W.children||W.children.length===0)return;for(let F=W.children.length-1;F>=0;F--){let E=W.children[F];if(N(E),E.isGroup&&E!==Z&&!K.has(E)&&E.children.length===0)W.remove(E)}}N(J),J.updateMatrixWorld(!0),J.traverse((W)=>{if(W.isMesh||W.isGroup)W.matrixAutoUpdate=!1})}var lO=["map","bumpMap","roughnessMap","normalMap","emissiveMap","alphaMap"];function VK(J){if(!J)return;let Q=new Set,$=new Set,K=new Set;J.traverse((U)=>{if(U.geometry)Q.add(U.geometry);if(U.material){let Z=Array.isArray(U.material)?U.material:[U.material];for(let q of Z){if(!q)continue;$.add(q);for(let Y of lO)if(q[Y]&&typeof q[Y].dispose==="function")K.add(q[Y])}}if(U.isLight&&U.shadow&&U.shadow.map)U.shadow.map.dispose(),U.shadow.map=null}),J.parent?.remove(J);for(let U of K)U.dispose();for(let U of $)U.dispose();for(let U of Q)U.dispose()}function s9(J=1337){let Q=J>>>0;return()=>{return Q=1664525*Q+1013904223>>>0,Q/4294967296}}function f8(J,Q=1,$=1,K=!0){let U=new yQ(J);if(U.wrapS=BQ,U.wrapT=BQ,U.repeat.set(Q,$),U.anisotropy=8,K)U.colorSpace=J6;return U.needsUpdate=!0,U}function w1(){let $=document.createElement("canvas");$.width=1024,$.height=512;let K=$.getContext("2d"),U=document.createElement("canvas");U.width=1024,U.height=512;let Z=U.getContext("2d"),q=s9(4021),Y=K.createLinearGradient(0,0,1024,512);Y.addColorStop(0,"#9c5227"),Y.addColorStop(0.28,"#be6b35"),Y.addColorStop(0.55,"#8e451e"),Y.addColorStop(0.82,"#c57239"),Y.addColorStop(1,"#984d23"),K.fillStyle=Y,K.fillRect(0,0,1024,512),Z.fillStyle="#4c4c4c",Z.fillRect(0,0,1024,512);for(let X=0;X<4;X++){let N=X*512/4,W=128,F=(q()-0.5)*26;K.fillStyle=F>0?`rgba(255,180,105,${F/255})`:`rgba(38,14,4,${-F/255})`,K.fillRect(0,N,1024,128)}for(let X=0;X<512;X+=2){let N=0.005+q()*0.004,W=2+q()*6,F=q()*Math.PI*2,E=q()>0.42,O=0.05+q()*0.16;K.strokeStyle=E?`rgba(42, 16, 6, ${O})`:`rgba(240, 158, 86, ${O*0.85})`,K.lineWidth=1+q()*2.2,K.beginPath();for(let R=0;R<=1024;R+=24){let G=X+Math.sin(R*N+F)*W;if(R===0)K.moveTo(R,G);else K.lineTo(R,G)}K.stroke(),Z.strokeStyle=E?"rgba(95,95,95,0.22)":"rgba(55,55,55,0.18)",Z.lineWidth=1.5,Z.beginPath();for(let R=0;R<=1024;R+=32){let G=X+Math.sin(R*N+F)*W;if(R===0)Z.moveTo(R,G);else Z.lineTo(R,G)}Z.stroke()}for(let X=0;X<7;X++){let N=80+q()*864,W=40+q()*432,F=18+q()*34,E=7+q()*13,O=K.createRadialGradient(N,W,1,N,W,F);O.addColorStop(0,"rgba(34, 12, 4, 0.72)"),O.addColorStop(0.55,"rgba(66, 26, 9, 0.35)"),O.addColorStop(1,"rgba(66, 26, 9, 0)"),K.save(),K.translate(N,W),K.scale(1,E/F),K.fillStyle=O,K.beginPath(),K.arc(0,0,F,0,Math.PI*2),K.fill(),K.restore()}return{map:f8($,1,1,!0),roughnessMap:f8(U,1,1,!1)}}function HK(){let $=document.createElement("canvas");$.width=512,$.height=512;let K=$.getContext("2d"),U=s9(8842),Z=K.createLinearGradient(0,0,512,512);Z.addColorStop(0,"#c8b6a2"),Z.addColorStop(0.5,"#d5c4b0"),Z.addColorStop(1,"#bda893"),K.fillStyle=Z,K.fillRect(0,0,512,512);for(let X=0;X<240;X++){let N=U()*512,W=0.04+U()*0.1;K.strokeStyle=U()>0.45?`rgba(115, 92, 70, ${W})`:`rgba(248, 238, 224, ${W})`,K.lineWidth=0.8+U()*2.5,K.beginPath(),K.moveTo(0,N),K.bezierCurveTo(168.96,N+(U()-0.5)*14,337.92,N+(U()-0.5)*14,512,N+(U()-0.5)*6),K.stroke()}let q=K.getImageData(0,0,512,512),Y=q.data;for(let X=0;X<2800;X++){let N=Math.floor(U()*511),W=Math.floor(U()*511),F=U()>0.5,E=F?255:95,O=F?248:78,R=F?238:62,G=F?0.05:0.06,V=1-G;for(let H=0;H<2;H++)for(let k=0;k<2;k++){let D=((W+H)*512+(N+k))*4;Y[D]=Y[D]*V+E*G,Y[D+1]=Y[D+1]*V+O*G,Y[D+2]=Y[D+2]*V+R*G}}return K.putImageData(q,0,0),{map:f8($,2,2,!0)}}function T1(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let U=K.getContext("2d"),Z=s9(5190);$.fillStyle="#365140",$.fillRect(0,0,512,512);for(let W=0;W<60;W++){let F=Z()*512,E=Z()*512,O=36+Z()*90,R=$.createRadialGradient(F,E,2,F,E,O),G=Z()>0.45;R.addColorStop(0,G?"rgba(94, 128, 104, 0.14)":"rgba(20, 34, 26, 0.16)"),R.addColorStop(1,"rgba(42, 64, 51, 0)"),$.fillStyle=R,$.beginPath(),$.arc(F,E,O,0,Math.PI*2),$.fill()}U.fillStyle="#808080",U.fillRect(0,0,512,512);let q=$.getImageData(0,0,512,512),Y=U.getImageData(0,0,512,512),X=q.data,N=Y.data;for(let W=0;W<24000;W++){let F=Math.floor(Z()*511),E=Math.floor(Z()*511),O=Z(),R=O>0.52,G=R?116:16,V=R?148:28,H=R?126:20,k=R?0.12:0.16,D=1-k,M=Math.floor(95+O*75);for(let B=0;B<2;B++)for(let L=0;L<2;L++){let I=((E+B)*512+(F+L))*4;X[I]=X[I]*D+G*k,X[I+1]=X[I+1]*D+V*k,X[I+2]=X[I+2]*D+H*k,N[I]=M,N[I+1]=M,N[I+2]=M}}return $.putImageData(q,0,0),U.putImageData(Y,0,0),{map:f8(Q,4,3,!0),bumpMap:f8(K,6,4,!1)}}function j1(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=s9(7712);$.fillStyle="#151916",$.fillRect(0,0,512,512);for(let q=0;q<90;q++){let Y=K()*512,X=K()*512,N=45+K()*120,W=K(),F=W<0.42?"rgba(38, 46, 36, 0.19)":W<0.72?"rgba(48, 36, 28, 0.16)":"rgba(8, 11, 9, 0.24)";for(let E of[-512,0,512])for(let O of[-512,0,512]){let R=Y+E,G=X+O;if(R+N<0||R-N>512||G+N<0||G-N>512)continue;let V=$.createRadialGradient(R,G,4,R,G,N);V.addColorStop(0,F),V.addColorStop(1,"rgba(20, 24, 20, 0)"),$.fillStyle=V,$.beginPath(),$.arc(R,G,N,0,Math.PI*2),$.fill()}}let U=$.getImageData(0,0,512,512),Z=U.data;for(let q=0;q<14000;q++){let Y=Math.floor(K()*511),X=Math.floor(K()*511),N=K()>0.5,W=N?255:0,F=N?255:0,E=N?245:0,O=N?0.022:0.05,R=1-O;for(let G=0;G<2;G++)for(let V=0;V<2;V++){let H=((X+G)*512+(Y+V))*4;Z[H]=Z[H]*R+W*O,Z[H+1]=Z[H+1]*R+F*O,Z[H+2]=Z[H+2]*R+E*O}}return $.putImageData(U,0,0),f8(Q,1,1,!0)}function S1(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d");$.fillStyle="#1a1c1d",$.fillRect(0,0,256,256);let K=8;for(let U=0;U<256;U+=K){let Z=U/K%2===0?0:K/2;for(let q=0;q<256;q+=K)$.fillStyle="#070809",$.beginPath(),$.arc(q+Z,U,2.3,0,Math.PI*2),$.fill()}return f8(Q,3,2,!0)}function y1(){let Q=document.createElement("canvas");Q.width=1024,Q.height=1024;let $=Q.getContext("2d"),K=s9(9921),U=$.createRadialGradient(512,512,40,512,512,512);U.addColorStop(0,"#222526"),U.addColorStop(0.45,"#151718"),U.addColorStop(0.85,"#0d0e10"),U.addColorStop(1,"#090a0b"),$.fillStyle=U,$.fillRect(0,0,1024,1024);for(let Z=0;Z<90;Z++){let q=K()*1024,Y=K()*1024,X=40+K()*140,N=$.createRadialGradient(q,Y,2,q,Y,X);N.addColorStop(0,K()>0.5?"rgba(54, 58, 56, 0.08)":"rgba(6, 7, 8, 0.12)"),N.addColorStop(1,"rgba(18, 20, 21, 0)"),$.fillStyle=N,$.beginPath(),$.arc(q,Y,X,0,Math.PI*2),$.fill()}return f8(Q,1,1,!0)}function v1(){let $=document.createElement("canvas");$.width=512,$.height=256;let K=$.getContext("2d");K.fillStyle="#141618",K.fillRect(0,0,512,256),K.strokeStyle="rgba(255,255,255,0.03)",K.lineWidth=1;for(let U=0;U<512;U+=8)K.beginPath(),K.moveTo(U,0),K.lineTo(U,256),K.stroke();for(let U=0;U<256;U+=8)K.beginPath(),K.moveTo(0,U),K.lineTo(512,U),K.stroke();return K.fillStyle="rgba(210, 214, 218, 0.55)",K.font="bold 20px sans-serif",K.textAlign="center",K.fillText("STUDIO PRO",256,222),K.fillStyle="rgba(180, 184, 188, 0.35)",K.font="11px sans-serif",K.fillText("SOFTBOX 90×60",256,238),f8($,1,1,!0)}function GK(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),K=128,U=128;$.fillStyle="#111315",$.fillRect(0,0,256,256);let Z=$.createRadialGradient(K,U,104.96,K,U,125.44);Z.addColorStop(0,"#181a1d"),Z.addColorStop(0.7,"#262a2e"),Z.addColorStop(1,"#0c0d0e"),$.fillStyle=Z,$.beginPath(),$.arc(K,U,125.44,0,Math.PI*2),$.fill(),$.fillStyle="#121417",$.beginPath(),$.arc(K,U,112.64,0,Math.PI*2),$.fill();let q=[{x:K,y:U,tint:"rgba(255, 253, 247, 0.96)"}],Y=["rgba(255, 252, 244, 0.95)","rgba(248, 250, 255, 0.95)","rgba(255, 253, 247, 0.96)"];for(let X=0;X<6;X++){let N=X*Math.PI*2/6;q.push({x:K+Math.cos(N)*44,y:U+Math.sin(N)*44,tint:Y[X%Y.length]})}for(let X=0;X<11;X++){let N=X*Math.PI*2/11+0.14;q.push({x:K+Math.cos(N)*84,y:U+Math.sin(N)*84,tint:X%3===0?"rgba(255, 252, 244, 0.95)":"rgba(248, 250, 255, 0.95)"})}for(let X of q){$.fillStyle="#9aa0a6",$.beginPath(),$.arc(X.x,X.y,17,0,Math.PI*2),$.fill(),$.fillStyle="#242629",$.beginPath(),$.arc(X.x,X.y,15,0,Math.PI*2),$.fill();let N=$.createRadialGradient(X.x,X.y,1.5,X.x,X.y,14.5);N.addColorStop(0,"#ffffff"),N.addColorStop(0.32,X.tint),N.addColorStop(0.72,"rgba(148, 150, 154, 0.85)"),N.addColorStop(1,"#242629"),$.fillStyle=N,$.beginPath(),$.arc(X.x,X.y,14.2,0,Math.PI*2),$.fill(),$.strokeStyle="rgba(255, 255, 255, 0.52)",$.lineWidth=1,$.beginPath(),$.arc(X.x,X.y,8.5,0,Math.PI*2),$.stroke()}$.fillStyle="#4f5458";for(let X=0;X<4;X++){let N=Math.PI/4+X*Math.PI/2;$.beginPath(),$.arc(K+Math.cos(N)*104,U+Math.sin(N)*104,3,0,Math.PI*2),$.fill()}return f8(Q,1,1,!0)}function DK(){let $=document.createElement("canvas");$.width=128,$.height=64;let K=$.getContext("2d");K.fillStyle="#f2f4f7",K.fillRect(0,0,128,64);let U=28,Z=32;K.fillStyle="#2563c9";for(let q=0;q<8;q++){let Y=q*Math.PI/4;K.save(),K.translate(U+Math.cos(Y)*11,Z+Math.sin(Y)*11),K.rotate(Y),K.fillRect(-3,-2.5,6,5),K.restore()}return K.beginPath(),K.arc(U,Z,10,0,Math.PI*2),K.fill(),K.fillStyle="#f2f4f7",K.beginPath(),K.arc(U,Z,5,0,Math.PI*2),K.fill(),K.fillStyle="#181a1d",K.font="bold 15px sans-serif",K.textBaseline="middle",K.fillText("Free",48,22),K.font="bold 18px sans-serif",K.fillText("COLOR",48,42),f8($,1,1,!0)}function f1(){let $=document.createElement("canvas");$.width=1024,$.height=576;let K=$.getContext("2d"),U=K.createLinearGradient(0,0,0,576);U.addColorStop(0,"#0a1526"),U.addColorStop(0.55,"#132844"),U.addColorStop(0.84,"#1f3b5c"),U.addColorStop(1,"#2b323b"),K.fillStyle=U,K.fillRect(0,0,1024,576);let Z=K.createRadialGradient(512,357.12,24,512,357.12,471.04);Z.addColorStop(0,"rgba(130, 178, 224, 0.34)"),Z.addColorStop(0.55,"rgba(72, 122, 176, 0.16)"),Z.addColorStop(1,"rgba(10, 21, 38, 0)"),K.fillStyle=Z,K.fillRect(0,0,1024,576);let q=K.createRadialGradient(512,552.96,12,512,552.96,389.12);q.addColorStop(0,"rgba(232, 168, 108, 0.32)"),q.addColorStop(0.5,"rgba(200, 130, 76, 0.1)"),q.addColorStop(1,"rgba(200, 130, 76, 0)"),K.fillStyle=q,K.fillRect(0,0,1024,576),K.fillStyle="rgba(0, 0, 0, 0.14)";for(let F=0;F<576;F+=6)K.fillRect(0,F,1024,1.5);K.fillStyle="rgba(0, 0, 0, 0.08)";for(let F=0;F<1024;F+=6)K.fillRect(F,0,1,576);let Y=8,X=5;K.strokeStyle="rgba(6, 10, 16, 0.42)",K.lineWidth=2;for(let F=1;F<Y;F++){let E=Math.round(F*1024/Y);K.beginPath(),K.moveTo(E,0),K.lineTo(E,576),K.stroke()}for(let F=1;F<X;F++){let E=Math.round(F*576/X);K.beginPath(),K.moveTo(0,E),K.lineTo(1024,E),K.stroke()}let N=K.createRadialGradient(512,288,184.32,512,288,634.88);N.addColorStop(0,"rgba(0, 0, 0, 0)"),N.addColorStop(1,"rgba(4, 8, 14, 0.45)"),K.fillStyle=N,K.fillRect(0,0,1024,576);let W=f8($,1,1,!0);return W.wrapS=c9,W.wrapT=c9,W}function x1(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let U=K.getContext("2d"),Z=s9(91427);$.fillStyle="#8b867e",$.fillRect(0,0,512,512),U.fillStyle="#808080",U.fillRect(0,0,512,512);for(let W=0;W<64;W++){let F=Z()*512,E=Z()*512,O=36+Z()*96,R=Z(),G=R<0.36?"rgba(156, 150, 141, 0.14)":R<0.72?"rgba(120, 115, 107, 0.14)":"rgba(163, 157, 147, 0.12)";for(let V of[-512,0,512])for(let H of[-512,0,512]){let k=F+V,D=E+H;if(k+O<0||k-O>512||D+O<0||D-O>512)continue;let M=$.createRadialGradient(k,D,4,k,D,O);M.addColorStop(0,G),M.addColorStop(1,"rgba(139, 134, 126, 0)"),$.fillStyle=M,$.beginPath(),$.arc(k,D,O,0,Math.PI*2),$.fill()}}let q=$.getImageData(0,0,512,512),Y=U.getImageData(0,0,512,512),X=q.data,N=Y.data;for(let W=0;W<512;W++){let F=W%4===0?-5:W%2===0?3:0;for(let E=0;E<512;E++){let O=(W*512+E)*4,R=E%3===0?-4:2,V=(Z()-0.5)*18+F+R;X[O]=Math.max(85,Math.min(182,X[O]+V)),X[O+1]=Math.max(82,Math.min(176,X[O+1]+V*0.98)),X[O+2]=Math.max(76,Math.min(168,X[O+2]+V*0.94));let H=Math.max(60,Math.min(200,Math.round(128+V*2.2)));N[O]=H,N[O+1]=H,N[O+2]=H}}return $.putImageData(q,0,0),U.putImageData(Y,0,0),{map:f8(Q,5,4,!0),bumpMap:f8(K,8,6,!1)}}function b1(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let U=K.getContext("2d"),Z=s9(73519);$.fillStyle="#67452a",$.fillRect(0,0,512,512),U.fillStyle="#888888",U.fillRect(0,0,512,512);let q=12,Y=512/q;for(let X=0;X<q;X++){let N=X*Y,W=(Z()-0.5)*34,F=Math.max(82,Math.min(128,Math.round(103+W))),E=Math.max(52,Math.min(90,Math.round(69+W*0.72))),O=Math.max(28,Math.min(60,Math.round(42+W*0.52)));$.fillStyle=`rgb(${F},${E},${O})`,$.fillRect(N,0,Y-1.2,512);let R=Math.round(126+(Z()-0.5)*20);U.fillStyle=`rgb(${R},${R},${R})`,U.fillRect(N,0,Y-1.2,512);for(let V=0;V<16;V++){let H=N+2+Z()*(Y-5),k=Z()>0.42,D=k?0.12+Z()*0.16:0.08+Z()*0.12;$.strokeStyle=k?`rgba(34, 19, 10, ${D})`:`rgba(164, 118, 72, ${D})`,$.lineWidth=0.7+Z()*1.6;let M=(Z()-0.5)*7,B=(Z()-0.5)*7,L=H+(Z()-0.5)*3;$.beginPath(),$.moveTo(H,0),$.bezierCurveTo(H+M,174.08,H+B,348.16,L,512),$.stroke(),U.strokeStyle=k?"rgba(92, 92, 92, 0.38)":"rgba(154, 154, 154, 0.25)",U.lineWidth=0.8+Z()*1.1,U.beginPath(),U.moveTo(H,0),U.bezierCurveTo(H+M,174.08,H+B,348.16,L,512),U.stroke()}let G=Math.floor((X*0.37+Z()*0.25)%1*512);$.fillStyle="rgba(24, 14, 8, 0.62)",$.fillRect(N,G,Y,1.3),U.fillStyle="#383838",U.fillRect(N,G,Y,1.5),$.fillStyle="rgba(24, 14, 8, 0.65)",$.fillRect(N+Y-1.2,0,1.2,512),U.fillStyle="#303030",U.fillRect(N+Y-1.2,0,1.4,512)}return{map:f8(Q,3,3,!0),bumpMap:f8(K,3,3,!1)}}function h1(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=s9(82163);$.fillStyle="#54361f",$.fillRect(0,0,512,512);let U=8,Z=512/U;for(let q=0;q<U;q++){let Y=q*Z,X=(K()-0.5)*20,N=Math.max(66,Math.min(104,Math.round(84+X))),W=Math.max(42,Math.min(72,Math.round(54+X*0.72))),F=Math.max(22,Math.min(44,Math.round(31+X*0.5)));$.fillStyle=`rgb(${N},${W},${F})`,$.fillRect(Y,0,Z,512);for(let E=0;E<18;E++){let O=Y+K()*Z,R=K()>0.44,G=0.08+K()*0.14;$.strokeStyle=R?`rgba(26, 15, 8, ${G})`:`rgba(138, 96, 58, ${G*0.85})`,$.lineWidth=0.8+K()*1.6,$.beginPath(),$.moveTo(O,0),$.bezierCurveTo(O+(K()-0.5)*6,168.96,O+(K()-0.5)*6,343.04,O+(K()-0.5)*3,512),$.stroke()}$.fillStyle="rgba(22, 12, 6, 0.25)",$.fillRect(Y+Z-1,0,1,512)}return f8(Q,2,1,!0)}function g1(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),K=s9(92319);$.fillStyle="#2d3138",$.fillRect(0,0,256,256);for(let U=0;U<256;U+=2){let Z=(K()-0.5)*6,q=U%4===0?5:-4,Y=Math.round(45+q+Z),X=Math.round(49+q+Z),N=Math.round(56+q+Z);$.fillStyle=`rgb(${Y},${X},${N})`,$.fillRect(0,U,256,1.5)}for(let U=0;U<256;U+=6){let Z=0.04+K()*0.05;$.fillStyle=K()>0.5?`rgba(255,255,255,${Z})`:`rgba(0,0,0,${Z*1.3})`,$.fillRect(U,0,1,256)}return f8(Q,2,4,!0)}function p1(){let $=document.createElement("canvas");$.width=1024,$.height=576;let K=$.getContext("2d"),U=K.createRadialGradient(512,288,40,512,288,634.88);U.addColorStop(0,"#181e28"),U.addColorStop(1,"#0f1319"),K.fillStyle=U,K.fillRect(0,0,1024,576);let Z=8,q=5;K.strokeStyle="rgba(255, 255, 255, 0.055)",K.lineWidth=1.5;for(let Y=1;Y<Z;Y++){let X=Y*1024/Z;K.beginPath(),K.moveTo(X,0),K.lineTo(X,576),K.stroke()}for(let Y=1;Y<q;Y++){let X=Y*576/q;K.beginPath(),K.moveTo(0,X),K.lineTo(1024,X),K.stroke()}return K.strokeStyle="rgba(214, 152, 92, 0.55)",K.lineWidth=2.5,K.strokeRect(470,212,84,52),K.fillStyle="rgba(232, 186, 138, 0.85)",K.beginPath(),K.moveTo(502,227),K.lineTo(527,238),K.lineTo(502,249),K.closePath(),K.fill(),K.fillStyle="rgba(235, 232, 226, 0.88)",K.font='600 28px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif',K.textAlign="center",K.textBaseline="middle",K.fillText("LED 16:9 · Вставьте ссылку YouTube",512,306),K.fillStyle="rgba(167, 161, 150, 0.65)",K.font='400 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif',K.fillText("Управление в панели справа",512,342),f8($,1,1,!0)}function u1(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let U=K.getContext("2d"),Z=s9(91207);$.fillStyle="#4b5c34",$.fillRect(0,0,512,512),U.fillStyle="#808080",U.fillRect(0,0,512,512);let q=[[62,77,44,0.24],[90,103,60,0.22],[72,86,48,0.2],[82,78,52,0.14]];for(let F=0;F<85;F++){let E=Z()*512,O=Z()*512,R=28+Z()*88,[G,V,H,k]=q[Math.floor(Z()*q.length)];for(let D of[-512,0,512])for(let M of[-512,0,512]){let B=E+D,L=O+M;if(B<-R||B>512+R||L<-R||L>512+R)continue;let I=$.createRadialGradient(B,L,4,B,L,R);I.addColorStop(0,`rgba(${G},${V},${H},${k})`),I.addColorStop(1,`rgba(${G},${V},${H},0)`),$.fillStyle=I,$.beginPath(),$.arc(B,L,R,0,Math.PI*2),$.fill()}}let Y=$.getImageData(0,0,512,512),X=U.getImageData(0,0,512,512),N=Y.data,W=X.data;for(let F=0;F<24000;F++){let E=Math.floor(Z()*511),O=Math.floor(Z()*511),R=Z()>0.48,G=R?116:44,V=R?132:52,H=R?74:28,k=0.08+Z()*0.12,D=1-k,M=Math.floor(R?140+Z()*85:55+Z()*65),B=(O*512+E)*4;N[B]=N[B]*D+G*k,N[B+1]=N[B+1]*D+V*k,N[B+2]=N[B+2]*D+H*k,W[B]=M,W[B+1]=M,W[B+2]=M;let L=B+4;N[L]=N[L]*D+G*k*0.6,N[L+1]=N[L+1]*D+V*k*0.6,N[L+2]=N[L+2]*D+H*k*0.6}return $.putImageData(Y,0,0),U.putImageData(X,0,0),{map:f8(Q,26,26,!0),bumpMap:f8(K,26,26,!1)}}function m1(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let U=K.getContext("2d"),Z=s9(73411);$.fillStyle="#a8a49b",$.fillRect(0,0,512,512),U.fillStyle="#929292",U.fillRect(0,0,512,512);let q=4,Y=4,X=512/q,N=512/Y,W=3;for(let G=0;G<Y;G++){let V=G%2===1?X*0.5:0;for(let H=-1;H<=q;H++){let k=H*X+V,D=G*N,M=(Z()-0.5)*18,B=Math.round(168+M),L=Math.round(164+M*0.96),I=Math.round(155+M*0.92);$.fillStyle=`rgb(${B},${L},${I})`,$.fillRect(k+W*0.5,D+W*0.5,X-W,N-W);let C=Math.round(146+(Z()-0.5)*18);U.fillStyle=`rgb(${C},${C},${C})`,U.fillRect(k+W*0.5,D+W*0.5,X-W,N-W)}}$.fillStyle="rgba(72, 68, 62, 0.52)",U.fillStyle="#2e2e2e";for(let G=0;G<Y;G++){let V=G*N;$.fillRect(0,V-1,512,2.5),U.fillRect(0,V-1,512,3);let H=G%2===1?X*0.5:0;for(let k=0;k<=q;k++){let D=(k*X+H)%512;$.fillRect(D-1,V,2.5,N),U.fillRect(D-1,V,3,N)}}let F=$.getImageData(0,0,512,512),E=U.getImageData(0,0,512,512),O=F.data,R=E.data;for(let G=0;G<16000;G++){let V=Math.floor(Z()*511),H=Math.floor(Z()*511),k=Z()>0.5,D=k?212:98,M=0.06,B=0.94,L=(H*512+V)*4;O[L]=O[L]*0.94+D*0.06,O[L+1]=O[L+1]*0.94+D*0.06,O[L+2]=O[L+2]*0.94+(D-4)*0.06,R[L]=k?168:112,R[L+1]=R[L],R[L+2]=R[L]}return $.putImageData(F,0,0),U.putImageData(E,0,0),{map:f8(Q,7,5,!0),bumpMap:f8(K,7,5,!1)}}function d1(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),K=$.createImageData(256,256),U=K.data,Z=128;for(let Y=0;Y<256;Y++)for(let X=0;X<256;X++){let N=(X+0.5-Z)/Z,W=(Y+0.5-Z)/Z,F=Math.hypot(N,W),E=1;if(F>=0.98)E=0;else if(F>0.48){let G=(F-0.48)/0.5;E=0.5*(1+Math.cos(Math.PI*G))}let O=Math.round(E*255),R=(Y*256+X)*4;U[R]=O,U[R+1]=O,U[R+2]=O,U[R+3]=255}$.putImageData(K,0,0);let q=new yQ(Q);return q.wrapS=c9,q.wrapT=c9,q.needsUpdate=!0,q}function l1(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=s9(61423),U=$.createLinearGradient(0,0,0,512);U.addColorStop(0,"#d8d5ce"),U.addColorStop(0.16,"#f2f0eb"),U.addColorStop(0.62,"#ebe8e1"),U.addColorStop(0.92,"#d5d0c7"),U.addColorStop(1,"#b9b3a8"),$.fillStyle=U,$.fillRect(0,0,512,512);let Z=$.createRadialGradient(256,122.88,14,256,143.36,286.72);Z.addColorStop(0,"rgba(255, 251, 240, 0.34)"),Z.addColorStop(0.55,"rgba(255, 248, 232, 0.10)"),Z.addColorStop(1,"rgba(255, 248, 232, 0.0)"),$.fillStyle=Z,$.fillRect(0,0,512,512);let q=$.createLinearGradient(0,0,112.64,0);q.addColorStop(0,"rgba(54, 48, 42, 0.28)"),q.addColorStop(1,"rgba(54, 48, 42, 0.0)"),$.fillStyle=q,$.fillRect(0,0,112.64,512);let Y=$.createLinearGradient(512,0,399.36,0);Y.addColorStop(0,"rgba(54, 48, 42, 0.28)"),Y.addColorStop(1,"rgba(54, 48, 42, 0.0)"),$.fillStyle=Y,$.fillRect(399.36,0,112.64,512);let X=$.createLinearGradient(0,0,0,71.68);X.addColorStop(0,"rgba(58, 52, 46, 0.24)"),X.addColorStop(1,"rgba(58, 52, 46, 0.0)"),$.fillStyle=X,$.fillRect(0,0,512,71.68);let N=$.getImageData(0,0,512,512),W=N.data;for(let O=0;O<1e4;O++){let R=Math.floor(K()*511),G=Math.floor(K()*511),H=K()>0.5?250:168,k=0.04,D=0.96,M=(G*512+R)*4;W[M]=W[M]*0.96+H*0.04,W[M+1]=W[M+1]*0.96+H*0.04,W[M+2]=W[M+2]*0.96+(H-4)*0.04}$.putImageData(N,0,0);let F=Math.round(20.48);$.fillStyle="#8b857c",$.fillRect(0,512-F,512,F),$.fillStyle="rgba(255, 252, 245, 0.22)",$.fillRect(0,512-F,512,2);let E=f8(Q,1,1,!0);return E.wrapS=c9,E.wrapT=c9,E}function c1(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=s9(62819);$.fillStyle="#a8a196",$.fillRect(0,0,512,512);let U=4,Z=4,q=512/U,Y=512/Z,X=4;for(let O=0;O<Z;O++)for(let R=0;R<U;R++){let G=R*q,V=O*Y,H=(K()-0.5)*18,k=Math.round(203+H),D=Math.round(197+H*0.96),M=Math.round(188+H*0.92);$.fillStyle=`rgb(${k},${D},${M})`,$.fillRect(G+X*0.5,V+X*0.5,q-X,Y-X);let B=$.createLinearGradient(G,V,G+q,V+Y);B.addColorStop(0,"rgba(255, 252, 245, 0.08)"),B.addColorStop(1,"rgba(72, 66, 58, 0.06)"),$.fillStyle=B,$.fillRect(G+X*0.5,V+X*0.5,q-X,Y-X)}for(let O=0;O<4200;O++){let R=K()*512,G=K()*512,V=K()>0.52,H=0.7+K()*1.6;$.fillStyle=V?`rgba(242, 238, 230, ${0.14+K()*0.16})`:`rgba(116, 108, 98, ${0.12+K()*0.16})`,$.fillRect(R,G,H,H)}$.fillStyle="rgba(92, 86, 78, 0.55)";for(let O=1;O<U;O++)$.fillRect(O*q-1.5,0,3,512);for(let O=1;O<Z;O++)$.fillRect(0,O*Y-1.5,512,3);let N=$.createRadialGradient(256,256,18,256,256,266.24);N.addColorStop(0,"rgba(255, 250, 238, 0.24)"),N.addColorStop(1,"rgba(255, 250, 238, 0.0)"),$.fillStyle=N,$.fillRect(0,0,512,512);let W=92.16,F=[$.createLinearGradient(0,0,W,0),$.createLinearGradient(512,0,512-W,0),$.createLinearGradient(0,0,0,W),$.createLinearGradient(0,512,0,512-W)];for(let O of F)O.addColorStop(0,"rgba(42, 38, 32, 0.34)"),O.addColorStop(1,"rgba(42, 38, 32, 0.0)");$.fillStyle=F[0],$.fillRect(0,0,W,512),$.fillStyle=F[1],$.fillRect(512-W,0,W,512),$.fillStyle=F[2],$.fillRect(0,0,512,W),$.fillStyle=F[3],$.fillRect(0,512-W,512,W);let E=f8(Q,1,1,!0);return E.wrapS=c9,E.wrapT=c9,E}function n1(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=s9(63907);$.fillStyle="#eceae4",$.fillRect(0,0,512,512);let U=$.createRadialGradient(256,256,92.16,256,256,368.64);U.addColorStop(0,"rgba(255, 251, 242, 0.34)"),U.addColorStop(0.55,"rgba(232, 228, 220, 0.05)"),U.addColorStop(1,"rgba(92, 86, 78, 0.28)"),$.fillStyle=U,$.fillRect(0,0,512,512);let Z=$.getImageData(0,0,512,512),q=Z.data;for(let X=0;X<6000;X++){let N=Math.floor(K()*511),W=Math.floor(K()*511),E=K()>0.5?250:184,O=0.035,R=0.965,G=(W*512+N)*4;q[G]=q[G]*0.965+E*0.035,q[G+1]=q[G+1]*0.965+E*0.035,q[G+2]=q[G+2]*0.965+(E-2)*0.035}$.putImageData(Z,0,0);let Y=f8(Q,1,1,!0);return Y.wrapS=c9,Y.wrapT=c9,Y}function s1(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),K=document.createElement("canvas");K.width=512,K.height=512;let U=K.getContext("2d"),Z=document.createElement("canvas");Z.width=512,Z.height=512;let q=Z.getContext("2d"),Y=s9(91823);$.fillStyle="#1d2023",$.fillRect(0,0,512,512),U.fillStyle="#808080",U.fillRect(0,0,512,512),q.fillStyle="rgb(224,224,224)",q.fillRect(0,0,512,512);for(let R=0;R<85;R++){let G=Y()*512,V=Y()*512,H=36+Y()*96,k=Y()>0.48,D=k?"rgba(38, 42, 47, 0.22)":"rgba(20, 23, 26, 0.24)",M=k?"rgba(204, 204, 204, 0.16)":"rgba(242, 242, 242, 0.18)";for(let B of[-512,0,512])for(let L of[-512,0,512]){let I=G+B,C=V+L;if(I+H<0||I-H>512||C+H<0||C-H>512)continue;let z=$.createRadialGradient(I,C,2,I,C,H);z.addColorStop(0,D),z.addColorStop(1,"rgba(29, 32, 35, 0)"),$.fillStyle=z,$.beginPath(),$.arc(I,C,H,0,Math.PI*2),$.fill();let _=q.createRadialGradient(I,C,2,I,C,H);_.addColorStop(0,M),_.addColorStop(1,"rgba(224, 224, 224, 0)"),q.fillStyle=_,q.beginPath(),q.arc(I,C,H,0,Math.PI*2),q.fill()}}for(let R=0;R<512;R+=2){let G=Math.sin(R*0.14)*0.35+(Y()-0.5)*0.85,V=G>0;$.fillStyle=V?`rgba(48, 53, 59, ${(0.04+Math.abs(G)*0.08).toFixed(3)})`:`rgba(14, 16, 19, ${(0.05+Math.abs(G)*0.09).toFixed(3)})`,$.fillRect(R,0,1.5,512);let H=Math.round(128+G*28);U.fillStyle=`rgb(${H},${H},${H})`,U.fillRect(R,0,1.5,512)}let X=$.getImageData(0,0,512,512),N=U.getImageData(0,0,512,512),W=q.getImageData(0,0,512,512),F=X.data,E=N.data,O=W.data;for(let R=0;R<512;R++){let G=(R%4===0?1:-0.6)*0.5;for(let V=0;V<512;V++){let H=(R*512+V)*4,k=(V%4===0?1:-0.5)*0.5,D=Math.sin((V+R)*Math.PI*2/8)*0.45,M=(Y()-0.5)*0.9,B=k+G+D*0.65+M*0.45;F[H]=Math.max(12,Math.min(54,F[H]+B*5.2)),F[H+1]=Math.max(14,Math.min(58,F[H+1]+B*5.5)),F[H+2]=Math.max(16,Math.min(62,F[H+2]+B*5.8));let L=Math.max(20,Math.min(240,E[H]+B*34));E[H]=L,E[H+1]=L,E[H+2]=L;let I=Math.max(200,Math.min(245,O[H]-B*14+M*8));O[H]=I,O[H+1]=I,O[H+2]=I}}return $.putImageData(X,0,0),U.putImageData(N,0,0),q.putImageData(W,0,0),{map:f8(Q,6,3,!0),bumpMap:f8(K,6,3,!1),roughnessMap:f8(Z,6,3,!1)}}function i1(){let $=document.createElement("canvas");$.width=1024,$.height=576;let K=$.getContext("2d"),U=K.createRadialGradient(512,276.48,36,512,288,655.36);U.addColorStop(0,"#1a2029"),U.addColorStop(0.65,"#11151b"),U.addColorStop(1,"#090b0f"),K.fillStyle=U,K.fillRect(0,0,1024,576);let Z=K.createRadialGradient(512,241.92,10,512,241.92,220);Z.addColorStop(0,"rgba(214, 152, 92, 0.14)"),Z.addColorStop(1,"rgba(214, 152, 92, 0)"),K.fillStyle=Z,K.fillRect(0,0,1024,576);let q=466,Y=206,X=92,N=58,W=12;K.strokeStyle="rgba(214, 152, 92, 0.72)",K.lineWidth=3,K.beginPath(),K.moveTo(q+W,Y),K.lineTo(q+X-W,Y),K.quadraticCurveTo(q+X,Y,q+X,Y+W),K.lineTo(q+X,Y+N-W),K.quadraticCurveTo(q+X,Y+N,q+X-W,Y+N),K.lineTo(q+W,Y+N),K.quadraticCurveTo(q,Y+N,q,Y+N-W),K.lineTo(q,Y+W),K.quadraticCurveTo(q,Y,q+W,Y),K.closePath(),K.stroke(),K.fillStyle="rgba(232, 186, 138, 0.9)",K.beginPath(),K.moveTo(501,Y+16),K.lineTo(528,Y+N/2),K.lineTo(501,Y+N-16),K.closePath(),K.fill(),K.fillStyle="rgba(240, 236, 230, 0.92)",K.font='600 29px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif',K.textAlign="center",K.textBaseline="middle",K.fillText("ТВ 16:9 · Вставьте ссылку YouTube",512,308),K.fillStyle="rgba(170, 164, 154, 0.72)",K.font='400 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif',K.fillText("Управление в панели справа",512,344);let F=f8($,1,1,!0);return F.wrapS=c9,F.wrapT=c9,F}var R8={length:16.6,width:6.5,height:3.6,eaveHeight:2.26,bevelStartZ:-1.72,wallThick:0.16,plinthHeight:0.24,plinthOverhang:0.22};function cO(J){let Q=new f0;Q.name="WorshipHallDiorama",J.add(Q);let $=w1(),K=HK(),U=T1(),Z=j1(),q=S1(),Y=y1(),X=v1(),N=s1(),W=GK(),F=DK(),E=i1(),O={birch:new g0({map:K.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new g0({map:K.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new g0({color:1447961,roughness:0.88,metalness:0.05}),interiorWall:new g0({map:Z,color:16777215,roughness:0.92,metalness:0.02}),ceilingDark:new g0({map:Z,color:13159878,roughness:0.95,metalness:0.02}),carpet:new g0({map:U.map,bumpMap:U.bumpMap,bumpScale:0.014,color:12046272,roughness:0.93,metalness:0}),stageCarpet:new g0({map:U.map,bumpMap:U.bumpMap,bumpScale:0.012,color:13164240,roughness:0.9,metalness:0}),stepTrim:new g0({color:1316630,roughness:0.65,metalness:0.12}),doorLeaf:new g0({map:K.map,color:8149826,roughness:0.56,metalness:0.04}),doorPanelInset:new g0({map:K.map,color:6769205,roughness:0.62,metalness:0.04}),doorFrame:new g0({color:2367774,roughness:0.52,metalness:0.18}),curtain:new JK({map:N.map,bumpMap:N.bumpMap,bumpScale:0.008,roughnessMap:N.roughnessMap,color:16777215,roughness:0.92,metalness:0,sheen:0.72,sheenRoughness:0.58,sheenColor:new q8(5002074),vertexColors:!0,side:E9}),pewWood:new g0({map:$.map,roughnessMap:$.roughnessMap,color:16766904,roughness:0.3,metalness:0.06}),pewSeat:new g0({color:2106402,roughness:0.86,metalness:0.02}),pewMetal:new g0({color:1316375,roughness:0.45,metalness:0.65}),aluminum:new g0({color:13685976,roughness:0.28,metalness:0.88}),darkMetal:new g0({color:1974564,roughness:0.42,metalness:0.78}),speakerBox:new g0({color:1382168,roughness:0.72,metalness:0.14}),speakerGrille:new g0({map:q,color:2040356,roughness:0.58,metalness:0.52}),paCabinet:new g0({color:1250582,roughness:0.68,metalness:0.16}),paGrille:new g0({map:q,color:1777184,roughness:0.54,metalness:0.55}),softboxHood:new g0({map:X,color:16777215,roughness:0.82,metalness:0.05,side:E9}),softboxPlain:new g0({color:1316376,roughness:0.84,metalness:0.05,side:E9}),softboxTrussDiffuser:new g0({color:4737871,emissive:0,emissiveIntensity:0,roughness:0.52,envMapIntensity:0.15,side:E9}),softboxWallDiffuser:new g0({color:4737871,emissive:0,emissiveIntensity:0,roughness:0.52,envMapIntensity:0.15,side:E9}),ledTube:new g0({color:4343371,emissive:0,emissiveIntensity:0,roughness:0.45,envMapIntensity:0.12}),crossMetal:new g0({color:2500906,roughness:0.34,metalness:0.78}),crossGlow:new g0({color:1711391,emissive:0,emissiveIntensity:0,roughness:0.45,envMapIntensity:0.08}),freeColorBadge:new g0({map:F,color:16777215,roughness:0.45,metalness:0.05}),tvBezel:new g0({color:1184533,roughness:0.38,metalness:0.45}),tvOffMat:new g0({color:1381398,emissive:0,emissiveIntensity:0,roughness:0.12,metalness:0.28}),tvStandbyMat:new g0({map:E,emissiveMap:E,color:16777215,emissive:16777215,emissiveIntensity:0.85,roughness:0.62,metalness:0.04}),tvHoleMat:new b9({color:0,opacity:0,transparent:!1,blending:G6,fog:!1,toneMapped:!1,side:C6}),boothDeskTop:new g0({color:1842978,roughness:0.72,metalness:0.1}),boothScreenGlow:new g0({color:1713716,emissive:3434137,emissiveIntensity:0.55,roughness:0.22,metalness:0.15}),boothLedAccent:new g0({color:1784364,emissive:2662496,emissiveIntensity:0.85,roughness:0.3}),studioFloor:new g0({map:Y,color:16777215,roughness:0.9,metalness:0.04})},R=Array.from({length:4},()=>new g0({map:W,emissiveMap:W,color:3685442,emissive:0,emissiveIntensity:0,roughness:0.24,metalness:0.22})),G=new w(new g6(46,64),O.studioFloor);G.rotation.x=-Math.PI/2,G.position.y=-(R8.plinthHeight+0.08),G.receiveShadow=!0,Q.add(G);let{wallNegX:V,wallPosX:H,wallNegZ:k,wallPosZ:D,roofGroup:M}=nO(Q,O);sO(Q,O),iO(Q,O);let{curtainGroup:B,crossGlowParts:L,tvPanel:I,tvInfo:C}=oO(V,O,M),z=new j(L.crossPosition.x,2.08,0),_=aO(Q,M,O,R,z),S=tO(M,O);eO(k,O,S),JV(M,O);let x=QV(M,O);KV(Q,O),UV(Q,O),$6(V,[B]),$6(H,[]),$6(k,[]),$6(D,[]),$6(M,[I]),$6(Q,[V,H,k,D,M,I]);let b=ZV(J,Q,S,x,L,_,z,C),p={screenX:C.tvX,screenCenterY:C.tvY,screenW:C.screenW,screenH:C.screenH,displayMesh:I};return{root:Q,lights:b,materials:O,freeColorFaceMats:R,softboxParts:S,ceilingParts:x,crossGlowParts:L,ledMeta:p,wallNegX:V,wallPosX:H,wallNegZ:k,wallPosZ:D,roofGroup:M}}function nO(J,Q){let{length:$,width:K,height:U,eaveHeight:Z,bevelStartZ:q,wallThick:Y,plinthHeight:X,plinthOverhang:N}=R8,W=$/2,F=K/2,E=new f0;E.name="DioramaShell",J.add(E);let O=new w(new u($+2*(Y+N),X,K+2*(Y+N)),Q.birch);O.position.set(0,-X/2-0.08,0),O.castShadow=!0,O.receiveShadow=!0,E.add(O);let R=new w(new u($+2*Y,0.1,K+2*Y),Q.birchDarker);R.position.set(0,-0.05,0),R.castShadow=!0,R.receiveShadow=!0,E.add(R);let G=new w(new L8($,K),Q.carpet);G.rotation.x=-Math.PI/2,G.position.set(0,0.002,0),G.receiveShadow=!0,E.add(G);let V=new c8;V.moveTo(-(F+Y),0),V.lineTo(F+Y,0),V.lineTo(F+Y,Z+0.06),V.lineTo(-q,U+Y),V.lineTo(q,U+Y),V.lineTo(-(F+Y),Z+0.06),V.closePath();let H=new c8;H.moveTo(-F,0),H.lineTo(F,0),H.lineTo(F,Z),H.lineTo(-q,U),H.lineTo(q,U),H.lineTo(-F,Z),H.closePath();function k(O0){let _0=new p9(H);_0.rotateY(O0);let e0=_0.attributes.position,d0=_0.attributes.uv;for(let h0=0;h0<e0.count;h0++)d0.setXY(h0,(e0.getZ(h0)+F)/K,e0.getY(h0)/U);return d0.needsUpdate=!0,_0}let D=new f0;D.name="Hall1WallNegX",E.add(D);let M=new g9(V,{depth:Y,bevelEnabled:!1});M.rotateY(Math.PI/2);let B=new w(M,Q.exteriorShell);B.position.set(-W-Y,0,0),B.castShadow=!0,B.receiveShadow=!0,D.add(B);let L=new w(k(Math.PI/2),Q.interiorWall);L.position.set(-W+0.005,0,0),L.receiveShadow=!0,D.add(L);function I(O0=0.9,_0=2.08,e0=Y){let d0=new f0,h0=0.048,$8=e0+0.016,J8=0.06,T8=0.016,m=new w(new u(O0,0.012,e0+0.02),Q.darkMetal);m.position.set(0,0.006,0),m.receiveShadow=!0,d0.add(m);let R0=new w(new u(O0,0.048,$8),Q.doorFrame);R0.position.set(0,_0-0.024,0),R0.castShadow=!0,R0.receiveShadow=!0,d0.add(R0);for(let n8 of[-1,1]){let Y8=new w(new u(0.048,_0,$8),Q.doorFrame);Y8.position.set(n8*(O0/2-0.024),_0/2,0),Y8.castShadow=!0,Y8.receiveShadow=!0,d0.add(Y8)}for(let n8 of[-1,1]){let Y8=n8*(e0/2+0.012),y8=new w(new u(O0+0.12-0.02,0.06,0.016),Q.doorFrame);y8.position.set(0,_0+0.03-0.015,Y8),y8.castShadow=!0,d0.add(y8);for(let m8 of[-1,1]){let z9=new w(new u(0.06,_0+0.005,0.016),Q.doorFrame);z9.position.set(m8*(O0/2+0.03-0.018),_0/2,Y8),z9.castShadow=!0,d0.add(z9)}}let Y0=O0-0.096,F0=_0-0.048-0.014,y0=0.02,v0=0.048,Q8=new w(new u(Y0,F0,v0),Q.doorLeaf);Q8.position.set(0,0.012+F0/2,y0),Q8.castShadow=!0,Q8.receiveShadow=!0,d0.add(Q8);let A8=[{y:1.44,h:0.78},{y:0.56,h:0.62}];for(let n8 of[-1,1]){let Y8=y0+n8*(v0/2+0.004);for(let y8 of A8){let m8=new w(new u(Y0-0.16,y8.h,0.008),Q.doorPanelInset);m8.position.set(0,y8.y,Y8),m8.receiveShadow=!0,d0.add(m8);let z9=new w(new u(Y0-0.14,0.018,0.012),Q.doorFrame);z9.position.set(0,y8.y+y8.h/2+0.004,Y8),d0.add(z9);let K9=new w(new u(Y0-0.14,0.018,0.012),Q.doorFrame);K9.position.set(0,y8.y-y8.h/2-0.004,Y8),d0.add(K9)}}let g8=new w(new u(Y0-0.06,0.15,0.006),Q.aluminum);g8.position.set(0,0.09,y0+v0/2+0.004),d0.add(g8);let k8=Y0/2-0.002;for(let n8 of[0.34,1.04,1.74]){let Y8=new w(new a0(0.008,0.008,0.085,8),Q.darkMetal);Y8.position.set(k8,n8,y0+v0/2+0.008),d0.add(Y8)}let Q9=-Y0/2+0.105,$9=1;for(let n8 of[-1,1]){let Y8=y0+n8*(v0/2),y8=new w(new u(0.036,0.165,0.01),Q.aluminum);y8.position.set(Q9,$9,Y8+n8*0.006),d0.add(y8);let m8=new w(new a0(0.0085,0.0085,0.034,8),Q.aluminum);m8.rotation.x=Math.PI/2,m8.position.set(Q9,$9+0.022,Y8+n8*0.024),d0.add(m8);let z9=new w(new u(0.115,0.018,0.02),Q.aluminum);z9.position.set(Q9+0.048,$9+0.022,Y8+n8*0.04),d0.add(z9)}return d0}let C=0.9,z=2.08,_=new f0;_.name="Hall1WallPosX",E.add(_);let S=1.05,x=new c8;x.moveTo(-(F+Y),0),x.lineTo(S-C/2,0),x.lineTo(S-C/2,z),x.lineTo(S+C/2,z),x.lineTo(S+C/2,0),x.lineTo(F+Y,0),x.lineTo(F+Y,Z+0.06),x.lineTo(-q,U+Y),x.lineTo(q,U+Y),x.lineTo(-(F+Y),Z+0.06),x.closePath();let b=new c8;b.moveTo(-F,0),b.lineTo(S-C/2,0),b.lineTo(S-C/2,z),b.lineTo(S+C/2,z),b.lineTo(S+C/2,0),b.lineTo(F,0),b.lineTo(F,Z),b.lineTo(-q,U),b.lineTo(q,U),b.lineTo(-F,Z),b.closePath();let p=new g9(x,{depth:Y,bevelEnabled:!1});p.rotateY(-Math.PI/2);let g=new w(p,Q.exteriorShell);g.position.set(W+Y,0,0),g.castShadow=!0,g.receiveShadow=!0,_.add(g);let d=new p9(b);d.rotateY(-Math.PI/2);let i=d.attributes.position,s=d.attributes.uv;for(let O0=0;O0<i.count;O0++)s.setXY(O0,(i.getZ(O0)+F)/K,i.getY(O0)/U);s.needsUpdate=!0;let X0=new w(d,Q.interiorWall);X0.position.set(W-0.005,0,0),X0.receiveShadow=!0,_.add(X0);let W0=I(C,z,Y);W0.rotation.y=-Math.PI/2,W0.position.set(W+Y/2,0,S),_.add(W0);let G0=q- -F,C0=U-Z,o=Math.hypot(G0,C0),K0=Math.atan2(C0,G0),B0=(-F+q)/2,H0=(Z+U)/2,Z0=new f0;Z0.name="Hall1WallNegZ",E.add(Z0);let D0=new w(new u($+2*Y,Z+0.08,Y),Q.exteriorShell);D0.position.set(0,(Z+0.08)/2,-F-Y/2),D0.castShadow=!0,D0.receiveShadow=!0,Z0.add(D0);let I0=new w(new L8($+0.04,Z),Q.interiorWall);I0.position.set(0,Z/2,-F+0.004),I0.receiveShadow=!0,Z0.add(I0);let L0=new f0;L0.position.set(0,H0,B0),L0.rotation.x=-K0;let a=new w(new u($+2*Y,Y,o+0.24),Q.exteriorShell);a.position.set(0,Y/2,0),a.castShadow=!0,a.receiveShadow=!0,L0.add(a);let E0=new w(new L8($+0.04,o+0.04),Q.ceilingDark);E0.rotation.x=Math.PI/2,E0.position.set(0,-0.003,0),E0.receiveShadow=!0,L0.add(E0),Z0.add(L0);let y=new f0;y.name="Hall1WallPosZ",E.add(y);let Q0=-4.62,U0=new c8;U0.moveTo(-(W+Y),0),U0.lineTo(Q0-C/2,0),U0.lineTo(Q0-C/2,z),U0.lineTo(Q0+C/2,z),U0.lineTo(Q0+C/2,0),U0.lineTo(W+Y,0),U0.lineTo(W+Y,Z+0.08),U0.lineTo(-(W+Y),Z+0.08),U0.closePath();let S0=new g9(U0,{depth:Y,bevelEnabled:!1}),q0=new w(S0,Q.exteriorShell);q0.position.set(0,0,F),q0.castShadow=!0,q0.receiveShadow=!0,y.add(q0);let x0=new c8;x0.moveTo(-W,0),x0.lineTo(-Q0-C/2,0),x0.lineTo(-Q0-C/2,z),x0.lineTo(-Q0+C/2,z),x0.lineTo(-Q0+C/2,0),x0.lineTo(W,0),x0.lineTo(W,Z),x0.lineTo(-W,Z),x0.closePath();let M0=new p9(x0),k0=M0.attributes.position,f=M0.attributes.uv;for(let O0=0;O0<k0.count;O0++)f.setXY(O0,(k0.getX(O0)+W)/$,k0.getY(O0)/Z);f.needsUpdate=!0,M0.rotateY(Math.PI);let P=new w(M0,Q.interiorWall);P.position.set(0,0,F-0.004),P.receiveShadow=!0,y.add(P);let c=I(C,z,Y);c.rotation.y=Math.PI,c.position.set(Q0,0,F+Y/2),y.add(c);let $0=new f0;$0.position.set(0,H0,-B0),$0.rotation.x=K0;let N0=new w(new u($+2*Y,Y,o+0.24),Q.exteriorShell);N0.position.set(0,Y/2,0),N0.castShadow=!0,N0.receiveShadow=!0,$0.add(N0);let J0=new w(new L8($+0.04,o+0.04),Q.ceilingDark);J0.rotation.x=Math.PI/2,J0.position.set(0,-0.003,0),J0.receiveShadow=!0,$0.add(J0),y.add($0);let c0=new f0;c0.name="Hall1RoofGroup",E.add(c0);let T0=-2*q,w0=new w(new u($+2*Y,Y,T0+0.12),Q.exteriorShell);w0.position.set(0,U+Y/2,0),w0.castShadow=!0,w0.receiveShadow=!0,c0.add(w0);let o0=new w(new L8($+0.04,T0+0.04),Q.ceilingDark);return o0.rotation.x=Math.PI/2,o0.position.set(0,U-0.003,0),o0.receiveShadow=!0,c0.add(o0),{wallNegX:D,wallPosX:_,wallNegZ:Z0,wallPosZ:y,roofGroup:c0}}function sO(J,Q){let{length:$,width:K}=R8,U=$/2,Z=K/2,q=new f0;q.name="CurvedStage",J.add(q);function Y(F,E,O,R,G){let V=new c8,H=40;V.moveTo(-U,-Z),V.lineTo(-U,Z);for(let L=0;L<=40;L++){let I=L/40,C=Z-I*K,z=C/Z,_=F+E*Math.cos(z*(Math.PI/2));V.lineTo(_,C)}V.closePath();let k=new g9(V,{depth:O,bevelEnabled:!1,curveSegments:32});k.rotateX(-Math.PI/2);let D=k.attributes.position,M=k.attributes.uv;for(let L=0;L<D.count;L++)M.setXY(L,(D.getX(L)+U)*0.18,(D.getZ(L)+Z)*0.18);M.needsUpdate=!0;let B=new w(k,[G,Q.stepTrim]);return B.position.y=R,B.castShadow=!0,B.receiveShadow=!0,B}let X=Y(-5.32,0.42,0.2,0.001,Q.carpet);q.add(X);let N=Y(-5.72,0.4,0.21,0.201,Q.stageCarpet);q.add(N);function W(F,E,O){let R=[],G=36;for(let k=0;k<=36;k++){let D=k/36,M=-Z+D*K,B=M/Z,L=F+E*Math.cos(B*(Math.PI/2))+0.008;R.push(new j(L,O,M))}let V=new b7(R),H=new w(new g7(V,44,0.014,8,!1),Q.stepTrim);H.castShadow=!0,q.add(H)}W(-5.32,0.42,0.198),W(-5.72,0.4,0.408)}function o1(J){let Q=new f0,$=new c8;$.moveTo(0,0),$.lineTo(0.42,0),$.lineTo(0.42,0.11),$.lineTo(0.14,0.34),$.lineTo(0.02,0.32),$.lineTo(0,0.22),$.closePath();let K=new g9($,{depth:0.62,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});K.translate(-0.21,0,-0.31);let U=new w(K,J.speakerBox);U.castShadow=!0,U.receiveShadow=!0,Q.add(U);let Z=Math.atan2(0.23000000000000004,0.27999999999999997),q=Math.hypot(0.27999999999999997,0.23000000000000004),Y=new w(new u(q*0.88,0.014,0.54),J.speakerGrille);Y.position.set(0.075,0.228,0),Y.rotation.z=-Z,Y.castShadow=!0,Q.add(Y);let X=new u(0.12,0.06,0.018);for(let N of[-1,1]){let W=new w(X,J.darkMetal);W.position.set(-0.02,0.13,N*0.315),Q.add(W)}return Q}function iO(J,Q){let K=o1(Q);K.position.set(-6.02,0.412,2.02),K.rotation.y=Math.PI-0.32,J.add(K);let U=o1(Q);U.position.set(-5.98,0.412,-1.68),U.rotation.y=Math.PI+0.36,J.add(U)}function oO(J,Q,$=J){let K=-R8.length/2,U=R8.width/2,Z=Math.abs(R8.bevelStartZ),q=0.41,Y=new f0;Y.name="StageCurtains";let X=-U+0.03,W=U-0.03-X,F=20,R=new L8(W,1,220,28),G=R.attributes.position,V=new Float32Array(G.count*3);for(let a=0;a<G.count;a++){let E0=G.getX(a),y=E0/W+0.5,Q0=G.getY(a)+0.5,U0=-E0,S0=Math.abs(U0),q0=R8.height-0.028;if(S0>Z){let d0=(S0-Z)/(U-Z);q0=R8.height-0.028-d0*(R8.height-R8.eaveHeight)}let x0=0.41+Q0*(q0-0.41),M0=y+0.017*Math.sin(y*13.7+0.6)+0.01*Math.sin(y*29.3+2.1),k0=(1-Q0)*(0.018*Math.sin(y*19.1+1.2)+0.011*Math.cos(y*9.3)),f=(M0+k0)*F*Math.PI*2,c=(Math.sin(f)+0.2*Math.sin(2*f-0.45))/1.2,$0=0.95+0.19*Math.sin(y*11.4+0.8)*Math.cos(y*7.1+1.5),N0=Q0>0.88?0.68+0.32*(1-(Q0-0.88)/0.12):1,J0=1+Math.pow(Math.max(0,1-Q0),2.2)*0.18,c0=0.058*$0*N0*J0,T0=Math.sin(y*41+Q0*2.2)*0.008*(1-Q0*0.5),w0=c*c0+T0;G.setY(a,x0),G.setZ(a,w0);let O0=0.44+Math.max(0,Math.min(1,c*0.5+0.5))*0.6,_0=Q0>0.92?0.7+0.3*(1-(Q0-0.92)/0.08):1,e0=Q0<0.08?0.65+0.35*(Q0/0.08):1;O0=Math.min(1.06,O0*_0*e0),V[a*3]=O0,V[a*3+1]=O0,V[a*3+2]=O0}R.setAttribute("color",new x9(V,3)),R.computeVertexNormals();let H=new w(R,Q.curtain);H.rotation.y=Math.PI/2,H.position.set(K+0.105,0,0),H.castShadow=!0,H.receiveShadow=!0,Y.add(H);let k=K+0.105,D=0.022;function M(a,E0){let y=new j().subVectors(E0,a),Q0=y.length(),U0=new w(new u(0.036,0.026,Q0+0.02),Q.darkMetal);U0.position.copy(a).add(E0).multiplyScalar(0.5);let S0=new j(0,0,1);U0.quaternion.setFromUnitVectors(S0,y.normalize()),Y.add(U0)}let B=R8.height-D,L=R8.eaveHeight-D;M(new j(k,B,-Z),new j(k,B,Z)),M(new j(k,L,-U+0.03),new j(k,B,-Z)),M(new j(k,B,Z),new j(k,L,U-0.03)),J.add(Y);let I=new f0;I.position.set(K+0.27,2.02,0);let C=new w(new u(0.055,1.32,0.068),Q.crossMetal);C.castShadow=!0,I.add(C);let z=new w(new u(0.055,0.068,0.78),Q.crossMetal);z.position.set(0,0.24,0),z.castShadow=!0,I.add(z);let _=new w(new u(0.016,1.32,0.074),Q.crossGlow);_.position.set(-0.031,0,0),I.add(_);let S=new w(new u(0.016,0.074,0.78),Q.crossGlow);S.position.set(-0.031,0.24,0),I.add(S);for(let a of[-0.42,0.24]){let E0=new w(new a0(0.012,0.012,0.24,8),Q.darkMetal);E0.rotation.z=Math.PI/2,E0.position.set(-0.13,a,0),I.add(E0)}J.add(I);let x=-5.35,b=0,p=3.08,g=1.312,d=0.738,i=new f0;i.name="CeilingSuspendedTV",i.position.set(x,p,b);let s=R8.height-p,X0=new w(new u(0.24,0.024,0.24),Q.darkMetal);X0.position.set(-0.08,s-0.014,0),i.add(X0);let W0=new a0(0.008,0.008,0.018,8);for(let a of[-0.08,0.08])for(let E0 of[-0.08,0.08]){let y=new w(W0,Q.aluminum);y.position.set(-0.08+a,s-0.026,E0),i.add(y)}let G0=s*0.55,C0=s-G0+0.04,o=new w(new a0(0.026,0.026,G0,14),Q.darkMetal);o.position.set(-0.08,s-G0/2,0),o.castShadow=!0,i.add(o);let K0=new w(new a0(0.034,0.034,0.05,14),Q.aluminum);K0.position.set(-0.08,s-G0,0),i.add(K0);let B0=new w(new a0(0.02,0.02,C0,14),Q.darkMetal);B0.position.set(-0.08,C0/2-0.02,0),B0.castShadow=!0,i.add(B0);let H0=new f0;H0.rotation.z=-0.09,i.add(H0);let Z0=new w(new u(0.07,0.16,0.14),Q.darkMetal);Z0.position.set(-0.055,0,0),H0.add(Z0);let D0=new w(new u(0.025,0.06,0.58),Q.darkMetal);D0.position.set(-0.035,0,0),H0.add(D0);for(let a of[-0.24,0.24]){let E0=new w(new u(0.022,0.42,0.035),Q.darkMetal);E0.position.set(-0.025,0,a),H0.add(E0)}let I0=new w(new u(0.048,0.788,1.364),Q.tvBezel);I0.castShadow=!0,I0.receiveShadow=!0,H0.add(I0);let L0=new w(new L8(g,d),Q.tvOffMat);return L0.name="Hall1TvDisplayFace",L0.rotation.y=Math.PI/2,L0.position.set(0.026,0,0),H0.add(L0),$.add(i),{curtainGroup:Y,crossGlowParts:{glowMeshes:[_,S],crossPosition:I.position.clone()},tvPanel:L0,tvInfo:{tvX:x,tvY:p,screenW:g,screenH:d}}}function aO(J,Q,$,K,U){let Z=-R8.length/2+0.38,q=1.52,Y=0.412,X=[{parent:Q,pos:new j(Z,R8.height,1.52),ceiling:!0},{parent:Q,pos:new j(Z,R8.height,-1.52),ceiling:!0},{parent:J,pos:new j(Z,0.412,1.52),ceiling:!1},{parent:J,pos:new j(Z,0.412,-1.52),ceiling:!1}],N=[];return X.forEach((W,F)=>{let E=new f0;E.name=`ChamberFreeColor_${F}`,E.position.copy(W.pos),W.parent.add(E);let O,R;if(W.ceiling){let G=new w(new u(0.14,0.016,0.14),$.darkMetal);G.position.set(0,-0.008,0),G.castShadow=!0,E.add(G);let V=new a0(0.006,0.006,0.01,6);for(let _ of[-0.048,0.048])for(let S of[-0.048,0.048]){let x=new w(V,$.aluminum);x.position.set(_,-0.018,S),E.add(x)}let H=new w(new a0(0.014,0.014,0.03,10),$.darkMetal);H.position.set(0,-0.031,0),E.add(H),O=-0.203;let k=new j(W.pos.x,W.pos.y+O,W.pos.z),D=new j().subVectors(U,k),M=Math.hypot(D.x,D.z),B=D.clone().normalize();N.push(k.clone().addScaledVector(B,0.1)),R=new f0,R.position.set(0,-0.045,0),R.rotation.y=Math.atan2(D.x,D.z),E.add(R);let L=O- -0.045,I=new w(new u(0.325,0.02,0.026),$.darkMetal);I.position.set(0,-0.01,0),R.add(I);let C=new w(new u(0.3,0.018,0.024),$.darkMetal);C.position.set(0,-0.032,-0.048),C.rotation.x=0.24,R.add(C);for(let _ of[-1,1]){let S=new w(new u(0.018,Math.abs(L)+0.016,0.024),$.darkMetal);S.position.set(_*0.154,L/2,0),R.add(S);let x=new w(new u(0.016,Math.abs(L)-0.01,0.022),$.darkMetal);x.position.set(_*0.142,L/2-0.008,-0.024),x.rotation.x=-0.26,R.add(x);let b=new w(new a0(0.026,0.026,0.024,10),$.darkMetal);b.rotation.z=Math.PI/2,b.position.set(_*0.17,L,0),R.add(b)}let z=uQ($,K[F]);z.position.set(0,L,0),z.rotation.x=Math.atan2(-D.y,M),R.add(z)}else{O=0.175;let G=new j(W.pos.x,W.pos.y+O,W.pos.z),V=new j().subVectors(U,G),H=Math.hypot(V.x,V.z),k=V.clone().normalize();N.push(G.clone().addScaledVector(k,0.1)),R=new f0,R.position.set(0,0,0),R.rotation.y=Math.atan2(V.x,V.z),E.add(R);let M=Math.sin(0.44)*O,B=Math.hypot(O-0.012,M);for(let I of[-1,1]){let C=I*M,z=new w(new u(0.328,0.016,0.024),$.darkMetal);z.position.set(0,0.01,C),z.castShadow=!0,R.add(z);for(let _ of[-1,1]){let S=new w(new a0(0.014,0.015,0.008,8),$.darkMetal);S.position.set(_*0.135,0.004,C),R.add(S);let x=new j(_*0.152,0.014,C),b=new j(_*0.152,O,0),p=new j().subVectors(b,x),g=new w(new u(0.018,B,0.022),$.darkMetal);g.position.copy(x).add(b).multiplyScalar(0.5),g.quaternion.setFromUnitVectors(new j(0,1,0),p.normalize()),g.castShadow=!0,R.add(g)}}for(let I of[-1,1]){let C=new w(new a0(0.026,0.026,0.026,10),$.darkMetal);C.rotation.z=Math.PI/2,C.position.set(I*0.17,O,0),R.add(C)}let L=uQ($,K[F]);L.position.set(0,O,0),L.rotation.x=Math.atan2(-V.y,H),R.add(L)}}),N}function rO(J,Q=0.018){let $=new f0;$.name="HalfCouplerClamp";let K=Q+0.017,U=0.046,Z=new w(new z6(Q+0.009,0.011,10,22),J.aluminum);Z.scale.set(1,1,1.85),Z.castShadow=!0,$.add(Z);let q=new w(new u(0.026,0.024,U),J.aluminum);q.position.set(-K-0.004,0,0),$.add(q);let Y=new w(new a0(0.0055,0.0055,U+0.01,8),J.darkMetal);Y.rotation.x=Math.PI/2,Y.position.set(-K-0.008,0,0),$.add(Y);let X=new w(new u(0.032,0.028,U*0.85),J.aluminum);X.position.set(K+0.006,0.004,0),$.add(X);let N=new w(new a0(0.0055,0.0055,0.075,8),J.aluminum);N.rotation.z=Math.PI/2,N.position.set(K+0.026,0.006,0),$.add(N);let W=new w(new a0(0.013,0.013,0.02,12),J.darkMetal);W.rotation.z=Math.PI/2,W.position.set(K+0.056,0.006,0),$.add(W);let F=new w(new u(0.014,0.068,0.018),J.darkMetal);F.position.set(K+0.062,0.006,0),F.rotation.x=0.35,$.add(F);let E=new w(new u(0.034,0.026,0.042),J.aluminum);E.position.set(0,-K-0.004,0),$.add(E);let O=0.11,R=new w(new a0(0.0095,0.0095,O,12),J.aluminum);R.position.set(0,-K-0.014-O/2,0),R.castShadow=!0,$.add(R);let G=new w(new a0(0.013,0.013,0.012,12),J.darkMetal);return G.position.set(0,-K-0.022,0),$.add(G),{group:$,pinTipY:-K-0.014-O}}function r1(J,Q,$,K,U){let Z=J/2,q=Q/2,Y=$/2,X=K/2,N=-U/2,W=U/2,F=[],E=[];function O(I,C,z,_,S=!1){if(F.push(...I,...C,...z,...I,...z,..._),S)E.push(1,0,0,0,0,1,1,0,0,1,1,1);else E.push(0,0,1,0,1,1,0,0,1,1,0,1)}let R=[-Z,q,N],G=[Z,q,N],V=[Z,-q,N],H=[-Z,-q,N],k=[-Y,X,W],D=[Y,X,W],M=[Y,-X,W],B=[-Y,-X,W];O(R,G,D,k),O(H,R,k,B),O(G,V,M,D),O(M,B,H,V,!1);let L=new R9;return L.setAttribute("position",new M8(F,3)),L.setAttribute("uv",new M8(E,2)),L.addGroup(0,18,0),L.addGroup(18,6,1),L.computeVertexNormals(),L}function tO(J,Q){let $=new f0;$.name="LightingTruss",J.add($);let K=-3.32,U=3.36,Z=-1.68,q=1.68,Y=q-Z,X=(Z+q)/2,N=0.125,W=0.018,F=new a0(W,W,Y,10);F.rotateX(Math.PI/2);let E=[[-N,-N],[N,-N],[-N,N],[N,N]];for(let[C,z]of E){let _=new w(F,Q.aluminum);_.position.set(K+C,U+z,X),_.castShadow=!0,$.add(_)}let O=new j(0,1,0);function R(C,z,_=0.009){let S=new j().subVectors(z,C),x=S.length(),b=new w(new a0(_,_,x,6),Q.aluminum);b.position.copy(C).add(z).multiplyScalar(0.5),b.quaternion.setFromUnitVectors(O,S.normalize()),$.add(b)}let G=15,V=Y/G;for(let C=0;C<=G;C++){let z=Z+C*V;if(C===0||C===G||C%2===0){let _=new j(K-N,U-N,z),S=new j(K+N,U-N,z),x=new j(K+N,U+N,z),b=new j(K-N,U+N,z);R(_,S,0.011),R(S,x,0.011),R(x,b,0.011),R(b,_,0.011)}if(C<G){let _=z+V,S=C%2===0;R(new j(K+N,U+(S?-N:N),z),new j(K+N,U+(S?N:-N),_)),R(new j(K-N,U+(S?N:-N),z),new j(K-N,U+(S?-N:N),_)),R(new j(K+(S?-N:N),U+N,z),new j(K+(S?N:-N),U+N,_)),R(new j(K+(S?N:-N),U-N,z),new j(K+(S?-N:N),U-N,_))}}let H=[-1.46,0,1.46];for(let C of H){let z=R8.height-(U+N),_=new w(new a0(0.014,0.014,z,8),Q.darkMetal);_.position.set(K,U+N+z/2,C),$.add(_);let S=new w(new u(0.18,0.025,0.18),Q.darkMetal);S.position.set(K,R8.height-0.014,C),$.add(S)}let k=r1(0.24,0.22,0.94,0.48,0.44),D=[Q.softboxPlain,Q.softboxHood],M=new j(-6.95,1.32,0),B=[],L=[];function I(C,z=1){let _=K+z*N,S=U-N,x=new f0;x.position.set(_,S,C),$.add(x);let{group:b,pinTipY:p}=rO(Q,W);if(z<0)b.rotation.y=Math.PI;x.add(b);let g=S+p-0.16,d=new j(_,g,C),i=new j().subVectors(M,d),s=Math.hypot(i.x,i.z),X0=Math.atan2(i.x,i.z),W0=Math.atan2(-i.y,s),G0=new f0;G0.position.set(0,p,0),G0.rotation.y=X0,x.add(G0);let C0=new w(new a0(0.019,0.022,0.072,14),Q.darkMetal);C0.position.set(0,0.018,0),G0.add(C0);let o=new w(new a0(0.005,0.005,0.045,8),Q.aluminum);o.rotation.z=Math.PI/2,o.position.set(0.024,0.022,0),G0.add(o);let K0=new w(new u(0.012,0.036,0.014),Q.darkMetal);K0.position.set(0.046,0.022,0),G0.add(K0);let B0=new w(new u(0.31,0.026,0.034),Q.darkMetal);B0.position.set(0,-0.022,0),B0.castShadow=!0,G0.add(B0);for(let S0 of[-1,1]){let q0=new w(new u(0.024,0.165,0.034),Q.darkMetal);q0.position.set(S0*0.145,-0.095,0),q0.castShadow=!0,G0.add(q0);let x0=new w(new a0(0.024,0.024,0.02,14),Q.aluminum);if(x0.rotation.z=Math.PI/2,x0.position.set(S0*0.164,-0.16,0),G0.add(x0),S0===1){let M0=new w(new u(0.014,0.068,0.018),Q.darkMetal);M0.position.set(0.18,-0.175,-0.018),M0.rotation.x=0.5,G0.add(M0)}}let H0=new f0;H0.position.set(0,-0.16,0),H0.rotation.x=W0,G0.add(H0);let Z0=new w(new a0(0.11,0.118,0.28,18),Q.darkMetal);Z0.rotation.x=Math.PI/2,Z0.position.set(0,0,-0.02),Z0.castShadow=!0,H0.add(Z0);let D0=new w(new a0(0.125,0.125,0.04,18),Q.aluminum);D0.rotation.x=Math.PI/2,D0.position.set(0,0,0.11),H0.add(D0);let I0=new w(new a0(0.082,0.102,0.055,16),Q.aluminum);I0.rotation.x=Math.PI/2,I0.position.set(0,0,-0.175),H0.add(I0);let L0=new w(new z6(0.052,0.008,8,16,Math.PI),Q.darkMetal);L0.position.set(0,0.095,-0.11),L0.rotation.y=Math.PI/2,H0.add(L0);let a=new w(k,D);a.position.set(0,0,0.34),a.castShadow=!0,H0.add(a);let E0=new w(new L8(0.88,0.43),Q.softboxTrussDiffuser);E0.position.set(0,0,0.545),H0.add(E0),B.push(E0);let y=new b7([new j(-z*N*0.2,2*N,0.08),new j(0.06*z,N,0.11),new j(0.08*z,-0.06,0.05),new j(0,p-0.03,0)]),Q0=new w(new g7(y,18,0.0038,6,!1),Q.aluminum);x.add(Q0);let U0=i.clone().normalize();L.push(d.clone().addScaledVector(U0,0.56))}return I(1.32,1),I(-1.32,-1),{diffuserMeshes:B,lampPositions:L,stageAimCenter:M}}function eO(J,Q,$){let K=new f0;K.name="WallMountedSquareSoftbox",J.add(K);let U=R8.width/2,Z=R8.bevelStartZ- -U,q=R8.height-R8.eaveHeight,Y=Math.atan2(q,Z),X=0.78,N=-0.45,W=-U+X*Z,F=R8.eaveHeight+X*q,E=-Math.cos(Y),O=Math.sin(Y),R=0.14,G=new f0;G.position.set(N,F,W),G.rotation.x=-Y,K.add(G);let V=new w(new u(0.16,0.016,0.26),Q.darkMetal);V.position.set(0,-0.01,0),V.castShadow=!0,V.receiveShadow=!0,G.add(V);let H=new a0(0.007,0.007,0.014,6);for(let q0 of[-0.055,0.055])for(let x0 of[-0.095,0.095]){let M0=new w(H,Q.aluminum);M0.position.set(q0,-0.02,x0),G.add(M0)}let k=new w(new u(0.036,R,0.036),Q.darkMetal);k.position.set(0,-0.01-R/2,0),k.castShadow=!0,G.add(k);let D=new j(0,-0.012,0.095),M=new j(0,-0.1,0),B=new j().subVectors(M,D),L=new w(new u(0.024,B.length(),0.024),Q.darkMetal);L.position.copy(D).add(M).multiplyScalar(0.5),L.quaternion.setFromUnitVectors(new j(0,1,0),B.clone().normalize()),L.castShadow=!0,G.add(L);let I=F+E*R,C=W+O*R,z=new w(new u(0.044,0.044,0.044),Q.darkMetal);z.position.set(N,I,C),K.add(z);let _=0.065,S=I-0.022,x=S-_,b=new w(new a0(0.0095,0.0095,_,12),Q.aluminum);b.position.set(N,S-_/2,C),b.castShadow=!0,K.add(b);let p=new w(new a0(0.013,0.013,0.012,12),Q.darkMetal);p.position.set(N,S-0.016,C),K.add(p);let g=C,d=x-0.14,i=new j(N,d,g),s=new j(-3.95,1.1,0.15),X0=new j().subVectors(s,i),W0=Math.hypot(X0.x,X0.z),G0=Math.atan2(X0.x,X0.z),C0=Math.atan2(-X0.y,W0),o=new f0;o.position.set(N,x,g),o.rotation.y=G0,K.add(o);let K0=new w(new a0(0.019,0.022,0.072,14),Q.darkMetal);K0.position.set(0,0.018,0),o.add(K0);let B0=new w(new a0(0.005,0.005,0.045,8),Q.aluminum);B0.rotation.z=Math.PI/2,B0.position.set(0.024,0.022,0),o.add(B0);let H0=new w(new u(0.012,0.036,0.014),Q.darkMetal);H0.position.set(0.046,0.022,0),o.add(H0);let Z0=new w(new u(0.31,0.026,0.034),Q.darkMetal);Z0.position.set(0,-0.022,0),Z0.castShadow=!0,o.add(Z0);for(let q0 of[-1,1]){let x0=new w(new u(0.024,0.145,0.034),Q.darkMetal);x0.position.set(q0*0.145,-0.088,0),x0.castShadow=!0,o.add(x0);let M0=new w(new a0(0.024,0.024,0.02,14),Q.aluminum);if(M0.rotation.z=Math.PI/2,M0.position.set(q0*0.164,-0.14,0),o.add(M0),q0===1){let k0=new w(new u(0.014,0.068,0.018),Q.darkMetal);k0.position.set(0.18,-0.155,-0.018),k0.rotation.x=0.5,o.add(k0)}}let D0=new f0;D0.position.set(0,-0.14,0),D0.rotation.x=C0,o.add(D0);let I0=new w(new a0(0.11,0.118,0.28,18),Q.darkMetal);I0.rotation.x=Math.PI/2,I0.position.set(0,0,-0.02),I0.castShadow=!0,D0.add(I0);let L0=new w(new a0(0.125,0.125,0.04,18),Q.aluminum);L0.rotation.x=Math.PI/2,L0.position.set(0,0,0.11),D0.add(L0);let a=new w(new a0(0.082,0.102,0.055,16),Q.aluminum);a.rotation.x=Math.PI/2,a.position.set(0,0,-0.175),D0.add(a);let E0=new w(new z6(0.052,0.008,8,16,Math.PI),Q.darkMetal);E0.position.set(0,0.095,-0.11),E0.rotation.y=Math.PI/2,D0.add(E0);let y=r1(0.22,0.22,0.62,0.62,0.42),Q0=new w(y,[Q.softboxPlain,Q.softboxHood]);Q0.position.set(0,0,0.33),Q0.castShadow=!0,D0.add(Q0);let U0=new w(new L8(0.57,0.57),Q.softboxWallDiffuser);U0.position.set(0,0,0.525),D0.add(U0),$.diffuserMeshes.push(U0);let S0=X0.clone().normalize();$.wallSpotInfo={pos:i.clone().addScaledVector(S0,0.54),target:new j(-3.95,0.55,0.15)}}function JV(J,Q){let $=new f0;$.name="SuspendedPASpeakers",J.add($);let K=new c8;K.moveTo(-0.17,-0.13),K.lineTo(0.17,-0.175),K.lineTo(0.17,0.175),K.lineTo(-0.17,0.13),K.closePath();let U=0.56,Z=new g9(K,{depth:U,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});Z.translate(0,0,-U/2);function q(){let N=new f0,W=R8.height-3.28,F=0.23,E=Math.max(0.05,W-0.23-0.015),O=new w(new a0(0.017,0.017,E,10),Q.darkMetal);O.position.set(0,0.23+E/2,0),N.add(O);let R=new w(new u(0.16,0.022,0.16),Q.darkMetal);R.position.set(0,W-0.014,0),N.add(R);let G=new w(new u(0.032,0.022,U+0.09),Q.darkMetal);G.position.set(0,0.23,0),N.add(G);for(let D of[-1,1]){let M=new w(new u(0.032,0.25,0.02),Q.darkMetal);M.position.set(0,0.10500000000000001,D*(U/2+0.038)),N.add(M);let B=new w(new a0(0.015,0.015,0.028,10),Q.darkMetal);B.rotation.x=Math.PI/2,B.position.set(0,0,D*(U/2+0.032)),N.add(B)}let V=new f0;V.rotation.z=-0.22,N.add(V);let H=new w(Z,Q.paCabinet);H.castShadow=!0,H.receiveShadow=!0,V.add(H);let k=new w(new u(0.014,0.325,U-0.025),Q.paGrille);return k.position.set(0.18,0,0),V.add(k),N}let Y=q();Y.position.set(-5.35,3.28,1.38),Y.rotation.y=-0.16,$.add(Y);let X=q();X.position.set(-5.35,3.28,-1.38),X.rotation.y=0.16,$.add(X)}function QV(J,Q){let $=new f0;$.name="CeilingLEDs",J.add($);let K=[],U=[{x:-6.85,z:0,len:1.15},{x:-4.34,z:0,len:1.05},{x:-1.35,z:0,len:1.18},{x:1.35,z:0,len:1.18},{x:4.05,z:0,len:1.18},{x:6.75,z:0,len:1.18}];for(let Z of U){let q=new f0;q.position.set(Z.x,R8.height-0.032,Z.z);let Y=new w(new u(Z.len+0.08,0.028,0.09),Q.darkMetal);Y.position.y=0.014,q.add(Y);let X=new w(new u(Z.len,0.028,0.068),Q.ledTube);X.position.y=-0.008,q.add(X),K.push(X);for(let N of[-1,1]){let W=new w(new u(0.03,0.04,0.094),Q.aluminum);W.position.set(N*(Z.len/2+0.02),0.004,0),q.add(W)}$.add(q)}return{tubeMeshes:K,fixturePositions:U}}function $V(J,Q=0){let $=new f0,K=2.28,U=0.45,Z=0.42,q=0.032,Y=new w(new u(0.42,0.055,2.28),J.pewSeat);Y.position.set(0,0.45,0),Y.castShadow=!0,Y.receiveShadow=!0,$.add(Y);let X=new w(new u(0.39,0.016,2.25),J.pewSeat);X.position.set(0,0.481,0),$.add(X);let N=-0.17,W=new f0;W.position.set(0.245,0.72,0),W.rotation.z=N;let F=J.pewWood,E=new u(0.036,0.165,2.2399999999999998),O=new u(0.036,0.155,2.2399999999999998);for(let k of[E,O]){let D=k.attributes.uv;for(let M=0;M<D.count;M++)D.setXY(M,D.getX(M)+Q*0.17,D.getY(M)+Q*0.23);D.needsUpdate=!0}let R=new w(E,F);R.position.set(0,0.095,0),R.castShadow=!0,R.receiveShadow=!0,W.add(R);let G=new w(O,F);G.position.set(0,-0.085,0),G.castShadow=!0,G.receiveShadow=!0,W.add(G);for(let k of[-1.1219999999999999,1.1219999999999999]){let D=new w(new u(0.044,0.44,0.03),J.pewMetal);D.position.set(0.004,-0.02,k),D.castShadow=!0,W.add(D)}$.add(W);let V=[-1.0799999999999998,0,1.0799999999999998];for(let k of V){let D=new w(new u(0.032,0.45,0.032),J.pewMetal);D.position.set(-0.16999999999999998,0.225,k),D.castShadow=!0,$.add(D);let M=new w(new u(0.032,0.47000000000000003,0.032),J.pewMetal);M.position.set(0.19,0.225,k),M.rotation.z=-0.08,M.castShadow=!0,$.add(M);let B=new w(new u(0.39999999999999997,0.032,0.032),J.pewMetal);B.position.set(0.01,0.41200000000000003,k),$.add(B);let L=new w(new u(0.39999999999999997,0.022,0.022),J.pewMetal);L.position.set(0.01,0.14,k),$.add(L)}let H=new w(new u(0.024,0.024,2.1599999999999997),J.pewMetal);return H.position.set(0.04,0.14,0),$.add(H),$}function KV(J,Q){let $=new f0;$.name="SeatingPews",J.add($);let K=10,U=-2.4,Z=0.96,q=[1.58,-1.58],Y=0;for(let X=0;X<K;X++){let N=U+X*Z;for(let W=0;W<q.length;W++){let F=$V(Q,Y++);F.position.set(N,0.002,q[W]),$.add(F)}}}function UV(J,Q){let $=new f0;$.name="RearFOHBooth",J.add($);let K=6.78,U=R8.length/2-0.01,Z=-R8.width/2+0.01,q=0.44,Y=U-K,X=q-Z,N=(K+U)/2,W=(Z+q)/2,F=0.22,E=new w(new u(Y,F,X),Q.stepTrim);E.position.set(N,F/2,W),E.castShadow=!0,E.receiveShadow=!0,$.add(E);let O=new w(new L8(Y-0.02,X-0.02),Q.stageCarpet);O.rotation.x=-Math.PI/2,O.position.set(N,F+0.002,W),O.receiveShadow=!0,$.add(O);let R=new w(new u(0.032,0.024,X+0.01),Q.stepTrim);R.position.set(K+0.008,F-0.008,W),$.add(R);let G=new w(new u(Y+0.01,0.024,0.032),Q.stepTrim);G.position.set(N,F-0.008,q-0.008),$.add(G);let V=0.94,H=F,k=H+V/2,D=H+V,M=0.055,B=new w(new u(M,V,X),Q.doorPanelInset);B.position.set(K+0.04,k,W),B.castShadow=!0,B.receiveShadow=!0,$.add(B);let L=new w(new u(M+0.018,0.075,X+0.01),Q.doorFrame);L.position.set(K+0.04,H+0.038,W),$.add(L);let I=0.095,C=Math.floor((X-0.14)/I);for(let k0=0;k0<=C;k0++){let f=Z+0.08+k0*((X-0.16)/Math.max(1,C)),P=new w(new u(0.026,V-0.1,0.048),Q.doorLeaf);P.position.set(K+0.008,k+0.012,f),P.castShadow=!0,P.receiveShadow=!0,$.add(P)}let z=new w(new u(0.125,0.032,X+0.02),Q.doorFrame);z.position.set(K+0.042,D+0.016,W),z.castShadow=!0,z.receiveShadow=!0,$.add(z);let _=0.85,S=K+_/2+0.01,x=new w(new u(_,V,M),Q.doorPanelInset);x.position.set(S,k,q-0.04),x.castShadow=!0,x.receiveShadow=!0,$.add(x);let b=new w(new u(_+0.01,0.075,M+0.018),Q.doorFrame);b.position.set(S,H+0.038,q-0.04),$.add(b);let p=8;for(let k0=0;k0<=p;k0++){let f=K+0.07+k0*((_-0.14)/p),P=new w(new u(0.048,V-0.1,0.026),Q.doorLeaf);P.position.set(f,k+0.012,q-0.008),P.castShadow=!0,$.add(P)}let g=new w(new u(_+0.02,0.032,0.125),Q.doorFrame);g.position.set(S,D+0.016,q-0.042),g.castShadow=!0,$.add(g);let d=new w(new u(0.085,V+0.01,0.085),Q.doorFrame);d.position.set(K+0.036,k,q-0.036),d.castShadow=!0,$.add(d);let i=F+0.74,s=0.64,X0=K+0.08,W0=X0+s/2,G0=Z+0.06,C0=q-0.08,o=C0-G0,K0=(G0+C0)/2,B0=new w(new u(s,0.036,o),Q.boothDeskTop);B0.position.set(W0,i-0.018,K0),B0.castShadow=!0,B0.receiveShadow=!0,$.add(B0);for(let k0 of[G0+0.03,-2.52,-0.15,C0-0.03]){let f=new w(new u(s-0.08,i-F-0.03,0.036),Q.darkMetal);f.position.set(W0-0.02,F+(i-F-0.03)/2,k0),f.castShadow=!0,$.add(f)}let H0=-2.84,Z0=new w(new u(0.52,0.66,0.54),Q.darkMetal);Z0.position.set(W0+0.02,F+0.34,H0),Z0.castShadow=!0,$.add(Z0);for(let k0=0;k0<4;k0++){let f=F+0.16+k0*0.135,P=new w(new u(0.014,0.1,0.48),Q.pewMetal);P.position.set(W0+0.285,f,H0),$.add(P);let c=new w(new u(0.018,0.095,0.022),Q.aluminum);c.position.set(W0+0.286,f,H0-0.23),$.add(c);let $0=new w(new u(0.008,0.01,0.036),Q.boothLedAccent);$0.position.set(W0+0.292,f+0.015,H0+0.15),$.add($0)}let D0=-1.72,I0=new f0;I0.position.set(W0,i,D0),$.add(I0);let L0=new c8;L0.moveTo(-0.25,0),L0.lineTo(0.25,0),L0.lineTo(0.25,0.048),L0.lineTo(-0.08,0.115),L0.lineTo(-0.25,0.135),L0.closePath();let a=new g9(L0,{depth:0.78,bevelEnabled:!0,bevelThickness:0.008,bevelSize:0.008,bevelSegments:1});a.translate(0,0,-0.39);let E0=new w(a,Q.darkMetal);E0.castShadow=!0,I0.add(E0);for(let k0=0;k0<10;k0++){let f=-0.31+k0*0.068,P=new w(new u(0.14,0.008,0.012),Q.aluminum);P.position.set(0.1,0.085,f),P.rotation.z=-0.2,I0.add(P)}let y=new w(new L8(0.26,0.12),Q.boothScreenGlow);y.position.set(-0.14,0.142,0.02),y.rotation.y=Math.PI/2,y.rotation.order="YXZ",y.rotation.x=-0.42,I0.add(y);let Q0=new w(new u(0.018,0.008,0.52),Q.boothLedAccent);Q0.position.set(-0.04,0.118,0),I0.add(Q0);let U0=X0+0.18;for(let[k0,f]of[[-0.92,0.16],[-0.44,-0.16]]){let P=new f0;P.position.set(U0,i,k0),P.rotation.y=f,$.add(P);let c=new w(new u(0.14,0.014,0.18),Q.darkMetal);c.position.set(0,0.007,0),P.add(c);let $0=new w(new u(0.028,0.24,0.042),Q.darkMetal);$0.position.set(-0.03,0.13,0),P.add($0);let N0=new w(new u(0.024,0.275,0.455),Q.tvBezel);N0.position.set(0.01,0.305,0),N0.castShadow=!0,P.add(N0);let J0=new w(new L8(0.425,0.245),Q.boothScreenGlow);J0.rotation.y=Math.PI/2,J0.position.set(0.024,0.305,0),P.add(J0)}let S0=new w(new u(0.28,0.042,0.44),Q.darkMetal);S0.position.set(W0-0.08,i+0.021,0.06),S0.castShadow=!0,$.add(S0);let q0=new w(new u(0.09,0.006,0.16),Q.boothScreenGlow);q0.position.set(W0-0.14,i+0.044,0.06),$.add(q0);let x0=new w(new u(0.13,0.014,0.38),Q.darkMetal);x0.position.set(W0+0.18,i+0.007,-0.68),$.add(x0);function M0(k0,f){let P=new f0;P.position.set(k0,F,f),$.add(P);for(let c0=0;c0<5;c0++){let T0=c0*Math.PI*2/5,w0=new w(new u(0.28,0.024,0.032),Q.pewMetal);w0.position.set(Math.cos(T0)*0.13,0.035,Math.sin(T0)*0.13),w0.rotation.y=-T0,P.add(w0);let o0=new w(new a0(0.022,0.022,0.024,8),Q.darkMetal);o0.rotation.x=Math.PI/2,o0.position.set(Math.cos(T0)*0.25,0.022,Math.sin(T0)*0.25),P.add(o0)}let c=new w(new a0(0.026,0.03,0.4,10),Q.pewMetal);c.position.set(0,0.23,0),P.add(c);let $0=new w(new u(0.46,0.068,0.46),Q.pewSeat);$0.position.set(0,0.46,0),$0.castShadow=!0,P.add($0);let N0=new w(new u(0.032,0.34,0.06),Q.pewMetal);N0.position.set(0.22,0.62,0),N0.rotation.z=-0.14,P.add(N0);let J0=new w(new u(0.062,0.42,0.42),Q.pewSeat);J0.position.set(0.24,0.71,0),J0.rotation.z=-0.14,J0.castShadow=!0,P.add(J0)}M0(7.86,-1.72),M0(7.86,-0.68)}function ZV(J,Q,$,K,U,Z=[],q=new j(-8.03,2.08,0),Y={tvX:-5.35,tvY:3.08}){let X=new m7(14477024,1975840,0.42);Q.add(X);let N=new jJ(16774374,1.35);N.position.set(11,12.5,11.5),N.castShadow=!0,N.shadow.mapSize.set(2048,2048),N.shadow.camera.near=2,N.shadow.camera.far=40,N.shadow.camera.left=-12.5,N.shadow.camera.right=12.5,N.shadow.camera.top=12.5,N.shadow.camera.bottom=-12.5,N.shadow.bias=-0.0004,N.shadow.normalBias=0.025,Q.add(N);let W=new jJ(13359332,0.36);W.position.set(-10,7.5,-10.5),Q.add(W);let F=[],E=$.stageAimCenter||new j(-6.95,1,0);$.lampPositions.forEach((C)=>{let z=new T6(16773596,0,16,Math.PI/3.1,0.65,1.45);z.position.copy(C),z.target.position.set(E.x,0.72,E.z),z.castShadow=!0,z.shadow.mapSize.set(1024,1024),z.shadow.bias=-0.0006,z.shadow.normalBias=0.02,z.userData.baseIntensity=44,z.visible=!1,Q.add(z),Q.add(z.target),F.push(z)});let O=null;if($.wallSpotInfo)O=new T6(16773596,0,16,Math.PI/3.1,0.65,1.45),O.position.copy($.wallSpotInfo.pos),O.target.position.copy($.wallSpotInfo.target),O.castShadow=!0,O.shadow.mapSize.set(1024,1024),O.shadow.bias=-0.0006,O.shadow.normalBias=0.02,O.userData.baseIntensity=38,O.visible=!1,Q.add(O),Q.add(O.target);let R=[...F,...O?[O]:[]],G=[],V=[{x:-6.85,y:R8.height-0.22,z:0,intensity:9},{x:-4.34,y:R8.height-0.22,z:0,intensity:11.5},{x:-1.35,y:R8.height-0.22,z:0,intensity:12},{x:1.35,y:R8.height-0.22,z:0,intensity:12},{x:4.05,y:R8.height-0.22,z:0,intensity:12},{x:6.75,y:R8.height-0.22,z:0,intensity:11.5}];for(let C of V){let z=new p6(16185596,C.intensity,13.5,1.6);z.position.set(C.x,C.y,C.z),z.userData.baseIntensity=C.intensity,Q.add(z),G.push(z)}let H=U.crossPosition.x,k=U.crossPosition.y,D=U.crossPosition.z,B=[{x:H-0.038,y:k+0.36,z:D,dist:2.8,decay:2,base:2.6},{x:H-0.038,y:k-0.34,z:D,dist:2.8,decay:2,base:2.2},{x:H-0.038,y:k+0.24,z:D+0.28,dist:2.8,decay:2,base:1.9},{x:H-0.038,y:k+0.24,z:D-0.28,dist:2.8,decay:2,base:1.9},{x:H+0.14,y:k+0.18,z:D,dist:1.8,decay:2,base:0.55}].map((C)=>{let z=new p6(16773596,0,C.dist,C.decay);return z.position.set(C.x,C.y,C.z),z.userData.baseIntensity=C.base,z.visible=!1,Q.add(z),z}),L=Z.map((C)=>{let z=new T6(16776952,0,7.8,Math.PI/3.6,0.78,1.5);return z.position.copy(C),z.target.position.copy(q),z.castShadow=!0,z.shadow.mapSize.set(512,512),z.shadow.camera.near=0.25,z.shadow.camera.far=5.5,z.shadow.bias=-0.0005,z.shadow.normalBias=0.02,z.userData.baseIntensity=28,z.visible=!1,Q.add(z),Q.add(z.target),z}),I=new p6(13950700,0,6,1.7);return I.position.set(Y.tvX+0.7,Y.tvY-0.33,0),I.visible=!1,Q.add(I),{hemiLight:X,studioKey:N,studioRim:W,trussSoftboxLights:F,wallSoftboxLight:O,softboxLights:R,ceilingLights:G,crossLights:B,freeColorLights:L,tvScreenLight:I}}var qV=[{id:"warm",label:"Тёплый",r:1,g:0.945,b:0.863},{id:"neutral",label:"Белый",r:1,g:1,b:1},{id:"amber",label:"Янтарь",r:1,g:0.62,b:0.2},{id:"red",label:"Красный",r:1,g:0.22,b:0.2},{id:"blue",label:"Синий",r:0.2,g:0.48,b:1},{id:"purple",label:"Пурпур",r:0.68,g:0.28,b:1}],yZ=[{id:"off",label:"Выкл",leds:Array.from({length:4},()=>({dimmer:0,r:0,g:0,b:0,w:1}))},{id:"white",label:"Белый",leds:Array.from({length:4},()=>({dimmer:1,r:0,g:0,b:0,w:1}))},{id:"worship",label:"Поклонение",leds:[{dimmer:1,r:0.1,g:0.28,b:1,w:0.05},{dimmer:1,r:0.56,g:0.14,b:1,w:0.05},{dimmer:1,r:0.58,g:0.16,b:1,w:0.04},{dimmer:1,r:0.08,g:0.36,b:1,w:0.04}]},{id:"sunset",label:"Закат",leds:[{dimmer:1,r:1,g:0.58,b:0.12,w:0.1},{dimmer:1,r:1,g:0.38,b:0.08,w:0.08},{dimmer:1,r:0.94,g:0.16,b:0.18,w:0.04},{dimmer:1,r:0.86,g:0.14,b:0.32,w:0.04}]}],YV=[{id:"chase_wave",label:"Волна"},{id:"chase_runner",label:"Бегущий"},{id:"chase_spectrum",label:"Радуга"},{id:"chase_pulse",label:"Пульс"}],i9=new q8,a1=new q8(16777215),t1={id:"hall-1",name:"Камерный зал",shortName:"Зал 1",subtitle:"Архитектурный разрез · масштаб 1:1",meta:"16.6×6.5×3.6 м · сцена, ферма, 10 рядов, пульт",badge:"01",iconType:"chamber",hasWindows:!1,hasLedScreen:!0,screenLabel:"ТВ-экран",hasHdri:!1,hasDmxConsole:!1,hasChamberConsole:!0,crossColorPresets:qV,ledPresets:yZ,ledChases:YV,fogDensity:0.022,cameraBounds:{xMin:-7.9,xMax:7.9,zMin:-2.9,zMax:2.9,yMin:0.65,yMaxAud:3.35,yMaxBs:3.35,prosceniumX:-8.3},controls:{minDistance:0.8,maxDistance:48},defaultPreset:"hero",cameraPresets:{hero:{label:"Камера 1",orbit:!0,pos:new j(17.5,3.6,17),target:new j(0,1.35,-0.25),fov:33},section:{label:"Камера 2",orbit:!0,pos:new j(0,1.72,36.2),target:new j(0,1.72,0),fov:28},cam1:{label:"Камера 3",pos:new j(7.55,2.02,0),target:new j(-6.3,1.82,0),fov:34},cam2:{label:"Камера 4",pos:new j(-0.45,1.98,-2.94),target:new j(-6.55,1.78,0.12),fov:45}},animationShots:[{id:"dolly_rear",cameraKey:"cam1",label:"Тележка сзади",duration:7,type:"dolly",fromPos:[7.55,2.02,-1.2],toPos:[7.55,2.02,1.4],fromTarget:[-6.3,1.75,0.2],toTarget:[-6.3,1.75,-0.2],fromFov:36,toFov:36},{id:"crane_right",cameraKey:"cam2",label:"Кран справа (дальний)",duration:7.5,type:"crane",fromPos:[1.2,1.25,-2.75],toPos:[-0.65,2.85,-1.75],arcOffset:[0.3,0.25,-0.25],fromTarget:[-6.5,1.5,0.25],toTarget:[-6.95,1.55,-0.15],fromFov:43,toFov:39}],build(J){let Q=cO(J),{root:$,lights:K,materials:U,freeColorFaceMats:Z,ledMeta:q,wallNegX:Y,wallPosX:X,wallNegZ:N,wallPosZ:W,roofGroup:F}=Q,E=1.45,O={halfL:R8.length/2,halfW:R8.width/2,wallThick:R8.wallThick,audHeight:R8.height,bsHeight:R8.height,prosceniumX:-999,centerY:R8.height*0.5},R={inside:!1,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!0,enabled:!0};function G(H,k,D,M){let B=Math.max(0,Math.min(1,D?.dimmer??0)),L=Math.max(2700,Math.min(6500,D?.cct??4500)),I=B>0.002;if(P1(L,i9),H.forEach((C)=>{if(!C)return;let z=C.userData.baseIntensity||44;if(C.visible=I,I)C.color.copy(i9),C.intensity=z*M*B;else C.intensity=0}),k)if(I)k.color.copy(i9).lerp(a1,0.35),k.emissive.copy(i9),k.emissiveIntensity=(0.35+2.15*B)*M,k.roughness=0.28,k.envMapIntensity=0.7;else k.color.setHex(4737871),k.emissive.setHex(0),k.emissiveIntensity=0,k.roughness=0.52,k.envMapIntensity=0.15}function V(H,k,D){let M=K.freeColorLights[H],B=Z[H],L=Math.max(0,Math.min(1,k?.dimmer??0)),I=OK(i9,k?.r??0,k?.g??0,k?.b??0,k?.w??0),C=L>0.002&&I>0.002;if(M)if(M.visible=C,C)M.color.copy(i9),M.intensity=M.userData.baseIntensity*D*L*I;else M.intensity=0;if(B)if(C)B.color.setHex(16777215),B.emissive.copy(i9),B.emissiveIntensity=(0.45+1.85*L)*Math.max(0.7,D*0.85);else B.color.setHex(3685442),B.emissive.setHex(0),B.emissiveIntensity=0}return{root:$,lights:K,materials:U,ledMeta:q,applyState({chamberState:H=null,stageDimmer:k=null,houseDimmer:D=null,screenEnabled:M=!1,screenHasVideo:B=!1}){let L=Math.max(0,Math.min(1,H?.house?.dimmer??D??1)),I=H?.softboxes?.stage||{dimmer:k??0,cct:4500},C=H?.softboxes?.wall||{dimmer:k??0,cct:4500},z=H?.cross||{dimmer:0,r:1,g:0.945,b:0.863},_=H?.leds||yZ[0].leds,S=L>0.002,x=Math.max(Math.max(0,Math.min(1,I.dimmer??0)),Math.max(0,Math.min(1,C.dimmer??0))),b=H?.activeChase?0.85:_.reduce((I0,L0)=>{let a=Math.max((L0?.r??0)+(L0?.w??0),(L0?.g??0)+(L0?.w??0),(L0?.b??0)+(L0?.w??0));return I0+Math.max(0,Math.min(1,L0?.dimmer??0))*Math.min(1,a)},0)/4,p=Math.max(x,b),g=0.98+L*0.14,d=0.32+L*0.16,i=0.44+L*0.24,s=1.05+L*0.45+(1-L)*0.15*p,X0=0.38+L*0.14,W0=1.45-L*0.42,G0=1.32-p*0.24,C0=1.55-L*0.45,o=1.65-L*0.48;if(E=o,K.hemiLight.intensity=i,K.studioKey.intensity=s,K.studioRim.intensity=X0,G(K.trussSoftboxLights,U.softboxTrussDiffuser,I,W0),G(K.wallSoftboxLight?[K.wallSoftboxLight]:[],U.softboxWallDiffuser,C,W0),K.ceilingLights.forEach((I0)=>{I0.visible=S,I0.intensity=S?I0.userData.baseIntensity*G0*L:0}),S)U.ledTube.color.setHex(16777215),U.ledTube.emissive.setHex(16251903),U.ledTube.emissiveIntensity=(0.45+3*L)*Math.max(0.55,G0),U.ledTube.roughness=0.15,U.ledTube.envMapIntensity=0.8;else U.ledTube.color.setHex(4343371),U.ledTube.emissive.setHex(0),U.ledTube.emissiveIntensity=0,U.ledTube.roughness=0.45,U.ledTube.envMapIntensity=0.12;let K0=Math.max(0,Math.min(1,z.dimmer??0)),B0=Math.max(0,Math.min(1,z.r??1)),H0=Math.max(0,Math.min(1,z.g??0.945)),Z0=Math.max(0,Math.min(1,z.b??0.863)),D0=K0>0.002&&B0+H0+Z0>0.003;if(i9.setRGB(B0,H0,Z0,J6),K.crossLights.forEach((I0)=>{if(I0.visible=D0,D0)I0.color.copy(i9),I0.intensity=I0.userData.baseIntensity*C0*K0;else I0.intensity=0}),D0)U.crossGlow.color.copy(i9).lerp(a1,0.3),U.crossGlow.emissive.copy(i9),U.crossGlow.emissiveIntensity=(0.65+2.65*K0)*Math.max(0.85,C0*0.9),U.crossGlow.roughness=0.28,U.crossGlow.envMapIntensity=0.45;else U.crossGlow.color.setHex(1711391),U.crossGlow.emissive.setHex(0),U.crossGlow.emissiveIntensity=0,U.crossGlow.roughness=0.45,U.crossGlow.envMapIntensity=0.08;if(!H?.activeChase)for(let I0=0;I0<4;I0++)V(I0,_[I0]||yZ[0].leds[I0],o);if(!M)q.displayMesh.material=U.tvOffMat,K.tvScreenLight.visible=!1,K.tvScreenLight.intensity=0;else if(!B)q.displayMesh.material=U.tvStandbyMat,K.tvScreenLight.visible=!0,K.tvScreenLight.intensity=1.4;else q.displayMesh.material=U.tvHoleMat,K.tvScreenLight.visible=!0,K.tvScreenLight.intensity=3.2;return{exposure:g,envIntensity:d}},applyChase(H,k){let D=E;if(H==="chase_wave")for(let M=0;M<4;M++){let B=k*2.1-M*0.85,L=0.5+0.5*Math.sin(B);V(M,{dimmer:0.35+0.65*L,r:0.08+0.54*L,g:0.25+0.22*(1-L),b:1,w:0.05+0.12*L},D)}else if(H==="chase_runner"){let M=(k*2.4%4+4)%4;for(let B=0;B<4;B++){let L=Math.min(Math.abs(B-M),4-Math.abs(B-M)),I=Math.max(0.08,1-L*0.72);V(B,{dimmer:I,r:1,g:0.48*I+0.12,b:0.08,w:0.45*I*I},D)}}else if(H==="chase_spectrum")for(let M=0;M<4;M++){let B=((k*0.2+M/4)%1+1)%1;i9.setHSL(B,0.92,0.52),V(M,{dimmer:1,r:i9.r,g:i9.g,b:i9.b,w:0.04},D)}else if(H==="chase_pulse"){let M=0.5+0.5*Math.sin(k*2.2),B=0.5+0.5*Math.sin(k*2.2+Math.PI);for(let L=0;L<4;L++){let I=L<2?M:B;V(L,{dimmer:0.35+0.65*I,r:0.92*I+0.08,g:0.25*(1-I),b:0.95*(1-I)+0.18,w:0.18*I},D)}}},updateVisibility(H){let k=FK(H,O,!0),D=k.negZ!==N.visible||k.posZ!==W.visible||k.posX!==X.visible||k.negX!==Y.visible||k.roof!==F.visible;return Y.visible=k.negX,X.visible=k.posX,N.visible=k.negZ,W.visible=k.posZ,F.visible=k.roof,R={inside:k.inside,posX:k.posX,negX:k.negX,posZ:k.posZ,negZ:k.negZ,roof:k.roof,enabled:!0},D},getCutawayState(){return{...R}},dispose(){VK($)}}}};var N6={length:19.2,width:9,backstageEndX:-3.4,prosceniumFrontX:-2.85,stageApronEndX:-0.85,auditoriumHeight:5.2,backstageHeight:6.7,stageHeight:1.05,wallThick:0.36,plinthHeight:0.32,plinthOverhang:0.32};function i7(J,Q,$,K){let U=K/2,Z=new C7;return Z.moveTo(J-U,Q),Z.lineTo(J-U,$),Z.lineTo(J+U,$),Z.lineTo(J+U,Q),Z.closePath(),Z}function yJ(J,Q,$,K,U){let Z=J.attributes.position,q=J.attributes.uv;for(let Y=0;Y<Z.count;Y++)q.setXY(Y,(Z.getX(Y)-Q)/$,(Z.getY(Y)-K)/U);q.needsUpdate=!0}function e1(J,Q,$,K,U=28,Z=!1){let q=K-$,Y=(Q*Q+q*q)/(2*q),X=K-Y;for(let N=0;N<=U;N++){let W=Z?1-N/U:N/U,F=-Q+W*(2*Q),E=X+Math.sqrt(Math.max(0,Y*Y-F*F));J.lineTo(F,E)}}function NV(){let J=new f0;J.name="AuditoriumHallDiorama";let Q=HK(),$=x1(),K=b1(),U=h1(),Z=GK(),q=DK(),Y=f1(),X=p1(),N=g1(),W=u1(),F=m1(),E=d1(),O=l1(),R=c1(),G=n1(),V={birch:new g0({map:Q.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new g0({map:Q.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new g0({color:1447961,roughness:0.88,metalness:0.05}),interiorWhite:new g0({color:16053489,roughness:0.92,metalness:0,envMapIntensity:0.14,shadowSide:E9}),auditoriumCarpet:new g0({map:$.map,bumpMap:$.bumpMap,bumpScale:0.012,color:15921130,roughness:0.94,metalness:0}),stageWalnut:new g0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.006,color:16777215,roughness:0.58,metalness:0.04}),stageFasciaWood:new g0({map:U,color:15919326,roughness:0.54,metalness:0.03}),stageEdgeTrim:new g0({color:4533016,roughness:0.42,metalness:0.06}),windowFrame:new g0({color:5979944,roughness:0.72,metalness:0.04}),creamDoor:new g0({map:Q.map,color:10912608,roughness:0.64,metalness:0.03}),doorRail:new g0({color:8019007,roughness:0.58,metalness:0.03}),doorFrameDark:new g0({color:2106408,roughness:0.36,metalness:0.68}),windowGlass:new g0({color:15135482,roughness:0.05,metalness:0.14,transparent:!0,opacity:0.2,depthWrite:!1,envMapIntensity:1.6,side:E9}),techDoor:new g0({color:15132386,roughness:0.66,metalness:0.04}),techDoorFrame:new g0({color:13619146,roughness:0.62,metalness:0.08}),foyerPortalMask:new b9({colorWrite:!1,depthWrite:!1,depthTest:!0,side:C6,stencilWrite:!0,stencilRef:1,stencilFunc:gU,stencilFail:L9,stencilZFail:L9,stencilZPass:hU}),foyerFloor:new b9({map:R,color:16777215,stencilWrite:!0,stencilWriteMask:0,stencilRef:1,stencilFunc:oJ,stencilFuncMask:255,stencilFail:L9,stencilZFail:L9,stencilZPass:L9}),foyerWall:new b9({map:O,color:16777215,stencilWrite:!0,stencilWriteMask:0,stencilRef:1,stencilFunc:oJ,stencilFuncMask:255,stencilFail:L9,stencilZFail:L9,stencilZPass:L9}),foyerCeil:new b9({map:G,color:16777215,stencilWrite:!0,stencilWriteMask:0,stencilRef:1,stencilFunc:oJ,stencilFuncMask:255,stencilFail:L9,stencilZFail:L9,stencilZPass:L9}),foyerTrim:new b9({color:9604484,stencilWrite:!0,stencilWriteMask:0,stencilRef:1,stencilFunc:oJ,stencilFuncMask:255,stencilFail:L9,stencilZFail:L9,stencilZPass:L9}),foyerLightPanel:new b9({color:16775662,stencilWrite:!0,stencilWriteMask:0,stencilRef:1,stencilFunc:oJ,stencilFuncMask:255,stencilFail:L9,stencilZFail:L9,stencilZPass:L9}),blindCassette:new g0({color:15395558,roughness:0.45,metalness:0.18}),blindFabric:new g0({map:N,color:16777215,roughness:0.92,metalness:0,side:E9}),darkMetal:new g0({color:1777185,roughness:0.46,metalness:0.72}),darkMetalDouble:new g0({color:1777185,roughness:0.46,metalness:0.72,side:E9}),aluminum:new g0({color:13685976,roughness:0.28,metalness:0.88}),freeColorBadge:new g0({map:q,color:16777215,roughness:0.45,metalness:0.05}),ledScreenOffMat:new g0({map:Y,color:1448222,emissive:0,emissiveIntensity:0,roughness:0.84,metalness:0.06}),ledScreenStandbyMat:new g0({map:X,emissiveMap:X,color:16777215,emissive:16777215,emissiveIntensity:0.85,roughness:0.7,metalness:0.02}),ledScreenHoleMat:new b9({color:0,opacity:0,transparent:!1,blending:G6,fog:!1,toneMapped:!1,side:C6}),downlightTrim:new g0({color:15790316,roughness:0.42,metalness:0.12}),houseAudLens:new g0({color:5593180,emissive:0,emissiveIntensity:0,roughness:0.22}),houseStageLens:new g0({color:5593180,emissive:0,emissiveIntensity:0,roughness:0.22}),groundGrass:new g0({map:W.map,bumpMap:W.bumpMap,bumpScale:0.03,color:16777215,roughness:0.96,metalness:0}),groundHorizon:new g0({map:W.map,alphaMap:E,color:16777215,roughness:0.98,metalness:0,transparent:!0,depthWrite:!1}),courtyardPaving:new g0({map:F.map,bumpMap:F.bumpMap,bumpScale:0.014,color:16777215,roughness:0.88,metalness:0.02}),concreteCurb:new g0({color:9473156,roughness:0.86,metalness:0.02})},H=Array.from({length:4},()=>new g0({color:16774365,emissive:16765580,emissiveIntensity:2.6,roughness:0.16,metalness:0.08})),k=Array.from({length:6},()=>new g0({map:Z,emissiveMap:Z,color:16777215,emissive:16776696,emissiveIntensity:1.5,roughness:0.24,metalness:0.22}));XV(J,V);let{wallNegX:D,wallPosX:M,wallNegZ:B,wallPosZ:L,roofGroup:I,ceilingAttachments:C,rightDynamicWindows:z,leftDynamicWindows:_,foyerPortalGroup:S,foyerInteriorGroup:x,blinds:b}=WV(J,V);EV(J,V);let p=FV(C,V),g=VV(C,V,H,k),d=HV(J,V,g);$6(D,[]),$6(M,[S,x]),$6(B,[z]),$6(L,[_]),$6(I,[]),$6(J,[D,M,B,L,I,d.displayMesh]);let i=zV(J,p,g,d);return{root:J,lights:i,materials:V,par64LensMats:H,freeColorFaceMats:k,wallNegX:D,wallPosX:M,wallNegZ:B,wallPosZ:L,roofGroup:I,blinds:b,ledMeta:d}}function XV(J,Q){let $=new f0;$.name="Hall2Ground",J.add($);let K=-0.42,U=new w(new g6(78,72),Q.groundGrass);U.rotation.x=-Math.PI/2,U.position.y=K,U.receiveShadow=!0,$.add(U);let Z=new w(new fQ(77.5,148,72),Q.groundHorizon);Z.rotation.x=-Math.PI/2,Z.position.y=K-0.005,$.add(Z);let q=25.4,Y=18.8,X=0.9,N=-1.6,W=0.03,F=new w(new u(q,W,Y),Q.courtyardPaving);F.position.set(X,K+W/2,N),F.receiveShadow=!0,$.add(F);let E=0.14,O=0.048;for(let D of[-1,1]){let M=new w(new u(q+E*2,O,E),Q.concreteCurb);M.position.set(X,K+O/2,N+D*(Y/2+E/2)),M.receiveShadow=!0,$.add(M);let B=new w(new u(E,O,Y),Q.concreteCurb);B.position.set(X+D*(q/2+E/2),K+O/2,N),B.receiveShadow=!0,$.add(B)}let R=1.85,G=2.8,V=(D,M,B)=>{let L=Math.abs(M-D),I=B-(K+W),C=new w(new u(G,I,L),Q.concreteCurb);C.position.set(R,K+W+I/2,(D+M)/2),C.castShadow=!0,C.receiveShadow=!0,$.add(C)};V(-4.86,-5.6,-0.02),V(-5.6,-5.95,-0.15),V(-5.95,-6.3,-0.28);let H=-0.1-(K+W),k=new w(new u(1.4,H,0.89),Q.concreteCurb);k.position.set(1.85,K+W+H/2,5.305),k.castShadow=!0,k.receiveShadow=!0,$.add(k)}function WV(J,Q){let{length:$,width:K,backstageEndX:U,prosceniumFrontX:Z,auditoriumHeight:q,backstageHeight:Y,stageHeight:X,wallThick:N,plinthHeight:W,plinthOverhang:F}=N6,E=$/2,O=K/2,R=new f0;R.name="Hall2Shell",J.add(R);let G=new w(new u($+2*(N+F),W,K+2*(N+F)),Q.birch);G.position.set(0,-W/2-0.1,0),G.castShadow=!0,G.receiveShadow=!0,R.add(G);let V=new w(new u($+2*N,0.12,K+2*N),Q.birchDarker);V.position.set(0,-0.06,0),V.castShadow=!0,V.receiveShadow=!0,R.add(V);let H=E-Z,k=new w(new L8(H,K),Q.auditoriumCarpet);k.rotation.x=-Math.PI/2,k.position.set((Z+E)/2,0.003,0),k.receiveShadow=!0,R.add(k);function D(b0=0.94,U8=2.1){let C8=new f0,a9=0.05,A9=0.085,V9=new w(new u(b0+0.05,0.05,0.085),Q.techDoorFrame);V9.position.set(0,U8-0.025,0),V9.castShadow=!0,C8.add(V9);for(let m9 of[-1,1]){let Z6=new w(new u(0.05,U8,0.085),Q.techDoorFrame);Z6.position.set(m9*(b0/2-0.025),U8/2,0),Z6.castShadow=!0,C8.add(Z6)}let r9=b0-0.1,i8=U8-0.05-0.01,X9=new w(new u(r9,i8,0.048),Q.techDoor);X9.position.set(0,i8/2,0.004),X9.castShadow=!0,X9.receiveShadow=!0,C8.add(X9);let U9=new w(new u(r9-0.04,0.18,0.008),Q.aluminum);U9.position.set(0,0.095,0.03),C8.add(U9);let d8=-r9/2+0.11,W9=1.02,Z9=new w(new u(0.036,0.16,0.012),Q.aluminum);Z9.position.set(d8,W9,0.033),C8.add(Z9);let k9=new w(new u(0.11,0.018,0.02),Q.aluminum);k9.position.set(d8+0.045,W9+0.022,0.055),C8.add(k9);let q9=new w(new a0(0.009,0.009,0.032,8),Q.aluminum);return q9.rotation.x=Math.PI/2,q9.position.set(d8,W9+0.022,0.042),C8.add(q9),C8}function M(b0,U8,C8,{handleLen:a9=0.85,handleY:A9=1.25}={}){let V9=new f0,r9=0.055,i8=0.09,X9=new w(new u(b0,0.055,0.09),Q.doorFrameDark);X9.position.set(0,U8-0.0275,0),X9.castShadow=!0,V9.add(X9);for(let t9 of[-1,1]){let _9=new w(new u(0.055,U8,0.09),Q.doorFrameDark);_9.position.set(t9*(b0/2-0.0275),U8/2,0),_9.castShadow=!0,V9.add(_9)}let U9=(b0-0.11-0.012)/2,d8=U8-0.055,W9=0.052,Z9=0.042,k9=0.075,q9=0.14,m9=0.036,Z6=new w(new u(0.012,d8,0.028),Q.doorFrameDark);Z6.position.set(0,d8/2,0.005),V9.add(Z6);for(let t9 of[-1,1]){let _9=t9*(U9/2+0.004),S9=new f0;S9.position.set(_9,0,0.005),V9.add(S9);let S8=new w(new u(W9,d8,0.052),Q.doorFrameDark);S8.position.set(t9*(U9/2-W9/2),d8/2,0),S8.castShadow=!0,S9.add(S8);let t0=new w(new u(Z9,d8,0.052),Q.doorFrameDark);t0.position.set(-t9*(U9/2-Z9/2),d8/2,0),t0.castShadow=!0,S9.add(t0);let e9=new w(new u(U9,k9,0.052),Q.doorFrameDark);e9.position.set(0,d8-k9/2,0),S9.add(e9);let o6=new w(new u(U9,q9,0.052),Q.doorFrameDark);o6.position.set(0,q9/2,0),S9.add(o6);let y6=new w(new u(U9-0.04,m9,0.046),Q.doorFrameDark);y6.position.set(0,C8,0),S9.add(y6);let _6=U9-W9-Z9+0.01,GJ=d8-k9-q9+0.01,r7=q9+(d8-k9-q9)/2,a6=new w(new L8(_6,GJ),Q.windowGlass);a6.position.set(t9*(Z9-W9)/2,r7,0.004),S9.add(a6);let r6=-t9*(U9/2-0.085),H9=a9*0.36;for(let fJ of[-1,1]){let t6=new w(new a0(0.014,0.014,a9,12),Q.aluminum);t6.position.set(r6,A9,fJ*0.055),S9.add(t6);for(let t7 of[A9-H9,A9+H9]){let e7=new w(new a0(0.009,0.009,0.052,8),Q.aluminum);e7.rotation.x=Math.PI/2,e7.position.set(r6,t7,fJ*0.032),S9.add(e7)}}}return V9}let B=[-8.25,-6.5,-4.75],L=[-1.05,4.5,6.25,8],I=[...B,...L],C=0.98,z=2.05,_=4.2,S=[];function x(b0,U8,C8,a9,A9){let V9=_-z,r9=(z+_)/2,i8=N-0.02,X9=a9+A9*(i8/2),U9=new w(new u(C+0.02,0.04,i8),Q.interiorWhite);U9.position.set(C8,z+0.015,X9),U9.receiveShadow=!0,b0.add(U9);let d8=new w(new u(C+0.02,0.04,i8),Q.interiorWhite);d8.position.set(C8,_-0.015,X9),b0.add(d8);for(let r6 of[-1,1]){let H9=new w(new u(0.04,V9,i8),Q.interiorWhite);H9.position.set(C8+r6*(C/2-0.015),r9,X9),H9.receiveShadow=!0,b0.add(H9)}let W9=a9+A9*(N-0.1),Z9=0.055,k9=new w(new u(C,Z9,0.07),Q.windowFrame);k9.position.set(C8,_-Z9/2,W9),b0.add(k9);let q9=new w(new u(C,Z9,0.07),Q.windowFrame);q9.position.set(C8,z+Z9/2,W9),b0.add(q9);for(let r6 of[-1,1]){let H9=new w(new u(Z9,V9,0.07),Q.windowFrame);H9.position.set(C8+r6*(C/2-Z9/2),r9,W9),b0.add(H9)}let m9=3.55,Z6=new w(new u(C-0.08,0.05,0.06),Q.windowFrame);Z6.position.set(C8,m9,W9),b0.add(Z6);let t9=m9-z,_9=new w(new u(0.045,t9,0.055),Q.windowFrame);_9.position.set(C8,z+t9/2,W9),b0.add(_9);let S9=new w(new u(C-0.08,0.032,0.045),Q.windowFrame);S9.position.set(C8,2.8,W9),b0.add(S9);let S8=new w(new L8(C-0.02,V9-0.02),Q.windowGlass);if(S8.position.set(C8,r9,a9+A9*(N-0.095)),A9>0)S8.rotation.y=Math.PI;b0.add(S8);let t0=a9+A9*0.135,e9=new w(new u(C-0.04,0.075,0.072),Q.blindCassette);e9.position.set(C8,_-0.055,t0),b0.add(e9);let o6=V9-0.115,y6=z+0.03+o6/2,_6=new w(new L8(C-0.055,o6),Q.blindFabric);_6.position.set(C8,y6,t0-A9*0.008),_6.castShadow=!0,_6.receiveShadow=!0,_6.visible=!1,U8.add(_6);let GJ=_-0.105,r7=z+0.042,a6=new w(new u(C-0.05,0.024,0.022),Q.aluminum);a6.position.set(C8,GJ,t0-A9*0.012),U8.add(a6),S.push({fabricMesh:_6,bottomBar:a6,openBarY:GJ,closedBarY:r7})}let b=new f0;b.name="Hall2WallNegX",R.add(b);let p=new w(new u(N-0.08,Y,K),Q.exteriorShell);p.position.set(-E-0.08-(N-0.08)/2,Y/2,0),p.castShadow=!0,p.receiveShadow=!0,b.add(p);let g=0.94,d=2.1,i=new c8;i.moveTo(-O,X),i.lineTo(-g/2,X),i.lineTo(-g/2,X+d),i.lineTo(g/2,X+d),i.lineTo(g/2,X),i.lineTo(O,X),i.lineTo(O,Y),i.lineTo(-O,Y),i.closePath();let s=new p9(i);yJ(s,-O,K,X,Y-X),s.rotateY(Math.PI/2);let X0=new w(s,Q.interiorWhite);X0.position.set(-E+0.006,0,0),X0.receiveShadow=!0,b.add(X0);for(let b0 of[-1,1]){let U8=new w(new u(0.09,d,0.03),Q.interiorWhite);U8.position.set(-E-0.038,X+d/2,b0*(g/2)),U8.receiveShadow=!0,b.add(U8)}let W0=new w(new u(0.09,0.03,g+0.03),Q.interiorWhite);W0.position.set(-E-0.038,X+d,0),b.add(W0);let G0=D(g,d);G0.rotation.y=Math.PI/2,G0.position.set(-E-0.04,X,0),b.add(G0);let C0=new f0;C0.name="Hall2WallNegZ",R.add(C0);let o=0.8,K0=2.9,B0=K0-o,H0=(o+K0)/2,Z0=2.95,D0=new c8;D0.moveTo(-E-N,0),D0.lineTo(o,0),D0.lineTo(o,Z0),D0.lineTo(K0,Z0),D0.lineTo(K0,0),D0.lineTo(E+N,0),D0.lineTo(E+N,q),D0.lineTo(Z,q),D0.lineTo(Z,Y),D0.lineTo(-E-N,Y),D0.closePath();for(let b0 of I)D0.holes.push(i7(b0,z,_,C));let I0=new g9(D0,{depth:N,bevelEnabled:!1}),L0=new w(I0,Q.exteriorShell);L0.position.set(0,0,-O-N),L0.castShadow=!0,L0.receiveShadow=!0,C0.add(L0);let a=new c8;a.moveTo(-E,X),a.lineTo(U,X),a.lineTo(U,Y),a.lineTo(-E,Y),a.closePath();for(let b0 of B)a.holes.push(i7(b0,z,_,C));let E0=new p9(a);yJ(E0,-E,U- -E,X,Y-X);let y=new w(E0,Q.interiorWhite);y.position.set(0,0,-O+0.006),y.receiveShadow=!0,C0.add(y);let Q0=new c8;Q0.moveTo(Z,0),Q0.lineTo(o,0),Q0.lineTo(o,Z0),Q0.lineTo(K0,Z0),Q0.lineTo(K0,0),Q0.lineTo(E,0),Q0.lineTo(E,q),Q0.lineTo(Z,q),Q0.closePath();for(let b0 of L)Q0.holes.push(i7(b0,z,_,C));let U0=new p9(Q0);yJ(U0,Z,H,0,q);let S0=new w(U0,Q.interiorWhite);S0.position.set(0,0,-O+0.006),S0.receiveShadow=!0,C0.add(S0);let q0=new f0;q0.name="Hall2RightDynamicWindows",C0.add(q0);for(let b0 of I)x(C0,q0,b0,-O,-1);let x0=N-0.02;for(let b0 of[o+0.015,K0-0.015]){let U8=new w(new u(0.03,Z0,x0),Q.interiorWhite);U8.position.set(b0,Z0/2,-O-x0/2),U8.receiveShadow=!0,C0.add(U8)}let M0=new w(new u(B0,0.03,x0),Q.interiorWhite);M0.position.set(H0,Z0-0.015,-O-x0/2),C0.add(M0);let k0=M(B0,Z0,2.32,{handleLen:0.85,handleY:1.25});k0.position.set(H0,0,-O-0.22),C0.add(k0);let f=-O-0.095,P=new w(new u(B0-0.04,0.08,0.075),Q.blindCassette);P.position.set(H0,Z0-0.055,f),C0.add(P);let c=Z0-0.11,$0=new w(new L8(B0-0.05,c),Q.blindFabric);$0.position.set(H0,0.03+c/2,f+0.008),$0.castShadow=!0,$0.receiveShadow=!0,$0.visible=!1,q0.add($0);let N0=Z0-0.1,J0=0.042,c0=new w(new u(B0-0.045,0.026,0.024),Q.aluminum);c0.position.set(H0,N0,f+0.012),q0.add(c0),S.push({fabricMesh:$0,bottomBar:c0,openBarY:N0,closedBarY:J0});let T0=Z-U,w0=2.95,o0=4.02,O0=4.58,_0=new c8;_0.moveTo(-O,X),_0.lineTo(-w0,X),_0.lineTo(-w0,o0),e1(_0,w0,o0,O0,28,!1),_0.lineTo(w0,X),_0.lineTo(O,X),_0.lineTo(O,Y),_0.lineTo(-O,Y),_0.closePath();let e0=new g9(_0,{depth:T0,bevelEnabled:!1});e0.rotateY(Math.PI/2);let d0=e0.attributes.position,h0=e0.attributes.uv;for(let b0=0;b0<d0.count;b0++)h0.setXY(b0,(d0.getZ(b0)+O)/K,(d0.getY(b0)-X)/(Y-X));h0.needsUpdate=!0;let $8=new w(e0,Q.interiorWhite);$8.position.set(U,0,0),$8.castShadow=!0,$8.receiveShadow=!0,R.add($8);let J8=new c8;J8.moveTo(-O,X),J8.lineTo(-w0,X),J8.lineTo(-w0,o0),e1(J8,w0,o0,O0,28,!1),J8.lineTo(w0,X),J8.lineTo(O,X),J8.lineTo(O,q),J8.lineTo(-O,q),J8.closePath();let T8=new p9(J8);yJ(T8,-O,K,X,q-X),T8.rotateY(Math.PI/2);let m=new w(T8,Q.interiorWhite);m.position.set(Z+0.006,0,0),m.receiveShadow=!0,R.add(m);let R0=new p9(_0);yJ(R0,-O,K,X,Y-X),R0.rotateY(-Math.PI/2);let Y0=new w(R0,Q.interiorWhite);Y0.position.set(U-0.006,0,0),Y0.receiveShadow=!0,R.add(Y0);let F0=new f0;F0.name="Hall2RoofCutaway",R.add(F0);let y0=new f0;y0.name="Hall2CeilingAttachments",F0.add(y0);let v0=Z+0.048-(-E-N),Q8=new w(new u(v0,N,K+2*N),Q.exteriorShell);Q8.position.set((-E-N+Z+0.048)/2,Y+N/2,0),Q8.castShadow=!0,Q8.receiveShadow=!0,F0.add(Q8);let A8=U- -E,g8=new w(new L8(A8,K),Q.interiorWhite);g8.rotation.x=Math.PI/2,g8.position.set((-E+U)/2,Y-0.005,0),g8.receiveShadow=!0,F0.add(g8);let k8=E+N-Z,Q9=new w(new u(k8,N,K+2*N),Q.exteriorShell);Q9.position.set((Z+E+N)/2,q+N/2,0),Q9.castShadow=!0,Q9.receiveShadow=!0,F0.add(Q9);let $9=new w(new L8(H,K),Q.interiorWhite);$9.rotation.x=Math.PI/2,$9.position.set((Z+E)/2,q-0.005,0),$9.receiveShadow=!0,F0.add($9);let n8=new w(new u(0.044,Y-(q+N),K+2*N),Q.exteriorShell);n8.position.set(Z+0.026,(q+N+Y)/2,0),n8.castShadow=!0,n8.receiveShadow=!0,F0.add(n8);let Y8=new f0;Y8.name="Hall2WallPosZ",R.add(Y8);let y8=1.38,m8=2.32,z9=(y8+m8)/2,K9=2.1,M9=new c8;M9.moveTo(-E-N,0),M9.lineTo(y8,0),M9.lineTo(y8,K9),M9.lineTo(m8,K9),M9.lineTo(m8,0),M9.lineTo(E+N,0),M9.lineTo(E+N,q),M9.lineTo(Z,q),M9.lineTo(Z,Y),M9.lineTo(-E-N,Y),M9.closePath();for(let b0 of I)M9.holes.push(i7(b0,z,_,C));let M6=new g9(M9,{depth:N,bevelEnabled:!1}),X6=new w(M6,Q.exteriorShell);X6.position.set(0,0,O),X6.castShadow=!0,X6.receiveShadow=!0,Y8.add(X6);let u9=new c8;u9.moveTo(-U,X),u9.lineTo(E,X),u9.lineTo(E,Y),u9.lineTo(-U,Y),u9.closePath();for(let b0 of B)u9.holes.push(i7(-b0,z,_,C));let c6=new p9(u9);yJ(c6,-U,E- -U,X,Y-X),c6.rotateY(Math.PI);let n6=new w(c6,Q.interiorWhite);n6.position.set(0,0,O-0.008),n6.castShadow=!0,n6.receiveShadow=!0,Y8.add(n6);let T9=new c8;T9.moveTo(-E,0),T9.lineTo(-m8,0),T9.lineTo(-m8,K9),T9.lineTo(-y8,K9),T9.lineTo(-y8,0),T9.lineTo(-Z,0),T9.lineTo(-Z,q),T9.lineTo(-E,q),T9.closePath();for(let b0 of L)T9.holes.push(i7(-b0,z,_,C));let HJ=new p9(T9);yJ(HJ,-E,H,0,q),HJ.rotateY(Math.PI);let j6=new w(HJ,Q.interiorWhite);j6.position.set(0,0,O-0.008),j6.castShadow=!0,j6.receiveShadow=!0,Y8.add(j6);let s6=new f0;s6.name="Hall2LeftDynamicWindows",Y8.add(s6);for(let b0 of I)x(Y8,s6,b0,O-0.008,1);for(let b0 of[y8,m8]){let U8=new w(new u(0.04,K9,0.2),Q.interiorWhite);U8.position.set(b0,K9/2,O+0.08),U8.castShadow=!0,Y8.add(U8)}let T=new w(new u(m8-y8+0.04,0.04,0.2),Q.interiorWhite);T.position.set(z9,K9,O+0.08),T.castShadow=!0,Y8.add(T);let l=new w(new u(m8-y8+0.08,K9+0.06,0.05),Q.darkMetal);l.position.set(z9,K9/2,O+N-0.04),l.castShadow=!0,Y8.add(l);let e=D(m8-y8,K9);e.rotation.y=Math.PI,e.position.set(z9,0,O+0.08),Y8.add(e);let r=new f0;r.name="Hall2WallPosX",R.add(r);let n=-0.8,z0=0.8,j0=(n+z0)/2,l0=z0-n,m0=2.25,s0=new c8;s0.moveTo(-O,0),s0.lineTo(n,0),s0.lineTo(n,m0),s0.lineTo(z0,m0),s0.lineTo(z0,0),s0.lineTo(O,0),s0.lineTo(O,q),s0.lineTo(-O,q),s0.closePath();let K8=new g9(s0,{depth:N,bevelEnabled:!1});K8.rotateY(-Math.PI/2);let i0=new w(K8,Q.exteriorShell);i0.position.set(E+N,0,0),i0.castShadow=!0,i0.receiveShadow=!0,r.add(i0);let N8=new p9(s0);yJ(N8,-O,K,0,q),N8.rotateY(-Math.PI/2);let O8=new w(N8,Q.interiorWhite);O8.position.set(E-0.008,0,0),O8.castShadow=!0,O8.receiveShadow=!0,r.add(O8);for(let b0 of[n,z0]){let U8=new w(new u(N+0.02,m0,0.04),Q.interiorWhite);U8.position.set(E+N/2,m0/2,b0),U8.castShadow=!0,r.add(U8)}let x8=new w(new u(N+0.02,0.04,l0+0.04),Q.interiorWhite);x8.position.set(E+N/2,m0,j0),x8.castShadow=!0,r.add(x8);let j8=M(l0,m0,1.82,{handleLen:0.65,handleY:1.05});j8.rotation.y=-Math.PI/2,j8.position.set(E+0.14,0,j0),r.add(j8);let X8=new w(new u(N,0.012,l0),Q.doorFrameDark);X8.position.set(E+N/2,0.006,j0),X8.receiveShadow=!0,r.add(X8);let r0=new f0;r0.name="Hall2FoyerPortal",r0.rotation.y=-Math.PI/2,r0.position.set(E+0.14,0,j0),r.add(r0);{let U8=(l0-0.11-0.012)/2,C8=m0-0.055,a9=0.052,A9=0.042,V9=0.075,r9=0.14,i8=U8-0.052-0.042+0.01,X9=C8-0.075-0.14+0.01,U9=0.14+(C8-0.075-0.14)/2;for(let d8 of[-1,1]){let W9=d8*(U8/2+0.004)+d8*-0.009999999999999995/2,Z9=new w(new L8(i8,X9),Q.foyerPortalMask);Z9.position.set(W9,U9,0.005),Z9.renderOrder=1,Z9.castShadow=!1,Z9.receiveShadow=!1,r0.add(Z9)}}let s8=new f0;s8.name="Hall2FoyerPortalInterior",r.add(s8);let G8=2.45,N9=3.2,j9=3.2,F9=E+0.15,W6=F9+G8,V0=F9+G8/2,Z8=(b0)=>{return b0.renderOrder=2,b0.castShadow=!1,b0.receiveShadow=!1,s8.add(b0),b0},a8=new w(new L8(G8,N9),Q.foyerFloor);a8.rotation.x=-Math.PI/2,a8.position.set(V0,0.005,j0),Z8(a8);let D8=new w(new L8(G8,N9),Q.foyerCeil);D8.rotation.x=Math.PI/2,D8.position.set(V0,j9,j0),Z8(D8);let B8=new w(new L8(N9,j9),Q.foyerWall);B8.rotation.y=-Math.PI/2,B8.position.set(W6,j9/2,j0),Z8(B8);for(let b0 of[-1,1]){let U8=new w(new L8(G8,j9),Q.foyerWall);U8.rotation.y=b0<0?0:Math.PI,U8.position.set(V0,j9/2,j0+b0*(N9/2)),Z8(U8)}let r8=1.1,A0=0.45,p0=new w(new u(A0+0.08,0.018,r8+0.08),Q.foyerTrim);p0.position.set(V0+0.1,j9-0.01,j0),Z8(p0);let K6=new w(new L8(A0,r8),Q.foyerLightPanel);K6.rotation.x=Math.PI/2,K6.position.set(V0+0.1,j9-0.02,j0),Z8(K6);let O9=0.09,U6=new w(new u(0.02,O9,N9),Q.foyerTrim);U6.position.set(W6-0.01,O9/2+0.005,j0),Z8(U6);for(let b0 of[-1,1]){let U8=new w(new u(G8,O9,0.02),Q.foyerTrim);U8.position.set(V0,O9/2+0.005,j0+b0*(N9/2-0.01)),Z8(U8)}let i6=1.12,k6=2.24,S6=W6-0.016,o9=new w(new u(0.026,0.055,i6+0.11),Q.foyerTrim);o9.position.set(S6,k6,j0),Z8(o9);for(let b0 of[-1,1]){let U8=new w(new u(0.026,k6,0.055),Q.foyerTrim);U8.position.set(S6,k6/2,j0+b0*(i6/2+0.0275)),Z8(U8)}return{wallNegX:b,wallPosX:r,wallNegZ:C0,wallPosZ:Y8,roofGroup:F0,ceilingAttachments:y0,rightDynamicWindows:q0,leftDynamicWindows:s6,foyerPortalGroup:r0,foyerInteriorGroup:s8,blinds:S}}function EV(J,Q){let{length:$,width:K,prosceniumFrontX:U,stageApronEndX:Z,stageHeight:q,wallThick:Y}=N6,X=$/2,N=K/2,W=new f0;W.name="Hall2Stage",J.add(W);let F=U- -X,E=new w(new u(F,q,K),Q.exteriorShell);E.position.set((-X+U)/2,q/2,0),E.castShadow=!0,E.receiveShadow=!0,W.add(E);let O=new w(new L8(F,K),Q.stageWalnut);O.rotation.x=-Math.PI/2,O.position.set((-X+U)/2,q+0.003,0),O.receiveShadow=!0,W.add(O);function R(S,x,b,p,g){let d=new L8(S,x);d.rotateX(-Math.PI/2);let i=d.attributes.position,s=d.attributes.uv;for(let W0=0;W0<i.count;W0++){let G0=b+i.getX(W0),C0=p+i.getZ(W0);s.setXY(W0,(G0+X)/F,(C0+N)/K)}s.needsUpdate=!0;let X0=new w(d,Q.stageWalnut);return X0.position.set(b,g+0.003,p),X0.receiveShadow=!0,X0}let G=Z-U,V=6.04,H=(U+Z)/2,k=new w(new u(G,q,V),Q.stageFasciaWood);k.position.set(H,q/2,0),k.castShadow=!0,k.receiveShadow=!0,W.add(k),W.add(R(G,V,H,0,q));let D=new w(new u(0.055,0.042,V+0.05),Q.stageEdgeTrim);D.position.set(Z+0.014,q-0.016,0),D.castShadow=!0,D.receiveShadow=!0,W.add(D);for(let S of[-1,1]){let x=new w(new u(G+0.02,0.042,0.042),Q.stageEdgeTrim);x.position.set(H,q-0.016,S*(V/2+0.008)),x.castShadow=!0,x.receiveShadow=!0,W.add(x)}let M=new w(new u(0.028,0.095,V+0.02),Q.stageEdgeTrim);M.position.set(Z+0.014,0.0475,0),M.receiveShadow=!0,W.add(M);let B=new w(new u(0.02,0.065,V),Q.stageEdgeTrim);B.position.set(Z+0.01,q-0.072,0),B.receiveShadow=!0,W.add(B);let L=q-0.18;for(let S of[-2.97,-1.5,0,1.5,2.97]){let x=new w(new u(0.022,L,0.075),Q.stageEdgeTrim);x.position.set(Z+0.011,0.095+L/2,S),x.castShadow=!0,x.receiveShadow=!0,W.add(x)}let I=6,C=q/I,z=0.28,_=N-3.02;for(let S of[-1,1]){let x=S*(3.02+_/2);for(let b=0;b<I;b++){let p=(b+1)*C,g=Z-b*z,d=g-U,i=new w(new u(d,p,_),Q.stageFasciaWood);i.position.set(U+d/2,p/2,x),i.castShadow=!0,i.receiveShadow=!0,W.add(i),W.add(R(d,_,U+d/2,x,p));let s=new w(new u(0.036,0.028,_+0.012),Q.stageEdgeTrim);s.position.set(g+0.006,p-0.011,x),s.castShadow=!0,s.receiveShadow=!0,W.add(s)}}}function FV(J,Q){let{auditoriumHeight:$,backstageHeight:K}=N6,U=new f0;U.name="Hall2CeilingFixtures",J.add(U);let Z=new a0(0.135,0.142,0.014,18),q=new a0(0.096,0.104,0.018,16),Y=new g6(0.092,16);function X(G,V,H,k){let D=new w(Z,Q.downlightTrim);D.position.set(G,V-0.009,H),U.add(D);let M=new w(q,Q.darkMetal);M.position.set(G,V-0.012,H),U.add(M);let B=new w(Y,k);B.rotation.x=Math.PI/2,B.position.set(G,V-0.022,H),U.add(B)}let N=[-0.65,3.65,7.85],W=[-2.85,0,2.85],F=[];for(let G of N)for(let V of W)X(G,$,V,Q.houseAudLens),F.push({x:G,y:$-0.04,z:V});let E=[-7.85,-4.65],O=[-2.85,0,2.85],R=[];for(let G of E)for(let V of O)X(G,K,V,Q.houseStageLens),R.push({x:G,y:K-0.04,z:V});return{audDownlights:F,bsDownlights:R}}function JY(J,Q=0.018){let $=new f0,K=Q+0.016,U=new w(new z6(Q+0.008,0.01,8,18),J.aluminum);U.scale.set(1,1,1.75),$.add(U);let Z=new w(new u(0.026,0.024,0.036),J.aluminum);Z.position.set(K+0.004,0.004,0),$.add(Z);let q=new w(new u(0.014,0.056,0.016),J.darkMetal);q.position.set(K+0.028,0.004,0),q.rotation.x=0.35,$.add(q);let Y=0.075,X=new w(new a0(0.009,0.009,Y,10),J.aluminum);return X.position.set(0,-K-Y/2,0),$.add(X),{group:$,pinTipY:-K-Y}}function QY(J,Q,$,K,U,Z,q=18){let Y=new f0;J.add(Y);let X=-K/2,N=0.13,W=0.018,F=new a0(W,W,K,10);F.rotateX(Math.PI/2);for(let[H,k]of[[-N,-N],[N,-N],[-N,N],[N,N]]){let D=new w(F,Z.aluminum);D.position.set(Q+H,$+k,0),D.castShadow=!0,Y.add(D)}let E=new j(0,1,0);function O(H,k,D=0.009){let M=new j().subVectors(k,H),B=M.length(),L=new w(new a0(D,D,B,6),Z.aluminum);L.position.copy(H).add(k).multiplyScalar(0.5),L.quaternion.setFromUnitVectors(E,M.normalize()),Y.add(L)}let R=K/q;for(let H=0;H<=q;H++){let k=X+H*R;if(H===0||H===q||H%2===0){let D=new j(Q-N,$-N,k),M=new j(Q+N,$-N,k),B=new j(Q+N,$+N,k),L=new j(Q-N,$+N,k);O(D,M,0.011),O(M,B,0.011),O(B,L,0.011),O(L,D,0.011)}if(H<q){let D=k+R,M=H%2===0;O(new j(Q+N,$+(M?-N:N),k),new j(Q+N,$+(M?N:-N),D)),O(new j(Q-N,$+(M?N:-N),k),new j(Q-N,$+(M?-N:N),D)),O(new j(Q+(M?-N:N),$+N,k),new j(Q+(M?N:-N),$+N,D)),O(new j(Q+(M?N:-N),$-N,k),new j(Q+(M?-N:N),$-N,D))}}let G=Math.max(0.08,U-($+N)),V=Math.min(K*0.42,K/2-0.35);for(let H of[-V,0,V]){let k=new w(new a0(0.015,0.015,G,8),Z.darkMetal);k.position.set(Q,$+N+G/2,H),Y.add(k);let D=new w(new u(0.18,0.025,0.18),Z.darkMetal);D.position.set(Q,U-0.014,H),Y.add(D)}return{group:Y,halfBox:N,chordRadius:W}}function OV(J,Q){let $=new f0,K=new w(new a0(0.082,0.082,0.255,18),J.darkMetal);K.rotation.x=Math.PI/2,K.position.set(0,0,0.0025),K.castShadow=!0,$.add(K);let U=new w(new a0(0.082,0.082,0.072,18,1,!0),J.darkMetalDouble);U.rotation.x=Math.PI/2,U.position.set(0,0,0.164),U.castShadow=!0,$.add(U);let Z=new w(new a0(0.088,0.088,0.04,18),J.darkMetal);Z.rotation.x=Math.PI/2,Z.position.set(0,0,-0.085),$.add(Z);let q=new w(new h7(0.082,16,10,0,Math.PI*2,0,Math.PI/2),J.darkMetal);q.rotation.x=-Math.PI/2,q.position.set(0,0,-0.125),q.castShadow=!0,$.add(q);let Y=new w(new z6(0.081,0.007,8,20),J.darkMetal);Y.position.set(0,0,0.198),$.add(Y);let X=new w(new h7(0.074,16,10,0,Math.PI*2,0,Math.PI*0.48),Q);X.rotation.x=Math.PI/2,X.scale.set(1,1,0.34),X.position.set(0,0,0.156),$.add(X);let N=0.202,W=0.195,F=0.018;for(let E of[-1,1]){let O=new w(new u(W,F,0.006),J.darkMetal);O.position.set(0,E*(W/2-F/2),N),$.add(O);let R=new w(new u(F,W,0.006),J.darkMetal);R.position.set(E*(W/2-F/2),0,N),$.add(R);let G=new w(new u(0.028,0.014,0.018),J.aluminum);G.position.set(0,E*(W/2+0.004),N-0.004),$.add(G)}return $}function VV(J,Q,$,K){let U=new f0;U.name="Hall2TrussesAndLights",J.add(U);let Z=2.35,q=4.58,Y=QY(U,Z,q,6.4,N6.auditoriumHeight,Q,18),X=[-2.4,-0.8,0.8,2.4],N=[],W=Z-Y.halfBox,F=q-Y.halfBox;X.forEach((M,B)=>{let L=new f0;L.position.set(W,F,M),U.add(L);let{group:I,pinTipY:C}=JY(Q,Y.chordRadius);I.rotation.y=Math.PI,L.add(I);let z=-0.145,_=new j(W,F+C+z,M),S=new j(-2.4,2.15,M*0.72),x=new j().subVectors(S,_),b=Math.hypot(x.x,x.z),p=x.clone().normalize();N.push(_.clone().addScaledVector(p,0.25));let g=new f0;g.position.set(0,C,0),g.rotation.y=Math.atan2(x.x,x.z),L.add(g);let d=new w(new u(0.228,0.018,0.024),Q.darkMetal);d.position.set(0,-0.011,0),g.add(d);for(let s of[-1,1]){let X0=new w(new u(0.018,0.145,0.024),Q.darkMetal);X0.position.set(s*0.105,-0.078,0),g.add(X0);let W0=new w(new a0(0.021,0.021,0.022,10),Q.darkMetal);W0.rotation.z=Math.PI/2,W0.position.set(s*0.122,z,0),g.add(W0)}let i=OV(Q,$[B]);i.position.set(0,z,0),i.rotation.x=Math.atan2(-x.y,b),g.add(i)});let E=-6.1,O=4.62,R=QY(U,E,O,6,N6.backstageHeight,Q,18),G=[-2.5,-1.5,-0.5,0.5,1.5,2.5],V=[],H=E+R.halfBox,k=O-R.halfBox;G.forEach((M,B)=>{let L=new f0;L.position.set(H,k,M),U.add(L);let{group:I,pinTipY:C}=JY(Q,R.chordRadius);L.add(I);let z=-0.175,_=new j(H,k+C+z,M),S=new j(-2.2,1.85,M*0.85),x=new j().subVectors(S,_),b=Math.hypot(x.x,x.z),p=x.clone().normalize();V.push(_.clone().addScaledVector(p,0.14));let g=new f0;g.position.set(0,C,0),g.rotation.y=Math.atan2(x.x,x.z),L.add(g);let d=new w(new u(0.325,0.02,0.026),Q.darkMetal);d.position.set(0,-0.012,0),g.add(d);let i=new w(new u(0.3,0.018,0.024),Q.darkMetal);i.position.set(0,-0.036,-0.058),i.rotation.x=0.25,g.add(i);for(let X0 of[-1,1]){let W0=new w(new u(0.018,0.175,0.026),Q.darkMetal);W0.position.set(X0*0.154,-0.095,0),g.add(W0);let G0=new w(new u(0.016,0.155,0.024),Q.darkMetal);G0.position.set(X0*0.142,-0.105,-0.028),G0.rotation.x=-0.3,g.add(G0);let C0=new w(new a0(0.028,0.028,0.026,10),Q.darkMetal);C0.rotation.z=Math.PI/2,C0.position.set(X0*0.172,z,0),g.add(C0)}let s=uQ(Q,K[B]);s.position.set(0,z,0),s.rotation.x=Math.atan2(-x.y,b),g.add(s)});function D(M,B,L){let I=new f0;I.position.set(M,B,0);let C=new w(new u(0.06,0.08,0.06),Q.darkMetal);C.position.set(0,0.09,0),I.add(C);let z=new w(new u(0.11,0.085,0.09),Q.darkMetal);I.add(z);let _=new w(new a0(0.028,0.032,0.055,14),Q.darkMetal);_.rotation.z=Math.PI/2,_.position.set(L*0.075,0,0),I.add(_),U.add(I)}return D(Z-0.11,q-0.22,-1),D(E+0.11,O-0.22,1),{frontTrussX:Z,frontTrussY:q,backTrussX:E,backTrussY:O,frontParZs:X,backParZs:G,frontParTips:N,backParTips:V}}function HV(J,Q,$){let K=new f0;K.name="Hall2LedScreen16x9",J.add(K);let U=N6.stageHeight,Z=$.backTrussX,q=4.8,Y=2.7,X=U+0.032,N=X+Y/2,W=new w(new u(0.11,Y+0.06,q+0.06),Q.darkMetal);W.position.set(Z,N,0),W.castShadow=!0,W.receiveShadow=!0,K.add(W);let F=new w(new L8(q,Y),Q.ledScreenOffMat);F.name="Hall2LedDisplayFace",F.rotation.y=Math.PI/2,F.position.set(Z+0.058,N,0),K.add(F);let E=Z-0.062;for(let H=0;H<=8;H++){let k=-q/2+H*q/8,D=new w(new u(0.025,Y,0.024),Q.exteriorShell);D.position.set(E,N,k),K.add(D)}for(let H=0;H<=5;H++){let k=X+H*Y/5,D=new w(new u(0.025,0.024,q),Q.exteriorShell);D.position.set(E,k,0),K.add(D)}let O=new w(new u(0.09,0.42,0.64),Q.exteriorShell);O.position.set(Z-0.1,X+0.55,0),K.add(O);let R=Z-0.17,V=X+Y-0.22-U;for(let H of[-1.85,0,1.85]){let k=new w(new u(0.065,V,0.065),Q.darkMetal);k.position.set(R,U+V/2,H),k.castShadow=!0,K.add(k);let D=new w(new u(0.62,0.045,0.12),Q.darkMetal);D.position.set(Z-0.35,U+0.0225,H),D.castShadow=!0,K.add(D);for(let C of[U+0.55,U+2.15]){let z=new w(new u(0.11,0.04,0.04),Q.darkMetal);z.position.set(Z-0.115,C,H),z.castShadow=!0,K.add(z)}let M=new j(R,U+1.05,H),B=new j(Z-0.61,U+0.04,H),L=new j().subVectors(B,M),I=new w(new u(0.036,L.length(),0.036),Q.darkMetal);I.position.copy(M).add(B).multiplyScalar(0.5),I.quaternion.setFromUnitVectors(new j(0,1,0),L.clone().normalize()),I.castShadow=!0,K.add(I)}return{screenX:Z,screenCenterY:N,screenW:q,screenH:Y,displayMesh:F}}var GV=[{id:"warm",label:"Тёплый",r:1,g:0.945,b:0.863},{id:"neutral",label:"Белый",r:1,g:1,b:1},{id:"amber",label:"Янтарь",r:1,g:0.667,b:0.267},{id:"blue",label:"Синий",r:0.231,g:0.486,b:1},{id:"purple",label:"Пурпур",r:0.659,g:0.298,b:1},{id:"teal",label:"Бирюза",r:0.18,g:0.902,b:0.773}],DV=[{id:"off",label:"Выкл",values:[0,0,0,0]},{id:"dim",label:"50%",values:[0.5,0.5,0.5,0.5]},{id:"center",label:"Центр",values:[0.45,1,1,0.45]},{id:"full",label:"100%",values:[1,1,1,1]}],vZ=[{id:"off",label:"Выкл",leds:Array.from({length:6},()=>({dimmer:0,r:0,g:0,b:0,w:1}))},{id:"white",label:"Белый",leds:Array.from({length:6},()=>({dimmer:1,r:0,g:0,b:0,w:1}))},{id:"worship",label:"Поклонение",leds:[{dimmer:1,r:0.1,g:0.25,b:1,w:0.04},{dimmer:1,r:0.58,g:0.14,b:1,w:0.04},{dimmer:1,r:0.08,g:0.32,b:1,w:0.05},{dimmer:1,r:0.08,g:0.32,b:1,w:0.05},{dimmer:1,r:0.58,g:0.14,b:1,w:0.04},{dimmer:1,r:0.1,g:0.25,b:1,w:0.04}]},{id:"sunset",label:"Закат",leds:[{dimmer:1,r:0.95,g:0.18,b:0.12,w:0.04},{dimmer:1,r:1,g:0.42,b:0.06,w:0.08},{dimmer:1,r:1,g:0.68,b:0.14,w:0.12},{dimmer:1,r:1,g:0.68,b:0.14,w:0.12},{dimmer:1,r:1,g:0.36,b:0.14,w:0.06},{dimmer:1,r:0.86,g:0.12,b:0.28,w:0.04}]}],RV=[{id:"chase_wave",label:"Волна"},{id:"chase_runner",label:"Бегущий"},{id:"chase_spectrum",label:"Радуга"},{id:"chase_pulse",label:"Пульс"}],d6=new q8;function zV(J,Q,$,K){let U=new m7(16054008,12894392,0.34);J.add(U);let Z=new jJ(16774368,2.1);Z.position.set(5,14.5,-19.5),Z.target.position.set(0,1,0),Z.castShadow=!0,Z.shadow.mapSize.set(2048,2048),Z.shadow.camera.near=2,Z.shadow.camera.far=52,Z.shadow.camera.left=-16,Z.shadow.camera.right=16,Z.shadow.camera.top=16,Z.shadow.camera.bottom=-16,Z.shadow.bias=-0.0006,Z.shadow.normalBias=0.025,J.add(Z),J.add(Z.target);let q=new jJ(16774890,0.55);q.position.set(16,15,16),q.castShadow=!1,J.add(q);let Y=[];for(let E of Q.audDownlights){let O=new T6(16773596,18,11.5,Math.PI/2.65,0.78,1.55);O.position.set(E.x,E.y,E.z),O.target.position.set(E.x,0,E.z),O.castShadow=!1,O.userData.baseIntensity=18,J.add(O),J.add(O.target),Y.push(O)}let X=[];for(let E of Q.bsDownlights){let O=new T6(16773596,20,12.5,Math.PI/2.65,0.78,1.55);O.position.set(E.x,E.y,E.z),O.target.position.set(E.x,N6.stageHeight,E.z),O.castShadow=!1,O.userData.baseIntensity=20,J.add(O),J.add(O.target),X.push(O)}let N=[];$.frontParZs.forEach((E,O)=>{let R=$.frontParTips?.[O],G=new T6(16770236,54,15.5,Math.PI/7.5,0.56,1.42);if(R)G.position.copy(R);else G.position.set(2.02,4.2,E);G.target.position.set(-2.15,1.35,E*0.78),G.castShadow=!0,G.shadow.mapSize.set(512,512),G.shadow.camera.near=0.35,G.shadow.bias=-0.0006,G.shadow.normalBias=0.025,G.userData.baseIntensity=54,J.add(G),J.add(G.target),N.push(G)});let W=[];$.backParZs.forEach((E,O)=>{let R=$.backParTips?.[O],G=new T6(16776952,34,8.6,Math.PI/5.4,0.78,1.5);if(R)G.position.copy(R);else G.position.set($.backTrussX+0.25,$.backTrussY-0.3,E);if(G.target.position.set(-3.6,1.05,E*0.62),G.castShadow=O===1||O===4,G.castShadow)G.shadow.mapSize.set(512,512),G.shadow.camera.near=0.4,G.shadow.camera.far=10,G.shadow.bias=-0.0005,G.shadow.normalBias=0.025;G.userData.baseIntensity=34,J.add(G),J.add(G.target),W.push(G)});let F=new p6(13687012,7.5,8.5,1.65);return F.position.set(K.screenX+1.85,K.screenCenterY-0.65,0),F.visible=!1,J.add(F),{hemiLight:U,outdoorSun:Z,cutawayFill:q,houseAudLights:Y,houseStageLights:X,frontParLights:N,backLedLights:W,ledScreenLight:F}}var $Y={id:"hall-2",name:"Актовый зал",shortName:"Зал 2",subtitle:"Архитектурный разрез · по видеообзору",meta:"19.2×9.0×6.7 м · арка, фермы, LED-экран",badge:"02",iconType:"auditorium",hasWindows:!0,hasLedScreen:!0,screenLabel:"LED-экран",hasHdri:!0,hasDmxConsole:!0,frontPresets:DV,backPresets:vZ,backChases:RV,houseColorPresets:GV,fogDensity:0,cameraBounds:{xMin:-9.15,xMax:9.15,zMin:-4.1,zMax:4.1,yMin:0.65,yMaxAud:4.9,yMaxBs:6.3,prosceniumX:-3.1},controls:{minDistance:0.8,maxDistance:52},defaultPreset:"hero",cameraPresets:{hero:{label:"Камера 1",orbit:!0,pos:new j(22,5.1,21.5),target:new j(0.8,2.35,-0.35),fov:34},section:{label:"Камера 2",orbit:!0,pos:new j(0,3.2,43.5),target:new j(0,3.2,0),fov:28},cam1:{label:"Камера 3",pos:new j(7.8,2.05,0),target:new j(-5.5,2.45,0),fov:45},cam2:{label:"Камера 4",pos:new j(3.4,2.05,0),target:new j(-5.6,2.45,0),fov:42},cam3:{label:"Камера 5",pos:new j(4.6,2.1,3.35),target:new j(-4.5,2.3,-0.45),fov:44},cam4:{label:"Камера 6",pos:new j(4.6,2.1,-3.35),target:new j(-4.5,2.3,0.45),fov:44},cam5:{label:"Камера 7",pos:new j(2.05,4.3,0),target:new j(-5.6,1.75,0),fov:50},cam6:{label:"Камера 8",pos:new j(-5.78,4.34,0),target:new j(-0.85,1.05,0),fov:58}},animationShots:[{id:"crane_left",cameraKey:"cam3",label:"Кран слева",duration:7.5,type:"crane",fromPos:[2.6,1.55,3.45],toPos:[0.9,3.55,2.55],arcOffset:[0.35,0.35,0.35],fromTarget:[-4.2,2.25,-0.35],toTarget:[-4.8,2.35,0.15],fromFov:44,toFov:42},{id:"truss_front",cameraKey:"cam5",label:"Передняя ферма",duration:4.5,type:"static",fromPos:[2.05,4.3,0],toPos:[2.05,4.3,0],fromTarget:[-5.6,1.75,0],toTarget:[-5.6,1.75,0],fromFov:50,toFov:50},{id:"dolly_rear",cameraKey:"cam1",label:"Тележка сзади",duration:7.5,type:"dolly",fromPos:[7.95,1.95,-2.55],toPos:[7.95,1.95,2.55],fromTarget:[-4.8,2.35,0.35],toTarget:[-4.8,2.35,-0.35],fromFov:45,toFov:45},{id:"truss_back",cameraKey:"cam6",label:"Задняя ферма",duration:4.5,type:"static",fromPos:[-5.78,4.34,0],toPos:[-5.78,4.34,0],fromTarget:[-0.85,1.05,0],toTarget:[-0.85,1.05,0],fromFov:58,toFov:58},{id:"crane_right",cameraKey:"cam4",label:"Кран справа (дальний)",duration:8.5,type:"crane",fromPos:[6.45,1.35,-3.65],toPos:[3.65,4.2,-2.15],arcOffset:[0.45,0.45,-0.45],fromTarget:[-4.4,2.25,0.45],toTarget:[-5,2.35,-0.2],fromFov:46,toFov:42}],build(){let J=NV(),{root:Q,lights:$,materials:K,par64LensMats:U,freeColorFaceMats:Z,wallNegX:q,wallPosX:Y,wallNegZ:X,wallPosZ:N,roofGroup:W,blinds:F,ledMeta:E}=J,O=1.2,R=1.45,G={inside:!1,posX:!0,negX:!0,posZ:!0,negZ:!0,roof:!0,enabled:!0},V={halfL:N6.length/2,halfW:N6.width/2,wallThick:N6.wallThick,audHeight:N6.auditoriumHeight,bsHeight:N6.backstageHeight,prosceniumX:N6.prosceniumFrontX,centerY:2.5};function H(M,B,L){let I=$.frontParLights[M],C=U[M],z=Math.max(0,Math.min(1,B)),_=z>0.002;if(I)I.visible=_,I.intensity=_?I.userData.baseIntensity*L*z:0;if(C)if(_)C.color.setHex(16774365),C.emissive.setHex(16765580),C.emissiveIntensity=0.65+3.2*z,C.envMapIntensity=1;else C.color.setHex(2631723),C.emissive.setHex(0),C.emissiveIntensity=0,C.envMapIntensity=0.1}function k(M,B,L){let I=$.backLedLights[M],C=Z[M],z=Math.max(0,Math.min(1,B?.dimmer??0)),_=OK(d6,B?.r??0,B?.g??0,B?.b??0,B?.w??0),S=z>0.002&&_>0.002;if(I)if(I.visible=S,S)I.color.copy(d6),I.intensity=I.userData.baseIntensity*L*z*_;else I.intensity=0;if(C)if(S)C.color.setHex(16777215),C.emissive.copy(d6),C.emissiveIntensity=(0.45+1.85*z)*Math.max(0.7,L*0.85);else C.color.setHex(3685442),C.emissive.setHex(0),C.emissiveIntensity=0}function D(M,B,L,I){let C=Math.max(0,Math.min(1,L?.dimmer??0)),z=Math.max(0,Math.min(1,L?.r??1)),_=Math.max(0,Math.min(1,L?.g??0.945)),S=Math.max(0,Math.min(1,L?.b??0.863));d6.setRGB(z,_,S,J6);let x=C>0.002&&z+_+S>0.003;if(M.forEach((b)=>{if(b.visible=x,x)b.color.copy(d6),b.intensity=b.userData.baseIntensity*I*C;else b.intensity=0}),B)if(x)B.color.setHex(16775920),B.emissive.copy(d6),B.emissiveIntensity=0.35+2.25*C;else B.color.setHex(5593180),B.emissive.setHex(0),B.emissiveIntensity=0}return{root:Q,lights:$,materials:K,ledMeta:E,applyState({timeOfDay:M=null,blindsClosed:B=null,envMode:L="day_open",screenEnabled:I=!1,screenHasVideo:C=!1,dmxState:z=null}){let _=M?M==="night":L==="night"||L==="night_blackout",S=typeof B==="boolean"?B:L==="day_blackout"||L==="night_blackout",x=z?.frontPars||[0,0,0,0],b=z?.backLeds||vZ[0].leds,p={dimmer:0,r:1,g:0.945,b:0.863},g=z?.house,d=g?.aud?g.aud:typeof g?.dimmer==="number"?g:p,i=g?.stage?g.stage:typeof g?.dimmer==="number"?g:p,s=x.reduce((Q0,U0)=>Q0+Math.max(0,Math.min(1,U0??0)),0)/4,X0=z?.activeChase?0.85:b.reduce((Q0,U0)=>{let S0=Math.max((U0?.r??0)+(U0?.w??0),(U0?.g??0)+(U0?.w??0),(U0?.b??0)+(U0?.w??0));return Q0+Math.max(0,Math.min(1,U0?.dimmer??0))*Math.min(1,S0)},0)/6,W0=Math.max(s,X0),G0=(Q0)=>{return Math.max(0,Math.min(1,Q0?.r??1))+Math.max(0,Math.min(1,Q0?.g??0.945))+Math.max(0,Math.min(1,Q0?.b??0.863))>0.003?Math.max(0,Math.min(1,Q0?.dimmer??0)):0},C0=G0(d),o=G0(i),K0=C0*0.65+o*0.35,B0=Math.min(1,W0*0.65+K0*0.75),H0=0.96+K0*0.05,Z0,D0,I0,L0;if(!_&&!S)Z0=0.24+K0*0.16,D0=0.94+K0*0.1,$.hemiLight.color.setHex(16054008),$.hemiLight.groundColor.setHex(13157564),I0=0.34+K0*0.22,L0=0.44+K0*0.2;else if(!_&&S)Z0=0.06+K0*0.11,D0=0.42,$.hemiLight.color.setHex(14542060),$.hemiLight.groundColor.setHex(6446938),I0=0.1+K0*0.18,L0=0.2+K0*0.24;else if(_&&!S)Z0=0.07+K0*0.11,D0=0.8,$.hemiLight.color.setHex(9085636),$.hemiLight.groundColor.setHex(4870236),I0=0.1+K0*0.18,L0=0.22+K0*0.22;else Z0=0.045+K0*0.11,D0=0.72,$.hemiLight.color.setHex(7900584),$.hemiLight.groundColor.setHex(4080461),I0=0.065+K0*0.18,L0=0.18+K0*0.22;let a=1.38-K0*0.42,E0=1.65-K0*0.48,y=1.25-W0*0.22;if(O=a,R=E0,$.hemiLight.intensity=I0,$.cutawayFill.intensity=L0+(1-B0)*0.06,S)$.outdoorSun.visible=!1,$.outdoorSun.intensity=0;else if(_)$.outdoorSun.visible=!0,$.outdoorSun.color.setHex(8168668),$.outdoorSun.intensity=0.2;else $.outdoorSun.visible=!0,$.outdoorSun.color.setHex(16774368),$.outdoorSun.intensity=1.85+K0*0.35;for(let Q0 of F)Q0.fabricMesh.visible=S,Q0.bottomBar.position.y=S?Q0.closedBarY:Q0.openBarY,Q0.bottomBar.updateMatrix();if(_)K.foyerWall.color.setHex(8950436),K.foyerFloor.color.setHex(8160402),K.foyerCeil.color.setHex(9871536),K.foyerTrim.color.setHex(6120560),K.foyerLightPanel.color.setHex(13154976);else if(S)K.foyerWall.color.setHex(14869470),K.foyerFloor.color.setHex(14474196),K.foyerCeil.color.setHex(15132384),K.foyerTrim.color.setHex(8946812),K.foyerLightPanel.color.setHex(16116956);else K.foyerWall.color.setHex(16777215),K.foyerFloor.color.setHex(16777215),K.foyerCeil.color.setHex(16777215),K.foyerTrim.color.setHex(9604484),K.foyerLightPanel.color.setHex(16775662);D($.houseAudLights,K.houseAudLens,d,y),D($.houseStageLights,K.houseStageLens,i,y);for(let Q0=0;Q0<4;Q0++)H(Q0,x[Q0]??0,a);if(!z?.activeChase)for(let Q0=0;Q0<6;Q0++)k(Q0,b[Q0]||vZ[0].leds[Q0],E0);if(!I)E.displayMesh.material=K.ledScreenOffMat,$.ledScreenLight.visible=!1,$.ledScreenLight.intensity=0;else if(!C)E.displayMesh.material=K.ledScreenStandbyMat,$.ledScreenLight.visible=!0,$.ledScreenLight.intensity=3.5;else E.displayMesh.material=K.ledScreenHoleMat,$.ledScreenLight.visible=!0,$.ledScreenLight.intensity=7.5;return{exposure:H0,envIntensity:Z0,backgroundIntensity:D0,hdriKey:_?"night":"day",hdriRotationY:_?0.35:-0.65}},applyChase(M,B){let L=R;if(M==="chase_wave")for(let I=0;I<6;I++){let C=B*2.1-I*0.65,z=0.5+0.5*Math.sin(C);k(I,{dimmer:0.35+0.65*z,r:0.08+0.52*z,g:0.25+0.22*(1-z),b:1,w:0.05+0.12*z},L)}else if(M==="chase_runner"){let I=(B*2.8%6+6)%6;for(let C=0;C<6;C++){let z=Math.min(Math.abs(C-I),6-Math.abs(C-I)),_=Math.max(0.08,1-z*0.65);k(C,{dimmer:_,r:1,g:0.48*_+0.12,b:0.08,w:0.45*_*_},L)}}else if(M==="chase_spectrum")for(let I=0;I<6;I++){let C=((B*0.18+I/6)%1+1)%1;d6.setHSL(C,0.92,0.52),k(I,{dimmer:1,r:d6.r,g:d6.g,b:d6.b,w:0.04},L)}else if(M==="chase_pulse"){let I=0.5+0.5*Math.sin(B*2.2),C=0.5+0.5*Math.sin(B*2.2+Math.PI);for(let z=0;z<6;z++){let _=z%2===0?I:C;k(z,{dimmer:0.35+0.65*_,r:0.92*_+0.08,g:0.25*(1-_),b:0.95*(1-_)+0.18,w:0.18*_},L)}}},updateVisibility(M){let B=FK(M,V,!0),L=B.negZ!==X.visible||B.posZ!==N.visible||B.posX!==Y.visible||B.negX!==q.visible||B.roof!==W.visible;if(q.visible=B.negX,Y.visible=B.posX,X.visible=B.negZ,N.visible=B.posZ,W.visible=B.roof,$.cutawayFill){if($.cutawayFill.visible=!B.inside,!B.inside)$.cutawayFill.position.set(B.nx*16,15,B.nz*16)}return G={inside:B.inside,posX:B.posX,negX:B.negX,posZ:B.posZ,negZ:B.negZ,roof:B.roof,enabled:!0},L},getCutawayState(){return{...G}},dispose(){VK(Q)}}}};var vJ=[t1,$Y];function KY(J){return vJ.find((Q)=>Q.id===J)||vJ[0]}var l6=100,MV=380,UY="20270102-chamber-booth-rows",kV={day:`./assets/hdri/day.hdr?v=${UY}`,night:`./assets/hdri/night.hdr?v=${UY}`},o7=14,a7=75;function _V(J){if(J==="auditorium")return`
      <svg viewBox="0 0 40 28" width="34" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 23H37" />
        <path d="M5 23V5H16V10H35V23" />
        <path d="M7 20H18V23" />
        <path d="M18 20L21 23" />
        <path d="M14 19V13.5Q16 12.2 18 13.5V19" opacity="0.65" />
      </svg>
    `;return`
    <svg viewBox="0 0 40 28" width="34" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 23H37" />
      <path d="M6 23V11L12 7H34V23" />
      <path d="M8 23V20H15L16.5 23" />
      <path d="M22 10H27" opacity="0.7" />
      <path d="M21 20H30" opacity="0.55" />
    </svg>
  `}function fZ(J){let Q=document.getElementById("error-banner"),$=document.getElementById("loading-overlay");if($)$.classList.add("is-hidden");if(Q)Q.textContent=J,Q.classList.remove("hidden")}function LV(J){if(!J)return 0;if(/^\d+$/.test(J))return parseInt(J,10);let Q=0,$=J.match(/(\d+)h/i),K=J.match(/(\d+)m/i),U=J.match(/(\d+)s/i);if($)Q+=parseInt($[1],10)*3600;if(K)Q+=parseInt(K[1],10)*60;if(U)Q+=parseInt(U[1],10);return Q}function ZY(J){let Q=(J||"").trim();if(!Q)return null;if(/^[A-Za-z0-9_-]{11}$/.test(Q))return{videoId:Q,startSeconds:0};let $;try{$=new URL(Q.startsWith("http://")||Q.startsWith("https://")?Q:`https://${Q}`)}catch{return null}let K=$.hostname.replace(/^www\./i,"").toLowerCase(),U=LV($.searchParams.get("t")||$.searchParams.get("start")),Z="";if(K==="youtu.be")Z=$.pathname.split("/").filter(Boolean)[0]||"";else if(K==="youtube.com"||K==="m.youtube.com"||K==="music.youtube.com"||K==="youtube-nocookie.com")if($.pathname==="/watch")Z=$.searchParams.get("v")||"";else{let q=$.pathname.split("/").filter(Boolean);if(q.length>=2&&["embed","live","shorts","v"].includes(q[0]))Z=q[1]}if(!/^[A-Za-z0-9_-]{11}$/.test(Z))return null;return{videoId:Z,startSeconds:U}}function qY(J){return 1-Math.pow(1-J,3)}function IV(J){return-(Math.cos(Math.PI*J)-1)/2}function YY(J,Q,$){let K=(U)=>Math.max(0,Math.min(255,Math.round(U*255)));return"#"+[K(J),K(Q),K($)].map((U)=>U.toString(16).padStart(2,"0")).join("")}function NY(J){let Q=(J?.backPresets||[]).find((K)=>K.id==="off")||J?.backPresets?.[0],$=J?.houseColorPresets?.[0]||{r:1,g:0.945,b:0.863};return{frontPreset:"off",backPreset:Q?.id||"off",activeChase:null,chaseStartTime:0,chaseFrozen:!1,chaseFrozenSec:0,frontTarget:"all",backTarget:"all",houseTarget:"all",frontPars:[0,0,0,0],backLeds:Q?Q.leds.map((K)=>({...K})):Array.from({length:6},()=>({dimmer:0,r:0,g:0,b:0,w:1})),house:{aud:{dimmer:0,r:$.r,g:$.g,b:$.b},stage:{dimmer:0,r:$.r,g:$.g,b:$.b}}}}function XY(){return{stageDimmer:0,houseDimmer:1}}function WY(J){let Q=(J?.ledPresets||[]).find((K)=>K.id==="off")||J?.ledPresets?.[0],$=J?.crossColorPresets?.[0]||{r:1,g:0.945,b:0.863};return{house:{dimmer:1},softboxTarget:"all",softboxes:{stage:{dimmer:0,cct:4500},wall:{dimmer:0,cct:4500}},cross:{dimmer:0,r:$.r,g:$.g,b:$.b},ledPreset:Q?.id||"off",activeChase:null,chaseStartTime:0,chaseFrozen:!1,chaseFrozenSec:0,ledTarget:"all",leds:Q?Q.leds.map((K)=>({...K})):Array.from({length:4},()=>({dimmer:0,r:0,g:0,b:0,w:1}))}}function BV(J){if(J==="worship")return"stage";if(J==="inspect")return"house";if(J==="studio")return"both";return null}function EY(){let J=document.getElementById("scene-canvas"),Q=document.getElementById("css3d-layer"),$=document.getElementById("camera-cut-veil");if(!J){fZ("Не удалось найти элемент canvas для отображения 3D-сцены.");return}let K;try{K=new BZ({canvas:J,antialias:!0,powerPreference:"high-performance",alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!1,stencil:!0})}catch(A){fZ(`Ваш браузер не поддерживает WebGL: ${A?.message||A}`);return}K.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),K.setSize(window.innerWidth,window.innerHeight),K.setClearColor(723981,1),K.outputColorSpace=J6,K.toneMapping=j$,K.shadowMap.enabled=!0,K.shadowMap.type=L$,K.shadowMap.autoUpdate=!1,K.shadowMap.needsUpdate=!0;let U=new Q7,Z=new jQ(723981,0.022);U.background=null,U.fog=Z;let q=new Q7,Y=new w9(33,window.innerWidth/window.innerHeight,0.1*l6,180*l6),X=Q?new SZ({element:Q}):null;if(X)X.setSize(window.innerWidth,window.innerHeight);let N=new pQ(K),W=N.fromScene(new wZ,0.04).texture;U.environment=W,N.dispose();let F=new TZ,E={day:null,night:null},O={day:null,night:null},R="day",G=-0.65,V=1;function H(){if(!V0)return;if(V0.hasHdri){U.fog=null;let A=E[R];if(A){if(U.environment=A,U.background=A,U.backgroundIntensity=V,U.backgroundRotation)U.backgroundRotation.y=G;if(U.environmentRotation)U.environmentRotation.y=G}else U.environment=W,U.background=null,k(R)}else{if(U.fog=Z,U.fog.density=V0.fogDensity??0.022,U.environment=W,U.background=null,U.backgroundRotation)U.backgroundRotation.y=0;if(U.environmentRotation)U.environmentRotation.y=0}}function k(A){if(E[A])return Promise.resolve(E[A]);if(O[A])return O[A];let v=kV[A];if(!v)return Promise.resolve(null);return O[A]=new Promise((h)=>{F.load(v,(t)=>{if(t.mapping=j7,E[A]=t,V0?.hasHdri&&R===A)H(),K.shadowMap.needsUpdate=!0,G9(3);h(t)},void 0,(t)=>{console.warn(`Failed to load HDRI "${A}"`,t),O[A]=null,h(null)})}),O[A]}let D=new w9(33,window.innerWidth/window.innerHeight,0.1,180);D.rotation.order="YXZ";let M=new CZ(D,J);M.enableDamping=!0,M.dampingFactor=0.08,M.rotateSpeed=0.72,M.zoomSpeed=0.85,M.panSpeed=0.7,M.maxPolarAngle=Math.PI*0.5,M.autoRotate=!1;let B=document.getElementById("hall-title"),L=document.getElementById("hall-subtitle"),I=document.getElementById("hall-count-label"),C=document.getElementById("hall-menu-count"),z=document.getElementById("btn-hall-menu"),_=document.getElementById("hall-menu"),S=document.getElementById("hall-menu-list"),x=document.getElementById("hall-switcher"),b=document.getElementById("camera-preset-grid"),p=document.getElementById("section-windows"),g=document.querySelectorAll("[data-time-of-day]"),d=document.getElementById("btn-blinds-toggle"),i=document.getElementById("section-dmx"),s=document.querySelectorAll("[data-dmx-tab]"),X0=document.querySelectorAll("[data-dmx-pane]"),W0=document.getElementById("dot-front"),G0=document.getElementById("dot-back"),C0=document.getElementById("dot-house"),o=document.getElementById("front-presets-grid"),K0=document.getElementById("back-presets-grid"),B0=document.getElementById("back-chases-grid"),H0=document.getElementById("front-par-selector"),Z0=document.getElementById("back-led-selector"),D0=document.getElementById("house-group-selector"),I0=document.getElementById("slider-front-dim"),L0=document.getElementById("val-front-dim"),a=document.getElementById("slider-back-dim"),E0=document.getElementById("val-back-dim"),y=document.getElementById("slider-back-r"),Q0=document.getElementById("val-back-r"),U0=document.getElementById("slider-back-g"),S0=document.getElementById("val-back-g"),q0=document.getElementById("slider-back-b"),x0=document.getElementById("val-back-b"),M0=document.getElementById("slider-back-w"),k0=document.getElementById("val-back-w"),f=document.querySelectorAll("[data-house-dim]"),P=document.getElementById("slider-house-dim"),c=document.getElementById("val-house-dim"),$0=document.getElementById("house-color-presets"),N0=document.getElementById("slider-house-r"),J0=document.getElementById("val-house-r"),c0=document.getElementById("slider-house-g"),T0=document.getElementById("val-house-g"),w0=document.getElementById("slider-house-b"),o0=document.getElementById("val-house-b"),O0=document.getElementById("section-chamber-lights"),_0=document.querySelectorAll("[data-chamber-tab]"),e0=document.querySelectorAll("[data-chamber-pane]"),d0=document.getElementById("dot-ch-house"),h0=document.getElementById("dot-ch-softbox"),$8=document.getElementById("dot-ch-cross"),J8=document.getElementById("dot-ch-led"),T8=document.querySelectorAll("[data-ch-house-dim]"),m=document.getElementById("slider-ch-house-dim"),R0=document.getElementById("val-ch-house-dim"),Y0=document.getElementById("ch-softbox-group-selector"),F0=document.querySelectorAll("[data-ch-softbox-dim]"),y0=document.getElementById("slider-ch-softbox-dim"),v0=document.getElementById("val-ch-softbox-dim"),Q8=document.querySelectorAll("[data-ch-softbox-cct]"),A8=document.getElementById("slider-ch-softbox-cct"),g8=document.getElementById("val-ch-softbox-cct"),k8=document.querySelectorAll("[data-ch-cross-dim]"),Q9=document.getElementById("slider-ch-cross-dim"),$9=document.getElementById("val-ch-cross-dim"),n8=document.getElementById("ch-cross-color-presets"),Y8=document.getElementById("slider-ch-cross-r"),y8=document.getElementById("val-ch-cross-r"),m8=document.getElementById("slider-ch-cross-g"),z9=document.getElementById("val-ch-cross-g"),K9=document.getElementById("slider-ch-cross-b"),M9=document.getElementById("val-ch-cross-b"),M6=document.getElementById("ch-led-presets-grid"),X6=document.getElementById("ch-led-chases-grid"),u9=document.getElementById("ch-led-selector"),c6=document.getElementById("slider-ch-led-dim"),n6=document.getElementById("val-ch-led-dim"),T9=document.getElementById("slider-ch-led-r"),HJ=document.getElementById("val-ch-led-r"),j6=document.getElementById("slider-ch-led-g"),s6=document.getElementById("val-ch-led-g"),T=document.getElementById("slider-ch-led-b"),l=document.getElementById("val-ch-led-b"),e=document.getElementById("slider-ch-led-w"),r=document.getElementById("val-ch-led-w"),n=document.getElementById("section-led-screen"),z0=document.getElementById("screen-section-label"),j0=document.querySelectorAll("[data-screen-power]"),l0=document.getElementById("screen-controls"),m0=document.getElementById("led-url-form"),s0=document.getElementById("led-youtube-url"),K8=document.getElementById("led-playback-row"),i0=document.getElementById("btn-led-playpause"),N8=document.getElementById("btn-led-mute"),O8=document.getElementById("led-url-status"),x8=document.getElementById("aspect-mask-overlay"),j8=document.getElementById("camera-rig-dock"),X8=document.getElementById("rig-fov-slider"),r0=document.getElementById("rig-fov-val"),s8=document.getElementById("btn-rig-reset"),G8=document.querySelectorAll("[data-rig-action]"),N9=document.getElementById("hud-footer"),j9=document.getElementById("btn-reset"),F9=document.getElementById("btn-toggle-panel"),W6=document.getElementById("control-panel"),V0=null,Z8=null,a8="hero",D8="orbit",B8="day",r8=!1,A0=NY(null),p0=WY(null),K6=XY(),O9=!1,U6=null,i6=0,k6=!0,S6=!0,o9=null,b0=null,U8=null,C8=null,a9=null,A9=null,V9=null,r9=null,i8=null,X9=null,U9=null,d8=null,W9=0,Z9=0,k9=0,q9=0,m9=!1,Z6=0,t9=0,_9=null,S9=0,S8=null,t0={active:!1,frozen:!1,shotIndex:0,shotStartTime:0,fadeStartTime:-1},e9=null,o6=!1,y6=0,_6=0,GJ=!1,r7=14,a6=new j,r6=new j,H9=new j,fJ=new j,t6=new j,t7=new j,e7=new j(0,1,0);function G9(A=2){if(y6=Math.max(y6,A),e9===null)e9=requestAnimationFrame(BK)}function mQ(){if(!Z8)return;if(Z8.updateVisibility(D.position))K.shadowMap.needsUpdate=!0}function dQ(A){if(!_||!z)return;_.classList.toggle("is-closed",!A),z.setAttribute("aria-expanded",String(A))}function RK(A){if($)$.style.opacity=A>0.004?A.toFixed(3):"0"}function xJ(A,v=""){if(!O8)return;O8.textContent=A,O8.classList.toggle("is-error",v==="error"),O8.classList.toggle("is-ok",v==="ok")}function FY(){if(!Z8?.applyChase)return!1;if(V0?.hasDmxConsole&&A0.activeChase&&!A0.chaseFrozen)return!0;if(V0?.hasChamberConsole&&p0.activeChase&&!p0.chaseFrozen)return!0;return!1}function N7(){let A=Math.round(D.fov);if(X8)X8.value=String((o7+a7-D.fov).toFixed(1));if(r0)r0.textContent=`${A}°`}function JQ(){let A=D8==="camera"&&!t0.active,v=D8==="camera"||t0.active;if(M.enabled=!A&&!t0.active,J.classList.toggle("is-camera-mode",A),x8)x8.classList.toggle("is-hidden",!v);if(j8)j8.classList.toggle("is-hidden",!A);if(N9)N9.classList.toggle("is-hidden",A||t0.active);N7()}function xZ(A,v){if(H9.subVectors(v,A),H9.lengthSq()<0.00000001)return;H9.normalize(),q9=V8.clamp(Math.asin(V8.clamp(H9.y,-0.99,0.99)),-1.25,1.25),k9=Math.atan2(-H9.x,-H9.z)}function QQ(){D.rotation.order="YXZ",D.rotation.set(q9,k9,0),t6.set(0,0,-1).applyEuler(D.rotation).normalize(),M.target.copy(D.position).addScaledVector(t6,5),D.updateMatrixWorld()}function X7(A){let v=V0?.cameraBounds;if(!v)return;A.x=V8.clamp(A.x,v.xMin,v.xMax),A.z=V8.clamp(A.z,v.zMin,v.zMax);let h=A.x<v.prosceniumX?v.yMaxBs:v.yMaxAud;A.y=V8.clamp(A.y,v.yMin,h)}function zK(A,v){if(!A||D8!=="camera"||t0.active)return;let h=2.4,t=1.65,n0=0.95,_8=0.72,t8=24;t6.set(-Math.sin(k9),0,-Math.cos(k9)).normalize(),t7.crossVectors(t6,e7).normalize();let W8=!1;if(A==="forward")D.position.addScaledVector(t6,h*v),X7(D.position),W8=!0;else if(A==="back")D.position.addScaledVector(t6,-h*v),X7(D.position),W8=!0;else if(A==="left")D.position.addScaledVector(t7,-h*v),X7(D.position),W8=!0;else if(A==="right")D.position.addScaledVector(t7,h*v),X7(D.position),W8=!0;else if(A==="up")D.position.y+=t*v,X7(D.position),W8=!0;else if(A==="down")D.position.y-=t*v,X7(D.position),W8=!0;else if(A==="pan_left")k9+=n0*v,W8=!0;else if(A==="pan_right")k9-=n0*v,W8=!0;else if(A==="tilt_up")q9=V8.clamp(q9+_8*v,-1.25,1.25),W8=!0;else if(A==="tilt_down")q9=V8.clamp(q9-_8*v,-1.25,1.25),W8=!0;else if(A==="zoom_in")D.fov=V8.clamp(D.fov-t8*v,o7,a7),D.updateProjectionMatrix(),N7(),W8=!0;else if(A==="zoom_out")D.fov=V8.clamp(D.fov+t8*v,o7,a7),D.updateProjectionMatrix(),N7(),W8=!0;if(W8)QQ(),mQ(),bJ(),G9(2)}function MK(){if(b0){try{b0.src="about:blank"}catch{}b0=null}if(o9)q.remove(o9),o9=null}let lQ=new j,cQ=new n9,bZ=new j,hZ=new j;function bJ(){if(!o9)return;let A=Z8?.ledMeta;if(!O9||!U6||!A?.displayMesh){o9.visible=!1;return}let v=!0;for(let h=A.displayMesh;h;h=h.parent)if(!h.visible){v=!1;break}if(!v){o9.visible=!1;return}A.displayMesh.updateWorldMatrix(!0,!1),A.displayMesh.getWorldPosition(lQ),A.displayMesh.getWorldQuaternion(cQ),bZ.set(0,0,1).applyQuaternion(cQ),hZ.subVectors(D.position,lQ),o9.visible=hZ.dot(bZ)>0.05}function OY(){let A=Z8?.ledMeta;if(!X||!A||!O9||!U6){MK();return}let v=i6>0?`&start=${i6}`:"",h=`https://www.youtube.com/embed/${U6}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${U6}&enablejsapi=1${v}`;if(o9&&b0&&b0.dataset.embedUrl===h){bJ();return}MK();let t=document.createElement("div");t.style.width="960px",t.style.height="540px",t.style.background="#05070a",t.style.overflow="hidden",t.style.pointerEvents="none";let n0=document.createElement("iframe");n0.style.width="960px",n0.style.height="540px",n0.style.border="0",n0.style.display="block",n0.style.pointerEvents="none",n0.dataset.embedUrl=h,n0.src=h,n0.setAttribute("title","LED Screen YouTube Video"),n0.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),n0.setAttribute("allow","accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"),n0.setAttribute("allowfullscreen",""),t.appendChild(n0);let _8=new jZ(t);if(A.displayMesh)A.displayMesh.updateWorldMatrix(!0,!1),A.displayMesh.getWorldPosition(lQ),A.displayMesh.getWorldQuaternion(cQ),_8.position.copy(lQ).multiplyScalar(l6),_8.quaternion.copy(cQ);else _8.position.set((A.screenX+0.058)*l6,A.screenCenterY*l6,0),_8.rotation.y=Math.PI/2;let t8=A.screenW*l6/960,W8=A.screenH*l6/540;_8.scale.set(t8,W8,1),q.add(_8),o9=_8,b0=n0,k6=!0,S6=!0,nQ(),bJ()}function gZ(A){if(!b0||!b0.contentWindow)return;try{b0.contentWindow.postMessage(JSON.stringify({event:"command",func:A,args:[]}),"*")}catch{}}function nQ(){if(i0)i0.textContent=k6?"Пауза":"Пуск",i0.classList.toggle("active",!k6);if(N8)N8.textContent=S6?"Звук: Выкл":"Звук: Вкл",N8.classList.toggle("active",!S6)}function VY(){if(j0.forEach((A)=>{let v=A.getAttribute("data-screen-power")==="on";A.classList.toggle("active",v===O9)}),l0)l0.classList.toggle("is-hidden",!O9);if(K8)K8.classList.toggle("is-hidden",!(O9&&U6));nQ()}function $Q(){if(g.forEach((A)=>{A.classList.toggle("active",A.getAttribute("data-time-of-day")===B8)}),d)d.classList.toggle("active",r8),d.setAttribute("aria-pressed",String(r8)),d.textContent=r8?"Ролеты: опущены":"Ролеты: подняты"}function pZ(A){s.forEach((v)=>{let h=v.getAttribute("data-dmx-tab")===A;v.classList.toggle("active",h),v.setAttribute("aria-selected",String(h))}),X0.forEach((v)=>{v.classList.toggle("is-hidden",v.getAttribute("data-dmx-pane")!==A)})}function HY(){if(!V0)return;let A=Boolean(V0.hasDmxConsole),v=Boolean(V0.hasChamberConsole);if(i)i.classList.toggle("is-hidden",!A);if(O0)O0.classList.toggle("is-hidden",!v);if(v){GY();return}if(!A)return;if(o)o.innerHTML="",(V0.frontPresets||[]).forEach((h)=>{let t=document.createElement("button");t.type="button",t.className="chip",t.setAttribute("data-front-preset",h.id),t.textContent=h.label,t.addEventListener("click",()=>mZ(h.id)),o.appendChild(t)});if(K0)K0.innerHTML="",(V0.backPresets||[]).forEach((h)=>{let t=document.createElement("button");t.type="button",t.className="chip",t.setAttribute("data-back-preset",h.id),t.textContent=h.label,t.addEventListener("click",()=>lZ(h.id)),K0.appendChild(t)});if(B0)B0.innerHTML="",(V0.backChases||[]).forEach((h)=>{let t=document.createElement("button");t.type="button",t.className="chip chip-anim",t.setAttribute("data-back-chase",h.id),t.textContent=h.label,t.addEventListener("click",()=>cZ(h.id)),B0.appendChild(t)});if(H0)H0.innerHTML="",["all",0,1,2,3].forEach((h)=>{let t=document.createElement("button");t.type="button",t.className="fixture-chip",t.setAttribute("data-front-target",String(h)),t.textContent=h==="all"?"Все":String(h+1),t.addEventListener("click",()=>{A0.frontTarget=h,E6()}),H0.appendChild(t)});if(Z0)Z0.innerHTML="",["all",0,1,2,3,4,5].forEach((h)=>{let t=document.createElement("button");t.type="button",t.className="fixture-chip",t.setAttribute("data-back-target",String(h)),t.textContent=h==="all"?"Все":String(h+1),t.addEventListener("click",()=>{A0.backTarget=h,E6()}),Z0.appendChild(t)});if(D0)D0.innerHTML="",C8=null,a9=null,[{id:"all",label:"Все"},{id:"aud",label:"Зал",dotId:"dot-house-aud"},{id:"stage",label:"Сцена",dotId:"dot-house-stage"}].forEach((h)=>{let t=document.createElement("button");if(t.type="button",t.className=h.dotId?"fixture-chip fixture-chip-dot":"fixture-chip",t.setAttribute("data-house-target",h.id),h.dotId){let n0=document.createElement("span");n0.className="tab-dot",n0.id=h.dotId,n0.setAttribute("aria-hidden","true"),t.appendChild(n0);let _8=document.createElement("span");if(_8.textContent=h.label,t.appendChild(_8),h.id==="aud")C8=n0;if(h.id==="stage")a9=n0}else t.textContent=h.label;t.addEventListener("click",()=>{A0.houseTarget=h.id,E6()}),D0.appendChild(t)});if($0)$0.innerHTML="",(V0.houseColorPresets||[]).forEach((h)=>{let t=document.createElement("button");t.type="button",t.className="swatch-btn",t.setAttribute("data-house-color",h.id),t.innerHTML=`<span class="swatch-dot" style="background:${YY(h.r,h.g,h.b)}"></span><span>${h.label}</span>`,t.addEventListener("click",()=>{sQ({r:h.r,g:h.g,b:h.b})}),$0.appendChild(t)});E6()}function E6(){if(!V0?.hasDmxConsole)return;let A=A0.frontPars.some((I8)=>I8>0.002),v=Boolean(A0.activeChase)||A0.backLeds.some((I8)=>(I8.dimmer??0)>0.002&&(I8.r??0)+(I8.g??0)+(I8.b??0)+(I8.w??0)>0.002),h=A0.house.aud,t=A0.house.stage,n0=(h.dimmer??0)>0.002&&(h.r??0)+(h.g??0)+(h.b??0)>0.003,_8=(t.dimmer??0)>0.002&&(t.r??0)+(t.g??0)+(t.b??0)>0.003,t8=n0||_8;if(W0)W0.classList.toggle("is-on",A);if(G0)G0.classList.toggle("is-on",v);if(C0)C0.classList.toggle("is-on",t8);if(C8)C8.classList.toggle("is-on",n0);if(a9)a9.classList.toggle("is-on",_8);o?.querySelectorAll("[data-front-preset]").forEach((I8)=>{I8.classList.toggle("active",I8.getAttribute("data-front-preset")===A0.frontPreset)}),K0?.querySelectorAll("[data-back-preset]").forEach((I8)=>{I8.classList.toggle("active",!A0.activeChase&&I8.getAttribute("data-back-preset")===A0.backPreset)}),B0?.querySelectorAll("[data-back-chase]").forEach((I8)=>{I8.classList.toggle("active",I8.getAttribute("data-back-chase")===A0.activeChase)}),H0?.querySelectorAll("[data-front-target]").forEach((I8)=>{I8.classList.toggle("active",I8.getAttribute("data-front-target")===String(A0.frontTarget))});let W8=A0.frontTarget==="all"?Math.round(A0.frontPars.reduce((I8,MJ)=>I8+MJ,0)/Math.max(1,A0.frontPars.length)*100):Math.round((A0.frontPars[A0.frontTarget]??0)*100);if(I0)I0.value=String(W8);if(L0)L0.textContent=`${W8}%`;Z0?.querySelectorAll("[data-back-target]").forEach((I8)=>{I8.classList.toggle("active",I8.getAttribute("data-back-target")===String(A0.backTarget))});let p8=A0.backTarget==="all"?0:A0.backTarget,w8=A0.backLeds[p8]||{dimmer:0,r:0,g:0,b:0,w:1},O6=Math.round((w8.dimmer??0)*100),e8=Math.round((w8.r??0)*255),e6=Math.round((w8.g??0)*255),W7=Math.round((w8.b??0)*255),JJ=Math.round((w8.w??0)*255);if(a)a.value=String(O6);if(E0)E0.textContent=`${O6}%`;if(y)y.value=String(e8);if(Q0)Q0.textContent=String(e8);if(U0)U0.value=String(e6);if(S0)S0.textContent=String(e6);if(q0)q0.value=String(W7);if(x0)x0.textContent=String(W7);if(M0)M0.value=String(JJ);if(k0)k0.textContent=String(JJ);let RJ=A0.houseTarget||"all";D0?.querySelectorAll("[data-house-target]").forEach((I8)=>{I8.classList.toggle("active",I8.getAttribute("data-house-target")===RJ)});let gJ=RJ==="all"?[h,t]:[A0.house[RJ]||h],eQ=RJ==="all"?((h.dimmer??0)+(t.dimmer??0))/2:gJ[0].dimmer??0,E7=RJ==="all"?n0||!_8?h:t:gJ[0],YQ=Math.round(eQ*100),J$=Math.round((E7.r??1)*255),zJ=Math.round((E7.g??0.945)*255),NQ=Math.round((E7.b??0.863)*255);if(P)P.value=String(YQ);if(c)c.textContent=`${YQ}%`;if(N0)N0.value=String(J$);if(J0)J0.textContent=String(J$);if(c0)c0.value=String(zJ);if(T0)T0.textContent=String(zJ);if(w0)w0.value=String(NQ);if(o0)o0.textContent=String(NQ);f.forEach((I8)=>{let MJ=parseFloat(I8.getAttribute("data-house-dim")||"0"),QJ=gJ.every((F7)=>Math.abs((F7.dimmer??0)-MJ)<0.02);I8.classList.toggle("active",QJ)}),$0?.querySelectorAll("[data-house-color]").forEach((I8)=>{let MJ=I8.getAttribute("data-house-color"),QJ=(V0.houseColorPresets||[]).find((z8)=>z8.id===MJ),F7=QJ&&gJ.every((z8)=>Math.abs(QJ.r-z8.r)<0.015&&Math.abs(QJ.g-z8.g)<0.015&&Math.abs(QJ.b-z8.b)<0.015);I8.classList.toggle("active",Boolean(F7))})}function uZ(A){_0.forEach((v)=>{let h=v.getAttribute("data-chamber-tab")===A;v.classList.toggle("active",h),v.setAttribute("aria-selected",String(h))}),e0.forEach((v)=>{v.classList.toggle("is-hidden",v.getAttribute("data-chamber-pane")!==A)})}function GY(){if(!V0?.hasChamberConsole)return;if(Y0)Y0.innerHTML="",A9=null,V9=null,[{id:"all",label:"Все"},{id:"stage",label:"Сцена",dotId:"dot-ch-soft-stage"},{id:"wall",label:"Стена",dotId:"dot-ch-soft-wall"}].forEach((A)=>{let v=document.createElement("button");if(v.type="button",v.className=A.dotId?"fixture-chip fixture-chip-dot":"fixture-chip",v.setAttribute("data-ch-softbox-target",A.id),A.dotId){let h=document.createElement("span");h.className="tab-dot",h.id=A.dotId,h.setAttribute("aria-hidden","true"),v.appendChild(h);let t=document.createElement("span");if(t.textContent=A.label,v.appendChild(t),A.id==="stage")A9=h;if(A.id==="wall")V9=h}else v.textContent=A.label;v.addEventListener("click",()=>{p0.softboxTarget=A.id,F6()}),Y0.appendChild(v)});if(n8)n8.innerHTML="",(V0.crossColorPresets||[]).forEach((A)=>{let v=document.createElement("button");v.type="button",v.className="swatch-btn",v.setAttribute("data-ch-cross-color",A.id),v.innerHTML=`<span class="swatch-dot" style="background:${YY(A.r,A.g,A.b)}"></span><span>${A.label}</span>`,v.addEventListener("click",()=>{iQ({r:A.r,g:A.g,b:A.b})}),n8.appendChild(v)});if(M6)M6.innerHTML="",(V0.ledPresets||[]).forEach((A)=>{let v=document.createElement("button");v.type="button",v.className="chip",v.setAttribute("data-ch-led-preset",A.id),v.textContent=A.label,v.addEventListener("click",()=>sZ(A.id)),M6.appendChild(v)});if(X6)X6.innerHTML="",(V0.ledChases||[]).forEach((A)=>{let v=document.createElement("button");v.type="button",v.className="chip chip-anim",v.setAttribute("data-ch-led-chase",A.id),v.textContent=A.label,v.addEventListener("click",()=>iZ(A.id)),X6.appendChild(v)});if(u9)u9.innerHTML="",[{tgt:"all",label:"Все"},{tgt:0,label:"ВЛ"},{tgt:1,label:"ВП"},{tgt:2,label:"НЛ"},{tgt:3,label:"НП"}].forEach(({tgt:A,label:v})=>{let h=document.createElement("button");h.type="button",h.className="fixture-chip",h.setAttribute("data-ch-led-target",String(A)),h.textContent=v,h.addEventListener("click",()=>{p0.ledTarget=A,F6()}),u9.appendChild(h)});F6()}function F6(){if(!V0?.hasChamberConsole)return;let A=p0.house?.dimmer??1,v=A>0.002,h=p0.softboxes.stage,t=p0.softboxes.wall,n0=(h.dimmer??0)>0.002,_8=(t.dimmer??0)>0.002,t8=n0||_8,W8=p0.cross,p8=(W8.dimmer??0)>0.002&&(W8.r??0)+(W8.g??0)+(W8.b??0)>0.003,w8=Boolean(p0.activeChase)||p0.leds.some((z8)=>(z8.dimmer??0)>0.002&&(z8.r??0)+(z8.g??0)+(z8.b??0)+(z8.w??0)>0.002);if(d0)d0.classList.toggle("is-on",v);if(h0)h0.classList.toggle("is-on",t8);if(A9)A9.classList.toggle("is-on",n0);if(V9)V9.classList.toggle("is-on",_8);if($8)$8.classList.toggle("is-on",p8);if(J8)J8.classList.toggle("is-on",w8);let O6=Math.round(A*100);if(m)m.value=String(O6);if(R0)R0.textContent=`${O6}%`;T8.forEach((z8)=>{let $J=parseFloat(z8.getAttribute("data-ch-house-dim")||"0");z8.classList.toggle("active",Math.abs(A-$J)<0.02)});let e8=p0.softboxTarget||"all";Y0?.querySelectorAll("[data-ch-softbox-target]").forEach((z8)=>{z8.classList.toggle("active",z8.getAttribute("data-ch-softbox-target")===e8)});let e6=e8==="all"?[h,t]:[p0.softboxes[e8]||h],W7=e8==="all"?((h.dimmer??0)+(t.dimmer??0))/2:e6[0].dimmer??0,JJ=e8==="all"?Math.round(((h.cct??4500)+(t.cct??4500))/200)*100:Math.round(e6[0].cct??4500),RJ=Math.round(W7*100);if(y0)y0.value=String(RJ);if(v0)v0.textContent=`${RJ}%`;if(A8)A8.value=String(JJ);if(g8)g8.textContent=`${JJ}K`;F0.forEach((z8)=>{let $J=parseFloat(z8.getAttribute("data-ch-softbox-dim")||"0");z8.classList.toggle("active",e6.every((kJ)=>Math.abs((kJ.dimmer??0)-$J)<0.02))}),Q8.forEach((z8)=>{let $J=parseFloat(z8.getAttribute("data-ch-softbox-cct")||"4500");z8.classList.toggle("active",e6.every((kJ)=>Math.abs((kJ.cct??4500)-$J)<60))});let gJ=Math.round((W8.dimmer??0)*100),eQ=Math.round((W8.r??1)*255),E7=Math.round((W8.g??0.945)*255),YQ=Math.round((W8.b??0.863)*255);if(Q9)Q9.value=String(gJ);if($9)$9.textContent=`${gJ}%`;if(Y8)Y8.value=String(eQ);if(y8)y8.textContent=String(eQ);if(m8)m8.value=String(E7);if(z9)z9.textContent=String(E7);if(K9)K9.value=String(YQ);if(M9)M9.textContent=String(YQ);k8.forEach((z8)=>{let $J=parseFloat(z8.getAttribute("data-ch-cross-dim")||"0");z8.classList.toggle("active",Math.abs((W8.dimmer??0)-$J)<0.02)}),n8?.querySelectorAll("[data-ch-cross-color]").forEach((z8)=>{let $J=z8.getAttribute("data-ch-cross-color"),kJ=(V0.crossColorPresets||[]).find((CY)=>CY.id===$J),AY=kJ&&Math.abs(kJ.r-W8.r)<0.015&&Math.abs(kJ.g-W8.g)<0.015&&Math.abs(kJ.b-W8.b)<0.015;z8.classList.toggle("active",Boolean(AY))}),M6?.querySelectorAll("[data-ch-led-preset]").forEach((z8)=>{z8.classList.toggle("active",!p0.activeChase&&z8.getAttribute("data-ch-led-preset")===p0.ledPreset)}),X6?.querySelectorAll("[data-ch-led-chase]").forEach((z8)=>{z8.classList.toggle("active",z8.getAttribute("data-ch-led-chase")===p0.activeChase)}),u9?.querySelectorAll("[data-ch-led-target]").forEach((z8)=>{z8.classList.toggle("active",z8.getAttribute("data-ch-led-target")===String(p0.ledTarget))});let J$=p0.ledTarget==="all"?0:p0.ledTarget,zJ=p0.leds[J$]||{dimmer:0,r:0,g:0,b:0,w:1},NQ=Math.round((zJ.dimmer??0)*100),I8=Math.round((zJ.r??0)*255),MJ=Math.round((zJ.g??0)*255),QJ=Math.round((zJ.b??0)*255),F7=Math.round((zJ.w??0)*255);if(c6)c6.value=String(NQ);if(n6)n6.textContent=`${NQ}%`;if(T9)T9.value=String(I8);if(HJ)HJ.textContent=String(I8);if(j6)j6.value=String(MJ);if(s6)s6.textContent=String(MJ);if(T)T.value=String(QJ);if(l)l.textContent=String(QJ);if(e)e.value=String(F7);if(r)r.textContent=String(F7)}function o8({rebuildShadows:A=!0}={}){if(!V0||!Z8)return;let v=Boolean(O9&&U6&&V0.hasLedScreen),h=V0.hasDmxConsole?Z8.applyState({timeOfDay:B8,blindsClosed:r8,screenEnabled:Boolean(O9&&V0.hasLedScreen),screenHasVideo:v,dmxState:A0}):V0.hasChamberConsole?Z8.applyState({chamberState:p0,screenEnabled:Boolean(O9&&V0.hasLedScreen),screenHasVideo:v}):Z8.applyState({stageDimmer:K6.stageDimmer,houseDimmer:K6.houseDimmer});if(h){if(K.toneMappingExposure=h.exposure,U.environmentIntensity=h.envIntensity,V0.hasHdri)R=h.hdriKey||"day",G=h.hdriRotationY??0,V=h.backgroundIntensity??1;H()}if(A0.activeChase&&Z8.applyChase&&V0.hasDmxConsole){let t=A0.chaseFrozen?A0.chaseFrozenSec:(performance.now()-A0.chaseStartTime)/1000;Z8.applyChase(A0.activeChase,t)}else if(p0.activeChase&&Z8.applyChase&&V0.hasChamberConsole){let t=p0.chaseFrozen?p0.chaseFrozenSec:(performance.now()-p0.chaseStartTime)/1000;Z8.applyChase(p0.activeChase,t)}if(OY(),VY(),A)K.shadowMap.needsUpdate=!0;G9(3)}function mZ(A){let v=(V0?.frontPresets||[]).find((h)=>h.id===A);if(!v)return;A0.frontPreset=v.id,A0.frontPars=[...v.values],E6(),o8({rebuildShadows:!1})}function dZ(A,v){let h=V8.clamp(v,0,1);if(A0.frontPreset=null,A==="all")A0.frontPars=[h,h,h,h];else{let t=Math.max(0,Math.min(3,Number(A)));A0.frontPars[t]=h}E6(),o8({rebuildShadows:!1})}function lZ(A){let v=(V0?.backPresets||[]).find((h)=>h.id===A);if(!v)return;A0.backPreset=v.id,A0.activeChase=null,A0.chaseFrozen=!1,A0.backLeds=v.leds.map((h)=>({...h})),E6(),o8({rebuildShadows:!1})}function cZ(A,v=!1,h=null){if(!A){A0.activeChase=null,A0.chaseFrozen=!1,E6(),o8({rebuildShadows:!1});return}if(A0.activeChase===A&&!v&&h===null){A0.activeChase=null,A0.chaseFrozen=!1,E6(),o8({rebuildShadows:!1});return}A0.backPreset=null,A0.activeChase=A,A0.chaseFrozen=Boolean(v),A0.chaseFrozenSec=h!==null?h:0,A0.chaseStartTime=h!==null?performance.now()-h*1000:performance.now(),E6(),o8({rebuildShadows:!1})}function nZ(A,v){A0.backPreset=null,A0.activeChase=null,A0.chaseFrozen=!1;let h=(t)=>{if(v.dimmer!==void 0)t.dimmer=V8.clamp(v.dimmer,0,1);if(v.r!==void 0)t.r=V8.clamp(v.r,0,1);if(v.g!==void 0)t.g=V8.clamp(v.g,0,1);if(v.b!==void 0)t.b=V8.clamp(v.b,0,1);if(v.w!==void 0)t.w=V8.clamp(v.w,0,1)};if(A==="all")A0.backLeds.forEach(h);else{let t=Math.max(0,Math.min(5,Number(A)));h(A0.backLeds[t])}E6(),o8({rebuildShadows:!1})}function sQ(A,v=null){let h=v||A0.houseTarget||"all",t=(n0)=>{if(A.dimmer!==void 0)n0.dimmer=V8.clamp(A.dimmer,0,1);if(A.r!==void 0)n0.r=V8.clamp(A.r,0,1);if(A.g!==void 0)n0.g=V8.clamp(A.g,0,1);if(A.b!==void 0)n0.b=V8.clamp(A.b,0,1)};if(h==="all")t(A0.house.aud),t(A0.house.stage);else if(h==="aud"||h==="stage")t(A0.house[h]);E6(),o8({rebuildShadows:!1})}function kK(A){if(A.dimmer!==void 0)p0.house.dimmer=V8.clamp(A.dimmer,0,1);F6(),o8({rebuildShadows:!1})}function KQ(A,v=null){let h=v||p0.softboxTarget||"all",t=(n0)=>{if(A.dimmer!==void 0)n0.dimmer=V8.clamp(A.dimmer,0,1);if(A.cct!==void 0)n0.cct=V8.clamp(A.cct,2700,6500)};if(h==="all")t(p0.softboxes.stage),t(p0.softboxes.wall);else if(h==="stage"||h==="wall")t(p0.softboxes[h]);F6(),o8({rebuildShadows:!1})}function iQ(A){if(A.dimmer!==void 0)p0.cross.dimmer=V8.clamp(A.dimmer,0,1);if(A.r!==void 0)p0.cross.r=V8.clamp(A.r,0,1);if(A.g!==void 0)p0.cross.g=V8.clamp(A.g,0,1);if(A.b!==void 0)p0.cross.b=V8.clamp(A.b,0,1);F6(),o8({rebuildShadows:!1})}function sZ(A){let v=(V0?.ledPresets||[]).find((h)=>h.id===A);if(!v)return;p0.ledPreset=v.id,p0.activeChase=null,p0.chaseFrozen=!1,p0.leds=v.leds.map((h)=>({...h})),F6(),o8({rebuildShadows:!1})}function iZ(A,v=!1,h=null){if(!A){p0.activeChase=null,p0.chaseFrozen=!1,F6(),o8({rebuildShadows:!1});return}if(p0.activeChase===A&&!v&&h===null){p0.activeChase=null,p0.chaseFrozen=!1,F6(),o8({rebuildShadows:!1});return}p0.ledPreset=null,p0.activeChase=A,p0.chaseFrozen=Boolean(v),p0.chaseFrozenSec=h!==null?h:0,p0.chaseStartTime=h!==null?performance.now()-h*1000:performance.now(),F6(),o8({rebuildShadows:!1})}function oZ(A,v){p0.ledPreset=null,p0.activeChase=null,p0.chaseFrozen=!1;let h=(t)=>{if(v.dimmer!==void 0)t.dimmer=V8.clamp(v.dimmer,0,1);if(v.r!==void 0)t.r=V8.clamp(v.r,0,1);if(v.g!==void 0)t.g=V8.clamp(v.g,0,1);if(v.b!==void 0)t.b=V8.clamp(v.b,0,1);if(v.w!==void 0)t.w=V8.clamp(v.w,0,1)};if(A==="all")p0.leds.forEach(h);else{let t=Math.max(0,Math.min(3,Number(A)));h(p0.leds[t])}F6(),o8({rebuildShadows:!1})}function DY(A){if(A.stageDimmer!==void 0){let v=V8.clamp(A.stageDimmer,0,1);K6.stageDimmer=v,p0.softboxes.stage.dimmer=v,p0.softboxes.wall.dimmer=v}if(A.houseDimmer!==void 0){let v=V8.clamp(A.houseDimmer,0,1);K6.houseDimmer=v,p0.house.dimmer=v}if(V0?.hasChamberConsole)F6();o8({rebuildShadows:!1})}function oQ(){if(!b)return;if(b.querySelectorAll("[data-camera]").forEach((A)=>{let v=!t0.active&&A.getAttribute("data-camera")===a8;A.classList.toggle("active",v)}),U8)U8.classList.toggle("active",t0.active),U8.setAttribute("aria-pressed",String(t0.active))}function aZ(){if(!i8||!X9||!U9||!d8)return;let A=i8.offsetWidth>0?i8.offsetWidth+2:124,v=i8.offsetHeight>0?i8.offsetHeight+2:30,h=Math.max(4,A-2.5),t=Math.max(4,v-2.5);X9.setAttribute("viewBox",`0 0 ${A} ${v}`),[U9,d8].forEach((n0)=>{n0.setAttribute("x","1.25"),n0.setAttribute("y","1.25"),n0.setAttribute("width",String(h)),n0.setAttribute("height",String(t)),n0.setAttribute("rx","8.5"),n0.setAttribute("ry","8.5")})}function UQ(){if(i8)i8.classList.remove("is-anim-live"),delete i8.dataset.animProgress,i8.removeAttribute("title");if(X9)X9.remove();r9=null,i8=null,X9=null,U9=null,d8=null,W9=0}function RY(A,v,h=""){let t=Math.max(0,Math.min(1,Number.isFinite(v)?v:0));if(!A||!b){UQ();return}if(A!==r9){UQ();let n0=b.querySelector(`[data-camera="${A}"]`);if(!n0)return;let _8="http://www.w3.org/2000/svg",t8=document.createElementNS(_8,"svg");t8.setAttribute("class","chip-progress-ring"),t8.setAttribute("aria-hidden","true");let W8=`anim-grad-${++Z9}`,p8=document.createElementNS(_8,"defs"),w8=document.createElementNS(_8,"linearGradient");w8.setAttribute("id",W8),w8.setAttribute("x1","0%"),w8.setAttribute("y1","0%"),w8.setAttribute("x2","100%"),w8.setAttribute("y2","100%"),[["0%","#ff4d42"],["55%","#ff9944"],["100%","#ffd166"]].forEach(([e6,W7])=>{let JJ=document.createElementNS(_8,"stop");JJ.setAttribute("offset",e6),JJ.setAttribute("stop-color",W7),w8.appendChild(JJ)}),p8.appendChild(w8),t8.appendChild(p8);let O6=document.createElementNS(_8,"rect");O6.setAttribute("class","chip-progress-track"),t8.appendChild(O6);let e8=document.createElementNS(_8,"rect");if(e8.setAttribute("class","chip-progress-bar"),e8.setAttribute("pathLength","100"),e8.setAttribute("stroke-dasharray","100"),e8.setAttribute("stroke",`url(#${W8})`),t8.appendChild(e8),n0.classList.add("is-anim-live"),h)n0.setAttribute("title",h);n0.appendChild(t8),r9=A,i8=n0,X9=t8,U9=O6,d8=e8,aZ()}if(W9=t,d8&&i8)d8.style.strokeDashoffset=(100-t*100).toFixed(2),i8.dataset.animProgress=t.toFixed(3)}function DJ({clearVeil:A=!0}={}){if(!t0.active)return;if(t0.active=!1,t0.frozen=!1,t0.fadeStartTime=-1,A)RK(0);UQ(),oQ(),JQ()}function _K(A){let v=V0?.animationShots;if(!v||v.length===0){DJ();return}let h=v[t0.shotIndex%v.length],t=Math.max(1000,(h.duration||6)*1000),n0=A-t0.shotStartTime;if(n0>=t)t0.shotIndex=(t0.shotIndex+1)%v.length,t0.shotStartTime=A,t0.fadeStartTime=A,h=v[t0.shotIndex],n0=0;let _8=Math.max(1000,(h.duration||6)*1000),t8=Math.min(1,Math.max(0,n0/_8)),W8=h.type==="static"?0:IV(t8);if(RY(h.cameraKey,t8,h.label),H9.set(h.fromPos[0],h.fromPos[1],h.fromPos[2]),fJ.set(h.toPos[0],h.toPos[1],h.toPos[2]),D.position.lerpVectors(H9,fJ,W8),h.arcOffset){let e8=Math.sin(Math.PI*t8);D.position.x+=h.arcOffset[0]*e8,D.position.y+=h.arcOffset[1]*e8,D.position.z+=h.arcOffset[2]*e8}H9.set(h.fromTarget[0],h.fromTarget[1],h.fromTarget[2]),fJ.set(h.toTarget[0],h.toTarget[1],h.toTarget[2]),M.target.lerpVectors(H9,fJ,W8);let p8=h.fromFov+(h.toFov-h.fromFov)*W8;if(Math.abs(p8-D.fov)>0.0001)D.fov=p8,D.updateProjectionMatrix();let w8=0;if(t0.fadeStartTime>=0){let e8=(A-t0.fadeStartTime)/MV;if(e8<1)w8=Math.max(w8,(1-qY(Math.max(0,e8)))*0.85);else t0.fadeStartTime=-1}let O6=_8-n0;if(O6<180){let e8=1-Math.max(0,O6)/180;w8=Math.max(w8,e8*0.85)}RK(w8)}function rZ(A=0,v=null,h=!1){let t=V0?.animationShots;if(!t||t.length===0)return;S8=null,_9=null,m9=!1,t0.active=!0,t0.frozen=Boolean(h),t0.shotIndex=(A%t.length+t.length)%t.length;let n0=performance.now();if(v!==null&&Number.isFinite(v)){let _8=t[t0.shotIndex],t8=Math.min(0.95,Math.max(0,v));t0.shotStartTime=n0-t8*_8.duration*1000,t0.fadeStartTime=-1,_K(n0),RK(0)}else t0.shotStartTime=n0,t0.fadeStartTime=n0,_K(n0);oQ(),JQ(),G9(4)}function LK(A){if(!V0)return;let v=V0.cameraPresets[A]?A:V0.defaultPreset,h=V0.cameraPresets[v];if(!h)return;if(S8=null,_9=null,m9=!1,a8=v,D8=h.orbit?"orbit":"camera",D.position.copy(h.pos),M.target.copy(h.target),D.fov=h.fov??33,D.updateProjectionMatrix(),D8==="camera")xZ(D.position,h.target),QQ();else M.update();mQ(),bJ(),oQ(),JQ(),G9(3)}function aQ(A){if(!V0)return;let v=V0.cameraPresets[A];if(!v)return;DJ(),_9=null,m9=!1,a8=A,D8=v.orbit?"orbit":"camera",oQ(),JQ(),S8={startTime:performance.now(),duration:750,fromPos:D.position.clone(),toPos:v.pos.clone(),fromTarget:M.target.clone(),toTarget:v.target.clone(),fromFov:D.fov,toFov:v.fov??33},G9(4)}function zY(){if(I)I.textContent=`Залы · ${vJ.length}`;if(C)C.textContent=String(vJ.length);if(!S)return;S.innerHTML="";for(let A of vJ){let v=document.createElement("button");v.type="button",v.className="hall-option",v.setAttribute("role","menuitemradio"),v.setAttribute("data-hall-id",A.id),v.innerHTML=`
        <span class="hall-option-icon">${_V(A.iconType)}</span>
        <span class="hall-option-body">
          <span class="hall-option-title-row">
            <span class="hall-option-badge">${A.badge}</span>
            <span class="hall-option-name">${A.name}</span>
          </span>
          <span class="hall-option-meta">${A.meta}</span>
        </span>
        <span class="hall-option-check" aria-hidden="true">✓</span>
      `,v.addEventListener("click",()=>{if(dQ(!1),!V0||V0.id!==A.id)IK(A.id,{updateUrl:!0})}),S.appendChild(v)}}function MY(A){if(!b||!V0)return;if(UQ(),b.innerHTML="",U8=null,Object.entries(V0.cameraPresets).forEach(([v,h])=>{let t=document.createElement("button");t.type="button",t.className=!t0.active&&v===A?"chip active":"chip",t.setAttribute("data-camera",v),t.textContent=h.label,t.addEventListener("click",()=>{aQ(v)}),b.appendChild(t)}),V0.animationShots?.length){let v=document.createElement("button");v.type="button",v.id="btn-animation",v.className=t0.active?"chip chip-anim chip-full active":"chip chip-anim chip-full",v.setAttribute("aria-pressed",String(t0.active)),v.textContent="Анимация",v.addEventListener("click",()=>{if(t0.active)if(DJ(),D8==="camera")LK(a8);else G9(2);else rZ(0)}),b.appendChild(v),U8=v}}function IK(A,{camKey:v=null,lightKey:h=null,envKey:t=null,blindsKey:n0=null,updateUrl:_8=!1}={}){let t8=KY(A);if(S8=null,_9=null,m9=!1,DJ(),UQ(),MK(),Z8)Z8.dispose(),Z8=null;if(V0=t8,Z8=V0.build(U),U.add(Z8.root),M.minDistance=V0.controls?.minDistance??0.8,M.maxDistance=V0.controls?.maxDistance??32,B)B.textContent=V0.name;if(L)L.textContent=V0.subtitle;if(document.title=`${V0.name} — 3D-макет`,S)S.querySelectorAll("[data-hall-id]").forEach((p8)=>{let w8=p8.getAttribute("data-hall-id")===V0.id;p8.classList.toggle("active",w8),p8.setAttribute("aria-checked",String(w8))});if(p)p.classList.toggle("is-hidden",!V0.hasWindows);if(n)n.classList.toggle("is-hidden",!V0.hasLedScreen);if(z0)z0.textContent=V0.screenLabel||"LED-экран";if(O9=!1,U6=null,i6=0,k6=!0,S6=!0,s0)s0.value="";if(xJ(""),A0=NY(V0),p0=WY(V0),K6=XY(),h==="house")A0.house.aud.dimmer=1,A0.house.stage.dimmer=1,p0.house.dimmer=1,K6={stageDimmer:0,houseDimmer:1};else if(h==="stage"){let p8=(V0.backPresets||[]).find((w8)=>w8.id==="white")||V0.backPresets?.[0];if(A0.frontPars=[0.85,0.85,0.85,0.85],A0.frontPreset=null,A0.backPreset=p8?.id||"white",p8)A0.backLeds=p8.leds.map((w8)=>({...w8}));A0.house.aud.dimmer=0,A0.house.stage.dimmer=0,p0.house.dimmer=0,p0.softboxes.stage.dimmer=1,p0.softboxes.wall.dimmer=1,p0.cross.dimmer=1,K6={stageDimmer:1,houseDimmer:0}}else if(h==="both"){let p8=(V0.backPresets||[]).find((w8)=>w8.id==="white")||V0.backPresets?.[0];if(A0.frontPars=[0.85,0.85,0.85,0.85],A0.frontPreset=null,A0.backPreset=p8?.id||"white",p8)A0.backLeds=p8.leds.map((w8)=>({...w8}));A0.house.aud.dimmer=0.85,A0.house.stage.dimmer=0.85,p0.house.dimmer=0.85,p0.softboxes.stage.dimmer=1,p0.softboxes.wall.dimmer=1,p0.cross.dimmer=1,K6={stageDimmer:1,houseDimmer:0.85}}if(HY(),V0.hasDmxConsole)pZ(h==="stage"?"front":"house");else if(V0.hasChamberConsole)uZ(h==="stage"?"softbox":"house");let W8=v&&V0.cameraPresets[v]?v:V0.defaultPreset;if(a8=W8,t==="day_blackout")B8="day",r8=!0;else if(t==="night_blackout")B8="night",r8=!0;else if(t==="night")B8="night",r8=!1;else B8="day",r8=!1;if(n0!==null&&n0!==void 0){let p8=String(n0).toLowerCase();if(["1","true","closed","down"].includes(p8))r8=!0;else if(["0","false","open","up"].includes(p8))r8=!1}if(R=B8==="night"?"night":"day",V0.hasHdri)k("day"),k("night");if(MY(W8),$Q(),o8({rebuildShadows:!0}),LK(W8),_8){let p8=new URL(window.location.href);p8.searchParams.set("hall",V0.id),p8.searchParams.delete("cam"),window.history.replaceState({},"",p8.toString())}}window.__HALL_STATS__=()=>({hallId:V0?V0.id:null,calls:K.info.render.calls,triangles:K.info.render.triangles,geometries:K.info.memory.geometries,textures:K.info.memory.textures,programs:K.info.programs?K.info.programs.length:0,pixelRatio:K.getPixelRatio(),hasCss3dIframe:Boolean(b0),iframeSrc:b0?b0.src:null,iframeVisible:Boolean(o9?.visible)}),window.__LIST_HALLS__=()=>vJ.map((A)=>({id:A.id,name:A.name,shortName:A.shortName})),window.__SWITCH_HALL__=(A,v={})=>IK(A,{updateUrl:!1,...v}),window.__SELECT_PRESET__=(A,v=!0)=>{if(DJ(),v)LK(A);else aQ(A)},window.__SET_CAMERA__=(A,v,h=35)=>{DJ(),S8=null,D8="orbit",D.position.set(A[0],A[1],A[2]),M.target.set(v[0],v[1],v[2]),D.fov=h,D.updateProjectionMatrix(),M.update(),mQ(),bJ(),JQ(),G9(3)},window.__SET_ENV_MODE__=(A)=>{if(A==="day")B8="day";else if(A==="night")B8="night";else if(A==="day_open")B8="day",r8=!1;else if(A==="day_blackout")B8="day",r8=!0;else if(A==="night_blackout")B8="night",r8=!0;else return;$Q(),o8({rebuildShadows:!0})},window.__SET_BLINDS__=(A)=>{r8=Boolean(A),$Q(),o8({rebuildShadows:!0})},window.__GET_ENV_STATE__=()=>({timeOfDay:B8,blindsClosed:r8}),window.__SET_FRONT_PRESET__=(A)=>mZ(A),window.__SET_FRONT_PAR__=(A,v)=>dZ(A,v),window.__SET_BACK_PRESET__=(A)=>lZ(A),window.__SET_BACK_CHASE__=(A,v=!1,h=0.8)=>cZ(A,v,h),window.__SET_BACK_LED__=(A,v)=>nZ(A,v),window.__SET_HOUSE_LIGHT__=(A,v=null)=>sQ(A,v),window.__SET_SIMPLE_LIGHT__=(A)=>DY(A),window.__SET_CHAMBER_HOUSE__=(A)=>kK(A),window.__SET_CHAMBER_SOFTBOX__=(A,v=null)=>KQ(A,v),window.__SET_CHAMBER_CROSS__=(A)=>iQ(A),window.__SET_CHAMBER_LED_PRESET__=(A)=>sZ(A),window.__SET_CHAMBER_LED_CHASE__=(A,v=!1,h=0.8)=>iZ(A,v,h),window.__SET_CHAMBER_LED__=(A,v)=>oZ(A,v),window.__GET_CHAMBER_STATE__=()=>JSON.parse(JSON.stringify(p0)),window.__GET_CUTAWAY_STATE__=()=>Z8?.getCutawayState?Z8.getCutawayState():null,window.__GET_DMX_STATE__=()=>V0?.hasDmxConsole?JSON.parse(JSON.stringify(A0)):V0?.hasChamberConsole?JSON.parse(JSON.stringify(p0)):{...K6},window.__SET_SCREEN__=(A,v="")=>{if(O9=Boolean(A),!O9)U6=null,i6=0,xJ("");else if(v){let h=ZY(v);if(h){if(U6=h.videoId,i6=h.startSeconds,s0)s0.value=v;xJ(`Видео подключено: ${h.videoId}`,"ok")}else xJ("Некорректная ссылка YouTube","error")}o8({rebuildShadows:!0})},window.__SET_ANIMATION__=(A,v=0,h=0.5,t=!1)=>{if(!A){DJ(),G9(2);return}rZ(v,h,t)},window.__RIG_STEP__=(A,v=0.35)=>zK(A,v),window.__GET_RIG_STATE__=()=>({viewportMode:D8,preset:a8,pos:D.position.toArray(),target:M.target.toArray(),fov:D.fov,yaw:k9,pitch:q9,maskVisible:x8?!x8.classList.contains("is-hidden"):!1,dockVisible:j8?!j8.classList.contains("is-hidden"):!1,hdriLoaded:Boolean(E[R]),hdriKey:R,backgroundSet:Boolean(U.background),animActive:t0.active,animCameraKey:r9,animProgress:W9}),window.__WAIT_HDRI__=()=>{if(!V0?.hasHdri)return Promise.resolve(!0);return k(R).then((A)=>Boolean(A))},window.__GET_CAM_POS__=()=>D.position.toArray(),zY();let hJ=new URLSearchParams(window.location.search),kY=hJ.get("hall")||vJ[0].id,_Y=hJ.get("cam"),LY=hJ.get("light")||BV(hJ.get("mood")),IY=hJ.get("env"),BY=hJ.get("blinds");if(IK(kY,{camKey:_Y,lightKey:LY,envKey:IY,blindsKey:BY,updateUrl:!1}),hJ.get("clean")==="1")for(let A of["hud-header","control-panel","hud-footer"]){let v=document.getElementById(A);if(v)v.style.display="none"}if(z)z.addEventListener("click",(A)=>{A.stopPropagation();let v=_?.classList.contains("is-closed");dQ(Boolean(v))});document.addEventListener("click",(A)=>{if(!x||!_||_.classList.contains("is-closed"))return;if(!x.contains(A.target))dQ(!1)}),document.addEventListener("keydown",(A)=>{if(A.key==="Escape")dQ(!1)}),M.addEventListener("start",()=>{if(D8!=="orbit")return;S8=null,DJ(),o6=!0,G9(1)}),M.addEventListener("end",()=>{o6=!1,G9(1)}),M.addEventListener("change",()=>{if(D8==="orbit")G9(2)}),J.addEventListener("pointerdown",(A)=>{if(D8!=="camera"||t0.active||A.button!==0)return;S8=null,m9=!0,Z6=A.clientX,t9=A.clientY;try{J.setPointerCapture(A.pointerId)}catch{}}),J.addEventListener("pointermove",(A)=>{if(D8==="camera"&&m9&&!t0.active){let v=A.clientX-Z6,h=A.clientY-t9;Z6=A.clientX,t9=A.clientY;let t=D.fov/45*0.0032;k9+=v*t,q9=V8.clamp(q9+h*t,-1.25,1.25),QQ(),bJ(),G9(2);return}if(o6)G9(1)},{passive:!0});function tZ(A){if(!m9)return;if(m9=!1,A&&A.pointerId!==void 0)try{J.releasePointerCapture(A.pointerId)}catch{}}if(J.addEventListener("pointerup",tZ),J.addEventListener("pointercancel",tZ),J.addEventListener("wheel",(A)=>{if(D8==="camera"&&!t0.active){A.preventDefault(),S8=null,D.fov=V8.clamp(D.fov+A.deltaY*0.03,o7,a7),D.updateProjectionMatrix(),N7(),G9(2);return}G9(1)},{passive:!1}),G8.forEach((A)=>{let v=A.getAttribute("data-rig-action");if(!v)return;let h=(n0)=>{n0.preventDefault(),S8=null,_9=v,S9=performance.now(),A.classList.add("is-pressed"),zK(v,0.12),G9(2)},t=()=>{if(_9===v)_9=null;A.classList.remove("is-pressed")};A.addEventListener("pointerdown",h),A.addEventListener("pointerup",t),A.addEventListener("pointerleave",t),A.addEventListener("pointercancel",t)}),X8)X8.addEventListener("input",()=>{if(D8!=="camera"||t0.active)return;S8=null;let A=parseFloat(X8.value),v=Number.isFinite(A)?o7+a7-A:45;D.fov=V8.clamp(v,o7,a7),D.updateProjectionMatrix(),N7(),G9(2)});if(s8)s8.addEventListener("click",()=>{if(!V0)return;aQ(a8)});if(g.forEach((A)=>{A.addEventListener("click",()=>{let v=A.getAttribute("data-time-of-day");if(v!=="day"&&v!=="night")return;B8=v,$Q(),o8({rebuildShadows:!0})})}),d)d.addEventListener("click",()=>{r8=!r8,$Q(),o8({rebuildShadows:!0})});if(s.forEach((A)=>{A.addEventListener("click",()=>{let v=A.getAttribute("data-dmx-tab");if(v)pZ(v)})}),I0)I0.addEventListener("input",()=>{dZ(A0.frontTarget,Number(I0.value)/100)});let ZQ=(A,v,h)=>{if(!A)return;A.addEventListener("input",()=>{nZ(A0.backTarget,{[v]:Number(A.value)/h})})};ZQ(a,"dimmer",100),ZQ(y,"r",255),ZQ(U0,"g",255),ZQ(q0,"b",255),ZQ(M0,"w",255),f.forEach((A)=>{A.addEventListener("click",()=>{sQ({dimmer:parseFloat(A.getAttribute("data-house-dim")||"0")})})});let rQ=(A,v,h)=>{if(!A)return;A.addEventListener("input",()=>{sQ({[v]:Number(A.value)/h})})};if(rQ(P,"dimmer",100),rQ(N0,"r",255),rQ(c0,"g",255),rQ(w0,"b",255),_0.forEach((A)=>{A.addEventListener("click",()=>{let v=A.getAttribute("data-chamber-tab");if(v)uZ(v)})}),T8.forEach((A)=>{A.addEventListener("click",()=>{kK({dimmer:parseFloat(A.getAttribute("data-ch-house-dim")||"0")})})}),m)m.addEventListener("input",()=>{kK({dimmer:Number(m.value)/100})});if(F0.forEach((A)=>{A.addEventListener("click",()=>{KQ({dimmer:parseFloat(A.getAttribute("data-ch-softbox-dim")||"0")})})}),y0)y0.addEventListener("input",()=>{KQ({dimmer:Number(y0.value)/100})});if(Q8.forEach((A)=>{A.addEventListener("click",()=>{KQ({cct:parseFloat(A.getAttribute("data-ch-softbox-cct")||"4500")})})}),A8)A8.addEventListener("input",()=>{KQ({cct:Number(A8.value)})});k8.forEach((A)=>{A.addEventListener("click",()=>{iQ({dimmer:parseFloat(A.getAttribute("data-ch-cross-dim")||"0")})})});let tQ=(A,v,h)=>{if(!A)return;A.addEventListener("input",()=>{iQ({[v]:Number(A.value)/h})})};tQ(Q9,"dimmer",100),tQ(Y8,"r",255),tQ(m8,"g",255),tQ(K9,"b",255);let qQ=(A,v,h)=>{if(!A)return;A.addEventListener("input",()=>{oZ(p0.ledTarget,{[v]:Number(A.value)/h})})};if(qQ(c6,"dimmer",100),qQ(T9,"r",255),qQ(j6,"g",255),qQ(T,"b",255),qQ(e,"w",255),j0.forEach((A)=>{A.addEventListener("click",()=>{let v=A.getAttribute("data-screen-power")==="on";if(O9===v)return;if(O9=v,!O9)xJ("");o8({rebuildShadows:!0})})}),m0)m0.addEventListener("submit",(A)=>{A.preventDefault();let v=s0?.value||"",h=ZY(v);if(!h){xJ("Вставьте корректную ссылку YouTube или 11-символьный ID.","error");return}O9=!0,U6=h.videoId,i6=h.startSeconds,xJ(`Воспроизводится: ${h.videoId}`,"ok"),o8({rebuildShadows:!0})});if(i0)i0.addEventListener("click",()=>{if(!b0)return;k6=!k6,gZ(k6?"playVideo":"pauseVideo"),nQ()});if(N8)N8.addEventListener("click",()=>{if(!b0)return;S6=!S6,gZ(S6?"mute":"unMute"),nQ()});if(j9)j9.addEventListener("click",()=>{if(!V0)return;aQ(V0.defaultPreset)});if(F9&&W6)F9.addEventListener("click",()=>{let A=W6.classList.toggle("is-collapsed");F9.setAttribute("aria-expanded",String(!A))});J.addEventListener("webglcontextlost",(A)=>{if(A.preventDefault(),e9!==null)cancelAnimationFrame(e9),e9=null;fZ("Контекст WebGL был потерян. Попробуйте обновить страницу.")});function PY(){let{innerWidth:A,innerHeight:v}=window;if(D.aspect=A/v,D.updateProjectionMatrix(),K.setSize(A,v),X)X.setSize(A,v);if(t0.active&&i8)aZ();G9(2)}window.addEventListener("resize",PY);function BK(A){if(e9=null,GJ&&A-_6<r7){e9=requestAnimationFrame(BK);return}if(_6=A,_9&&D8==="camera"&&!t0.active){let t=Math.min(0.08,Math.max(0.008,(A-S9)/1000));S9=A,zK(_9,t)}if(t0.active){if(!t0.frozen)_K(A)}else if(S8){let t=Math.min(1,(A-S8.startTime)/S8.duration),n0=qY(t);D.position.lerpVectors(S8.fromPos,S8.toPos,n0),M.target.lerpVectors(S8.fromTarget,S8.toTarget,n0);let _8=S8.fromFov+(S8.toFov-S8.fromFov)*n0;if(Math.abs(_8-D.fov)>0.0001)D.fov=_8,D.updateProjectionMatrix(),N7();if(D8==="camera")xZ(D.position,M.target),QQ();if(t>=1)S8=null}let v=FY();if(v){if(V0?.hasDmxConsole&&A0.activeChase)Z8.applyChase(A0.activeChase,(A-A0.chaseStartTime)/1000);else if(V0?.hasChamberConsole&&p0.activeChase)Z8.applyChase(p0.activeChase,(A-p0.chaseStartTime)/1000)}if(a6.copy(D.position),r6.copy(M.target),t0.active)D.lookAt(M.target),D.updateMatrixWorld();else if(D8==="camera"){if(!S8)QQ()}else M.update();if(mQ(),bJ(),K.render(U,D),X&&o9)Y.position.copy(D.position).multiplyScalar(l6),Y.quaternion.copy(D.quaternion),Y.fov=D.fov,Y.aspect=D.aspect,Y.near=D.near*l6,Y.far=D.far*l6,Y.updateProjectionMatrix(),X.render(q,Y);if(!GJ){GJ=!0;let t=document.getElementById("loading-overlay");if(t)t.classList.add("is-hidden")}let h=!t0.active&&D8==="orbit"&&(a6.distanceToSquared(D.position)>0.0000001||r6.distanceToSquared(M.target)>0.0000001);if(y6>0)y6-=1;if(t0.active&&!t0.frozen||S8||_9||v||h||y6>0)e9=requestAnimationFrame(BK)}G9(2)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",EY);else EY();

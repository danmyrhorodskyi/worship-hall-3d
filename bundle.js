var MZ="172",_9={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},w9={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},kZ=0,NQ=1,VZ=2;var qQ=1,lJ=2,$9=3,F6=0,S8=1,h8=2,C9=0,i6=1,GQ=2,DQ=3,EQ=4,LZ=5,R6=100,zZ=101,BZ=102,IZ=103,_Z=104,wZ=200,CZ=201,AZ=202,PZ=203,TZ=204,SZ=205,jZ=206,yZ=207,fZ=208,vZ=209,bZ=210,hZ=211,xZ=212,gZ=213,pZ=214,uJ=0,cJ=1,sJ=2,o6=3,nJ=4,iJ=5,oJ=6,aJ=7,mZ=0,dZ=1,lZ=2,O9=0,uZ=1,cZ=2,sZ=3,rJ=4,nZ=5,iZ=6,oZ=7;var M6=301,g9=302,tJ=303,eJ=304,a6=306,r6=1000,aZ=1001,rZ=1002,k6=1003,tZ=1004;var t6=1005;var p9=1006,J7=1007;var V6=1008;var A9=1009,eZ=1010,JK=1011,e6=1012,OQ=1013,L6=1014,P9=1015,JJ=1016,FQ=1017,RQ=1018,z6=1020,QK=35902,$K=1021,ZK=1022,Z9=1023,KK=1024,YK=1025,Q7=1026,QJ=1027,WK=1028,MQ=1029,XK=1030,kQ=1031;var VQ=1033,$7=33776,Z7=33777,K7=33778,Y7=33779,LQ=35840,zQ=35841,BQ=35842,IQ=35843,_Q=36196,wQ=37492,CQ=37496,AQ=37808,PQ=37809,TQ=37810,SQ=37811,jQ=37812,yQ=37813,fQ=37814,vQ=37815,bQ=37816,hQ=37817,xQ=37818,gQ=37819,pQ=37820,mQ=37821,W7=36492,dQ=36494,lQ=36495,UK=36283,uQ=36284,cQ=36285,sQ=36286;var HK=3201;var NK=0,qK=1,m9="",B6="srgb",$J="srgb-linear",nQ="linear",W8="srgb";var GK=512,DK=513,EK=514,iQ=515,OK=516,FK=517,RK=518,MK=519;var oQ="300 es",kK=2000;class F9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){if(this._listeners===void 0)return!1;let $=this._listeners;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){if(this._listeners===void 0)return;let Z=this._listeners[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let $=this._listeners[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,Y=Z.length;K<Y;K++)Z[K].call(this,J);J.target=null}}}var _8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],n$=1234567,p6=Math.PI/180,h9=180/Math.PI;function d9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(_8[J&255]+_8[J>>8&255]+_8[J>>16&255]+_8[J>>24&255]+"-"+_8[Q&255]+_8[Q>>8&255]+"-"+_8[Q>>16&15|64]+_8[Q>>24&255]+"-"+_8[$&63|128]+_8[$>>8&255]+"-"+_8[$>>16&255]+_8[$>>24&255]+_8[Z&255]+_8[Z>>8&255]+_8[Z>>16&255]+_8[Z>>24&255]).toLowerCase()}function u0(J,Q,$){return Math.max(Q,Math.min($,J))}function aQ(J,Q){return(J%Q+Q)%Q}function fY(J,Q,$,Z,K){return Z+(J-Q)*(K-Z)/($-Q)}function vY(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function m6(J,Q,$){return(1-$)*J+$*Q}function bY(J,Q,$,Z){return m6(J,Q,1-Math.exp(-$*Z))}function hY(J,Q=1){return Q-Math.abs(aQ(J,Q*2)-Q)}function xY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function gY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function pY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function mY(J,Q){return J+Math.random()*(Q-J)}function dY(J){return J*(0.5-Math.random())}function lY(J){if(J!==void 0)n$=J;let Q=n$+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function uY(J){return J*p6}function cY(J){return J*h9}function sY(J){return(J&J-1)===0&&J!==0}function nY(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function iY(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function oY(J,Q,$,Z,K){let{cos:Y,sin:W}=Math,X=Y($/2),H=W($/2),U=Y((Q+Z)/2),N=W((Q+Z)/2),q=Y((Q-Z)/2),G=W((Q-Z)/2),D=Y((Z-Q)/2),F=W((Z-Q)/2);switch(K){case"XYX":J.set(X*N,H*q,H*G,X*U);break;case"YZY":J.set(H*G,X*N,H*q,X*U);break;case"ZXZ":J.set(H*q,H*G,X*N,X*U);break;case"XZX":J.set(X*N,H*F,H*D,X*U);break;case"YXY":J.set(H*D,X*N,H*F,X*U);break;case"ZYZ":J.set(H*F,H*D,X*N,X*U);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function D6(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw new Error("Invalid component type.")}}function T8(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw new Error("Invalid component type.")}}var rQ={DEG2RAD:p6,RAD2DEG:h9,generateUUID:d9,clamp:u0,euclideanModulo:aQ,mapLinear:fY,inverseLerp:vY,lerp:m6,damp:bY,pingpong:hY,smoothstep:xY,smootherstep:gY,randInt:pY,randFloat:mY,randFloatSpread:dY,seededRandom:lY,degToRad:uY,radToDeg:cY,isPowerOfTwo:sY,ceilPowerOfTwo:nY,floorPowerOfTwo:iY,setQuaternionFromProperEuler:oY,normalize:T8,denormalize:D6};class Z0{constructor(J=0,Q=0){Z0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=u0(this.x,J.x,Q.x),this.y=u0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=u0(this.x,J,Q),this.y=u0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(u0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(u0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,Y=this.y-J.y;return this.x=K*$-Y*Z+J.x,this.y=K*Z+Y*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class m0{constructor(J,Q,$,Z,K,Y,W,X,H){if(m0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,Y,W,X,H)}set(J,Q,$,Z,K,Y,W,X,H){let U=this.elements;return U[0]=J,U[1]=Z,U[2]=W,U[3]=Q,U[4]=K,U[5]=X,U[6]=$,U[7]=Y,U[8]=H,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,Y=$[0],W=$[3],X=$[6],H=$[1],U=$[4],N=$[7],q=$[2],G=$[5],D=$[8],F=Z[0],R=Z[3],E=Z[6],O=Z[1],B=Z[4],M=Z[7],I=Z[2],S=Z[5],_=Z[8];return K[0]=Y*F+W*O+X*I,K[3]=Y*R+W*B+X*S,K[6]=Y*E+W*M+X*_,K[1]=H*F+U*O+N*I,K[4]=H*R+U*B+N*S,K[7]=H*E+U*M+N*_,K[2]=q*F+G*O+D*I,K[5]=q*R+G*B+D*S,K[8]=q*E+G*M+D*_,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],Y=J[4],W=J[5],X=J[6],H=J[7],U=J[8];return Q*Y*U-Q*W*H-$*K*U+$*W*X+Z*K*H-Z*Y*X}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],Y=J[4],W=J[5],X=J[6],H=J[7],U=J[8],N=U*Y-W*H,q=W*X-U*K,G=H*K-Y*X,D=Q*N+$*q+Z*G;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let F=1/D;return J[0]=N*F,J[1]=(Z*H-U*$)*F,J[2]=(W*$-Z*Y)*F,J[3]=q*F,J[4]=(U*Q-Z*X)*F,J[5]=(Z*K-W*Q)*F,J[6]=G*F,J[7]=($*X-H*Q)*F,J[8]=(Y*Q-$*K)*F,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,Y,W){let X=Math.cos(K),H=Math.sin(K);return this.set($*X,$*H,-$*(X*Y+H*W)+Y+J,-Z*H,Z*X,-Z*(-H*Y+X*W)+W+Q,0,0,1),this}scale(J,Q){return this.premultiply(h7.makeScale(J,Q)),this}rotate(J){return this.premultiply(h7.makeRotation(-J)),this}translate(J,Q){return this.premultiply(h7.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var h7=new m0;function tQ(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function u6(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function VK(){let J=u6("canvas");return J.style.display="block",J}var i$={};function l9(J){if(J in i$)return;i$[J]=!0,console.warn(J)}function LK(J,Q,$){return new Promise(function(Z,K){function Y(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(Y,$);break;default:Z()}}setTimeout(Y,$)})}function zK(J){let Q=J.elements;Q[2]=0.5*Q[2]+0.5*Q[3],Q[6]=0.5*Q[6]+0.5*Q[7],Q[10]=0.5*Q[10]+0.5*Q[11],Q[14]=0.5*Q[14]+0.5*Q[15]}function BK(J){let Q=J.elements;if(Q[11]===-1)Q[10]=-Q[10]-1,Q[14]=-Q[14];else Q[10]=-Q[10],Q[14]=-Q[14]+1}var o$=new m0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),a$=new m0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function aY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,Y,W){if(this.enabled===!1||Y===W||!Y||!W)return K;if(this.spaces[Y].transfer==="srgb")K.r=D9(K.r),K.g=D9(K.g),K.b=D9(K.b);if(this.spaces[Y].primaries!==this.spaces[W].primaries)K.applyMatrix3(this.spaces[Y].toXYZ),K.applyMatrix3(this.spaces[W].fromXYZ);if(this.spaces[W].transfer==="srgb")K.r=O6(K.r),K.g=O6(K.g),K.b=O6(K.b);return K},fromWorkingColorSpace:function(K,Y){return this.convert(K,this.workingColorSpace,Y)},toWorkingColorSpace:function(K,Y){return this.convert(K,Y,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getLuminanceCoefficients:function(K,Y=this.workingColorSpace){return K.fromArray(this.spaces[Y].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,Y,W){return K.copy(this.spaces[Y].toXYZ).multiply(this.spaces[W].fromXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:o$,fromXYZ:a$,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:o$,fromXYZ:a$,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var a0=aY();function D9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function O6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var Q6;class eQ{static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let Q;if(J instanceof HTMLCanvasElement)Q=J;else{if(Q6===void 0)Q6=u6("canvas");Q6.width=J.width,Q6.height=J.height;let $=Q6.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);Q=Q6}if(Q.width>2048||Q.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Q.toDataURL("image/jpeg",0.6);else return Q.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=u6("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let Y=0;Y<K.length;Y++)K[Y]=D9(K[Y]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(D9(Q[$]/255)*255);else Q[$]=D9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var rY=0;class X7{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rY++}),this.uuid=d9(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let Y=0,W=Z.length;Y<W;Y++)if(Z[Y].isDataTexture)K.push(x7(Z[Y].image));else K.push(x7(Z[Y]))}else K=x7(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function x7(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return eQ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var tY=0;class C8 extends F9{constructor(J=C8.DEFAULT_IMAGE,Q=C8.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,Y=1008,W=1023,X=1009,H=C8.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:tY++}),this.uuid=d9(),this.name="",this.source=new X7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=Y,this.anisotropy=H,this.format=W,this.internalFormat=null,this.type=X,this.offset=new Z0(0,0),this.repeat=new Z0(1,1),this.center=new Z0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new m0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}C8.DEFAULT_IMAGE=null;C8.DEFAULT_MAPPING=300;C8.DEFAULT_ANISOTROPY=1;class K8{constructor(J=0,Q=0,$=0,Z=1){K8.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,Y=J.elements;return this.x=Y[0]*Q+Y[4]*$+Y[8]*Z+Y[12]*K,this.y=Y[1]*Q+Y[5]*$+Y[9]*Z+Y[13]*K,this.z=Y[2]*Q+Y[6]*$+Y[10]*Z+Y[14]*K,this.w=Y[3]*Q+Y[7]*$+Y[11]*Z+Y[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,Y=0.01,W=0.1,X=J.elements,H=X[0],U=X[4],N=X[8],q=X[1],G=X[5],D=X[9],F=X[2],R=X[6],E=X[10];if(Math.abs(U-q)<0.01&&Math.abs(N-F)<0.01&&Math.abs(D-R)<0.01){if(Math.abs(U+q)<0.1&&Math.abs(N+F)<0.1&&Math.abs(D+R)<0.1&&Math.abs(H+G+E-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let B=(H+1)/2,M=(G+1)/2,I=(E+1)/2,S=(U+q)/4,_=(N+F)/4,C=(D+R)/4;if(B>M&&B>I)if(B<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(B),Z=S/$,K=_/$;else if(M>I)if(M<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(M),$=S/Z,K=C/Z;else if(I<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(I),$=_/K,Z=C/K;return this.set($,Z,K,Q),this}let O=Math.sqrt((R-D)*(R-D)+(N-F)*(N-F)+(q-U)*(q-U));if(Math.abs(O)<0.001)O=1;return this.x=(R-D)/O,this.y=(N-F)/O,this.z=(q-U)/O,this.w=Math.acos((H+G+E-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=u0(this.x,J.x,Q.x),this.y=u0(this.y,J.y,Q.y),this.z=u0(this.z,J.z,Q.z),this.w=u0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=u0(this.x,J,Q),this.y=u0(this.y,J,Q),this.z=u0(this.z,J,Q),this.w=u0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(u0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class J$ extends F9{constructor(J=1,Q=1,$={}){super();this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=1,this.scissor=new K8(0,0,J,Q),this.scissorTest=!1,this.viewport=new K8(0,0,J,Q);let Z={width:J,height:Q,depth:1};$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},$);let K=new C8(Z,$.mapping,$.wrapS,$.wrapT,$.magFilter,$.minFilter,$.format,$.type,$.anisotropy,$.colorSpace);K.flipY=!1,K.generateMipmaps=$.generateMipmaps,K.internalFormat=$.internalFormat,this.textures=[];let Y=$.count;for(let W=0;W<Y;W++)this.textures[W]=K.clone(),this.textures[W].isRenderTargetTexture=!0,this.textures[W].renderTarget=this;this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,K=this.textures.length;Z<K;Z++)this.textures[Z].image.width=J,this.textures[Z].image.height=Q,this.textures[Z].image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let $=0,Z=J.textures.length;$<Z;$++)this.textures[$]=J.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let Q=Object.assign({},J.texture.image);if(this.texture.source=new X7(Q),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class R9 extends J${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class U7 extends C8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class Q$ extends C8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class e8{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,Y,W){let X=$[Z+0],H=$[Z+1],U=$[Z+2],N=$[Z+3],q=K[Y+0],G=K[Y+1],D=K[Y+2],F=K[Y+3];if(W===0){J[Q+0]=X,J[Q+1]=H,J[Q+2]=U,J[Q+3]=N;return}if(W===1){J[Q+0]=q,J[Q+1]=G,J[Q+2]=D,J[Q+3]=F;return}if(N!==F||X!==q||H!==G||U!==D){let R=1-W,E=X*q+H*G+U*D+N*F,O=E>=0?1:-1,B=1-E*E;if(B>Number.EPSILON){let I=Math.sqrt(B),S=Math.atan2(I,E*O);R=Math.sin(R*S)/I,W=Math.sin(W*S)/I}let M=W*O;if(X=X*R+q*M,H=H*R+G*M,U=U*R+D*M,N=N*R+F*M,R===1-W){let I=1/Math.sqrt(X*X+H*H+U*U+N*N);X*=I,H*=I,U*=I,N*=I}}J[Q]=X,J[Q+1]=H,J[Q+2]=U,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,$,Z,K,Y){let W=$[Z],X=$[Z+1],H=$[Z+2],U=$[Z+3],N=K[Y],q=K[Y+1],G=K[Y+2],D=K[Y+3];return J[Q]=W*D+U*N+X*G-H*q,J[Q+1]=X*D+U*q+H*N-W*G,J[Q+2]=H*D+U*G+W*q-X*N,J[Q+3]=U*D-W*N-X*q-H*G,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:Y}=J,W=Math.cos,X=Math.sin,H=W($/2),U=W(Z/2),N=W(K/2),q=X($/2),G=X(Z/2),D=X(K/2);switch(Y){case"XYZ":this._x=q*U*N+H*G*D,this._y=H*G*N-q*U*D,this._z=H*U*D+q*G*N,this._w=H*U*N-q*G*D;break;case"YXZ":this._x=q*U*N+H*G*D,this._y=H*G*N-q*U*D,this._z=H*U*D-q*G*N,this._w=H*U*N+q*G*D;break;case"ZXY":this._x=q*U*N-H*G*D,this._y=H*G*N+q*U*D,this._z=H*U*D+q*G*N,this._w=H*U*N-q*G*D;break;case"ZYX":this._x=q*U*N-H*G*D,this._y=H*G*N+q*U*D,this._z=H*U*D-q*G*N,this._w=H*U*N+q*G*D;break;case"YZX":this._x=q*U*N+H*G*D,this._y=H*G*N+q*U*D,this._z=H*U*D-q*G*N,this._w=H*U*N-q*G*D;break;case"XZY":this._x=q*U*N-H*G*D,this._y=H*G*N-q*U*D,this._z=H*U*D+q*G*N,this._w=H*U*N+q*G*D;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+Y)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],Y=Q[1],W=Q[5],X=Q[9],H=Q[2],U=Q[6],N=Q[10],q=$+W+N;if(q>0){let G=0.5/Math.sqrt(q+1);this._w=0.25/G,this._x=(U-X)*G,this._y=(K-H)*G,this._z=(Y-Z)*G}else if($>W&&$>N){let G=2*Math.sqrt(1+$-W-N);this._w=(U-X)/G,this._x=0.25*G,this._y=(Z+Y)/G,this._z=(K+H)/G}else if(W>N){let G=2*Math.sqrt(1+W-$-N);this._w=(K-H)/G,this._x=(Z+Y)/G,this._y=0.25*G,this._z=(X+U)/G}else{let G=2*Math.sqrt(1+N-$-W);this._w=(Y-Z)/G,this._x=(K+H)/G,this._y=(X+U)/G,this._z=0.25*G}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<Number.EPSILON)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(u0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:Y}=J,W=Q._x,X=Q._y,H=Q._z,U=Q._w;return this._x=$*U+Y*W+Z*H-K*X,this._y=Z*U+Y*X+K*W-$*H,this._z=K*U+Y*H+$*X-Z*W,this._w=Y*U-$*W-Z*X-K*H,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let $=this._x,Z=this._y,K=this._z,Y=this._w,W=Y*J._w+$*J._x+Z*J._y+K*J._z;if(W<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,W=-W;else this.copy(J);if(W>=1)return this._w=Y,this._x=$,this._y=Z,this._z=K,this;let X=1-W*W;if(X<=Number.EPSILON){let G=1-Q;return this._w=G*Y+Q*this._w,this._x=G*$+Q*this._x,this._y=G*Z+Q*this._y,this._z=G*K+Q*this._z,this.normalize(),this}let H=Math.sqrt(X),U=Math.atan2(H,W),N=Math.sin((1-Q)*U)/H,q=Math.sin(Q*U)/H;return this._w=Y*N+this._w*q,this._x=$*N+this._x*q,this._y=Z*N+this._y*q,this._z=K*N+this._z*q,this._onChangeCallback(),this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(J=0,Q=0,$=0){A.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(r$.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(r$.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,Y=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*Y,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*Y,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*Y,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,Y=J.y,W=J.z,X=J.w,H=2*(Y*Z-W*$),U=2*(W*Q-K*Z),N=2*(K*$-Y*Q);return this.x=Q+X*H+Y*N-W*U,this.y=$+X*U+W*H-K*N,this.z=Z+X*N+K*U-Y*H,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=u0(this.x,J.x,Q.x),this.y=u0(this.y,J.y,Q.y),this.z=u0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=u0(this.x,J,Q),this.y=u0(this.y,J,Q),this.z=u0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(u0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,Y=Q.x,W=Q.y,X=Q.z;return this.x=Z*X-K*W,this.y=K*Y-$*X,this.z=$*W-Z*Y,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return g7.copy(this).projectOnVector(J),this.sub(g7)}reflect(J){return this.sub(g7.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(u0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var g7=new A,r$=new e8;class u9{constructor(J=new A(1/0,1/0,1/0),Q=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(i8.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(i8.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=i8.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0)for(let Y=0,W=K.count;Y<W;Y++){if(J.isMesh===!0)J.getVertexPosition(Y,i8);else i8.fromBufferAttribute(K,Y);i8.applyMatrix4(J.matrixWorld),this.expandByPoint(i8)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();VJ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();VJ.copy($.boundingBox)}VJ.applyMatrix4(J.matrixWorld),this.union(VJ)}}let Z=J.children;for(let K=0,Y=Z.length;K<Y;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,i8),i8.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(v6),LJ.subVectors(this.max,v6),$6.subVectors(J.a,v6),Z6.subVectors(J.b,v6),K6.subVectors(J.c,v6),k9.subVectors(Z6,$6),V9.subVectors(K6,Z6),y9.subVectors($6,K6);let Q=[0,-k9.z,k9.y,0,-V9.z,V9.y,0,-y9.z,y9.y,k9.z,0,-k9.x,V9.z,0,-V9.x,y9.z,0,-y9.x,-k9.y,k9.x,0,-V9.y,V9.x,0,-y9.y,y9.x,0];if(!p7(Q,$6,Z6,K6,LJ))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!p7(Q,$6,Z6,K6,LJ))return!1;return zJ.crossVectors(k9,V9),Q=[zJ.x,zJ.y,zJ.z],p7(Q,$6,Z6,K6,LJ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,i8).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(i8).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return U9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),U9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),U9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),U9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),U9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),U9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),U9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),U9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(U9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var U9=[new A,new A,new A,new A,new A,new A,new A,new A],i8=new A,VJ=new u9,$6=new A,Z6=new A,K6=new A,k9=new A,V9=new A,y9=new A,v6=new A,LJ=new A,zJ=new A,f9=new A;function p7(J,Q,$,Z,K){for(let Y=0,W=J.length-3;Y<=W;Y+=3){f9.fromArray(J,Y);let X=K.x*Math.abs(f9.x)+K.y*Math.abs(f9.y)+K.z*Math.abs(f9.z),H=Q.dot(f9),U=$.dot(f9),N=Z.dot(f9);if(Math.max(-Math.max(H,U,N),Math.min(H,U,N))>X)return!1}return!0}var eY=new u9,b6=new A,m7=new A;class ZJ{constructor(J=new A,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else eY.setFromPoints(J).getCenter($);let Z=0;for(let K=0,Y=J.length;K<Y;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;b6.subVectors(J,this.center);let Q=b6.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(b6,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else m7.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(b6.copy(J.center).add(m7)),this.expandByPoint(b6.copy(J.center).sub(m7));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var H9=new A,d7=new A,BJ=new A,L9=new A,l7=new A,IJ=new A,u7=new A;class KJ{constructor(J=new A,Q=new A(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,H9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=H9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return H9.copy(this.origin).addScaledVector(this.direction,Q),H9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){d7.copy(J).add(Q).multiplyScalar(0.5),BJ.copy(Q).sub(J).normalize(),L9.copy(this.origin).sub(d7);let K=J.distanceTo(Q)*0.5,Y=-this.direction.dot(BJ),W=L9.dot(this.direction),X=-L9.dot(BJ),H=L9.lengthSq(),U=Math.abs(1-Y*Y),N,q,G,D;if(U>0)if(N=Y*X-W,q=Y*W-X,D=K*U,N>=0)if(q>=-D)if(q<=D){let F=1/U;N*=F,q*=F,G=N*(N+Y*q+2*W)+q*(Y*N+q+2*X)+H}else q=K,N=Math.max(0,-(Y*q+W)),G=-N*N+q*(q+2*X)+H;else q=-K,N=Math.max(0,-(Y*q+W)),G=-N*N+q*(q+2*X)+H;else if(q<=-D)N=Math.max(0,-(-Y*K+W)),q=N>0?-K:Math.min(Math.max(-K,-X),K),G=-N*N+q*(q+2*X)+H;else if(q<=D)N=0,q=Math.min(Math.max(-K,-X),K),G=q*(q+2*X)+H;else N=Math.max(0,-(Y*K+W)),q=N>0?K:Math.min(Math.max(-K,-X),K),G=-N*N+q*(q+2*X)+H;else q=Y>0?-K:K,N=Math.max(0,-(Y*q+W)),G=-N*N+q*(q+2*X)+H;if($)$.copy(this.origin).addScaledVector(this.direction,N);if(Z)Z.copy(d7).addScaledVector(BJ,q);return G}intersectSphere(J,Q){H9.subVectors(J.center,this.origin);let $=H9.dot(this.direction),Z=H9.dot(H9)-$*$,K=J.radius*J.radius;if(Z>K)return null;let Y=Math.sqrt(K-Z),W=$-Y,X=$+Y;if(X<0)return null;if(W<0)return this.at(X,Q);return this.at(W,Q)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,Y,W,X,H=1/this.direction.x,U=1/this.direction.y,N=1/this.direction.z,q=this.origin;if(H>=0)$=(J.min.x-q.x)*H,Z=(J.max.x-q.x)*H;else $=(J.max.x-q.x)*H,Z=(J.min.x-q.x)*H;if(U>=0)K=(J.min.y-q.y)*U,Y=(J.max.y-q.y)*U;else K=(J.max.y-q.y)*U,Y=(J.min.y-q.y)*U;if($>Y||K>Z)return null;if(K>$||isNaN($))$=K;if(Y<Z||isNaN(Z))Z=Y;if(N>=0)W=(J.min.z-q.z)*N,X=(J.max.z-q.z)*N;else W=(J.max.z-q.z)*N,X=(J.min.z-q.z)*N;if($>X||W>Z)return null;if(W>$||$!==$)$=W;if(X<Z||Z!==Z)Z=X;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,H9)!==null}intersectTriangle(J,Q,$,Z,K){l7.subVectors(Q,J),IJ.subVectors($,J),u7.crossVectors(l7,IJ);let Y=this.direction.dot(u7),W;if(Y>0){if(Z)return null;W=1}else if(Y<0)W=-1,Y=-Y;else return null;L9.subVectors(this.origin,J);let X=W*this.direction.dot(IJ.crossVectors(L9,IJ));if(X<0)return null;let H=W*this.direction.dot(l7.cross(L9));if(H<0)return null;if(X+H>Y)return null;let U=-W*L9.dot(u7);if(U<0)return null;return this.at(U/Y,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class X8{constructor(J,Q,$,Z,K,Y,W,X,H,U,N,q,G,D,F,R){if(X8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,Y,W,X,H,U,N,q,G,D,F,R)}set(J,Q,$,Z,K,Y,W,X,H,U,N,q,G,D,F,R){let E=this.elements;return E[0]=J,E[4]=Q,E[8]=$,E[12]=Z,E[1]=K,E[5]=Y,E[9]=W,E[13]=X,E[2]=H,E[6]=U,E[10]=N,E[14]=q,E[3]=G,E[7]=D,E[11]=F,E[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new X8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,$=J.elements,Z=1/Y6.setFromMatrixColumn(J,0).length(),K=1/Y6.setFromMatrixColumn(J,1).length(),Y=1/Y6.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*Y,Q[9]=$[9]*Y,Q[10]=$[10]*Y,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,Y=Math.cos($),W=Math.sin($),X=Math.cos(Z),H=Math.sin(Z),U=Math.cos(K),N=Math.sin(K);if(J.order==="XYZ"){let q=Y*U,G=Y*N,D=W*U,F=W*N;Q[0]=X*U,Q[4]=-X*N,Q[8]=H,Q[1]=G+D*H,Q[5]=q-F*H,Q[9]=-W*X,Q[2]=F-q*H,Q[6]=D+G*H,Q[10]=Y*X}else if(J.order==="YXZ"){let q=X*U,G=X*N,D=H*U,F=H*N;Q[0]=q+F*W,Q[4]=D*W-G,Q[8]=Y*H,Q[1]=Y*N,Q[5]=Y*U,Q[9]=-W,Q[2]=G*W-D,Q[6]=F+q*W,Q[10]=Y*X}else if(J.order==="ZXY"){let q=X*U,G=X*N,D=H*U,F=H*N;Q[0]=q-F*W,Q[4]=-Y*N,Q[8]=D+G*W,Q[1]=G+D*W,Q[5]=Y*U,Q[9]=F-q*W,Q[2]=-Y*H,Q[6]=W,Q[10]=Y*X}else if(J.order==="ZYX"){let q=Y*U,G=Y*N,D=W*U,F=W*N;Q[0]=X*U,Q[4]=D*H-G,Q[8]=q*H+F,Q[1]=X*N,Q[5]=F*H+q,Q[9]=G*H-D,Q[2]=-H,Q[6]=W*X,Q[10]=Y*X}else if(J.order==="YZX"){let q=Y*X,G=Y*H,D=W*X,F=W*H;Q[0]=X*U,Q[4]=F-q*N,Q[8]=D*N+G,Q[1]=N,Q[5]=Y*U,Q[9]=-W*U,Q[2]=-H*U,Q[6]=G*N+D,Q[10]=q-F*N}else if(J.order==="XZY"){let q=Y*X,G=Y*H,D=W*X,F=W*H;Q[0]=X*U,Q[4]=-N,Q[8]=H*U,Q[1]=q*N+F,Q[5]=Y*U,Q[9]=G*N-D,Q[2]=D*N-G,Q[6]=W*U,Q[10]=F*N+q}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(JW,J,QW)}lookAt(J,Q,$){let Z=this.elements;if(v8.subVectors(J,Q),v8.lengthSq()===0)v8.z=1;if(v8.normalize(),z9.crossVectors($,v8),z9.lengthSq()===0){if(Math.abs($.z)===1)v8.x+=0.0001;else v8.z+=0.0001;v8.normalize(),z9.crossVectors($,v8)}return z9.normalize(),_J.crossVectors(v8,z9),Z[0]=z9.x,Z[4]=_J.x,Z[8]=v8.x,Z[1]=z9.y,Z[5]=_J.y,Z[9]=v8.y,Z[2]=z9.z,Z[6]=_J.z,Z[10]=v8.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,Y=$[0],W=$[4],X=$[8],H=$[12],U=$[1],N=$[5],q=$[9],G=$[13],D=$[2],F=$[6],R=$[10],E=$[14],O=$[3],B=$[7],M=$[11],I=$[15],S=Z[0],_=Z[4],C=Z[8],v=Z[12],k=Z[1],L=Z[5],T=Z[9],h=Z[13],g=Z[2],d=Z[6],u=Z[10],l=Z[14],r=Z[3],j=Z[7],e=Z[11],Q0=Z[15];return K[0]=Y*S+W*k+X*g+H*r,K[4]=Y*_+W*L+X*d+H*j,K[8]=Y*C+W*T+X*u+H*e,K[12]=Y*v+W*h+X*l+H*Q0,K[1]=U*S+N*k+q*g+G*r,K[5]=U*_+N*L+q*d+G*j,K[9]=U*C+N*T+q*u+G*e,K[13]=U*v+N*h+q*l+G*Q0,K[2]=D*S+F*k+R*g+E*r,K[6]=D*_+F*L+R*d+E*j,K[10]=D*C+F*T+R*u+E*e,K[14]=D*v+F*h+R*l+E*Q0,K[3]=O*S+B*k+M*g+I*r,K[7]=O*_+B*L+M*d+I*j,K[11]=O*C+B*T+M*u+I*e,K[15]=O*v+B*h+M*l+I*Q0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],Y=J[1],W=J[5],X=J[9],H=J[13],U=J[2],N=J[6],q=J[10],G=J[14],D=J[3],F=J[7],R=J[11],E=J[15];return D*(+K*X*N-Z*H*N-K*W*q+$*H*q+Z*W*G-$*X*G)+F*(+Q*X*G-Q*H*q+K*Y*q-Z*Y*G+Z*H*U-K*X*U)+R*(+Q*H*N-Q*W*G-K*Y*N+$*Y*G+K*W*U-$*H*U)+E*(-Z*W*U-Q*X*N+Q*W*q+Z*Y*N-$*Y*q+$*X*U)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],Y=J[4],W=J[5],X=J[6],H=J[7],U=J[8],N=J[9],q=J[10],G=J[11],D=J[12],F=J[13],R=J[14],E=J[15],O=N*R*H-F*q*H+F*X*G-W*R*G-N*X*E+W*q*E,B=D*q*H-U*R*H-D*X*G+Y*R*G+U*X*E-Y*q*E,M=U*F*H-D*N*H+D*W*G-Y*F*G-U*W*E+Y*N*E,I=D*N*X-U*F*X-D*W*q+Y*F*q+U*W*R-Y*N*R,S=Q*O+$*B+Z*M+K*I;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/S;return J[0]=O*_,J[1]=(F*q*K-N*R*K-F*Z*G+$*R*G+N*Z*E-$*q*E)*_,J[2]=(W*R*K-F*X*K+F*Z*H-$*R*H-W*Z*E+$*X*E)*_,J[3]=(N*X*K-W*q*K-N*Z*H+$*q*H+W*Z*G-$*X*G)*_,J[4]=B*_,J[5]=(U*R*K-D*q*K+D*Z*G-Q*R*G-U*Z*E+Q*q*E)*_,J[6]=(D*X*K-Y*R*K-D*Z*H+Q*R*H+Y*Z*E-Q*X*E)*_,J[7]=(Y*q*K-U*X*K+U*Z*H-Q*q*H-Y*Z*G+Q*X*G)*_,J[8]=M*_,J[9]=(D*N*K-U*F*K-D*$*G+Q*F*G+U*$*E-Q*N*E)*_,J[10]=(Y*F*K-D*W*K+D*$*H-Q*F*H-Y*$*E+Q*W*E)*_,J[11]=(U*W*K-Y*N*K-U*$*H+Q*N*H+Y*$*G-Q*W*G)*_,J[12]=I*_,J[13]=(U*F*Z-D*N*Z+D*$*q-Q*F*q-U*$*R+Q*N*R)*_,J[14]=(D*W*Z-Y*F*Z-D*$*X+Q*F*X+Y*$*R-Q*W*R)*_,J[15]=(Y*N*Z-U*W*Z+U*$*X-Q*N*X-Y*$*q+Q*W*q)*_,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,Y=J.x,W=J.y,X=J.z,H=K*Y,U=K*W;return this.set(H*Y+$,H*W-Z*X,H*X+Z*W,0,H*W+Z*X,U*W+$,U*X-Z*Y,0,H*X-Z*W,U*X+Z*Y,K*X*X+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,Y){return this.set(1,$,K,0,J,1,Y,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,Y=Q._y,W=Q._z,X=Q._w,H=K+K,U=Y+Y,N=W+W,q=K*H,G=K*U,D=K*N,F=Y*U,R=Y*N,E=W*N,O=X*H,B=X*U,M=X*N,I=$.x,S=$.y,_=$.z;return Z[0]=(1-(F+E))*I,Z[1]=(G+M)*I,Z[2]=(D-B)*I,Z[3]=0,Z[4]=(G-M)*S,Z[5]=(1-(q+E))*S,Z[6]=(R+O)*S,Z[7]=0,Z[8]=(D+B)*_,Z[9]=(R-O)*_,Z[10]=(1-(q+F))*_,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements,K=Y6.set(Z[0],Z[1],Z[2]).length(),Y=Y6.set(Z[4],Z[5],Z[6]).length(),W=Y6.set(Z[8],Z[9],Z[10]).length();if(this.determinant()<0)K=-K;J.x=Z[12],J.y=Z[13],J.z=Z[14],o8.copy(this);let H=1/K,U=1/Y,N=1/W;return o8.elements[0]*=H,o8.elements[1]*=H,o8.elements[2]*=H,o8.elements[4]*=U,o8.elements[5]*=U,o8.elements[6]*=U,o8.elements[8]*=N,o8.elements[9]*=N,o8.elements[10]*=N,Q.setFromRotationMatrix(o8),$.x=K,$.y=Y,$.z=W,this}makePerspective(J,Q,$,Z,K,Y,W=2000){let X=this.elements,H=2*K/(Q-J),U=2*K/($-Z),N=(Q+J)/(Q-J),q=($+Z)/($-Z),G,D;if(W===2000)G=-(Y+K)/(Y-K),D=-2*Y*K/(Y-K);else if(W===2001)G=-Y/(Y-K),D=-Y*K/(Y-K);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+W);return X[0]=H,X[4]=0,X[8]=N,X[12]=0,X[1]=0,X[5]=U,X[9]=q,X[13]=0,X[2]=0,X[6]=0,X[10]=G,X[14]=D,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,$,Z,K,Y,W=2000){let X=this.elements,H=1/(Q-J),U=1/($-Z),N=1/(Y-K),q=(Q+J)*H,G=($+Z)*U,D,F;if(W===2000)D=(Y+K)*N,F=-2*N;else if(W===2001)D=K*N,F=-1*N;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+W);return X[0]=2*H,X[4]=0,X[8]=0,X[12]=-q,X[1]=0,X[5]=2*U,X[9]=0,X[13]=-G,X[2]=0,X[6]=0,X[10]=F,X[14]=-D,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var Y6=new A,o8=new X8,JW=new A(0,0,0),QW=new A(1,1,1),z9=new A,_J=new A,v8=new A,t$=new X8,e$=new e8;class t8{constructor(J=0,Q=0,$=0,Z=t8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],Y=Z[4],W=Z[8],X=Z[1],H=Z[5],U=Z[9],N=Z[2],q=Z[6],G=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(u0(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-U,G),this._z=Math.atan2(-Y,K);else this._x=Math.atan2(q,H),this._z=0;break;case"YXZ":if(this._x=Math.asin(-u0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(W,G),this._z=Math.atan2(X,H);else this._y=Math.atan2(-N,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(u0(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(-N,G),this._z=Math.atan2(-Y,H);else this._y=0,this._z=Math.atan2(X,K);break;case"ZYX":if(this._y=Math.asin(-u0(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(q,G),this._z=Math.atan2(X,K);else this._x=0,this._z=Math.atan2(-Y,H);break;case"YZX":if(this._z=Math.asin(u0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-U,H),this._y=Math.atan2(-N,K);else this._x=0,this._y=Math.atan2(W,G);break;case"XZY":if(this._z=Math.asin(-u0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(q,H),this._y=Math.atan2(W,K);else this._x=Math.atan2(-U,G),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return t$.makeRotationFromQuaternion(J),this.setFromRotationMatrix(t$,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return e$.setFromEuler(this),this.setFromQuaternion(e$,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}t8.DEFAULT_ORDER="XYZ";class H7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var $W=0,JZ=new A,W6=new e8,N9=new X8,wJ=new A,h6=new A,ZW=new A,KW=new e8,QZ=new A(1,0,0),$Z=new A(0,1,0),ZZ=new A(0,0,1),KZ={type:"added"},YW={type:"removed"},X6={type:"childadded",child:null},c7={type:"childremoved",child:null};class F8 extends F9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:$W++}),this.uuid=d9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=F8.DEFAULT_UP.clone();let J=new A,Q=new t8,$=new e8,Z=new A(1,1,1);function K(){$.setFromEuler(Q,!1)}function Y(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(Y),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new X8},normalMatrix:{value:new m0}}),this.matrix=new X8,this.matrixWorld=new X8,this.matrixAutoUpdate=F8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=F8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new H7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return W6.setFromAxisAngle(J,Q),this.quaternion.multiply(W6),this}rotateOnWorldAxis(J,Q){return W6.setFromAxisAngle(J,Q),this.quaternion.premultiply(W6),this}rotateX(J){return this.rotateOnAxis(QZ,J)}rotateY(J){return this.rotateOnAxis($Z,J)}rotateZ(J){return this.rotateOnAxis(ZZ,J)}translateOnAxis(J,Q){return JZ.copy(J).applyQuaternion(this.quaternion),this.position.add(JZ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(QZ,J)}translateY(J){return this.translateOnAxis($Z,J)}translateZ(J){return this.translateOnAxis(ZZ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(N9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)wJ.copy(J);else wJ.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),h6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)N9.lookAt(h6,wJ,this.up);else N9.lookAt(wJ,h6,this.up);if(this.quaternion.setFromRotationMatrix(N9),Z)N9.extractRotation(Z.matrixWorld),W6.setFromRotationMatrix(N9),this.quaternion.premultiply(W6.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(KZ),X6.child=J,this.dispatchEvent(X6),X6.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(YW),c7.child=J,this.dispatchEvent(c7),c7.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),N9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),N9.multiply(J.parent.matrixWorld);return J.applyMatrix4(N9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(KZ),X6.child=J,this.dispatchEvent(X6),X6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let Y=this.children[$].getObjectByProperty(J,Q);if(Y!==void 0)return Y}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,Y=Z.length;K<Y;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(h6,J,ZW),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(h6,KW,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let Z=this.children;for(let K=0,Y=Z.length;K<Y;K++)Z[K].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.castShadow===!0)Z.castShadow=!0;if(this.receiveShadow===!0)Z.receiveShadow=!0;if(this.visible===!1)Z.visible=!1;if(this.frustumCulled===!1)Z.frustumCulled=!1;if(this.renderOrder!==0)Z.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.matrixAutoUpdate===!1)Z.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.visibility=this._visibility,Z.active=this._active,Z.bounds=this._bounds.map((W)=>({boxInitialized:W.boxInitialized,boxMin:W.box.min.toArray(),boxMax:W.box.max.toArray(),sphereInitialized:W.sphereInitialized,sphereRadius:W.sphere.radius,sphereCenter:W.sphere.center.toArray()})),Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.geometryCount=this._geometryCount,Z.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere={center:Z.boundingSphere.center.toArray(),radius:Z.boundingSphere.radius};if(this.boundingBox!==null)Z.boundingBox={min:Z.boundingBox.min.toArray(),max:Z.boundingBox.max.toArray()}}function K(W,X){if(W[X.uuid]===void 0)W[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let W=this.geometry.parameters;if(W!==void 0&&W.shapes!==void 0){let X=W.shapes;if(Array.isArray(X))for(let H=0,U=X.length;H<U;H++){let N=X[H];K(J.shapes,N)}else K(J.shapes,X)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let W=[];for(let X=0,H=this.material.length;X<H;X++)W.push(K(J.materials,this.material[X]));Z.material=W}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let W=0;W<this.children.length;W++)Z.children.push(this.children[W].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let W=0;W<this.animations.length;W++){let X=this.animations[W];Z.animations.push(K(J.animations,X))}}if(Q){let W=Y(J.geometries),X=Y(J.materials),H=Y(J.textures),U=Y(J.images),N=Y(J.shapes),q=Y(J.skeletons),G=Y(J.animations),D=Y(J.nodes);if(W.length>0)$.geometries=W;if(X.length>0)$.materials=X;if(H.length>0)$.textures=H;if(U.length>0)$.images=U;if(N.length>0)$.shapes=N;if(q.length>0)$.skeletons=q;if(G.length>0)$.animations=G;if(D.length>0)$.nodes=D}return $.object=Z,$;function Y(W){let X=[];for(let H in W){let U=W[H];delete U.metadata,X.push(U)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}}F8.DEFAULT_UP=new A(0,1,0);F8.DEFAULT_MATRIX_AUTO_UPDATE=!0;F8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var a8=new A,q9=new A,s7=new A,G9=new A,U6=new A,H6=new A,YZ=new A,n7=new A,i7=new A,o7=new A,a7=new K8,r7=new K8,t7=new K8;class l8{constructor(J=new A,Q=new A,$=new A){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),a8.subVectors(J,Q),Z.cross(a8);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){a8.subVectors(Z,Q),q9.subVectors($,Q),s7.subVectors(J,Q);let Y=a8.dot(a8),W=a8.dot(q9),X=a8.dot(s7),H=q9.dot(q9),U=q9.dot(s7),N=Y*H-W*W;if(N===0)return K.set(0,0,0),null;let q=1/N,G=(H*X-W*U)*q,D=(Y*U-W*X)*q;return K.set(1-G-D,D,G)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,G9)===null)return!1;return G9.x>=0&&G9.y>=0&&G9.x+G9.y<=1}static getInterpolation(J,Q,$,Z,K,Y,W,X){if(this.getBarycoord(J,Q,$,Z,G9)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(K,G9.x),X.addScaledVector(Y,G9.y),X.addScaledVector(W,G9.z),X}static getInterpolatedAttribute(J,Q,$,Z,K,Y){return a7.setScalar(0),r7.setScalar(0),t7.setScalar(0),a7.fromBufferAttribute(J,Q),r7.fromBufferAttribute(J,$),t7.fromBufferAttribute(J,Z),Y.setScalar(0),Y.addScaledVector(a7,K.x),Y.addScaledVector(r7,K.y),Y.addScaledVector(t7,K.z),Y}static isFrontFacing(J,Q,$,Z){return a8.subVectors($,Q),q9.subVectors(J,Q),a8.cross(q9).dot(Z)<0?!0:!1}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return a8.subVectors(this.c,this.b),q9.subVectors(this.a,this.b),a8.cross(q9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return l8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return l8.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return l8.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return l8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return l8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,Y,W;U6.subVectors(Z,$),H6.subVectors(K,$),n7.subVectors(J,$);let X=U6.dot(n7),H=H6.dot(n7);if(X<=0&&H<=0)return Q.copy($);i7.subVectors(J,Z);let U=U6.dot(i7),N=H6.dot(i7);if(U>=0&&N<=U)return Q.copy(Z);let q=X*N-U*H;if(q<=0&&X>=0&&U<=0)return Y=X/(X-U),Q.copy($).addScaledVector(U6,Y);o7.subVectors(J,K);let G=U6.dot(o7),D=H6.dot(o7);if(D>=0&&G<=D)return Q.copy(K);let F=G*H-X*D;if(F<=0&&H>=0&&D<=0)return W=H/(H-D),Q.copy($).addScaledVector(H6,W);let R=U*D-G*N;if(R<=0&&N-U>=0&&G-D>=0)return YZ.subVectors(K,Z),W=(N-U)/(N-U+(G-D)),Q.copy(Z).addScaledVector(YZ,W);let E=1/(R+F+q);return Y=F*E,W=q*E,Q.copy($).addScaledVector(U6,Y).addScaledVector(H6,W)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var IK={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},B9={h:0,s:0,l:0},CJ={h:0,s:0,l:0};function e7(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class i0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,a0.toWorkingColorSpace(this,Q),this}setRGB(J,Q,$,Z=a0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,a0.toWorkingColorSpace(this,Z),this}setHSL(J,Q,$,Z=a0.workingColorSpace){if(J=aQ(J,1),Q=u0(Q,0,1),$=u0($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,Y=2*$-K;this.r=e7(Y,K,J+0.3333333333333333),this.g=e7(Y,K,J),this.b=e7(Y,K,J-0.3333333333333333)}return a0.toWorkingColorSpace(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,Y=Z[1],W=Z[2];switch(Y){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(W))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(W))return $(K[4]),this.setRGB(Math.min(100,parseInt(K[1],10))/100,Math.min(100,parseInt(K[2],10))/100,Math.min(100,parseInt(K[3],10))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(W))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],Y=K.length;if(Y===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(Y===6)return this.setHex(parseInt(K,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=IK[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=D9(J.r),this.g=D9(J.g),this.b=D9(J.b),this}copyLinearToSRGB(J){return this.r=O6(J.r),this.g=O6(J.g),this.b=O6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return a0.fromWorkingColorSpace(w8.copy(this),J),Math.round(u0(w8.r*255,0,255))*65536+Math.round(u0(w8.g*255,0,255))*256+Math.round(u0(w8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=a0.workingColorSpace){a0.fromWorkingColorSpace(w8.copy(this),Q);let{r:$,g:Z,b:K}=w8,Y=Math.max($,Z,K),W=Math.min($,Z,K),X,H,U=(W+Y)/2;if(W===Y)X=0,H=0;else{let N=Y-W;switch(H=U<=0.5?N/(Y+W):N/(2-Y-W),Y){case $:X=(Z-K)/N+(Z<K?6:0);break;case Z:X=(K-$)/N+2;break;case K:X=($-Z)/N+4;break}X/=6}return J.h=X,J.s=H,J.l=U,J}getRGB(J,Q=a0.workingColorSpace){return a0.fromWorkingColorSpace(w8.copy(this),Q),J.r=w8.r,J.g=w8.g,J.b=w8.b,J}getStyle(J="srgb"){a0.fromWorkingColorSpace(w8.copy(this),J);let{r:Q,g:$,b:Z}=w8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(B9),this.setHSL(B9.h+J,B9.s+Q,B9.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(B9),J.getHSL(CJ);let $=m6(B9.h,CJ.h,Q),Z=m6(B9.s,CJ.s,Q),K=m6(B9.l,CJ.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var w8=new i0;i0.NAMES=IK;var WW=0;class c9 extends F9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:WW++}),this.uuid=d9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new i0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.shadowSide!==null)$.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)$.blending=this.blending;if(this.side!==0)$.side=this.side;if(this.vertexColors===!0)$.vertexColors=!0;if(this.opacity<1)$.opacity=this.opacity;if(this.transparent===!0)$.transparent=!0;if(this.blendSrc!==204)$.blendSrc=this.blendSrc;if(this.blendDst!==205)$.blendDst=this.blendDst;if(this.blendEquation!==100)$.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)$.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)$.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)$.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)$.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)$.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)$.depthFunc=this.depthFunc;if(this.depthTest===!1)$.depthTest=this.depthTest;if(this.depthWrite===!1)$.depthWrite=this.depthWrite;if(this.colorWrite===!1)$.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)$.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)$.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)$.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)$.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)$.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)$.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)$.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)$.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)$.rotation=this.rotation;if(this.polygonOffset===!0)$.polygonOffset=!0;if(this.polygonOffsetFactor!==0)$.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)$.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)$.linewidth=this.linewidth;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.dithering===!0)$.dithering=!0;if(this.alphaTest>0)$.alphaTest=this.alphaTest;if(this.alphaHash===!0)$.alphaHash=!0;if(this.alphaToCoverage===!0)$.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)$.premultipliedAlpha=!0;if(this.forceSinglePass===!0)$.forceSinglePass=!0;if(this.wireframe===!0)$.wireframe=!0;if(this.wireframeLinewidth>1)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)$.flatShading=!0;if(this.visible===!1)$.visible=!1;if(this.toneMapped===!1)$.toneMapped=!1;if(this.fog===!1)$.fog=!1;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let Y=[];for(let W in K){let X=K[W];delete X.metadata,Y.push(X)}return Y}if(Q){let K=Z(J.textures),Y=Z(J.images);if(K.length>0)$.textures=K;if(Y.length>0)$.images=Y}return $}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=new Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class I6 extends c9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new i0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new t8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var O8=new A,AJ=new Z0;class u8{constructor(J,Q,$=!1){if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)AJ.fromBufferAttribute(this,Q),AJ.applyMatrix3(J),this.setXY(Q,AJ.x,AJ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)O8.fromBufferAttribute(this,Q),O8.applyMatrix3(J),this.setXYZ(Q,O8.x,O8.y,O8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)O8.fromBufferAttribute(this,Q),O8.applyMatrix4(J),this.setXYZ(Q,O8.x,O8.y,O8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)O8.fromBufferAttribute(this,Q),O8.applyNormalMatrix(J),this.setXYZ(Q,O8.x,O8.y,O8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)O8.fromBufferAttribute(this,Q),O8.transformDirection(J),this.setXYZ(Q,O8.x,O8.y,O8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=D6($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=T8($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=D6(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=T8(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=D6(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=T8(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=D6(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=T8(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=D6(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=T8(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=T8(Q,this.array),$=T8($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=T8(Q,this.array),$=T8($,this.array),Z=T8(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=T8(Q,this.array),$=T8($,this.array),Z=T8(Z,this.array),K=T8(K,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class N7 extends u8{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class q7 extends u8{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class t0 extends u8{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var XW=0,d8=new X8,JQ=new F8,N6=new A,b8=new u9,x6=new u9,V8=new A;class I8 extends F9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:XW++}),this.uuid=d9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((tQ(J))?q7:N7)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new m0().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return d8.makeRotationFromQuaternion(J),this.applyMatrix4(d8),this}rotateX(J){return d8.makeRotationX(J),this.applyMatrix4(d8),this}rotateY(J){return d8.makeRotationY(J),this.applyMatrix4(d8),this}rotateZ(J){return d8.makeRotationZ(J),this.applyMatrix4(d8),this}translate(J,Q,$){return d8.makeTranslation(J,Q,$),this.applyMatrix4(d8),this}scale(J,Q,$){return d8.makeScale(J,Q,$),this.applyMatrix4(d8),this}lookAt(J){return JQ.lookAt(J),JQ.updateMatrix(),this.applyMatrix4(JQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(N6).negate(),this.translate(N6.x,N6.y,N6.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let Y=J[Z];$.push(Y.x,Y.y,Y.z||0)}this.setAttribute("position",new t0($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new u9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if(b8.setFromBufferAttribute(K),this.morphTargetsRelative)V8.addVectors(this.boundingBox.min,b8.min),this.boundingBox.expandByPoint(V8),V8.addVectors(this.boundingBox.max,b8.max),this.boundingBox.expandByPoint(V8);else this.boundingBox.expandByPoint(b8.min),this.boundingBox.expandByPoint(b8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new ZJ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(J){let $=this.boundingSphere.center;if(b8.setFromBufferAttribute(J),Q)for(let K=0,Y=Q.length;K<Y;K++){let W=Q[K];if(x6.setFromBufferAttribute(W),this.morphTargetsRelative)V8.addVectors(b8.min,x6.min),b8.expandByPoint(V8),V8.addVectors(b8.max,x6.max),b8.expandByPoint(V8);else b8.expandByPoint(x6.min),b8.expandByPoint(x6.max)}b8.getCenter($);let Z=0;for(let K=0,Y=J.count;K<Y;K++)V8.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared(V8));if(Q)for(let K=0,Y=Q.length;K<Y;K++){let W=Q[K],X=this.morphTargetsRelative;for(let H=0,U=W.count;H<U;H++){if(V8.fromBufferAttribute(W,H),X)N6.fromBufferAttribute(J,H),V8.add(N6);Z=Math.max(Z,$.distanceToSquared(V8))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new u8(new Float32Array(4*$.count),4));let Y=this.getAttribute("tangent"),W=[],X=[];for(let C=0;C<$.count;C++)W[C]=new A,X[C]=new A;let H=new A,U=new A,N=new A,q=new Z0,G=new Z0,D=new Z0,F=new A,R=new A;function E(C,v,k){H.fromBufferAttribute($,C),U.fromBufferAttribute($,v),N.fromBufferAttribute($,k),q.fromBufferAttribute(K,C),G.fromBufferAttribute(K,v),D.fromBufferAttribute(K,k),U.sub(H),N.sub(H),G.sub(q),D.sub(q);let L=1/(G.x*D.y-D.x*G.y);if(!isFinite(L))return;F.copy(U).multiplyScalar(D.y).addScaledVector(N,-G.y).multiplyScalar(L),R.copy(N).multiplyScalar(G.x).addScaledVector(U,-D.x).multiplyScalar(L),W[C].add(F),W[v].add(F),W[k].add(F),X[C].add(R),X[v].add(R),X[k].add(R)}let O=this.groups;if(O.length===0)O=[{start:0,count:J.count}];for(let C=0,v=O.length;C<v;++C){let k=O[C],L=k.start,T=k.count;for(let h=L,g=L+T;h<g;h+=3)E(J.getX(h+0),J.getX(h+1),J.getX(h+2))}let B=new A,M=new A,I=new A,S=new A;function _(C){I.fromBufferAttribute(Z,C),S.copy(I);let v=W[C];B.copy(v),B.sub(I.multiplyScalar(I.dot(v))).normalize(),M.crossVectors(S,v);let L=M.dot(X[C])<0?-1:1;Y.setXYZW(C,B.x,B.y,B.z,L)}for(let C=0,v=O.length;C<v;++C){let k=O[C],L=k.start,T=k.count;for(let h=L,g=L+T;h<g;h+=3)_(J.getX(h+0)),_(J.getX(h+1)),_(J.getX(h+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new u8(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let q=0,G=$.count;q<G;q++)$.setXYZ(q,0,0,0);let Z=new A,K=new A,Y=new A,W=new A,X=new A,H=new A,U=new A,N=new A;if(J)for(let q=0,G=J.count;q<G;q+=3){let D=J.getX(q+0),F=J.getX(q+1),R=J.getX(q+2);Z.fromBufferAttribute(Q,D),K.fromBufferAttribute(Q,F),Y.fromBufferAttribute(Q,R),U.subVectors(Y,K),N.subVectors(Z,K),U.cross(N),W.fromBufferAttribute($,D),X.fromBufferAttribute($,F),H.fromBufferAttribute($,R),W.add(U),X.add(U),H.add(U),$.setXYZ(D,W.x,W.y,W.z),$.setXYZ(F,X.x,X.y,X.z),$.setXYZ(R,H.x,H.y,H.z)}else for(let q=0,G=Q.count;q<G;q+=3)Z.fromBufferAttribute(Q,q+0),K.fromBufferAttribute(Q,q+1),Y.fromBufferAttribute(Q,q+2),U.subVectors(Y,K),N.subVectors(Z,K),U.cross(N),$.setXYZ(q+0,U.x,U.y,U.z),$.setXYZ(q+1,U.x,U.y,U.z),$.setXYZ(q+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)V8.fromBufferAttribute(J,Q),V8.normalize(),J.setXYZ(Q,V8.x,V8.y,V8.z)}toNonIndexed(){function J(W,X){let{array:H,itemSize:U,normalized:N}=W,q=new H.constructor(X.length*U),G=0,D=0;for(let F=0,R=X.length;F<R;F++){if(W.isInterleavedBufferAttribute)G=X[F]*W.data.stride+W.offset;else G=X[F]*U;for(let E=0;E<U;E++)q[D++]=H[G++]}return new u8(q,U,N)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new I8,$=this.index.array,Z=this.attributes;for(let W in Z){let X=Z[W],H=J(X,$);Q.setAttribute(W,H)}let K=this.morphAttributes;for(let W in K){let X=[],H=K[W];for(let U=0,N=H.length;U<N;U++){let q=H[U],G=J(q,$);X.push(G)}Q.morphAttributes[W]=X}Q.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;for(let W=0,X=Y.length;W<X;W++){let H=Y[W];Q.addGroup(H.start,H.count,H.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let X=this.parameters;for(let H in X)if(X[H]!==void 0)J[H]=X[H];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let X in $){let H=$[X];J.data.attributes[X]=H.toJSON(J.data)}let Z={},K=!1;for(let X in this.morphAttributes){let H=this.morphAttributes[X],U=[];for(let N=0,q=H.length;N<q;N++){let G=H[N];U.push(G.toJSON(J.data))}if(U.length>0)Z[X]=U,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;if(Y.length>0)J.data.groups=JSON.parse(JSON.stringify(Y));let W=this.boundingSphere;if(W!==null)J.data.boundingSphere={center:W.center.toArray(),radius:W.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone(Q));let Z=J.attributes;for(let H in Z){let U=Z[H];this.setAttribute(H,U.clone(Q))}let K=J.morphAttributes;for(let H in K){let U=[],N=K[H];for(let q=0,G=N.length;q<G;q++)U.push(N[q].clone(Q));this.morphAttributes[H]=U}this.morphTargetsRelative=J.morphTargetsRelative;let Y=J.groups;for(let H=0,U=Y.length;H<U;H++){let N=Y[H];this.addGroup(N.start,N.count,N.materialIndex)}let W=J.boundingBox;if(W!==null)this.boundingBox=W.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var WZ=new X8,v9=new KJ,PJ=new ZJ,XZ=new A,TJ=new A,SJ=new A,jJ=new A,QQ=new A,yJ=new A,UZ=new A,fJ=new A;class K0 extends F8{constructor(J=new I8,Q=new I6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,Y=Z.length;K<Y;K++){let W=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[W]=K}}}}getVertexPosition(J,Q){let $=this.geometry,Z=$.attributes.position,K=$.morphAttributes.position,Y=$.morphTargetsRelative;Q.fromBufferAttribute(Z,J);let W=this.morphTargetInfluences;if(K&&W){yJ.set(0,0,0);for(let X=0,H=K.length;X<H;X++){let U=W[X],N=K[X];if(U===0)continue;if(QQ.fromBufferAttribute(N,J),Y)yJ.addScaledVector(QQ,U);else yJ.addScaledVector(QQ.sub(Q),U)}Q.add(yJ)}return Q}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(PJ.copy($.boundingSphere),PJ.applyMatrix4(K),v9.copy(J.ray).recast(J.near),PJ.containsPoint(v9.origin)===!1){if(v9.intersectSphere(PJ,XZ)===null)return;if(v9.origin.distanceToSquared(XZ)>(J.far-J.near)**2)return}if(WZ.copy(K).invert(),v9.copy(J.ray).applyMatrix4(WZ),$.boundingBox!==null){if(v9.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,v9)}_computeIntersections(J,Q,$){let Z,K=this.geometry,Y=this.material,W=K.index,X=K.attributes.position,H=K.attributes.uv,U=K.attributes.uv1,N=K.attributes.normal,q=K.groups,G=K.drawRange;if(W!==null)if(Array.isArray(Y))for(let D=0,F=q.length;D<F;D++){let R=q[D],E=Y[R.materialIndex],O=Math.max(R.start,G.start),B=Math.min(W.count,Math.min(R.start+R.count,G.start+G.count));for(let M=O,I=B;M<I;M+=3){let S=W.getX(M),_=W.getX(M+1),C=W.getX(M+2);if(Z=vJ(this,E,J,$,H,U,N,S,_,C),Z)Z.faceIndex=Math.floor(M/3),Z.face.materialIndex=R.materialIndex,Q.push(Z)}}else{let D=Math.max(0,G.start),F=Math.min(W.count,G.start+G.count);for(let R=D,E=F;R<E;R+=3){let O=W.getX(R),B=W.getX(R+1),M=W.getX(R+2);if(Z=vJ(this,Y,J,$,H,U,N,O,B,M),Z)Z.faceIndex=Math.floor(R/3),Q.push(Z)}}else if(X!==void 0)if(Array.isArray(Y))for(let D=0,F=q.length;D<F;D++){let R=q[D],E=Y[R.materialIndex],O=Math.max(R.start,G.start),B=Math.min(X.count,Math.min(R.start+R.count,G.start+G.count));for(let M=O,I=B;M<I;M+=3){let S=M,_=M+1,C=M+2;if(Z=vJ(this,E,J,$,H,U,N,S,_,C),Z)Z.faceIndex=Math.floor(M/3),Z.face.materialIndex=R.materialIndex,Q.push(Z)}}else{let D=Math.max(0,G.start),F=Math.min(X.count,G.start+G.count);for(let R=D,E=F;R<E;R+=3){let O=R,B=R+1,M=R+2;if(Z=vJ(this,Y,J,$,H,U,N,O,B,M),Z)Z.faceIndex=Math.floor(R/3),Q.push(Z)}}}}function UW(J,Q,$,Z,K,Y,W,X){let H;if(Q.side===1)H=Z.intersectTriangle(W,Y,K,!0,X);else H=Z.intersectTriangle(K,Y,W,Q.side===0,X);if(H===null)return null;fJ.copy(X),fJ.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(fJ);if(U<$.near||U>$.far)return null;return{distance:U,point:fJ.clone(),object:J}}function vJ(J,Q,$,Z,K,Y,W,X,H,U){J.getVertexPosition(X,TJ),J.getVertexPosition(H,SJ),J.getVertexPosition(U,jJ);let N=UW(J,Q,$,Z,TJ,SJ,jJ,UZ);if(N){let q=new A;if(l8.getBarycoord(UZ,TJ,SJ,jJ,q),K)N.uv=l8.getInterpolatedAttribute(K,X,H,U,q,new Z0);if(Y)N.uv1=l8.getInterpolatedAttribute(Y,X,H,U,q,new Z0);if(W){if(N.normal=l8.getInterpolatedAttribute(W,X,H,U,q,new A),N.normal.dot(Z.direction)>0)N.normal.multiplyScalar(-1)}let G={a:X,b:H,c:U,normal:new A,materialIndex:0};l8.getNormal(TJ,SJ,jJ,G.normal),N.face=G,N.barycoord=q}return N}class y0 extends I8{constructor(J=1,Q=1,$=1,Z=1,K=1,Y=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:Y};let W=this;Z=Math.floor(Z),K=Math.floor(K),Y=Math.floor(Y);let X=[],H=[],U=[],N=[],q=0,G=0;D("z","y","x",-1,-1,$,Q,J,Y,K,0),D("z","y","x",1,-1,$,Q,-J,Y,K,1),D("x","z","y",1,1,J,$,Q,Z,Y,2),D("x","z","y",1,-1,J,$,-Q,Z,Y,3),D("x","y","z",1,-1,J,Q,$,Z,K,4),D("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(X),this.setAttribute("position",new t0(H,3)),this.setAttribute("normal",new t0(U,3)),this.setAttribute("uv",new t0(N,2));function D(F,R,E,O,B,M,I,S,_,C,v){let k=M/_,L=I/C,T=M/2,h=I/2,g=S/2,d=_+1,u=C+1,l=0,r=0,j=new A;for(let e=0;e<u;e++){let Q0=e*L-h;for(let w0=0;w0<d;w0++){let f0=w0*k-T;j[F]=f0*O,j[R]=Q0*B,j[E]=g,H.push(j.x,j.y,j.z),j[F]=0,j[R]=0,j[E]=S>0?1:-1,U.push(j.x,j.y,j.z),N.push(w0/_),N.push(1-e/C),l+=1}}for(let e=0;e<C;e++)for(let Q0=0;Q0<_;Q0++){let w0=q+Q0+d*e,f0=q+Q0+d*(e+1),s=q+(Q0+1)+d*(e+1),W0=q+(Q0+1)+d*e;X.push(w0,f0,W0),X.push(f0,s,W0),r+=6}W.addGroup(G,r,v),G+=r,q+=l}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new y0(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function s9(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(K&&(K.isColor||K.isMatrix3||K.isMatrix4||K.isVector2||K.isVector3||K.isVector4||K.isTexture||K.isQuaternion))if(K.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function A8(J){let Q={};for(let $=0;$<J.length;$++){let Z=s9(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function HW(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function $$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return a0.workingColorSpace}var _K={clone:s9,merge:A8},NW=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qW=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class K9 extends c9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=NW,this.fragmentShader=qW,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=s9(J.uniforms),this.uniformsGroups=HW(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let Y=this.uniforms[Z].value;if(Y&&Y.isTexture)Q.uniforms[Z]={type:"t",value:Y.toJSON(J).uuid};else if(Y&&Y.isColor)Q.uniforms[Z]={type:"c",value:Y.getHex()};else if(Y&&Y.isVector2)Q.uniforms[Z]={type:"v2",value:Y.toArray()};else if(Y&&Y.isVector3)Q.uniforms[Z]={type:"v3",value:Y.toArray()};else if(Y&&Y.isVector4)Q.uniforms[Z]={type:"v4",value:Y.toArray()};else if(Y&&Y.isMatrix3)Q.uniforms[Z]={type:"m3",value:Y.toArray()};else if(Y&&Y.isMatrix4)Q.uniforms[Z]={type:"m4",value:Y.toArray()};else Q.uniforms[Z]={value:Y}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}}class G7 extends F8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new X8,this.projectionMatrix=new X8,this.projectionMatrixInverse=new X8,this.coordinateSystem=2000}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var I9=new A,HZ=new Z0,NZ=new Z0;class B8 extends G7{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=h9*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(p6*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return h9*2*Math.atan(Math.tan(p6*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){I9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(I9.x,I9.y).multiplyScalar(-J/I9.z),I9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(I9.x,I9.y).multiplyScalar(-J/I9.z)}getViewSize(J,Q){return this.getViewBounds(J,HZ,NZ),Q.subVectors(NZ,HZ)}setViewOffset(J,Q,$,Z,K,Y){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(p6*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,Y=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:H}=Y;K+=Y.offsetX*Z/X,Q-=Y.offsetY*$/H,Z*=Y.width/X,$*=Y.height/H}let W=this.filmOffset;if(W!==0)K+=J*W/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var q6=-90,G6=1;class Z$ extends F8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new B8(q6,G6,J,Q);Z.layers=this.layers,this.add(Z);let K=new B8(q6,G6,J,Q);K.layers=this.layers,this.add(K);let Y=new B8(q6,G6,J,Q);Y.layers=this.layers,this.add(Y);let W=new B8(q6,G6,J,Q);W.layers=this.layers,this.add(W);let X=new B8(q6,G6,J,Q);X.layers=this.layers,this.add(X);let H=new B8(q6,G6,J,Q);H.layers=this.layers,this.add(H)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,Y,W,X]=Q;for(let H of Q)this.remove(H);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),Y.up.set(0,0,1),Y.lookAt(0,-1,0),W.up.set(0,1,0),W.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),Y.up.set(0,0,-1),Y.lookAt(0,-1,0),W.up.set(0,-1,0),W.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let H of Q)this.add(H),H.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,Y,W,X,H,U]=this.children,N=J.getRenderTarget(),q=J.getActiveCubeFace(),G=J.getActiveMipmapLevel(),D=J.xr.enabled;J.xr.enabled=!1;let F=$.texture.generateMipmaps;$.texture.generateMipmaps=!1,J.setRenderTarget($,0,Z),J.render(Q,K),J.setRenderTarget($,1,Z),J.render(Q,Y),J.setRenderTarget($,2,Z),J.render(Q,W),J.setRenderTarget($,3,Z),J.render(Q,X),J.setRenderTarget($,4,Z),J.render(Q,H),$.texture.generateMipmaps=F,J.setRenderTarget($,5,Z),J.render(Q,U),J.setRenderTarget(N,q,G),J.xr.enabled=D,$.texture.needsPMREMUpdate=!0}}class D7 extends C8{constructor(J,Q,$,Z,K,Y,W,X,H,U){J=J!==void 0?J:[],Q=Q!==void 0?Q:301;super(J,Q,$,Z,K,Y,W,X,H,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class K$ extends R9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new D7(Z,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Q.generateMipmaps!==void 0?Q.generateMipmaps:!1,this.texture.minFilter=Q.minFilter!==void 0?Q.minFilter:1006}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new y0(5,5,5),K=new K9({name:"CubemapFromEquirect",uniforms:s9($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:1,blending:0});K.uniforms.tEquirect.value=Q;let Y=new K0(Z,K),W=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new Z$(1,10,this).update(J,Y),Q.minFilter=W,Y.geometry.dispose(),Y.material.dispose(),this}clear(J,Q,$,Z){let K=J.getRenderTarget();for(let Y=0;Y<6;Y++)J.setRenderTarget(this,Y),J.clear(Q,$,Z);J.setRenderTarget(K)}}class YJ{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new i0(J),this.density=Q}clone(){return new YJ(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _6 extends F8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new t8,this.environmentIntensity=1,this.environmentRotation=new t8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var $Q=new A,GW=new A,DW=new m0;class r8{constructor(J=new A(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=$Q.subVectors($,Q).cross(GW.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let $=J.delta($Q),Z=this.normal.dot($);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/Z;if(K<0||K>1)return null;return Q.copy(J.start).addScaledVector($,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||DW.getNormalMatrix(J),Z=this.coplanarPoint($Q).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var b9=new ZJ,bJ=new A;class WJ{constructor(J=new r8,Q=new r8,$=new r8,Z=new r8,K=new r8,Y=new r8){this.planes=[J,Q,$,Z,K,Y]}set(J,Q,$,Z,K,Y){let W=this.planes;return W[0].copy(J),W[1].copy(Q),W[2].copy($),W[3].copy(Z),W[4].copy(K),W[5].copy(Y),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000){let $=this.planes,Z=J.elements,K=Z[0],Y=Z[1],W=Z[2],X=Z[3],H=Z[4],U=Z[5],N=Z[6],q=Z[7],G=Z[8],D=Z[9],F=Z[10],R=Z[11],E=Z[12],O=Z[13],B=Z[14],M=Z[15];if($[0].setComponents(X-K,q-H,R-G,M-E).normalize(),$[1].setComponents(X+K,q+H,R+G,M+E).normalize(),$[2].setComponents(X+Y,q+U,R+D,M+O).normalize(),$[3].setComponents(X-Y,q-U,R-D,M-O).normalize(),$[4].setComponents(X-W,q-N,R-F,M-B).normalize(),Q===2000)$[5].setComponents(X+W,q+N,R+F,M+B).normalize();else if(Q===2001)$[5].setComponents(W,N,F,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();b9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();b9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(b9)}intersectsSprite(J){return b9.center.set(0,0,0),b9.radius=0.7071067811865476,b9.applyMatrix4(J.matrixWorld),this.intersectsSphere(b9)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(bJ.x=Z.normal.x>0?J.max.x:J.min.x,bJ.y=Z.normal.y>0?J.max.y:J.min.y,bJ.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(bJ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class U8 extends F8{constructor(){super();this.isGroup=!0,this.type="Group"}}class E7 extends C8{constructor(J,Q,$,Z,K,Y,W,X,H){super(J,Q,$,Z,K,Y,W,X,H);this.isCanvasTexture=!0,this.needsUpdate=!0}}class O7 extends C8{constructor(J,Q,$,Z,K,Y,W,X,H,U=1026){if(U!==1026&&U!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if($===void 0&&U===1026)$=1014;if($===void 0&&U===1027)$=1020;super(null,Z,K,Y,W,X,U,$,H);this.isDepthTexture=!0,this.image={width:J,height:Q},this.magFilter=W!==void 0?W:1003,this.minFilter=X!==void 0?X:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class c8{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,Z=this.getPoint(0),K=0;Q.push(0);for(let Y=1;Y<=J;Y++)$=this.getPoint(Y/J),K+=$.distanceTo(Z),Q.push(K),Z=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q){let $=this.getLengths(),Z=0,K=$.length,Y;if(Q)Y=Q;else Y=J*$[K-1];let W=0,X=K-1,H;while(W<=X)if(Z=Math.floor(W+(X-W)/2),H=$[Z]-Y,H<0)W=Z+1;else if(H>0)X=Z-1;else{X=Z;break}if(Z=X,$[Z]===Y)return Z/(K-1);let U=$[Z],q=$[Z+1]-U,G=(Y-U)/q;return(Z+G)/(K-1)}getTangent(J,Q){let Z=J-0.0001,K=J+0.0001;if(Z<0)Z=0;if(K>1)K=1;let Y=this.getPoint(Z),W=this.getPoint(K),X=Q||(Y.isVector2?new Z0:new A);return X.copy(W).sub(Y).normalize(),X}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q){let $=new A,Z=[],K=[],Y=[],W=new A,X=new X8;for(let G=0;G<=J;G++){let D=G/J;Z[G]=this.getTangentAt(D,new A)}K[0]=new A,Y[0]=new A;let H=Number.MAX_VALUE,U=Math.abs(Z[0].x),N=Math.abs(Z[0].y),q=Math.abs(Z[0].z);if(U<=H)H=U,$.set(1,0,0);if(N<=H)H=N,$.set(0,1,0);if(q<=H)$.set(0,0,1);W.crossVectors(Z[0],$).normalize(),K[0].crossVectors(Z[0],W),Y[0].crossVectors(Z[0],K[0]);for(let G=1;G<=J;G++){if(K[G]=K[G-1].clone(),Y[G]=Y[G-1].clone(),W.crossVectors(Z[G-1],Z[G]),W.length()>Number.EPSILON){W.normalize();let D=Math.acos(u0(Z[G-1].dot(Z[G]),-1,1));K[G].applyMatrix4(X.makeRotationAxis(W,D))}Y[G].crossVectors(Z[G],K[G])}if(Q===!0){let G=Math.acos(u0(K[0].dot(K[J]),-1,1));if(G/=J,Z[0].dot(W.crossVectors(K[0],K[J]))>0)G=-G;for(let D=1;D<=J;D++)K[D].applyMatrix4(X.makeRotationAxis(Z[D],G*D)),Y[D].crossVectors(Z[D],K[D])}return{tangents:Z,normals:K,binormals:Y}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class XJ extends c8{constructor(J=0,Q=0,$=1,Z=1,K=0,Y=Math.PI*2,W=!1,X=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=Z,this.aStartAngle=K,this.aEndAngle=Y,this.aClockwise=W,this.aRotation=X}getPoint(J,Q=new Z0){let $=Q,Z=Math.PI*2,K=this.aEndAngle-this.aStartAngle,Y=Math.abs(K)<Number.EPSILON;while(K<0)K+=Z;while(K>Z)K-=Z;if(K<Number.EPSILON)if(Y)K=0;else K=Z;if(this.aClockwise===!0&&!Y)if(K===Z)K=-Z;else K=K-Z;let W=this.aStartAngle+J*K,X=this.aX+this.xRadius*Math.cos(W),H=this.aY+this.yRadius*Math.sin(W);if(this.aRotation!==0){let U=Math.cos(this.aRotation),N=Math.sin(this.aRotation),q=X-this.aX,G=H-this.aY;X=q*U-G*N+this.aX,H=q*N+G*U+this.aY}return $.set(X,H)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class Y$ extends XJ{constructor(J,Q,$,Z,K,Y){super(J,Q,$,$,Z,K,Y);this.isArcCurve=!0,this.type="ArcCurve"}}function W$(){let J=0,Q=0,$=0,Z=0;function K(Y,W,X,H){J=Y,Q=X,$=-3*Y+3*W-2*X-H,Z=2*Y-2*W+X+H}return{initCatmullRom:function(Y,W,X,H,U){K(W,X,U*(X-Y),U*(H-W))},initNonuniformCatmullRom:function(Y,W,X,H,U,N,q){let G=(W-Y)/U-(X-Y)/(U+N)+(X-W)/N,D=(X-W)/N-(H-W)/(N+q)+(H-X)/q;G*=N,D*=N,K(W,X,G,D)},calc:function(Y){let W=Y*Y,X=W*Y;return J+Q*Y+$*W+Z*X}}}var hJ=new A,ZQ=new W$,KQ=new W$,YQ=new W$;class w6 extends c8{constructor(J=[],Q=!1,$="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=Z}getPoint(J,Q=new A){let $=Q,Z=this.points,K=Z.length,Y=(K-(this.closed?0:1))*J,W=Math.floor(Y),X=Y-W;if(this.closed)W+=W>0?0:(Math.floor(Math.abs(W)/K)+1)*K;else if(X===0&&W===K-1)W=K-2,X=1;let H,U;if(this.closed||W>0)H=Z[(W-1)%K];else hJ.subVectors(Z[0],Z[1]).add(Z[0]),H=hJ;let N=Z[W%K],q=Z[(W+1)%K];if(this.closed||W+2<K)U=Z[(W+2)%K];else hJ.subVectors(Z[K-1],Z[K-2]).add(Z[K-1]),U=hJ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let G=this.curveType==="chordal"?0.5:0.25,D=Math.pow(H.distanceToSquared(N),G),F=Math.pow(N.distanceToSquared(q),G),R=Math.pow(q.distanceToSquared(U),G);if(F<0.0001)F=1;if(D<0.0001)D=F;if(R<0.0001)R=F;ZQ.initNonuniformCatmullRom(H.x,N.x,q.x,U.x,D,F,R),KQ.initNonuniformCatmullRom(H.y,N.y,q.y,U.y,D,F,R),YQ.initNonuniformCatmullRom(H.z,N.z,q.z,U.z,D,F,R)}else if(this.curveType==="catmullrom")ZQ.initCatmullRom(H.x,N.x,q.x,U.x,this.tension),KQ.initCatmullRom(H.y,N.y,q.y,U.y,this.tension),YQ.initCatmullRom(H.z,N.z,q.z,U.z,this.tension);return $.set(ZQ.calc(X),KQ.calc(X),YQ.calc(X)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new A().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function qZ(J,Q,$,Z,K){let Y=(Z-Q)*0.5,W=(K-$)*0.5,X=J*J,H=J*X;return(2*$-2*Z+Y+W)*H+(-3*$+3*Z-2*Y-W)*X+Y*J+$}function EW(J,Q){let $=1-J;return $*$*Q}function OW(J,Q){return 2*(1-J)*J*Q}function FW(J,Q){return J*J*Q}function d6(J,Q,$,Z){return EW(J,Q)+OW(J,$)+FW(J,Z)}function RW(J,Q){let $=1-J;return $*$*$*Q}function MW(J,Q){let $=1-J;return 3*$*$*J*Q}function kW(J,Q){return 3*(1-J)*J*J*Q}function VW(J,Q){return J*J*J*Q}function l6(J,Q,$,Z,K){return RW(J,Q)+MW(J,$)+kW(J,Z)+VW(J,K)}class F7 extends c8{constructor(J=new Z0,Q=new Z0,$=new Z0,Z=new Z0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new Z0){let $=Q,Z=this.v0,K=this.v1,Y=this.v2,W=this.v3;return $.set(l6(J,Z.x,K.x,Y.x,W.x),l6(J,Z.y,K.y,Y.y,W.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class X$ extends c8{constructor(J=new A,Q=new A,$=new A,Z=new A){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new A){let $=Q,Z=this.v0,K=this.v1,Y=this.v2,W=this.v3;return $.set(l6(J,Z.x,K.x,Y.x,W.x),l6(J,Z.y,K.y,Y.y,W.y),l6(J,Z.z,K.z,Y.z,W.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class R7 extends c8{constructor(J=new Z0,Q=new Z0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new Z0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new Z0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class U$ extends c8{constructor(J=new A,Q=new A){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new A){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new A){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class M7 extends c8{constructor(J=new Z0,Q=new Z0,$=new Z0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new Z0){let $=Q,Z=this.v0,K=this.v1,Y=this.v2;return $.set(d6(J,Z.x,K.x,Y.x),d6(J,Z.y,K.y,Y.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class k7 extends c8{constructor(J=new A,Q=new A,$=new A){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new A){let $=Q,Z=this.v0,K=this.v1,Y=this.v2;return $.set(d6(J,Z.x,K.x,Y.x),d6(J,Z.y,K.y,Y.y),d6(J,Z.z,K.z,Y.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class V7 extends c8{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new Z0){let $=Q,Z=this.points,K=(Z.length-1)*J,Y=Math.floor(K),W=K-Y,X=Z[Y===0?Y:Y-1],H=Z[Y],U=Z[Y>Z.length-2?Z.length-1:Y+1],N=Z[Y>Z.length-3?Z.length-1:Y+2];return $.set(qZ(W,X.x,H.x,U.x,N.x),qZ(W,X.y,H.y,U.y,N.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new Z0().fromArray(Z))}return this}}var mJ=Object.freeze({__proto__:null,ArcCurve:Y$,CatmullRomCurve3:w6,CubicBezierCurve:F7,CubicBezierCurve3:X$,EllipseCurve:XJ,LineCurve:R7,LineCurve3:U$,QuadraticBezierCurve:M7,QuadraticBezierCurve3:k7,SplineCurve:V7});class H$ extends c8{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mJ[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),Z=this.getCurveLengths(),K=0;while(K<Z.length){if(Z[K]>=$){let Y=Z[K]-$,W=this.curves[K],X=W.getLength(),H=X===0?0:1-Y/X;return W.getPointAt(H,Q)}K++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,Z=this.curves.length;$<Z;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let Z=0,K=this.curves;Z<K.length;Z++){let Y=K[Z],W=Y.isEllipseCurve?J*2:Y.isLineCurve||Y.isLineCurve3?1:Y.isSplineCurve?J*Y.points.length:J,X=Y.getPoints(W);for(let H=0;H<X.length;H++){let U=X[H];if($&&$.equals(U))continue;Q.push(U),$=U}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(new mJ[Z.type]().fromJSON(Z))}return this}}class dJ extends H${constructor(J){super();if(this.type="Path",this.currentPoint=new Z0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new R7(this.currentPoint.clone(),new Z0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,Z){let K=new M7(this.currentPoint.clone(),new Z0(J,Q),new Z0($,Z));return this.curves.push(K),this.currentPoint.set($,Z),this}bezierCurveTo(J,Q,$,Z,K,Y){let W=new F7(this.currentPoint.clone(),new Z0(J,Q),new Z0($,Z),new Z0(K,Y));return this.curves.push(W),this.currentPoint.set(K,Y),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new V7(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,Z,K,Y){let W=this.currentPoint.x,X=this.currentPoint.y;return this.absarc(J+W,Q+X,$,Z,K,Y),this}absarc(J,Q,$,Z,K,Y){return this.absellipse(J,Q,$,$,Z,K,Y),this}ellipse(J,Q,$,Z,K,Y,W,X){let H=this.currentPoint.x,U=this.currentPoint.y;return this.absellipse(J+H,Q+U,$,Z,K,Y,W,X),this}absellipse(J,Q,$,Z,K,Y,W,X){let H=new XJ(J,Q,$,Z,K,Y,W,X);if(this.curves.length>0){let N=H.getPoint(0);if(!N.equals(this.currentPoint))this.lineTo(N.x,N.y)}this.curves.push(H);let U=H.getPoint(1);return this.currentPoint.copy(U),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class UJ extends I8{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let K=[],Y=[],W=[],X=[],H=new A,U=new Z0;Y.push(0,0,0),W.push(0,0,1),X.push(0.5,0.5);for(let N=0,q=3;N<=Q;N++,q+=3){let G=$+N/Q*Z;H.x=J*Math.cos(G),H.y=J*Math.sin(G),Y.push(H.x,H.y,H.z),W.push(0,0,1),U.x=(Y[q]/J+1)/2,U.y=(Y[q+1]/J+1)/2,X.push(U.x,U.y)}for(let N=1;N<=Q;N++)K.push(N,N+1,0);this.setIndex(K),this.setAttribute("position",new t0(Y,3)),this.setAttribute("normal",new t0(W,3)),this.setAttribute("uv",new t0(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new UJ(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class s8 extends I8{constructor(J=1,Q=1,$=1,Z=32,K=1,Y=!1,W=0,X=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:K,openEnded:Y,thetaStart:W,thetaLength:X};let H=this;Z=Math.floor(Z),K=Math.floor(K);let U=[],N=[],q=[],G=[],D=0,F=[],R=$/2,E=0;if(O(),Y===!1){if(J>0)B(!0);if(Q>0)B(!1)}this.setIndex(U),this.setAttribute("position",new t0(N,3)),this.setAttribute("normal",new t0(q,3)),this.setAttribute("uv",new t0(G,2));function O(){let M=new A,I=new A,S=0,_=(Q-J)/$;for(let C=0;C<=K;C++){let v=[],k=C/K,L=k*(Q-J)+J;for(let T=0;T<=Z;T++){let h=T/Z,g=h*X+W,d=Math.sin(g),u=Math.cos(g);I.x=L*d,I.y=-k*$+R,I.z=L*u,N.push(I.x,I.y,I.z),M.set(d,_,u).normalize(),q.push(M.x,M.y,M.z),G.push(h,1-k),v.push(D++)}F.push(v)}for(let C=0;C<Z;C++)for(let v=0;v<K;v++){let k=F[v][C],L=F[v+1][C],T=F[v+1][C+1],h=F[v][C+1];if(J>0||v!==0)U.push(k,L,h),S+=3;if(Q>0||v!==K-1)U.push(L,T,h),S+=3}H.addGroup(E,S,0),E+=S}function B(M){let I=D,S=new Z0,_=new A,C=0,v=M===!0?J:Q,k=M===!0?1:-1;for(let T=1;T<=Z;T++)N.push(0,R*k,0),q.push(0,k,0),G.push(0.5,0.5),D++;let L=D;for(let T=0;T<=Z;T++){let g=T/Z*X+W,d=Math.cos(g),u=Math.sin(g);_.x=v*u,_.y=R*k,_.z=v*d,N.push(_.x,_.y,_.z),q.push(0,k,0),S.x=d*0.5+0.5,S.y=u*0.5*k+0.5,G.push(S.x,S.y),D++}for(let T=0;T<Z;T++){let h=I+T,g=L+T;if(M===!0)U.push(g,g+1,h);else U.push(g+1,g,h);C+=3}H.addGroup(E,C,M===!0?1:2),E+=C}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new s8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class Y9 extends dJ{constructor(J){super(J);this.uuid=d9(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,Z=this.holes.length;$<Z;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let Z=this.holes[Q];J.holes.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(new dJ().fromJSON(Z))}return this}}var LW={triangulate:function(J,Q,$=2){let Z=Q&&Q.length,K=Z?Q[0]*$:J.length,Y=wK(J,0,K,$,!0),W=[];if(!Y||Y.next===Y.prev)return W;let X,H,U,N,q,G,D;if(Z)Y=wW(J,Q,Y,$);if(J.length>80*$){X=U=J[0],H=N=J[1];for(let F=$;F<K;F+=$){if(q=J[F],G=J[F+1],q<X)X=q;if(G<H)H=G;if(q>U)U=q;if(G>N)N=G}D=Math.max(U-X,N-H),D=D!==0?32767/D:0}return c6(Y,W,$,X,H,D,0),W}};function wK(J,Q,$,Z,K){let Y,W;if(K===hW(J,Q,$,Z)>0)for(Y=Q;Y<$;Y+=Z)W=GZ(Y,J[Y],J[Y+1],W);else for(Y=$-Z;Y>=Q;Y-=Z)W=GZ(Y,J[Y],J[Y+1],W);if(W&&L7(W,W.next))n6(W),W=W.next;return W}function x9(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,Z;do if(Z=!1,!$.steiner&&(L7($,$.next)||q8($.prev,$,$.next)===0)){if(n6($),$=Q=$.prev,$===$.next)break;Z=!0}else $=$.next;while(Z||$!==Q);return Q}function c6(J,Q,$,Z,K,Y,W){if(!J)return;if(!W&&Y)SW(J,Z,K,Y);let X=J,H,U;while(J.prev!==J.next){if(H=J.prev,U=J.next,Y?BW(J,Z,K,Y):zW(J)){Q.push(H.i/$|0),Q.push(J.i/$|0),Q.push(U.i/$|0),n6(J),J=U.next,X=U.next;continue}if(J=U,J===X){if(!W)c6(x9(J),Q,$,Z,K,Y,1);else if(W===1)J=IW(x9(J),Q,$),c6(J,Q,$,Z,K,Y,2);else if(W===2)_W(J,Q,$,Z,K,Y);break}}}function zW(J){let Q=J.prev,$=J,Z=J.next;if(q8(Q,$,Z)>=0)return!1;let K=Q.x,Y=$.x,W=Z.x,X=Q.y,H=$.y,U=Z.y,N=K<Y?K<W?K:W:Y<W?Y:W,q=X<H?X<U?X:U:H<U?H:U,G=K>Y?K>W?K:W:Y>W?Y:W,D=X>H?X>U?X:U:H>U?H:U,F=Z.next;while(F!==Q){if(F.x>=N&&F.x<=G&&F.y>=q&&F.y<=D&&E6(K,X,Y,H,W,U,F.x,F.y)&&q8(F.prev,F,F.next)>=0)return!1;F=F.next}return!0}function BW(J,Q,$,Z){let K=J.prev,Y=J,W=J.next;if(q8(K,Y,W)>=0)return!1;let X=K.x,H=Y.x,U=W.x,N=K.y,q=Y.y,G=W.y,D=X<H?X<U?X:U:H<U?H:U,F=N<q?N<G?N:G:q<G?q:G,R=X>H?X>U?X:U:H>U?H:U,E=N>q?N>G?N:G:q>G?q:G,O=UQ(D,F,Q,$,Z),B=UQ(R,E,Q,$,Z),M=J.prevZ,I=J.nextZ;while(M&&M.z>=O&&I&&I.z<=B){if(M.x>=D&&M.x<=R&&M.y>=F&&M.y<=E&&M!==K&&M!==W&&E6(X,N,H,q,U,G,M.x,M.y)&&q8(M.prev,M,M.next)>=0)return!1;if(M=M.prevZ,I.x>=D&&I.x<=R&&I.y>=F&&I.y<=E&&I!==K&&I!==W&&E6(X,N,H,q,U,G,I.x,I.y)&&q8(I.prev,I,I.next)>=0)return!1;I=I.nextZ}while(M&&M.z>=O){if(M.x>=D&&M.x<=R&&M.y>=F&&M.y<=E&&M!==K&&M!==W&&E6(X,N,H,q,U,G,M.x,M.y)&&q8(M.prev,M,M.next)>=0)return!1;M=M.prevZ}while(I&&I.z<=B){if(I.x>=D&&I.x<=R&&I.y>=F&&I.y<=E&&I!==K&&I!==W&&E6(X,N,H,q,U,G,I.x,I.y)&&q8(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function IW(J,Q,$){let Z=J;do{let K=Z.prev,Y=Z.next.next;if(!L7(K,Y)&&CK(K,Z,Z.next,Y)&&s6(K,Y)&&s6(Y,K))Q.push(K.i/$|0),Q.push(Z.i/$|0),Q.push(Y.i/$|0),n6(Z),n6(Z.next),Z=J=Y;Z=Z.next}while(Z!==J);return x9(Z)}function _W(J,Q,$,Z,K,Y){let W=J;do{let X=W.next.next;while(X!==W.prev){if(W.i!==X.i&&fW(W,X)){let H=AK(W,X);W=x9(W,W.next),H=x9(H,H.next),c6(W,Q,$,Z,K,Y,0),c6(H,Q,$,Z,K,Y,0);return}X=X.next}W=W.next}while(W!==J)}function wW(J,Q,$,Z){let K=[],Y,W,X,H,U;for(Y=0,W=Q.length;Y<W;Y++){if(X=Q[Y]*Z,H=Y<W-1?Q[Y+1]*Z:J.length,U=wK(J,X,H,Z,!1),U===U.next)U.steiner=!0;K.push(yW(U))}K.sort(CW);for(Y=0;Y<K.length;Y++)$=AW(K[Y],$);return $}function CW(J,Q){return J.x-Q.x}function AW(J,Q){let $=PW(J,Q);if(!$)return Q;let Z=AK($,J);return x9(Z,Z.next),x9($,$.next)}function PW(J,Q){let $=Q,Z=-1/0,K,Y=J.x,W=J.y;do{if(W<=$.y&&W>=$.next.y&&$.next.y!==$.y){let G=$.x+(W-$.y)*($.next.x-$.x)/($.next.y-$.y);if(G<=Y&&G>Z){if(Z=G,K=$.x<$.next.x?$:$.next,G===Y)return K}}$=$.next}while($!==Q);if(!K)return null;let X=K,H=K.x,U=K.y,N=1/0,q;$=K;do{if(Y>=$.x&&$.x>=H&&Y!==$.x&&E6(W<U?Y:Z,W,H,U,W<U?Z:Y,W,$.x,$.y)){if(q=Math.abs(W-$.y)/(Y-$.x),s6($,J)&&(q<N||q===N&&($.x>K.x||$.x===K.x&&TW(K,$))))K=$,N=q}$=$.next}while($!==X);return K}function TW(J,Q){return q8(J.prev,J,Q.prev)<0&&q8(Q.next,J,J.next)<0}function SW(J,Q,$,Z){let K=J;do{if(K.z===0)K.z=UQ(K.x,K.y,Q,$,Z);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==J);K.prevZ.nextZ=null,K.prevZ=null,jW(K)}function jW(J){let Q,$,Z,K,Y,W,X,H,U=1;do{$=J,J=null,Y=null,W=0;while($){W++,Z=$,X=0;for(Q=0;Q<U;Q++)if(X++,Z=Z.nextZ,!Z)break;H=U;while(X>0||H>0&&Z){if(X!==0&&(H===0||!Z||$.z<=Z.z))K=$,$=$.nextZ,X--;else K=Z,Z=Z.nextZ,H--;if(Y)Y.nextZ=K;else J=K;K.prevZ=Y,Y=K}$=Z}Y.nextZ=null,U*=2}while(W>1);return J}function UQ(J,Q,$,Z,K){return J=(J-$)*K|0,Q=(Q-Z)*K|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function yW(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function E6(J,Q,$,Z,K,Y,W,X){return(K-W)*(Q-X)>=(J-W)*(Y-X)&&(J-W)*(Z-X)>=($-W)*(Q-X)&&($-W)*(Y-X)>=(K-W)*(Z-X)}function fW(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!vW(J,Q)&&(s6(J,Q)&&s6(Q,J)&&bW(J,Q)&&(q8(J.prev,J,Q.prev)||q8(J,Q.prev,Q))||L7(J,Q)&&q8(J.prev,J,J.next)>0&&q8(Q.prev,Q,Q.next)>0)}function q8(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function L7(J,Q){return J.x===Q.x&&J.y===Q.y}function CK(J,Q,$,Z){let K=gJ(q8(J,Q,$)),Y=gJ(q8(J,Q,Z)),W=gJ(q8($,Z,J)),X=gJ(q8($,Z,Q));if(K!==Y&&W!==X)return!0;if(K===0&&xJ(J,$,Q))return!0;if(Y===0&&xJ(J,Z,Q))return!0;if(W===0&&xJ($,J,Z))return!0;if(X===0&&xJ($,Q,Z))return!0;return!1}function xJ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function gJ(J){return J>0?1:J<0?-1:0}function vW(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&CK($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function s6(J,Q){return q8(J.prev,J,J.next)<0?q8(J,Q,J.next)>=0&&q8(J,J.prev,Q)>=0:q8(J,Q,J.prev)<0||q8(J,J.next,Q)<0}function bW(J,Q){let $=J,Z=!1,K=(J.x+Q.x)/2,Y=(J.y+Q.y)/2;do{if($.y>Y!==$.next.y>Y&&$.next.y!==$.y&&K<($.next.x-$.x)*(Y-$.y)/($.next.y-$.y)+$.x)Z=!Z;$=$.next}while($!==J);return Z}function AK(J,Q){let $=new HQ(J.i,J.x,J.y),Z=new HQ(Q.i,Q.x,Q.y),K=J.next,Y=Q.prev;return J.next=Q,Q.prev=J,$.next=K,K.prev=$,Z.next=$,$.prev=Z,Y.next=Z,Z.prev=Y,Z}function GZ(J,Q,$,Z){let K=new HQ(J,Q,$);if(!Z)K.prev=K,K.next=K;else K.next=Z.next,K.prev=Z,Z.next.prev=K,Z.next=K;return K}function n6(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function HQ(J,Q,$){this.i=J,this.x=Q,this.y=$,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function hW(J,Q,$,Z){let K=0;for(let Y=Q,W=$-Z;Y<$;Y+=Z)K+=(J[W]-J[Y])*(J[Y+1]+J[W+1]),W=Y;return K}class E9{static area(J){let Q=J.length,$=0;for(let Z=Q-1,K=0;K<Q;Z=K++)$+=J[Z].x*J[K].y-J[K].x*J[Z].y;return $*0.5}static isClockWise(J){return E9.area(J)<0}static triangulateShape(J,Q){let $=[],Z=[],K=[];DZ(J),EZ($,J);let Y=J.length;Q.forEach(DZ);for(let X=0;X<Q.length;X++)Z.push(Y),Y+=Q[X].length,EZ($,Q[X]);let W=LW.triangulate($,Z);for(let X=0;X<W.length;X+=3)K.push(W.slice(X,X+3));return K}}function DZ(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function EZ(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class T9 extends I8{constructor(J=new Y9([new Z0(0.5,0.5),new Z0(-0.5,0.5),new Z0(-0.5,-0.5),new Z0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,Z=[],K=[];for(let W=0,X=J.length;W<X;W++){let H=J[W];Y(H)}this.setAttribute("position",new t0(Z,3)),this.setAttribute("uv",new t0(K,2)),this.computeVertexNormals();function Y(W){let X=[],H=Q.curveSegments!==void 0?Q.curveSegments:12,U=Q.steps!==void 0?Q.steps:1,N=Q.depth!==void 0?Q.depth:1,q=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,G=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,D=Q.bevelSize!==void 0?Q.bevelSize:G-0.1,F=Q.bevelOffset!==void 0?Q.bevelOffset:0,R=Q.bevelSegments!==void 0?Q.bevelSegments:3,E=Q.extrudePath,O=Q.UVGenerator!==void 0?Q.UVGenerator:xW,B,M=!1,I,S,_,C;if(E)B=E.getSpacedPoints(U),M=!0,q=!1,I=E.computeFrenetFrames(U,!1),S=new A,_=new A,C=new A;if(!q)R=0,G=0,D=0,F=0;let v=W.extractPoints(H),k=v.shape,L=v.holes;if(!E9.isClockWise(k)){k=k.reverse();for(let n=0,Y0=L.length;n<Y0;n++){let w=L[n];if(E9.isClockWise(w))L[n]=w.reverse()}}let h=E9.triangulateShape(k,L),g=k;for(let n=0,Y0=L.length;n<Y0;n++){let w=L[n];k=k.concat(w)}function d(n,Y0,w){if(!Y0)console.error("THREE.ExtrudeGeometry: vec does not exist");return n.clone().addScaledVector(Y0,w)}let u=k.length,l=h.length;function r(n,Y0,w){let _0,H0,A0,J0=n.x-Y0.x,v0=n.y-Y0.y,E0=w.x-n.x,C0=w.y-n.y,P=J0*J0+v0*v0,V=J0*C0-v0*E0;if(Math.abs(V)>Number.EPSILON){let x=Math.sqrt(P),o=Math.sqrt(E0*E0+C0*C0),t=Y0.x-v0/x,c=Y0.y+J0/x,T0=w.x-C0/o,G0=w.y+E0/o,M0=((T0-t)*C0-(G0-c)*E0)/(J0*C0-v0*E0);_0=t+J0*M0-n.x,H0=c+v0*M0-n.y;let g0=_0*_0+H0*H0;if(g0<=2)return new Z0(_0,H0);else A0=Math.sqrt(g0/2)}else{let x=!1;if(J0>Number.EPSILON){if(E0>Number.EPSILON)x=!0}else if(J0<-Number.EPSILON){if(E0<-Number.EPSILON)x=!0}else if(Math.sign(v0)===Math.sign(C0))x=!0;if(x)_0=-v0,H0=J0,A0=Math.sqrt(P);else _0=J0,H0=v0,A0=Math.sqrt(P/2)}return new Z0(_0/A0,H0/A0)}let j=[];for(let n=0,Y0=g.length,w=Y0-1,_0=n+1;n<Y0;n++,w++,_0++){if(w===Y0)w=0;if(_0===Y0)_0=0;j[n]=r(g[n],g[w],g[_0])}let e=[],Q0,w0=j.concat();for(let n=0,Y0=L.length;n<Y0;n++){let w=L[n];Q0=[];for(let _0=0,H0=w.length,A0=H0-1,J0=_0+1;_0<H0;_0++,A0++,J0++){if(A0===H0)A0=0;if(J0===H0)J0=0;Q0[_0]=r(w[_0],w[A0],w[J0])}e.push(Q0),w0=w0.concat(Q0)}for(let n=0;n<R;n++){let Y0=n/R,w=G*Math.cos(Y0*Math.PI/2),_0=D*Math.sin(Y0*Math.PI/2)+F;for(let H0=0,A0=g.length;H0<A0;H0++){let J0=d(g[H0],j[H0],_0);R0(J0.x,J0.y,-w)}for(let H0=0,A0=L.length;H0<A0;H0++){let J0=L[H0];Q0=e[H0];for(let v0=0,E0=J0.length;v0<E0;v0++){let C0=d(J0[v0],Q0[v0],_0);R0(C0.x,C0.y,-w)}}}let f0=D+F;for(let n=0;n<u;n++){let Y0=q?d(k[n],w0[n],f0):k[n];if(!M)R0(Y0.x,Y0.y,0);else _.copy(I.normals[0]).multiplyScalar(Y0.x),S.copy(I.binormals[0]).multiplyScalar(Y0.y),C.copy(B[0]).add(_).add(S),R0(C.x,C.y,C.z)}for(let n=1;n<=U;n++)for(let Y0=0;Y0<u;Y0++){let w=q?d(k[Y0],w0[Y0],f0):k[Y0];if(!M)R0(w.x,w.y,N/U*n);else _.copy(I.normals[n]).multiplyScalar(w.x),S.copy(I.binormals[n]).multiplyScalar(w.y),C.copy(B[n]).add(_).add(S),R0(C.x,C.y,C.z)}for(let n=R-1;n>=0;n--){let Y0=n/R,w=G*Math.cos(Y0*Math.PI/2),_0=D*Math.sin(Y0*Math.PI/2)+F;for(let H0=0,A0=g.length;H0<A0;H0++){let J0=d(g[H0],j[H0],_0);R0(J0.x,J0.y,N+w)}for(let H0=0,A0=L.length;H0<A0;H0++){let J0=L[H0];Q0=e[H0];for(let v0=0,E0=J0.length;v0<E0;v0++){let C0=d(J0[v0],Q0[v0],_0);if(!M)R0(C0.x,C0.y,N+w);else R0(C0.x,C0.y+B[U-1].y,B[U-1].x+w)}}}s(),W0();function s(){let n=Z.length/3;if(q){let Y0=0,w=u*Y0;for(let _0=0;_0<l;_0++){let H0=h[_0];U0(H0[2]+w,H0[1]+w,H0[0]+w)}Y0=U+R*2,w=u*Y0;for(let _0=0;_0<l;_0++){let H0=h[_0];U0(H0[0]+w,H0[1]+w,H0[2]+w)}}else{for(let Y0=0;Y0<l;Y0++){let w=h[Y0];U0(w[2],w[1],w[0])}for(let Y0=0;Y0<l;Y0++){let w=h[Y0];U0(w[0]+u*U,w[1]+u*U,w[2]+u*U)}}$.addGroup(n,Z.length/3-n,0)}function W0(){let n=Z.length/3,Y0=0;L0(g,Y0),Y0+=g.length;for(let w=0,_0=L.length;w<_0;w++){let H0=L[w];L0(H0,Y0),Y0+=H0.length}$.addGroup(n,Z.length/3-n,1)}function L0(n,Y0){let w=n.length;while(--w>=0){let _0=w,H0=w-1;if(H0<0)H0=n.length-1;for(let A0=0,J0=U+R*2;A0<J0;A0++){let v0=u*A0,E0=u*(A0+1),C0=Y0+_0+v0,P=Y0+H0+v0,V=Y0+H0+E0,x=Y0+_0+E0;k0(C0,P,V,x)}}}function R0(n,Y0,w){X.push(n),X.push(Y0),X.push(w)}function U0(n,Y0,w){x0(n),x0(Y0),x0(w);let _0=Z.length/3,H0=O.generateTopUV($,Z,_0-3,_0-2,_0-1);P0(H0[0]),P0(H0[1]),P0(H0[2])}function k0(n,Y0,w,_0){x0(n),x0(Y0),x0(_0),x0(Y0),x0(w),x0(_0);let H0=Z.length/3,A0=O.generateSideWallUV($,Z,H0-6,H0-3,H0-2,H0-1);P0(A0[0]),P0(A0[1]),P0(A0[3]),P0(A0[1]),P0(A0[2]),P0(A0[3])}function x0(n){Z.push(X[n*3+0]),Z.push(X[n*3+1]),Z.push(X[n*3+2])}function P0(n){K.push(n.x),K.push(n.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return gW(Q,$,J)}static fromJSON(J,Q){let $=[];for(let K=0,Y=J.shapes.length;K<Y;K++){let W=Q[J.shapes[K]];$.push(W)}let Z=J.options.extrudePath;if(Z!==void 0)J.options.extrudePath=new mJ[Z.type]().fromJSON(Z);return new T9($,J.options)}}var xW={generateTopUV:function(J,Q,$,Z,K){let Y=Q[$*3],W=Q[$*3+1],X=Q[Z*3],H=Q[Z*3+1],U=Q[K*3],N=Q[K*3+1];return[new Z0(Y,W),new Z0(X,H),new Z0(U,N)]},generateSideWallUV:function(J,Q,$,Z,K,Y){let W=Q[$*3],X=Q[$*3+1],H=Q[$*3+2],U=Q[Z*3],N=Q[Z*3+1],q=Q[Z*3+2],G=Q[K*3],D=Q[K*3+1],F=Q[K*3+2],R=Q[Y*3],E=Q[Y*3+1],O=Q[Y*3+2];if(Math.abs(X-N)<Math.abs(W-U))return[new Z0(W,1-H),new Z0(U,1-q),new Z0(G,1-F),new Z0(R,1-O)];else return[new Z0(X,1-H),new Z0(N,1-q),new Z0(D,1-F),new Z0(E,1-O)]}};function gW(J,Q,$){if($.shapes=[],Array.isArray(J))for(let Z=0,K=J.length;Z<K;Z++){let Y=J[Z];$.shapes.push(Y.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class x8 extends I8{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,Y=Q/2,W=Math.floor($),X=Math.floor(Z),H=W+1,U=X+1,N=J/W,q=Q/X,G=[],D=[],F=[],R=[];for(let E=0;E<U;E++){let O=E*q-Y;for(let B=0;B<H;B++){let M=B*N-K;D.push(M,-O,0),F.push(0,0,1),R.push(B/W),R.push(1-E/X)}}for(let E=0;E<X;E++)for(let O=0;O<W;O++){let B=O+H*E,M=O+H*(E+1),I=O+1+H*(E+1),S=O+1+H*E;G.push(B,M,S),G.push(M,I,S)}this.setIndex(G),this.setAttribute("position",new t0(D,3)),this.setAttribute("normal",new t0(F,3)),this.setAttribute("uv",new t0(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new x8(J.width,J.height,J.widthSegments,J.heightSegments)}}class HJ extends I8{constructor(J=new Y9([new Z0(0,0.5),new Z0(-0.5,-0.5),new Z0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],Z=[],K=[],Y=[],W=0,X=0;if(Array.isArray(J)===!1)H(J);else for(let U=0;U<J.length;U++)H(J[U]),this.addGroup(W,X,U),W+=X,X=0;this.setIndex($),this.setAttribute("position",new t0(Z,3)),this.setAttribute("normal",new t0(K,3)),this.setAttribute("uv",new t0(Y,2));function H(U){let N=Z.length/3,q=U.extractPoints(Q),G=q.shape,D=q.holes;if(E9.isClockWise(G)===!1)G=G.reverse();for(let R=0,E=D.length;R<E;R++){let O=D[R];if(E9.isClockWise(O)===!0)D[R]=O.reverse()}let F=E9.triangulateShape(G,D);for(let R=0,E=D.length;R<E;R++){let O=D[R];G=G.concat(O)}for(let R=0,E=G.length;R<E;R++){let O=G[R];Z.push(O.x,O.y,0),K.push(0,0,1),Y.push(O.x,O.y)}for(let R=0,E=F.length;R<E;R++){let O=F[R],B=O[0]+N,M=O[1]+N,I=O[2]+N;$.push(B,M,I),X+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return pW(Q,J)}static fromJSON(J,Q){let $=[];for(let Z=0,K=J.shapes.length;Z<K;Z++){let Y=Q[J.shapes[Z]];$.push(Y)}return new HJ($,J.curveSegments)}}function pW(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,Z=J.length;$<Z;$++){let K=J[$];Q.shapes.push(K.uuid)}else Q.shapes.push(J.uuid);return Q}class NJ extends I8{constructor(J=1,Q=32,$=16,Z=0,K=Math.PI*2,Y=0,W=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:K,thetaStart:Y,thetaLength:W},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let X=Math.min(Y+W,Math.PI),H=0,U=[],N=new A,q=new A,G=[],D=[],F=[],R=[];for(let E=0;E<=$;E++){let O=[],B=E/$,M=0;if(E===0&&Y===0)M=0.5/Q;else if(E===$&&X===Math.PI)M=-0.5/Q;for(let I=0;I<=Q;I++){let S=I/Q;N.x=-J*Math.cos(Z+S*K)*Math.sin(Y+B*W),N.y=J*Math.cos(Y+B*W),N.z=J*Math.sin(Z+S*K)*Math.sin(Y+B*W),D.push(N.x,N.y,N.z),q.copy(N).normalize(),F.push(q.x,q.y,q.z),R.push(S+M,1-B),O.push(H++)}U.push(O)}for(let E=0;E<$;E++)for(let O=0;O<Q;O++){let B=U[E][O+1],M=U[E][O],I=U[E+1][O],S=U[E+1][O+1];if(E!==0||Y>0)G.push(B,M,S);if(E!==$-1||X<Math.PI)G.push(M,I,S)}this.setIndex(G),this.setAttribute("position",new t0(D,3)),this.setAttribute("normal",new t0(F,3)),this.setAttribute("uv",new t0(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new NJ(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class qJ extends I8{constructor(J=1,Q=0.4,$=12,Z=48,K=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:K},$=Math.floor($),Z=Math.floor(Z);let Y=[],W=[],X=[],H=[],U=new A,N=new A,q=new A;for(let G=0;G<=$;G++)for(let D=0;D<=Z;D++){let F=D/Z*K,R=G/$*Math.PI*2;N.x=(J+Q*Math.cos(R))*Math.cos(F),N.y=(J+Q*Math.cos(R))*Math.sin(F),N.z=Q*Math.sin(R),W.push(N.x,N.y,N.z),U.x=J*Math.cos(F),U.y=J*Math.sin(F),q.subVectors(N,U).normalize(),X.push(q.x,q.y,q.z),H.push(D/Z),H.push(G/$)}for(let G=1;G<=$;G++)for(let D=1;D<=Z;D++){let F=(Z+1)*G+D-1,R=(Z+1)*(G-1)+D-1,E=(Z+1)*(G-1)+D,O=(Z+1)*G+D;Y.push(F,R,O),Y.push(R,E,O)}this.setIndex(Y),this.setAttribute("position",new t0(W,3)),this.setAttribute("normal",new t0(X,3)),this.setAttribute("uv",new t0(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new qJ(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class C6 extends I8{constructor(J=new k7(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),Q=64,$=1,Z=8,K=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:Z,closed:K};let Y=J.computeFrenetFrames(Q,K);this.tangents=Y.tangents,this.normals=Y.normals,this.binormals=Y.binormals;let W=new A,X=new A,H=new Z0,U=new A,N=[],q=[],G=[],D=[];F(),this.setIndex(D),this.setAttribute("position",new t0(N,3)),this.setAttribute("normal",new t0(q,3)),this.setAttribute("uv",new t0(G,2));function F(){for(let B=0;B<Q;B++)R(B);R(K===!1?Q:0),O(),E()}function R(B){U=J.getPointAt(B/Q,U);let M=Y.normals[B],I=Y.binormals[B];for(let S=0;S<=Z;S++){let _=S/Z*Math.PI*2,C=Math.sin(_),v=-Math.cos(_);X.x=v*M.x+C*I.x,X.y=v*M.y+C*I.y,X.z=v*M.z+C*I.z,X.normalize(),q.push(X.x,X.y,X.z),W.x=U.x+$*X.x,W.y=U.y+$*X.y,W.z=U.z+$*X.z,N.push(W.x,W.y,W.z)}}function E(){for(let B=1;B<=Q;B++)for(let M=1;M<=Z;M++){let I=(Z+1)*(B-1)+(M-1),S=(Z+1)*B+(M-1),_=(Z+1)*B+M,C=(Z+1)*(B-1)+M;D.push(I,S,C),D.push(S,_,C)}}function O(){for(let B=0;B<=Q;B++)for(let M=0;M<=Z;M++)H.x=B/Q,H.y=M/Z,G.push(H.x,H.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new C6(new mJ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class e0 extends c9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new i0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new i0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Z0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new t8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class N$ extends c9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class q$ extends c9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function pJ(J,Q,$){if(!J||!$&&J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function mW(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class A6{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let Y;Q:{Z:if(!(J<Z)){for(let W=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===W)break;if(K=Z,Z=Q[++$],J<Z)break J}Y=Q.length;break Q}if(!(J>=K)){let W=Q[1];if(J<W)$=2,K=W;for(let X=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===X)break;if(Z=K,K=Q[--$-1],J>=K)break J}Y=$,$=0;break Q}break $}while($<Y){let W=$+Y>>>1;if(J<Q[W])Y=W;else $=W+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let Y=0;Y!==Z;++Y)Q[Y]=$[K+Y];return Q}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class G$ extends A6{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,Y=J+1,W=Z[K],X=Z[Y];if(W===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,W=2*Q-$;break;case 2402:K=Z.length-2,W=Q+Z[K]-Z[K+1];break;default:K=J,W=$}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:Y=J,X=2*$-Q;break;case 2402:Y=1,X=$+Z[1]-Z[0];break;default:Y=J-1,X=Q}let H=($-Q)*0.5,U=this.valueSize;this._weightPrev=H/(Q-W),this._weightNext=H/(X-$),this._offsetPrev=K*U,this._offsetNext=Y*U}interpolate_(J,Q,$,Z){let K=this.resultBuffer,Y=this.sampleValues,W=this.valueSize,X=J*W,H=X-W,U=this._offsetPrev,N=this._offsetNext,q=this._weightPrev,G=this._weightNext,D=($-Q)/(Z-Q),F=D*D,R=F*D,E=-q*R+2*q*F-q*D,O=(1+q)*R+(-1.5-2*q)*F+(-0.5+q)*D+1,B=(-1-G)*R+(1.5+G)*F+0.5*D,M=G*R-G*F;for(let I=0;I!==W;++I)K[I]=E*Y[U+I]+O*Y[H+I]+B*Y[X+I]+M*Y[N+I];return K}}class D$ extends A6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,Y=this.sampleValues,W=this.valueSize,X=J*W,H=X-W,U=($-Q)/(Z-Q),N=1-U;for(let q=0;q!==W;++q)K[q]=Y[H+q]*N+Y[X+q]*U;return K}}class E$ extends A6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class J9{constructor(J,Q,$,Z){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=pJ(Q,this.TimeBufferType),this.values=pJ($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:pJ(J.times,Array),values:pJ(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new E$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new D$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new G$(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return console.warn("THREE.KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,Y=Z-1;while(K!==Z&&$[K]<J)++K;while(Y!==-1&&$[Y]>Q)--Y;if(++Y,K!==0||Y!==Z){if(K>=Y)Y=Math.max(Y,1),K=Y-1;let W=this.getValueSize();this.times=$.slice(K,Y),this.values=this.values.slice(K*W,Y*W)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let Y=null;for(let W=0;W!==K;W++){let X=$[W];if(typeof X==="number"&&isNaN(X)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,W,X),J=!1;break}if(Y!==null&&Y>X){console.error("THREE.KeyframeTrack: Out of order keys.",this,W,X,Y),J=!1;break}Y=X}if(Z!==void 0){if(mW(Z))for(let W=0,X=Z.length;W!==X;++W){let H=Z[W];if(isNaN(H)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,W,H),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,Y=1;for(let W=1;W<K;++W){let X=!1,H=J[W],U=J[W+1];if(H!==U&&(W!==1||H!==J[0]))if(!Z){let N=W*$,q=N-$,G=N+$;for(let D=0;D!==$;++D){let F=Q[N+D];if(F!==Q[q+D]||F!==Q[G+D]){X=!0;break}}}else X=!0;if(X){if(W!==Y){J[Y]=J[W];let N=W*$,q=Y*$;for(let G=0;G!==$;++G)Q[q+G]=Q[N+G]}++Y}}if(K>0){J[Y]=J[K];for(let W=K*$,X=Y*$,H=0;H!==$;++H)Q[X+H]=Q[W+H];++Y}if(Y!==J.length)this.times=J.slice(0,Y),this.values=Q.slice(0,Y*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);return Z.createInterpolant=this.createInterpolant,Z}}J9.prototype.TimeBufferType=Float32Array;J9.prototype.ValueBufferType=Float32Array;J9.prototype.DefaultInterpolation=2301;class n9 extends J9{constructor(J,Q,$){super(J,Q,$)}}n9.prototype.ValueTypeName="bool";n9.prototype.ValueBufferType=Array;n9.prototype.DefaultInterpolation=2300;n9.prototype.InterpolantFactoryMethodLinear=void 0;n9.prototype.InterpolantFactoryMethodSmooth=void 0;class O$ extends J9{}O$.prototype.ValueTypeName="color";class F$ extends J9{}F$.prototype.ValueTypeName="number";class R$ extends A6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,Y=this.sampleValues,W=this.valueSize,X=($-Q)/(Z-Q),H=J*W;for(let U=H+W;H!==U;H+=4)e8.slerpFlat(K,0,Y,H-W,Y,H,X);return K}}class z7 extends J9{InterpolantFactoryMethodLinear(J){return new R$(this.times,this.values,this.getValueSize(),J)}}z7.prototype.ValueTypeName="quaternion";z7.prototype.InterpolantFactoryMethodSmooth=void 0;class i9 extends J9{constructor(J,Q,$){super(J,Q,$)}}i9.prototype.ValueTypeName="string";i9.prototype.ValueBufferType=Array;i9.prototype.DefaultInterpolation=2300;i9.prototype.InterpolantFactoryMethodLinear=void 0;i9.prototype.InterpolantFactoryMethodSmooth=void 0;class M$ extends J9{}M$.prototype.ValueTypeName="vector";class k${constructor(J,Q,$){let Z=this,K=!1,Y=0,W=0,X=void 0,H=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this.itemStart=function(U){if(W++,K===!1){if(Z.onStart!==void 0)Z.onStart(U,Y,W)}K=!0},this.itemEnd=function(U){if(Y++,Z.onProgress!==void 0)Z.onProgress(U,Y,W);if(Y===W){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(U){if(Z.onError!==void 0)Z.onError(U)},this.resolveURL=function(U){if(X)return X(U);return U},this.setURLModifier=function(U){return X=U,this},this.addHandler=function(U,N){return H.push(U,N),this},this.removeHandler=function(U){let N=H.indexOf(U);if(N!==-1)H.splice(N,2);return this},this.getHandler=function(U){for(let N=0,q=H.length;N<q;N+=2){let G=H[N],D=H[N+1];if(G.global)G.lastIndex=0;if(G.test(U))return D}return null}}}var PK=new k$;class V${constructor(J){this.manager=J!==void 0?J:PK,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}V$.DEFAULT_MATERIAL_NAME="__DEFAULT";class P6 extends F8{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new i0(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class B7 extends P6{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(F8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new i0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var WQ=new X8,OZ=new A,FZ=new A;class I7{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Z0(512,512),this.map=null,this.mapPass=null,this.matrix=new X8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new WJ,this._frameExtents=new Z0(1,1),this._viewportCount=1,this._viewports=[new K8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,$=this.matrix;OZ.setFromMatrixPosition(J.matrixWorld),Q.position.copy(OZ),FZ.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(FZ),Q.updateMatrixWorld(),WQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(WQ),$.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),$.multiply(WQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class TK extends I7{constructor(){super(new B8(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(J){let Q=this.camera,$=h9*2*J.angle*this.focus,Z=this.mapSize.width/this.mapSize.height,K=J.distance||Q.far;if($!==Q.fov||Z!==Q.aspect||K!==Q.far)Q.fov=$,Q.aspect=Z,Q.far=K,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class _7 extends P6{constructor(J,Q,$=0,Z=Math.PI/3,K=0,Y=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(F8.DEFAULT_UP),this.updateMatrix(),this.target=new F8,this.distance=$,this.angle=Z,this.penumbra=K,this.decay=Y,this.map=null,this.shadow=new TK}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var RZ=new X8,g6=new A,XQ=new A;class SK extends I7{constructor(){super(new B8(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new Z0(4,2),this._viewportCount=6,this._viewports=[new K8(2,1,1,1),new K8(0,1,1,1),new K8(3,1,1,1),new K8(1,1,1,1),new K8(3,0,1,1),new K8(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(J,Q=0){let $=this.camera,Z=this.matrix,K=J.distance||$.far;if(K!==$.far)$.far=K,$.updateProjectionMatrix();g6.setFromMatrixPosition(J.matrixWorld),$.position.copy(g6),XQ.copy($.position),XQ.add(this._cubeDirections[Q]),$.up.copy(this._cubeUps[Q]),$.lookAt(XQ),$.updateMatrixWorld(),Z.makeTranslation(-g6.x,-g6.y,-g6.z),RZ.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(RZ)}}class o9 extends P6{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new SK}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class w7 extends G7{constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,Y=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=Y,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,Y){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,Y=$+J,W=Z+Q,X=Z-Q;if(this.view!==null&&this.view.enabled){let H=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=H*this.view.offsetX,Y=K+H*this.view.width,W-=U*this.view.offsetY,X=W-U*this.view.height}this.projectionMatrix.makeOrthographic(K,Y,W,X,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class jK extends I7{constructor(){super(new w7(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class GJ extends P6{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(F8.DEFAULT_UP),this.updateMatrix(),this.target=new F8,this.shadow=new jK}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class L$ extends B8{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}var z$="\\[\\]\\.:\\/",dW=new RegExp("["+z$+"]","g"),B$="[^"+z$+"]",lW="[^"+z$.replace("\\.","")+"]",uW=/((?:WC+[\/:])*)/.source.replace("WC",B$),cW=/(WCOD+)?/.source.replace("WCOD",lW),sW=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",B$),nW=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",B$),iW=new RegExp("^"+uW+cW+sW+nW+"$"),oW=["material","materials","bones","map"];class yK{constructor(J,Q,$){let Z=$||Z8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class Z8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||Z8.parseTrackName(Q),this.node=Z8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new Z8(J,Q,$);else return new Z8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(dW,"")}static parseTrackName(J){let Q=iW.exec(J);if(Q===null)throw new Error("PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(oW.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let Y=0;Y<K.length;Y++){let W=K[Y];if(W.name===Q||W.uuid===Q)return W;let X=$(W.children);if(X)return X}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=Z8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if($){let H=Q.objectIndex;switch($){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===H){H=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(H!==void 0){if(J[H]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[H]}}let Y=J[Z];if(Y===void 0){let H=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+H+"."+Z+" but it wasn't found.",J);return}let W=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)W=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)W=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}X=this.BindingType.ArrayElement,this.resolvedProperty=Y,this.propertyIndex=K}else if(Y.fromArray!==void 0&&Y.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=Y;else if(Array.isArray(Y))X=this.BindingType.EntireArray,this.resolvedProperty=Y;else this.propertyName=Z;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][W]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Z8.Composite=yK;Z8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Z8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Z8.prototype.GetterByBindingType=[Z8.prototype._getValue_direct,Z8.prototype._getValue_array,Z8.prototype._getValue_arrayElement,Z8.prototype._getValue_toArray];Z8.prototype.SetterByBindingTypeAndVersioning=[[Z8.prototype._setValue_direct,Z8.prototype._setValue_direct_setNeedsUpdate,Z8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Z8.prototype._setValue_array,Z8.prototype._setValue_array_setNeedsUpdate,Z8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Z8.prototype._setValue_arrayElement,Z8.prototype._setValue_arrayElement_setNeedsUpdate,Z8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Z8.prototype._setValue_fromArray,Z8.prototype._setValue_fromArray_setNeedsUpdate,Z8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iN=new Float32Array(1);class DJ{constructor(J=1,Q=0,$=0){return this.radius=J,this.phi=Q,this.theta=$,this}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=u0(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(u0(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class C7 extends F9{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function I$(J,Q,$,Z){let K=aW(Z);switch($){case 1021:return J*Q;case 1024:return J*Q;case 1025:return J*Q*2;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function aW(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));if(typeof window!=="undefined")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="172";function ZY(){let J=null,Q=!1,$=null,Z=null;function K(Y,W){$(Y,W),Z=J.requestAnimationFrame(K)}return{start:function(){if(Q===!0)return;if($===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){J.cancelAnimationFrame(Z),Q=!1},setAnimationLoop:function(Y){$=Y},setContext:function(Y){J=Y}}}function rW(J){let Q=new WeakMap;function $(X,H){let{array:U,usage:N}=X,q=U.byteLength,G=J.createBuffer();J.bindBuffer(H,G),J.bufferData(H,U,N),X.onUploadCallback();let D;if(U instanceof Float32Array)D=J.FLOAT;else if(U instanceof Uint16Array)if(X.isFloat16BufferAttribute)D=J.HALF_FLOAT;else D=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)D=J.SHORT;else if(U instanceof Uint32Array)D=J.UNSIGNED_INT;else if(U instanceof Int32Array)D=J.INT;else if(U instanceof Int8Array)D=J.BYTE;else if(U instanceof Uint8Array)D=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)D=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:G,type:D,bytesPerElement:U.BYTES_PER_ELEMENT,version:X.version,size:q}}function Z(X,H,U){let{array:N,updateRanges:q}=H;if(J.bindBuffer(U,X),q.length===0)J.bufferSubData(U,0,N);else{q.sort((D,F)=>D.start-F.start);let G=0;for(let D=1;D<q.length;D++){let F=q[G],R=q[D];if(R.start<=F.start+F.count+1)F.count=Math.max(F.count,R.start+R.count-F.start);else++G,q[G]=R}q.length=G+1;for(let D=0,F=q.length;D<F;D++){let R=q[D];J.bufferSubData(U,R.start*N.BYTES_PER_ELEMENT,N,R.start,R.count)}H.clearUpdateRanges()}H.onUploadCallback()}function K(X){if(X.isInterleavedBufferAttribute)X=X.data;return Q.get(X)}function Y(X){if(X.isInterleavedBufferAttribute)X=X.data;let H=Q.get(X);if(H)J.deleteBuffer(H.buffer),Q.delete(X)}function W(X,H){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let N=Q.get(X);if(!N||N.version<X.version)Q.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let U=Q.get(X);if(U===void 0)Q.set(X,$(X,H));else if(U.version<X.version){if(U.size!==X.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(U.buffer,X,H),U.version=X.version}}return{get:K,remove:Y,update:W}}var tW=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eW=`#ifdef USE_ALPHAHASH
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
#endif`,JX=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,QX=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$X=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ZX=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,KX=`#ifdef USE_AOMAP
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
#endif`,YX=`#ifdef USE_AOMAP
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
#endif`,XX=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,UX=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,HX=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,NX=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qX=`#ifdef USE_IRIDESCENCE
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
#endif`,EX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,OX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,FX=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,RX=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,MX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,VX=`#if defined( USE_COLOR_ALPHA )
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
#endif`,LX=`#define PI 3.141592653589793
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
} // validated`,zX=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,BX=`vec3 transformedNormal = objectNormal;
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
#endif`,IX=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_X=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wX=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,CX=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,AX="gl_FragColor = linearToOutputTexel( gl_FragColor );",PX=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,TX=`#ifdef USE_ENVMAP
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
#endif`,SX=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jX=`#ifdef USE_ENVMAP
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
#endif`,yX=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fX=`#ifdef USE_ENVMAP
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
#endif`,vX=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bX=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hX=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xX=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gX=`#ifdef USE_GRADIENTMAP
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
}`,pX=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mX=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lX=`uniform bool receiveShadow;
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
#endif`,uX=`#ifdef USE_ENVMAP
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
#endif`,cX=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nX=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oX=`PhysicalMaterial material;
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
#endif`,aX=`struct PhysicalMaterial {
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
}`,rX=`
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
#endif`,tX=`#if defined( RE_IndirectDiffuse )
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
#endif`,eX=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,JU=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,QU=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$U=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZU=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,KU=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,YU=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,WU=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,XU=`#if defined( USE_POINTS_UV )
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
#endif`,UU=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,HU=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,NU=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qU=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,GU=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DU=`#ifdef USE_MORPHTARGETS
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
#endif`,EU=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OU=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,FU=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,RU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kU=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,VU=`#ifdef USE_NORMALMAP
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
#endif`,LU=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zU=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,BU=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,IU=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_U=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wU=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,CU=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,AU=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PU=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,TU=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,SU=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jU=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vU=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bU=`float getShadowMask() {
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
}`,hU=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xU=`#ifdef USE_SKINNING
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
#endif`,gU=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pU=`#ifdef USE_SKINNING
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
#endif`,mU=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dU=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lU=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uU=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cU=`#ifdef USE_TRANSMISSION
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
#endif`,sU=`#ifdef USE_TRANSMISSION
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
#endif`,nU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aU=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rU=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tU=`uniform sampler2D t2D;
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
}`,eU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JH=`#ifdef ENVMAP_TYPE_CUBE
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
}`,QH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$H=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZH=`#include <common>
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
}`,KH=`#if DEPTH_PACKING == 3200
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
}`,YH=`#define DISTANCE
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
}`,WH=`#define DISTANCE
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
}`,XH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,UH=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HH=`uniform float scale;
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
}`,NH=`uniform vec3 diffuse;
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
}`,qH=`#include <common>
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
}`,GH=`uniform vec3 diffuse;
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
}`,DH=`#define LAMBERT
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
}`,EH=`#define LAMBERT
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
}`,OH=`#define MATCAP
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
}`,FH=`#define MATCAP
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
}`,RH=`#define NORMAL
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
}`,MH=`#define NORMAL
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
}`,kH=`#define PHONG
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
}`,VH=`#define PHONG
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
}`,LH=`#define STANDARD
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
}`,zH=`#define STANDARD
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
}`,BH=`#define TOON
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
}`,IH=`#define TOON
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
}`,_H=`uniform float size;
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
}`,wH=`uniform vec3 diffuse;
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
}`,CH=`#include <common>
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
}`,AH=`uniform vec3 color;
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
}`,PH=`uniform float rotation;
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
}`,TH=`uniform vec3 diffuse;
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
}`,c0={alphahash_fragment:tW,alphahash_pars_fragment:eW,alphamap_fragment:JX,alphamap_pars_fragment:QX,alphatest_fragment:$X,alphatest_pars_fragment:ZX,aomap_fragment:KX,aomap_pars_fragment:YX,batching_pars_vertex:WX,batching_vertex:XX,begin_vertex:UX,beginnormal_vertex:HX,bsdfs:NX,iridescence_fragment:qX,bumpmap_pars_fragment:GX,clipping_planes_fragment:DX,clipping_planes_pars_fragment:EX,clipping_planes_pars_vertex:OX,clipping_planes_vertex:FX,color_fragment:RX,color_pars_fragment:MX,color_pars_vertex:kX,color_vertex:VX,common:LX,cube_uv_reflection_fragment:zX,defaultnormal_vertex:BX,displacementmap_pars_vertex:IX,displacementmap_vertex:_X,emissivemap_fragment:wX,emissivemap_pars_fragment:CX,colorspace_fragment:AX,colorspace_pars_fragment:PX,envmap_fragment:TX,envmap_common_pars_fragment:SX,envmap_pars_fragment:jX,envmap_pars_vertex:yX,envmap_physical_pars_fragment:uX,envmap_vertex:fX,fog_vertex:vX,fog_pars_vertex:bX,fog_fragment:hX,fog_pars_fragment:xX,gradientmap_pars_fragment:gX,lightmap_pars_fragment:pX,lights_lambert_fragment:mX,lights_lambert_pars_fragment:dX,lights_pars_begin:lX,lights_toon_fragment:cX,lights_toon_pars_fragment:sX,lights_phong_fragment:nX,lights_phong_pars_fragment:iX,lights_physical_fragment:oX,lights_physical_pars_fragment:aX,lights_fragment_begin:rX,lights_fragment_maps:tX,lights_fragment_end:eX,logdepthbuf_fragment:JU,logdepthbuf_pars_fragment:QU,logdepthbuf_pars_vertex:$U,logdepthbuf_vertex:ZU,map_fragment:KU,map_pars_fragment:YU,map_particle_fragment:WU,map_particle_pars_fragment:XU,metalnessmap_fragment:UU,metalnessmap_pars_fragment:HU,morphinstance_vertex:NU,morphcolor_vertex:qU,morphnormal_vertex:GU,morphtarget_pars_vertex:DU,morphtarget_vertex:EU,normal_fragment_begin:OU,normal_fragment_maps:FU,normal_pars_fragment:RU,normal_pars_vertex:MU,normal_vertex:kU,normalmap_pars_fragment:VU,clearcoat_normal_fragment_begin:LU,clearcoat_normal_fragment_maps:zU,clearcoat_pars_fragment:BU,iridescence_pars_fragment:IU,opaque_fragment:_U,packing:wU,premultiplied_alpha_fragment:CU,project_vertex:AU,dithering_fragment:PU,dithering_pars_fragment:TU,roughnessmap_fragment:SU,roughnessmap_pars_fragment:jU,shadowmap_pars_fragment:yU,shadowmap_pars_vertex:fU,shadowmap_vertex:vU,shadowmask_pars_fragment:bU,skinbase_vertex:hU,skinning_pars_vertex:xU,skinning_vertex:gU,skinnormal_vertex:pU,specularmap_fragment:mU,specularmap_pars_fragment:dU,tonemapping_fragment:lU,tonemapping_pars_fragment:uU,transmission_fragment:cU,transmission_pars_fragment:sU,uv_pars_fragment:nU,uv_pars_vertex:iU,uv_vertex:oU,worldpos_vertex:aU,background_vert:rU,background_frag:tU,backgroundCube_vert:eU,backgroundCube_frag:JH,cube_vert:QH,cube_frag:$H,depth_vert:ZH,depth_frag:KH,distanceRGBA_vert:YH,distanceRGBA_frag:WH,equirect_vert:XH,equirect_frag:UH,linedashed_vert:HH,linedashed_frag:NH,meshbasic_vert:qH,meshbasic_frag:GH,meshlambert_vert:DH,meshlambert_frag:EH,meshmatcap_vert:OH,meshmatcap_frag:FH,meshnormal_vert:RH,meshnormal_frag:MH,meshphong_vert:kH,meshphong_frag:VH,meshphysical_vert:LH,meshphysical_frag:zH,meshtoon_vert:BH,meshtoon_frag:IH,points_vert:_H,points_frag:wH,shadow_vert:CH,shadow_frag:AH,sprite_vert:PH,sprite_frag:TH},q0={common:{diffuse:{value:new i0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new m0},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new m0}},envmap:{envMap:{value:null},envMapRotation:{value:new m0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new m0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new m0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new m0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new m0},normalScale:{value:new Z0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new m0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new m0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new m0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new m0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new i0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new i0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0},uvTransform:{value:new m0}},sprite:{diffuse:{value:new i0(16777215)},opacity:{value:1},center:{value:new Z0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new m0},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0}}},W9={basic:{uniforms:A8([q0.common,q0.specularmap,q0.envmap,q0.aomap,q0.lightmap,q0.fog]),vertexShader:c0.meshbasic_vert,fragmentShader:c0.meshbasic_frag},lambert:{uniforms:A8([q0.common,q0.specularmap,q0.envmap,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.fog,q0.lights,{emissive:{value:new i0(0)}}]),vertexShader:c0.meshlambert_vert,fragmentShader:c0.meshlambert_frag},phong:{uniforms:A8([q0.common,q0.specularmap,q0.envmap,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.fog,q0.lights,{emissive:{value:new i0(0)},specular:{value:new i0(1118481)},shininess:{value:30}}]),vertexShader:c0.meshphong_vert,fragmentShader:c0.meshphong_frag},standard:{uniforms:A8([q0.common,q0.envmap,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.roughnessmap,q0.metalnessmap,q0.fog,q0.lights,{emissive:{value:new i0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag},toon:{uniforms:A8([q0.common,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.gradientmap,q0.fog,q0.lights,{emissive:{value:new i0(0)}}]),vertexShader:c0.meshtoon_vert,fragmentShader:c0.meshtoon_frag},matcap:{uniforms:A8([q0.common,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.fog,{matcap:{value:null}}]),vertexShader:c0.meshmatcap_vert,fragmentShader:c0.meshmatcap_frag},points:{uniforms:A8([q0.points,q0.fog]),vertexShader:c0.points_vert,fragmentShader:c0.points_frag},dashed:{uniforms:A8([q0.common,q0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:c0.linedashed_vert,fragmentShader:c0.linedashed_frag},depth:{uniforms:A8([q0.common,q0.displacementmap]),vertexShader:c0.depth_vert,fragmentShader:c0.depth_frag},normal:{uniforms:A8([q0.common,q0.bumpmap,q0.normalmap,q0.displacementmap,{opacity:{value:1}}]),vertexShader:c0.meshnormal_vert,fragmentShader:c0.meshnormal_frag},sprite:{uniforms:A8([q0.sprite,q0.fog]),vertexShader:c0.sprite_vert,fragmentShader:c0.sprite_frag},background:{uniforms:{uvTransform:{value:new m0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:c0.background_vert,fragmentShader:c0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new m0}},vertexShader:c0.backgroundCube_vert,fragmentShader:c0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:c0.cube_vert,fragmentShader:c0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:c0.equirect_vert,fragmentShader:c0.equirect_frag},distanceRGBA:{uniforms:A8([q0.common,q0.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:c0.distanceRGBA_vert,fragmentShader:c0.distanceRGBA_frag},shadow:{uniforms:A8([q0.lights,q0.fog,{color:{value:new i0(0)},opacity:{value:1}}]),vertexShader:c0.shadow_vert,fragmentShader:c0.shadow_frag}};W9.physical={uniforms:A8([W9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new m0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new m0},clearcoatNormalScale:{value:new Z0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new m0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new m0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new m0},sheen:{value:0},sheenColor:{value:new i0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new m0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new m0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new m0},transmissionSamplerSize:{value:new Z0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new m0},attenuationDistance:{value:0},attenuationColor:{value:new i0(0)},specularColor:{value:new i0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new m0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new m0},anisotropyVector:{value:new Z0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new m0}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag};var A7={r:0,b:0,g:0},a9=new t8,SH=new X8;function jH(J,Q,$,Z,K,Y,W){let X=new i0(0),H=Y===!0?0:1,U,N,q=null,G=0,D=null;function F(M){let I=M.isScene===!0?M.background:null;if(I&&I.isTexture)I=(M.backgroundBlurriness>0?$:Q).get(I);return I}function R(M){let I=!1,S=F(M);if(S===null)O(X,H);else if(S&&S.isColor)O(S,1),I=!0;let _=J.xr.getEnvironmentBlendMode();if(_==="additive")Z.buffers.color.setClear(0,0,0,1,W);else if(_==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,W);if(J.autoClear||I)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function E(M,I){let S=F(I);if(S&&(S.isCubeTexture||S.mapping===a6)){if(N===void 0)N=new K0(new y0(1,1,1),new K9({name:"BackgroundCubeMaterial",uniforms:s9(W9.backgroundCube.uniforms),vertexShader:W9.backgroundCube.vertexShader,fragmentShader:W9.backgroundCube.fragmentShader,side:S8,depthTest:!1,depthWrite:!1,fog:!1})),N.geometry.deleteAttribute("normal"),N.geometry.deleteAttribute("uv"),N.onBeforeRender=function(_,C,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(N.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(N);if(a9.copy(I.backgroundRotation),a9.x*=-1,a9.y*=-1,a9.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1)a9.y*=-1,a9.z*=-1;if(N.material.uniforms.envMap.value=S,N.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,N.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,N.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,N.material.uniforms.backgroundRotation.value.setFromMatrix4(SH.makeRotationFromEuler(a9)),N.material.toneMapped=a0.getTransfer(S.colorSpace)!==W8,q!==S||G!==S.version||D!==J.toneMapping)N.material.needsUpdate=!0,q=S,G=S.version,D=J.toneMapping;N.layers.enableAll(),M.unshift(N,N.geometry,N.material,0,0,null)}else if(S&&S.isTexture){if(U===void 0)U=new K0(new x8(2,2),new K9({name:"BackgroundMaterial",uniforms:s9(W9.background.uniforms),vertexShader:W9.background.vertexShader,fragmentShader:W9.background.fragmentShader,side:F6,depthTest:!1,depthWrite:!1,fog:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(U);if(U.material.uniforms.t2D.value=S,U.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,U.material.toneMapped=a0.getTransfer(S.colorSpace)!==W8,S.matrixAutoUpdate===!0)S.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(S.matrix),q!==S||G!==S.version||D!==J.toneMapping)U.material.needsUpdate=!0,q=S,G=S.version,D=J.toneMapping;U.layers.enableAll(),M.unshift(U,U.geometry,U.material,0,0,null)}}function O(M,I){M.getRGB(A7,$$(J)),Z.buffers.color.setClear(A7.r,A7.g,A7.b,I,W)}function B(){if(N!==void 0)N.geometry.dispose(),N.material.dispose();if(U!==void 0)U.geometry.dispose(),U.material.dispose()}return{getClearColor:function(){return X},setClearColor:function(M,I=1){X.set(M),H=I,O(X,H)},getClearAlpha:function(){return H},setClearAlpha:function(M){H=M,O(X,H)},render:R,addToRenderList:E,dispose:B}}function yH(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=G(null),Y=K,W=!1;function X(L,T,h,g,d){let u=!1,l=q(g,h,T);if(Y!==l)Y=l,U(Y.object);if(u=D(L,g,h,d),u)F(L,g,h,d);if(d!==null)Q.update(d,J.ELEMENT_ARRAY_BUFFER);if(u||W){if(W=!1,I(L,T,h,g),d!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(d).buffer)}}function H(){return J.createVertexArray()}function U(L){return J.bindVertexArray(L)}function N(L){return J.deleteVertexArray(L)}function q(L,T,h){let g=h.wireframe===!0,d=Z[L.id];if(d===void 0)d={},Z[L.id]=d;let u=d[T.id];if(u===void 0)u={},d[T.id]=u;let l=u[g];if(l===void 0)l=G(H()),u[g]=l;return l}function G(L){let T=[],h=[],g=[];for(let d=0;d<$;d++)T[d]=0,h[d]=0,g[d]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:h,attributeDivisors:g,object:L,attributes:{},index:null}}function D(L,T,h,g){let d=Y.attributes,u=T.attributes,l=0,r=h.getAttributes();for(let j in r)if(r[j].location>=0){let Q0=d[j],w0=u[j];if(w0===void 0){if(j==="instanceMatrix"&&L.instanceMatrix)w0=L.instanceMatrix;if(j==="instanceColor"&&L.instanceColor)w0=L.instanceColor}if(Q0===void 0)return!0;if(Q0.attribute!==w0)return!0;if(w0&&Q0.data!==w0.data)return!0;l++}if(Y.attributesNum!==l)return!0;if(Y.index!==g)return!0;return!1}function F(L,T,h,g){let d={},u=T.attributes,l=0,r=h.getAttributes();for(let j in r)if(r[j].location>=0){let Q0=u[j];if(Q0===void 0){if(j==="instanceMatrix"&&L.instanceMatrix)Q0=L.instanceMatrix;if(j==="instanceColor"&&L.instanceColor)Q0=L.instanceColor}let w0={};if(w0.attribute=Q0,Q0&&Q0.data)w0.data=Q0.data;d[j]=w0,l++}Y.attributes=d,Y.attributesNum=l,Y.index=g}function R(){let L=Y.newAttributes;for(let T=0,h=L.length;T<h;T++)L[T]=0}function E(L){O(L,0)}function O(L,T){let{newAttributes:h,enabledAttributes:g,attributeDivisors:d}=Y;if(h[L]=1,g[L]===0)J.enableVertexAttribArray(L),g[L]=1;if(d[L]!==T)J.vertexAttribDivisor(L,T),d[L]=T}function B(){let{newAttributes:L,enabledAttributes:T}=Y;for(let h=0,g=T.length;h<g;h++)if(T[h]!==L[h])J.disableVertexAttribArray(h),T[h]=0}function M(L,T,h,g,d,u,l){if(l===!0)J.vertexAttribIPointer(L,T,h,d,u);else J.vertexAttribPointer(L,T,h,g,d,u)}function I(L,T,h,g){R();let d=g.attributes,u=h.getAttributes(),l=T.defaultAttributeValues;for(let r in u){let j=u[r];if(j.location>=0){let e=d[r];if(e===void 0){if(r==="instanceMatrix"&&L.instanceMatrix)e=L.instanceMatrix;if(r==="instanceColor"&&L.instanceColor)e=L.instanceColor}if(e!==void 0){let{normalized:Q0,itemSize:w0}=e,f0=Q.get(e);if(f0===void 0)continue;let{buffer:s,type:W0,bytesPerElement:L0}=f0,R0=W0===J.INT||W0===J.UNSIGNED_INT||e.gpuType===OQ;if(e.isInterleavedBufferAttribute){let U0=e.data,k0=U0.stride,x0=e.offset;if(U0.isInstancedInterleavedBuffer){for(let P0=0;P0<j.locationSize;P0++)O(j.location+P0,U0.meshPerAttribute);if(L.isInstancedMesh!==!0&&g._maxInstanceCount===void 0)g._maxInstanceCount=U0.meshPerAttribute*U0.count}else for(let P0=0;P0<j.locationSize;P0++)E(j.location+P0);J.bindBuffer(J.ARRAY_BUFFER,s);for(let P0=0;P0<j.locationSize;P0++)M(j.location+P0,w0/j.locationSize,W0,Q0,k0*L0,(x0+w0/j.locationSize*P0)*L0,R0)}else{if(e.isInstancedBufferAttribute){for(let U0=0;U0<j.locationSize;U0++)O(j.location+U0,e.meshPerAttribute);if(L.isInstancedMesh!==!0&&g._maxInstanceCount===void 0)g._maxInstanceCount=e.meshPerAttribute*e.count}else for(let U0=0;U0<j.locationSize;U0++)E(j.location+U0);J.bindBuffer(J.ARRAY_BUFFER,s);for(let U0=0;U0<j.locationSize;U0++)M(j.location+U0,w0/j.locationSize,W0,Q0,w0*L0,w0/j.locationSize*U0*L0,R0)}}else if(l!==void 0){let Q0=l[r];if(Q0!==void 0)switch(Q0.length){case 2:J.vertexAttrib2fv(j.location,Q0);break;case 3:J.vertexAttrib3fv(j.location,Q0);break;case 4:J.vertexAttrib4fv(j.location,Q0);break;default:J.vertexAttrib1fv(j.location,Q0)}}}}B()}function S(){v();for(let L in Z){let T=Z[L];for(let h in T){let g=T[h];for(let d in g)N(g[d].object),delete g[d];delete T[h]}delete Z[L]}}function _(L){if(Z[L.id]===void 0)return;let T=Z[L.id];for(let h in T){let g=T[h];for(let d in g)N(g[d].object),delete g[d];delete T[h]}delete Z[L.id]}function C(L){for(let T in Z){let h=Z[T];if(h[L.id]===void 0)continue;let g=h[L.id];for(let d in g)N(g[d].object),delete g[d];delete h[L.id]}}function v(){if(k(),W=!0,Y===K)return;Y=K,U(Y.object)}function k(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:X,reset:v,resetDefaultState:k,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfProgram:C,initAttributes:R,enableAttribute:E,disableUnusedAttributes:B}}function fH(J,Q,$){let Z;function K(U){Z=U}function Y(U,N){J.drawArrays(Z,U,N),$.update(N,Z,1)}function W(U,N,q){if(q===0)return;J.drawArraysInstanced(Z,U,N,q),$.update(N,Z,q)}function X(U,N,q){if(q===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,U,0,N,0,q);let D=0;for(let F=0;F<q;F++)D+=N[F];$.update(D,Z,1)}function H(U,N,q,G){if(q===0)return;let D=Q.get("WEBGL_multi_draw");if(D===null)for(let F=0;F<U.length;F++)W(U[F],N[F],G[F]);else{D.multiDrawArraysInstancedWEBGL(Z,U,0,N,0,G,0,q);let F=0;for(let R=0;R<q;R++)F+=N[R]*G[R];$.update(F,Z,1)}}this.setMode=K,this.render=Y,this.renderInstances=W,this.renderMultiDraw=X,this.renderMultiDrawInstances=H}function vH(J,Q,$,Z){let K;function Y(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let C=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function W(C){if(C!==Z9&&Z.convert(C)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(C){let v=C===JJ&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(C!==A9&&Z.convert(C)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==P9&&!v)return!1;return!0}function H(C){if(C==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";C="mediump"}if(C==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",N=H(U);if(N!==U)console.warn("THREE.WebGLRenderer:",U,"not supported, using",N,"instead."),U=N;let q=$.logarithmicDepthBuffer===!0,G=$.reverseDepthBuffer===!0&&Q.has("EXT_clip_control"),D=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),F=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_TEXTURE_SIZE),E=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),O=J.getParameter(J.MAX_VERTEX_ATTRIBS),B=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),M=J.getParameter(J.MAX_VARYING_VECTORS),I=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),S=F>0,_=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Y,getMaxPrecision:H,textureFormatReadable:W,textureTypeReadable:X,precision:U,logarithmicDepthBuffer:q,reverseDepthBuffer:G,maxTextures:D,maxVertexTextures:F,maxTextureSize:R,maxCubemapSize:E,maxAttributes:O,maxVertexUniforms:B,maxVaryings:M,maxFragmentUniforms:I,vertexTextures:S,maxSamples:_}}function bH(J){let Q=this,$=null,Z=0,K=!1,Y=!1,W=new r8,X=new m0,H={value:null,needsUpdate:!1};this.uniform=H,this.numPlanes=0,this.numIntersection=0,this.init=function(q,G){let D=q.length!==0||G||Z!==0||K;return K=G,Z=q.length,D},this.beginShadows=function(){Y=!0,N(null)},this.endShadows=function(){Y=!1},this.setGlobalState=function(q,G){$=N(q,G,0)},this.setState=function(q,G,D){let{clippingPlanes:F,clipIntersection:R,clipShadows:E}=q,O=J.get(q);if(!K||F===null||F.length===0||Y&&!E)if(Y)N(null);else U();else{let B=Y?0:Z,M=B*4,I=O.clippingState||null;H.value=I,I=N(F,G,M,D);for(let S=0;S!==M;++S)I[S]=$[S];O.clippingState=I,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=B}};function U(){if(H.value!==$)H.value=$,H.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function N(q,G,D,F){let R=q!==null?q.length:0,E=null;if(R!==0){if(E=H.value,F!==!0||E===null){let O=D+R*4,B=G.matrixWorldInverse;if(X.getNormalMatrix(B),E===null||E.length<O)E=new Float32Array(O);for(let M=0,I=D;M!==R;++M,I+=4)W.copy(q[M]).applyMatrix4(B,X),W.normal.toArray(E,I),E[I+3]=W.constant}H.value=E,H.needsUpdate=!0}return Q.numPlanes=R,Q.numIntersection=0,E}}function hH(J){let Q=new WeakMap;function $(W,X){if(X===tJ)W.mapping=M6;else if(X===eJ)W.mapping=g9;return W}function Z(W){if(W&&W.isTexture){let X=W.mapping;if(X===tJ||X===eJ)if(Q.has(W)){let H=Q.get(W).texture;return $(H,W.mapping)}else{let H=W.image;if(H&&H.height>0){let U=new K$(H.height);return U.fromEquirectangularTexture(J,W),Q.set(W,U),W.addEventListener("dispose",K),$(U.texture,W.mapping)}else return null}}return W}function K(W){let X=W.target;X.removeEventListener("dispose",K);let H=Q.get(X);if(H!==void 0)Q.delete(X),H.dispose()}function Y(){Q=new WeakMap}return{get:Z,dispose:Y}}var S6=4,fK=[0.125,0.215,0.35,0.446,0.526,0.582],e9=20,_$=new w7,vK=new i0,w$=null,C$=0,A$=0,P$=!1,t9=(1+Math.sqrt(5))/2,T6=1/t9,bK=[new A(-t9,T6,0),new A(t9,T6,0),new A(-T6,0,t9),new A(T6,0,t9),new A(0,t9,-T6),new A(0,t9,T6),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class FJ{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,$=0.1,Z=100){w$=this._renderer.getRenderTarget(),C$=this._renderer.getActiveCubeFace(),A$=this._renderer.getActiveMipmapLevel(),P$=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let K=this._allocateTargets();if(K.depthBuffer=!0,this._sceneToCubeUV(J,$,Z,K),Q>0)this._blur(K,0,0,Q);return this._applyPMREM(K),this._cleanup(K),K}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=gK(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=xK(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(w$,C$,A$),this._renderer.xr.enabled=P$,J.scissorTest=!1,P7(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===M6||J.mapping===g9)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);w$=this._renderer.getRenderTarget(),C$=this._renderer.getActiveCubeFace(),A$=this._renderer.getActiveMipmapLevel(),P$=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:p9,minFilter:p9,generateMipmaps:!1,type:JJ,format:Z9,colorSpace:$J,depthBuffer:!1},Z=hK(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=hK(J,Q,$);let{_lodMax:K}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xH(K)),this._blurMaterial=gH(K,J,Q)}return Z}_compileMaterial(J){let Q=new K0(this._lodPlanes[0],J);this._renderer.compile(Q,_$)}_sceneToCubeUV(J,Q,$,Z){let W=new B8(90,1,Q,$),X=[1,-1,1,1,1,1],H=[1,1,1,-1,-1,-1],U=this._renderer,N=U.autoClear,q=U.toneMapping;U.getClearColor(vK),U.toneMapping=O9,U.autoClear=!1;let G=new I6({name:"PMREM.Background",side:S8,depthWrite:!1,depthTest:!1}),D=new K0(new y0,G),F=!1,R=J.background;if(R){if(R.isColor)G.color.copy(R),J.background=null,F=!0}else G.color.copy(vK),F=!0;for(let E=0;E<6;E++){let O=E%3;if(O===0)W.up.set(0,X[E],0),W.lookAt(H[E],0,0);else if(O===1)W.up.set(0,0,X[E]),W.lookAt(0,H[E],0);else W.up.set(0,X[E],0),W.lookAt(0,0,H[E]);let B=this._cubeSize;if(P7(Z,O*B,E>2?B:0,B,B),U.setRenderTarget(Z),F)U.render(D,W);U.render(J,W)}D.geometry.dispose(),D.material.dispose(),U.toneMapping=q,U.autoClear=N,J.background=R}_textureToCubeUV(J,Q){let $=this._renderer,Z=J.mapping===M6||J.mapping===g9;if(Z){if(this._cubemapMaterial===null)this._cubemapMaterial=gK();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=xK();let K=Z?this._cubemapMaterial:this._equirectMaterial,Y=new K0(this._lodPlanes[0],K),W=K.uniforms;W.envMap.value=J;let X=this._cubeSize;P7(Q,0,0,3*X,2*X),$.setRenderTarget(Q),$.render(Y,_$)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let Z=this._lodPlanes.length;for(let K=1;K<Z;K++){let Y=Math.sqrt(this._sigmas[K]*this._sigmas[K]-this._sigmas[K-1]*this._sigmas[K-1]),W=bK[(Z-K-1)%bK.length];this._blur(J,K-1,K,Y,W)}Q.autoClear=$}_blur(J,Q,$,Z,K){let Y=this._pingPongRenderTarget;this._halfBlur(J,Y,Q,$,Z,"latitudinal",K),this._halfBlur(Y,J,$,$,Z,"longitudinal",K)}_halfBlur(J,Q,$,Z,K,Y,W){let X=this._renderer,H=this._blurMaterial;if(Y!=="latitudinal"&&Y!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let U=3,N=new K0(this._lodPlanes[Z],H),q=H.uniforms,G=this._sizeLods[$]-1,D=isFinite(K)?Math.PI/(2*G):2*Math.PI/(2*e9-1),F=K/D,R=isFinite(K)?1+Math.floor(U*F):e9;if(R>e9)console.warn(`sigmaRadians, ${K}, is too large and will clip, as it requested ${R} samples when the maximum is set to ${e9}`);let E=[],O=0;for(let _=0;_<e9;++_){let C=_/F,v=Math.exp(-C*C/2);if(E.push(v),_===0)O+=v;else if(_<R)O+=2*v}for(let _=0;_<E.length;_++)E[_]=E[_]/O;if(q.envMap.value=J.texture,q.samples.value=R,q.weights.value=E,q.latitudinal.value=Y==="latitudinal",W)q.poleAxis.value=W;let{_lodMax:B}=this;q.dTheta.value=D,q.mipInt.value=B-$;let M=this._sizeLods[Z],I=3*M*(Z>B-S6?Z-B+S6:0),S=4*(this._cubeSize-M);P7(Q,I,S,3*M,2*M),X.setRenderTarget(Q),X.render(N,_$)}}function xH(J){let Q=[],$=[],Z=[],K=J,Y=J-S6+1+fK.length;for(let W=0;W<Y;W++){let X=Math.pow(2,K);$.push(X);let H=1/X;if(W>J-S6)H=fK[W-J+S6-1];else if(W===0)H=0;Z.push(H);let U=1/(X-2),N=-U,q=1+U,G=[N,N,q,N,q,q,N,N,q,q,N,q],D=6,F=6,R=3,E=2,O=1,B=new Float32Array(R*F*D),M=new Float32Array(E*F*D),I=new Float32Array(O*F*D);for(let _=0;_<D;_++){let C=_%3*2/3-1,v=_>2?0:-1,k=[C,v,0,C+0.6666666666666666,v,0,C+0.6666666666666666,v+1,0,C,v,0,C+0.6666666666666666,v+1,0,C,v+1,0];B.set(k,R*F*_),M.set(G,E*F*_);let L=[_,_,_,_,_,_];I.set(L,O*F*_)}let S=new I8;if(S.setAttribute("position",new u8(B,R)),S.setAttribute("uv",new u8(M,E)),S.setAttribute("faceIndex",new u8(I,O)),Q.push(S),K>S6)K--}return{lodPlanes:Q,sizeLods:$,sigmas:Z}}function hK(J,Q,$){let Z=new R9(J,Q,$);return Z.texture.mapping=a6,Z.texture.name="PMREM.cubeUv",Z.scissorTest=!0,Z}function P7(J,Q,$,Z,K){J.viewport.set(Q,$,Z,K),J.scissor.set(Q,$,Z,K)}function gH(J,Q,$){let Z=new Float32Array(e9),K=new A(0,1,0);return new K9({name:"SphericalGaussianBlur",defines:{n:e9,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Z},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:K}},vertexShader:j$(),fragmentShader:`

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
		`,blending:C9,depthTest:!1,depthWrite:!1})}function xK(){return new K9({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:j$(),fragmentShader:`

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
		`,blending:C9,depthTest:!1,depthWrite:!1})}function gK(){return new K9({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:j$(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:C9,depthTest:!1,depthWrite:!1})}function j$(){return`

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
	`}function pH(J){let Q=new WeakMap,$=null;function Z(X){if(X&&X.isTexture){let H=X.mapping,U=H===tJ||H===eJ,N=H===M6||H===g9;if(U||N){let q=Q.get(X),G=q!==void 0?q.texture.pmremVersion:0;if(X.isRenderTargetTexture&&X.pmremVersion!==G){if($===null)$=new FJ(J);return q=U?$.fromEquirectangular(X,q):$.fromCubemap(X,q),q.texture.pmremVersion=X.pmremVersion,Q.set(X,q),q.texture}else if(q!==void 0)return q.texture;else{let D=X.image;if(U&&D&&D.height>0||N&&D&&K(D)){if($===null)$=new FJ(J);return q=U?$.fromEquirectangular(X):$.fromCubemap(X),q.texture.pmremVersion=X.pmremVersion,Q.set(X,q),X.addEventListener("dispose",Y),q.texture}else return null}}}return X}function K(X){let H=0,U=6;for(let N=0;N<U;N++)if(X[N]!==void 0)H++;return H===U}function Y(X){let H=X.target;H.removeEventListener("dispose",Y);let U=Q.get(H);if(U!==void 0)Q.delete(H),U.dispose()}function W(){if(Q=new WeakMap,$!==null)$.dispose(),$=null}return{get:Z,dispose:W}}function mH(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K;switch(Z){case"WEBGL_depth_texture":K=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":K=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":K=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":K=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:K=J.getExtension(Z)}return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)l9("THREE.WebGLRenderer: "+Z+" extension not supported.");return K}}}function dH(J,Q,$,Z){let K={},Y=new WeakMap;function W(q){let G=q.target;if(G.index!==null)Q.remove(G.index);for(let F in G.attributes)Q.remove(G.attributes[F]);G.removeEventListener("dispose",W),delete K[G.id];let D=Y.get(G);if(D)Q.remove(D),Y.delete(G);if(Z.releaseStatesOfGeometry(G),G.isInstancedBufferGeometry===!0)delete G._maxInstanceCount;$.memory.geometries--}function X(q,G){if(K[G.id]===!0)return G;return G.addEventListener("dispose",W),K[G.id]=!0,$.memory.geometries++,G}function H(q){let G=q.attributes;for(let D in G)Q.update(G[D],J.ARRAY_BUFFER)}function U(q){let G=[],D=q.index,F=q.attributes.position,R=0;if(D!==null){let B=D.array;R=D.version;for(let M=0,I=B.length;M<I;M+=3){let S=B[M+0],_=B[M+1],C=B[M+2];G.push(S,_,_,C,C,S)}}else if(F!==void 0){let B=F.array;R=F.version;for(let M=0,I=B.length/3-1;M<I;M+=3){let S=M+0,_=M+1,C=M+2;G.push(S,_,_,C,C,S)}}else return;let E=new((tQ(G))?q7:N7)(G,1);E.version=R;let O=Y.get(q);if(O)Q.remove(O);Y.set(q,E)}function N(q){let G=Y.get(q);if(G){let D=q.index;if(D!==null){if(G.version<D.version)U(q)}}else U(q);return Y.get(q)}return{get:X,update:H,getWireframeAttribute:N}}function lH(J,Q,$){let Z;function K(G){Z=G}let Y,W;function X(G){Y=G.type,W=G.bytesPerElement}function H(G,D){J.drawElements(Z,D,Y,G*W),$.update(D,Z,1)}function U(G,D,F){if(F===0)return;J.drawElementsInstanced(Z,D,Y,G*W,F),$.update(D,Z,F)}function N(G,D,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,D,0,Y,G,0,F);let E=0;for(let O=0;O<F;O++)E+=D[O];$.update(E,Z,1)}function q(G,D,F,R){if(F===0)return;let E=Q.get("WEBGL_multi_draw");if(E===null)for(let O=0;O<G.length;O++)U(G[O]/W,D[O],R[O]);else{E.multiDrawElementsInstancedWEBGL(Z,D,0,Y,G,0,R,0,F);let O=0;for(let B=0;B<F;B++)O+=D[B]*R[B];$.update(O,Z,1)}}this.setMode=K,this.setIndex=X,this.render=H,this.renderInstances=U,this.renderMultiDraw=N,this.renderMultiDrawInstances=q}function uH(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(Y,W,X){switch($.calls++,W){case J.TRIANGLES:$.triangles+=X*(Y/3);break;case J.LINES:$.lines+=X*(Y/2);break;case J.LINE_STRIP:$.lines+=X*(Y-1);break;case J.LINE_LOOP:$.lines+=X*Y;break;case J.POINTS:$.points+=X*Y;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",W);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function cH(J,Q,$){let Z=new WeakMap,K=new K8;function Y(W,X,H){let U=W.morphTargetInfluences,N=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,q=N!==void 0?N.length:0,G=Z.get(X);if(G===void 0||G.count!==q){let k=function(){C.dispose(),Z.delete(X),X.removeEventListener("dispose",k)};if(G!==void 0)G.texture.dispose();let D=X.morphAttributes.position!==void 0,F=X.morphAttributes.normal!==void 0,R=X.morphAttributes.color!==void 0,E=X.morphAttributes.position||[],O=X.morphAttributes.normal||[],B=X.morphAttributes.color||[],M=0;if(D===!0)M=1;if(F===!0)M=2;if(R===!0)M=3;let I=X.attributes.position.count*M,S=1;if(I>Q.maxTextureSize)S=Math.ceil(I/Q.maxTextureSize),I=Q.maxTextureSize;let _=new Float32Array(I*S*4*q),C=new U7(_,I,S,q);C.type=P9,C.needsUpdate=!0;let v=M*4;for(let L=0;L<q;L++){let T=E[L],h=O[L],g=B[L],d=I*S*4*L;for(let u=0;u<T.count;u++){let l=u*v;if(D===!0)K.fromBufferAttribute(T,u),_[d+l+0]=K.x,_[d+l+1]=K.y,_[d+l+2]=K.z,_[d+l+3]=0;if(F===!0)K.fromBufferAttribute(h,u),_[d+l+4]=K.x,_[d+l+5]=K.y,_[d+l+6]=K.z,_[d+l+7]=0;if(R===!0)K.fromBufferAttribute(g,u),_[d+l+8]=K.x,_[d+l+9]=K.y,_[d+l+10]=K.z,_[d+l+11]=g.itemSize===4?K.w:1}}G={count:q,texture:C,size:new Z0(I,S)},Z.set(X,G),X.addEventListener("dispose",k)}if(W.isInstancedMesh===!0&&W.morphTexture!==null)H.getUniforms().setValue(J,"morphTexture",W.morphTexture,$);else{let D=0;for(let R=0;R<U.length;R++)D+=U[R];let F=X.morphTargetsRelative?1:1-D;H.getUniforms().setValue(J,"morphTargetBaseInfluence",F),H.getUniforms().setValue(J,"morphTargetInfluences",U)}H.getUniforms().setValue(J,"morphTargetsTexture",G.texture,$),H.getUniforms().setValue(J,"morphTargetsTextureSize",G.size)}return{update:Y}}function sH(J,Q,$,Z){let K=new WeakMap;function Y(H){let U=Z.render.frame,N=H.geometry,q=Q.get(H,N);if(K.get(q)!==U)Q.update(q),K.set(q,U);if(H.isInstancedMesh){if(H.hasEventListener("dispose",X)===!1)H.addEventListener("dispose",X);if(K.get(H)!==U){if($.update(H.instanceMatrix,J.ARRAY_BUFFER),H.instanceColor!==null)$.update(H.instanceColor,J.ARRAY_BUFFER);K.set(H,U)}}if(H.isSkinnedMesh){let G=H.skeleton;if(K.get(G)!==U)G.update(),K.set(G,U)}return q}function W(){K=new WeakMap}function X(H){let U=H.target;if(U.removeEventListener("dispose",X),$.remove(U.instanceMatrix),U.instanceColor!==null)$.remove(U.instanceColor)}return{update:Y,dispose:W}}var KY=new C8,pK=new O7(1,1),YY=new U7,WY=new Q$,XY=new D7,mK=[],dK=[],lK=new Float32Array(16),uK=new Float32Array(9),cK=new Float32Array(4);function j6(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,Y=mK[K];if(Y===void 0)Y=new Float32Array(K),mK[K]=Y;if(Q!==0){Z.toArray(Y,0);for(let W=1,X=0;W!==Q;++W)X+=$,J[W].toArray(Y,X)}return Y}function R8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function M8(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function j7(J,Q){let $=dK[Q];if($===void 0)$=new Int32Array(Q),dK[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function nH(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function iH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(R8($,Q))return;J.uniform2fv(this.addr,Q),M8($,Q)}}function oH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(R8($,Q))return;J.uniform3fv(this.addr,Q),M8($,Q)}}function aH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(R8($,Q))return;J.uniform4fv(this.addr,Q),M8($,Q)}}function rH(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(R8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),M8($,Q)}else{if(R8($,Z))return;cK.set(Z),J.uniformMatrix2fv(this.addr,!1,cK),M8($,Z)}}function tH(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(R8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),M8($,Q)}else{if(R8($,Z))return;uK.set(Z),J.uniformMatrix3fv(this.addr,!1,uK),M8($,Z)}}function eH(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(R8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),M8($,Q)}else{if(R8($,Z))return;lK.set(Z),J.uniformMatrix4fv(this.addr,!1,lK),M8($,Z)}}function J1(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function Q1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(R8($,Q))return;J.uniform2iv(this.addr,Q),M8($,Q)}}function $1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(R8($,Q))return;J.uniform3iv(this.addr,Q),M8($,Q)}}function Z1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(R8($,Q))return;J.uniform4iv(this.addr,Q),M8($,Q)}}function K1(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function Y1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(R8($,Q))return;J.uniform2uiv(this.addr,Q),M8($,Q)}}function W1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(R8($,Q))return;J.uniform3uiv(this.addr,Q),M8($,Q)}}function X1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(R8($,Q))return;J.uniform4uiv(this.addr,Q),M8($,Q)}}function U1(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let Y;if(this.type===J.SAMPLER_2D_SHADOW)pK.compareFunction=iQ,Y=pK;else Y=KY;$.setTexture2D(Q||Y,K)}function H1(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||WY,K)}function N1(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTextureCube(Q||XY,K)}function q1(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||YY,K)}function G1(J){switch(J){case 5126:return nH;case 35664:return iH;case 35665:return oH;case 35666:return aH;case 35674:return rH;case 35675:return tH;case 35676:return eH;case 5124:case 35670:return J1;case 35667:case 35671:return Q1;case 35668:case 35672:return $1;case 35669:case 35673:return Z1;case 5125:return K1;case 36294:return Y1;case 36295:return W1;case 36296:return X1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return q1}}function D1(J,Q){J.uniform1fv(this.addr,Q)}function E1(J,Q){let $=j6(Q,this.size,2);J.uniform2fv(this.addr,$)}function O1(J,Q){let $=j6(Q,this.size,3);J.uniform3fv(this.addr,$)}function F1(J,Q){let $=j6(Q,this.size,4);J.uniform4fv(this.addr,$)}function R1(J,Q){let $=j6(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function M1(J,Q){let $=j6(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function k1(J,Q){let $=j6(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function V1(J,Q){J.uniform1iv(this.addr,Q)}function L1(J,Q){J.uniform2iv(this.addr,Q)}function z1(J,Q){J.uniform3iv(this.addr,Q)}function B1(J,Q){J.uniform4iv(this.addr,Q)}function I1(J,Q){J.uniform1uiv(this.addr,Q)}function _1(J,Q){J.uniform2uiv(this.addr,Q)}function w1(J,Q){J.uniform3uiv(this.addr,Q)}function C1(J,Q){J.uniform4uiv(this.addr,Q)}function A1(J,Q,$){let Z=this.cache,K=Q.length,Y=j7($,K);if(!R8(Z,Y))J.uniform1iv(this.addr,Y),M8(Z,Y);for(let W=0;W!==K;++W)$.setTexture2D(Q[W]||KY,Y[W])}function P1(J,Q,$){let Z=this.cache,K=Q.length,Y=j7($,K);if(!R8(Z,Y))J.uniform1iv(this.addr,Y),M8(Z,Y);for(let W=0;W!==K;++W)$.setTexture3D(Q[W]||WY,Y[W])}function T1(J,Q,$){let Z=this.cache,K=Q.length,Y=j7($,K);if(!R8(Z,Y))J.uniform1iv(this.addr,Y),M8(Z,Y);for(let W=0;W!==K;++W)$.setTextureCube(Q[W]||XY,Y[W])}function S1(J,Q,$){let Z=this.cache,K=Q.length,Y=j7($,K);if(!R8(Z,Y))J.uniform1iv(this.addr,Y),M8(Z,Y);for(let W=0;W!==K;++W)$.setTexture2DArray(Q[W]||YY,Y[W])}function j1(J){switch(J){case 5126:return D1;case 35664:return E1;case 35665:return O1;case 35666:return F1;case 35674:return R1;case 35675:return M1;case 35676:return k1;case 5124:case 35670:return V1;case 35667:case 35671:return L1;case 35668:case 35672:return z1;case 35669:case 35673:return B1;case 5125:return I1;case 36294:return _1;case 36295:return w1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return S1}}class UY{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=G1(Q.type)}}class HY{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=j1(Q.type)}}class NY{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,Y=Z.length;K!==Y;++K){let W=Z[K];W.setValue(J,Q[W.id],$)}}}var T$=/(\w+)(\])?(\[|\.)?/g;function sK(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function y1(J,Q,$){let Z=J.name,K=Z.length;T$.lastIndex=0;while(!0){let Y=T$.exec(Z),W=T$.lastIndex,X=Y[1],H=Y[2]==="]",U=Y[3];if(H)X=X|0;if(U===void 0||U==="["&&W+2===K){sK($,U===void 0?new UY(X,J,Q):new HY(X,J,Q));break}else{let q=$.map[X];if(q===void 0)q=new NY(X),sK($,q);$=q}}}class OJ{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let Z=0;Z<$;++Z){let K=J.getActiveUniform(Q,Z),Y=J.getUniformLocation(Q,K.name);y1(K,Y,this)}}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,Y=Q.length;K!==Y;++K){let W=Q[K],X=$[W.id];if(X.needsUpdate!==!1)W.setValue(J,X.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let Y=J[Z];if(Y.id in Q)$.push(Y)}return $}}function nK(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var f1=37297,v1=0;function b1(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),Y=Math.min(Q+6,$.length);for(let W=K;W<Y;W++){let X=W+1;Z.push(`${X===Q?">":" "} ${X}: ${$[W]}`)}return Z.join(`
`)}var iK=new m0;function h1(J){a0._getMatrix(iK,a0.workingColorSpace,J);let Q=`mat3( ${iK.elements.map(($)=>$.toFixed(4))} )`;switch(a0.getTransfer(J)){case nQ:return[Q,"LinearTransferOETF"];case W8:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function oK(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),K=J.getShaderInfoLog(Q).trim();if(Z&&K==="")return"";let Y=/ERROR: 0:(\d+)/.exec(K);if(Y){let W=parseInt(Y[1]);return $.toUpperCase()+`

`+K+`

`+b1(J.getShaderSource(Q),W)}else return K}function x1(J,Q){let $=h1(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}function g1(J,Q){let $;switch(Q){case uZ:$="Linear";break;case cZ:$="Reinhard";break;case sZ:$="Cineon";break;case rJ:$="ACESFilmic";break;case iZ:$="AgX";break;case oZ:$="Neutral";break;case nZ:$="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),$="Linear"}return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var T7=new A;function p1(){a0.getLuminanceCoefficients(T7);let J=T7.x.toFixed(4),Q=T7.y.toFixed(4),$=T7.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function m1(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(EJ).join(`
`)}function d1(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function l1(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let Y=J.getActiveAttrib(Q,K),W=Y.name,X=1;if(Y.type===J.FLOAT_MAT2)X=2;if(Y.type===J.FLOAT_MAT3)X=3;if(Y.type===J.FLOAT_MAT4)X=4;$[W]={type:Y.type,location:J.getAttribLocation(Q,W),locationSize:X}}return $}function EJ(J){return J!==""}function aK(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function rK(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function S$(J){return J.replace(u1,s1)}var c1=new Map;function s1(J,Q){let $=c0[Q];if($===void 0){let Z=c1.get(Q);if(Z!==void 0)$=c0[Z],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,Z);else throw new Error("Can not resolve #include <"+Q+">")}return S$($)}var n1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tK(J){return J.replace(n1,i1)}function i1(J,Q,$,Z){let K="";for(let Y=parseInt(Q);Y<parseInt($);Y++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+Y+" ]").replace(/UNROLLED_LOOP_INDEX/g,Y);return K}function eK(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function o1(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===qQ)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===lJ)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===$9)Q="SHADOWMAP_TYPE_VSM";return Q}function a1(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case M6:case g9:Q="ENVMAP_TYPE_CUBE";break;case a6:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function r1(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case g9:Q="ENVMAP_MODE_REFRACTION";break}return Q}function t1(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case mZ:Q="ENVMAP_BLENDING_MULTIPLY";break;case dZ:Q="ENVMAP_BLENDING_MIX";break;case lZ:Q="ENVMAP_BLENDING_ADD";break}return Q}function e1(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,Z=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:Z,maxMip:$}}function JN(J,Q,$,Z){let K=J.getContext(),Y=$.defines,W=$.vertexShader,X=$.fragmentShader,H=o1($),U=a1($),N=r1($),q=t1($),G=e1($),D=m1($),F=d1(Y),R=K.createProgram(),E,O,B=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(E=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(EJ).join(`
`),E.length>0)E+=`
`;if(O=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(EJ).join(`
`),O.length>0)O+=`
`}else E=[eK($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+H:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(EJ).join(`
`),O=[eK($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+N:"",$.envMap?"#define "+q:"",G?"#define CUBEUV_TEXEL_WIDTH "+G.texelWidth:"",G?"#define CUBEUV_TEXEL_HEIGHT "+G.texelHeight:"",G?"#define CUBEUV_MAX_MIP "+G.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor||$.batchingColor?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+H:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==O9?"#define TONE_MAPPING":"",$.toneMapping!==O9?c0.tonemapping_pars_fragment:"",$.toneMapping!==O9?g1("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",c0.colorspace_pars_fragment,x1("linearToOutputTexel",$.outputColorSpace),p1(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(EJ).join(`
`);if(W=S$(W),W=aK(W,$),W=rK(W,$),X=S$(X),X=aK(X,$),X=rK(X,$),W=tK(W),X=tK(X),$.isRawShaderMaterial!==!0)B=`#version 300 es
`,E=[D,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,O=["#define varying in",$.glslVersion===oQ?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===oQ?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+O;let M=B+E+W,I=B+O+X,S=nK(K,K.VERTEX_SHADER,M),_=nK(K,K.FRAGMENT_SHADER,I);if(K.attachShader(R,S),K.attachShader(R,_),$.index0AttributeName!==void 0)K.bindAttribLocation(R,0,$.index0AttributeName);else if($.morphTargets===!0)K.bindAttribLocation(R,0,"position");K.linkProgram(R);function C(T){if(J.debug.checkShaderErrors){let h=K.getProgramInfoLog(R).trim(),g=K.getShaderInfoLog(S).trim(),d=K.getShaderInfoLog(_).trim(),u=!0,l=!0;if(K.getProgramParameter(R,K.LINK_STATUS)===!1)if(u=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,R,S,_);else{let r=oK(K,S,"vertex"),j=oK(K,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(R,K.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+h+`
`+r+`
`+j)}else if(h!=="")console.warn("THREE.WebGLProgram: Program Info Log:",h);else if(g===""||d==="")l=!1;if(l)T.diagnostics={runnable:u,programLog:h,vertexShader:{log:g,prefix:E},fragmentShader:{log:d,prefix:O}}}K.deleteShader(S),K.deleteShader(_),v=new OJ(K,R),k=l1(K,R)}let v;this.getUniforms=function(){if(v===void 0)C(this);return v};let k;this.getAttributes=function(){if(k===void 0)C(this);return k};let L=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(L===!1)L=K.getProgramParameter(R,f1);return L},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(R),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=v1++,this.cacheKey=Q,this.usedTimes=1,this.program=R,this.vertexShader=S,this.fragmentShader=_,this}var QN=0;class qY{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:$}=J,Z=this._getShaderStage(Q),K=this._getShaderStage($),Y=this._getShaderCacheForMaterial(J);if(Y.has(Z)===!1)Y.add(Z),Z.usedTimes++;if(Y.has(K)===!1)Y.add(K),K.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new GY(J),Q.set(J,$);return $}}class GY{constructor(J){this.id=QN++,this.code=J,this.usedTimes=0}}function $N(J,Q,$,Z,K,Y,W){let X=new H7,H=new qY,U=new Set,N=[],q=K.logarithmicDepthBuffer,G=K.vertexTextures,D=K.precision,F={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(k){if(U.add(k),k===0)return"uv";return`uv${k}`}function E(k,L,T,h,g){let d=h.fog,u=g.geometry,l=k.isMeshStandardMaterial?h.environment:null,r=(k.isMeshStandardMaterial?$:Q).get(k.envMap||l),j=!!r&&r.mapping===a6?r.image.height:null,e=F[k.type];if(k.precision!==null){if(D=K.getMaxPrecision(k.precision),D!==k.precision)console.warn("THREE.WebGLProgram.getParameters:",k.precision,"not supported, using",D,"instead.")}let Q0=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,w0=Q0!==void 0?Q0.length:0,f0=0;if(u.morphAttributes.position!==void 0)f0=1;if(u.morphAttributes.normal!==void 0)f0=2;if(u.morphAttributes.color!==void 0)f0=3;let s,W0,L0,R0;if(e){let J8=W9[e];s=J8.vertexShader,W0=J8.fragmentShader}else s=k.vertexShader,W0=k.fragmentShader,H.update(k),L0=H.getVertexShaderID(k),R0=H.getFragmentShaderID(k);let U0=J.getRenderTarget(),k0=J.state.buffers.depth.getReversed(),x0=g.isInstancedMesh===!0,P0=g.isBatchedMesh===!0,n=!!k.map,Y0=!!k.matcap,w=!!r,_0=!!k.aoMap,H0=!!k.lightMap,A0=!!k.bumpMap,J0=!!k.normalMap,v0=!!k.displacementMap,E0=!!k.emissiveMap,C0=!!k.metalnessMap,P=!!k.roughnessMap,V=k.anisotropy>0,x=k.clearcoat>0,o=k.dispersion>0,t=k.iridescence>0,c=k.sheen>0,T0=k.transmission>0,G0=V&&!!k.anisotropyMap,M0=x&&!!k.clearcoatMap,g0=x&&!!k.clearcoatNormalMap,N0=x&&!!k.clearcoatRoughnessMap,V0=t&&!!k.iridescenceMap,n0=t&&!!k.iridescenceThicknessMap,b0=c&&!!k.sheenColorMap,B0=c&&!!k.sheenRoughnessMap,d0=!!k.specularMap,s0=!!k.specularColorMap,N8=!!k.specularIntensityMap,y=T0&&!!k.transmissionMap,X0=T0&&!!k.thicknessMap,i=!!k.gradientMap,a=!!k.alphaMap,F0=k.alphaTest>0,O0=!!k.alphaHash,l0=!!k.extensions,G8=O9;if(k.toneMapped){if(U0===null||U0.isXRRenderTarget===!0)G8=J.toneMapping}let L8={shaderID:e,shaderType:k.type,shaderName:k.name,vertexShader:s,fragmentShader:W0,defines:k.defines,customVertexShaderID:L0,customFragmentShaderID:R0,isRawShaderMaterial:k.isRawShaderMaterial===!0,glslVersion:k.glslVersion,precision:D,batching:P0,batchingColor:P0&&g._colorsTexture!==null,instancing:x0,instancingColor:x0&&g.instanceColor!==null,instancingMorph:x0&&g.morphTexture!==null,supportsVertexTextures:G,outputColorSpace:U0===null?J.outputColorSpace:U0.isXRRenderTarget===!0?U0.texture.colorSpace:$J,alphaToCoverage:!!k.alphaToCoverage,map:n,matcap:Y0,envMap:w,envMapMode:w&&r.mapping,envMapCubeUVHeight:j,aoMap:_0,lightMap:H0,bumpMap:A0,normalMap:J0,displacementMap:G&&v0,emissiveMap:E0,normalMapObjectSpace:J0&&k.normalMapType===qK,normalMapTangentSpace:J0&&k.normalMapType===NK,metalnessMap:C0,roughnessMap:P,anisotropy:V,anisotropyMap:G0,clearcoat:x,clearcoatMap:M0,clearcoatNormalMap:g0,clearcoatRoughnessMap:N0,dispersion:o,iridescence:t,iridescenceMap:V0,iridescenceThicknessMap:n0,sheen:c,sheenColorMap:b0,sheenRoughnessMap:B0,specularMap:d0,specularColorMap:s0,specularIntensityMap:N8,transmission:T0,transmissionMap:y,thicknessMap:X0,gradientMap:i,opaque:k.transparent===!1&&k.blending===i6&&k.alphaToCoverage===!1,alphaMap:a,alphaTest:F0,alphaHash:O0,combine:k.combine,mapUv:n&&R(k.map.channel),aoMapUv:_0&&R(k.aoMap.channel),lightMapUv:H0&&R(k.lightMap.channel),bumpMapUv:A0&&R(k.bumpMap.channel),normalMapUv:J0&&R(k.normalMap.channel),displacementMapUv:v0&&R(k.displacementMap.channel),emissiveMapUv:E0&&R(k.emissiveMap.channel),metalnessMapUv:C0&&R(k.metalnessMap.channel),roughnessMapUv:P&&R(k.roughnessMap.channel),anisotropyMapUv:G0&&R(k.anisotropyMap.channel),clearcoatMapUv:M0&&R(k.clearcoatMap.channel),clearcoatNormalMapUv:g0&&R(k.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N0&&R(k.clearcoatRoughnessMap.channel),iridescenceMapUv:V0&&R(k.iridescenceMap.channel),iridescenceThicknessMapUv:n0&&R(k.iridescenceThicknessMap.channel),sheenColorMapUv:b0&&R(k.sheenColorMap.channel),sheenRoughnessMapUv:B0&&R(k.sheenRoughnessMap.channel),specularMapUv:d0&&R(k.specularMap.channel),specularColorMapUv:s0&&R(k.specularColorMap.channel),specularIntensityMapUv:N8&&R(k.specularIntensityMap.channel),transmissionMapUv:y&&R(k.transmissionMap.channel),thicknessMapUv:X0&&R(k.thicknessMap.channel),alphaMapUv:a&&R(k.alphaMap.channel),vertexTangents:!!u.attributes.tangent&&(J0||V),vertexColors:k.vertexColors,vertexAlphas:k.vertexColors===!0&&!!u.attributes.color&&u.attributes.color.itemSize===4,pointsUvs:g.isPoints===!0&&!!u.attributes.uv&&(n||a),fog:!!d,useFog:k.fog===!0,fogExp2:!!d&&d.isFogExp2,flatShading:k.flatShading===!0,sizeAttenuation:k.sizeAttenuation===!0,logarithmicDepthBuffer:q,reverseDepthBuffer:k0,skinning:g.isSkinnedMesh===!0,morphTargets:u.morphAttributes.position!==void 0,morphNormals:u.morphAttributes.normal!==void 0,morphColors:u.morphAttributes.color!==void 0,morphTargetsCount:w0,morphTextureStride:f0,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:k.dithering,shadowMapEnabled:J.shadowMap.enabled&&T.length>0,shadowMapType:J.shadowMap.type,toneMapping:G8,decodeVideoTexture:n&&k.map.isVideoTexture===!0&&a0.getTransfer(k.map.colorSpace)===W8,decodeVideoTextureEmissive:E0&&k.emissiveMap.isVideoTexture===!0&&a0.getTransfer(k.emissiveMap.colorSpace)===W8,premultipliedAlpha:k.premultipliedAlpha,doubleSided:k.side===h8,flipSided:k.side===S8,useDepthPacking:k.depthPacking>=0,depthPacking:k.depthPacking||0,index0AttributeName:k.index0AttributeName,extensionClipCullDistance:l0&&k.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(l0&&k.extensions.multiDraw===!0||P0)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:k.customProgramCacheKey()};return L8.vertexUv1s=U.has(1),L8.vertexUv2s=U.has(2),L8.vertexUv3s=U.has(3),U.clear(),L8}function O(k){let L=[];if(k.shaderID)L.push(k.shaderID);else L.push(k.customVertexShaderID),L.push(k.customFragmentShaderID);if(k.defines!==void 0)for(let T in k.defines)L.push(T),L.push(k.defines[T]);if(k.isRawShaderMaterial===!1)B(L,k),M(L,k),L.push(J.outputColorSpace);return L.push(k.customProgramCacheKey),L.join()}function B(k,L){k.push(L.precision),k.push(L.outputColorSpace),k.push(L.envMapMode),k.push(L.envMapCubeUVHeight),k.push(L.mapUv),k.push(L.alphaMapUv),k.push(L.lightMapUv),k.push(L.aoMapUv),k.push(L.bumpMapUv),k.push(L.normalMapUv),k.push(L.displacementMapUv),k.push(L.emissiveMapUv),k.push(L.metalnessMapUv),k.push(L.roughnessMapUv),k.push(L.anisotropyMapUv),k.push(L.clearcoatMapUv),k.push(L.clearcoatNormalMapUv),k.push(L.clearcoatRoughnessMapUv),k.push(L.iridescenceMapUv),k.push(L.iridescenceThicknessMapUv),k.push(L.sheenColorMapUv),k.push(L.sheenRoughnessMapUv),k.push(L.specularMapUv),k.push(L.specularColorMapUv),k.push(L.specularIntensityMapUv),k.push(L.transmissionMapUv),k.push(L.thicknessMapUv),k.push(L.combine),k.push(L.fogExp2),k.push(L.sizeAttenuation),k.push(L.morphTargetsCount),k.push(L.morphAttributeCount),k.push(L.numDirLights),k.push(L.numPointLights),k.push(L.numSpotLights),k.push(L.numSpotLightMaps),k.push(L.numHemiLights),k.push(L.numRectAreaLights),k.push(L.numDirLightShadows),k.push(L.numPointLightShadows),k.push(L.numSpotLightShadows),k.push(L.numSpotLightShadowsWithMaps),k.push(L.numLightProbes),k.push(L.shadowMapType),k.push(L.toneMapping),k.push(L.numClippingPlanes),k.push(L.numClipIntersection),k.push(L.depthPacking)}function M(k,L){if(X.disableAll(),L.supportsVertexTextures)X.enable(0);if(L.instancing)X.enable(1);if(L.instancingColor)X.enable(2);if(L.instancingMorph)X.enable(3);if(L.matcap)X.enable(4);if(L.envMap)X.enable(5);if(L.normalMapObjectSpace)X.enable(6);if(L.normalMapTangentSpace)X.enable(7);if(L.clearcoat)X.enable(8);if(L.iridescence)X.enable(9);if(L.alphaTest)X.enable(10);if(L.vertexColors)X.enable(11);if(L.vertexAlphas)X.enable(12);if(L.vertexUv1s)X.enable(13);if(L.vertexUv2s)X.enable(14);if(L.vertexUv3s)X.enable(15);if(L.vertexTangents)X.enable(16);if(L.anisotropy)X.enable(17);if(L.alphaHash)X.enable(18);if(L.batching)X.enable(19);if(L.dispersion)X.enable(20);if(L.batchingColor)X.enable(21);if(k.push(X.mask),X.disableAll(),L.fog)X.enable(0);if(L.useFog)X.enable(1);if(L.flatShading)X.enable(2);if(L.logarithmicDepthBuffer)X.enable(3);if(L.reverseDepthBuffer)X.enable(4);if(L.skinning)X.enable(5);if(L.morphTargets)X.enable(6);if(L.morphNormals)X.enable(7);if(L.morphColors)X.enable(8);if(L.premultipliedAlpha)X.enable(9);if(L.shadowMapEnabled)X.enable(10);if(L.doubleSided)X.enable(11);if(L.flipSided)X.enable(12);if(L.useDepthPacking)X.enable(13);if(L.dithering)X.enable(14);if(L.transmission)X.enable(15);if(L.sheen)X.enable(16);if(L.opaque)X.enable(17);if(L.pointsUvs)X.enable(18);if(L.decodeVideoTexture)X.enable(19);if(L.decodeVideoTextureEmissive)X.enable(20);if(L.alphaToCoverage)X.enable(21);k.push(X.mask)}function I(k){let L=F[k.type],T;if(L){let h=W9[L];T=_K.clone(h.uniforms)}else T=k.uniforms;return T}function S(k,L){let T;for(let h=0,g=N.length;h<g;h++){let d=N[h];if(d.cacheKey===L){T=d,++T.usedTimes;break}}if(T===void 0)T=new JN(J,L,k,Y),N.push(T);return T}function _(k){if(--k.usedTimes===0){let L=N.indexOf(k);N[L]=N[N.length-1],N.pop(),k.destroy()}}function C(k){H.remove(k)}function v(){H.dispose()}return{getParameters:E,getProgramCacheKey:O,getUniforms:I,acquireProgram:S,releaseProgram:_,releaseShaderCache:C,programs:N,dispose:v}}function ZN(){let J=new WeakMap;function Q(W){return J.has(W)}function $(W){let X=J.get(W);if(X===void 0)X={},J.set(W,X);return X}function Z(W){J.delete(W)}function K(W,X,H){J.get(W)[X]=H}function Y(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:Y}}function KN(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function JY(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function QY(){let J=[],Q=0,$=[],Z=[],K=[];function Y(){Q=0,$.length=0,Z.length=0,K.length=0}function W(q,G,D,F,R,E){let O=J[Q];if(O===void 0)O={id:q.id,object:q,geometry:G,material:D,groupOrder:F,renderOrder:q.renderOrder,z:R,group:E},J[Q]=O;else O.id=q.id,O.object=q,O.geometry=G,O.material=D,O.groupOrder=F,O.renderOrder=q.renderOrder,O.z=R,O.group=E;return Q++,O}function X(q,G,D,F,R,E){let O=W(q,G,D,F,R,E);if(D.transmission>0)Z.push(O);else if(D.transparent===!0)K.push(O);else $.push(O)}function H(q,G,D,F,R,E){let O=W(q,G,D,F,R,E);if(D.transmission>0)Z.unshift(O);else if(D.transparent===!0)K.unshift(O);else $.unshift(O)}function U(q,G){if($.length>1)$.sort(q||KN);if(Z.length>1)Z.sort(G||JY);if(K.length>1)K.sort(G||JY)}function N(){for(let q=Q,G=J.length;q<G;q++){let D=J[q];if(D.id===null)break;D.id=null,D.object=null,D.geometry=null,D.material=null,D.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:Y,push:X,unshift:H,finish:N,sort:U}}function YN(){let J=new WeakMap;function Q(Z,K){let Y=J.get(Z),W;if(Y===void 0)W=new QY,J.set(Z,[W]);else if(K>=Y.length)W=new QY,Y.push(W);else W=Y[K];return W}function $(){J=new WeakMap}return{get:Q,dispose:$}}function WN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={direction:new A,color:new i0};break;case"SpotLight":$={position:new A,direction:new A,color:new i0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new A,color:new i0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new A,skyColor:new i0,groundColor:new i0};break;case"RectAreaLight":$={color:new i0,position:new A,halfWidth:new A,halfHeight:new A};break}return J[Q.id]=$,$}}}function XN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var UN=0;function HN(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function NN(J){let Q=new WN,$=XN(),Z={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)Z.probe.push(new A);let K=new A,Y=new X8,W=new X8;function X(U){let N=0,q=0,G=0;for(let k=0;k<9;k++)Z.probe[k].set(0,0,0);let D=0,F=0,R=0,E=0,O=0,B=0,M=0,I=0,S=0,_=0,C=0;U.sort(HN);for(let k=0,L=U.length;k<L;k++){let T=U[k],h=T.color,g=T.intensity,d=T.distance,u=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)N+=h.r*g,q+=h.g*g,G+=h.b*g;else if(T.isLightProbe){for(let l=0;l<9;l++)Z.probe[l].addScaledVector(T.sh.coefficients[l],g);C++}else if(T.isDirectionalLight){let l=Q.get(T);if(l.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let r=T.shadow,j=$.get(T);j.shadowIntensity=r.intensity,j.shadowBias=r.bias,j.shadowNormalBias=r.normalBias,j.shadowRadius=r.radius,j.shadowMapSize=r.mapSize,Z.directionalShadow[D]=j,Z.directionalShadowMap[D]=u,Z.directionalShadowMatrix[D]=T.shadow.matrix,B++}Z.directional[D]=l,D++}else if(T.isSpotLight){let l=Q.get(T);l.position.setFromMatrixPosition(T.matrixWorld),l.color.copy(h).multiplyScalar(g),l.distance=d,l.coneCos=Math.cos(T.angle),l.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),l.decay=T.decay,Z.spot[R]=l;let r=T.shadow;if(T.map){if(Z.spotLightMap[S]=T.map,S++,r.updateMatrices(T),T.castShadow)_++}if(Z.spotLightMatrix[R]=r.matrix,T.castShadow){let j=$.get(T);j.shadowIntensity=r.intensity,j.shadowBias=r.bias,j.shadowNormalBias=r.normalBias,j.shadowRadius=r.radius,j.shadowMapSize=r.mapSize,Z.spotShadow[R]=j,Z.spotShadowMap[R]=u,I++}R++}else if(T.isRectAreaLight){let l=Q.get(T);l.color.copy(h).multiplyScalar(g),l.halfWidth.set(T.width*0.5,0,0),l.halfHeight.set(0,T.height*0.5,0),Z.rectArea[E]=l,E++}else if(T.isPointLight){let l=Q.get(T);if(l.color.copy(T.color).multiplyScalar(T.intensity),l.distance=T.distance,l.decay=T.decay,T.castShadow){let r=T.shadow,j=$.get(T);j.shadowIntensity=r.intensity,j.shadowBias=r.bias,j.shadowNormalBias=r.normalBias,j.shadowRadius=r.radius,j.shadowMapSize=r.mapSize,j.shadowCameraNear=r.camera.near,j.shadowCameraFar=r.camera.far,Z.pointShadow[F]=j,Z.pointShadowMap[F]=u,Z.pointShadowMatrix[F]=T.shadow.matrix,M++}Z.point[F]=l,F++}else if(T.isHemisphereLight){let l=Q.get(T);l.skyColor.copy(T.color).multiplyScalar(g),l.groundColor.copy(T.groundColor).multiplyScalar(g),Z.hemi[O]=l,O++}}if(E>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=q0.LTC_FLOAT_1,Z.rectAreaLTC2=q0.LTC_FLOAT_2;else Z.rectAreaLTC1=q0.LTC_HALF_1,Z.rectAreaLTC2=q0.LTC_HALF_2;Z.ambient[0]=N,Z.ambient[1]=q,Z.ambient[2]=G;let v=Z.hash;if(v.directionalLength!==D||v.pointLength!==F||v.spotLength!==R||v.rectAreaLength!==E||v.hemiLength!==O||v.numDirectionalShadows!==B||v.numPointShadows!==M||v.numSpotShadows!==I||v.numSpotMaps!==S||v.numLightProbes!==C)Z.directional.length=D,Z.spot.length=R,Z.rectArea.length=E,Z.point.length=F,Z.hemi.length=O,Z.directionalShadow.length=B,Z.directionalShadowMap.length=B,Z.pointShadow.length=M,Z.pointShadowMap.length=M,Z.spotShadow.length=I,Z.spotShadowMap.length=I,Z.directionalShadowMatrix.length=B,Z.pointShadowMatrix.length=M,Z.spotLightMatrix.length=I+S-_,Z.spotLightMap.length=S,Z.numSpotLightShadowsWithMaps=_,Z.numLightProbes=C,v.directionalLength=D,v.pointLength=F,v.spotLength=R,v.rectAreaLength=E,v.hemiLength=O,v.numDirectionalShadows=B,v.numPointShadows=M,v.numSpotShadows=I,v.numSpotMaps=S,v.numLightProbes=C,Z.version=UN++}function H(U,N){let q=0,G=0,D=0,F=0,R=0,E=N.matrixWorldInverse;for(let O=0,B=U.length;O<B;O++){let M=U[O];if(M.isDirectionalLight){let I=Z.directional[q];I.direction.setFromMatrixPosition(M.matrixWorld),K.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(K),I.direction.transformDirection(E),q++}else if(M.isSpotLight){let I=Z.spot[D];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(E),I.direction.setFromMatrixPosition(M.matrixWorld),K.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(K),I.direction.transformDirection(E),D++}else if(M.isRectAreaLight){let I=Z.rectArea[F];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(E),W.identity(),Y.copy(M.matrixWorld),Y.premultiply(E),W.extractRotation(Y),I.halfWidth.set(M.width*0.5,0,0),I.halfHeight.set(0,M.height*0.5,0),I.halfWidth.applyMatrix4(W),I.halfHeight.applyMatrix4(W),F++}else if(M.isPointLight){let I=Z.point[G];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(E),G++}else if(M.isHemisphereLight){let I=Z.hemi[R];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(E),R++}}}return{setup:X,setupView:H,state:Z}}function $Y(J){let Q=new NN(J),$=[],Z=[];function K(N){U.camera=N,$.length=0,Z.length=0}function Y(N){$.push(N)}function W(N){Z.push(N)}function X(){Q.setup($)}function H(N){Q.setupView($,N)}let U={lightsArray:$,shadowsArray:Z,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:K,state:U,setupLights:X,setupLightsView:H,pushLight:Y,pushShadow:W}}function qN(J){let Q=new WeakMap;function $(K,Y=0){let W=Q.get(K),X;if(W===void 0)X=new $Y(J),Q.set(K,[X]);else if(Y>=W.length)X=new $Y(J),W.push(X);else X=W[Y];return X}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var GN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DN=`uniform sampler2D shadow_pass;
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
}`;function EN(J,Q,$){let Z=new WJ,K=new Z0,Y=new Z0,W=new K8,X=new N$({depthPacking:HK}),H=new q$,U={},N=$.maxTextureSize,q={[F6]:S8,[S8]:F6,[h8]:h8},G=new K9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Z0},radius:{value:4}},vertexShader:GN,fragmentShader:DN}),D=G.clone();D.defines.HORIZONTAL_PASS=1;let F=new I8;F.setAttribute("position",new u8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new K0(F,G),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qQ;let O=this.type;this.render=function(_,C,v){if(E.enabled===!1)return;if(E.autoUpdate===!1&&E.needsUpdate===!1)return;if(_.length===0)return;let k=J.getRenderTarget(),L=J.getActiveCubeFace(),T=J.getActiveMipmapLevel(),h=J.state;h.setBlending(C9),h.buffers.color.setClear(1,1,1,1),h.buffers.depth.setTest(!0),h.setScissorTest(!1);let g=O!==$9&&this.type===$9,d=O===$9&&this.type!==$9;for(let u=0,l=_.length;u<l;u++){let r=_[u],j=r.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",r,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;K.copy(j.mapSize);let e=j.getFrameExtents();if(K.multiply(e),Y.copy(j.mapSize),K.x>N||K.y>N){if(K.x>N)Y.x=Math.floor(N/e.x),K.x=Y.x*e.x,j.mapSize.x=Y.x;if(K.y>N)Y.y=Math.floor(N/e.y),K.y=Y.y*e.y,j.mapSize.y=Y.y}if(j.map===null||g===!0||d===!0){let w0=this.type!==$9?{minFilter:k6,magFilter:k6}:{};if(j.map!==null)j.map.dispose();j.map=new R9(K.x,K.y,w0),j.map.texture.name=r.name+".shadowMap",j.camera.updateProjectionMatrix()}J.setRenderTarget(j.map),J.clear();let Q0=j.getViewportCount();for(let w0=0;w0<Q0;w0++){let f0=j.getViewport(w0);W.set(Y.x*f0.x,Y.y*f0.y,Y.x*f0.z,Y.y*f0.w),h.viewport(W),j.updateMatrices(r,w0),Z=j.getFrustum(),I(C,v,j.camera,r,this.type)}if(j.isPointLightShadow!==!0&&this.type===$9)B(j,v);j.needsUpdate=!1}O=this.type,E.needsUpdate=!1,J.setRenderTarget(k,L,T)};function B(_,C){let v=Q.update(R);if(G.defines.VSM_SAMPLES!==_.blurSamples)G.defines.VSM_SAMPLES=_.blurSamples,D.defines.VSM_SAMPLES=_.blurSamples,G.needsUpdate=!0,D.needsUpdate=!0;if(_.mapPass===null)_.mapPass=new R9(K.x,K.y);G.uniforms.shadow_pass.value=_.map.texture,G.uniforms.resolution.value=_.mapSize,G.uniforms.radius.value=_.radius,J.setRenderTarget(_.mapPass),J.clear(),J.renderBufferDirect(C,null,v,G,R,null),D.uniforms.shadow_pass.value=_.mapPass.texture,D.uniforms.resolution.value=_.mapSize,D.uniforms.radius.value=_.radius,J.setRenderTarget(_.map),J.clear(),J.renderBufferDirect(C,null,v,D,R,null)}function M(_,C,v,k){let L=null,T=v.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(T!==void 0)L=T;else if(L=v.isPointLight===!0?H:X,J.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let h=L.uuid,g=C.uuid,d=U[h];if(d===void 0)d={},U[h]=d;let u=d[g];if(u===void 0)u=L.clone(),d[g]=u,C.addEventListener("dispose",S);L=u}if(L.visible=C.visible,L.wireframe=C.wireframe,k===$9)L.side=C.shadowSide!==null?C.shadowSide:C.side;else L.side=C.shadowSide!==null?C.shadowSide:q[C.side];if(L.alphaMap=C.alphaMap,L.alphaTest=C.alphaTest,L.map=C.map,L.clipShadows=C.clipShadows,L.clippingPlanes=C.clippingPlanes,L.clipIntersection=C.clipIntersection,L.displacementMap=C.displacementMap,L.displacementScale=C.displacementScale,L.displacementBias=C.displacementBias,L.wireframeLinewidth=C.wireframeLinewidth,L.linewidth=C.linewidth,v.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let h=J.properties.get(L);h.light=v}return L}function I(_,C,v,k,L){if(_.visible===!1)return;if(_.layers.test(C.layers)&&(_.isMesh||_.isLine||_.isPoints)){if((_.castShadow||_.receiveShadow&&L===$9)&&(!_.frustumCulled||Z.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,_.matrixWorld);let g=Q.update(_),d=_.material;if(Array.isArray(d)){let u=g.groups;for(let l=0,r=u.length;l<r;l++){let j=u[l],e=d[j.materialIndex];if(e&&e.visible){let Q0=M(_,e,k,L);_.onBeforeShadow(J,_,C,v,g,Q0,j),J.renderBufferDirect(v,null,g,Q0,_,j),_.onAfterShadow(J,_,C,v,g,Q0,j)}}}else if(d.visible){let u=M(_,d,k,L);_.onBeforeShadow(J,_,C,v,g,u,null),J.renderBufferDirect(v,null,g,u,_,null),_.onAfterShadow(J,_,C,v,g,u,null)}}}let h=_.children;for(let g=0,d=h.length;g<d;g++)I(h[g],C,v,k,L)}function S(_){_.target.removeEventListener("dispose",S);for(let v in U){let k=U[v],L=_.target.uuid;if(L in k)k[L].dispose(),delete k[L]}}}var ON={[uJ]:cJ,[sJ]:oJ,[nJ]:aJ,[o6]:iJ,[cJ]:uJ,[oJ]:sJ,[aJ]:nJ,[iJ]:o6};function FN(J,Q){function $(){let y=!1,X0=new K8,i=null,a=new K8(0,0,0,0);return{setMask:function(F0){if(i!==F0&&!y)J.colorMask(F0,F0,F0,F0),i=F0},setLocked:function(F0){y=F0},setClear:function(F0,O0,l0,G8,L8){if(L8===!0)F0*=G8,O0*=G8,l0*=G8;if(X0.set(F0,O0,l0,G8),a.equals(X0)===!1)J.clearColor(F0,O0,l0,G8),a.copy(X0)},reset:function(){y=!1,i=null,a.set(-1,0,0,0)}}}function Z(){let y=!1,X0=!1,i=null,a=null,F0=null;return{setReversed:function(O0){if(X0!==O0){let l0=Q.get("EXT_clip_control");if(X0)l0.clipControlEXT(l0.LOWER_LEFT_EXT,l0.ZERO_TO_ONE_EXT);else l0.clipControlEXT(l0.LOWER_LEFT_EXT,l0.NEGATIVE_ONE_TO_ONE_EXT);let G8=F0;F0=null,this.setClear(G8)}X0=O0},getReversed:function(){return X0},setTest:function(O0){if(O0)U0(J.DEPTH_TEST);else k0(J.DEPTH_TEST)},setMask:function(O0){if(i!==O0&&!y)J.depthMask(O0),i=O0},setFunc:function(O0){if(X0)O0=ON[O0];if(a!==O0){switch(O0){case uJ:J.depthFunc(J.NEVER);break;case cJ:J.depthFunc(J.ALWAYS);break;case sJ:J.depthFunc(J.LESS);break;case o6:J.depthFunc(J.LEQUAL);break;case nJ:J.depthFunc(J.EQUAL);break;case iJ:J.depthFunc(J.GEQUAL);break;case oJ:J.depthFunc(J.GREATER);break;case aJ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}a=O0}},setLocked:function(O0){y=O0},setClear:function(O0){if(F0!==O0){if(X0)O0=1-O0;J.clearDepth(O0),F0=O0}},reset:function(){y=!1,i=null,a=null,F0=null,X0=!1}}}function K(){let y=!1,X0=null,i=null,a=null,F0=null,O0=null,l0=null,G8=null,L8=null;return{setTest:function(J8){if(!y)if(J8)U0(J.STENCIL_TEST);else k0(J.STENCIL_TEST)},setMask:function(J8){if(X0!==J8&&!y)J.stencilMask(J8),X0=J8},setFunc:function(J8,X9,Q9){if(i!==J8||a!==X9||F0!==Q9)J.stencilFunc(J8,X9,Q9),i=J8,a=X9,F0=Q9},setOp:function(J8,X9,Q9){if(O0!==J8||l0!==X9||G8!==Q9)J.stencilOp(J8,X9,Q9),O0=J8,l0=X9,G8=Q9},setLocked:function(J8){y=J8},setClear:function(J8){if(L8!==J8)J.clearStencil(J8),L8=J8},reset:function(){y=!1,X0=null,i=null,a=null,F0=null,O0=null,l0=null,G8=null,L8=null}}}let Y=new $,W=new Z,X=new K,H=new WeakMap,U=new WeakMap,N={},q={},G=new WeakMap,D=[],F=null,R=!1,E=null,O=null,B=null,M=null,I=null,S=null,_=null,C=new i0(0,0,0),v=0,k=!1,L=null,T=null,h=null,g=null,d=null,u=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),l=!1,r=0,j=J.getParameter(J.VERSION);if(j.indexOf("WebGL")!==-1)r=parseFloat(/^WebGL (\d)/.exec(j)[1]),l=r>=1;else if(j.indexOf("OpenGL ES")!==-1)r=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),l=r>=2;let e=null,Q0={},w0=J.getParameter(J.SCISSOR_BOX),f0=J.getParameter(J.VIEWPORT),s=new K8().fromArray(w0),W0=new K8().fromArray(f0);function L0(y,X0,i,a){let F0=new Uint8Array(4),O0=J.createTexture();J.bindTexture(y,O0),J.texParameteri(y,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(y,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let l0=0;l0<i;l0++)if(y===J.TEXTURE_3D||y===J.TEXTURE_2D_ARRAY)J.texImage3D(X0,0,J.RGBA,1,1,a,0,J.RGBA,J.UNSIGNED_BYTE,F0);else J.texImage2D(X0+l0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,F0);return O0}let R0={};R0[J.TEXTURE_2D]=L0(J.TEXTURE_2D,J.TEXTURE_2D,1),R0[J.TEXTURE_CUBE_MAP]=L0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),R0[J.TEXTURE_2D_ARRAY]=L0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),R0[J.TEXTURE_3D]=L0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),Y.setClear(0,0,0,1),W.setClear(1),X.setClear(0),U0(J.DEPTH_TEST),W.setFunc(o6),A0(!1),J0(NQ),U0(J.CULL_FACE),_0(C9);function U0(y){if(N[y]!==!0)J.enable(y),N[y]=!0}function k0(y){if(N[y]!==!1)J.disable(y),N[y]=!1}function x0(y,X0){if(q[y]!==X0){if(J.bindFramebuffer(y,X0),q[y]=X0,y===J.DRAW_FRAMEBUFFER)q[J.FRAMEBUFFER]=X0;if(y===J.FRAMEBUFFER)q[J.DRAW_FRAMEBUFFER]=X0;return!0}return!1}function P0(y,X0){let i=D,a=!1;if(y){if(i=G.get(X0),i===void 0)i=[],G.set(X0,i);let F0=y.textures;if(i.length!==F0.length||i[0]!==J.COLOR_ATTACHMENT0){for(let O0=0,l0=F0.length;O0<l0;O0++)i[O0]=J.COLOR_ATTACHMENT0+O0;i.length=F0.length,a=!0}}else if(i[0]!==J.BACK)i[0]=J.BACK,a=!0;if(a)J.drawBuffers(i)}function n(y){if(F!==y)return J.useProgram(y),F=y,!0;return!1}let Y0={[R6]:J.FUNC_ADD,[zZ]:J.FUNC_SUBTRACT,[BZ]:J.FUNC_REVERSE_SUBTRACT};Y0[IZ]=J.MIN,Y0[_Z]=J.MAX;let w={[wZ]:J.ZERO,[CZ]:J.ONE,[AZ]:J.SRC_COLOR,[TZ]:J.SRC_ALPHA,[bZ]:J.SRC_ALPHA_SATURATE,[fZ]:J.DST_COLOR,[jZ]:J.DST_ALPHA,[PZ]:J.ONE_MINUS_SRC_COLOR,[SZ]:J.ONE_MINUS_SRC_ALPHA,[vZ]:J.ONE_MINUS_DST_COLOR,[yZ]:J.ONE_MINUS_DST_ALPHA,[hZ]:J.CONSTANT_COLOR,[xZ]:J.ONE_MINUS_CONSTANT_COLOR,[gZ]:J.CONSTANT_ALPHA,[pZ]:J.ONE_MINUS_CONSTANT_ALPHA};function _0(y,X0,i,a,F0,O0,l0,G8,L8,J8){if(y===C9){if(R===!0)k0(J.BLEND),R=!1;return}if(R===!1)U0(J.BLEND),R=!0;if(y!==LZ){if(y!==E||J8!==k){if(O!==R6||I!==R6)J.blendEquation(J.FUNC_ADD),O=R6,I=R6;if(J8)switch(y){case i6:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case GQ:J.blendFunc(J.ONE,J.ONE);break;case DQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case EQ:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",y);break}else switch(y){case i6:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case GQ:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case DQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case EQ:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",y);break}B=null,M=null,S=null,_=null,C.set(0,0,0),v=0,E=y,k=J8}return}if(F0=F0||X0,O0=O0||i,l0=l0||a,X0!==O||F0!==I)J.blendEquationSeparate(Y0[X0],Y0[F0]),O=X0,I=F0;if(i!==B||a!==M||O0!==S||l0!==_)J.blendFuncSeparate(w[i],w[a],w[O0],w[l0]),B=i,M=a,S=O0,_=l0;if(G8.equals(C)===!1||L8!==v)J.blendColor(G8.r,G8.g,G8.b,L8),C.copy(G8),v=L8;E=y,k=!1}function H0(y,X0){y.side===h8?k0(J.CULL_FACE):U0(J.CULL_FACE);let i=y.side===S8;if(X0)i=!i;A0(i),y.blending===i6&&y.transparent===!1?_0(C9):_0(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),W.setFunc(y.depthFunc),W.setTest(y.depthTest),W.setMask(y.depthWrite),Y.setMask(y.colorWrite);let a=y.stencilWrite;if(X.setTest(a),a)X.setMask(y.stencilWriteMask),X.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),X.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass);E0(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?U0(J.SAMPLE_ALPHA_TO_COVERAGE):k0(J.SAMPLE_ALPHA_TO_COVERAGE)}function A0(y){if(L!==y){if(y)J.frontFace(J.CW);else J.frontFace(J.CCW);L=y}}function J0(y){if(y!==kZ){if(U0(J.CULL_FACE),y!==T)if(y===NQ)J.cullFace(J.BACK);else if(y===VZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else k0(J.CULL_FACE);T=y}function v0(y){if(y!==h){if(l)J.lineWidth(y);h=y}}function E0(y,X0,i){if(y){if(U0(J.POLYGON_OFFSET_FILL),g!==X0||d!==i)J.polygonOffset(X0,i),g=X0,d=i}else k0(J.POLYGON_OFFSET_FILL)}function C0(y){if(y)U0(J.SCISSOR_TEST);else k0(J.SCISSOR_TEST)}function P(y){if(y===void 0)y=J.TEXTURE0+u-1;if(e!==y)J.activeTexture(y),e=y}function V(y,X0,i){if(i===void 0)if(e===null)i=J.TEXTURE0+u-1;else i=e;let a=Q0[i];if(a===void 0)a={type:void 0,texture:void 0},Q0[i]=a;if(a.type!==y||a.texture!==X0){if(e!==i)J.activeTexture(i),e=i;J.bindTexture(y,X0||R0[y]),a.type=y,a.texture=X0}}function x(){let y=Q0[e];if(y!==void 0&&y.type!==void 0)J.bindTexture(y.type,null),y.type=void 0,y.texture=void 0}function o(){try{J.compressedTexImage2D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function t(){try{J.compressedTexImage3D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function c(){try{J.texSubImage2D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function T0(){try{J.texSubImage3D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function G0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function M0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function g0(){try{J.texStorage2D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function N0(){try{J.texStorage3D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function V0(){try{J.texImage2D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function n0(){try{J.texImage3D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function b0(y){if(s.equals(y)===!1)J.scissor(y.x,y.y,y.z,y.w),s.copy(y)}function B0(y){if(W0.equals(y)===!1)J.viewport(y.x,y.y,y.z,y.w),W0.copy(y)}function d0(y,X0){let i=U.get(X0);if(i===void 0)i=new WeakMap,U.set(X0,i);let a=i.get(y);if(a===void 0)a=J.getUniformBlockIndex(X0,y.name),i.set(y,a)}function s0(y,X0){let a=U.get(X0).get(y);if(H.get(X0)!==a)J.uniformBlockBinding(X0,a,y.__bindingPointIndex),H.set(X0,a)}function N8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),W.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),N={},e=null,Q0={},q={},G=new WeakMap,D=[],F=null,R=!1,E=null,O=null,B=null,M=null,I=null,S=null,_=null,C=new i0(0,0,0),v=0,k=!1,L=null,T=null,h=null,g=null,d=null,s.set(0,0,J.canvas.width,J.canvas.height),W0.set(0,0,J.canvas.width,J.canvas.height),Y.reset(),W.reset(),X.reset()}return{buffers:{color:Y,depth:W,stencil:X},enable:U0,disable:k0,bindFramebuffer:x0,drawBuffers:P0,useProgram:n,setBlending:_0,setMaterial:H0,setFlipSided:A0,setCullFace:J0,setLineWidth:v0,setPolygonOffset:E0,setScissorTest:C0,activeTexture:P,bindTexture:V,unbindTexture:x,compressedTexImage2D:o,compressedTexImage3D:t,texImage2D:V0,texImage3D:n0,updateUBOMapping:d0,uniformBlockBinding:s0,texStorage2D:g0,texStorage3D:N0,texSubImage2D:c,texSubImage3D:T0,compressedTexSubImage2D:G0,compressedTexSubImage3D:M0,scissor:b0,viewport:B0,reset:N8}}function RN(J,Q,$,Z,K,Y,W){let X=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,H=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new Z0,N=new WeakMap,q,G=new WeakMap,D=!1;try{D=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(P){}function F(P,V){return D?new OffscreenCanvas(P,V):u6("canvas")}function R(P,V,x){let o=1,t=C0(P);if(t.width>x||t.height>x)o=x/Math.max(t.width,t.height);if(o<1)if(typeof HTMLImageElement!=="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&P instanceof VideoFrame){let c=Math.floor(o*t.width),T0=Math.floor(o*t.height);if(q===void 0)q=F(c,T0);let G0=V?F(c,T0):q;return G0.width=c,G0.height=T0,G0.getContext("2d").drawImage(P,0,0,c,T0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+t.width+"x"+t.height+") to ("+c+"x"+T0+")."),G0}else{if("data"in P)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+t.width+"x"+t.height+").");return P}return P}function E(P){return P.generateMipmaps}function O(P){J.generateMipmap(P)}function B(P){if(P.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(P.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function M(P,V,x,o,t=!1){if(P!==null){if(J[P]!==void 0)return J[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let c=V;if(V===J.RED){if(x===J.FLOAT)c=J.R32F;if(x===J.HALF_FLOAT)c=J.R16F;if(x===J.UNSIGNED_BYTE)c=J.R8}if(V===J.RED_INTEGER){if(x===J.UNSIGNED_BYTE)c=J.R8UI;if(x===J.UNSIGNED_SHORT)c=J.R16UI;if(x===J.UNSIGNED_INT)c=J.R32UI;if(x===J.BYTE)c=J.R8I;if(x===J.SHORT)c=J.R16I;if(x===J.INT)c=J.R32I}if(V===J.RG){if(x===J.FLOAT)c=J.RG32F;if(x===J.HALF_FLOAT)c=J.RG16F;if(x===J.UNSIGNED_BYTE)c=J.RG8}if(V===J.RG_INTEGER){if(x===J.UNSIGNED_BYTE)c=J.RG8UI;if(x===J.UNSIGNED_SHORT)c=J.RG16UI;if(x===J.UNSIGNED_INT)c=J.RG32UI;if(x===J.BYTE)c=J.RG8I;if(x===J.SHORT)c=J.RG16I;if(x===J.INT)c=J.RG32I}if(V===J.RGB_INTEGER){if(x===J.UNSIGNED_BYTE)c=J.RGB8UI;if(x===J.UNSIGNED_SHORT)c=J.RGB16UI;if(x===J.UNSIGNED_INT)c=J.RGB32UI;if(x===J.BYTE)c=J.RGB8I;if(x===J.SHORT)c=J.RGB16I;if(x===J.INT)c=J.RGB32I}if(V===J.RGBA_INTEGER){if(x===J.UNSIGNED_BYTE)c=J.RGBA8UI;if(x===J.UNSIGNED_SHORT)c=J.RGBA16UI;if(x===J.UNSIGNED_INT)c=J.RGBA32UI;if(x===J.BYTE)c=J.RGBA8I;if(x===J.SHORT)c=J.RGBA16I;if(x===J.INT)c=J.RGBA32I}if(V===J.RGB){if(x===J.UNSIGNED_INT_5_9_9_9_REV)c=J.RGB9_E5}if(V===J.RGBA){let T0=t?nQ:a0.getTransfer(o);if(x===J.FLOAT)c=J.RGBA32F;if(x===J.HALF_FLOAT)c=J.RGBA16F;if(x===J.UNSIGNED_BYTE)c=T0===W8?J.SRGB8_ALPHA8:J.RGBA8;if(x===J.UNSIGNED_SHORT_4_4_4_4)c=J.RGBA4;if(x===J.UNSIGNED_SHORT_5_5_5_1)c=J.RGB5_A1}if(c===J.R16F||c===J.R32F||c===J.RG16F||c===J.RG32F||c===J.RGBA16F||c===J.RGBA32F)Q.get("EXT_color_buffer_float");return c}function I(P,V){let x;if(P){if(V===null||V===L6||V===z6)x=J.DEPTH24_STENCIL8;else if(V===P9)x=J.DEPTH32F_STENCIL8;else if(V===e6)x=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(V===null||V===L6||V===z6)x=J.DEPTH_COMPONENT24;else if(V===P9)x=J.DEPTH_COMPONENT32F;else if(V===e6)x=J.DEPTH_COMPONENT16;return x}function S(P,V){if(E(P)===!0||P.isFramebufferTexture&&P.minFilter!==k6&&P.minFilter!==p9)return Math.log2(Math.max(V.width,V.height))+1;else if(P.mipmaps!==void 0&&P.mipmaps.length>0)return P.mipmaps.length;else if(P.isCompressedTexture&&Array.isArray(P.image))return V.mipmaps.length;else return 1}function _(P){let V=P.target;if(V.removeEventListener("dispose",_),v(V),V.isVideoTexture)N.delete(V)}function C(P){let V=P.target;V.removeEventListener("dispose",C),L(V)}function v(P){let V=Z.get(P);if(V.__webglInit===void 0)return;let x=P.source,o=G.get(x);if(o){let t=o[V.__cacheKey];if(t.usedTimes--,t.usedTimes===0)k(P);if(Object.keys(o).length===0)G.delete(x)}Z.remove(P)}function k(P){let V=Z.get(P);J.deleteTexture(V.__webglTexture);let x=P.source,o=G.get(x);delete o[V.__cacheKey],W.memory.textures--}function L(P){let V=Z.get(P);if(P.depthTexture)P.depthTexture.dispose(),Z.remove(P.depthTexture);if(P.isWebGLCubeRenderTarget)for(let o=0;o<6;o++){if(Array.isArray(V.__webglFramebuffer[o]))for(let t=0;t<V.__webglFramebuffer[o].length;t++)J.deleteFramebuffer(V.__webglFramebuffer[o][t]);else J.deleteFramebuffer(V.__webglFramebuffer[o]);if(V.__webglDepthbuffer)J.deleteRenderbuffer(V.__webglDepthbuffer[o])}else{if(Array.isArray(V.__webglFramebuffer))for(let o=0;o<V.__webglFramebuffer.length;o++)J.deleteFramebuffer(V.__webglFramebuffer[o]);else J.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer)J.deleteRenderbuffer(V.__webglDepthbuffer);if(V.__webglMultisampledFramebuffer)J.deleteFramebuffer(V.__webglMultisampledFramebuffer);if(V.__webglColorRenderbuffer){for(let o=0;o<V.__webglColorRenderbuffer.length;o++)if(V.__webglColorRenderbuffer[o])J.deleteRenderbuffer(V.__webglColorRenderbuffer[o])}if(V.__webglDepthRenderbuffer)J.deleteRenderbuffer(V.__webglDepthRenderbuffer)}let x=P.textures;for(let o=0,t=x.length;o<t;o++){let c=Z.get(x[o]);if(c.__webglTexture)J.deleteTexture(c.__webglTexture),W.memory.textures--;Z.remove(x[o])}Z.remove(P)}let T=0;function h(){T=0}function g(){let P=T;if(P>=K.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+K.maxTextures);return T+=1,P}function d(P){let V=[];return V.push(P.wrapS),V.push(P.wrapT),V.push(P.wrapR||0),V.push(P.magFilter),V.push(P.minFilter),V.push(P.anisotropy),V.push(P.internalFormat),V.push(P.format),V.push(P.type),V.push(P.generateMipmaps),V.push(P.premultiplyAlpha),V.push(P.flipY),V.push(P.unpackAlignment),V.push(P.colorSpace),V.join()}function u(P,V){let x=Z.get(P);if(P.isVideoTexture)v0(P);if(P.isRenderTargetTexture===!1&&P.version>0&&x.__version!==P.version){let o=P.image;if(o===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(o.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W0(x,P,V);return}}$.bindTexture(J.TEXTURE_2D,x.__webglTexture,J.TEXTURE0+V)}function l(P,V){let x=Z.get(P);if(P.version>0&&x.__version!==P.version){W0(x,P,V);return}$.bindTexture(J.TEXTURE_2D_ARRAY,x.__webglTexture,J.TEXTURE0+V)}function r(P,V){let x=Z.get(P);if(P.version>0&&x.__version!==P.version){W0(x,P,V);return}$.bindTexture(J.TEXTURE_3D,x.__webglTexture,J.TEXTURE0+V)}function j(P,V){let x=Z.get(P);if(P.version>0&&x.__version!==P.version){L0(x,P,V);return}$.bindTexture(J.TEXTURE_CUBE_MAP,x.__webglTexture,J.TEXTURE0+V)}let e={[r6]:J.REPEAT,[aZ]:J.CLAMP_TO_EDGE,[rZ]:J.MIRRORED_REPEAT},Q0={[k6]:J.NEAREST,[tZ]:J.NEAREST_MIPMAP_NEAREST,[t6]:J.NEAREST_MIPMAP_LINEAR,[p9]:J.LINEAR,[J7]:J.LINEAR_MIPMAP_NEAREST,[V6]:J.LINEAR_MIPMAP_LINEAR},w0={[GK]:J.NEVER,[MK]:J.ALWAYS,[DK]:J.LESS,[iQ]:J.LEQUAL,[EK]:J.EQUAL,[RK]:J.GEQUAL,[OK]:J.GREATER,[FK]:J.NOTEQUAL};function f0(P,V){if(V.type===P9&&Q.has("OES_texture_float_linear")===!1&&(V.magFilter===p9||V.magFilter===J7||V.magFilter===t6||V.magFilter===V6||V.minFilter===p9||V.minFilter===J7||V.minFilter===t6||V.minFilter===V6))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(P,J.TEXTURE_WRAP_S,e[V.wrapS]),J.texParameteri(P,J.TEXTURE_WRAP_T,e[V.wrapT]),P===J.TEXTURE_3D||P===J.TEXTURE_2D_ARRAY)J.texParameteri(P,J.TEXTURE_WRAP_R,e[V.wrapR]);if(J.texParameteri(P,J.TEXTURE_MAG_FILTER,Q0[V.magFilter]),J.texParameteri(P,J.TEXTURE_MIN_FILTER,Q0[V.minFilter]),V.compareFunction)J.texParameteri(P,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(P,J.TEXTURE_COMPARE_FUNC,w0[V.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(V.magFilter===k6)return;if(V.minFilter!==t6&&V.minFilter!==V6)return;if(V.type===P9&&Q.has("OES_texture_float_linear")===!1)return;if(V.anisotropy>1||Z.get(V).__currentAnisotropy){let x=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(P,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(V.anisotropy,K.getMaxAnisotropy())),Z.get(V).__currentAnisotropy=V.anisotropy}}}function s(P,V){let x=!1;if(P.__webglInit===void 0)P.__webglInit=!0,V.addEventListener("dispose",_);let o=V.source,t=G.get(o);if(t===void 0)t={},G.set(o,t);let c=d(V);if(c!==P.__cacheKey){if(t[c]===void 0)t[c]={texture:J.createTexture(),usedTimes:0},W.memory.textures++,x=!0;t[c].usedTimes++;let T0=t[P.__cacheKey];if(T0!==void 0){if(t[P.__cacheKey].usedTimes--,T0.usedTimes===0)k(V)}P.__cacheKey=c,P.__webglTexture=t[c].texture}return x}function W0(P,V,x){let o=J.TEXTURE_2D;if(V.isDataArrayTexture||V.isCompressedArrayTexture)o=J.TEXTURE_2D_ARRAY;if(V.isData3DTexture)o=J.TEXTURE_3D;let t=s(P,V),c=V.source;$.bindTexture(o,P.__webglTexture,J.TEXTURE0+x);let T0=Z.get(c);if(c.version!==T0.__version||t===!0){$.activeTexture(J.TEXTURE0+x);let G0=a0.getPrimaries(a0.workingColorSpace),M0=V.colorSpace===m9?null:a0.getPrimaries(V.colorSpace),g0=V.colorSpace===m9||G0===M0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,V.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,V.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,g0);let N0=R(V.image,!1,K.maxTextureSize);N0=E0(V,N0);let V0=Y.convert(V.format,V.colorSpace),n0=Y.convert(V.type),b0=M(V.internalFormat,V0,n0,V.colorSpace,V.isVideoTexture);f0(o,V);let B0,d0=V.mipmaps,s0=V.isVideoTexture!==!0,N8=T0.__version===void 0||t===!0,y=c.dataReady,X0=S(V,N0);if(V.isDepthTexture){if(b0=I(V.format===QJ,V.type),N8)if(s0)$.texStorage2D(J.TEXTURE_2D,1,b0,N0.width,N0.height);else $.texImage2D(J.TEXTURE_2D,0,b0,N0.width,N0.height,0,V0,n0,null)}else if(V.isDataTexture)if(d0.length>0){if(s0&&N8)$.texStorage2D(J.TEXTURE_2D,X0,b0,d0[0].width,d0[0].height);for(let i=0,a=d0.length;i<a;i++)if(B0=d0[i],s0){if(y)$.texSubImage2D(J.TEXTURE_2D,i,0,0,B0.width,B0.height,V0,n0,B0.data)}else $.texImage2D(J.TEXTURE_2D,i,b0,B0.width,B0.height,0,V0,n0,B0.data);V.generateMipmaps=!1}else if(s0){if(N8)$.texStorage2D(J.TEXTURE_2D,X0,b0,N0.width,N0.height);if(y)$.texSubImage2D(J.TEXTURE_2D,0,0,0,N0.width,N0.height,V0,n0,N0.data)}else $.texImage2D(J.TEXTURE_2D,0,b0,N0.width,N0.height,0,V0,n0,N0.data);else if(V.isCompressedTexture)if(V.isCompressedArrayTexture){if(s0&&N8)$.texStorage3D(J.TEXTURE_2D_ARRAY,X0,b0,d0[0].width,d0[0].height,N0.depth);for(let i=0,a=d0.length;i<a;i++)if(B0=d0[i],V.format!==Z9)if(V0!==null)if(s0){if(y)if(V.layerUpdates.size>0){let F0=I$(B0.width,B0.height,V.format,V.type);for(let O0 of V.layerUpdates){let l0=B0.data.subarray(O0*F0/B0.data.BYTES_PER_ELEMENT,(O0+1)*F0/B0.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,i,0,0,O0,B0.width,B0.height,1,V0,l0)}V.clearLayerUpdates()}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,i,0,0,0,B0.width,B0.height,N0.depth,V0,B0.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,i,b0,B0.width,B0.height,N0.depth,0,B0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(s0){if(y)$.texSubImage3D(J.TEXTURE_2D_ARRAY,i,0,0,0,B0.width,B0.height,N0.depth,V0,n0,B0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,i,b0,B0.width,B0.height,N0.depth,0,V0,n0,B0.data)}else{if(s0&&N8)$.texStorage2D(J.TEXTURE_2D,X0,b0,d0[0].width,d0[0].height);for(let i=0,a=d0.length;i<a;i++)if(B0=d0[i],V.format!==Z9)if(V0!==null)if(s0){if(y)$.compressedTexSubImage2D(J.TEXTURE_2D,i,0,0,B0.width,B0.height,V0,B0.data)}else $.compressedTexImage2D(J.TEXTURE_2D,i,b0,B0.width,B0.height,0,B0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(s0){if(y)$.texSubImage2D(J.TEXTURE_2D,i,0,0,B0.width,B0.height,V0,n0,B0.data)}else $.texImage2D(J.TEXTURE_2D,i,b0,B0.width,B0.height,0,V0,n0,B0.data)}else if(V.isDataArrayTexture)if(s0){if(N8)$.texStorage3D(J.TEXTURE_2D_ARRAY,X0,b0,N0.width,N0.height,N0.depth);if(y)if(V.layerUpdates.size>0){let i=I$(N0.width,N0.height,V.format,V.type);for(let a of V.layerUpdates){let F0=N0.data.subarray(a*i/N0.data.BYTES_PER_ELEMENT,(a+1)*i/N0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,a,N0.width,N0.height,1,V0,n0,F0)}V.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,N0.width,N0.height,N0.depth,V0,n0,N0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,b0,N0.width,N0.height,N0.depth,0,V0,n0,N0.data);else if(V.isData3DTexture)if(s0){if(N8)$.texStorage3D(J.TEXTURE_3D,X0,b0,N0.width,N0.height,N0.depth);if(y)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,N0.width,N0.height,N0.depth,V0,n0,N0.data)}else $.texImage3D(J.TEXTURE_3D,0,b0,N0.width,N0.height,N0.depth,0,V0,n0,N0.data);else if(V.isFramebufferTexture){if(N8)if(s0)$.texStorage2D(J.TEXTURE_2D,X0,b0,N0.width,N0.height);else{let{width:i,height:a}=N0;for(let F0=0;F0<X0;F0++)$.texImage2D(J.TEXTURE_2D,F0,b0,i,a,0,V0,n0,null),i>>=1,a>>=1}}else if(d0.length>0){if(s0&&N8){let i=C0(d0[0]);$.texStorage2D(J.TEXTURE_2D,X0,b0,i.width,i.height)}for(let i=0,a=d0.length;i<a;i++)if(B0=d0[i],s0){if(y)$.texSubImage2D(J.TEXTURE_2D,i,0,0,V0,n0,B0)}else $.texImage2D(J.TEXTURE_2D,i,b0,V0,n0,B0);V.generateMipmaps=!1}else if(s0){if(N8){let i=C0(N0);$.texStorage2D(J.TEXTURE_2D,X0,b0,i.width,i.height)}if(y)$.texSubImage2D(J.TEXTURE_2D,0,0,0,V0,n0,N0)}else $.texImage2D(J.TEXTURE_2D,0,b0,V0,n0,N0);if(E(V))O(o);if(T0.__version=c.version,V.onUpdate)V.onUpdate(V)}P.__version=V.version}function L0(P,V,x){if(V.image.length!==6)return;let o=s(P,V),t=V.source;$.bindTexture(J.TEXTURE_CUBE_MAP,P.__webglTexture,J.TEXTURE0+x);let c=Z.get(t);if(t.version!==c.__version||o===!0){$.activeTexture(J.TEXTURE0+x);let T0=a0.getPrimaries(a0.workingColorSpace),G0=V.colorSpace===m9?null:a0.getPrimaries(V.colorSpace),M0=V.colorSpace===m9||T0===G0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,V.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,V.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,M0);let g0=V.isCompressedTexture||V.image[0].isCompressedTexture,N0=V.image[0]&&V.image[0].isDataTexture,V0=[];for(let a=0;a<6;a++){if(!g0&&!N0)V0[a]=R(V.image[a],!0,K.maxCubemapSize);else V0[a]=N0?V.image[a].image:V.image[a];V0[a]=E0(V,V0[a])}let n0=V0[0],b0=Y.convert(V.format,V.colorSpace),B0=Y.convert(V.type),d0=M(V.internalFormat,b0,B0,V.colorSpace),s0=V.isVideoTexture!==!0,N8=c.__version===void 0||o===!0,y=t.dataReady,X0=S(V,n0);f0(J.TEXTURE_CUBE_MAP,V);let i;if(g0){if(s0&&N8)$.texStorage2D(J.TEXTURE_CUBE_MAP,X0,d0,n0.width,n0.height);for(let a=0;a<6;a++){i=V0[a].mipmaps;for(let F0=0;F0<i.length;F0++){let O0=i[F0];if(V.format!==Z9)if(b0!==null)if(s0){if(y)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,F0,0,0,O0.width,O0.height,b0,O0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,F0,d0,O0.width,O0.height,0,O0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(s0){if(y)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,F0,0,0,O0.width,O0.height,b0,B0,O0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,F0,d0,O0.width,O0.height,0,b0,B0,O0.data)}}}else{if(i=V.mipmaps,s0&&N8){if(i.length>0)X0++;let a=C0(V0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,X0,d0,a.width,a.height)}for(let a=0;a<6;a++)if(N0){if(s0){if(y)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,0,0,V0[a].width,V0[a].height,b0,B0,V0[a].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,d0,V0[a].width,V0[a].height,0,b0,B0,V0[a].data);for(let F0=0;F0<i.length;F0++){let l0=i[F0].image[a].image;if(s0){if(y)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,F0+1,0,0,l0.width,l0.height,b0,B0,l0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,F0+1,d0,l0.width,l0.height,0,b0,B0,l0.data)}}else{if(s0){if(y)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,0,0,b0,B0,V0[a])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,d0,b0,B0,V0[a]);for(let F0=0;F0<i.length;F0++){let O0=i[F0];if(s0){if(y)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,F0+1,0,0,b0,B0,O0.image[a])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,F0+1,d0,b0,B0,O0.image[a])}}}if(E(V))O(J.TEXTURE_CUBE_MAP);if(c.__version=t.version,V.onUpdate)V.onUpdate(V)}P.__version=V.version}function R0(P,V,x,o,t,c){let T0=Y.convert(x.format,x.colorSpace),G0=Y.convert(x.type),M0=M(x.internalFormat,T0,G0,x.colorSpace),g0=Z.get(V),N0=Z.get(x);if(N0.__renderTarget=V,!g0.__hasExternalTextures){let V0=Math.max(1,V.width>>c),n0=Math.max(1,V.height>>c);if(t===J.TEXTURE_3D||t===J.TEXTURE_2D_ARRAY)$.texImage3D(t,c,M0,V0,n0,V.depth,0,T0,G0,null);else $.texImage2D(t,c,M0,V0,n0,0,T0,G0,null)}if($.bindFramebuffer(J.FRAMEBUFFER,P),J0(V))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,o,t,N0.__webglTexture,0,A0(V));else if(t===J.TEXTURE_2D||t>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&t<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,o,t,N0.__webglTexture,c);$.bindFramebuffer(J.FRAMEBUFFER,null)}function U0(P,V,x){if(J.bindRenderbuffer(J.RENDERBUFFER,P),V.depthBuffer){let o=V.depthTexture,t=o&&o.isDepthTexture?o.type:null,c=I(V.stencilBuffer,t),T0=V.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,G0=A0(V);if(J0(V))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,G0,c,V.width,V.height);else if(x)J.renderbufferStorageMultisample(J.RENDERBUFFER,G0,c,V.width,V.height);else J.renderbufferStorage(J.RENDERBUFFER,c,V.width,V.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,T0,J.RENDERBUFFER,P)}else{let o=V.textures;for(let t=0;t<o.length;t++){let c=o[t],T0=Y.convert(c.format,c.colorSpace),G0=Y.convert(c.type),M0=M(c.internalFormat,T0,G0,c.colorSpace),g0=A0(V);if(x&&J0(V)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,g0,M0,V.width,V.height);else if(J0(V))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,g0,M0,V.width,V.height);else J.renderbufferStorage(J.RENDERBUFFER,M0,V.width,V.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function k0(P,V){if(V&&V.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if($.bindFramebuffer(J.FRAMEBUFFER,P),!(V.depthTexture&&V.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let o=Z.get(V.depthTexture);if(o.__renderTarget=V,!o.__webglTexture||V.depthTexture.image.width!==V.width||V.depthTexture.image.height!==V.height)V.depthTexture.image.width=V.width,V.depthTexture.image.height=V.height,V.depthTexture.needsUpdate=!0;u(V.depthTexture,0);let t=o.__webglTexture,c=A0(V);if(V.depthTexture.format===Q7)if(J0(V))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,t,0,c);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,t,0);else if(V.depthTexture.format===QJ)if(J0(V))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,t,0,c);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,t,0);else throw new Error("Unknown depthTexture format")}function x0(P){let V=Z.get(P),x=P.isWebGLCubeRenderTarget===!0;if(V.__boundDepthTexture!==P.depthTexture){let o=P.depthTexture;if(V.__depthDisposeCallback)V.__depthDisposeCallback();if(o){let t=()=>{delete V.__boundDepthTexture,delete V.__depthDisposeCallback,o.removeEventListener("dispose",t)};o.addEventListener("dispose",t),V.__depthDisposeCallback=t}V.__boundDepthTexture=o}if(P.depthTexture&&!V.__autoAllocateDepthBuffer){if(x)throw new Error("target.depthTexture not supported in Cube render targets");k0(V.__webglFramebuffer,P)}else if(x){V.__webglDepthbuffer=[];for(let o=0;o<6;o++)if($.bindFramebuffer(J.FRAMEBUFFER,V.__webglFramebuffer[o]),V.__webglDepthbuffer[o]===void 0)V.__webglDepthbuffer[o]=J.createRenderbuffer(),U0(V.__webglDepthbuffer[o],P,!1);else{let t=P.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,c=V.__webglDepthbuffer[o];J.bindRenderbuffer(J.RENDERBUFFER,c),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,c)}}else if($.bindFramebuffer(J.FRAMEBUFFER,V.__webglFramebuffer),V.__webglDepthbuffer===void 0)V.__webglDepthbuffer=J.createRenderbuffer(),U0(V.__webglDepthbuffer,P,!1);else{let o=P.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,t=V.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,t),J.framebufferRenderbuffer(J.FRAMEBUFFER,o,J.RENDERBUFFER,t)}$.bindFramebuffer(J.FRAMEBUFFER,null)}function P0(P,V,x){let o=Z.get(P);if(V!==void 0)R0(o.__webglFramebuffer,P,P.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(x!==void 0)x0(P)}function n(P){let V=P.texture,x=Z.get(P),o=Z.get(V);P.addEventListener("dispose",C);let t=P.textures,c=P.isWebGLCubeRenderTarget===!0,T0=t.length>1;if(!T0){if(o.__webglTexture===void 0)o.__webglTexture=J.createTexture();o.__version=V.version,W.memory.textures++}if(c){x.__webglFramebuffer=[];for(let G0=0;G0<6;G0++)if(V.mipmaps&&V.mipmaps.length>0){x.__webglFramebuffer[G0]=[];for(let M0=0;M0<V.mipmaps.length;M0++)x.__webglFramebuffer[G0][M0]=J.createFramebuffer()}else x.__webglFramebuffer[G0]=J.createFramebuffer()}else{if(V.mipmaps&&V.mipmaps.length>0){x.__webglFramebuffer=[];for(let G0=0;G0<V.mipmaps.length;G0++)x.__webglFramebuffer[G0]=J.createFramebuffer()}else x.__webglFramebuffer=J.createFramebuffer();if(T0)for(let G0=0,M0=t.length;G0<M0;G0++){let g0=Z.get(t[G0]);if(g0.__webglTexture===void 0)g0.__webglTexture=J.createTexture(),W.memory.textures++}if(P.samples>0&&J0(P)===!1){x.__webglMultisampledFramebuffer=J.createFramebuffer(),x.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,x.__webglMultisampledFramebuffer);for(let G0=0;G0<t.length;G0++){let M0=t[G0];x.__webglColorRenderbuffer[G0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,x.__webglColorRenderbuffer[G0]);let g0=Y.convert(M0.format,M0.colorSpace),N0=Y.convert(M0.type),V0=M(M0.internalFormat,g0,N0,M0.colorSpace,P.isXRRenderTarget===!0),n0=A0(P);J.renderbufferStorageMultisample(J.RENDERBUFFER,n0,V0,P.width,P.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.RENDERBUFFER,x.__webglColorRenderbuffer[G0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),P.depthBuffer)x.__webglDepthRenderbuffer=J.createRenderbuffer(),U0(x.__webglDepthRenderbuffer,P,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(c){$.bindTexture(J.TEXTURE_CUBE_MAP,o.__webglTexture),f0(J.TEXTURE_CUBE_MAP,V);for(let G0=0;G0<6;G0++)if(V.mipmaps&&V.mipmaps.length>0)for(let M0=0;M0<V.mipmaps.length;M0++)R0(x.__webglFramebuffer[G0][M0],P,V,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,M0);else R0(x.__webglFramebuffer[G0],P,V,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,0);if(E(V))O(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(T0){for(let G0=0,M0=t.length;G0<M0;G0++){let g0=t[G0],N0=Z.get(g0);if($.bindTexture(J.TEXTURE_2D,N0.__webglTexture),f0(J.TEXTURE_2D,g0),R0(x.__webglFramebuffer,P,g0,J.COLOR_ATTACHMENT0+G0,J.TEXTURE_2D,0),E(g0))O(J.TEXTURE_2D)}$.unbindTexture()}else{let G0=J.TEXTURE_2D;if(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)G0=P.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(G0,o.__webglTexture),f0(G0,V),V.mipmaps&&V.mipmaps.length>0)for(let M0=0;M0<V.mipmaps.length;M0++)R0(x.__webglFramebuffer[M0],P,V,J.COLOR_ATTACHMENT0,G0,M0);else R0(x.__webglFramebuffer,P,V,J.COLOR_ATTACHMENT0,G0,0);if(E(V))O(G0);$.unbindTexture()}if(P.depthBuffer)x0(P)}function Y0(P){let V=P.textures;for(let x=0,o=V.length;x<o;x++){let t=V[x];if(E(t)){let c=B(P),T0=Z.get(t).__webglTexture;$.bindTexture(c,T0),O(c),$.unbindTexture()}}}let w=[],_0=[];function H0(P){if(P.samples>0){if(J0(P)===!1){let{textures:V,width:x,height:o}=P,t=J.COLOR_BUFFER_BIT,c=P.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,T0=Z.get(P),G0=V.length>1;if(G0)for(let M0=0;M0<V.length;M0++)$.bindFramebuffer(J.FRAMEBUFFER,T0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+M0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,T0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+M0,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,T0.__webglMultisampledFramebuffer),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,T0.__webglFramebuffer);for(let M0=0;M0<V.length;M0++){if(P.resolveDepthBuffer){if(P.depthBuffer)t|=J.DEPTH_BUFFER_BIT;if(P.stencilBuffer&&P.resolveStencilBuffer)t|=J.STENCIL_BUFFER_BIT}if(G0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,T0.__webglColorRenderbuffer[M0]);let g0=Z.get(V[M0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,g0,0)}if(J.blitFramebuffer(0,0,x,o,0,0,x,o,t,J.NEAREST),H===!0){if(w.length=0,_0.length=0,w.push(J.COLOR_ATTACHMENT0+M0),P.depthBuffer&&P.resolveDepthBuffer===!1)w.push(c),_0.push(c),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,_0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,w)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),G0)for(let M0=0;M0<V.length;M0++){$.bindFramebuffer(J.FRAMEBUFFER,T0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+M0,J.RENDERBUFFER,T0.__webglColorRenderbuffer[M0]);let g0=Z.get(V[M0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,T0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+M0,J.TEXTURE_2D,g0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,T0.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&H){let V=P.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[V])}}}function A0(P){return Math.min(K.maxSamples,P.samples)}function J0(P){let V=Z.get(P);return P.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&V.__useRenderToTexture!==!1}function v0(P){let V=W.render.frame;if(N.get(P)!==V)N.set(P,V),P.update()}function E0(P,V){let{colorSpace:x,format:o,type:t}=P;if(P.isCompressedTexture===!0||P.isVideoTexture===!0)return V;if(x!==$J&&x!==m9)if(a0.getTransfer(x)===W8){if(o!==Z9||t!==A9)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",x);return V}function C0(P){if(typeof HTMLImageElement!=="undefined"&&P instanceof HTMLImageElement)U.width=P.naturalWidth||P.width,U.height=P.naturalHeight||P.height;else if(typeof VideoFrame!=="undefined"&&P instanceof VideoFrame)U.width=P.displayWidth,U.height=P.displayHeight;else U.width=P.width,U.height=P.height;return U}this.allocateTextureUnit=g,this.resetTextureUnits=h,this.setTexture2D=u,this.setTexture2DArray=l,this.setTexture3D=r,this.setTextureCube=j,this.rebindTextures=P0,this.setupRenderTarget=n,this.updateRenderTargetMipmap=Y0,this.updateMultisampleRenderTarget=H0,this.setupDepthRenderbuffer=x0,this.setupFrameBufferTexture=R0,this.useMultisampledRTT=J0}function MN(J,Q){function $(Z,K=m9){let Y,W=a0.getTransfer(K);if(Z===A9)return J.UNSIGNED_BYTE;if(Z===FQ)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===RQ)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===QK)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===eZ)return J.BYTE;if(Z===JK)return J.SHORT;if(Z===e6)return J.UNSIGNED_SHORT;if(Z===OQ)return J.INT;if(Z===L6)return J.UNSIGNED_INT;if(Z===P9)return J.FLOAT;if(Z===JJ)return J.HALF_FLOAT;if(Z===$K)return J.ALPHA;if(Z===ZK)return J.RGB;if(Z===Z9)return J.RGBA;if(Z===KK)return J.LUMINANCE;if(Z===YK)return J.LUMINANCE_ALPHA;if(Z===Q7)return J.DEPTH_COMPONENT;if(Z===QJ)return J.DEPTH_STENCIL;if(Z===WK)return J.RED;if(Z===MQ)return J.RED_INTEGER;if(Z===XK)return J.RG;if(Z===kQ)return J.RG_INTEGER;if(Z===VQ)return J.RGBA_INTEGER;if(Z===$7||Z===Z7||Z===K7||Z===Y7)if(W===W8)if(Y=Q.get("WEBGL_compressed_texture_s3tc_srgb"),Y!==null){if(Z===$7)return Y.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===Z7)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===K7)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===Y7)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Y=Q.get("WEBGL_compressed_texture_s3tc"),Y!==null){if(Z===$7)return Y.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===Z7)return Y.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===K7)return Y.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===Y7)return Y.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===LQ||Z===zQ||Z===BQ||Z===IQ)if(Y=Q.get("WEBGL_compressed_texture_pvrtc"),Y!==null){if(Z===LQ)return Y.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===zQ)return Y.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===BQ)return Y.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===IQ)return Y.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===_Q||Z===wQ||Z===CQ)if(Y=Q.get("WEBGL_compressed_texture_etc"),Y!==null){if(Z===_Q||Z===wQ)return W===W8?Y.COMPRESSED_SRGB8_ETC2:Y.COMPRESSED_RGB8_ETC2;if(Z===CQ)return W===W8?Y.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Y.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(Z===AQ||Z===PQ||Z===TQ||Z===SQ||Z===jQ||Z===yQ||Z===fQ||Z===vQ||Z===bQ||Z===hQ||Z===xQ||Z===gQ||Z===pQ||Z===mQ)if(Y=Q.get("WEBGL_compressed_texture_astc"),Y!==null){if(Z===AQ)return W===W8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Y.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===PQ)return W===W8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Y.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===TQ)return W===W8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Y.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===SQ)return W===W8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Y.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===jQ)return W===W8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Y.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===yQ)return W===W8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Y.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===fQ)return W===W8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Y.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===vQ)return W===W8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Y.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===bQ)return W===W8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Y.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===hQ)return W===W8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Y.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===xQ)return W===W8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Y.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===gQ)return W===W8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Y.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===pQ)return W===W8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Y.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===mQ)return W===W8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Y.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===W7||Z===dQ||Z===lQ)if(Y=Q.get("EXT_texture_compression_bptc"),Y!==null){if(Z===W7)return W===W8?Y.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Y.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===dQ)return Y.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===lQ)return Y.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===UK||Z===uQ||Z===cQ||Z===sQ)if(Y=Q.get("EXT_texture_compression_rgtc"),Y!==null){if(Z===W7)return Y.COMPRESSED_RED_RGTC1_EXT;if(Z===uQ)return Y.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===cQ)return Y.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===sQ)return Y.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===z6)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var kN={type:"move"};class S7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new U8,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new U8,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new U8,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,Y=null,W=this._targetRay,X=this._grip,H=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(H&&J.hand){Y=!0;for(let F of J.hand.values()){let R=Q.getJointPose(F,$),E=this._getHandJoint(H,F);if(R!==null)E.matrix.fromArray(R.transform.matrix),E.matrix.decompose(E.position,E.rotation,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=R.radius;E.visible=R!==null}let U=H.joints["index-finger-tip"],N=H.joints["thumb-tip"],q=U.position.distanceTo(N.position),G=0.02,D=0.005;if(H.inputState.pinching&&q>G+D)H.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!H.inputState.pinching&&q<=G-D)H.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(X.matrix.fromArray(K.transform.matrix),X.matrix.decompose(X.position,X.rotation,X.scale),X.matrixWorldNeedsUpdate=!0,K.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(K.linearVelocity);else X.hasLinearVelocity=!1;if(K.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(K.angularVelocity);else X.hasAngularVelocity=!1}}if(W!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(W.matrix.fromArray(Z.transform.matrix),W.matrix.decompose(W.position,W.rotation,W.scale),W.matrixWorldNeedsUpdate=!0,Z.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy(Z.linearVelocity);else W.hasLinearVelocity=!1;if(Z.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy(Z.angularVelocity);else W.hasAngularVelocity=!1;this.dispatchEvent(kN)}}}if(W!==null)W.visible=Z!==null;if(X!==null)X.visible=K!==null;if(H!==null)H.visible=Y!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new U8;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var VN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LN=`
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

}`;class DY{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q,$){if(this.texture===null){let Z=new C8,K=J.properties.get(Z);if(K.__webglTexture=Q.texture,Q.depthNear!==$.depthNear||Q.depthFar!==$.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new K9({vertexShader:VN,fragmentShader:LN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new K0(new x8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class EY extends F9{constructor(J,Q){super();let $=this,Z=null,K=1,Y=null,W="local-floor",X=1,H=null,U=null,N=null,q=null,G=null,D=null,F=new DY,R=Q.getContextAttributes(),E=null,O=null,B=[],M=[],I=new Z0,S=null,_=new B8;_.viewport=new K8;let C=new B8;C.viewport=new K8;let v=[_,C],k=new L$,L=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(s){let W0=B[s];if(W0===void 0)W0=new S7,B[s]=W0;return W0.getTargetRaySpace()},this.getControllerGrip=function(s){let W0=B[s];if(W0===void 0)W0=new S7,B[s]=W0;return W0.getGripSpace()},this.getHand=function(s){let W0=B[s];if(W0===void 0)W0=new S7,B[s]=W0;return W0.getHandSpace()};function h(s){let W0=M.indexOf(s.inputSource);if(W0===-1)return;let L0=B[W0];if(L0!==void 0)L0.update(s.inputSource,s.frame,H||Y),L0.dispatchEvent({type:s.type,data:s.inputSource})}function g(){Z.removeEventListener("select",h),Z.removeEventListener("selectstart",h),Z.removeEventListener("selectend",h),Z.removeEventListener("squeeze",h),Z.removeEventListener("squeezestart",h),Z.removeEventListener("squeezeend",h),Z.removeEventListener("end",g),Z.removeEventListener("inputsourceschange",d);for(let s=0;s<B.length;s++){let W0=M[s];if(W0===null)continue;M[s]=null,B[s].disconnect(W0)}L=null,T=null,F.reset(),J.setRenderTarget(E),G=null,q=null,N=null,Z=null,O=null,f0.stop(),$.isPresenting=!1,J.setPixelRatio(S),J.setSize(I.width,I.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(s){if(K=s,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(s){if(W=s,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return H||Y},this.setReferenceSpace=function(s){H=s},this.getBaseLayer=function(){return q!==null?q:G},this.getBinding=function(){return N},this.getFrame=function(){return D},this.getSession=function(){return Z},this.setSession=async function(s){if(Z=s,Z!==null){if(E=J.getRenderTarget(),Z.addEventListener("select",h),Z.addEventListener("selectstart",h),Z.addEventListener("selectend",h),Z.addEventListener("squeeze",h),Z.addEventListener("squeezestart",h),Z.addEventListener("squeezeend",h),Z.addEventListener("end",g),Z.addEventListener("inputsourceschange",d),R.xrCompatible!==!0)await Q.makeXRCompatible();if(S=J.getPixelRatio(),J.getSize(I),!(Z.enabledFeatures!==void 0&&Z.enabledFeatures.includes("layers"))){let L0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:K};G=new XRWebGLLayer(Z,Q,L0),Z.updateRenderState({baseLayer:G}),J.setPixelRatio(1),J.setSize(G.framebufferWidth,G.framebufferHeight,!1),O=new R9(G.framebufferWidth,G.framebufferHeight,{format:Z9,type:A9,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil})}else{let L0=null,R0=null,U0=null;if(R.depth)U0=R.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,L0=R.stencil?QJ:Q7,R0=R.stencil?z6:L6;let k0={colorFormat:Q.RGBA8,depthFormat:U0,scaleFactor:K};N=new XRWebGLBinding(Z,Q),q=N.createProjectionLayer(k0),Z.updateRenderState({layers:[q]}),J.setPixelRatio(1),J.setSize(q.textureWidth,q.textureHeight,!1),O=new R9(q.textureWidth,q.textureHeight,{format:Z9,type:A9,depthTexture:new O7(q.textureWidth,q.textureHeight,R0,void 0,void 0,void 0,void 0,void 0,void 0,L0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:q.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(X),H=null,Y=await Z.requestReferenceSpace(W),f0.setContext(Z),f0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return F.getDepthTexture()};function d(s){for(let W0=0;W0<s.removed.length;W0++){let L0=s.removed[W0],R0=M.indexOf(L0);if(R0>=0)M[R0]=null,B[R0].disconnect(L0)}for(let W0=0;W0<s.added.length;W0++){let L0=s.added[W0],R0=M.indexOf(L0);if(R0===-1){for(let k0=0;k0<B.length;k0++)if(k0>=M.length){M.push(L0),R0=k0;break}else if(M[k0]===null){M[k0]=L0,R0=k0;break}if(R0===-1)break}let U0=B[R0];if(U0)U0.connect(L0)}}let u=new A,l=new A;function r(s,W0,L0){u.setFromMatrixPosition(W0.matrixWorld),l.setFromMatrixPosition(L0.matrixWorld);let R0=u.distanceTo(l),U0=W0.projectionMatrix.elements,k0=L0.projectionMatrix.elements,x0=U0[14]/(U0[10]-1),P0=U0[14]/(U0[10]+1),n=(U0[9]+1)/U0[5],Y0=(U0[9]-1)/U0[5],w=(U0[8]-1)/U0[0],_0=(k0[8]+1)/k0[0],H0=x0*w,A0=x0*_0,J0=R0/(-w+_0),v0=J0*-w;if(W0.matrixWorld.decompose(s.position,s.quaternion,s.scale),s.translateX(v0),s.translateZ(J0),s.matrixWorld.compose(s.position,s.quaternion,s.scale),s.matrixWorldInverse.copy(s.matrixWorld).invert(),U0[10]===-1)s.projectionMatrix.copy(W0.projectionMatrix),s.projectionMatrixInverse.copy(W0.projectionMatrixInverse);else{let E0=x0+J0,C0=P0+J0,P=H0-v0,V=A0+(R0-v0),x=n*P0/C0*E0,o=Y0*P0/C0*E0;s.projectionMatrix.makePerspective(P,V,x,o,E0,C0),s.projectionMatrixInverse.copy(s.projectionMatrix).invert()}}function j(s,W0){if(W0===null)s.matrixWorld.copy(s.matrix);else s.matrixWorld.multiplyMatrices(W0.matrixWorld,s.matrix);s.matrixWorldInverse.copy(s.matrixWorld).invert()}this.updateCamera=function(s){if(Z===null)return;let{near:W0,far:L0}=s;if(F.texture!==null){if(F.depthNear>0)W0=F.depthNear;if(F.depthFar>0)L0=F.depthFar}if(k.near=C.near=_.near=W0,k.far=C.far=_.far=L0,L!==k.near||T!==k.far)Z.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,T=k.far;_.layers.mask=s.layers.mask|2,C.layers.mask=s.layers.mask|4,k.layers.mask=_.layers.mask|C.layers.mask;let R0=s.parent,U0=k.cameras;j(k,R0);for(let k0=0;k0<U0.length;k0++)j(U0[k0],R0);if(U0.length===2)r(k,_,C);else k.projectionMatrix.copy(_.projectionMatrix);e(s,k,R0)};function e(s,W0,L0){if(L0===null)s.matrix.copy(W0.matrixWorld);else s.matrix.copy(L0.matrixWorld),s.matrix.invert(),s.matrix.multiply(W0.matrixWorld);if(s.matrix.decompose(s.position,s.quaternion,s.scale),s.updateMatrixWorld(!0),s.projectionMatrix.copy(W0.projectionMatrix),s.projectionMatrixInverse.copy(W0.projectionMatrixInverse),s.isPerspectiveCamera)s.fov=h9*2*Math.atan(1/s.projectionMatrix.elements[5]),s.zoom=1}this.getCamera=function(){return k},this.getFoveation=function(){if(q===null&&G===null)return;return X},this.setFoveation=function(s){if(X=s,q!==null)q.fixedFoveation=s;if(G!==null&&G.fixedFoveation!==void 0)G.fixedFoveation=s},this.hasDepthSensing=function(){return F.texture!==null},this.getDepthSensingMesh=function(){return F.getMesh(k)};let Q0=null;function w0(s,W0){if(U=W0.getViewerPose(H||Y),D=W0,U!==null){let L0=U.views;if(G!==null)J.setRenderTargetFramebuffer(O,G.framebuffer),J.setRenderTarget(O);let R0=!1;if(L0.length!==k.cameras.length)k.cameras.length=0,R0=!0;for(let k0=0;k0<L0.length;k0++){let x0=L0[k0],P0=null;if(G!==null)P0=G.getViewport(x0);else{let Y0=N.getViewSubImage(q,x0);if(P0=Y0.viewport,k0===0)J.setRenderTargetTextures(O,Y0.colorTexture,q.ignoreDepthValues?void 0:Y0.depthStencilTexture),J.setRenderTarget(O)}let n=v[k0];if(n===void 0)n=new B8,n.layers.enable(k0),n.viewport=new K8,v[k0]=n;if(n.matrix.fromArray(x0.transform.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.projectionMatrix.fromArray(x0.projectionMatrix),n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),n.viewport.set(P0.x,P0.y,P0.width,P0.height),k0===0)k.matrix.copy(n.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale);if(R0===!0)k.cameras.push(n)}let U0=Z.enabledFeatures;if(U0&&U0.includes("depth-sensing")){let k0=N.getDepthInformation(L0[0]);if(k0&&k0.isValid&&k0.texture)F.init(J,k0,Z.renderState)}}for(let L0=0;L0<B.length;L0++){let R0=M[L0],U0=B[L0];if(R0!==null&&U0!==void 0)U0.update(R0,W0,H||Y)}if(Q0)Q0(s,W0);if(W0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:W0});D=null}let f0=new ZY;f0.setAnimationLoop(w0),this.setAnimationLoop=function(s){Q0=s},this.dispose=function(){}}}var r9=new t8,zN=new X8;function BN(J,Q){function $(E,O){if(E.matrixAutoUpdate===!0)E.updateMatrix();O.value.copy(E.matrix)}function Z(E,O){if(O.color.getRGB(E.fogColor.value,$$(J)),O.isFog)E.fogNear.value=O.near,E.fogFar.value=O.far;else if(O.isFogExp2)E.fogDensity.value=O.density}function K(E,O,B,M,I){if(O.isMeshBasicMaterial)Y(E,O);else if(O.isMeshLambertMaterial)Y(E,O);else if(O.isMeshToonMaterial)Y(E,O),q(E,O);else if(O.isMeshPhongMaterial)Y(E,O),N(E,O);else if(O.isMeshStandardMaterial){if(Y(E,O),G(E,O),O.isMeshPhysicalMaterial)D(E,O,I)}else if(O.isMeshMatcapMaterial)Y(E,O),F(E,O);else if(O.isMeshDepthMaterial)Y(E,O);else if(O.isMeshDistanceMaterial)Y(E,O),R(E,O);else if(O.isMeshNormalMaterial)Y(E,O);else if(O.isLineBasicMaterial){if(W(E,O),O.isLineDashedMaterial)X(E,O)}else if(O.isPointsMaterial)H(E,O,B,M);else if(O.isSpriteMaterial)U(E,O);else if(O.isShadowMaterial)E.color.value.copy(O.color),E.opacity.value=O.opacity;else if(O.isShaderMaterial)O.uniformsNeedUpdate=!1}function Y(E,O){if(E.opacity.value=O.opacity,O.color)E.diffuse.value.copy(O.color);if(O.emissive)E.emissive.value.copy(O.emissive).multiplyScalar(O.emissiveIntensity);if(O.map)E.map.value=O.map,$(O.map,E.mapTransform);if(O.alphaMap)E.alphaMap.value=O.alphaMap,$(O.alphaMap,E.alphaMapTransform);if(O.bumpMap){if(E.bumpMap.value=O.bumpMap,$(O.bumpMap,E.bumpMapTransform),E.bumpScale.value=O.bumpScale,O.side===S8)E.bumpScale.value*=-1}if(O.normalMap){if(E.normalMap.value=O.normalMap,$(O.normalMap,E.normalMapTransform),E.normalScale.value.copy(O.normalScale),O.side===S8)E.normalScale.value.negate()}if(O.displacementMap)E.displacementMap.value=O.displacementMap,$(O.displacementMap,E.displacementMapTransform),E.displacementScale.value=O.displacementScale,E.displacementBias.value=O.displacementBias;if(O.emissiveMap)E.emissiveMap.value=O.emissiveMap,$(O.emissiveMap,E.emissiveMapTransform);if(O.specularMap)E.specularMap.value=O.specularMap,$(O.specularMap,E.specularMapTransform);if(O.alphaTest>0)E.alphaTest.value=O.alphaTest;let B=Q.get(O),M=B.envMap,I=B.envMapRotation;if(M){if(E.envMap.value=M,r9.copy(I),r9.x*=-1,r9.y*=-1,r9.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1)r9.y*=-1,r9.z*=-1;E.envMapRotation.value.setFromMatrix4(zN.makeRotationFromEuler(r9)),E.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,E.reflectivity.value=O.reflectivity,E.ior.value=O.ior,E.refractionRatio.value=O.refractionRatio}if(O.lightMap)E.lightMap.value=O.lightMap,E.lightMapIntensity.value=O.lightMapIntensity,$(O.lightMap,E.lightMapTransform);if(O.aoMap)E.aoMap.value=O.aoMap,E.aoMapIntensity.value=O.aoMapIntensity,$(O.aoMap,E.aoMapTransform)}function W(E,O){if(E.diffuse.value.copy(O.color),E.opacity.value=O.opacity,O.map)E.map.value=O.map,$(O.map,E.mapTransform)}function X(E,O){E.dashSize.value=O.dashSize,E.totalSize.value=O.dashSize+O.gapSize,E.scale.value=O.scale}function H(E,O,B,M){if(E.diffuse.value.copy(O.color),E.opacity.value=O.opacity,E.size.value=O.size*B,E.scale.value=M*0.5,O.map)E.map.value=O.map,$(O.map,E.uvTransform);if(O.alphaMap)E.alphaMap.value=O.alphaMap,$(O.alphaMap,E.alphaMapTransform);if(O.alphaTest>0)E.alphaTest.value=O.alphaTest}function U(E,O){if(E.diffuse.value.copy(O.color),E.opacity.value=O.opacity,E.rotation.value=O.rotation,O.map)E.map.value=O.map,$(O.map,E.mapTransform);if(O.alphaMap)E.alphaMap.value=O.alphaMap,$(O.alphaMap,E.alphaMapTransform);if(O.alphaTest>0)E.alphaTest.value=O.alphaTest}function N(E,O){E.specular.value.copy(O.specular),E.shininess.value=Math.max(O.shininess,0.0001)}function q(E,O){if(O.gradientMap)E.gradientMap.value=O.gradientMap}function G(E,O){if(E.metalness.value=O.metalness,O.metalnessMap)E.metalnessMap.value=O.metalnessMap,$(O.metalnessMap,E.metalnessMapTransform);if(E.roughness.value=O.roughness,O.roughnessMap)E.roughnessMap.value=O.roughnessMap,$(O.roughnessMap,E.roughnessMapTransform);if(O.envMap)E.envMapIntensity.value=O.envMapIntensity}function D(E,O,B){if(E.ior.value=O.ior,O.sheen>0){if(E.sheenColor.value.copy(O.sheenColor).multiplyScalar(O.sheen),E.sheenRoughness.value=O.sheenRoughness,O.sheenColorMap)E.sheenColorMap.value=O.sheenColorMap,$(O.sheenColorMap,E.sheenColorMapTransform);if(O.sheenRoughnessMap)E.sheenRoughnessMap.value=O.sheenRoughnessMap,$(O.sheenRoughnessMap,E.sheenRoughnessMapTransform)}if(O.clearcoat>0){if(E.clearcoat.value=O.clearcoat,E.clearcoatRoughness.value=O.clearcoatRoughness,O.clearcoatMap)E.clearcoatMap.value=O.clearcoatMap,$(O.clearcoatMap,E.clearcoatMapTransform);if(O.clearcoatRoughnessMap)E.clearcoatRoughnessMap.value=O.clearcoatRoughnessMap,$(O.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform);if(O.clearcoatNormalMap){if(E.clearcoatNormalMap.value=O.clearcoatNormalMap,$(O.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(O.clearcoatNormalScale),O.side===S8)E.clearcoatNormalScale.value.negate()}}if(O.dispersion>0)E.dispersion.value=O.dispersion;if(O.iridescence>0){if(E.iridescence.value=O.iridescence,E.iridescenceIOR.value=O.iridescenceIOR,E.iridescenceThicknessMinimum.value=O.iridescenceThicknessRange[0],E.iridescenceThicknessMaximum.value=O.iridescenceThicknessRange[1],O.iridescenceMap)E.iridescenceMap.value=O.iridescenceMap,$(O.iridescenceMap,E.iridescenceMapTransform);if(O.iridescenceThicknessMap)E.iridescenceThicknessMap.value=O.iridescenceThicknessMap,$(O.iridescenceThicknessMap,E.iridescenceThicknessMapTransform)}if(O.transmission>0){if(E.transmission.value=O.transmission,E.transmissionSamplerMap.value=B.texture,E.transmissionSamplerSize.value.set(B.width,B.height),O.transmissionMap)E.transmissionMap.value=O.transmissionMap,$(O.transmissionMap,E.transmissionMapTransform);if(E.thickness.value=O.thickness,O.thicknessMap)E.thicknessMap.value=O.thicknessMap,$(O.thicknessMap,E.thicknessMapTransform);E.attenuationDistance.value=O.attenuationDistance,E.attenuationColor.value.copy(O.attenuationColor)}if(O.anisotropy>0){if(E.anisotropyVector.value.set(O.anisotropy*Math.cos(O.anisotropyRotation),O.anisotropy*Math.sin(O.anisotropyRotation)),O.anisotropyMap)E.anisotropyMap.value=O.anisotropyMap,$(O.anisotropyMap,E.anisotropyMapTransform)}if(E.specularIntensity.value=O.specularIntensity,E.specularColor.value.copy(O.specularColor),O.specularColorMap)E.specularColorMap.value=O.specularColorMap,$(O.specularColorMap,E.specularColorMapTransform);if(O.specularIntensityMap)E.specularIntensityMap.value=O.specularIntensityMap,$(O.specularIntensityMap,E.specularIntensityMapTransform)}function F(E,O){if(O.matcap)E.matcap.value=O.matcap}function R(E,O){let B=Q.get(O).light;E.referencePosition.value.setFromMatrixPosition(B.matrixWorld),E.nearDistance.value=B.shadow.camera.near,E.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function IN(J,Q,$,Z){let K={},Y={},W=[],X=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function H(B,M){let I=M.program;Z.uniformBlockBinding(B,I)}function U(B,M){let I=K[B.id];if(I===void 0)F(B),I=N(B),K[B.id]=I,B.addEventListener("dispose",E);let S=M.program;Z.updateUBOMapping(B,S);let _=Q.render.frame;if(Y[B.id]!==_)G(B),Y[B.id]=_}function N(B){let M=q();B.__bindingPointIndex=M;let I=J.createBuffer(),S=B.__size,_=B.usage;return J.bindBuffer(J.UNIFORM_BUFFER,I),J.bufferData(J.UNIFORM_BUFFER,S,_),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,M,I),I}function q(){for(let B=0;B<X;B++)if(W.indexOf(B)===-1)return W.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function G(B){let M=K[B.id],I=B.uniforms,S=B.__cache;J.bindBuffer(J.UNIFORM_BUFFER,M);for(let _=0,C=I.length;_<C;_++){let v=Array.isArray(I[_])?I[_]:[I[_]];for(let k=0,L=v.length;k<L;k++){let T=v[k];if(D(T,_,k,S)===!0){let h=T.__offset,g=Array.isArray(T.value)?T.value:[T.value],d=0;for(let u=0;u<g.length;u++){let l=g[u],r=R(l);if(typeof l==="number"||typeof l==="boolean")T.__data[0]=l,J.bufferSubData(J.UNIFORM_BUFFER,h+d,T.__data);else if(l.isMatrix3)T.__data[0]=l.elements[0],T.__data[1]=l.elements[1],T.__data[2]=l.elements[2],T.__data[3]=0,T.__data[4]=l.elements[3],T.__data[5]=l.elements[4],T.__data[6]=l.elements[5],T.__data[7]=0,T.__data[8]=l.elements[6],T.__data[9]=l.elements[7],T.__data[10]=l.elements[8],T.__data[11]=0;else l.toArray(T.__data,d),d+=r.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,h,T.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function D(B,M,I,S){let _=B.value,C=M+"_"+I;if(S[C]===void 0){if(typeof _==="number"||typeof _==="boolean")S[C]=_;else S[C]=_.clone();return!0}else{let v=S[C];if(typeof _==="number"||typeof _==="boolean"){if(v!==_)return S[C]=_,!0}else if(v.equals(_)===!1)return v.copy(_),!0}return!1}function F(B){let M=B.uniforms,I=0,S=16;for(let C=0,v=M.length;C<v;C++){let k=Array.isArray(M[C])?M[C]:[M[C]];for(let L=0,T=k.length;L<T;L++){let h=k[L],g=Array.isArray(h.value)?h.value:[h.value];for(let d=0,u=g.length;d<u;d++){let l=g[d],r=R(l),j=I%S,e=j%r.boundary,Q0=j+e;if(I+=e,Q0!==0&&S-Q0<r.storage)I+=S-Q0;h.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),h.__offset=I,I+=r.storage}}}let _=I%S;if(_>0)I+=S-_;return B.__size=I,B.__cache={},this}function R(B){let M={boundary:0,storage:0};if(typeof B==="number"||typeof B==="boolean")M.boundary=4,M.storage=4;else if(B.isVector2)M.boundary=8,M.storage=8;else if(B.isVector3||B.isColor)M.boundary=16,M.storage=12;else if(B.isVector4)M.boundary=16,M.storage=16;else if(B.isMatrix3)M.boundary=48,M.storage=48;else if(B.isMatrix4)M.boundary=64,M.storage=64;else if(B.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B);return M}function E(B){let M=B.target;M.removeEventListener("dispose",E);let I=W.indexOf(M.__bindingPointIndex);W.splice(I,1),J.deleteBuffer(K[M.id]),delete K[M.id],delete Y[M.id]}function O(){for(let B in K)J.deleteBuffer(K[B]);W=[],K={},Y={}}return{bind:H,update:U,dispose:O}}class y${constructor(J={}){let{canvas:Q=VK(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:Y=!1,antialias:W=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:H=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:N=!1,reverseDepthBuffer:q=!1}=J;this.isWebGLRenderer=!0;let G;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");G=$.getContextAttributes().alpha}else G=Y;let D=new Uint32Array(4),F=new Int32Array(4),R=null,E=null,O=[],B=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=B6,this.toneMapping=O9,this.toneMappingExposure=1;let M=this,I=!1,S=0,_=0,C=null,v=-1,k=null,L=new K8,T=new K8,h=null,g=new i0(0),d=0,u=Q.width,l=Q.height,r=1,j=null,e=null,Q0=new K8(0,0,u,l),w0=new K8(0,0,u,l),f0=!1,s=new WJ,W0=!1,L0=!1;this.transmissionResolutionScale=1;let R0=new X8,U0=new X8,k0=new A,x0=new K8,P0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},n=!1;function Y0(){return C===null?r:1}let w=$;function _0(z,f){return Q.getContext(z,f)}try{let z={alpha:!0,depth:Z,stencil:K,antialias:W,premultipliedAlpha:X,preserveDrawingBuffer:H,powerPreference:U,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${MZ}`);if(Q.addEventListener("webglcontextlost",i,!1),Q.addEventListener("webglcontextrestored",a,!1),Q.addEventListener("webglcontextcreationerror",F0,!1),w===null){if(w=_0("webgl2",z),w===null)if(_0("webgl2"))throw new Error("Error creating WebGL context with your selected attributes.");else throw new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let H0,A0,J0,v0,E0,C0,P,V,x,o,t,c,T0,G0,M0,g0,N0,V0,n0,b0,B0,d0,s0,N8;function y(){if(H0=new mH(w),H0.init(),d0=new MN(w,H0),A0=new vH(w,H0,J,d0),J0=new FN(w,H0),A0.reverseDepthBuffer&&q)J0.buffers.depth.setReversed(!0);v0=new uH(w),E0=new ZN,C0=new RN(w,H0,J0,E0,A0,d0,v0),P=new hH(M),V=new pH(M),x=new rW(w),s0=new yH(w,x),o=new dH(w,x,v0,s0),t=new sH(w,o,x,v0),n0=new cH(w,A0,C0),g0=new bH(E0),c=new $N(M,P,V,H0,A0,s0,g0),T0=new BN(M,E0),G0=new YN,M0=new qN(H0),V0=new jH(M,P,V,J0,t,G,X),N0=new EN(M,t,A0),N8=new IN(w,v0,A0,J0),b0=new fH(w,H0,v0),B0=new lH(w,H0,v0),v0.programs=c.programs,M.capabilities=A0,M.extensions=H0,M.properties=E0,M.renderLists=G0,M.shadowMap=N0,M.state=J0,M.info=v0}y();let X0=new EY(M,w);this.xr=X0,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let z=H0.get("WEBGL_lose_context");if(z)z.loseContext()},this.forceContextRestore=function(){let z=H0.get("WEBGL_lose_context");if(z)z.restoreContext()},this.getPixelRatio=function(){return r},this.setPixelRatio=function(z){if(z===void 0)return;r=z,this.setSize(u,l,!1)},this.getSize=function(z){return z.set(u,l)},this.setSize=function(z,f,p=!0){if(X0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(u=z,l=f,Q.width=Math.floor(z*r),Q.height=Math.floor(f*r),p===!0)Q.style.width=z+"px",Q.style.height=f+"px";this.setViewport(0,0,z,f)},this.getDrawingBufferSize=function(z){return z.set(u*r,l*r).floor()},this.setDrawingBufferSize=function(z,f,p){u=z,l=f,r=p,Q.width=Math.floor(z*p),Q.height=Math.floor(f*p),this.setViewport(0,0,z,f)},this.getCurrentViewport=function(z){return z.copy(L)},this.getViewport=function(z){return z.copy(Q0)},this.setViewport=function(z,f,p,m){if(z.isVector4)Q0.set(z.x,z.y,z.z,z.w);else Q0.set(z,f,p,m);J0.viewport(L.copy(Q0).multiplyScalar(r).round())},this.getScissor=function(z){return z.copy(w0)},this.setScissor=function(z,f,p,m){if(z.isVector4)w0.set(z.x,z.y,z.z,z.w);else w0.set(z,f,p,m);J0.scissor(T.copy(w0).multiplyScalar(r).round())},this.getScissorTest=function(){return f0},this.setScissorTest=function(z){J0.setScissorTest(f0=z)},this.setOpaqueSort=function(z){j=z},this.setTransparentSort=function(z){e=z},this.getClearColor=function(z){return z.copy(V0.getClearColor())},this.setClearColor=function(){V0.setClearColor.apply(V0,arguments)},this.getClearAlpha=function(){return V0.getClearAlpha()},this.setClearAlpha=function(){V0.setClearAlpha.apply(V0,arguments)},this.clear=function(z=!0,f=!0,p=!0){let m=0;if(z){let b=!1;if(C!==null){let $0=C.texture.format;b=$0===VQ||$0===kQ||$0===MQ}if(b){let $0=C.texture.type,D0=$0===A9||$0===L6||$0===e6||$0===z6||$0===FQ||$0===RQ,z0=V0.getClearColor(),I0=V0.getClearAlpha(),h0=z0.r,p0=z0.g,S0=z0.b;if(D0)D[0]=h0,D[1]=p0,D[2]=S0,D[3]=I0,w.clearBufferuiv(w.COLOR,0,D);else F[0]=h0,F[1]=p0,F[2]=S0,F[3]=I0,w.clearBufferiv(w.COLOR,0,F)}else m|=w.COLOR_BUFFER_BIT}if(f)m|=w.DEPTH_BUFFER_BIT;if(p)m|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);w.clear(m)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",i,!1),Q.removeEventListener("webglcontextrestored",a,!1),Q.removeEventListener("webglcontextcreationerror",F0,!1),V0.dispose(),G0.dispose(),M0.dispose(),E0.dispose(),P.dispose(),V.dispose(),t.dispose(),s0.dispose(),N8.dispose(),c.dispose(),X0.dispose(),X0.removeEventListener("sessionstart",Q9),X0.removeEventListener("sessionend",m$),S9.stop()};function i(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function a(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let z=v0.autoReset,f=N0.enabled,p=N0.autoUpdate,m=N0.needsUpdate,b=N0.type;y(),v0.autoReset=z,N0.enabled=f,N0.autoUpdate=p,N0.needsUpdate=m,N0.type=b}function F0(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function O0(z){let f=z.target;f.removeEventListener("dispose",O0),l0(f)}function l0(z){G8(z),E0.remove(z)}function G8(z){let f=E0.get(z).programs;if(f!==void 0){if(f.forEach(function(p){c.releaseProgram(p)}),z.isShaderMaterial)c.releaseShaderCache(z)}}this.renderBufferDirect=function(z,f,p,m,b,$0){if(f===null)f=P0;let D0=b.isMesh&&b.matrixWorld.determinant()<0,z0=AY(z,f,p,m,b);J0.setMaterial(m,D0);let I0=p.index,h0=1;if(m.wireframe===!0){if(I0=o.getWireframeAttribute(p),I0===void 0)return;h0=2}let p0=p.drawRange,S0=p.attributes.position,o0=p0.start*h0,Q8=(p0.start+p0.count)*h0;if($0!==null)o0=Math.max(o0,$0.start*h0),Q8=Math.min(Q8,($0.start+$0.count)*h0);if(I0!==null)o0=Math.max(o0,0),Q8=Math.min(Q8,I0.count);else if(S0!==void 0&&S0!==null)o0=Math.max(o0,0),Q8=Math.min(Q8,S0.count);let E8=Q8-o0;if(E8<0||E8===1/0)return;s0.setup(b,m,z0,p,I0);let D8,r0=b0;if(I0!==null)D8=x.get(I0),r0=B0,r0.setIndex(D8);if(b.isMesh)if(m.wireframe===!0)J0.setLineWidth(m.wireframeLinewidth*Y0()),r0.setMode(w.LINES);else r0.setMode(w.TRIANGLES);else if(b.isLine){let j0=m.linewidth;if(j0===void 0)j0=1;if(J0.setLineWidth(j0*Y0()),b.isLineSegments)r0.setMode(w.LINES);else if(b.isLineLoop)r0.setMode(w.LINE_LOOP);else r0.setMode(w.LINE_STRIP)}else if(b.isPoints)r0.setMode(w.POINTS);else if(b.isSprite)r0.setMode(w.TRIANGLES);if(b.isBatchedMesh)if(b._multiDrawInstances!==null)r0.renderMultiDrawInstances(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount,b._multiDrawInstances);else if(!H0.get("WEBGL_multi_draw")){let{_multiDrawStarts:j0,_multiDrawCounts:z8,_multiDrawCount:$8}=b,n8=I0?x.get(I0).bytesPerElement:1,J6=E0.get(m).currentProgram.getUniforms();for(let f8=0;f8<$8;f8++)J6.setValue(w,"_gl_DrawID",f8),r0.render(j0[f8]/n8,z8[f8])}else r0.renderMultiDraw(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount);else if(b.isInstancedMesh)r0.renderInstances(o0,E8,b.count);else if(p.isInstancedBufferGeometry){let j0=p._maxInstanceCount!==void 0?p._maxInstanceCount:1/0,z8=Math.min(p.instanceCount,j0);r0.renderInstances(o0,E8,z8)}else r0.render(o0,E8)};function L8(z,f,p){if(z.transparent===!0&&z.side===h8&&z.forceSinglePass===!1)z.side=S8,z.needsUpdate=!0,kJ(z,f,p),z.side=F6,z.needsUpdate=!0,kJ(z,f,p),z.side=h8;else kJ(z,f,p)}this.compile=function(z,f,p=null){if(p===null)p=z;if(E=M0.get(p),E.init(f),B.push(E),p.traverseVisible(function(b){if(b.isLight&&b.layers.test(f.layers)){if(E.pushLight(b),b.castShadow)E.pushShadow(b)}}),z!==p)z.traverseVisible(function(b){if(b.isLight&&b.layers.test(f.layers)){if(E.pushLight(b),b.castShadow)E.pushShadow(b)}});E.setupLights();let m=new Set;return z.traverse(function(b){if(!(b.isMesh||b.isPoints||b.isLine||b.isSprite))return;let $0=b.material;if($0)if(Array.isArray($0))for(let D0=0;D0<$0.length;D0++){let z0=$0[D0];L8(z0,p,b),m.add(z0)}else L8($0,p,b),m.add($0)}),B.pop(),E=null,m},this.compileAsync=function(z,f,p=null){let m=this.compile(z,f,p);return new Promise((b)=>{function $0(){if(m.forEach(function(D0){if(E0.get(D0).currentProgram.isReady())m.delete(D0)}),m.size===0){b(z);return}setTimeout($0,10)}if(H0.get("KHR_parallel_shader_compile")!==null)$0();else setTimeout($0,10)})};let J8=null;function X9(z){if(J8)J8(z)}function Q9(){S9.stop()}function m$(){S9.start()}let S9=new ZY;if(S9.setAnimationLoop(X9),typeof self!=="undefined")S9.setContext(self);this.setAnimationLoop=function(z){J8=z,X0.setAnimationLoop(z),z===null?S9.stop():S9.start()},X0.addEventListener("sessionstart",Q9),X0.addEventListener("sessionend",m$),this.render=function(z,f){if(f!==void 0&&f.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(z.matrixWorldAutoUpdate===!0)z.updateMatrixWorld();if(f.parent===null&&f.matrixWorldAutoUpdate===!0)f.updateMatrixWorld();if(X0.enabled===!0&&X0.isPresenting===!0){if(X0.cameraAutoUpdate===!0)X0.updateCamera(f);f=X0.getCamera()}if(z.isScene===!0)z.onBeforeRender(M,z,f,C);if(E=M0.get(z,B.length),E.init(f),B.push(E),U0.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),s.setFromProjectionMatrix(U0),L0=this.localClippingEnabled,W0=g0.init(this.clippingPlanes,L0),R=G0.get(z,O.length),R.init(),O.push(R),X0.enabled===!0&&X0.isPresenting===!0){let $0=M.xr.getDepthSensingMesh();if($0!==null)v7($0,f,-1/0,M.sortObjects)}if(v7(z,f,0,M.sortObjects),R.finish(),M.sortObjects===!0)R.sort(j,e);if(n=X0.enabled===!1||X0.isPresenting===!1||X0.hasDepthSensing()===!1,n)V0.addToRenderList(R,z);if(this.info.render.frame++,W0===!0)g0.beginShadows();let p=E.state.shadowsArray;if(N0.render(p,z,f),W0===!0)g0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:m,transmissive:b}=R;if(E.setupLights(),f.isArrayCamera){let $0=f.cameras;if(b.length>0)for(let D0=0,z0=$0.length;D0<z0;D0++){let I0=$0[D0];l$(m,b,z,I0)}if(n)V0.render(z);for(let D0=0,z0=$0.length;D0<z0;D0++){let I0=$0[D0];d$(R,z,I0,I0.viewport)}}else{if(b.length>0)l$(m,b,z,f);if(n)V0.render(z);d$(R,z,f)}if(C!==null&&_===0)C0.updateMultisampleRenderTarget(C),C0.updateRenderTargetMipmap(C);if(z.isScene===!0)z.onAfterRender(M,z,f);if(s0.resetDefaultState(),v=-1,k=null,B.pop(),B.length>0){if(E=B[B.length-1],W0===!0)g0.setGlobalState(M.clippingPlanes,E.state.camera)}else E=null;if(O.pop(),O.length>0)R=O[O.length-1];else R=null};function v7(z,f,p,m){if(z.visible===!1)return;if(z.layers.test(f.layers)){if(z.isGroup)p=z.renderOrder;else if(z.isLOD){if(z.autoUpdate===!0)z.update(f)}else if(z.isLight){if(E.pushLight(z),z.castShadow)E.pushShadow(z)}else if(z.isSprite){if(!z.frustumCulled||s.intersectsSprite(z)){if(m)x0.setFromMatrixPosition(z.matrixWorld).applyMatrix4(U0);let D0=t.update(z),z0=z.material;if(z0.visible)R.push(z,D0,z0,p,x0.z,null)}}else if(z.isMesh||z.isLine||z.isPoints){if(!z.frustumCulled||s.intersectsObject(z)){let D0=t.update(z),z0=z.material;if(m){if(z.boundingSphere!==void 0){if(z.boundingSphere===null)z.computeBoundingSphere();x0.copy(z.boundingSphere.center)}else{if(D0.boundingSphere===null)D0.computeBoundingSphere();x0.copy(D0.boundingSphere.center)}x0.applyMatrix4(z.matrixWorld).applyMatrix4(U0)}if(Array.isArray(z0)){let I0=D0.groups;for(let h0=0,p0=I0.length;h0<p0;h0++){let S0=I0[h0],o0=z0[S0.materialIndex];if(o0&&o0.visible)R.push(z,D0,o0,p,x0.z,S0)}}else if(z0.visible)R.push(z,D0,z0,p,x0.z,null)}}}let $0=z.children;for(let D0=0,z0=$0.length;D0<z0;D0++)v7($0[D0],f,p,m)}function d$(z,f,p,m){let{opaque:b,transmissive:$0,transparent:D0}=z;if(E.setupLightsView(p),W0===!0)g0.setGlobalState(M.clippingPlanes,p);if(m)J0.viewport(L.copy(m));if(b.length>0)MJ(b,f,p);if($0.length>0)MJ($0,f,p);if(D0.length>0)MJ(D0,f,p);J0.buffers.depth.setTest(!0),J0.buffers.depth.setMask(!0),J0.buffers.color.setMask(!0),J0.setPolygonOffset(!1)}function l$(z,f,p,m){if((p.isScene===!0?p.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[m.id]===void 0)E.state.transmissionRenderTarget[m.id]=new R9(1,1,{generateMipmaps:!0,type:H0.has("EXT_color_buffer_half_float")||H0.has("EXT_color_buffer_float")?JJ:A9,minFilter:V6,samples:4,stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:a0.workingColorSpace});let $0=E.state.transmissionRenderTarget[m.id],D0=m.viewport||L;$0.setSize(D0.z*M.transmissionResolutionScale,D0.w*M.transmissionResolutionScale);let z0=M.getRenderTarget();if(M.setRenderTarget($0),M.getClearColor(g),d=M.getClearAlpha(),d<1)M.setClearColor(16777215,0.5);if(M.clear(),n)V0.render(p);let I0=M.toneMapping;M.toneMapping=O9;let h0=m.viewport;if(m.viewport!==void 0)m.viewport=void 0;if(E.setupLightsView(m),W0===!0)g0.setGlobalState(M.clippingPlanes,m);if(MJ(z,p,m),C0.updateMultisampleRenderTarget($0),C0.updateRenderTargetMipmap($0),H0.has("WEBGL_multisampled_render_to_texture")===!1){let p0=!1;for(let S0=0,o0=f.length;S0<o0;S0++){let Q8=f[S0],E8=Q8.object,D8=Q8.geometry,r0=Q8.material,j0=Q8.group;if(r0.side===h8&&E8.layers.test(m.layers)){let z8=r0.side;r0.side=S8,r0.needsUpdate=!0,u$(E8,p,m,D8,r0,j0),r0.side=z8,r0.needsUpdate=!0,p0=!0}}if(p0===!0)C0.updateMultisampleRenderTarget($0),C0.updateRenderTargetMipmap($0)}if(M.setRenderTarget(z0),M.setClearColor(g,d),h0!==void 0)m.viewport=h0;M.toneMapping=I0}function MJ(z,f,p){let m=f.isScene===!0?f.overrideMaterial:null;for(let b=0,$0=z.length;b<$0;b++){let D0=z[b],z0=D0.object,I0=D0.geometry,h0=m===null?D0.material:m,p0=D0.group;if(z0.layers.test(p.layers))u$(z0,f,p,I0,h0,p0)}}function u$(z,f,p,m,b,$0){if(z.onBeforeRender(M,f,p,m,b,$0),z.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),b.onBeforeRender(M,f,p,m,z,$0),b.transparent===!0&&b.side===h8&&b.forceSinglePass===!1)b.side=S8,b.needsUpdate=!0,M.renderBufferDirect(p,f,m,b,z,$0),b.side=F6,b.needsUpdate=!0,M.renderBufferDirect(p,f,m,b,z,$0),b.side=h8;else M.renderBufferDirect(p,f,m,b,z,$0);z.onAfterRender(M,f,p,m,b,$0)}function kJ(z,f,p){if(f.isScene!==!0)f=P0;let m=E0.get(z),b=E.state.lights,$0=E.state.shadowsArray,D0=b.state.version,z0=c.getParameters(z,b.state,$0,f,p),I0=c.getProgramCacheKey(z0),h0=m.programs;if(m.environment=z.isMeshStandardMaterial?f.environment:null,m.fog=f.fog,m.envMap=(z.isMeshStandardMaterial?V:P).get(z.envMap||m.environment),m.envMapRotation=m.environment!==null&&z.envMap===null?f.environmentRotation:z.envMapRotation,h0===void 0)z.addEventListener("dispose",O0),h0=new Map,m.programs=h0;let p0=h0.get(I0);if(p0!==void 0){if(m.currentProgram===p0&&m.lightsStateVersion===D0)return s$(z,z0),p0}else z0.uniforms=c.getUniforms(z),z.onBeforeCompile(z0,M),p0=c.acquireProgram(z0,I0),h0.set(I0,p0),m.uniforms=z0.uniforms;let S0=m.uniforms;if(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)S0.clippingPlanes=g0.uniform;if(s$(z,z0),m.needsLights=TY(z),m.lightsStateVersion=D0,m.needsLights)S0.ambientLightColor.value=b.state.ambient,S0.lightProbe.value=b.state.probe,S0.directionalLights.value=b.state.directional,S0.directionalLightShadows.value=b.state.directionalShadow,S0.spotLights.value=b.state.spot,S0.spotLightShadows.value=b.state.spotShadow,S0.rectAreaLights.value=b.state.rectArea,S0.ltc_1.value=b.state.rectAreaLTC1,S0.ltc_2.value=b.state.rectAreaLTC2,S0.pointLights.value=b.state.point,S0.pointLightShadows.value=b.state.pointShadow,S0.hemisphereLights.value=b.state.hemi,S0.directionalShadowMap.value=b.state.directionalShadowMap,S0.directionalShadowMatrix.value=b.state.directionalShadowMatrix,S0.spotShadowMap.value=b.state.spotShadowMap,S0.spotLightMatrix.value=b.state.spotLightMatrix,S0.spotLightMap.value=b.state.spotLightMap,S0.pointShadowMap.value=b.state.pointShadowMap,S0.pointShadowMatrix.value=b.state.pointShadowMatrix;return m.currentProgram=p0,m.uniformsList=null,p0}function c$(z){if(z.uniformsList===null){let f=z.currentProgram.getUniforms();z.uniformsList=OJ.seqWithValue(f.seq,z.uniforms)}return z.uniformsList}function s$(z,f){let p=E0.get(z);p.outputColorSpace=f.outputColorSpace,p.batching=f.batching,p.batchingColor=f.batchingColor,p.instancing=f.instancing,p.instancingColor=f.instancingColor,p.instancingMorph=f.instancingMorph,p.skinning=f.skinning,p.morphTargets=f.morphTargets,p.morphNormals=f.morphNormals,p.morphColors=f.morphColors,p.morphTargetsCount=f.morphTargetsCount,p.numClippingPlanes=f.numClippingPlanes,p.numIntersection=f.numClipIntersection,p.vertexAlphas=f.vertexAlphas,p.vertexTangents=f.vertexTangents,p.toneMapping=f.toneMapping}function AY(z,f,p,m,b){if(f.isScene!==!0)f=P0;C0.resetTextureUnits();let $0=f.fog,D0=m.isMeshStandardMaterial?f.environment:null,z0=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:$J,I0=(m.isMeshStandardMaterial?V:P).get(m.envMap||D0),h0=m.vertexColors===!0&&!!p.attributes.color&&p.attributes.color.itemSize===4,p0=!!p.attributes.tangent&&(!!m.normalMap||m.anisotropy>0),S0=!!p.morphAttributes.position,o0=!!p.morphAttributes.normal,Q8=!!p.morphAttributes.color,E8=O9;if(m.toneMapped){if(C===null||C.isXRRenderTarget===!0)E8=M.toneMapping}let D8=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,r0=D8!==void 0?D8.length:0,j0=E0.get(m),z8=E.state.lights;if(W0===!0){if(L0===!0||z!==k){let P8=z===k&&m.id===v;g0.setState(m,z,P8)}}let $8=!1;if(m.version===j0.__version){if(j0.needsLights&&j0.lightsStateVersion!==z8.state.version)$8=!0;else if(j0.outputColorSpace!==z0)$8=!0;else if(b.isBatchedMesh&&j0.batching===!1)$8=!0;else if(!b.isBatchedMesh&&j0.batching===!0)$8=!0;else if(b.isBatchedMesh&&j0.batchingColor===!0&&b.colorTexture===null)$8=!0;else if(b.isBatchedMesh&&j0.batchingColor===!1&&b.colorTexture!==null)$8=!0;else if(b.isInstancedMesh&&j0.instancing===!1)$8=!0;else if(!b.isInstancedMesh&&j0.instancing===!0)$8=!0;else if(b.isSkinnedMesh&&j0.skinning===!1)$8=!0;else if(!b.isSkinnedMesh&&j0.skinning===!0)$8=!0;else if(b.isInstancedMesh&&j0.instancingColor===!0&&b.instanceColor===null)$8=!0;else if(b.isInstancedMesh&&j0.instancingColor===!1&&b.instanceColor!==null)$8=!0;else if(b.isInstancedMesh&&j0.instancingMorph===!0&&b.morphTexture===null)$8=!0;else if(b.isInstancedMesh&&j0.instancingMorph===!1&&b.morphTexture!==null)$8=!0;else if(j0.envMap!==I0)$8=!0;else if(m.fog===!0&&j0.fog!==$0)$8=!0;else if(j0.numClippingPlanes!==void 0&&(j0.numClippingPlanes!==g0.numPlanes||j0.numIntersection!==g0.numIntersection))$8=!0;else if(j0.vertexAlphas!==h0)$8=!0;else if(j0.vertexTangents!==p0)$8=!0;else if(j0.morphTargets!==S0)$8=!0;else if(j0.morphNormals!==o0)$8=!0;else if(j0.morphColors!==Q8)$8=!0;else if(j0.toneMapping!==E8)$8=!0;else if(j0.morphTargetsCount!==r0)$8=!0}else $8=!0,j0.__version=m.version;let n8=j0.currentProgram;if($8===!0)n8=kJ(m,f,b);let J6=!1,f8=!1,f6=!1,H8=n8.getUniforms(),p8=j0.uniforms;if(J0.useProgram(n8.program))J6=!0,f8=!0,f6=!0;if(m.id!==v)v=m.id,f8=!0;if(J6||k!==z){if(J0.buffers.depth.getReversed())R0.copy(z.projectionMatrix),zK(R0),BK(R0),H8.setValue(w,"projectionMatrix",R0);else H8.setValue(w,"projectionMatrix",z.projectionMatrix);H8.setValue(w,"viewMatrix",z.matrixWorldInverse);let j8=H8.map.cameraPosition;if(j8!==void 0)j8.setValue(w,k0.setFromMatrixPosition(z.matrixWorld));if(A0.logarithmicDepthBuffer)H8.setValue(w,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2));if(m.isMeshPhongMaterial||m.isMeshToonMaterial||m.isMeshLambertMaterial||m.isMeshBasicMaterial||m.isMeshStandardMaterial||m.isShaderMaterial)H8.setValue(w,"isOrthographic",z.isOrthographicCamera===!0);if(k!==z)k=z,f8=!0,f6=!0}if(b.isSkinnedMesh){H8.setOptional(w,b,"bindMatrix"),H8.setOptional(w,b,"bindMatrixInverse");let P8=b.skeleton;if(P8){if(P8.boneTexture===null)P8.computeBoneTexture();H8.setValue(w,"boneTexture",P8.boneTexture,C0)}}if(b.isBatchedMesh){if(H8.setOptional(w,b,"batchingTexture"),H8.setValue(w,"batchingTexture",b._matricesTexture,C0),H8.setOptional(w,b,"batchingIdTexture"),H8.setValue(w,"batchingIdTexture",b._indirectTexture,C0),H8.setOptional(w,b,"batchingColorTexture"),b._colorsTexture!==null)H8.setValue(w,"batchingColorTexture",b._colorsTexture,C0)}let m8=p.morphAttributes;if(m8.position!==void 0||m8.normal!==void 0||m8.color!==void 0)n0.update(b,p,n8);if(f8||j0.receiveShadow!==b.receiveShadow)j0.receiveShadow=b.receiveShadow,H8.setValue(w,"receiveShadow",b.receiveShadow);if(m.isMeshGouraudMaterial&&m.envMap!==null)p8.envMap.value=I0,p8.flipEnvMap.value=I0.isCubeTexture&&I0.isRenderTargetTexture===!1?-1:1;if(m.isMeshStandardMaterial&&m.envMap===null&&f.environment!==null)p8.envMapIntensity.value=f.environmentIntensity;if(f8){if(H8.setValue(w,"toneMappingExposure",M.toneMappingExposure),j0.needsLights)PY(p8,f6);if($0&&m.fog===!0)T0.refreshFogUniforms(p8,$0);T0.refreshMaterialUniforms(p8,m,r,l,E.state.transmissionRenderTarget[z.id]),OJ.upload(w,c$(j0),p8,C0)}if(m.isShaderMaterial&&m.uniformsNeedUpdate===!0)OJ.upload(w,c$(j0),p8,C0),m.uniformsNeedUpdate=!1;if(m.isSpriteMaterial)H8.setValue(w,"center",b.center);if(H8.setValue(w,"modelViewMatrix",b.modelViewMatrix),H8.setValue(w,"normalMatrix",b.normalMatrix),H8.setValue(w,"modelMatrix",b.matrixWorld),m.isShaderMaterial||m.isRawShaderMaterial){let P8=m.uniformsGroups;for(let j8=0,b7=P8.length;j8<b7;j8++){let j9=P8[j8];N8.update(j9,n8),N8.bind(j9,n8)}}return n8}function PY(z,f){z.ambientLightColor.needsUpdate=f,z.lightProbe.needsUpdate=f,z.directionalLights.needsUpdate=f,z.directionalLightShadows.needsUpdate=f,z.pointLights.needsUpdate=f,z.pointLightShadows.needsUpdate=f,z.spotLights.needsUpdate=f,z.spotLightShadows.needsUpdate=f,z.rectAreaLights.needsUpdate=f,z.hemisphereLights.needsUpdate=f}function TY(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(z,f,p){E0.get(z.texture).__webglTexture=f,E0.get(z.depthTexture).__webglTexture=p;let m=E0.get(z);if(m.__hasExternalTextures=!0,m.__autoAllocateDepthBuffer=p===void 0,!m.__autoAllocateDepthBuffer){if(H0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),m.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(z,f){let p=E0.get(z);p.__webglFramebuffer=f,p.__useDefaultFramebuffer=f===void 0};let SY=w.createFramebuffer();this.setRenderTarget=function(z,f=0,p=0){C=z,S=f,_=p;let m=!0,b=null,$0=!1,D0=!1;if(z){let I0=E0.get(z);if(I0.__useDefaultFramebuffer!==void 0)J0.bindFramebuffer(w.FRAMEBUFFER,null),m=!1;else if(I0.__webglFramebuffer===void 0)C0.setupRenderTarget(z);else if(I0.__hasExternalTextures)C0.rebindTextures(z,E0.get(z.texture).__webglTexture,E0.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let S0=z.depthTexture;if(I0.__boundDepthTexture!==S0){if(S0!==null&&E0.has(S0)&&(z.width!==S0.image.width||z.height!==S0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C0.setupDepthRenderbuffer(z)}}let h0=z.texture;if(h0.isData3DTexture||h0.isDataArrayTexture||h0.isCompressedArrayTexture)D0=!0;let p0=E0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget){if(Array.isArray(p0[f]))b=p0[f][p];else b=p0[f];$0=!0}else if(z.samples>0&&C0.useMultisampledRTT(z)===!1)b=E0.get(z).__webglMultisampledFramebuffer;else if(Array.isArray(p0))b=p0[p];else b=p0;L.copy(z.viewport),T.copy(z.scissor),h=z.scissorTest}else L.copy(Q0).multiplyScalar(r).floor(),T.copy(w0).multiplyScalar(r).floor(),h=f0;if(p!==0)b=SY;if(J0.bindFramebuffer(w.FRAMEBUFFER,b)&&m)J0.drawBuffers(z,b);if(J0.viewport(L),J0.scissor(T),J0.setScissorTest(h),$0){let I0=E0.get(z.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+f,I0.__webglTexture,p)}else if(D0){let I0=E0.get(z.texture),h0=f;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,I0.__webglTexture,p,h0)}else if(z!==null&&p!==0){let I0=E0.get(z.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,I0.__webglTexture,p)}v=-1},this.readRenderTargetPixels=function(z,f,p,m,b,$0,D0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let z0=E0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&D0!==void 0)z0=z0[D0];if(z0){J0.bindFramebuffer(w.FRAMEBUFFER,z0);try{let I0=z.texture,h0=I0.format,p0=I0.type;if(!A0.textureFormatReadable(h0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!A0.textureTypeReadable(p0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(f>=0&&f<=z.width-m&&(p>=0&&p<=z.height-b))w.readPixels(f,p,m,b,d0.convert(h0),d0.convert(p0),$0)}finally{let I0=C!==null?E0.get(C).__webglFramebuffer:null;J0.bindFramebuffer(w.FRAMEBUFFER,I0)}}},this.readRenderTargetPixelsAsync=async function(z,f,p,m,b,$0,D0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let z0=E0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&D0!==void 0)z0=z0[D0];if(z0){let I0=z.texture,h0=I0.format,p0=I0.type;if(!A0.textureFormatReadable(h0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!A0.textureTypeReadable(p0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(f>=0&&f<=z.width-m&&(p>=0&&p<=z.height-b)){J0.bindFramebuffer(w.FRAMEBUFFER,z0);let S0=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,S0),w.bufferData(w.PIXEL_PACK_BUFFER,$0.byteLength,w.STREAM_READ),w.readPixels(f,p,m,b,d0.convert(h0),d0.convert(p0),0);let o0=C!==null?E0.get(C).__webglFramebuffer:null;J0.bindFramebuffer(w.FRAMEBUFFER,o0);let Q8=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await LK(w,Q8,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,S0),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,$0),w.deleteBuffer(S0),w.deleteSync(Q8),$0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(z,f=null,p=0){if(z.isTexture!==!0)l9("WebGLRenderer: copyFramebufferToTexture function signature has changed."),f=arguments[0]||null,z=arguments[1];let m=Math.pow(2,-p),b=Math.floor(z.image.width*m),$0=Math.floor(z.image.height*m),D0=f!==null?f.x:0,z0=f!==null?f.y:0;C0.setTexture2D(z,0),w.copyTexSubImage2D(w.TEXTURE_2D,p,0,0,D0,z0,b,$0),J0.unbindTexture()};let jY=w.createFramebuffer(),yY=w.createFramebuffer();if(this.copyTextureToTexture=function(z,f,p=null,m=null,b=0,$0=null){if(z.isTexture!==!0)l9("WebGLRenderer: copyTextureToTexture function signature has changed."),m=arguments[0]||null,z=arguments[1],f=arguments[2],$0=arguments[3]||0,p=null;if($0===null)if(b!==0)l9("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),$0=b,b=0;else $0=0;let D0,z0,I0,h0,p0,S0,o0,Q8,E8,D8=z.isCompressedTexture?z.mipmaps[$0]:z.image;if(p!==null)D0=p.max.x-p.min.x,z0=p.max.y-p.min.y,I0=p.isBox3?p.max.z-p.min.z:1,h0=p.min.x,p0=p.min.y,S0=p.isBox3?p.min.z:0;else{let m8=Math.pow(2,-b);if(D0=Math.floor(D8.width*m8),z0=Math.floor(D8.height*m8),z.isDataArrayTexture)I0=D8.depth;else if(z.isData3DTexture)I0=Math.floor(D8.depth*m8);else I0=1;h0=0,p0=0,S0=0}if(m!==null)o0=m.x,Q8=m.y,E8=m.z;else o0=0,Q8=0,E8=0;let r0=d0.convert(f.format),j0=d0.convert(f.type),z8;if(f.isData3DTexture)C0.setTexture3D(f,0),z8=w.TEXTURE_3D;else if(f.isDataArrayTexture||f.isCompressedArrayTexture)C0.setTexture2DArray(f,0),z8=w.TEXTURE_2D_ARRAY;else C0.setTexture2D(f,0),z8=w.TEXTURE_2D;w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,f.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,f.unpackAlignment);let $8=w.getParameter(w.UNPACK_ROW_LENGTH),n8=w.getParameter(w.UNPACK_IMAGE_HEIGHT),J6=w.getParameter(w.UNPACK_SKIP_PIXELS),f8=w.getParameter(w.UNPACK_SKIP_ROWS),f6=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,D8.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,D8.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,h0),w.pixelStorei(w.UNPACK_SKIP_ROWS,p0),w.pixelStorei(w.UNPACK_SKIP_IMAGES,S0);let H8=z.isDataArrayTexture||z.isData3DTexture,p8=f.isDataArrayTexture||f.isData3DTexture;if(z.isDepthTexture){let m8=E0.get(z),P8=E0.get(f),j8=E0.get(m8.__renderTarget),b7=E0.get(P8.__renderTarget);J0.bindFramebuffer(w.READ_FRAMEBUFFER,j8.__webglFramebuffer),J0.bindFramebuffer(w.DRAW_FRAMEBUFFER,b7.__webglFramebuffer);for(let j9=0;j9<I0;j9++){if(H8)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,E0.get(z).__webglTexture,b,S0+j9),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,E0.get(f).__webglTexture,$0,E8+j9);w.blitFramebuffer(h0,p0,D0,z0,o0,Q8,D0,z0,w.DEPTH_BUFFER_BIT,w.NEAREST)}J0.bindFramebuffer(w.READ_FRAMEBUFFER,null),J0.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(b!==0||z.isRenderTargetTexture||E0.has(z)){let m8=E0.get(z),P8=E0.get(f);J0.bindFramebuffer(w.READ_FRAMEBUFFER,jY),J0.bindFramebuffer(w.DRAW_FRAMEBUFFER,yY);for(let j8=0;j8<I0;j8++){if(H8)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,m8.__webglTexture,b,S0+j8);else w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,m8.__webglTexture,b);if(p8)w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,P8.__webglTexture,$0,E8+j8);else w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,P8.__webglTexture,$0);if(b!==0)w.blitFramebuffer(h0,p0,D0,z0,o0,Q8,D0,z0,w.COLOR_BUFFER_BIT,w.NEAREST);else if(p8)w.copyTexSubImage3D(z8,$0,o0,Q8,E8+j8,h0,p0,D0,z0);else w.copyTexSubImage2D(z8,$0,o0,Q8,h0,p0,D0,z0)}J0.bindFramebuffer(w.READ_FRAMEBUFFER,null),J0.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(p8)if(z.isDataTexture||z.isData3DTexture)w.texSubImage3D(z8,$0,o0,Q8,E8,D0,z0,I0,r0,j0,D8.data);else if(f.isCompressedArrayTexture)w.compressedTexSubImage3D(z8,$0,o0,Q8,E8,D0,z0,I0,r0,D8.data);else w.texSubImage3D(z8,$0,o0,Q8,E8,D0,z0,I0,r0,j0,D8);else if(z.isDataTexture)w.texSubImage2D(w.TEXTURE_2D,$0,o0,Q8,D0,z0,r0,j0,D8.data);else if(z.isCompressedTexture)w.compressedTexSubImage2D(w.TEXTURE_2D,$0,o0,Q8,D8.width,D8.height,r0,D8.data);else w.texSubImage2D(w.TEXTURE_2D,$0,o0,Q8,D0,z0,r0,j0,D8);if(w.pixelStorei(w.UNPACK_ROW_LENGTH,$8),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,n8),w.pixelStorei(w.UNPACK_SKIP_PIXELS,J6),w.pixelStorei(w.UNPACK_SKIP_ROWS,f8),w.pixelStorei(w.UNPACK_SKIP_IMAGES,f6),$0===0&&f.generateMipmaps)w.generateMipmap(z8);J0.unbindTexture()},this.copyTextureToTexture3D=function(z,f,p=null,m=null,b=0){if(z.isTexture!==!0)l9("WebGLRenderer: copyTextureToTexture3D function signature has changed."),p=arguments[0]||null,m=arguments[1]||null,z=arguments[2],f=arguments[3],b=arguments[4]||0;return l9('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(z,f,p,m,b)},this.initRenderTarget=function(z){if(E0.get(z).__webglFramebuffer===void 0)C0.setupRenderTarget(z)},this.initTexture=function(z){if(z.isCubeTexture)C0.setTextureCube(z,0);else if(z.isData3DTexture)C0.setTexture3D(z,0);else if(z.isDataArrayTexture||z.isCompressedArrayTexture)C0.setTexture2DArray(z,0);else C0.setTexture2D(z,0);J0.unbindTexture()},this.resetState=function(){S=0,_=0,C=null,J0.reset(),s0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorspace=a0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=a0._getUnpackColorSpace()}}var OY={type:"change"},b$={type:"start"},RY={type:"end"},y7=new KJ,FY=new r8,_N=Math.cos(70*rQ.DEG2RAD),k8=new A,y8=2*Math.PI,Y8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},v$=0.000001;class h$ extends C7{constructor(J,Q=null){super(J,Q);if(this.state=Y8.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_9.ROTATE,MIDDLE:_9.DOLLY,RIGHT:_9.PAN},this.touches={ONE:w9.ROTATE,TWO:w9.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new e8,this._lastTargetPosition=new A,this._quat=new e8().setFromUnitVectors(J.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new DJ,this._sphericalDelta=new DJ,this._scale=1,this._panOffset=new A,this._rotateStart=new Z0,this._rotateEnd=new Z0,this._rotateDelta=new Z0,this._panStart=new Z0,this._panEnd=new Z0,this._panDelta=new Z0,this._dollyStart=new Z0,this._dollyEnd=new Z0,this._dollyDelta=new Z0,this._dollyDirection=new A,this._mouse=new Z0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=CN.bind(this),this._onPointerDown=wN.bind(this),this._onPointerUp=AN.bind(this),this._onContextMenu=vN.bind(this),this._onMouseWheel=SN.bind(this),this._onKeyDown=jN.bind(this),this._onTouchStart=yN.bind(this),this._onTouchMove=fN.bind(this),this._onMouseDown=PN.bind(this),this._onMouseMove=TN.bind(this),this._interceptControlDown=bN.bind(this),this._interceptControlUp=hN.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(OY),this.update(),this.state=Y8.NONE}update(J=null){let Q=this.object.position;if(k8.copy(Q).sub(this.target),k8.applyQuaternion(this._quat),this._spherical.setFromVector3(k8),this.autoRotate&&this.state===Y8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite($)&&isFinite(Z)){if($<-Math.PI)$+=y8;else if($>Math.PI)$-=y8;if(Z<-Math.PI)Z+=y8;else if(Z>Math.PI)Z-=y8;if($<=Z)this._spherical.theta=Math.max($,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+Z)/2?Math.max($,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let K=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Y=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),K=Y!=this._spherical.radius}if(k8.setFromSpherical(this._spherical),k8.applyQuaternion(this._quatInverse),Q.copy(this.target).add(k8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Y=null;if(this.object.isPerspectiveCamera){let W=k8.length();Y=this._clampDistance(W*this._scale);let X=W-Y;this.object.position.addScaledVector(this._dollyDirection,X),this.object.updateMatrixWorld(),K=!!X}else if(this.object.isOrthographicCamera){let W=new A(this._mouse.x,this._mouse.y,0);W.unproject(this.object);let X=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),K=X!==this.object.zoom;let H=new A(this._mouse.x,this._mouse.y,0);H.unproject(this.object),this.object.position.sub(H).add(W),this.object.updateMatrixWorld(),Y=k8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Y!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Y).add(this.object.position);else if(y7.origin.copy(this.object.position),y7.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(y7.direction))<_N)this.object.lookAt(this.target);else FY.setFromNormalAndCoplanarPoint(this.object.up,this.target),y7.intersectPlane(FY,this.target)}else if(this.object.isOrthographicCamera){let Y=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Y!==this.object.zoom)this.object.updateProjectionMatrix(),K=!0}if(this._scale=1,this._performCursorZoom=!1,K||this._lastPosition.distanceToSquared(this.object.position)>v$||8*(1-this._lastQuaternion.dot(this.object.quaternion))>v$||this._lastTargetPosition.distanceToSquared(this.target)>v$)return this.dispatchEvent(OY),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return y8/60*this.autoRotateSpeed*J;else return y8/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){k8.setFromMatrixColumn(Q,0),k8.multiplyScalar(-J),this._panOffset.add(k8)}_panUp(J,Q){if(this.screenSpacePanning===!0)k8.setFromMatrixColumn(Q,1);else k8.setFromMatrixColumn(Q,0),k8.crossVectors(this.object.up,k8);k8.multiplyScalar(J),this._panOffset.add(k8)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;k8.copy(Z).sub(this.target);let K=k8.length();K*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*K/$.clientHeight,this.object.matrix),this._panUp(2*Q*K/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),Z=J-$.left,K=Q-$.top,Y=$.width,W=$.height;this._mouse.x=Z/Y*2-1,this._mouse.y=-(K/W)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientX),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(y8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(y8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(y8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-y8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(y8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-y8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._rotateStart.set($,Z)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panStart.set($,Z)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyStart.set(0,K)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+$.x),K=0.5*(J.pageY+$.y);this._rotateEnd.set(Z,K)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(y8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(y8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panEnd.set($,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyEnd.set(0,K),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Y=(J.pageX+Q.x)*0.5,W=(J.pageY+Q.y)*0.5;this._updateZoomParameters(Y,W)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new Z0,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function wN(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J)}function CN(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function AN(J){switch(this._removePointer(J),this._pointers.length){case 0:this.domElement.releasePointerCapture(J.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(RY),this.state=Y8.NONE;break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function PN(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case _9.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=Y8.DOLLY;break;case _9.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=Y8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=Y8.ROTATE}break;case _9.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=Y8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=Y8.PAN}break;default:this.state=Y8.NONE}if(this.state!==Y8.NONE)this.dispatchEvent(b$)}function TN(J){switch(this.state){case Y8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case Y8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case Y8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function SN(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==Y8.NONE)return;J.preventDefault(),this.dispatchEvent(b$),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(RY)}function jN(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function yN(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case w9.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(J),this.state=Y8.TOUCH_ROTATE;break;case w9.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(J),this.state=Y8.TOUCH_PAN;break;default:this.state=Y8.NONE}break;case 2:switch(this.touches.TWO){case w9.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=Y8.TOUCH_DOLLY_PAN;break;case w9.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=Y8.TOUCH_DOLLY_ROTATE;break;default:this.state=Y8.NONE}break;default:this.state=Y8.NONE}if(this.state!==Y8.NONE)this.dispatchEvent(b$)}function fN(J){switch(this._trackPointer(J),this.state){case Y8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case Y8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case Y8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case Y8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=Y8.NONE}}function vN(J){if(this.enabled===!1)return;J.preventDefault()}function bN(J){if(J.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function hN(J){if(J.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class x$ extends _6{constructor(){super();let J=new y0;J.deleteAttribute("uv");let Q=new e0({side:S8}),$=new e0,Z=new o9(16777215,900,28,2);Z.position.set(0.418,16.199,0.3),this.add(Z);let K=new K0(J,Q);K.position.set(-0.757,13.219,0.717),K.scale.set(31.713,28.305,28.591),this.add(K);let Y=new K0(J,$);Y.position.set(-10.906,2.009,1.846),Y.rotation.set(0,-0.195,0),Y.scale.set(2.328,7.905,4.651),this.add(Y);let W=new K0(J,$);W.position.set(-5.607,-0.754,-0.758),W.rotation.set(0,0.994,0),W.scale.set(1.97,1.534,3.955),this.add(W);let X=new K0(J,$);X.position.set(6.167,0.857,7.803),X.rotation.set(0,0.561,0),X.scale.set(3.927,6.285,3.687),this.add(X);let H=new K0(J,$);H.position.set(-2.017,0.018,6.124),H.rotation.set(0,0.333,0),H.scale.set(2.002,4.566,2.064),this.add(H);let U=new K0(J,$);U.position.set(2.291,-0.756,-2.621),U.rotation.set(0,-0.286,0),U.scale.set(1.546,1.552,1.496),this.add(U);let N=new K0(J,$);N.position.set(-2.193,-0.369,-5.547),N.rotation.set(0,0.516,0),N.scale.set(3.875,3.487,2.986),this.add(N);let q=new K0(J,y6(50));q.position.set(-16.116,14.37,8.208),q.scale.set(0.1,2.428,2.739),this.add(q);let G=new K0(J,y6(50));G.position.set(-16.109,18.021,-8.207),G.scale.set(0.1,2.425,2.751),this.add(G);let D=new K0(J,y6(17));D.position.set(14.904,12.198,-1.832),D.scale.set(0.15,4.265,6.331),this.add(D);let F=new K0(J,y6(43));F.position.set(-0.462,8.89,14.52),F.scale.set(4.38,5.441,0.088),this.add(F);let R=new K0(J,y6(20));R.position.set(3.235,11.486,-12.541),R.scale.set(2.5,2,0.1),this.add(R);let E=new K0(J,y6(100));E.position.set(0,20,0),E.scale.set(1,0.1,1),this.add(E)}dispose(){let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function y6(J){let Q=new I6;return Q.color.setScalar(J),Q}function RJ(J=1337){let Q=J>>>0;return()=>{return Q=1664525*Q+1013904223>>>0,Q/4294967296}}function M9(J,Q=1,$=1,Z=!0){let K=new E7(J);if(K.wrapS=r6,K.wrapT=r6,K.repeat.set(Q,$),K.anisotropy=8,Z)K.colorSpace=B6;return K.needsUpdate=!0,K}function MY(){let $=document.createElement("canvas");$.width=1024,$.height=512;let Z=$.getContext("2d"),K=document.createElement("canvas");K.width=1024,K.height=512;let Y=K.getContext("2d"),W=RJ(4021),X=Z.createLinearGradient(0,0,1024,512);X.addColorStop(0,"#9c5227"),X.addColorStop(0.28,"#be6b35"),X.addColorStop(0.55,"#8e451e"),X.addColorStop(0.82,"#c57239"),X.addColorStop(1,"#984d23"),Z.fillStyle=X,Z.fillRect(0,0,1024,512),Y.fillStyle="#4c4c4c",Y.fillRect(0,0,1024,512);for(let H=0;H<4;H++){let U=H*512/4,N=128,q=(W()-0.5)*26;Z.fillStyle=q>0?`rgba(255,180,105,${q/255})`:`rgba(38,14,4,${-q/255})`,Z.fillRect(0,U,1024,128)}for(let H=0;H<512;H+=2){let U=0.005+W()*0.004,N=2+W()*6,q=W()*Math.PI*2,G=W()>0.42,D=0.05+W()*0.16;Z.strokeStyle=G?`rgba(42, 16, 6, ${D})`:`rgba(240, 158, 86, ${D*0.85})`,Z.lineWidth=1+W()*2.2,Z.beginPath();for(let F=0;F<=1024;F+=24){let R=H+Math.sin(F*U+q)*N;if(F===0)Z.moveTo(F,R);else Z.lineTo(F,R)}Z.stroke(),Y.strokeStyle=G?"rgba(95,95,95,0.22)":"rgba(55,55,55,0.18)",Y.lineWidth=1.5,Y.beginPath();for(let F=0;F<=1024;F+=32){let R=H+Math.sin(F*U+q)*N;if(F===0)Y.moveTo(F,R);else Y.lineTo(F,R)}Y.stroke()}for(let H=0;H<7;H++){let U=80+W()*864,N=40+W()*432,q=18+W()*34,G=7+W()*13,D=Z.createRadialGradient(U,N,1,U,N,q);D.addColorStop(0,"rgba(34, 12, 4, 0.72)"),D.addColorStop(0.55,"rgba(66, 26, 9, 0.35)"),D.addColorStop(1,"rgba(66, 26, 9, 0)"),Z.save(),Z.translate(U,N),Z.scale(1,G/q),Z.fillStyle=D,Z.beginPath(),Z.arc(0,0,q,0,Math.PI*2),Z.fill(),Z.restore()}return{map:M9($,1,1,!0),roughnessMap:M9(K,1,1,!1)}}function kY(){let $=document.createElement("canvas");$.width=512,$.height=512;let Z=$.getContext("2d"),K=RJ(8842),Y=Z.createLinearGradient(0,0,512,512);Y.addColorStop(0,"#c8b6a2"),Y.addColorStop(0.5,"#d5c4b0"),Y.addColorStop(1,"#bda893"),Z.fillStyle=Y,Z.fillRect(0,0,512,512);for(let W=0;W<240;W++){let X=K()*512,H=0.04+K()*0.1;Z.strokeStyle=K()>0.45?`rgba(115, 92, 70, ${H})`:`rgba(248, 238, 224, ${H})`,Z.lineWidth=0.8+K()*2.5,Z.beginPath(),Z.moveTo(0,X),Z.bezierCurveTo(168.96,X+(K()-0.5)*14,337.92,X+(K()-0.5)*14,512,X+(K()-0.5)*6),Z.stroke()}for(let W=0;W<2800;W++){let X=K()*512,H=K()*512;Z.fillStyle=K()>0.5?"rgba(95,78,62,0.06)":"rgba(255,248,238,0.05)",Z.fillRect(X,H,2,1.5)}return{map:M9($,2,2,!0)}}function VY(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=document.createElement("canvas");Z.width=512,Z.height=512;let K=Z.getContext("2d"),Y=RJ(5190);$.fillStyle="#365140",$.fillRect(0,0,512,512);for(let W=0;W<60;W++){let X=Y()*512,H=Y()*512,U=36+Y()*90,N=$.createRadialGradient(X,H,2,X,H,U),q=Y()>0.45;N.addColorStop(0,q?"rgba(94, 128, 104, 0.14)":"rgba(20, 34, 26, 0.16)"),N.addColorStop(1,"rgba(42, 64, 51, 0)"),$.fillStyle=N,$.beginPath(),$.arc(X,H,U,0,Math.PI*2),$.fill()}K.fillStyle="#808080",K.fillRect(0,0,512,512);for(let W=0;W<24000;W++){let X=Y()*512,H=Y()*512,U=Y();$.fillStyle=U>0.52?"rgba(116, 148, 126, 0.12)":"rgba(16, 28, 20, 0.16)",$.fillRect(X,H,1.8,1.8);let N=Math.floor(95+U*75);K.fillStyle=`rgb(${N},${N},${N})`,K.fillRect(X,H,2,2)}return{map:M9(Q,4,3,!0),bumpMap:M9(Z,6,4,!1)}}function LY(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=RJ(7712);$.fillStyle="#151916",$.fillRect(0,0,512,512);for(let K=0;K<90;K++){let Y=Z()*512,W=Z()*512,X=45+Z()*120,H=Z(),U=H<0.42?"rgba(38, 46, 36, 0.19)":H<0.72?"rgba(48, 36, 28, 0.16)":"rgba(8, 11, 9, 0.24)";for(let N of[-512,0,512])for(let q of[-512,0,512]){let G=Y+N,D=W+q;if(G+X<0||G-X>512||D+X<0||D-X>512)continue;let F=$.createRadialGradient(G,D,4,G,D,X);F.addColorStop(0,U),F.addColorStop(1,"rgba(20, 24, 20, 0)"),$.fillStyle=F,$.beginPath(),$.arc(G,D,X,0,Math.PI*2),$.fill()}}for(let K=0;K<14000;K++){let Y=Z()*512,W=Z()*512;$.fillStyle=Z()>0.5?"rgba(255,255,245,0.022)":"rgba(0,0,0,0.05)",$.fillRect(Y,W,1.5,1.5)}return M9(Q,1,1,!0)}function zY(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d");$.fillStyle="#1a1c1d",$.fillRect(0,0,256,256);let Z=8;for(let K=0;K<256;K+=Z){let Y=K/Z%2===0?0:Z/2;for(let W=0;W<256;W+=Z)$.fillStyle="#070809",$.beginPath(),$.arc(W+Y,K,2.3,0,Math.PI*2),$.fill()}return M9(Q,3,2,!0)}function BY(){let Q=document.createElement("canvas");Q.width=1024,Q.height=1024;let $=Q.getContext("2d"),Z=RJ(9921),K=$.createRadialGradient(512,512,40,512,512,512);K.addColorStop(0,"#222526"),K.addColorStop(0.45,"#151718"),K.addColorStop(0.85,"#0d0e10"),K.addColorStop(1,"#090a0b"),$.fillStyle=K,$.fillRect(0,0,1024,1024);for(let Y=0;Y<90;Y++){let W=Z()*1024,X=Z()*1024,H=40+Z()*140,U=$.createRadialGradient(W,X,2,W,X,H);U.addColorStop(0,Z()>0.5?"rgba(54, 58, 56, 0.08)":"rgba(6, 7, 8, 0.12)"),U.addColorStop(1,"rgba(18, 20, 21, 0)"),$.fillStyle=U,$.beginPath(),$.arc(W,X,H,0,Math.PI*2),$.fill()}return M9(Q,1,1,!0)}function IY(){let $=document.createElement("canvas");$.width=512,$.height=256;let Z=$.getContext("2d");Z.fillStyle="#141618",Z.fillRect(0,0,512,256),Z.strokeStyle="rgba(255,255,255,0.03)",Z.lineWidth=1;for(let K=0;K<512;K+=8)Z.beginPath(),Z.moveTo(K,0),Z.lineTo(K,256),Z.stroke();for(let K=0;K<256;K+=8)Z.beginPath(),Z.moveTo(0,K),Z.lineTo(512,K),Z.stroke();return Z.fillStyle="rgba(210, 214, 218, 0.55)",Z.font="bold 20px sans-serif",Z.textAlign="center",Z.fillText("STUDIO PRO",256,222),Z.fillStyle="rgba(180, 184, 188, 0.35)",Z.font="11px sans-serif",Z.fillText("SOFTBOX 90×60",256,238),M9($,1,1,!0)}var g8={length:10.8,width:6.5,height:3.55,eaveHeight:2.22,bevelStartZ:-1.72,wallThick:0.16,plinthHeight:0.24,plinthOverhang:0.22};function wY(J){let Q=new U8;Q.name="WorshipHallDiorama",J.add(Q);let $=MY(),Z=kY(),K=VY(),Y=LY(),W=zY(),X=BY(),H=IY(),U={birch:new e0({map:Z.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new e0({map:Z.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new e0({color:1447961,roughness:0.88,metalness:0.05}),interiorWall:new e0({map:Y,color:16777215,roughness:0.92,metalness:0.02}),ceilingDark:new e0({map:Y,color:13159878,roughness:0.95,metalness:0.02}),carpet:new e0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.014,color:12046272,roughness:0.93,metalness:0}),stageCarpet:new e0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.012,color:13164240,roughness:0.9,metalness:0}),stepTrim:new e0({color:1316630,roughness:0.65,metalness:0.12}),curtain:new e0({color:855822,roughness:0.96,metalness:0}),pewWood:new e0({map:$.map,roughnessMap:$.roughnessMap,color:16766904,roughness:0.3,metalness:0.06}),pewSeat:new e0({color:2106402,roughness:0.86,metalness:0.02}),pewMetal:new e0({color:1316375,roughness:0.45,metalness:0.65}),aluminum:new e0({color:13685976,roughness:0.28,metalness:0.88}),darkMetal:new e0({color:1974564,roughness:0.42,metalness:0.78}),speakerBox:new e0({color:1513754,roughness:0.72,metalness:0.14}),speakerGrille:new e0({map:W,color:2764080,roughness:0.55,metalness:0.55}),paCabinet:new e0({color:2760476,roughness:0.52,metalness:0.28}),paCone:new e0({color:7030589,roughness:0.42,metalness:0.25}),softboxHood:new e0({map:H,color:16777215,roughness:0.82,metalness:0.05,side:h8}),softboxDiffuser:new e0({color:16775406,emissive:16773336,emissiveIntensity:2.2,roughness:0.3,side:h8}),ledTube:new e0({color:16777215,emissive:16251903,emissiveIntensity:3.4,roughness:0.15}),crossMetal:new e0({color:2500906,roughness:0.34,metalness:0.78}),crossGlow:new e0({color:13621972,emissive:11058354,emissiveIntensity:0.65,roughness:0.4}),tvBezel:new e0({color:1184533,roughness:0.38,metalness:0.45}),tvScreen:new e0({color:1840145,roughness:0.12,metalness:0.28}),studioFloor:new e0({map:X,color:16777215,roughness:0.9,metalness:0.04})},N=new K0(new UJ(46,64),U.studioFloor);N.rotation.x=-Math.PI/2,N.position.y=-(g8.plinthHeight+0.08),N.receiveShadow=!0,Q.add(N),xN(Q,U),gN(Q,U),pN(Q,U);let q=mN(Q,U),G=dN(Q,U);lN(Q,U);let D=uN(Q,U);sN(Q,U);let F=nN(J,Q,G,D,q);return{root:Q,lights:F,materials:U,softboxParts:G,ceilingParts:D,crossGlowParts:q}}function xN(J,Q){let{length:$,width:Z,height:K,eaveHeight:Y,bevelStartZ:W,wallThick:X,plinthHeight:H,plinthOverhang:U}=g8,N=$/2,q=Z/2,G=new U8;G.name="DioramaShell",J.add(G);let D=new K0(new y0($+2*(X+U),H,Z+2*(X+U)),Q.birch);D.position.set(0,-H/2-0.08,0),D.castShadow=!0,D.receiveShadow=!0,G.add(D);let F=new K0(new y0($+2*X,0.1,Z+2*X),Q.birchDarker);F.position.set(0,-0.05,0),F.castShadow=!0,F.receiveShadow=!0,G.add(F);let R=new K0(new x8($,Z),Q.carpet);R.rotation.x=-Math.PI/2,R.position.set(0,0.002,0),R.receiveShadow=!0,G.add(R);let E=new K0(new y0($+X,0.075,X),Q.birch);E.position.set(-X/2,0.0375,q+X/2),E.castShadow=!0,E.receiveShadow=!0,G.add(E);let O=new K0(new y0(X,0.075,Z+2*X),Q.birch);O.position.set(N+X/2,0.0375,0),O.castShadow=!0,O.receiveShadow=!0,G.add(O);let B=new Y9;B.moveTo(-(q+X),0),B.lineTo(q+X,0),B.lineTo(q+X,Y+0.06),B.lineTo(-(W-0.05),K+X),B.lineTo(-(q+X),K+X),B.closePath();let M=new T9(B,{depth:X,bevelEnabled:!1});M.rotateY(Math.PI/2);let I=new K0(M,Q.exteriorShell);I.position.set(-N-X,0,0),I.castShadow=!0,I.receiveShadow=!0,G.add(I);let S=new Y9;S.moveTo(-q,0),S.lineTo(q,0),S.lineTo(q,Y),S.lineTo(-W,K),S.lineTo(-q,K),S.closePath();let _=new HJ(S);_.rotateY(Math.PI/2);let C=_.attributes.position,v=_.attributes.uv;for(let Y0=0;Y0<C.count;Y0++)v.setXY(Y0,(C.getZ(Y0)+q)/Z,C.getY(Y0)/K);v.needsUpdate=!0;let k=new K0(_,Q.interiorWall);k.position.set(-N+0.005,0,0),k.receiveShadow=!0,G.add(k);let L=new K0(new y0(X+0.008,K+X,0.03),Q.birch);L.position.set(-N-X/2,(K+X)/2,q+X-0.01),L.castShadow=!0,L.receiveShadow=!0,G.add(L);let T=new K0(new y0(0.03,K+X,X+0.008),Q.birch);T.position.set(-N-0.01,(K+X)/2,q+X/2),T.castShadow=!0,T.receiveShadow=!0,G.add(T);let h=new K0(new y0($+X,Y+0.06,X),Q.exteriorShell);h.position.set(-X/2,(Y+0.06)/2,-q-X/2),h.castShadow=!0,h.receiveShadow=!0,G.add(h);let g=new K0(new x8($,Y),Q.interiorWall);g.position.set(0,Y/2,-q+0.004),g.receiveShadow=!0,G.add(g);let d=W- -q,u=K-Y,l=Math.hypot(d,u),r=Math.atan2(u,d),j=(-q+W)/2,e=(Y+K)/2,Q0=new U8;Q0.position.set(0,e,j),Q0.rotation.x=-r;let w0=new K0(new y0($+X,X,l+0.14),Q.exteriorShell);w0.position.set(-X/2,X/2,0),w0.castShadow=!0,w0.receiveShadow=!0,Q0.add(w0);let f0=new K0(new x8($,l+0.02),Q.ceilingDark);f0.rotation.x=Math.PI/2,f0.position.set(0,-0.003,0),f0.receiveShadow=!0,Q0.add(f0),G.add(Q0);let s=q+X-W,W0=(W+q+X)/2,L0=new K0(new y0($+X,X,s),Q.exteriorShell);L0.position.set(-X/2,K+X/2,W0-0.028),L0.castShadow=!0,L0.receiveShadow=!0,G.add(L0);let R0=new K0(new x8($,q-W+0.02),Q.ceilingDark);R0.rotation.x=Math.PI/2,R0.position.set(0,K-0.003,(W+q)/2),R0.receiveShadow=!0,G.add(R0);let U0=new K0(new y0($+X+0.012,X+0.006,0.036),Q.birch);U0.position.set(-X/2,K+X/2,q+X-0.008),U0.castShadow=!0,U0.receiveShadow=!0,G.add(U0);let k0=new Y9;k0.moveTo(-(q+X),K),k0.lineTo(-W,K),k0.lineTo(q,Y),k0.lineTo(q,0),k0.lineTo(q+X,0),k0.lineTo(q+X,Y+0.08),k0.lineTo(-(W-0.06),K+X),k0.lineTo(-(q+X),K+X),k0.closePath();let x0=new T9(k0,{depth:0.032,bevelEnabled:!1});x0.rotateY(Math.PI/2);let P0=new K0(x0,Q.birch);P0.position.set(N-0.004,0,0),P0.castShadow=!0,P0.receiveShadow=!0,G.add(P0);let n=new K0(new y0($+X,0.025,X),Q.birchDarker);n.position.set(-X/2,K+0.004,q+X/2),G.add(n)}function gN(J,Q){let{length:$,width:Z}=g8,K=$/2,Y=Z/2,W=new U8;W.name="CurvedStage",J.add(W);function X(q,G,D,F,R){let E=new Y9,O=40;E.moveTo(-K,-Y),E.lineTo(-K,Y);for(let _=0;_<=40;_++){let C=_/40,v=Y-C*Z,k=v/Y,L=q+G*Math.cos(k*(Math.PI/2));E.lineTo(L,v)}E.closePath();let B=new T9(E,{depth:D,bevelEnabled:!1,curveSegments:32});B.rotateX(-Math.PI/2);let M=B.attributes.position,I=B.attributes.uv;for(let _=0;_<M.count;_++)I.setXY(_,(M.getX(_)+K)*0.18,(M.getZ(_)+Y)*0.18);I.needsUpdate=!0;let S=new K0(B,[R,Q.stepTrim]);return S.position.y=F,S.castShadow=!0,S.receiveShadow=!0,S}let H=X(-2.42,0.42,0.2,0.001,Q.carpet);W.add(H);let U=X(-2.82,0.4,0.21,0.201,Q.stageCarpet);W.add(U);function N(q,G,D){let F=[],R=36;for(let B=0;B<=36;B++){let M=B/36,I=-Y+M*Z,S=I/Y,_=q+G*Math.cos(S*(Math.PI/2))+0.008;F.push(new A(_,D,I))}let E=new w6(F),O=new K0(new C6(E,44,0.014,8,!1),Q.stepTrim);O.castShadow=!0,W.add(O)}N(-2.42,0.42,0.198),N(-2.82,0.4,0.408)}function _Y(J){let Q=new U8,$=new Y9;$.moveTo(0,0),$.lineTo(0.42,0),$.lineTo(0.42,0.11),$.lineTo(0.14,0.34),$.lineTo(0.02,0.32),$.lineTo(0,0.22),$.closePath();let Z=new T9($,{depth:0.62,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});Z.translate(-0.21,0,-0.31);let K=new K0(Z,J.speakerBox);K.castShadow=!0,K.receiveShadow=!0,Q.add(K);let Y=Math.atan2(0.23000000000000004,0.27999999999999997),W=Math.hypot(0.27999999999999997,0.23000000000000004),X=new K0(new y0(W*0.88,0.014,0.54),J.speakerGrille);X.position.set(0.075,0.228,0),X.rotation.z=-Y,X.castShadow=!0,Q.add(X);let H=new y0(0.12,0.06,0.018);for(let U of[-1,1]){let N=new K0(H,J.darkMetal);N.position.set(-0.02,0.13,U*0.315),Q.add(N)}return Q}function pN(J,Q){let Z=_Y(Q);Z.position.set(-3.12,0.412,2.02),Z.rotation.y=Math.PI+0.32,J.add(Z);let K=new w6([new A(-3.32,0.432,2.25),new A(-3.65,0.424,2.55),new A(-4.25,0.424,2.75),new A(-4.95,0.424,2.6),new A(-5.32,0.424,2.2)]),Y=new K0(new C6(K,28,0.011,6,!1),Q.pewMetal);Y.castShadow=!0,J.add(Y);let W=_Y(Q);W.position.set(-3.08,0.412,-1.68),W.rotation.y=Math.PI-0.36,J.add(W)}function mN(J,Q){let $=-g8.length/2,Z=0.41,K=new U8;K.name="StageCurtains";function Y(R,E,O){let B=Math.abs(E-R),M=Math.max(8,Math.floor(B/0.11)),I=O-0.41,S=new x8(B,I,M*4,2),_=S.attributes.position;for(let v=0;v<_.count;v++){let k=_.getX(v),L=Math.sin(k/B*M*Math.PI*2)*0.055;_.setZ(v,L)}S.computeVertexNormals();let C=new K0(S,Q.curtain);C.rotation.y=Math.PI/2,C.position.set($+0.11,0.41+I/2,(R+E)/2),C.castShadow=!0,C.receiveShadow=!0,K.add(C)}Y(2.05,3.22,g8.height-0.04),Y(-3.2,-1.78,g8.eaveHeight+0.55),J.add(K);let W=new U8;W.position.set($+0.095,2.02,1.38);let X=new K0(new y0(0.055,1.26,0.064),Q.crossMetal);X.castShadow=!0,W.add(X);let H=new K0(new y0(0.055,0.064,0.74),Q.crossMetal);H.position.set(0,0.23,0),H.castShadow=!0,W.add(H);let U=new K0(new y0(0.018,1.28,0.084),Q.crossGlow);U.position.set(-0.032,0,0),W.add(U);let N=new K0(new y0(0.018,0.084,0.76),Q.crossGlow);N.position.set(-0.032,0.23,0),W.add(N),J.add(W);let q=new U8;q.position.set($+0.14,2.15,-0.15);let G=new K0(new y0(0.055,0.82,1.42),Q.tvBezel);G.castShadow=!0,q.add(G);let D=new K0(new x8(1.36,0.76),Q.tvScreen);D.rotation.y=Math.PI/2,D.position.set(0.03,0,0),q.add(D);let F=new K0(new y0(0.14,0.26,0.36),Q.darkMetal);return F.position.set(-0.07,0,0),q.add(F),J.add(q),{glowMeshes:[U,N],crossPosition:W.position.clone()}}function dN(J,Q){let $=new U8;$.name="LightingTruss",J.add($);let Z=-2.22,K=2.94,Y=-1.58,W=2.22,X=W-Y,H=(Y+W)/2,U=0.125,N=new s8(0.018,0.018,X,10);N.rotateX(Math.PI/2);let q=[[-U,-U],[U,-U],[-U,U],[U,U]];for(let[_,C]of q){let v=new K0(N,Q.aluminum);v.position.set(Z+_,K+C,H),v.castShadow=!0,$.add(v)}let G=new A(0,1,0);function D(_,C,v=0.009){let k=new A().subVectors(C,_),L=k.length(),T=new K0(new s8(v,v,L,6),Q.aluminum);T.position.copy(_).add(C).multiplyScalar(0.5),T.quaternion.setFromUnitVectors(G,k.normalize()),$.add(T)}let F=14,R=X/F;for(let _=0;_<=F;_++){let C=Y+_*R;if(_===0||_===F||_%2===0){let v=new A(Z-U,K-U,C),k=new A(Z+U,K-U,C),L=new A(Z+U,K+U,C),T=new A(Z-U,K+U,C);D(v,k,0.011),D(k,L,0.011),D(L,T,0.011),D(T,v,0.011)}if(_<F){let v=C+R,k=_%2===0;D(new A(Z+U,K+(k?-U:U),C),new A(Z+U,K+(k?U:-U),v)),D(new A(Z-U,K+(k?U:-U),C),new A(Z-U,K+(k?-U:U),v)),D(new A(Z+(k?-U:U),K+U,C),new A(Z+(k?U:-U),K+U,v)),D(new A(Z+(k?U:-U),K-U,C),new A(Z+(k?-U:U),K-U,v))}}let E=[-1.25,0.35,1.95];for(let _ of E){let C=g8.height-(K+U),v=new K0(new s8(0.014,0.014,C,8),Q.darkMetal);v.position.set(Z,K+U+C/2,_),$.add(v);let k=new K0(new y0(0.18,0.025,0.18),Q.darkMetal);k.position.set(Z,g8.height-0.014,_),$.add(k)}function O(_,C,v,k,L){let T=_/2,h=C/2,g=v/2,d=k/2,u=L/2,l=-L/2,r=[],j=[];function e(x0,P0,n,Y0){r.push(...x0,...P0,...n,...x0,...n,...Y0),j.push(0,0,1,0,1,1,0,0,1,1,0,1)}let Q0=[u,h,T],w0=[u,h,-T],f0=[u,-h,-T],s=[u,-h,T],W0=[l,d,g],L0=[l,d,-g],R0=[l,-d,-g],U0=[l,-d,g];e(W0,L0,w0,Q0),e(s,f0,R0,U0),e(Q0,s,U0,W0),e(L0,R0,f0,w0);let k0=new I8;return k0.setAttribute("position",new t0(r,3)),k0.setAttribute("uv",new t0(j,2)),k0.computeVertexNormals(),k0}let B=O(0.24,0.22,0.94,0.48,0.44),M=[],I=[];function S(_){let C=new U8;C.position.set(Z+0.04,K-U-0.04,_);let v=new K0(new y0(0.08,0.12,0.08),Q.darkMetal);v.position.y=-0.02,C.add(v);let k=new U8;k.position.set(0,-0.24,0),k.rotation.z=-0.46,C.add(k);let L=new K0(new s8(0.11,0.118,0.26,18),Q.darkMetal);L.rotation.z=Math.PI/2,L.position.set(0.26,0,0),L.castShadow=!0,k.add(L);let T=new K0(new s8(0.124,0.124,0.036,18),Q.aluminum);T.rotation.z=Math.PI/2,T.position.set(0.16,0,0),k.add(T);let h=new K0(new s8(0.08,0.1,0.055,16),Q.aluminum);h.rotation.z=Math.PI/2,h.position.set(0.4,0,0),k.add(h);let g=new K0(new y0(0.03,0.024,0.32),Q.darkMetal);g.position.set(0.24,0.22,0),k.add(g);for(let l of[-1,1]){let r=new K0(new y0(0.028,0.24,0.02),Q.darkMetal);r.position.set(0.24,0.11,l*0.15),k.add(r)}let d=new K0(B,Q.softboxHood);d.position.set(-0.08,0,0),d.castShadow=!0,k.add(d);let u=new K0(new x8(0.88,0.43),Q.softboxDiffuser);u.rotation.y=-Math.PI/2,u.position.set(-0.275,0,0),k.add(u),M.push(u),$.add(C),I.push(new A(Z-0.15,K-0.42,_))}return S(1.06),S(-0.36),{diffuserMeshes:M,lampPositions:I}}function lN(J,Q){let $=new U8;$.name="SuspendedPASpeakers",J.add($);function Z(){let W=new U8,X=new K0(new y0(0.54,0.44,0.6),Q.paCabinet);X.castShadow=!0,X.receiveShadow=!0,W.add(X);let H=new K0(new y0(0.04,0.38,0.54),Q.darkMetal);H.position.set(0.27,0,0),W.add(H);let U=new K0(new qJ(0.14,0.018,12,24),Q.paCone);U.rotation.y=Math.PI/2,U.position.set(0.295,-0.01,-0.09),W.add(U);let N=new K0(new s8(0.135,0.042,0.055,20),Q.paCone);N.rotation.z=-Math.PI/2,N.position.set(0.27,-0.01,-0.09),W.add(N);let q=new K0(new NJ(0.045,14,10),Q.darkMetal);q.scale.set(0.5,1,1),q.position.set(0.26,-0.01,-0.09),W.add(q);let G=new K0(new y0(0.05,0.15,0.15),Q.paCone);G.position.set(0.285,0.04,0.15),W.add(G);let D=new K0(new s8(0.016,0.016,0.34,8),Q.darkMetal);return D.position.set(0,0.37,0),W.add(D),W}let K=Z();K.position.set(-4.35,3.04,1.82),K.rotation.z=-0.22,K.rotation.y=-0.22,$.add(K);let Y=Z();Y.position.set(-4.25,3.04,-0.78),Y.rotation.z=-0.22,Y.rotation.y=0.22,$.add(Y)}function uN(J,Q){let $=new U8;$.name="CeilingLEDs",J.add($);let Z=[],K=[{x:-2.4,z:0.72,len:1.15},{x:-0.2,z:0.22,len:1.18},{x:2.35,z:-0.22,len:1.25},{x:-3.2,z:2.05,len:0.95}];for(let Y of K){let W=new U8;W.position.set(Y.x,g8.height-0.032,Y.z);let X=new K0(new y0(Y.len+0.08,0.028,0.09),Q.darkMetal);X.position.y=0.014,W.add(X);let H=new K0(new y0(Y.len,0.028,0.068),Q.ledTube);H.position.y=-0.008,W.add(H),Z.push(H);for(let U of[-1,1]){let N=new K0(new y0(0.03,0.04,0.094),Q.aluminum);N.position.set(U*(Y.len/2+0.02),0.004,0),W.add(N)}$.add(W)}return{tubeMeshes:Z,fixturePositions:K}}function cN(J,Q=0){let $=new U8,Z=2.28,K=0.45,Y=0.42,W=0.032,X=new K0(new y0(0.42,0.055,2.28),J.pewSeat);X.position.set(0,0.45,0),X.castShadow=!0,X.receiveShadow=!0,$.add(X);let H=new K0(new y0(0.39,0.016,2.25),J.pewSeat);H.position.set(0,0.481,0),$.add(H);let U=-0.17,N=new U8;N.position.set(0.245,0.72,0),N.rotation.z=U;let q=J.pewWood,G=new y0(0.036,0.165,2.2399999999999998),D=new y0(0.036,0.155,2.2399999999999998);for(let B of[G,D]){let M=B.attributes.uv;for(let I=0;I<M.count;I++)M.setXY(I,M.getX(I)+Q*0.17,M.getY(I)+Q*0.23);M.needsUpdate=!0}let F=new K0(G,q);F.position.set(0,0.095,0),F.castShadow=!0,F.receiveShadow=!0,N.add(F);let R=new K0(D,q);R.position.set(0,-0.085,0),R.castShadow=!0,R.receiveShadow=!0,N.add(R);for(let B of[-1.1219999999999999,1.1219999999999999]){let M=new K0(new y0(0.044,0.44,0.03),J.pewMetal);M.position.set(0.004,-0.02,B),M.castShadow=!0,N.add(M)}$.add(N);let E=[-1.0799999999999998,0,1.0799999999999998];for(let B of E){let M=new K0(new y0(0.032,0.45,0.032),J.pewMetal);M.position.set(-0.16999999999999998,0.225,B),M.castShadow=!0,$.add(M);let I=new K0(new y0(0.032,0.47000000000000003,0.032),J.pewMetal);I.position.set(0.19,0.225,B),I.rotation.z=-0.08,I.castShadow=!0,$.add(I);let S=new K0(new y0(0.39999999999999997,0.032,0.032),J.pewMetal);S.position.set(0.01,0.41200000000000003,B),$.add(S);let _=new K0(new y0(0.39999999999999997,0.022,0.022),J.pewMetal);_.position.set(0.01,0.14,B),$.add(_)}let O=new K0(new y0(0.024,0.024,2.1599999999999997),J.pewMetal);return O.position.set(0.04,0.14,0),$.add(O),$}function sN(J,Q){let $=new U8;$.name="SeatingPews",J.add($);let Z=7,K=-1.42,Y=0.96,W=[1.58,-1.58],X=0;for(let H=0;H<Z;H++){let U=K+H*Y;for(let N=0;N<W.length;N++){let q=cN(Q,X++);q.position.set(U,0.002,W[N]),$.add(q)}}}function nN(J,Q,$,Z,K){let Y=new B7(14477024,1975840,0.42);J.add(Y);let W=new GJ(16774374,1.35);W.position.set(9.5,11.5,10.5),W.castShadow=!0,W.shadow.mapSize.set(2048,2048),W.shadow.camera.near=2,W.shadow.camera.far=34,W.shadow.camera.left=-9.5,W.shadow.camera.right=9.5,W.shadow.camera.top=9.5,W.shadow.camera.bottom=-9.5,W.shadow.bias=-0.0004,W.shadow.normalBias=0.025,J.add(W);let X=new GJ(13359332,0.36);X.position.set(-8,6.5,-9),J.add(X);let H=[],U=[new A(-4.15,0.4,1.05),new A(-4.15,0.4,-0.55)];$.lampPositions.forEach((D,F)=>{let R=new _7(16773596,26,12,Math.PI/3.1,0.65,1.45);R.position.copy(D),R.target.position.copy(U[F]),R.castShadow=!0,R.shadow.mapSize.set(1024,1024),R.shadow.bias=-0.0006,R.shadow.normalBias=0.02,Q.add(R),Q.add(R.target),H.push(R)});let N=[],q=[{x:-1.4,y:g8.height-0.22,z:0.6,intensity:11.5},{x:0.7,y:g8.height-0.22,z:0.15,intensity:13.5},{x:3.1,y:g8.height-0.22,z:-0.1,intensity:12},{x:1.5,y:g8.height-0.25,z:1.85,intensity:7.5}];for(let D of q){let F=new o9(16185596,D.intensity,13.5,1.6);F.position.set(D.x,D.y,D.z),F.userData.baseIntensity=D.intensity,Q.add(F),N.push(F)}let G=new o9(14477536,2.8,3.6,1.8);return G.position.set(K.crossPosition.x+0.35,K.crossPosition.y+0.15,K.crossPosition.z),Q.add(G),{hemiLight:Y,studioKey:W,studioRim:X,softboxLights:H,ceilingLights:N,crossLight:G}}var g$={hero:{pos:new A(12.2,3.05,11.9),target:new A(-0.2,1.38,-0.25)},stage:{pos:new A(2.35,1.92,2.75),target:new A(-4.15,1.55,0.3)},audience:{pos:new A(4.4,1.52,0.35),target:new A(-4.2,1.55,0.2)},truss:{pos:new A(2.3,2.45,3.4),target:new A(-2.6,2.55,0.25)},top:{pos:new A(1.5,13,5.4),target:new A(-0.3,0.5,0)},rear:{pos:new A(11.4,3.4,-6.2),target:new A(-0.6,1.2,0.1)}},f7={studio:{exposure:1.08,envIntensity:0.34,hemi:0.44,studioKey:1.38,studioRim:0.38,softboxMult:1,ceilingMult:1,crossMult:1},worship:{exposure:0.98,envIntensity:0.18,hemi:0.2,studioKey:0.58,studioRim:0.24,softboxMult:1.45,ceilingMult:0.28,crossMult:1.8},inspect:{exposure:1.28,envIntensity:0.62,hemi:0.82,studioKey:1.95,studioRim:0.72,softboxMult:1.15,ceilingMult:1.35,crossMult:1.1}};function p$(J){let Q=document.getElementById("error-banner"),$=document.getElementById("loading-overlay");if($)$.classList.add("is-hidden");if(Q)Q.textContent=J,Q.classList.remove("hidden")}function CY(){let J=document.getElementById("scene-canvas");if(!J){p$("Не удалось найти элемент canvas для отображения 3D-сцены.");return}let Q;try{Q=new y$({canvas:J,antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!1})}catch(j){p$(`Ваш браузер не поддерживает WebGL: ${j?.message||j}`);return}Q.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Q.setSize(window.innerWidth,window.innerHeight),Q.outputColorSpace=B6,Q.toneMapping=rJ,Q.toneMappingExposure=f7.studio.exposure,Q.shadowMap.enabled=!0,Q.shadowMap.type=lJ,Q.shadowMap.autoUpdate=!1,Q.shadowMap.needsUpdate=!0;let $=new _6;$.background=new i0(723981),$.fog=new YJ(723981,0.022);let Z=new FJ(Q),K=Z.fromScene(new x$,0.04).texture;$.environment=K,$.environmentIntensity=f7.studio.envIntensity,Z.dispose();let Y=new B8(33,window.innerWidth/window.innerHeight,0.1,120);Y.position.copy(g$.hero.pos);let W=new h$(Y,J);W.target.copy(g$.hero.target),W.enableDamping=!0,W.dampingFactor=0.08,W.rotateSpeed=0.72,W.zoomSpeed=0.85,W.panSpeed=0.7,W.minDistance=2.4,W.maxDistance=28,W.maxPolarAngle=Math.PI*0.495,W.autoRotate=!1,W.autoRotateSpeed=0.55,W.update();let X=wY($),H="studio",U=!0,N=!0,q=!0,G=null,D=null,F=!1,R=0,E=new A,O=new A;function B(j=2){if(R=Math.max(R,j),D===null)D=requestAnimationFrame(r)}function M(j){let e=g$[j];if(!e)return;G={startTime:performance.now(),duration:750,fromPos:Y.position.clone(),toPos:e.pos.clone(),fromTarget:W.target.clone(),toTarget:e.target.clone()},B(4)}function I(){let j=f7[H]||f7.studio;Q.toneMappingExposure=j.exposure,$.environmentIntensity=j.envIntensity,X.lights.hemiLight.intensity=j.hemi,X.lights.studioKey.intensity=j.studioKey,X.lights.studioRim.intensity=j.studioRim,X.lights.softboxLights.forEach((e)=>{e.intensity=N?26*j.softboxMult:0}),X.materials.softboxDiffuser.emissiveIntensity=N?2.2*j.softboxMult:0.04,X.lights.ceilingLights.forEach((e)=>{e.intensity=U?e.userData.baseIntensity*j.ceilingMult:0}),X.materials.ledTube.emissiveIntensity=U?3.4*Math.max(0.45,j.ceilingMult):0.06,X.lights.crossLight.intensity=q?2.8*j.crossMult:0,X.materials.crossGlow.emissiveIntensity=q?0.9*j.crossMult:0,Q.shadowMap.needsUpdate=!0,B(2)}I(),W.addEventListener("start",()=>{G=null,F=!0,B(4)}),W.addEventListener("end",()=>{F=!1,B(10)}),W.addEventListener("change",()=>{B(2)});let S=document.querySelectorAll("[data-camera]");S.forEach((j)=>{j.addEventListener("click",()=>{let e=j.getAttribute("data-camera");S.forEach((Q0)=>Q0.classList.toggle("active",Q0===j)),M(e)})});let _=document.querySelectorAll("[data-mood]");_.forEach((j)=>{j.addEventListener("click",()=>{H=j.getAttribute("data-mood")||"studio",_.forEach((e)=>e.classList.toggle("active",e===j)),I()})});let C=document.getElementById("toggle-ceiling");if(C)C.addEventListener("change",(j)=>{U=j.target.checked,I()});let v=document.getElementById("toggle-softboxes");if(v)v.addEventListener("change",(j)=>{N=j.target.checked,I()});let k=document.getElementById("toggle-cross-glow");if(k)k.addEventListener("change",(j)=>{q=j.target.checked,I()});let L=document.getElementById("toggle-autorotate");if(L)L.addEventListener("change",(j)=>{if(W.autoRotate=j.target.checked,W.autoRotate)B(2)});let T=document.getElementById("btn-reset");if(T)T.addEventListener("click",()=>{S.forEach((j)=>j.classList.toggle("active",j.getAttribute("data-camera")==="hero")),M("hero")});let h=document.getElementById("btn-toggle-panel"),g=document.getElementById("control-panel");if(h&&g)h.addEventListener("click",()=>{let j=g.classList.toggle("is-collapsed");h.setAttribute("aria-expanded",String(!j))});J.addEventListener("webglcontextlost",(j)=>{if(j.preventDefault(),D!==null)cancelAnimationFrame(D),D=null;p$("Контекст WebGL был потерян. Попробуйте обновить страницу.")});function d(){let{innerWidth:j,innerHeight:e}=window;Y.aspect=j/e,Y.updateProjectionMatrix(),Q.setSize(j,e),B(2)}window.addEventListener("resize",d);function u(j){return 1-Math.pow(1-j,3)}let l=!1;function r(j){if(D=null,G){let Q0=Math.min(1,(j-G.startTime)/G.duration),w0=u(Q0);if(Y.position.lerpVectors(G.fromPos,G.toPos,w0),W.target.lerpVectors(G.fromTarget,G.toTarget,w0),Q0>=1)G=null}if(E.copy(Y.position),O.copy(W.target),W.update(),Q.render($,Y),!l){l=!0;let Q0=document.getElementById("loading-overlay");if(Q0)Q0.classList.add("is-hidden")}let e=E.distanceToSquared(Y.position)>0.0000001||O.distanceToSquared(W.target)>0.0000001;if(R>0)R-=1;if(G||W.autoRotate||F||e||R>0)D=requestAnimationFrame(r)}B(2)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",CY);else CY();

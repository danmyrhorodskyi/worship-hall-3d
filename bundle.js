var RZ="172",C9={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},w9={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},MZ=0,NQ=1,kZ=2;var qQ=1,cJ=2,Z9=3,R6=0,f8=1,b8=2,A9=0,o6=1,DQ=2,EQ=3,GQ=4,VZ=5,M6=100,zZ=101,LZ=102,BZ=103,IZ=104,_Z=200,CZ=201,wZ=202,AZ=203,PZ=204,TZ=205,SZ=206,jZ=207,yZ=208,fZ=209,vZ=210,bZ=211,hZ=212,xZ=213,gZ=214,sJ=0,nJ=1,iJ=2,a6=3,oJ=4,aJ=5,rJ=6,tJ=7,pZ=0,mZ=1,dZ=2,O9=0,uZ=1,lZ=2,cZ=3,eJ=4,sZ=5,nZ=6,iZ=7;var k6=301,g9=302,J7=303,Q7=304,r6=306,t6=1000,oZ=1001,aZ=1002,V6=1003,rZ=1004;var e6=1005;var p9=1006,$7=1007;var z6=1008;var P9=1009,tZ=1010,eZ=1011,JJ=1012,OQ=1013,L6=1014,T9=1015,QJ=1016,FQ=1017,RQ=1018,B6=1020,JK=35902,QK=1021,$K=1022,K9=1023,ZK=1024,KK=1025,Z7=1026,$J=1027,YK=1028,MQ=1029,UK=1030,kQ=1031;var VQ=1033,K7=33776,Y7=33777,U7=33778,X7=33779,zQ=35840,LQ=35841,BQ=35842,IQ=35843,_Q=36196,CQ=37492,wQ=37496,AQ=37808,PQ=37809,TQ=37810,SQ=37811,jQ=37812,yQ=37813,fQ=37814,vQ=37815,bQ=37816,hQ=37817,xQ=37818,gQ=37819,pQ=37820,mQ=37821,W7=36492,dQ=36494,uQ=36495,XK=36283,lQ=36284,cQ=36285,sQ=36286;var WK=3201;var HK=0,NK=1,m9="",I6="srgb",ZJ="srgb-linear",nQ="linear",H8="srgb";var qK=512,DK=513,EK=514,iQ=515,GK=516,OK=517,FK=518,RK=519;var oQ="300 es",MK=2000;class F9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){if(this._listeners===void 0)return!1;let $=this._listeners;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){if(this._listeners===void 0)return;let Z=this._listeners[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let $=this._listeners[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,Y=Z.length;K<Y;K++)Z[K].call(this,J);J.target=null}}}var C8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],s$=1234567,m6=Math.PI/180,h9=180/Math.PI;function d9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(C8[J&255]+C8[J>>8&255]+C8[J>>16&255]+C8[J>>24&255]+"-"+C8[Q&255]+C8[Q>>8&255]+"-"+C8[Q>>16&15|64]+C8[Q>>24&255]+"-"+C8[$&63|128]+C8[$>>8&255]+"-"+C8[$>>16&255]+C8[$>>24&255]+C8[Z&255]+C8[Z>>8&255]+C8[Z>>16&255]+C8[Z>>24&255]).toLowerCase()}function l0(J,Q,$){return Math.max(Q,Math.min($,J))}function aQ(J,Q){return(J%Q+Q)%Q}function fY(J,Q,$,Z,K){return Z+(J-Q)*(K-Z)/($-Q)}function vY(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function d6(J,Q,$){return(1-$)*J+$*Q}function bY(J,Q,$,Z){return d6(J,Q,1-Math.exp(-$*Z))}function hY(J,Q=1){return Q-Math.abs(aQ(J,Q*2)-Q)}function xY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function gY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function pY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function mY(J,Q){return J+Math.random()*(Q-J)}function dY(J){return J*(0.5-Math.random())}function uY(J){if(J!==void 0)s$=J;let Q=s$+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function lY(J){return J*m6}function cY(J){return J*h9}function sY(J){return(J&J-1)===0&&J!==0}function nY(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function iY(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function oY(J,Q,$,Z,K){let{cos:Y,sin:X}=Math,U=Y($/2),H=X($/2),W=Y((Q+Z)/2),N=X((Q+Z)/2),q=Y((Q-Z)/2),D=X((Q-Z)/2),E=Y((Z-Q)/2),F=X((Z-Q)/2);switch(K){case"XYX":J.set(U*N,H*q,H*D,U*W);break;case"YZY":J.set(H*D,U*N,H*q,U*W);break;case"ZXZ":J.set(H*q,H*D,U*N,U*W);break;case"XZX":J.set(U*N,H*F,H*E,U*W);break;case"YXY":J.set(H*E,U*N,H*F,U*W);break;case"ZYZ":J.set(H*F,H*E,U*N,U*W);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function G6(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw new Error("Invalid component type.")}}function y8(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw new Error("Invalid component type.")}}var rQ={DEG2RAD:m6,RAD2DEG:h9,generateUUID:d9,clamp:l0,euclideanModulo:aQ,mapLinear:fY,inverseLerp:vY,lerp:d6,damp:bY,pingpong:hY,smoothstep:xY,smootherstep:gY,randInt:pY,randFloat:mY,randFloatSpread:dY,seededRandom:uY,degToRad:lY,radToDeg:cY,isPowerOfTwo:sY,ceilPowerOfTwo:nY,floorPowerOfTwo:iY,setQuaternionFromProperEuler:oY,normalize:y8,denormalize:G6};class H0{constructor(J=0,Q=0){H0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=l0(this.x,J.x,Q.x),this.y=l0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=l0(this.x,J,Q),this.y=l0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(l0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(l0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,Y=this.y-J.y;return this.x=K*$-Y*Z+J.x,this.y=K*Z+Y*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class m0{constructor(J,Q,$,Z,K,Y,X,U,H){if(m0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,Y,X,U,H)}set(J,Q,$,Z,K,Y,X,U,H){let W=this.elements;return W[0]=J,W[1]=Z,W[2]=X,W[3]=Q,W[4]=K,W[5]=U,W[6]=$,W[7]=Y,W[8]=H,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,Y=$[0],X=$[3],U=$[6],H=$[1],W=$[4],N=$[7],q=$[2],D=$[5],E=$[8],F=Z[0],R=Z[3],G=Z[6],O=Z[1],B=Z[4],M=Z[7],I=Z[2],S=Z[5],C=Z[8];return K[0]=Y*F+X*O+U*I,K[3]=Y*R+X*B+U*S,K[6]=Y*G+X*M+U*C,K[1]=H*F+W*O+N*I,K[4]=H*R+W*B+N*S,K[7]=H*G+W*M+N*C,K[2]=q*F+D*O+E*I,K[5]=q*R+D*B+E*S,K[8]=q*G+D*M+E*C,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],Y=J[4],X=J[5],U=J[6],H=J[7],W=J[8];return Q*Y*W-Q*X*H-$*K*W+$*X*U+Z*K*H-Z*Y*U}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],Y=J[4],X=J[5],U=J[6],H=J[7],W=J[8],N=W*Y-X*H,q=X*U-W*K,D=H*K-Y*U,E=Q*N+$*q+Z*D;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);let F=1/E;return J[0]=N*F,J[1]=(Z*H-W*$)*F,J[2]=(X*$-Z*Y)*F,J[3]=q*F,J[4]=(W*Q-Z*U)*F,J[5]=(Z*K-X*Q)*F,J[6]=D*F,J[7]=($*U-H*Q)*F,J[8]=(Y*Q-$*K)*F,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,Y,X){let U=Math.cos(K),H=Math.sin(K);return this.set($*U,$*H,-$*(U*Y+H*X)+Y+J,-Z*H,Z*U,-Z*(-H*Y+U*X)+X+Q,0,0,1),this}scale(J,Q){return this.premultiply(h7.makeScale(J,Q)),this}rotate(J){return this.premultiply(h7.makeRotation(-J)),this}translate(J,Q){return this.premultiply(h7.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var h7=new m0;function tQ(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function c6(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function kK(){let J=c6("canvas");return J.style.display="block",J}var n$={};function u9(J){if(J in n$)return;n$[J]=!0,console.warn(J)}function VK(J,Q,$){return new Promise(function(Z,K){function Y(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(Y,$);break;default:Z()}}setTimeout(Y,$)})}function zK(J){let Q=J.elements;Q[2]=0.5*Q[2]+0.5*Q[3],Q[6]=0.5*Q[6]+0.5*Q[7],Q[10]=0.5*Q[10]+0.5*Q[11],Q[14]=0.5*Q[14]+0.5*Q[15]}function LK(J){let Q=J.elements;if(Q[11]===-1)Q[10]=-Q[10]-1,Q[14]=-Q[14];else Q[10]=-Q[10],Q[14]=-Q[14]+1}var i$=new m0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),o$=new m0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function aY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,Y,X){if(this.enabled===!1||Y===X||!Y||!X)return K;if(this.spaces[Y].transfer==="srgb")K.r=E9(K.r),K.g=E9(K.g),K.b=E9(K.b);if(this.spaces[Y].primaries!==this.spaces[X].primaries)K.applyMatrix3(this.spaces[Y].toXYZ),K.applyMatrix3(this.spaces[X].fromXYZ);if(this.spaces[X].transfer==="srgb")K.r=F6(K.r),K.g=F6(K.g),K.b=F6(K.b);return K},fromWorkingColorSpace:function(K,Y){return this.convert(K,this.workingColorSpace,Y)},toWorkingColorSpace:function(K,Y){return this.convert(K,Y,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getLuminanceCoefficients:function(K,Y=this.workingColorSpace){return K.fromArray(this.spaces[Y].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,Y,X){return K.copy(this.spaces[Y].toXYZ).multiply(this.spaces[X].fromXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:i$,fromXYZ:o$,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:i$,fromXYZ:o$,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var t0=aY();function E9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function F6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var $6;class eQ{static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let Q;if(J instanceof HTMLCanvasElement)Q=J;else{if($6===void 0)$6=c6("canvas");$6.width=J.width,$6.height=J.height;let $=$6.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);Q=$6}if(Q.width>2048||Q.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Q.toDataURL("image/jpeg",0.6);else return Q.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=c6("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let Y=0;Y<K.length;Y++)K[Y]=E9(K[Y]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(E9(Q[$]/255)*255);else Q[$]=E9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var rY=0;class H7{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rY++}),this.uuid=d9(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let Y=0,X=Z.length;Y<X;Y++)if(Z[Y].isDataTexture)K.push(x7(Z[Y].image));else K.push(x7(Z[Y]))}else K=x7(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function x7(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return eQ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var tY=0;class A8 extends F9{constructor(J=A8.DEFAULT_IMAGE,Q=A8.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,Y=1008,X=1023,U=1009,H=A8.DEFAULT_ANISOTROPY,W=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:tY++}),this.uuid=d9(),this.name="",this.source=new H7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=Y,this.anisotropy=H,this.format=X,this.internalFormat=null,this.type=U,this.offset=new H0(0,0),this.repeat=new H0(1,1),this.center=new H0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new m0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=W,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}A8.DEFAULT_IMAGE=null;A8.DEFAULT_MAPPING=300;A8.DEFAULT_ANISOTROPY=1;class U8{constructor(J=0,Q=0,$=0,Z=1){U8.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,Y=J.elements;return this.x=Y[0]*Q+Y[4]*$+Y[8]*Z+Y[12]*K,this.y=Y[1]*Q+Y[5]*$+Y[9]*Z+Y[13]*K,this.z=Y[2]*Q+Y[6]*$+Y[10]*Z+Y[14]*K,this.w=Y[3]*Q+Y[7]*$+Y[11]*Z+Y[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,Y=0.01,X=0.1,U=J.elements,H=U[0],W=U[4],N=U[8],q=U[1],D=U[5],E=U[9],F=U[2],R=U[6],G=U[10];if(Math.abs(W-q)<0.01&&Math.abs(N-F)<0.01&&Math.abs(E-R)<0.01){if(Math.abs(W+q)<0.1&&Math.abs(N+F)<0.1&&Math.abs(E+R)<0.1&&Math.abs(H+D+G-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let B=(H+1)/2,M=(D+1)/2,I=(G+1)/2,S=(W+q)/4,C=(N+F)/4,A=(E+R)/4;if(B>M&&B>I)if(B<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(B),Z=S/$,K=C/$;else if(M>I)if(M<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(M),$=S/Z,K=A/Z;else if(I<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(I),$=C/K,Z=A/K;return this.set($,Z,K,Q),this}let O=Math.sqrt((R-E)*(R-E)+(N-F)*(N-F)+(q-W)*(q-W));if(Math.abs(O)<0.001)O=1;return this.x=(R-E)/O,this.y=(N-F)/O,this.z=(q-W)/O,this.w=Math.acos((H+D+G-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=l0(this.x,J.x,Q.x),this.y=l0(this.y,J.y,Q.y),this.z=l0(this.z,J.z,Q.z),this.w=l0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=l0(this.x,J,Q),this.y=l0(this.y,J,Q),this.z=l0(this.z,J,Q),this.w=l0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(l0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class J$ extends F9{constructor(J=1,Q=1,$={}){super();this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=1,this.scissor=new U8(0,0,J,Q),this.scissorTest=!1,this.viewport=new U8(0,0,J,Q);let Z={width:J,height:Q,depth:1};$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},$);let K=new A8(Z,$.mapping,$.wrapS,$.wrapT,$.magFilter,$.minFilter,$.format,$.type,$.anisotropy,$.colorSpace);K.flipY=!1,K.generateMipmaps=$.generateMipmaps,K.internalFormat=$.internalFormat,this.textures=[];let Y=$.count;for(let X=0;X<Y;X++)this.textures[X]=K.clone(),this.textures[X].isRenderTargetTexture=!0,this.textures[X].renderTarget=this;this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,K=this.textures.length;Z<K;Z++)this.textures[Z].image.width=J,this.textures[Z].image.height=Q,this.textures[Z].image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let $=0,Z=J.textures.length;$<Z;$++)this.textures[$]=J.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let Q=Object.assign({},J.texture.image);if(this.texture.source=new H7(Q),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class R9 extends J${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class N7 extends A8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class Q$ extends A8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class e8{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,Y,X){let U=$[Z+0],H=$[Z+1],W=$[Z+2],N=$[Z+3],q=K[Y+0],D=K[Y+1],E=K[Y+2],F=K[Y+3];if(X===0){J[Q+0]=U,J[Q+1]=H,J[Q+2]=W,J[Q+3]=N;return}if(X===1){J[Q+0]=q,J[Q+1]=D,J[Q+2]=E,J[Q+3]=F;return}if(N!==F||U!==q||H!==D||W!==E){let R=1-X,G=U*q+H*D+W*E+N*F,O=G>=0?1:-1,B=1-G*G;if(B>Number.EPSILON){let I=Math.sqrt(B),S=Math.atan2(I,G*O);R=Math.sin(R*S)/I,X=Math.sin(X*S)/I}let M=X*O;if(U=U*R+q*M,H=H*R+D*M,W=W*R+E*M,N=N*R+F*M,R===1-X){let I=1/Math.sqrt(U*U+H*H+W*W+N*N);U*=I,H*=I,W*=I,N*=I}}J[Q]=U,J[Q+1]=H,J[Q+2]=W,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,$,Z,K,Y){let X=$[Z],U=$[Z+1],H=$[Z+2],W=$[Z+3],N=K[Y],q=K[Y+1],D=K[Y+2],E=K[Y+3];return J[Q]=X*E+W*N+U*D-H*q,J[Q+1]=U*E+W*q+H*N-X*D,J[Q+2]=H*E+W*D+X*q-U*N,J[Q+3]=W*E-X*N-U*q-H*D,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:Y}=J,X=Math.cos,U=Math.sin,H=X($/2),W=X(Z/2),N=X(K/2),q=U($/2),D=U(Z/2),E=U(K/2);switch(Y){case"XYZ":this._x=q*W*N+H*D*E,this._y=H*D*N-q*W*E,this._z=H*W*E+q*D*N,this._w=H*W*N-q*D*E;break;case"YXZ":this._x=q*W*N+H*D*E,this._y=H*D*N-q*W*E,this._z=H*W*E-q*D*N,this._w=H*W*N+q*D*E;break;case"ZXY":this._x=q*W*N-H*D*E,this._y=H*D*N+q*W*E,this._z=H*W*E+q*D*N,this._w=H*W*N-q*D*E;break;case"ZYX":this._x=q*W*N-H*D*E,this._y=H*D*N+q*W*E,this._z=H*W*E-q*D*N,this._w=H*W*N+q*D*E;break;case"YZX":this._x=q*W*N+H*D*E,this._y=H*D*N+q*W*E,this._z=H*W*E-q*D*N,this._w=H*W*N-q*D*E;break;case"XZY":this._x=q*W*N-H*D*E,this._y=H*D*N-q*W*E,this._z=H*W*E+q*D*N,this._w=H*W*N+q*D*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+Y)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],Y=Q[1],X=Q[5],U=Q[9],H=Q[2],W=Q[6],N=Q[10],q=$+X+N;if(q>0){let D=0.5/Math.sqrt(q+1);this._w=0.25/D,this._x=(W-U)*D,this._y=(K-H)*D,this._z=(Y-Z)*D}else if($>X&&$>N){let D=2*Math.sqrt(1+$-X-N);this._w=(W-U)/D,this._x=0.25*D,this._y=(Z+Y)/D,this._z=(K+H)/D}else if(X>N){let D=2*Math.sqrt(1+X-$-N);this._w=(K-H)/D,this._x=(Z+Y)/D,this._y=0.25*D,this._z=(U+W)/D}else{let D=2*Math.sqrt(1+N-$-X);this._w=(Y-Z)/D,this._x=(K+H)/D,this._y=(U+W)/D,this._z=0.25*D}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<Number.EPSILON)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(l0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:Y}=J,X=Q._x,U=Q._y,H=Q._z,W=Q._w;return this._x=$*W+Y*X+Z*H-K*U,this._y=Z*W+Y*U+K*X-$*H,this._z=K*W+Y*H+$*U-Z*X,this._w=Y*W-$*X-Z*U-K*H,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let $=this._x,Z=this._y,K=this._z,Y=this._w,X=Y*J._w+$*J._x+Z*J._y+K*J._z;if(X<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,X=-X;else this.copy(J);if(X>=1)return this._w=Y,this._x=$,this._y=Z,this._z=K,this;let U=1-X*X;if(U<=Number.EPSILON){let D=1-Q;return this._w=D*Y+Q*this._w,this._x=D*$+Q*this._x,this._y=D*Z+Q*this._y,this._z=D*K+Q*this._z,this.normalize(),this}let H=Math.sqrt(U),W=Math.atan2(H,X),N=Math.sin((1-Q)*W)/H,q=Math.sin(Q*W)/H;return this._w=Y*N+this._w*q,this._x=$*N+this._x*q,this._y=Z*N+this._y*q,this._z=K*N+this._z*q,this._onChangeCallback(),this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(J=0,Q=0,$=0){w.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(a$.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(a$.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,Y=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*Y,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*Y,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*Y,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,Y=J.y,X=J.z,U=J.w,H=2*(Y*Z-X*$),W=2*(X*Q-K*Z),N=2*(K*$-Y*Q);return this.x=Q+U*H+Y*N-X*W,this.y=$+U*W+X*H-K*N,this.z=Z+U*N+K*W-Y*H,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=l0(this.x,J.x,Q.x),this.y=l0(this.y,J.y,Q.y),this.z=l0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=l0(this.x,J,Q),this.y=l0(this.y,J,Q),this.z=l0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(l0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,Y=Q.x,X=Q.y,U=Q.z;return this.x=Z*U-K*X,this.y=K*Y-$*U,this.z=$*X-Z*Y,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return g7.copy(this).projectOnVector(J),this.sub(g7)}reflect(J){return this.sub(g7.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(l0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var g7=new w,a$=new e8;class l9{constructor(J=new w(1/0,1/0,1/0),Q=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(i8.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(i8.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=i8.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0)for(let Y=0,X=K.count;Y<X;Y++){if(J.isMesh===!0)J.getVertexPosition(Y,i8);else i8.fromBufferAttribute(K,Y);i8.applyMatrix4(J.matrixWorld),this.expandByPoint(i8)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();LJ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();LJ.copy($.boundingBox)}LJ.applyMatrix4(J.matrixWorld),this.union(LJ)}}let Z=J.children;for(let K=0,Y=Z.length;K<Y;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,i8),i8.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(b6),BJ.subVectors(this.max,b6),Z6.subVectors(J.a,b6),K6.subVectors(J.b,b6),Y6.subVectors(J.c,b6),V9.subVectors(K6,Z6),z9.subVectors(Y6,K6),y9.subVectors(Z6,Y6);let Q=[0,-V9.z,V9.y,0,-z9.z,z9.y,0,-y9.z,y9.y,V9.z,0,-V9.x,z9.z,0,-z9.x,y9.z,0,-y9.x,-V9.y,V9.x,0,-z9.y,z9.x,0,-y9.y,y9.x,0];if(!p7(Q,Z6,K6,Y6,BJ))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!p7(Q,Z6,K6,Y6,BJ))return!1;return IJ.crossVectors(V9,z9),Q=[IJ.x,IJ.y,IJ.z],p7(Q,Z6,K6,Y6,BJ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,i8).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(i8).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return W9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),W9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),W9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),W9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),W9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),W9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),W9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),W9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(W9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var W9=[new w,new w,new w,new w,new w,new w,new w,new w],i8=new w,LJ=new l9,Z6=new w,K6=new w,Y6=new w,V9=new w,z9=new w,y9=new w,b6=new w,BJ=new w,IJ=new w,f9=new w;function p7(J,Q,$,Z,K){for(let Y=0,X=J.length-3;Y<=X;Y+=3){f9.fromArray(J,Y);let U=K.x*Math.abs(f9.x)+K.y*Math.abs(f9.y)+K.z*Math.abs(f9.z),H=Q.dot(f9),W=$.dot(f9),N=Z.dot(f9);if(Math.max(-Math.max(H,W,N),Math.min(H,W,N))>U)return!1}return!0}var eY=new l9,h6=new w,m7=new w;class KJ{constructor(J=new w,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else eY.setFromPoints(J).getCenter($);let Z=0;for(let K=0,Y=J.length;K<Y;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;h6.subVectors(J,this.center);let Q=h6.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(h6,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else m7.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(h6.copy(J.center).add(m7)),this.expandByPoint(h6.copy(J.center).sub(m7));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var H9=new w,d7=new w,_J=new w,L9=new w,u7=new w,CJ=new w,l7=new w;class YJ{constructor(J=new w,Q=new w(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,H9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=H9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return H9.copy(this.origin).addScaledVector(this.direction,Q),H9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){d7.copy(J).add(Q).multiplyScalar(0.5),_J.copy(Q).sub(J).normalize(),L9.copy(this.origin).sub(d7);let K=J.distanceTo(Q)*0.5,Y=-this.direction.dot(_J),X=L9.dot(this.direction),U=-L9.dot(_J),H=L9.lengthSq(),W=Math.abs(1-Y*Y),N,q,D,E;if(W>0)if(N=Y*U-X,q=Y*X-U,E=K*W,N>=0)if(q>=-E)if(q<=E){let F=1/W;N*=F,q*=F,D=N*(N+Y*q+2*X)+q*(Y*N+q+2*U)+H}else q=K,N=Math.max(0,-(Y*q+X)),D=-N*N+q*(q+2*U)+H;else q=-K,N=Math.max(0,-(Y*q+X)),D=-N*N+q*(q+2*U)+H;else if(q<=-E)N=Math.max(0,-(-Y*K+X)),q=N>0?-K:Math.min(Math.max(-K,-U),K),D=-N*N+q*(q+2*U)+H;else if(q<=E)N=0,q=Math.min(Math.max(-K,-U),K),D=q*(q+2*U)+H;else N=Math.max(0,-(Y*K+X)),q=N>0?K:Math.min(Math.max(-K,-U),K),D=-N*N+q*(q+2*U)+H;else q=Y>0?-K:K,N=Math.max(0,-(Y*q+X)),D=-N*N+q*(q+2*U)+H;if($)$.copy(this.origin).addScaledVector(this.direction,N);if(Z)Z.copy(d7).addScaledVector(_J,q);return D}intersectSphere(J,Q){H9.subVectors(J.center,this.origin);let $=H9.dot(this.direction),Z=H9.dot(H9)-$*$,K=J.radius*J.radius;if(Z>K)return null;let Y=Math.sqrt(K-Z),X=$-Y,U=$+Y;if(U<0)return null;if(X<0)return this.at(U,Q);return this.at(X,Q)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,Y,X,U,H=1/this.direction.x,W=1/this.direction.y,N=1/this.direction.z,q=this.origin;if(H>=0)$=(J.min.x-q.x)*H,Z=(J.max.x-q.x)*H;else $=(J.max.x-q.x)*H,Z=(J.min.x-q.x)*H;if(W>=0)K=(J.min.y-q.y)*W,Y=(J.max.y-q.y)*W;else K=(J.max.y-q.y)*W,Y=(J.min.y-q.y)*W;if($>Y||K>Z)return null;if(K>$||isNaN($))$=K;if(Y<Z||isNaN(Z))Z=Y;if(N>=0)X=(J.min.z-q.z)*N,U=(J.max.z-q.z)*N;else X=(J.max.z-q.z)*N,U=(J.min.z-q.z)*N;if($>U||X>Z)return null;if(X>$||$!==$)$=X;if(U<Z||Z!==Z)Z=U;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,H9)!==null}intersectTriangle(J,Q,$,Z,K){u7.subVectors(Q,J),CJ.subVectors($,J),l7.crossVectors(u7,CJ);let Y=this.direction.dot(l7),X;if(Y>0){if(Z)return null;X=1}else if(Y<0)X=-1,Y=-Y;else return null;L9.subVectors(this.origin,J);let U=X*this.direction.dot(CJ.crossVectors(L9,CJ));if(U<0)return null;let H=X*this.direction.dot(u7.cross(L9));if(H<0)return null;if(U+H>Y)return null;let W=-X*L9.dot(l7);if(W<0)return null;return this.at(W/Y,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class N8{constructor(J,Q,$,Z,K,Y,X,U,H,W,N,q,D,E,F,R){if(N8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,Y,X,U,H,W,N,q,D,E,F,R)}set(J,Q,$,Z,K,Y,X,U,H,W,N,q,D,E,F,R){let G=this.elements;return G[0]=J,G[4]=Q,G[8]=$,G[12]=Z,G[1]=K,G[5]=Y,G[9]=X,G[13]=U,G[2]=H,G[6]=W,G[10]=N,G[14]=q,G[3]=D,G[7]=E,G[11]=F,G[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new N8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,$=J.elements,Z=1/U6.setFromMatrixColumn(J,0).length(),K=1/U6.setFromMatrixColumn(J,1).length(),Y=1/U6.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*Y,Q[9]=$[9]*Y,Q[10]=$[10]*Y,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,Y=Math.cos($),X=Math.sin($),U=Math.cos(Z),H=Math.sin(Z),W=Math.cos(K),N=Math.sin(K);if(J.order==="XYZ"){let q=Y*W,D=Y*N,E=X*W,F=X*N;Q[0]=U*W,Q[4]=-U*N,Q[8]=H,Q[1]=D+E*H,Q[5]=q-F*H,Q[9]=-X*U,Q[2]=F-q*H,Q[6]=E+D*H,Q[10]=Y*U}else if(J.order==="YXZ"){let q=U*W,D=U*N,E=H*W,F=H*N;Q[0]=q+F*X,Q[4]=E*X-D,Q[8]=Y*H,Q[1]=Y*N,Q[5]=Y*W,Q[9]=-X,Q[2]=D*X-E,Q[6]=F+q*X,Q[10]=Y*U}else if(J.order==="ZXY"){let q=U*W,D=U*N,E=H*W,F=H*N;Q[0]=q-F*X,Q[4]=-Y*N,Q[8]=E+D*X,Q[1]=D+E*X,Q[5]=Y*W,Q[9]=F-q*X,Q[2]=-Y*H,Q[6]=X,Q[10]=Y*U}else if(J.order==="ZYX"){let q=Y*W,D=Y*N,E=X*W,F=X*N;Q[0]=U*W,Q[4]=E*H-D,Q[8]=q*H+F,Q[1]=U*N,Q[5]=F*H+q,Q[9]=D*H-E,Q[2]=-H,Q[6]=X*U,Q[10]=Y*U}else if(J.order==="YZX"){let q=Y*U,D=Y*H,E=X*U,F=X*H;Q[0]=U*W,Q[4]=F-q*N,Q[8]=E*N+D,Q[1]=N,Q[5]=Y*W,Q[9]=-X*W,Q[2]=-H*W,Q[6]=D*N+E,Q[10]=q-F*N}else if(J.order==="XZY"){let q=Y*U,D=Y*H,E=X*U,F=X*H;Q[0]=U*W,Q[4]=-N,Q[8]=H*W,Q[1]=q*N+F,Q[5]=Y*W,Q[9]=D*N-E,Q[2]=E*N-D,Q[6]=X*W,Q[10]=F*N+q}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(JU,J,QU)}lookAt(J,Q,$){let Z=this.elements;if(g8.subVectors(J,Q),g8.lengthSq()===0)g8.z=1;if(g8.normalize(),B9.crossVectors($,g8),B9.lengthSq()===0){if(Math.abs($.z)===1)g8.x+=0.0001;else g8.z+=0.0001;g8.normalize(),B9.crossVectors($,g8)}return B9.normalize(),wJ.crossVectors(g8,B9),Z[0]=B9.x,Z[4]=wJ.x,Z[8]=g8.x,Z[1]=B9.y,Z[5]=wJ.y,Z[9]=g8.y,Z[2]=B9.z,Z[6]=wJ.z,Z[10]=g8.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,Y=$[0],X=$[4],U=$[8],H=$[12],W=$[1],N=$[5],q=$[9],D=$[13],E=$[2],F=$[6],R=$[10],G=$[14],O=$[3],B=$[7],M=$[11],I=$[15],S=Z[0],C=Z[4],A=Z[8],y=Z[12],k=Z[1],z=Z[5],T=Z[9],b=Z[13],x=Z[2],m=Z[6],n=Z[10],d=Z[14],r=Z[3],l=Z[7],U0=Z[11],X0=Z[15];return K[0]=Y*S+X*k+U*x+H*r,K[4]=Y*C+X*z+U*m+H*l,K[8]=Y*A+X*T+U*n+H*U0,K[12]=Y*y+X*b+U*d+H*X0,K[1]=W*S+N*k+q*x+D*r,K[5]=W*C+N*z+q*m+D*l,K[9]=W*A+N*T+q*n+D*U0,K[13]=W*y+N*b+q*d+D*X0,K[2]=E*S+F*k+R*x+G*r,K[6]=E*C+F*z+R*m+G*l,K[10]=E*A+F*T+R*n+G*U0,K[14]=E*y+F*b+R*d+G*X0,K[3]=O*S+B*k+M*x+I*r,K[7]=O*C+B*z+M*m+I*l,K[11]=O*A+B*T+M*n+I*U0,K[15]=O*y+B*b+M*d+I*X0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],Y=J[1],X=J[5],U=J[9],H=J[13],W=J[2],N=J[6],q=J[10],D=J[14],E=J[3],F=J[7],R=J[11],G=J[15];return E*(+K*U*N-Z*H*N-K*X*q+$*H*q+Z*X*D-$*U*D)+F*(+Q*U*D-Q*H*q+K*Y*q-Z*Y*D+Z*H*W-K*U*W)+R*(+Q*H*N-Q*X*D-K*Y*N+$*Y*D+K*X*W-$*H*W)+G*(-Z*X*W-Q*U*N+Q*X*q+Z*Y*N-$*Y*q+$*U*W)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],Y=J[4],X=J[5],U=J[6],H=J[7],W=J[8],N=J[9],q=J[10],D=J[11],E=J[12],F=J[13],R=J[14],G=J[15],O=N*R*H-F*q*H+F*U*D-X*R*D-N*U*G+X*q*G,B=E*q*H-W*R*H-E*U*D+Y*R*D+W*U*G-Y*q*G,M=W*F*H-E*N*H+E*X*D-Y*F*D-W*X*G+Y*N*G,I=E*N*U-W*F*U-E*X*q+Y*F*q+W*X*R-Y*N*R,S=Q*O+$*B+Z*M+K*I;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/S;return J[0]=O*C,J[1]=(F*q*K-N*R*K-F*Z*D+$*R*D+N*Z*G-$*q*G)*C,J[2]=(X*R*K-F*U*K+F*Z*H-$*R*H-X*Z*G+$*U*G)*C,J[3]=(N*U*K-X*q*K-N*Z*H+$*q*H+X*Z*D-$*U*D)*C,J[4]=B*C,J[5]=(W*R*K-E*q*K+E*Z*D-Q*R*D-W*Z*G+Q*q*G)*C,J[6]=(E*U*K-Y*R*K-E*Z*H+Q*R*H+Y*Z*G-Q*U*G)*C,J[7]=(Y*q*K-W*U*K+W*Z*H-Q*q*H-Y*Z*D+Q*U*D)*C,J[8]=M*C,J[9]=(E*N*K-W*F*K-E*$*D+Q*F*D+W*$*G-Q*N*G)*C,J[10]=(Y*F*K-E*X*K+E*$*H-Q*F*H-Y*$*G+Q*X*G)*C,J[11]=(W*X*K-Y*N*K-W*$*H+Q*N*H+Y*$*D-Q*X*D)*C,J[12]=I*C,J[13]=(W*F*Z-E*N*Z+E*$*q-Q*F*q-W*$*R+Q*N*R)*C,J[14]=(E*X*Z-Y*F*Z-E*$*U+Q*F*U+Y*$*R-Q*X*R)*C,J[15]=(Y*N*Z-W*X*Z+W*$*U-Q*N*U-Y*$*q+Q*X*q)*C,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,Y=J.x,X=J.y,U=J.z,H=K*Y,W=K*X;return this.set(H*Y+$,H*X-Z*U,H*U+Z*X,0,H*X+Z*U,W*X+$,W*U-Z*Y,0,H*U-Z*X,W*U+Z*Y,K*U*U+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,Y){return this.set(1,$,K,0,J,1,Y,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,Y=Q._y,X=Q._z,U=Q._w,H=K+K,W=Y+Y,N=X+X,q=K*H,D=K*W,E=K*N,F=Y*W,R=Y*N,G=X*N,O=U*H,B=U*W,M=U*N,I=$.x,S=$.y,C=$.z;return Z[0]=(1-(F+G))*I,Z[1]=(D+M)*I,Z[2]=(E-B)*I,Z[3]=0,Z[4]=(D-M)*S,Z[5]=(1-(q+G))*S,Z[6]=(R+O)*S,Z[7]=0,Z[8]=(E+B)*C,Z[9]=(R-O)*C,Z[10]=(1-(q+F))*C,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements,K=U6.set(Z[0],Z[1],Z[2]).length(),Y=U6.set(Z[4],Z[5],Z[6]).length(),X=U6.set(Z[8],Z[9],Z[10]).length();if(this.determinant()<0)K=-K;J.x=Z[12],J.y=Z[13],J.z=Z[14],o8.copy(this);let H=1/K,W=1/Y,N=1/X;return o8.elements[0]*=H,o8.elements[1]*=H,o8.elements[2]*=H,o8.elements[4]*=W,o8.elements[5]*=W,o8.elements[6]*=W,o8.elements[8]*=N,o8.elements[9]*=N,o8.elements[10]*=N,Q.setFromRotationMatrix(o8),$.x=K,$.y=Y,$.z=X,this}makePerspective(J,Q,$,Z,K,Y,X=2000){let U=this.elements,H=2*K/(Q-J),W=2*K/($-Z),N=(Q+J)/(Q-J),q=($+Z)/($-Z),D,E;if(X===2000)D=-(Y+K)/(Y-K),E=-2*Y*K/(Y-K);else if(X===2001)D=-Y/(Y-K),E=-Y*K/(Y-K);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+X);return U[0]=H,U[4]=0,U[8]=N,U[12]=0,U[1]=0,U[5]=W,U[9]=q,U[13]=0,U[2]=0,U[6]=0,U[10]=D,U[14]=E,U[3]=0,U[7]=0,U[11]=-1,U[15]=0,this}makeOrthographic(J,Q,$,Z,K,Y,X=2000){let U=this.elements,H=1/(Q-J),W=1/($-Z),N=1/(Y-K),q=(Q+J)*H,D=($+Z)*W,E,F;if(X===2000)E=(Y+K)*N,F=-2*N;else if(X===2001)E=K*N,F=-1*N;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+X);return U[0]=2*H,U[4]=0,U[8]=0,U[12]=-q,U[1]=0,U[5]=2*W,U[9]=0,U[13]=-D,U[2]=0,U[6]=0,U[10]=F,U[14]=-E,U[3]=0,U[7]=0,U[11]=0,U[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var U6=new w,o8=new N8,JU=new w(0,0,0),QU=new w(1,1,1),B9=new w,wJ=new w,g8=new w,r$=new N8,t$=new e8;class t8{constructor(J=0,Q=0,$=0,Z=t8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],Y=Z[4],X=Z[8],U=Z[1],H=Z[5],W=Z[9],N=Z[2],q=Z[6],D=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(l0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-W,D),this._z=Math.atan2(-Y,K);else this._x=Math.atan2(q,H),this._z=0;break;case"YXZ":if(this._x=Math.asin(-l0(W,-1,1)),Math.abs(W)<0.9999999)this._y=Math.atan2(X,D),this._z=Math.atan2(U,H);else this._y=Math.atan2(-N,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(l0(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(-N,D),this._z=Math.atan2(-Y,H);else this._y=0,this._z=Math.atan2(U,K);break;case"ZYX":if(this._y=Math.asin(-l0(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(q,D),this._z=Math.atan2(U,K);else this._x=0,this._z=Math.atan2(-Y,H);break;case"YZX":if(this._z=Math.asin(l0(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(-W,H),this._y=Math.atan2(-N,K);else this._x=0,this._y=Math.atan2(X,D);break;case"XZY":if(this._z=Math.asin(-l0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(q,H),this._y=Math.atan2(X,K);else this._x=Math.atan2(-W,D),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return r$.makeRotationFromQuaternion(J),this.setFromRotationMatrix(r$,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return t$.setFromEuler(this),this.setFromQuaternion(t$,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}t8.DEFAULT_ORDER="XYZ";class q7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var $U=0,e$=new w,X6=new e8,N9=new N8,AJ=new w,x6=new w,ZU=new w,KU=new e8,JZ=new w(1,0,0),QZ=new w(0,1,0),$Z=new w(0,0,1),ZZ={type:"added"},YU={type:"removed"},W6={type:"childadded",child:null},c7={type:"childremoved",child:null};class M8 extends F9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:$U++}),this.uuid=d9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=M8.DEFAULT_UP.clone();let J=new w,Q=new t8,$=new e8,Z=new w(1,1,1);function K(){$.setFromEuler(Q,!1)}function Y(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(Y),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new N8},normalMatrix:{value:new m0}}),this.matrix=new N8,this.matrixWorld=new N8,this.matrixAutoUpdate=M8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=M8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new q7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return X6.setFromAxisAngle(J,Q),this.quaternion.multiply(X6),this}rotateOnWorldAxis(J,Q){return X6.setFromAxisAngle(J,Q),this.quaternion.premultiply(X6),this}rotateX(J){return this.rotateOnAxis(JZ,J)}rotateY(J){return this.rotateOnAxis(QZ,J)}rotateZ(J){return this.rotateOnAxis($Z,J)}translateOnAxis(J,Q){return e$.copy(J).applyQuaternion(this.quaternion),this.position.add(e$.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(JZ,J)}translateY(J){return this.translateOnAxis(QZ,J)}translateZ(J){return this.translateOnAxis($Z,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(N9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)AJ.copy(J);else AJ.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),x6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)N9.lookAt(x6,AJ,this.up);else N9.lookAt(AJ,x6,this.up);if(this.quaternion.setFromRotationMatrix(N9),Z)N9.extractRotation(Z.matrixWorld),X6.setFromRotationMatrix(N9),this.quaternion.premultiply(X6.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(ZZ),W6.child=J,this.dispatchEvent(W6),W6.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(YU),c7.child=J,this.dispatchEvent(c7),c7.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),N9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),N9.multiply(J.parent.matrixWorld);return J.applyMatrix4(N9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(ZZ),W6.child=J,this.dispatchEvent(W6),W6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let Y=this.children[$].getObjectByProperty(J,Q);if(Y!==void 0)return Y}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,Y=Z.length;K<Y;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(x6,J,ZU),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(x6,KU,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let Z=this.children;for(let K=0,Y=Z.length;K<Y;K++)Z[K].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.castShadow===!0)Z.castShadow=!0;if(this.receiveShadow===!0)Z.receiveShadow=!0;if(this.visible===!1)Z.visible=!1;if(this.frustumCulled===!1)Z.frustumCulled=!1;if(this.renderOrder!==0)Z.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.matrixAutoUpdate===!1)Z.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.visibility=this._visibility,Z.active=this._active,Z.bounds=this._bounds.map((X)=>({boxInitialized:X.boxInitialized,boxMin:X.box.min.toArray(),boxMax:X.box.max.toArray(),sphereInitialized:X.sphereInitialized,sphereRadius:X.sphere.radius,sphereCenter:X.sphere.center.toArray()})),Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.geometryCount=this._geometryCount,Z.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere={center:Z.boundingSphere.center.toArray(),radius:Z.boundingSphere.radius};if(this.boundingBox!==null)Z.boundingBox={min:Z.boundingBox.min.toArray(),max:Z.boundingBox.max.toArray()}}function K(X,U){if(X[U.uuid]===void 0)X[U.uuid]=U.toJSON(J);return U.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let X=this.geometry.parameters;if(X!==void 0&&X.shapes!==void 0){let U=X.shapes;if(Array.isArray(U))for(let H=0,W=U.length;H<W;H++){let N=U[H];K(J.shapes,N)}else K(J.shapes,U)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let X=[];for(let U=0,H=this.material.length;U<H;U++)X.push(K(J.materials,this.material[U]));Z.material=X}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let X=0;X<this.children.length;X++)Z.children.push(this.children[X].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let X=0;X<this.animations.length;X++){let U=this.animations[X];Z.animations.push(K(J.animations,U))}}if(Q){let X=Y(J.geometries),U=Y(J.materials),H=Y(J.textures),W=Y(J.images),N=Y(J.shapes),q=Y(J.skeletons),D=Y(J.animations),E=Y(J.nodes);if(X.length>0)$.geometries=X;if(U.length>0)$.materials=U;if(H.length>0)$.textures=H;if(W.length>0)$.images=W;if(N.length>0)$.shapes=N;if(q.length>0)$.skeletons=q;if(D.length>0)$.animations=D;if(E.length>0)$.nodes=E}return $.object=Z,$;function Y(X){let U=[];for(let H in X){let W=X[H];delete W.metadata,U.push(W)}return U}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}}M8.DEFAULT_UP=new w(0,1,0);M8.DEFAULT_MATRIX_AUTO_UPDATE=!0;M8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var a8=new w,q9=new w,s7=new w,D9=new w,H6=new w,N6=new w,KZ=new w,n7=new w,i7=new w,o7=new w,a7=new U8,r7=new U8,t7=new U8;class l8{constructor(J=new w,Q=new w,$=new w){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),a8.subVectors(J,Q),Z.cross(a8);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){a8.subVectors(Z,Q),q9.subVectors($,Q),s7.subVectors(J,Q);let Y=a8.dot(a8),X=a8.dot(q9),U=a8.dot(s7),H=q9.dot(q9),W=q9.dot(s7),N=Y*H-X*X;if(N===0)return K.set(0,0,0),null;let q=1/N,D=(H*U-X*W)*q,E=(Y*W-X*U)*q;return K.set(1-D-E,E,D)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,D9)===null)return!1;return D9.x>=0&&D9.y>=0&&D9.x+D9.y<=1}static getInterpolation(J,Q,$,Z,K,Y,X,U){if(this.getBarycoord(J,Q,$,Z,D9)===null){if(U.x=0,U.y=0,"z"in U)U.z=0;if("w"in U)U.w=0;return null}return U.setScalar(0),U.addScaledVector(K,D9.x),U.addScaledVector(Y,D9.y),U.addScaledVector(X,D9.z),U}static getInterpolatedAttribute(J,Q,$,Z,K,Y){return a7.setScalar(0),r7.setScalar(0),t7.setScalar(0),a7.fromBufferAttribute(J,Q),r7.fromBufferAttribute(J,$),t7.fromBufferAttribute(J,Z),Y.setScalar(0),Y.addScaledVector(a7,K.x),Y.addScaledVector(r7,K.y),Y.addScaledVector(t7,K.z),Y}static isFrontFacing(J,Q,$,Z){return a8.subVectors($,Q),q9.subVectors(J,Q),a8.cross(q9).dot(Z)<0?!0:!1}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return a8.subVectors(this.c,this.b),q9.subVectors(this.a,this.b),a8.cross(q9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return l8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return l8.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return l8.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return l8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return l8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,Y,X;H6.subVectors(Z,$),N6.subVectors(K,$),n7.subVectors(J,$);let U=H6.dot(n7),H=N6.dot(n7);if(U<=0&&H<=0)return Q.copy($);i7.subVectors(J,Z);let W=H6.dot(i7),N=N6.dot(i7);if(W>=0&&N<=W)return Q.copy(Z);let q=U*N-W*H;if(q<=0&&U>=0&&W<=0)return Y=U/(U-W),Q.copy($).addScaledVector(H6,Y);o7.subVectors(J,K);let D=H6.dot(o7),E=N6.dot(o7);if(E>=0&&D<=E)return Q.copy(K);let F=D*H-U*E;if(F<=0&&H>=0&&E<=0)return X=H/(H-E),Q.copy($).addScaledVector(N6,X);let R=W*E-D*N;if(R<=0&&N-W>=0&&D-E>=0)return KZ.subVectors(K,Z),X=(N-W)/(N-W+(D-E)),Q.copy(Z).addScaledVector(KZ,X);let G=1/(R+F+q);return Y=F*G,X=q*G,Q.copy($).addScaledVector(H6,Y).addScaledVector(N6,X)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var BK={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},I9={h:0,s:0,l:0},PJ={h:0,s:0,l:0};function e7(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class i0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,t0.toWorkingColorSpace(this,Q),this}setRGB(J,Q,$,Z=t0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,t0.toWorkingColorSpace(this,Z),this}setHSL(J,Q,$,Z=t0.workingColorSpace){if(J=aQ(J,1),Q=l0(Q,0,1),$=l0($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,Y=2*$-K;this.r=e7(Y,K,J+0.3333333333333333),this.g=e7(Y,K,J),this.b=e7(Y,K,J-0.3333333333333333)}return t0.toWorkingColorSpace(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,Y=Z[1],X=Z[2];switch(Y){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(X))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(X))return $(K[4]),this.setRGB(Math.min(100,parseInt(K[1],10))/100,Math.min(100,parseInt(K[2],10))/100,Math.min(100,parseInt(K[3],10))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(X))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],Y=K.length;if(Y===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(Y===6)return this.setHex(parseInt(K,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=BK[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=E9(J.r),this.g=E9(J.g),this.b=E9(J.b),this}copyLinearToSRGB(J){return this.r=F6(J.r),this.g=F6(J.g),this.b=F6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return t0.fromWorkingColorSpace(w8.copy(this),J),Math.round(l0(w8.r*255,0,255))*65536+Math.round(l0(w8.g*255,0,255))*256+Math.round(l0(w8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=t0.workingColorSpace){t0.fromWorkingColorSpace(w8.copy(this),Q);let{r:$,g:Z,b:K}=w8,Y=Math.max($,Z,K),X=Math.min($,Z,K),U,H,W=(X+Y)/2;if(X===Y)U=0,H=0;else{let N=Y-X;switch(H=W<=0.5?N/(Y+X):N/(2-Y-X),Y){case $:U=(Z-K)/N+(Z<K?6:0);break;case Z:U=(K-$)/N+2;break;case K:U=($-Z)/N+4;break}U/=6}return J.h=U,J.s=H,J.l=W,J}getRGB(J,Q=t0.workingColorSpace){return t0.fromWorkingColorSpace(w8.copy(this),Q),J.r=w8.r,J.g=w8.g,J.b=w8.b,J}getStyle(J="srgb"){t0.fromWorkingColorSpace(w8.copy(this),J);let{r:Q,g:$,b:Z}=w8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(I9),this.setHSL(I9.h+J,I9.s+Q,I9.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(I9),J.getHSL(PJ);let $=d6(I9.h,PJ.h,Q),Z=d6(I9.s,PJ.s,Q),K=d6(I9.l,PJ.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var w8=new i0;i0.NAMES=BK;var UU=0;class c9 extends F9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:UU++}),this.uuid=d9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new i0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.shadowSide!==null)$.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)$.blending=this.blending;if(this.side!==0)$.side=this.side;if(this.vertexColors===!0)$.vertexColors=!0;if(this.opacity<1)$.opacity=this.opacity;if(this.transparent===!0)$.transparent=!0;if(this.blendSrc!==204)$.blendSrc=this.blendSrc;if(this.blendDst!==205)$.blendDst=this.blendDst;if(this.blendEquation!==100)$.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)$.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)$.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)$.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)$.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)$.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)$.depthFunc=this.depthFunc;if(this.depthTest===!1)$.depthTest=this.depthTest;if(this.depthWrite===!1)$.depthWrite=this.depthWrite;if(this.colorWrite===!1)$.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)$.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)$.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)$.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)$.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)$.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)$.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)$.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)$.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)$.rotation=this.rotation;if(this.polygonOffset===!0)$.polygonOffset=!0;if(this.polygonOffsetFactor!==0)$.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)$.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)$.linewidth=this.linewidth;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.dithering===!0)$.dithering=!0;if(this.alphaTest>0)$.alphaTest=this.alphaTest;if(this.alphaHash===!0)$.alphaHash=!0;if(this.alphaToCoverage===!0)$.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)$.premultipliedAlpha=!0;if(this.forceSinglePass===!0)$.forceSinglePass=!0;if(this.wireframe===!0)$.wireframe=!0;if(this.wireframeLinewidth>1)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)$.flatShading=!0;if(this.visible===!1)$.visible=!1;if(this.toneMapped===!1)$.toneMapped=!1;if(this.fog===!1)$.fog=!1;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let Y=[];for(let X in K){let U=K[X];delete U.metadata,Y.push(U)}return Y}if(Q){let K=Z(J.textures),Y=Z(J.images);if(K.length>0)$.textures=K;if(Y.length>0)$.images=Y}return $}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=new Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _6 extends c9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new i0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new t8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var R8=new w,TJ=new H0;class c8{constructor(J,Q,$=!1){if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)TJ.fromBufferAttribute(this,Q),TJ.applyMatrix3(J),this.setXY(Q,TJ.x,TJ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)R8.fromBufferAttribute(this,Q),R8.applyMatrix3(J),this.setXYZ(Q,R8.x,R8.y,R8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)R8.fromBufferAttribute(this,Q),R8.applyMatrix4(J),this.setXYZ(Q,R8.x,R8.y,R8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)R8.fromBufferAttribute(this,Q),R8.applyNormalMatrix(J),this.setXYZ(Q,R8.x,R8.y,R8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)R8.fromBufferAttribute(this,Q),R8.transformDirection(J),this.setXYZ(Q,R8.x,R8.y,R8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=G6($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=y8($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=G6(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=y8(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=G6(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=y8(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=G6(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=y8(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=G6(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=y8(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=y8(Q,this.array),$=y8($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=y8(Q,this.array),$=y8($,this.array),Z=y8(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=y8(Q,this.array),$=y8($,this.array),Z=y8(Z,this.array),K=y8(K,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class D7 extends c8{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class E7 extends c8{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class X8 extends c8{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var XU=0,u8=new N8,JQ=new M8,q6=new w,p8=new l9,g6=new l9,L8=new w;class P8 extends F9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:XU++}),this.uuid=d9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((tQ(J))?E7:D7)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new m0().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return u8.makeRotationFromQuaternion(J),this.applyMatrix4(u8),this}rotateX(J){return u8.makeRotationX(J),this.applyMatrix4(u8),this}rotateY(J){return u8.makeRotationY(J),this.applyMatrix4(u8),this}rotateZ(J){return u8.makeRotationZ(J),this.applyMatrix4(u8),this}translate(J,Q,$){return u8.makeTranslation(J,Q,$),this.applyMatrix4(u8),this}scale(J,Q,$){return u8.makeScale(J,Q,$),this.applyMatrix4(u8),this}lookAt(J){return JQ.lookAt(J),JQ.updateMatrix(),this.applyMatrix4(JQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(q6).negate(),this.translate(q6.x,q6.y,q6.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let Y=J[Z];$.push(Y.x,Y.y,Y.z||0)}this.setAttribute("position",new X8($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new l9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if(p8.setFromBufferAttribute(K),this.morphTargetsRelative)L8.addVectors(this.boundingBox.min,p8.min),this.boundingBox.expandByPoint(L8),L8.addVectors(this.boundingBox.max,p8.max),this.boundingBox.expandByPoint(L8);else this.boundingBox.expandByPoint(p8.min),this.boundingBox.expandByPoint(p8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new KJ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(J){let $=this.boundingSphere.center;if(p8.setFromBufferAttribute(J),Q)for(let K=0,Y=Q.length;K<Y;K++){let X=Q[K];if(g6.setFromBufferAttribute(X),this.morphTargetsRelative)L8.addVectors(p8.min,g6.min),p8.expandByPoint(L8),L8.addVectors(p8.max,g6.max),p8.expandByPoint(L8);else p8.expandByPoint(g6.min),p8.expandByPoint(g6.max)}p8.getCenter($);let Z=0;for(let K=0,Y=J.count;K<Y;K++)L8.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared(L8));if(Q)for(let K=0,Y=Q.length;K<Y;K++){let X=Q[K],U=this.morphTargetsRelative;for(let H=0,W=X.count;H<W;H++){if(L8.fromBufferAttribute(X,H),U)q6.fromBufferAttribute(J,H),L8.add(q6);Z=Math.max(Z,$.distanceToSquared(L8))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new c8(new Float32Array(4*$.count),4));let Y=this.getAttribute("tangent"),X=[],U=[];for(let A=0;A<$.count;A++)X[A]=new w,U[A]=new w;let H=new w,W=new w,N=new w,q=new H0,D=new H0,E=new H0,F=new w,R=new w;function G(A,y,k){H.fromBufferAttribute($,A),W.fromBufferAttribute($,y),N.fromBufferAttribute($,k),q.fromBufferAttribute(K,A),D.fromBufferAttribute(K,y),E.fromBufferAttribute(K,k),W.sub(H),N.sub(H),D.sub(q),E.sub(q);let z=1/(D.x*E.y-E.x*D.y);if(!isFinite(z))return;F.copy(W).multiplyScalar(E.y).addScaledVector(N,-D.y).multiplyScalar(z),R.copy(N).multiplyScalar(D.x).addScaledVector(W,-E.x).multiplyScalar(z),X[A].add(F),X[y].add(F),X[k].add(F),U[A].add(R),U[y].add(R),U[k].add(R)}let O=this.groups;if(O.length===0)O=[{start:0,count:J.count}];for(let A=0,y=O.length;A<y;++A){let k=O[A],z=k.start,T=k.count;for(let b=z,x=z+T;b<x;b+=3)G(J.getX(b+0),J.getX(b+1),J.getX(b+2))}let B=new w,M=new w,I=new w,S=new w;function C(A){I.fromBufferAttribute(Z,A),S.copy(I);let y=X[A];B.copy(y),B.sub(I.multiplyScalar(I.dot(y))).normalize(),M.crossVectors(S,y);let z=M.dot(U[A])<0?-1:1;Y.setXYZW(A,B.x,B.y,B.z,z)}for(let A=0,y=O.length;A<y;++A){let k=O[A],z=k.start,T=k.count;for(let b=z,x=z+T;b<x;b+=3)C(J.getX(b+0)),C(J.getX(b+1)),C(J.getX(b+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new c8(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let q=0,D=$.count;q<D;q++)$.setXYZ(q,0,0,0);let Z=new w,K=new w,Y=new w,X=new w,U=new w,H=new w,W=new w,N=new w;if(J)for(let q=0,D=J.count;q<D;q+=3){let E=J.getX(q+0),F=J.getX(q+1),R=J.getX(q+2);Z.fromBufferAttribute(Q,E),K.fromBufferAttribute(Q,F),Y.fromBufferAttribute(Q,R),W.subVectors(Y,K),N.subVectors(Z,K),W.cross(N),X.fromBufferAttribute($,E),U.fromBufferAttribute($,F),H.fromBufferAttribute($,R),X.add(W),U.add(W),H.add(W),$.setXYZ(E,X.x,X.y,X.z),$.setXYZ(F,U.x,U.y,U.z),$.setXYZ(R,H.x,H.y,H.z)}else for(let q=0,D=Q.count;q<D;q+=3)Z.fromBufferAttribute(Q,q+0),K.fromBufferAttribute(Q,q+1),Y.fromBufferAttribute(Q,q+2),W.subVectors(Y,K),N.subVectors(Z,K),W.cross(N),$.setXYZ(q+0,W.x,W.y,W.z),$.setXYZ(q+1,W.x,W.y,W.z),$.setXYZ(q+2,W.x,W.y,W.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)L8.fromBufferAttribute(J,Q),L8.normalize(),J.setXYZ(Q,L8.x,L8.y,L8.z)}toNonIndexed(){function J(X,U){let{array:H,itemSize:W,normalized:N}=X,q=new H.constructor(U.length*W),D=0,E=0;for(let F=0,R=U.length;F<R;F++){if(X.isInterleavedBufferAttribute)D=U[F]*X.data.stride+X.offset;else D=U[F]*W;for(let G=0;G<W;G++)q[E++]=H[D++]}return new c8(q,W,N)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new P8,$=this.index.array,Z=this.attributes;for(let X in Z){let U=Z[X],H=J(U,$);Q.setAttribute(X,H)}let K=this.morphAttributes;for(let X in K){let U=[],H=K[X];for(let W=0,N=H.length;W<N;W++){let q=H[W],D=J(q,$);U.push(D)}Q.morphAttributes[X]=U}Q.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;for(let X=0,U=Y.length;X<U;X++){let H=Y[X];Q.addGroup(H.start,H.count,H.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let U=this.parameters;for(let H in U)if(U[H]!==void 0)J[H]=U[H];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let U in $){let H=$[U];J.data.attributes[U]=H.toJSON(J.data)}let Z={},K=!1;for(let U in this.morphAttributes){let H=this.morphAttributes[U],W=[];for(let N=0,q=H.length;N<q;N++){let D=H[N];W.push(D.toJSON(J.data))}if(W.length>0)Z[U]=W,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;if(Y.length>0)J.data.groups=JSON.parse(JSON.stringify(Y));let X=this.boundingSphere;if(X!==null)J.data.boundingSphere={center:X.center.toArray(),radius:X.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone(Q));let Z=J.attributes;for(let H in Z){let W=Z[H];this.setAttribute(H,W.clone(Q))}let K=J.morphAttributes;for(let H in K){let W=[],N=K[H];for(let q=0,D=N.length;q<D;q++)W.push(N[q].clone(Q));this.morphAttributes[H]=W}this.morphTargetsRelative=J.morphTargetsRelative;let Y=J.groups;for(let H=0,W=Y.length;H<W;H++){let N=Y[H];this.addGroup(N.start,N.count,N.materialIndex)}let X=J.boundingBox;if(X!==null)this.boundingBox=X.clone();let U=J.boundingSphere;if(U!==null)this.boundingSphere=U.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var YZ=new N8,v9=new YJ,SJ=new KJ,UZ=new w,jJ=new w,yJ=new w,fJ=new w,QQ=new w,vJ=new w,XZ=new w,bJ=new w;class s extends M8{constructor(J=new P8,Q=new _6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,Y=Z.length;K<Y;K++){let X=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=K}}}}getVertexPosition(J,Q){let $=this.geometry,Z=$.attributes.position,K=$.morphAttributes.position,Y=$.morphTargetsRelative;Q.fromBufferAttribute(Z,J);let X=this.morphTargetInfluences;if(K&&X){vJ.set(0,0,0);for(let U=0,H=K.length;U<H;U++){let W=X[U],N=K[U];if(W===0)continue;if(QQ.fromBufferAttribute(N,J),Y)vJ.addScaledVector(QQ,W);else vJ.addScaledVector(QQ.sub(Q),W)}Q.add(vJ)}return Q}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(SJ.copy($.boundingSphere),SJ.applyMatrix4(K),v9.copy(J.ray).recast(J.near),SJ.containsPoint(v9.origin)===!1){if(v9.intersectSphere(SJ,UZ)===null)return;if(v9.origin.distanceToSquared(UZ)>(J.far-J.near)**2)return}if(YZ.copy(K).invert(),v9.copy(J.ray).applyMatrix4(YZ),$.boundingBox!==null){if(v9.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,v9)}_computeIntersections(J,Q,$){let Z,K=this.geometry,Y=this.material,X=K.index,U=K.attributes.position,H=K.attributes.uv,W=K.attributes.uv1,N=K.attributes.normal,q=K.groups,D=K.drawRange;if(X!==null)if(Array.isArray(Y))for(let E=0,F=q.length;E<F;E++){let R=q[E],G=Y[R.materialIndex],O=Math.max(R.start,D.start),B=Math.min(X.count,Math.min(R.start+R.count,D.start+D.count));for(let M=O,I=B;M<I;M+=3){let S=X.getX(M),C=X.getX(M+1),A=X.getX(M+2);if(Z=hJ(this,G,J,$,H,W,N,S,C,A),Z)Z.faceIndex=Math.floor(M/3),Z.face.materialIndex=R.materialIndex,Q.push(Z)}}else{let E=Math.max(0,D.start),F=Math.min(X.count,D.start+D.count);for(let R=E,G=F;R<G;R+=3){let O=X.getX(R),B=X.getX(R+1),M=X.getX(R+2);if(Z=hJ(this,Y,J,$,H,W,N,O,B,M),Z)Z.faceIndex=Math.floor(R/3),Q.push(Z)}}else if(U!==void 0)if(Array.isArray(Y))for(let E=0,F=q.length;E<F;E++){let R=q[E],G=Y[R.materialIndex],O=Math.max(R.start,D.start),B=Math.min(U.count,Math.min(R.start+R.count,D.start+D.count));for(let M=O,I=B;M<I;M+=3){let S=M,C=M+1,A=M+2;if(Z=hJ(this,G,J,$,H,W,N,S,C,A),Z)Z.faceIndex=Math.floor(M/3),Z.face.materialIndex=R.materialIndex,Q.push(Z)}}else{let E=Math.max(0,D.start),F=Math.min(U.count,D.start+D.count);for(let R=E,G=F;R<G;R+=3){let O=R,B=R+1,M=R+2;if(Z=hJ(this,Y,J,$,H,W,N,O,B,M),Z)Z.faceIndex=Math.floor(R/3),Q.push(Z)}}}}function WU(J,Q,$,Z,K,Y,X,U){let H;if(Q.side===1)H=Z.intersectTriangle(X,Y,K,!0,U);else H=Z.intersectTriangle(K,Y,X,Q.side===0,U);if(H===null)return null;bJ.copy(U),bJ.applyMatrix4(J.matrixWorld);let W=$.ray.origin.distanceTo(bJ);if(W<$.near||W>$.far)return null;return{distance:W,point:bJ.clone(),object:J}}function hJ(J,Q,$,Z,K,Y,X,U,H,W){J.getVertexPosition(U,jJ),J.getVertexPosition(H,yJ),J.getVertexPosition(W,fJ);let N=WU(J,Q,$,Z,jJ,yJ,fJ,XZ);if(N){let q=new w;if(l8.getBarycoord(XZ,jJ,yJ,fJ,q),K)N.uv=l8.getInterpolatedAttribute(K,U,H,W,q,new H0);if(Y)N.uv1=l8.getInterpolatedAttribute(Y,U,H,W,q,new H0);if(X){if(N.normal=l8.getInterpolatedAttribute(X,U,H,W,q,new w),N.normal.dot(Z.direction)>0)N.normal.multiplyScalar(-1)}let D={a:U,b:H,c:W,normal:new w,materialIndex:0};l8.getNormal(jJ,yJ,fJ,D.normal),N.face=D,N.barycoord=q}return N}class w0 extends P8{constructor(J=1,Q=1,$=1,Z=1,K=1,Y=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:Y};let X=this;Z=Math.floor(Z),K=Math.floor(K),Y=Math.floor(Y);let U=[],H=[],W=[],N=[],q=0,D=0;E("z","y","x",-1,-1,$,Q,J,Y,K,0),E("z","y","x",1,-1,$,Q,-J,Y,K,1),E("x","z","y",1,1,J,$,Q,Z,Y,2),E("x","z","y",1,-1,J,$,-Q,Z,Y,3),E("x","y","z",1,-1,J,Q,$,Z,K,4),E("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(U),this.setAttribute("position",new X8(H,3)),this.setAttribute("normal",new X8(W,3)),this.setAttribute("uv",new X8(N,2));function E(F,R,G,O,B,M,I,S,C,A,y){let k=M/C,z=I/A,T=M/2,b=I/2,x=S/2,m=C+1,n=A+1,d=0,r=0,l=new w;for(let U0=0;U0<n;U0++){let X0=U0*z-b;for(let c=0;c<m;c++){let q0=c*k-T;l[F]=q0*O,l[R]=X0*B,l[G]=x,H.push(l.x,l.y,l.z),l[F]=0,l[R]=0,l[G]=S>0?1:-1,W.push(l.x,l.y,l.z),N.push(c/C),N.push(1-U0/A),d+=1}}for(let U0=0;U0<A;U0++)for(let X0=0;X0<C;X0++){let c=q+X0+m*U0,q0=q+X0+m*(U0+1),g=q+(X0+1)+m*(U0+1),$0=q+(X0+1)+m*U0;U.push(c,q0,$0),U.push(q0,g,$0),r+=6}X.addGroup(D,r,y),D+=r,q+=d}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new w0(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function s9(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(K&&(K.isColor||K.isMatrix3||K.isMatrix4||K.isVector2||K.isVector3||K.isVector4||K.isTexture||K.isQuaternion))if(K.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function T8(J){let Q={};for(let $=0;$<J.length;$++){let Z=s9(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function HU(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function $$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return t0.workingColorSpace}var IK={clone:s9,merge:T8},NU=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qU=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Y9 extends c9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=NU,this.fragmentShader=qU,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=s9(J.uniforms),this.uniformsGroups=HU(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let Y=this.uniforms[Z].value;if(Y&&Y.isTexture)Q.uniforms[Z]={type:"t",value:Y.toJSON(J).uuid};else if(Y&&Y.isColor)Q.uniforms[Z]={type:"c",value:Y.getHex()};else if(Y&&Y.isVector2)Q.uniforms[Z]={type:"v2",value:Y.toArray()};else if(Y&&Y.isVector3)Q.uniforms[Z]={type:"v3",value:Y.toArray()};else if(Y&&Y.isVector4)Q.uniforms[Z]={type:"v4",value:Y.toArray()};else if(Y&&Y.isMatrix3)Q.uniforms[Z]={type:"m3",value:Y.toArray()};else if(Y&&Y.isMatrix4)Q.uniforms[Z]={type:"m4",value:Y.toArray()};else Q.uniforms[Z]={value:Y}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}}class G7 extends M8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new N8,this.projectionMatrix=new N8,this.projectionMatrixInverse=new N8,this.coordinateSystem=2000}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var _9=new w,WZ=new H0,HZ=new H0;class _8 extends G7{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=h9*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(m6*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return h9*2*Math.atan(Math.tan(m6*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){_9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(_9.x,_9.y).multiplyScalar(-J/_9.z),_9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(_9.x,_9.y).multiplyScalar(-J/_9.z)}getViewSize(J,Q){return this.getViewBounds(J,WZ,HZ),Q.subVectors(HZ,WZ)}setViewOffset(J,Q,$,Z,K,Y){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(m6*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,Y=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:U,fullHeight:H}=Y;K+=Y.offsetX*Z/U,Q-=Y.offsetY*$/H,Z*=Y.width/U,$*=Y.height/H}let X=this.filmOffset;if(X!==0)K+=J*X/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var D6=-90,E6=1;class Z$ extends M8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new _8(D6,E6,J,Q);Z.layers=this.layers,this.add(Z);let K=new _8(D6,E6,J,Q);K.layers=this.layers,this.add(K);let Y=new _8(D6,E6,J,Q);Y.layers=this.layers,this.add(Y);let X=new _8(D6,E6,J,Q);X.layers=this.layers,this.add(X);let U=new _8(D6,E6,J,Q);U.layers=this.layers,this.add(U);let H=new _8(D6,E6,J,Q);H.layers=this.layers,this.add(H)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,Y,X,U]=Q;for(let H of Q)this.remove(H);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),Y.up.set(0,0,1),Y.lookAt(0,-1,0),X.up.set(0,1,0),X.lookAt(0,0,1),U.up.set(0,1,0),U.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),Y.up.set(0,0,-1),Y.lookAt(0,-1,0),X.up.set(0,-1,0),X.lookAt(0,0,1),U.up.set(0,-1,0),U.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let H of Q)this.add(H),H.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,Y,X,U,H,W]=this.children,N=J.getRenderTarget(),q=J.getActiveCubeFace(),D=J.getActiveMipmapLevel(),E=J.xr.enabled;J.xr.enabled=!1;let F=$.texture.generateMipmaps;$.texture.generateMipmaps=!1,J.setRenderTarget($,0,Z),J.render(Q,K),J.setRenderTarget($,1,Z),J.render(Q,Y),J.setRenderTarget($,2,Z),J.render(Q,X),J.setRenderTarget($,3,Z),J.render(Q,U),J.setRenderTarget($,4,Z),J.render(Q,H),$.texture.generateMipmaps=F,J.setRenderTarget($,5,Z),J.render(Q,W),J.setRenderTarget(N,q,D),J.xr.enabled=E,$.texture.needsPMREMUpdate=!0}}class O7 extends A8{constructor(J,Q,$,Z,K,Y,X,U,H,W){J=J!==void 0?J:[],Q=Q!==void 0?Q:301;super(J,Q,$,Z,K,Y,X,U,H,W);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class K$ extends R9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new O7(Z,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Q.generateMipmaps!==void 0?Q.generateMipmaps:!1,this.texture.minFilter=Q.minFilter!==void 0?Q.minFilter:1006}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new w0(5,5,5),K=new Y9({name:"CubemapFromEquirect",uniforms:s9($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:1,blending:0});K.uniforms.tEquirect.value=Q;let Y=new s(Z,K),X=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new Z$(1,10,this).update(J,Y),Q.minFilter=X,Y.geometry.dispose(),Y.material.dispose(),this}clear(J,Q,$,Z){let K=J.getRenderTarget();for(let Y=0;Y<6;Y++)J.setRenderTarget(this,Y),J.clear(Q,$,Z);J.setRenderTarget(K)}}class UJ{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new i0(J),this.density=Q}clone(){return new UJ(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class C6 extends M8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new t8,this.environmentIntensity=1,this.environmentRotation=new t8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var $Q=new w,DU=new w,EU=new m0;class r8{constructor(J=new w(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=$Q.subVectors($,Q).cross(DU.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let $=J.delta($Q),Z=this.normal.dot($);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/Z;if(K<0||K>1)return null;return Q.copy(J.start).addScaledVector($,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||EU.getNormalMatrix(J),Z=this.coplanarPoint($Q).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var b9=new KJ,xJ=new w;class XJ{constructor(J=new r8,Q=new r8,$=new r8,Z=new r8,K=new r8,Y=new r8){this.planes=[J,Q,$,Z,K,Y]}set(J,Q,$,Z,K,Y){let X=this.planes;return X[0].copy(J),X[1].copy(Q),X[2].copy($),X[3].copy(Z),X[4].copy(K),X[5].copy(Y),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000){let $=this.planes,Z=J.elements,K=Z[0],Y=Z[1],X=Z[2],U=Z[3],H=Z[4],W=Z[5],N=Z[6],q=Z[7],D=Z[8],E=Z[9],F=Z[10],R=Z[11],G=Z[12],O=Z[13],B=Z[14],M=Z[15];if($[0].setComponents(U-K,q-H,R-D,M-G).normalize(),$[1].setComponents(U+K,q+H,R+D,M+G).normalize(),$[2].setComponents(U+Y,q+W,R+E,M+O).normalize(),$[3].setComponents(U-Y,q-W,R-E,M-O).normalize(),$[4].setComponents(U-X,q-N,R-F,M-B).normalize(),Q===2000)$[5].setComponents(U+X,q+N,R+F,M+B).normalize();else if(Q===2001)$[5].setComponents(X,N,F,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();b9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();b9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(b9)}intersectsSprite(J){return b9.center.set(0,0,0),b9.radius=0.7071067811865476,b9.applyMatrix4(J.matrixWorld),this.intersectsSphere(b9)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(xJ.x=Z.normal.x>0?J.max.x:J.min.x,xJ.y=Z.normal.y>0?J.max.y:J.min.y,xJ.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(xJ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class o0 extends M8{constructor(){super();this.isGroup=!0,this.type="Group"}}class F7 extends A8{constructor(J,Q,$,Z,K,Y,X,U,H){super(J,Q,$,Z,K,Y,X,U,H);this.isCanvasTexture=!0,this.needsUpdate=!0}}class R7 extends A8{constructor(J,Q,$,Z,K,Y,X,U,H,W=1026){if(W!==1026&&W!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if($===void 0&&W===1026)$=1014;if($===void 0&&W===1027)$=1020;super(null,Z,K,Y,X,U,W,$,H);this.isDepthTexture=!0,this.image={width:J,height:Q},this.magFilter=X!==void 0?X:1003,this.minFilter=U!==void 0?U:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class s8{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,Z=this.getPoint(0),K=0;Q.push(0);for(let Y=1;Y<=J;Y++)$=this.getPoint(Y/J),K+=$.distanceTo(Z),Q.push(K),Z=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q){let $=this.getLengths(),Z=0,K=$.length,Y;if(Q)Y=Q;else Y=J*$[K-1];let X=0,U=K-1,H;while(X<=U)if(Z=Math.floor(X+(U-X)/2),H=$[Z]-Y,H<0)X=Z+1;else if(H>0)U=Z-1;else{U=Z;break}if(Z=U,$[Z]===Y)return Z/(K-1);let W=$[Z],q=$[Z+1]-W,D=(Y-W)/q;return(Z+D)/(K-1)}getTangent(J,Q){let Z=J-0.0001,K=J+0.0001;if(Z<0)Z=0;if(K>1)K=1;let Y=this.getPoint(Z),X=this.getPoint(K),U=Q||(Y.isVector2?new H0:new w);return U.copy(X).sub(Y).normalize(),U}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q){let $=new w,Z=[],K=[],Y=[],X=new w,U=new N8;for(let D=0;D<=J;D++){let E=D/J;Z[D]=this.getTangentAt(E,new w)}K[0]=new w,Y[0]=new w;let H=Number.MAX_VALUE,W=Math.abs(Z[0].x),N=Math.abs(Z[0].y),q=Math.abs(Z[0].z);if(W<=H)H=W,$.set(1,0,0);if(N<=H)H=N,$.set(0,1,0);if(q<=H)$.set(0,0,1);X.crossVectors(Z[0],$).normalize(),K[0].crossVectors(Z[0],X),Y[0].crossVectors(Z[0],K[0]);for(let D=1;D<=J;D++){if(K[D]=K[D-1].clone(),Y[D]=Y[D-1].clone(),X.crossVectors(Z[D-1],Z[D]),X.length()>Number.EPSILON){X.normalize();let E=Math.acos(l0(Z[D-1].dot(Z[D]),-1,1));K[D].applyMatrix4(U.makeRotationAxis(X,E))}Y[D].crossVectors(Z[D],K[D])}if(Q===!0){let D=Math.acos(l0(K[0].dot(K[J]),-1,1));if(D/=J,Z[0].dot(X.crossVectors(K[0],K[J]))>0)D=-D;for(let E=1;E<=J;E++)K[E].applyMatrix4(U.makeRotationAxis(Z[E],D*E)),Y[E].crossVectors(Z[E],K[E])}return{tangents:Z,normals:K,binormals:Y}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class WJ extends s8{constructor(J=0,Q=0,$=1,Z=1,K=0,Y=Math.PI*2,X=!1,U=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=Z,this.aStartAngle=K,this.aEndAngle=Y,this.aClockwise=X,this.aRotation=U}getPoint(J,Q=new H0){let $=Q,Z=Math.PI*2,K=this.aEndAngle-this.aStartAngle,Y=Math.abs(K)<Number.EPSILON;while(K<0)K+=Z;while(K>Z)K-=Z;if(K<Number.EPSILON)if(Y)K=0;else K=Z;if(this.aClockwise===!0&&!Y)if(K===Z)K=-Z;else K=K-Z;let X=this.aStartAngle+J*K,U=this.aX+this.xRadius*Math.cos(X),H=this.aY+this.yRadius*Math.sin(X);if(this.aRotation!==0){let W=Math.cos(this.aRotation),N=Math.sin(this.aRotation),q=U-this.aX,D=H-this.aY;U=q*W-D*N+this.aX,H=q*N+D*W+this.aY}return $.set(U,H)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class Y$ extends WJ{constructor(J,Q,$,Z,K,Y){super(J,Q,$,$,Z,K,Y);this.isArcCurve=!0,this.type="ArcCurve"}}function U$(){let J=0,Q=0,$=0,Z=0;function K(Y,X,U,H){J=Y,Q=U,$=-3*Y+3*X-2*U-H,Z=2*Y-2*X+U+H}return{initCatmullRom:function(Y,X,U,H,W){K(X,U,W*(U-Y),W*(H-X))},initNonuniformCatmullRom:function(Y,X,U,H,W,N,q){let D=(X-Y)/W-(U-Y)/(W+N)+(U-X)/N,E=(U-X)/N-(H-X)/(N+q)+(H-U)/q;D*=N,E*=N,K(X,U,D,E)},calc:function(Y){let X=Y*Y,U=X*Y;return J+Q*Y+$*X+Z*U}}}var gJ=new w,ZQ=new U$,KQ=new U$,YQ=new U$;class w6 extends s8{constructor(J=[],Q=!1,$="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=Z}getPoint(J,Q=new w){let $=Q,Z=this.points,K=Z.length,Y=(K-(this.closed?0:1))*J,X=Math.floor(Y),U=Y-X;if(this.closed)X+=X>0?0:(Math.floor(Math.abs(X)/K)+1)*K;else if(U===0&&X===K-1)X=K-2,U=1;let H,W;if(this.closed||X>0)H=Z[(X-1)%K];else gJ.subVectors(Z[0],Z[1]).add(Z[0]),H=gJ;let N=Z[X%K],q=Z[(X+1)%K];if(this.closed||X+2<K)W=Z[(X+2)%K];else gJ.subVectors(Z[K-1],Z[K-2]).add(Z[K-1]),W=gJ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let D=this.curveType==="chordal"?0.5:0.25,E=Math.pow(H.distanceToSquared(N),D),F=Math.pow(N.distanceToSquared(q),D),R=Math.pow(q.distanceToSquared(W),D);if(F<0.0001)F=1;if(E<0.0001)E=F;if(R<0.0001)R=F;ZQ.initNonuniformCatmullRom(H.x,N.x,q.x,W.x,E,F,R),KQ.initNonuniformCatmullRom(H.y,N.y,q.y,W.y,E,F,R),YQ.initNonuniformCatmullRom(H.z,N.z,q.z,W.z,E,F,R)}else if(this.curveType==="catmullrom")ZQ.initCatmullRom(H.x,N.x,q.x,W.x,this.tension),KQ.initCatmullRom(H.y,N.y,q.y,W.y,this.tension),YQ.initCatmullRom(H.z,N.z,q.z,W.z,this.tension);return $.set(ZQ.calc(U),KQ.calc(U),YQ.calc(U)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new w().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function NZ(J,Q,$,Z,K){let Y=(Z-Q)*0.5,X=(K-$)*0.5,U=J*J,H=J*U;return(2*$-2*Z+Y+X)*H+(-3*$+3*Z-2*Y-X)*U+Y*J+$}function GU(J,Q){let $=1-J;return $*$*Q}function OU(J,Q){return 2*(1-J)*J*Q}function FU(J,Q){return J*J*Q}function u6(J,Q,$,Z){return GU(J,Q)+OU(J,$)+FU(J,Z)}function RU(J,Q){let $=1-J;return $*$*$*Q}function MU(J,Q){let $=1-J;return 3*$*$*J*Q}function kU(J,Q){return 3*(1-J)*J*J*Q}function VU(J,Q){return J*J*J*Q}function l6(J,Q,$,Z,K){return RU(J,Q)+MU(J,$)+kU(J,Z)+VU(J,K)}class M7 extends s8{constructor(J=new H0,Q=new H0,$=new H0,Z=new H0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new H0){let $=Q,Z=this.v0,K=this.v1,Y=this.v2,X=this.v3;return $.set(l6(J,Z.x,K.x,Y.x,X.x),l6(J,Z.y,K.y,Y.y,X.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class X$ extends s8{constructor(J=new w,Q=new w,$=new w,Z=new w){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new w){let $=Q,Z=this.v0,K=this.v1,Y=this.v2,X=this.v3;return $.set(l6(J,Z.x,K.x,Y.x,X.x),l6(J,Z.y,K.y,Y.y,X.y),l6(J,Z.z,K.z,Y.z,X.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class k7 extends s8{constructor(J=new H0,Q=new H0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new H0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new H0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class W$ extends s8{constructor(J=new w,Q=new w){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new w){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new w){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class V7 extends s8{constructor(J=new H0,Q=new H0,$=new H0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new H0){let $=Q,Z=this.v0,K=this.v1,Y=this.v2;return $.set(u6(J,Z.x,K.x,Y.x),u6(J,Z.y,K.y,Y.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class z7 extends s8{constructor(J=new w,Q=new w,$=new w){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new w){let $=Q,Z=this.v0,K=this.v1,Y=this.v2;return $.set(u6(J,Z.x,K.x,Y.x),u6(J,Z.y,K.y,Y.y),u6(J,Z.z,K.z,Y.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class L7 extends s8{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new H0){let $=Q,Z=this.points,K=(Z.length-1)*J,Y=Math.floor(K),X=K-Y,U=Z[Y===0?Y:Y-1],H=Z[Y],W=Z[Y>Z.length-2?Z.length-1:Y+1],N=Z[Y>Z.length-3?Z.length-1:Y+2];return $.set(NZ(X,U.x,H.x,W.x,N.x),NZ(X,U.y,H.y,W.y,N.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new H0().fromArray(Z))}return this}}var uJ=Object.freeze({__proto__:null,ArcCurve:Y$,CatmullRomCurve3:w6,CubicBezierCurve:M7,CubicBezierCurve3:X$,EllipseCurve:WJ,LineCurve:k7,LineCurve3:W$,QuadraticBezierCurve:V7,QuadraticBezierCurve3:z7,SplineCurve:L7});class H$ extends s8{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uJ[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),Z=this.getCurveLengths(),K=0;while(K<Z.length){if(Z[K]>=$){let Y=Z[K]-$,X=this.curves[K],U=X.getLength(),H=U===0?0:1-Y/U;return X.getPointAt(H,Q)}K++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,Z=this.curves.length;$<Z;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let Z=0,K=this.curves;Z<K.length;Z++){let Y=K[Z],X=Y.isEllipseCurve?J*2:Y.isLineCurve||Y.isLineCurve3?1:Y.isSplineCurve?J*Y.points.length:J,U=Y.getPoints(X);for(let H=0;H<U.length;H++){let W=U[H];if($&&$.equals(W))continue;Q.push(W),$=W}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(new uJ[Z.type]().fromJSON(Z))}return this}}class lJ extends H${constructor(J){super();if(this.type="Path",this.currentPoint=new H0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new k7(this.currentPoint.clone(),new H0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,Z){let K=new V7(this.currentPoint.clone(),new H0(J,Q),new H0($,Z));return this.curves.push(K),this.currentPoint.set($,Z),this}bezierCurveTo(J,Q,$,Z,K,Y){let X=new M7(this.currentPoint.clone(),new H0(J,Q),new H0($,Z),new H0(K,Y));return this.curves.push(X),this.currentPoint.set(K,Y),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new L7(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,Z,K,Y){let X=this.currentPoint.x,U=this.currentPoint.y;return this.absarc(J+X,Q+U,$,Z,K,Y),this}absarc(J,Q,$,Z,K,Y){return this.absellipse(J,Q,$,$,Z,K,Y),this}ellipse(J,Q,$,Z,K,Y,X,U){let H=this.currentPoint.x,W=this.currentPoint.y;return this.absellipse(J+H,Q+W,$,Z,K,Y,X,U),this}absellipse(J,Q,$,Z,K,Y,X,U){let H=new WJ(J,Q,$,Z,K,Y,X,U);if(this.curves.length>0){let N=H.getPoint(0);if(!N.equals(this.currentPoint))this.lineTo(N.x,N.y)}this.curves.push(H);let W=H.getPoint(1);return this.currentPoint.copy(W),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class HJ extends P8{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let K=[],Y=[],X=[],U=[],H=new w,W=new H0;Y.push(0,0,0),X.push(0,0,1),U.push(0.5,0.5);for(let N=0,q=3;N<=Q;N++,q+=3){let D=$+N/Q*Z;H.x=J*Math.cos(D),H.y=J*Math.sin(D),Y.push(H.x,H.y,H.z),X.push(0,0,1),W.x=(Y[q]/J+1)/2,W.y=(Y[q+1]/J+1)/2,U.push(W.x,W.y)}for(let N=1;N<=Q;N++)K.push(N,N+1,0);this.setIndex(K),this.setAttribute("position",new X8(Y,3)),this.setAttribute("normal",new X8(X,3)),this.setAttribute("uv",new X8(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new HJ(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class a0 extends P8{constructor(J=1,Q=1,$=1,Z=32,K=1,Y=!1,X=0,U=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:K,openEnded:Y,thetaStart:X,thetaLength:U};let H=this;Z=Math.floor(Z),K=Math.floor(K);let W=[],N=[],q=[],D=[],E=0,F=[],R=$/2,G=0;if(O(),Y===!1){if(J>0)B(!0);if(Q>0)B(!1)}this.setIndex(W),this.setAttribute("position",new X8(N,3)),this.setAttribute("normal",new X8(q,3)),this.setAttribute("uv",new X8(D,2));function O(){let M=new w,I=new w,S=0,C=(Q-J)/$;for(let A=0;A<=K;A++){let y=[],k=A/K,z=k*(Q-J)+J;for(let T=0;T<=Z;T++){let b=T/Z,x=b*U+X,m=Math.sin(x),n=Math.cos(x);I.x=z*m,I.y=-k*$+R,I.z=z*n,N.push(I.x,I.y,I.z),M.set(m,C,n).normalize(),q.push(M.x,M.y,M.z),D.push(b,1-k),y.push(E++)}F.push(y)}for(let A=0;A<Z;A++)for(let y=0;y<K;y++){let k=F[y][A],z=F[y+1][A],T=F[y+1][A+1],b=F[y][A+1];if(J>0||y!==0)W.push(k,z,b),S+=3;if(Q>0||y!==K-1)W.push(z,T,b),S+=3}H.addGroup(G,S,0),G+=S}function B(M){let I=E,S=new H0,C=new w,A=0,y=M===!0?J:Q,k=M===!0?1:-1;for(let T=1;T<=Z;T++)N.push(0,R*k,0),q.push(0,k,0),D.push(0.5,0.5),E++;let z=E;for(let T=0;T<=Z;T++){let x=T/Z*U+X,m=Math.cos(x),n=Math.sin(x);C.x=y*n,C.y=R*k,C.z=y*m,N.push(C.x,C.y,C.z),q.push(0,k,0),S.x=m*0.5+0.5,S.y=n*0.5*k+0.5,D.push(S.x,S.y),E++}for(let T=0;T<Z;T++){let b=I+T,x=z+T;if(M===!0)W.push(x,x+1,b);else W.push(x+1,x,b);A+=3}H.addGroup(G,A,M===!0?1:2),G+=A}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new a0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class J9 extends lJ{constructor(J){super(J);this.uuid=d9(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,Z=this.holes.length;$<Z;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let Z=this.holes[Q];J.holes.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(new lJ().fromJSON(Z))}return this}}var zU={triangulate:function(J,Q,$=2){let Z=Q&&Q.length,K=Z?Q[0]*$:J.length,Y=_K(J,0,K,$,!0),X=[];if(!Y||Y.next===Y.prev)return X;let U,H,W,N,q,D,E;if(Z)Y=CU(J,Q,Y,$);if(J.length>80*$){U=W=J[0],H=N=J[1];for(let F=$;F<K;F+=$){if(q=J[F],D=J[F+1],q<U)U=q;if(D<H)H=D;if(q>W)W=q;if(D>N)N=D}E=Math.max(W-U,N-H),E=E!==0?32767/E:0}return s6(Y,X,$,U,H,E,0),X}};function _K(J,Q,$,Z,K){let Y,X;if(K===hU(J,Q,$,Z)>0)for(Y=Q;Y<$;Y+=Z)X=qZ(Y,J[Y],J[Y+1],X);else for(Y=$-Z;Y>=Q;Y-=Z)X=qZ(Y,J[Y],J[Y+1],X);if(X&&B7(X,X.next))i6(X),X=X.next;return X}function x9(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,Z;do if(Z=!1,!$.steiner&&(B7($,$.next)||E8($.prev,$,$.next)===0)){if(i6($),$=Q=$.prev,$===$.next)break;Z=!0}else $=$.next;while(Z||$!==Q);return Q}function s6(J,Q,$,Z,K,Y,X){if(!J)return;if(!X&&Y)SU(J,Z,K,Y);let U=J,H,W;while(J.prev!==J.next){if(H=J.prev,W=J.next,Y?BU(J,Z,K,Y):LU(J)){Q.push(H.i/$|0),Q.push(J.i/$|0),Q.push(W.i/$|0),i6(J),J=W.next,U=W.next;continue}if(J=W,J===U){if(!X)s6(x9(J),Q,$,Z,K,Y,1);else if(X===1)J=IU(x9(J),Q,$),s6(J,Q,$,Z,K,Y,2);else if(X===2)_U(J,Q,$,Z,K,Y);break}}}function LU(J){let Q=J.prev,$=J,Z=J.next;if(E8(Q,$,Z)>=0)return!1;let K=Q.x,Y=$.x,X=Z.x,U=Q.y,H=$.y,W=Z.y,N=K<Y?K<X?K:X:Y<X?Y:X,q=U<H?U<W?U:W:H<W?H:W,D=K>Y?K>X?K:X:Y>X?Y:X,E=U>H?U>W?U:W:H>W?H:W,F=Z.next;while(F!==Q){if(F.x>=N&&F.x<=D&&F.y>=q&&F.y<=E&&O6(K,U,Y,H,X,W,F.x,F.y)&&E8(F.prev,F,F.next)>=0)return!1;F=F.next}return!0}function BU(J,Q,$,Z){let K=J.prev,Y=J,X=J.next;if(E8(K,Y,X)>=0)return!1;let U=K.x,H=Y.x,W=X.x,N=K.y,q=Y.y,D=X.y,E=U<H?U<W?U:W:H<W?H:W,F=N<q?N<D?N:D:q<D?q:D,R=U>H?U>W?U:W:H>W?H:W,G=N>q?N>D?N:D:q>D?q:D,O=WQ(E,F,Q,$,Z),B=WQ(R,G,Q,$,Z),M=J.prevZ,I=J.nextZ;while(M&&M.z>=O&&I&&I.z<=B){if(M.x>=E&&M.x<=R&&M.y>=F&&M.y<=G&&M!==K&&M!==X&&O6(U,N,H,q,W,D,M.x,M.y)&&E8(M.prev,M,M.next)>=0)return!1;if(M=M.prevZ,I.x>=E&&I.x<=R&&I.y>=F&&I.y<=G&&I!==K&&I!==X&&O6(U,N,H,q,W,D,I.x,I.y)&&E8(I.prev,I,I.next)>=0)return!1;I=I.nextZ}while(M&&M.z>=O){if(M.x>=E&&M.x<=R&&M.y>=F&&M.y<=G&&M!==K&&M!==X&&O6(U,N,H,q,W,D,M.x,M.y)&&E8(M.prev,M,M.next)>=0)return!1;M=M.prevZ}while(I&&I.z<=B){if(I.x>=E&&I.x<=R&&I.y>=F&&I.y<=G&&I!==K&&I!==X&&O6(U,N,H,q,W,D,I.x,I.y)&&E8(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function IU(J,Q,$){let Z=J;do{let K=Z.prev,Y=Z.next.next;if(!B7(K,Y)&&CK(K,Z,Z.next,Y)&&n6(K,Y)&&n6(Y,K))Q.push(K.i/$|0),Q.push(Z.i/$|0),Q.push(Y.i/$|0),i6(Z),i6(Z.next),Z=J=Y;Z=Z.next}while(Z!==J);return x9(Z)}function _U(J,Q,$,Z,K,Y){let X=J;do{let U=X.next.next;while(U!==X.prev){if(X.i!==U.i&&fU(X,U)){let H=wK(X,U);X=x9(X,X.next),H=x9(H,H.next),s6(X,Q,$,Z,K,Y,0),s6(H,Q,$,Z,K,Y,0);return}U=U.next}X=X.next}while(X!==J)}function CU(J,Q,$,Z){let K=[],Y,X,U,H,W;for(Y=0,X=Q.length;Y<X;Y++){if(U=Q[Y]*Z,H=Y<X-1?Q[Y+1]*Z:J.length,W=_K(J,U,H,Z,!1),W===W.next)W.steiner=!0;K.push(yU(W))}K.sort(wU);for(Y=0;Y<K.length;Y++)$=AU(K[Y],$);return $}function wU(J,Q){return J.x-Q.x}function AU(J,Q){let $=PU(J,Q);if(!$)return Q;let Z=wK($,J);return x9(Z,Z.next),x9($,$.next)}function PU(J,Q){let $=Q,Z=-1/0,K,Y=J.x,X=J.y;do{if(X<=$.y&&X>=$.next.y&&$.next.y!==$.y){let D=$.x+(X-$.y)*($.next.x-$.x)/($.next.y-$.y);if(D<=Y&&D>Z){if(Z=D,K=$.x<$.next.x?$:$.next,D===Y)return K}}$=$.next}while($!==Q);if(!K)return null;let U=K,H=K.x,W=K.y,N=1/0,q;$=K;do{if(Y>=$.x&&$.x>=H&&Y!==$.x&&O6(X<W?Y:Z,X,H,W,X<W?Z:Y,X,$.x,$.y)){if(q=Math.abs(X-$.y)/(Y-$.x),n6($,J)&&(q<N||q===N&&($.x>K.x||$.x===K.x&&TU(K,$))))K=$,N=q}$=$.next}while($!==U);return K}function TU(J,Q){return E8(J.prev,J,Q.prev)<0&&E8(Q.next,J,J.next)<0}function SU(J,Q,$,Z){let K=J;do{if(K.z===0)K.z=WQ(K.x,K.y,Q,$,Z);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==J);K.prevZ.nextZ=null,K.prevZ=null,jU(K)}function jU(J){let Q,$,Z,K,Y,X,U,H,W=1;do{$=J,J=null,Y=null,X=0;while($){X++,Z=$,U=0;for(Q=0;Q<W;Q++)if(U++,Z=Z.nextZ,!Z)break;H=W;while(U>0||H>0&&Z){if(U!==0&&(H===0||!Z||$.z<=Z.z))K=$,$=$.nextZ,U--;else K=Z,Z=Z.nextZ,H--;if(Y)Y.nextZ=K;else J=K;K.prevZ=Y,Y=K}$=Z}Y.nextZ=null,W*=2}while(X>1);return J}function WQ(J,Q,$,Z,K){return J=(J-$)*K|0,Q=(Q-Z)*K|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function yU(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function O6(J,Q,$,Z,K,Y,X,U){return(K-X)*(Q-U)>=(J-X)*(Y-U)&&(J-X)*(Z-U)>=($-X)*(Q-U)&&($-X)*(Y-U)>=(K-X)*(Z-U)}function fU(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!vU(J,Q)&&(n6(J,Q)&&n6(Q,J)&&bU(J,Q)&&(E8(J.prev,J,Q.prev)||E8(J,Q.prev,Q))||B7(J,Q)&&E8(J.prev,J,J.next)>0&&E8(Q.prev,Q,Q.next)>0)}function E8(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function B7(J,Q){return J.x===Q.x&&J.y===Q.y}function CK(J,Q,$,Z){let K=mJ(E8(J,Q,$)),Y=mJ(E8(J,Q,Z)),X=mJ(E8($,Z,J)),U=mJ(E8($,Z,Q));if(K!==Y&&X!==U)return!0;if(K===0&&pJ(J,$,Q))return!0;if(Y===0&&pJ(J,Z,Q))return!0;if(X===0&&pJ($,J,Z))return!0;if(U===0&&pJ($,Q,Z))return!0;return!1}function pJ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function mJ(J){return J>0?1:J<0?-1:0}function vU(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&CK($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function n6(J,Q){return E8(J.prev,J,J.next)<0?E8(J,Q,J.next)>=0&&E8(J,J.prev,Q)>=0:E8(J,Q,J.prev)<0||E8(J,J.next,Q)<0}function bU(J,Q){let $=J,Z=!1,K=(J.x+Q.x)/2,Y=(J.y+Q.y)/2;do{if($.y>Y!==$.next.y>Y&&$.next.y!==$.y&&K<($.next.x-$.x)*(Y-$.y)/($.next.y-$.y)+$.x)Z=!Z;$=$.next}while($!==J);return Z}function wK(J,Q){let $=new HQ(J.i,J.x,J.y),Z=new HQ(Q.i,Q.x,Q.y),K=J.next,Y=Q.prev;return J.next=Q,Q.prev=J,$.next=K,K.prev=$,Z.next=$,$.prev=Z,Y.next=Z,Z.prev=Y,Z}function qZ(J,Q,$,Z){let K=new HQ(J,Q,$);if(!Z)K.prev=K,K.next=K;else K.next=Z.next,K.prev=Z,Z.next.prev=K,Z.next=K;return K}function i6(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function HQ(J,Q,$){this.i=J,this.x=Q,this.y=$,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function hU(J,Q,$,Z){let K=0;for(let Y=Q,X=$-Z;Y<$;Y+=Z)K+=(J[X]-J[Y])*(J[Y+1]+J[X+1]),X=Y;return K}class G9{static area(J){let Q=J.length,$=0;for(let Z=Q-1,K=0;K<Q;Z=K++)$+=J[Z].x*J[K].y-J[K].x*J[Z].y;return $*0.5}static isClockWise(J){return G9.area(J)<0}static triangulateShape(J,Q){let $=[],Z=[],K=[];DZ(J),EZ($,J);let Y=J.length;Q.forEach(DZ);for(let U=0;U<Q.length;U++)Z.push(Y),Y+=Q[U].length,EZ($,Q[U]);let X=zU.triangulate($,Z);for(let U=0;U<X.length;U+=3)K.push(X.slice(U,U+3));return K}}function DZ(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function EZ(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class M9 extends P8{constructor(J=new J9([new H0(0.5,0.5),new H0(-0.5,0.5),new H0(-0.5,-0.5),new H0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,Z=[],K=[];for(let X=0,U=J.length;X<U;X++){let H=J[X];Y(H)}this.setAttribute("position",new X8(Z,3)),this.setAttribute("uv",new X8(K,2)),this.computeVertexNormals();function Y(X){let U=[],H=Q.curveSegments!==void 0?Q.curveSegments:12,W=Q.steps!==void 0?Q.steps:1,N=Q.depth!==void 0?Q.depth:1,q=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,D=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,E=Q.bevelSize!==void 0?Q.bevelSize:D-0.1,F=Q.bevelOffset!==void 0?Q.bevelOffset:0,R=Q.bevelSegments!==void 0?Q.bevelSegments:3,G=Q.extrudePath,O=Q.UVGenerator!==void 0?Q.UVGenerator:xU,B,M=!1,I,S,C,A;if(G)B=G.getSpacedPoints(W),M=!0,q=!1,I=G.computeFrenetFrames(W,!1),S=new w,C=new w,A=new w;if(!q)R=0,D=0,E=0,F=0;let y=X.extractPoints(H),k=y.shape,z=y.holes;if(!G9.isClockWise(k)){k=k.reverse();for(let o=0,K0=z.length;o<K0;o++){let _=z[o];if(G9.isClockWise(_))z[o]=_.reverse()}}let b=G9.triangulateShape(k,z),x=k;for(let o=0,K0=z.length;o<K0;o++){let _=z[o];k=k.concat(_)}function m(o,K0,_){if(!K0)console.error("THREE.ExtrudeGeometry: vec does not exist");return o.clone().addScaledVector(K0,_)}let n=k.length,d=b.length;function r(o,K0,_){let k0,Z0,z0,J0=o.x-K0.x,j0=o.y-K0.y,E0=_.x-o.x,A0=_.y-o.y,P=J0*J0+j0*j0,V=J0*A0-j0*E0;if(Math.abs(V)>Number.EPSILON){let h=Math.sqrt(P),t=Math.sqrt(E0*E0+A0*A0),Q0=K0.x-j0/h,i=K0.y+J0/h,f0=_.x-A0/t,M0=_.y+E0/t,I0=((f0-Q0)*A0-(M0-i)*E0)/(J0*A0-j0*E0);k0=Q0+J0*I0-o.x,Z0=i+j0*I0-o.y;let g0=k0*k0+Z0*Z0;if(g0<=2)return new H0(k0,Z0);else z0=Math.sqrt(g0/2)}else{let h=!1;if(J0>Number.EPSILON){if(E0>Number.EPSILON)h=!0}else if(J0<-Number.EPSILON){if(E0<-Number.EPSILON)h=!0}else if(Math.sign(j0)===Math.sign(A0))h=!0;if(h)k0=-j0,Z0=J0,z0=Math.sqrt(P);else k0=J0,Z0=j0,z0=Math.sqrt(P/2)}return new H0(k0/z0,Z0/z0)}let l=[];for(let o=0,K0=x.length,_=K0-1,k0=o+1;o<K0;o++,_++,k0++){if(_===K0)_=0;if(k0===K0)k0=0;l[o]=r(x[o],x[_],x[k0])}let U0=[],X0,c=l.concat();for(let o=0,K0=z.length;o<K0;o++){let _=z[o];X0=[];for(let k0=0,Z0=_.length,z0=Z0-1,J0=k0+1;k0<Z0;k0++,z0++,J0++){if(z0===Z0)z0=0;if(J0===Z0)J0=0;X0[k0]=r(_[k0],_[z0],_[J0])}U0.push(X0),c=c.concat(X0)}for(let o=0;o<R;o++){let K0=o/R,_=D*Math.cos(K0*Math.PI/2),k0=E*Math.sin(K0*Math.PI/2)+F;for(let Z0=0,z0=x.length;Z0<z0;Z0++){let J0=m(x[Z0],l[Z0],k0);G0(J0.x,J0.y,-_)}for(let Z0=0,z0=z.length;Z0<z0;Z0++){let J0=z[Z0];X0=U0[Z0];for(let j0=0,E0=J0.length;j0<E0;j0++){let A0=m(J0[j0],X0[j0],k0);G0(A0.x,A0.y,-_)}}}let q0=E+F;for(let o=0;o<n;o++){let K0=q?m(k[o],c[o],q0):k[o];if(!M)G0(K0.x,K0.y,0);else C.copy(I.normals[0]).multiplyScalar(K0.x),S.copy(I.binormals[0]).multiplyScalar(K0.y),A.copy(B[0]).add(C).add(S),G0(A.x,A.y,A.z)}for(let o=1;o<=W;o++)for(let K0=0;K0<n;K0++){let _=q?m(k[K0],c[K0],q0):k[K0];if(!M)G0(_.x,_.y,N/W*o);else C.copy(I.normals[o]).multiplyScalar(_.x),S.copy(I.binormals[o]).multiplyScalar(_.y),A.copy(B[o]).add(C).add(S),G0(A.x,A.y,A.z)}for(let o=R-1;o>=0;o--){let K0=o/R,_=D*Math.cos(K0*Math.PI/2),k0=E*Math.sin(K0*Math.PI/2)+F;for(let Z0=0,z0=x.length;Z0<z0;Z0++){let J0=m(x[Z0],l[Z0],k0);G0(J0.x,J0.y,N+_)}for(let Z0=0,z0=z.length;Z0<z0;Z0++){let J0=z[Z0];X0=U0[Z0];for(let j0=0,E0=J0.length;j0<E0;j0++){let A0=m(J0[j0],X0[j0],k0);if(!M)G0(A0.x,A0.y,N+_);else G0(A0.x,A0.y+B[W-1].y,B[W-1].x+_)}}}g(),$0();function g(){let o=Z.length/3;if(q){let K0=0,_=n*K0;for(let k0=0;k0<d;k0++){let Z0=b[k0];Y0(Z0[2]+_,Z0[1]+_,Z0[0]+_)}K0=W+R*2,_=n*K0;for(let k0=0;k0<d;k0++){let Z0=b[k0];Y0(Z0[0]+_,Z0[1]+_,Z0[2]+_)}}else{for(let K0=0;K0<d;K0++){let _=b[K0];Y0(_[2],_[1],_[0])}for(let K0=0;K0<d;K0++){let _=b[K0];Y0(_[0]+n*W,_[1]+n*W,_[2]+n*W)}}$.addGroup(o,Z.length/3-o,0)}function $0(){let o=Z.length/3,K0=0;F0(x,K0),K0+=x.length;for(let _=0,k0=z.length;_<k0;_++){let Z0=z[_];F0(Z0,K0),K0+=Z0.length}$.addGroup(o,Z.length/3-o,1)}function F0(o,K0){let _=o.length;while(--_>=0){let k0=_,Z0=_-1;if(Z0<0)Z0=o.length-1;for(let z0=0,J0=W+R*2;z0<J0;z0++){let j0=n*z0,E0=n*(z0+1),A0=K0+k0+j0,P=K0+Z0+j0,V=K0+Z0+E0,h=K0+k0+E0;O0(A0,P,V,h)}}}function G0(o,K0,_){U.push(o),U.push(K0),U.push(_)}function Y0(o,K0,_){y0(o),y0(K0),y0(_);let k0=Z.length/3,Z0=O.generateTopUV($,Z,k0-3,k0-2,k0-1);S0(Z0[0]),S0(Z0[1]),S0(Z0[2])}function O0(o,K0,_,k0){y0(o),y0(K0),y0(k0),y0(K0),y0(_),y0(k0);let Z0=Z.length/3,z0=O.generateSideWallUV($,Z,Z0-6,Z0-3,Z0-2,Z0-1);S0(z0[0]),S0(z0[1]),S0(z0[3]),S0(z0[1]),S0(z0[2]),S0(z0[3])}function y0(o){Z.push(U[o*3+0]),Z.push(U[o*3+1]),Z.push(U[o*3+2])}function S0(o){K.push(o.x),K.push(o.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return gU(Q,$,J)}static fromJSON(J,Q){let $=[];for(let K=0,Y=J.shapes.length;K<Y;K++){let X=Q[J.shapes[K]];$.push(X)}let Z=J.options.extrudePath;if(Z!==void 0)J.options.extrudePath=new uJ[Z.type]().fromJSON(Z);return new M9($,J.options)}}var xU={generateTopUV:function(J,Q,$,Z,K){let Y=Q[$*3],X=Q[$*3+1],U=Q[Z*3],H=Q[Z*3+1],W=Q[K*3],N=Q[K*3+1];return[new H0(Y,X),new H0(U,H),new H0(W,N)]},generateSideWallUV:function(J,Q,$,Z,K,Y){let X=Q[$*3],U=Q[$*3+1],H=Q[$*3+2],W=Q[Z*3],N=Q[Z*3+1],q=Q[Z*3+2],D=Q[K*3],E=Q[K*3+1],F=Q[K*3+2],R=Q[Y*3],G=Q[Y*3+1],O=Q[Y*3+2];if(Math.abs(U-N)<Math.abs(X-W))return[new H0(X,1-H),new H0(W,1-q),new H0(D,1-F),new H0(R,1-O)];else return[new H0(U,1-H),new H0(N,1-q),new H0(E,1-F),new H0(G,1-O)]}};function gU(J,Q,$){if($.shapes=[],Array.isArray(J))for(let Z=0,K=J.length;Z<K;Z++){let Y=J[Z];$.shapes.push(Y.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class S8 extends P8{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,Y=Q/2,X=Math.floor($),U=Math.floor(Z),H=X+1,W=U+1,N=J/X,q=Q/U,D=[],E=[],F=[],R=[];for(let G=0;G<W;G++){let O=G*q-Y;for(let B=0;B<H;B++){let M=B*N-K;E.push(M,-O,0),F.push(0,0,1),R.push(B/X),R.push(1-G/U)}}for(let G=0;G<U;G++)for(let O=0;O<X;O++){let B=O+H*G,M=O+H*(G+1),I=O+1+H*(G+1),S=O+1+H*G;D.push(B,M,S),D.push(M,I,S)}this.setIndex(D),this.setAttribute("position",new X8(E,3)),this.setAttribute("normal",new X8(F,3)),this.setAttribute("uv",new X8(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new S8(J.width,J.height,J.widthSegments,J.heightSegments)}}class NJ extends P8{constructor(J=new J9([new H0(0,0.5),new H0(-0.5,-0.5),new H0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],Z=[],K=[],Y=[],X=0,U=0;if(Array.isArray(J)===!1)H(J);else for(let W=0;W<J.length;W++)H(J[W]),this.addGroup(X,U,W),X+=U,U=0;this.setIndex($),this.setAttribute("position",new X8(Z,3)),this.setAttribute("normal",new X8(K,3)),this.setAttribute("uv",new X8(Y,2));function H(W){let N=Z.length/3,q=W.extractPoints(Q),D=q.shape,E=q.holes;if(G9.isClockWise(D)===!1)D=D.reverse();for(let R=0,G=E.length;R<G;R++){let O=E[R];if(G9.isClockWise(O)===!0)E[R]=O.reverse()}let F=G9.triangulateShape(D,E);for(let R=0,G=E.length;R<G;R++){let O=E[R];D=D.concat(O)}for(let R=0,G=D.length;R<G;R++){let O=D[R];Z.push(O.x,O.y,0),K.push(0,0,1),Y.push(O.x,O.y)}for(let R=0,G=F.length;R<G;R++){let O=F[R],B=O[0]+N,M=O[1]+N,I=O[2]+N;$.push(B,M,I),U+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return pU(Q,J)}static fromJSON(J,Q){let $=[];for(let Z=0,K=J.shapes.length;Z<K;Z++){let Y=Q[J.shapes[Z]];$.push(Y)}return new NJ($,J.curveSegments)}}function pU(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,Z=J.length;$<Z;$++){let K=J[$];Q.shapes.push(K.uuid)}else Q.shapes.push(J.uuid);return Q}class n9 extends P8{constructor(J=1,Q=0.4,$=12,Z=48,K=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:K},$=Math.floor($),Z=Math.floor(Z);let Y=[],X=[],U=[],H=[],W=new w,N=new w,q=new w;for(let D=0;D<=$;D++)for(let E=0;E<=Z;E++){let F=E/Z*K,R=D/$*Math.PI*2;N.x=(J+Q*Math.cos(R))*Math.cos(F),N.y=(J+Q*Math.cos(R))*Math.sin(F),N.z=Q*Math.sin(R),X.push(N.x,N.y,N.z),W.x=J*Math.cos(F),W.y=J*Math.sin(F),q.subVectors(N,W).normalize(),U.push(q.x,q.y,q.z),H.push(E/Z),H.push(D/$)}for(let D=1;D<=$;D++)for(let E=1;E<=Z;E++){let F=(Z+1)*D+E-1,R=(Z+1)*(D-1)+E-1,G=(Z+1)*(D-1)+E,O=(Z+1)*D+E;Y.push(F,R,O),Y.push(R,G,O)}this.setIndex(Y),this.setAttribute("position",new X8(X,3)),this.setAttribute("normal",new X8(U,3)),this.setAttribute("uv",new X8(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new n9(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class A6 extends P8{constructor(J=new z7(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),Q=64,$=1,Z=8,K=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:Z,closed:K};let Y=J.computeFrenetFrames(Q,K);this.tangents=Y.tangents,this.normals=Y.normals,this.binormals=Y.binormals;let X=new w,U=new w,H=new H0,W=new w,N=[],q=[],D=[],E=[];F(),this.setIndex(E),this.setAttribute("position",new X8(N,3)),this.setAttribute("normal",new X8(q,3)),this.setAttribute("uv",new X8(D,2));function F(){for(let B=0;B<Q;B++)R(B);R(K===!1?Q:0),O(),G()}function R(B){W=J.getPointAt(B/Q,W);let M=Y.normals[B],I=Y.binormals[B];for(let S=0;S<=Z;S++){let C=S/Z*Math.PI*2,A=Math.sin(C),y=-Math.cos(C);U.x=y*M.x+A*I.x,U.y=y*M.y+A*I.y,U.z=y*M.z+A*I.z,U.normalize(),q.push(U.x,U.y,U.z),X.x=W.x+$*U.x,X.y=W.y+$*U.y,X.z=W.z+$*U.z,N.push(X.x,X.y,X.z)}}function G(){for(let B=1;B<=Q;B++)for(let M=1;M<=Z;M++){let I=(Z+1)*(B-1)+(M-1),S=(Z+1)*B+(M-1),C=(Z+1)*B+M,A=(Z+1)*(B-1)+M;E.push(I,S,A),E.push(S,C,A)}}function O(){for(let B=0;B<=Q;B++)for(let M=0;M<=Z;M++)H.x=B/Q,H.y=M/Z,D.push(H.x,H.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new A6(new uJ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class e0 extends c9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new i0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new i0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new t8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class N$ extends c9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class q$ extends c9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function dJ(J,Q,$){if(!J||!$&&J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function mU(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class P6{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let Y;Q:{Z:if(!(J<Z)){for(let X=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===X)break;if(K=Z,Z=Q[++$],J<Z)break J}Y=Q.length;break Q}if(!(J>=K)){let X=Q[1];if(J<X)$=2,K=X;for(let U=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===U)break;if(Z=K,K=Q[--$-1],J>=K)break J}Y=$,$=0;break Q}break $}while($<Y){let X=$+Y>>>1;if(J<Q[X])Y=X;else $=X+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let Y=0;Y!==Z;++Y)Q[Y]=$[K+Y];return Q}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class D$ extends P6{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,Y=J+1,X=Z[K],U=Z[Y];if(X===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,X=2*Q-$;break;case 2402:K=Z.length-2,X=Q+Z[K]-Z[K+1];break;default:K=J,X=$}if(U===void 0)switch(this.getSettings_().endingEnd){case 2401:Y=J,U=2*$-Q;break;case 2402:Y=1,U=$+Z[1]-Z[0];break;default:Y=J-1,U=Q}let H=($-Q)*0.5,W=this.valueSize;this._weightPrev=H/(Q-X),this._weightNext=H/(U-$),this._offsetPrev=K*W,this._offsetNext=Y*W}interpolate_(J,Q,$,Z){let K=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,U=J*X,H=U-X,W=this._offsetPrev,N=this._offsetNext,q=this._weightPrev,D=this._weightNext,E=($-Q)/(Z-Q),F=E*E,R=F*E,G=-q*R+2*q*F-q*E,O=(1+q)*R+(-1.5-2*q)*F+(-0.5+q)*E+1,B=(-1-D)*R+(1.5+D)*F+0.5*E,M=D*R-D*F;for(let I=0;I!==X;++I)K[I]=G*Y[W+I]+O*Y[H+I]+B*Y[U+I]+M*Y[N+I];return K}}class E$ extends P6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,U=J*X,H=U-X,W=($-Q)/(Z-Q),N=1-W;for(let q=0;q!==X;++q)K[q]=Y[H+q]*N+Y[U+q]*W;return K}}class G$ extends P6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class Q9{constructor(J,Q,$,Z){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=dJ(Q,this.TimeBufferType),this.values=dJ($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:dJ(J.times,Array),values:dJ(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new G$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new E$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new D$(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return console.warn("THREE.KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,Y=Z-1;while(K!==Z&&$[K]<J)++K;while(Y!==-1&&$[Y]>Q)--Y;if(++Y,K!==0||Y!==Z){if(K>=Y)Y=Math.max(Y,1),K=Y-1;let X=this.getValueSize();this.times=$.slice(K,Y),this.values=this.values.slice(K*X,Y*X)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let Y=null;for(let X=0;X!==K;X++){let U=$[X];if(typeof U==="number"&&isNaN(U)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,X,U),J=!1;break}if(Y!==null&&Y>U){console.error("THREE.KeyframeTrack: Out of order keys.",this,X,U,Y),J=!1;break}Y=U}if(Z!==void 0){if(mU(Z))for(let X=0,U=Z.length;X!==U;++X){let H=Z[X];if(isNaN(H)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,X,H),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,Y=1;for(let X=1;X<K;++X){let U=!1,H=J[X],W=J[X+1];if(H!==W&&(X!==1||H!==J[0]))if(!Z){let N=X*$,q=N-$,D=N+$;for(let E=0;E!==$;++E){let F=Q[N+E];if(F!==Q[q+E]||F!==Q[D+E]){U=!0;break}}}else U=!0;if(U){if(X!==Y){J[Y]=J[X];let N=X*$,q=Y*$;for(let D=0;D!==$;++D)Q[q+D]=Q[N+D]}++Y}}if(K>0){J[Y]=J[K];for(let X=K*$,U=Y*$,H=0;H!==$;++H)Q[U+H]=Q[X+H];++Y}if(Y!==J.length)this.times=J.slice(0,Y),this.values=Q.slice(0,Y*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);return Z.createInterpolant=this.createInterpolant,Z}}Q9.prototype.TimeBufferType=Float32Array;Q9.prototype.ValueBufferType=Float32Array;Q9.prototype.DefaultInterpolation=2301;class i9 extends Q9{constructor(J,Q,$){super(J,Q,$)}}i9.prototype.ValueTypeName="bool";i9.prototype.ValueBufferType=Array;i9.prototype.DefaultInterpolation=2300;i9.prototype.InterpolantFactoryMethodLinear=void 0;i9.prototype.InterpolantFactoryMethodSmooth=void 0;class O$ extends Q9{}O$.prototype.ValueTypeName="color";class F$ extends Q9{}F$.prototype.ValueTypeName="number";class R$ extends P6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,U=($-Q)/(Z-Q),H=J*X;for(let W=H+X;H!==W;H+=4)e8.slerpFlat(K,0,Y,H-X,Y,H,U);return K}}class I7 extends Q9{InterpolantFactoryMethodLinear(J){return new R$(this.times,this.values,this.getValueSize(),J)}}I7.prototype.ValueTypeName="quaternion";I7.prototype.InterpolantFactoryMethodSmooth=void 0;class o9 extends Q9{constructor(J,Q,$){super(J,Q,$)}}o9.prototype.ValueTypeName="string";o9.prototype.ValueBufferType=Array;o9.prototype.DefaultInterpolation=2300;o9.prototype.InterpolantFactoryMethodLinear=void 0;o9.prototype.InterpolantFactoryMethodSmooth=void 0;class M$ extends Q9{}M$.prototype.ValueTypeName="vector";class k${constructor(J,Q,$){let Z=this,K=!1,Y=0,X=0,U=void 0,H=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this.itemStart=function(W){if(X++,K===!1){if(Z.onStart!==void 0)Z.onStart(W,Y,X)}K=!0},this.itemEnd=function(W){if(Y++,Z.onProgress!==void 0)Z.onProgress(W,Y,X);if(Y===X){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(W){if(Z.onError!==void 0)Z.onError(W)},this.resolveURL=function(W){if(U)return U(W);return W},this.setURLModifier=function(W){return U=W,this},this.addHandler=function(W,N){return H.push(W,N),this},this.removeHandler=function(W){let N=H.indexOf(W);if(N!==-1)H.splice(N,2);return this},this.getHandler=function(W){for(let N=0,q=H.length;N<q;N+=2){let D=H[N],E=H[N+1];if(D.global)D.lastIndex=0;if(D.test(W))return E}return null}}}var AK=new k$;class V${constructor(J){this.manager=J!==void 0?J:AK,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}V$.DEFAULT_MATERIAL_NAME="__DEFAULT";class T6 extends M8{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new i0(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class _7 extends T6{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(M8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new i0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var UQ=new N8,GZ=new w,OZ=new w;class C7{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H0(512,512),this.map=null,this.mapPass=null,this.matrix=new N8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new XJ,this._frameExtents=new H0(1,1),this._viewportCount=1,this._viewports=[new U8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,$=this.matrix;GZ.setFromMatrixPosition(J.matrixWorld),Q.position.copy(GZ),OZ.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(OZ),Q.updateMatrixWorld(),UQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(UQ),$.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),$.multiply(UQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class PK extends C7{constructor(){super(new _8(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(J){let Q=this.camera,$=h9*2*J.angle*this.focus,Z=this.mapSize.width/this.mapSize.height,K=J.distance||Q.far;if($!==Q.fov||Z!==Q.aspect||K!==Q.far)Q.fov=$,Q.aspect=Z,Q.far=K,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class qJ extends T6{constructor(J,Q,$=0,Z=Math.PI/3,K=0,Y=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(M8.DEFAULT_UP),this.updateMatrix(),this.target=new M8,this.distance=$,this.angle=Z,this.penumbra=K,this.decay=Y,this.map=null,this.shadow=new PK}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var FZ=new N8,p6=new w,XQ=new w;class TK extends C7{constructor(){super(new _8(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new H0(4,2),this._viewportCount=6,this._viewports=[new U8(2,1,1,1),new U8(0,1,1,1),new U8(3,1,1,1),new U8(1,1,1,1),new U8(3,0,1,1),new U8(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(J,Q=0){let $=this.camera,Z=this.matrix,K=J.distance||$.far;if(K!==$.far)$.far=K,$.updateProjectionMatrix();p6.setFromMatrixPosition(J.matrixWorld),$.position.copy(p6),XQ.copy($.position),XQ.add(this._cubeDirections[Q]),$.up.copy(this._cubeUps[Q]),$.lookAt(XQ),$.updateMatrixWorld(),Z.makeTranslation(-p6.x,-p6.y,-p6.z),FZ.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(FZ)}}class a9 extends T6{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new TK}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class w7 extends G7{constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,Y=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=Y,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,Y){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,Y=$+J,X=Z+Q,U=Z-Q;if(this.view!==null&&this.view.enabled){let H=(this.right-this.left)/this.view.fullWidth/this.zoom,W=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=H*this.view.offsetX,Y=K+H*this.view.width,X-=W*this.view.offsetY,U=X-W*this.view.height}this.projectionMatrix.makeOrthographic(K,Y,X,U,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class SK extends C7{constructor(){super(new w7(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class DJ extends T6{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(M8.DEFAULT_UP),this.updateMatrix(),this.target=new M8,this.shadow=new SK}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class z$ extends _8{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}var L$="\\[\\]\\.:\\/",dU=new RegExp("["+L$+"]","g"),B$="[^"+L$+"]",uU="[^"+L$.replace("\\.","")+"]",lU=/((?:WC+[\/:])*)/.source.replace("WC",B$),cU=/(WCOD+)?/.source.replace("WCOD",uU),sU=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",B$),nU=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",B$),iU=new RegExp("^"+lU+cU+sU+nU+"$"),oU=["material","materials","bones","map"];class jK{constructor(J,Q,$){let Z=$||Y8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class Y8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||Y8.parseTrackName(Q),this.node=Y8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new Y8(J,Q,$);else return new Y8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(dU,"")}static parseTrackName(J){let Q=iU.exec(J);if(Q===null)throw new Error("PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(oU.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let Y=0;Y<K.length;Y++){let X=K[Y];if(X.name===Q||X.uuid===Q)return X;let U=$(X.children);if(U)return U}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=Y8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if($){let H=Q.objectIndex;switch($){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let W=0;W<J.length;W++)if(J[W].name===H){H=W;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(H!==void 0){if(J[H]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[H]}}let Y=J[Z];if(Y===void 0){let H=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+H+"."+Z+" but it wasn't found.",J);return}let X=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)X=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)X=this.Versioning.MatrixWorldNeedsUpdate;let U=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}U=this.BindingType.ArrayElement,this.resolvedProperty=Y,this.propertyIndex=K}else if(Y.fromArray!==void 0&&Y.toArray!==void 0)U=this.BindingType.HasFromToArray,this.resolvedProperty=Y;else if(Array.isArray(Y))U=this.BindingType.EntireArray,this.resolvedProperty=Y;else this.propertyName=Z;this.getValue=this.GetterByBindingType[U],this.setValue=this.SetterByBindingTypeAndVersioning[U][X]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Y8.Composite=jK;Y8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Y8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Y8.prototype.GetterByBindingType=[Y8.prototype._getValue_direct,Y8.prototype._getValue_array,Y8.prototype._getValue_arrayElement,Y8.prototype._getValue_toArray];Y8.prototype.SetterByBindingTypeAndVersioning=[[Y8.prototype._setValue_direct,Y8.prototype._setValue_direct_setNeedsUpdate,Y8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Y8.prototype._setValue_array,Y8.prototype._setValue_array_setNeedsUpdate,Y8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Y8.prototype._setValue_arrayElement,Y8.prototype._setValue_arrayElement_setNeedsUpdate,Y8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Y8.prototype._setValue_fromArray,Y8.prototype._setValue_fromArray_setNeedsUpdate,Y8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aN=new Float32Array(1);class EJ{constructor(J=1,Q=0,$=0){return this.radius=J,this.phi=Q,this.theta=$,this}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=l0(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(l0(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class A7 extends F9{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function I$(J,Q,$,Z){let K=aU(Z);switch($){case 1021:return J*Q;case 1024:return J*Q;case 1025:return J*Q*2;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function aU(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));if(typeof window!=="undefined")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="172";function $Y(){let J=null,Q=!1,$=null,Z=null;function K(Y,X){$(Y,X),Z=J.requestAnimationFrame(K)}return{start:function(){if(Q===!0)return;if($===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){J.cancelAnimationFrame(Z),Q=!1},setAnimationLoop:function(Y){$=Y},setContext:function(Y){J=Y}}}function rU(J){let Q=new WeakMap;function $(U,H){let{array:W,usage:N}=U,q=W.byteLength,D=J.createBuffer();J.bindBuffer(H,D),J.bufferData(H,W,N),U.onUploadCallback();let E;if(W instanceof Float32Array)E=J.FLOAT;else if(W instanceof Uint16Array)if(U.isFloat16BufferAttribute)E=J.HALF_FLOAT;else E=J.UNSIGNED_SHORT;else if(W instanceof Int16Array)E=J.SHORT;else if(W instanceof Uint32Array)E=J.UNSIGNED_INT;else if(W instanceof Int32Array)E=J.INT;else if(W instanceof Int8Array)E=J.BYTE;else if(W instanceof Uint8Array)E=J.UNSIGNED_BYTE;else if(W instanceof Uint8ClampedArray)E=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+W);return{buffer:D,type:E,bytesPerElement:W.BYTES_PER_ELEMENT,version:U.version,size:q}}function Z(U,H,W){let{array:N,updateRanges:q}=H;if(J.bindBuffer(W,U),q.length===0)J.bufferSubData(W,0,N);else{q.sort((E,F)=>E.start-F.start);let D=0;for(let E=1;E<q.length;E++){let F=q[D],R=q[E];if(R.start<=F.start+F.count+1)F.count=Math.max(F.count,R.start+R.count-F.start);else++D,q[D]=R}q.length=D+1;for(let E=0,F=q.length;E<F;E++){let R=q[E];J.bufferSubData(W,R.start*N.BYTES_PER_ELEMENT,N,R.start,R.count)}H.clearUpdateRanges()}H.onUploadCallback()}function K(U){if(U.isInterleavedBufferAttribute)U=U.data;return Q.get(U)}function Y(U){if(U.isInterleavedBufferAttribute)U=U.data;let H=Q.get(U);if(H)J.deleteBuffer(H.buffer),Q.delete(U)}function X(U,H){if(U.isInterleavedBufferAttribute)U=U.data;if(U.isGLBufferAttribute){let N=Q.get(U);if(!N||N.version<U.version)Q.set(U,{buffer:U.buffer,type:U.type,bytesPerElement:U.elementSize,version:U.version});return}let W=Q.get(U);if(W===void 0)Q.set(U,$(U,H));else if(W.version<U.version){if(W.size!==U.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(W.buffer,U,H),W.version=U.version}}return{get:K,remove:Y,update:X}}var tU=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eU=`#ifdef USE_ALPHAHASH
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
#endif`,UX=`#ifdef USE_BATCHING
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
#endif`,WX=`vec3 transformed = vec3( position );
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
#endif`,DX=`#ifdef USE_BUMPMAP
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
#endif`,EX=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,GX=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zX=`#define PI 3.141592653589793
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
} // validated`,LX=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,CX=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wX=`#ifdef USE_EMISSIVEMAP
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uX=`uniform bool receiveShadow;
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
#endif`,lX=`#ifdef USE_ENVMAP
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
#endif`,JW=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,QW=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$W=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZW=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,KW=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,YW=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,UW=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,XW=`#if defined( USE_POINTS_UV )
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
#endif`,WW=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,HW=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,NW=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qW=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,DW=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,EW=`#ifdef USE_MORPHTARGETS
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
#endif`,GW=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OW=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,FW=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,RW=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MW=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kW=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,VW=`#ifdef USE_NORMALMAP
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
#endif`,zW=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,LW=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,BW=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,IW=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_W=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,CW=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wW=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,AW=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PW=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,TW=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,SW=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jW=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yW=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fW=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vW=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bW=`float getShadowMask() {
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
}`,hW=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xW=`#ifdef USE_SKINNING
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
#endif`,gW=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pW=`#ifdef USE_SKINNING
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
#endif`,mW=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dW=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uW=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lW=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cW=`#ifdef USE_TRANSMISSION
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
#endif`,sW=`#ifdef USE_TRANSMISSION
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
#endif`,nW=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iW=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oW=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aW=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rW=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tW=`uniform sampler2D t2D;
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
}`,eW=`varying vec3 vWorldDirection;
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
}`,UH=`#define DISTANCE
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
}`,WH=`uniform sampler2D tEquirect;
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
}`,DH=`uniform vec3 diffuse;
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
}`,EH=`#define LAMBERT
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
}`,GH=`#define LAMBERT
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
}`,zH=`#define STANDARD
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
}`,LH=`#define STANDARD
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
}`,CH=`uniform vec3 diffuse;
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
}`,wH=`#include <common>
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
}`,c0={alphahash_fragment:tU,alphahash_pars_fragment:eU,alphamap_fragment:JX,alphamap_pars_fragment:QX,alphatest_fragment:$X,alphatest_pars_fragment:ZX,aomap_fragment:KX,aomap_pars_fragment:YX,batching_pars_vertex:UX,batching_vertex:XX,begin_vertex:WX,beginnormal_vertex:HX,bsdfs:NX,iridescence_fragment:qX,bumpmap_pars_fragment:DX,clipping_planes_fragment:EX,clipping_planes_pars_fragment:GX,clipping_planes_pars_vertex:OX,clipping_planes_vertex:FX,color_fragment:RX,color_pars_fragment:MX,color_pars_vertex:kX,color_vertex:VX,common:zX,cube_uv_reflection_fragment:LX,defaultnormal_vertex:BX,displacementmap_pars_vertex:IX,displacementmap_vertex:_X,emissivemap_fragment:CX,emissivemap_pars_fragment:wX,colorspace_fragment:AX,colorspace_pars_fragment:PX,envmap_fragment:TX,envmap_common_pars_fragment:SX,envmap_pars_fragment:jX,envmap_pars_vertex:yX,envmap_physical_pars_fragment:lX,envmap_vertex:fX,fog_vertex:vX,fog_pars_vertex:bX,fog_fragment:hX,fog_pars_fragment:xX,gradientmap_pars_fragment:gX,lightmap_pars_fragment:pX,lights_lambert_fragment:mX,lights_lambert_pars_fragment:dX,lights_pars_begin:uX,lights_toon_fragment:cX,lights_toon_pars_fragment:sX,lights_phong_fragment:nX,lights_phong_pars_fragment:iX,lights_physical_fragment:oX,lights_physical_pars_fragment:aX,lights_fragment_begin:rX,lights_fragment_maps:tX,lights_fragment_end:eX,logdepthbuf_fragment:JW,logdepthbuf_pars_fragment:QW,logdepthbuf_pars_vertex:$W,logdepthbuf_vertex:ZW,map_fragment:KW,map_pars_fragment:YW,map_particle_fragment:UW,map_particle_pars_fragment:XW,metalnessmap_fragment:WW,metalnessmap_pars_fragment:HW,morphinstance_vertex:NW,morphcolor_vertex:qW,morphnormal_vertex:DW,morphtarget_pars_vertex:EW,morphtarget_vertex:GW,normal_fragment_begin:OW,normal_fragment_maps:FW,normal_pars_fragment:RW,normal_pars_vertex:MW,normal_vertex:kW,normalmap_pars_fragment:VW,clearcoat_normal_fragment_begin:zW,clearcoat_normal_fragment_maps:LW,clearcoat_pars_fragment:BW,iridescence_pars_fragment:IW,opaque_fragment:_W,packing:CW,premultiplied_alpha_fragment:wW,project_vertex:AW,dithering_fragment:PW,dithering_pars_fragment:TW,roughnessmap_fragment:SW,roughnessmap_pars_fragment:jW,shadowmap_pars_fragment:yW,shadowmap_pars_vertex:fW,shadowmap_vertex:vW,shadowmask_pars_fragment:bW,skinbase_vertex:hW,skinning_pars_vertex:xW,skinning_vertex:gW,skinnormal_vertex:pW,specularmap_fragment:mW,specularmap_pars_fragment:dW,tonemapping_fragment:uW,tonemapping_pars_fragment:lW,transmission_fragment:cW,transmission_pars_fragment:sW,uv_pars_fragment:nW,uv_pars_vertex:iW,uv_vertex:oW,worldpos_vertex:aW,background_vert:rW,background_frag:tW,backgroundCube_vert:eW,backgroundCube_frag:JH,cube_vert:QH,cube_frag:$H,depth_vert:ZH,depth_frag:KH,distanceRGBA_vert:YH,distanceRGBA_frag:UH,equirect_vert:XH,equirect_frag:WH,linedashed_vert:HH,linedashed_frag:NH,meshbasic_vert:qH,meshbasic_frag:DH,meshlambert_vert:EH,meshlambert_frag:GH,meshmatcap_vert:OH,meshmatcap_frag:FH,meshnormal_vert:RH,meshnormal_frag:MH,meshphong_vert:kH,meshphong_frag:VH,meshphysical_vert:zH,meshphysical_frag:LH,meshtoon_vert:BH,meshtoon_frag:IH,points_vert:_H,points_frag:CH,shadow_vert:wH,shadow_frag:AH,sprite_vert:PH,sprite_frag:TH},R0={common:{diffuse:{value:new i0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new m0},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new m0}},envmap:{envMap:{value:null},envMapRotation:{value:new m0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new m0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new m0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new m0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new m0},normalScale:{value:new H0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new m0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new m0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new m0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new m0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new i0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new i0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0},uvTransform:{value:new m0}},sprite:{diffuse:{value:new i0(16777215)},opacity:{value:1},center:{value:new H0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new m0},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0}}},U9={basic:{uniforms:T8([R0.common,R0.specularmap,R0.envmap,R0.aomap,R0.lightmap,R0.fog]),vertexShader:c0.meshbasic_vert,fragmentShader:c0.meshbasic_frag},lambert:{uniforms:T8([R0.common,R0.specularmap,R0.envmap,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.fog,R0.lights,{emissive:{value:new i0(0)}}]),vertexShader:c0.meshlambert_vert,fragmentShader:c0.meshlambert_frag},phong:{uniforms:T8([R0.common,R0.specularmap,R0.envmap,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.fog,R0.lights,{emissive:{value:new i0(0)},specular:{value:new i0(1118481)},shininess:{value:30}}]),vertexShader:c0.meshphong_vert,fragmentShader:c0.meshphong_frag},standard:{uniforms:T8([R0.common,R0.envmap,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.roughnessmap,R0.metalnessmap,R0.fog,R0.lights,{emissive:{value:new i0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag},toon:{uniforms:T8([R0.common,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.gradientmap,R0.fog,R0.lights,{emissive:{value:new i0(0)}}]),vertexShader:c0.meshtoon_vert,fragmentShader:c0.meshtoon_frag},matcap:{uniforms:T8([R0.common,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.fog,{matcap:{value:null}}]),vertexShader:c0.meshmatcap_vert,fragmentShader:c0.meshmatcap_frag},points:{uniforms:T8([R0.points,R0.fog]),vertexShader:c0.points_vert,fragmentShader:c0.points_frag},dashed:{uniforms:T8([R0.common,R0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:c0.linedashed_vert,fragmentShader:c0.linedashed_frag},depth:{uniforms:T8([R0.common,R0.displacementmap]),vertexShader:c0.depth_vert,fragmentShader:c0.depth_frag},normal:{uniforms:T8([R0.common,R0.bumpmap,R0.normalmap,R0.displacementmap,{opacity:{value:1}}]),vertexShader:c0.meshnormal_vert,fragmentShader:c0.meshnormal_frag},sprite:{uniforms:T8([R0.sprite,R0.fog]),vertexShader:c0.sprite_vert,fragmentShader:c0.sprite_frag},background:{uniforms:{uvTransform:{value:new m0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:c0.background_vert,fragmentShader:c0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new m0}},vertexShader:c0.backgroundCube_vert,fragmentShader:c0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:c0.cube_vert,fragmentShader:c0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:c0.equirect_vert,fragmentShader:c0.equirect_frag},distanceRGBA:{uniforms:T8([R0.common,R0.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:c0.distanceRGBA_vert,fragmentShader:c0.distanceRGBA_frag},shadow:{uniforms:T8([R0.lights,R0.fog,{color:{value:new i0(0)},opacity:{value:1}}]),vertexShader:c0.shadow_vert,fragmentShader:c0.shadow_frag}};U9.physical={uniforms:T8([U9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new m0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new m0},clearcoatNormalScale:{value:new H0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new m0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new m0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new m0},sheen:{value:0},sheenColor:{value:new i0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new m0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new m0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new m0},transmissionSamplerSize:{value:new H0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new m0},attenuationDistance:{value:0},attenuationColor:{value:new i0(0)},specularColor:{value:new i0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new m0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new m0},anisotropyVector:{value:new H0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new m0}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag};var P7={r:0,b:0,g:0},r9=new t8,SH=new N8;function jH(J,Q,$,Z,K,Y,X){let U=new i0(0),H=Y===!0?0:1,W,N,q=null,D=0,E=null;function F(M){let I=M.isScene===!0?M.background:null;if(I&&I.isTexture)I=(M.backgroundBlurriness>0?$:Q).get(I);return I}function R(M){let I=!1,S=F(M);if(S===null)O(U,H);else if(S&&S.isColor)O(S,1),I=!0;let C=J.xr.getEnvironmentBlendMode();if(C==="additive")Z.buffers.color.setClear(0,0,0,1,X);else if(C==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,X);if(J.autoClear||I)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function G(M,I){let S=F(I);if(S&&(S.isCubeTexture||S.mapping===r6)){if(N===void 0)N=new s(new w0(1,1,1),new Y9({name:"BackgroundCubeMaterial",uniforms:s9(U9.backgroundCube.uniforms),vertexShader:U9.backgroundCube.vertexShader,fragmentShader:U9.backgroundCube.fragmentShader,side:f8,depthTest:!1,depthWrite:!1,fog:!1})),N.geometry.deleteAttribute("normal"),N.geometry.deleteAttribute("uv"),N.onBeforeRender=function(C,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(N.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(N);if(r9.copy(I.backgroundRotation),r9.x*=-1,r9.y*=-1,r9.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1)r9.y*=-1,r9.z*=-1;if(N.material.uniforms.envMap.value=S,N.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,N.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,N.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,N.material.uniforms.backgroundRotation.value.setFromMatrix4(SH.makeRotationFromEuler(r9)),N.material.toneMapped=t0.getTransfer(S.colorSpace)!==H8,q!==S||D!==S.version||E!==J.toneMapping)N.material.needsUpdate=!0,q=S,D=S.version,E=J.toneMapping;N.layers.enableAll(),M.unshift(N,N.geometry,N.material,0,0,null)}else if(S&&S.isTexture){if(W===void 0)W=new s(new S8(2,2),new Y9({name:"BackgroundMaterial",uniforms:s9(U9.background.uniforms),vertexShader:U9.background.vertexShader,fragmentShader:U9.background.fragmentShader,side:R6,depthTest:!1,depthWrite:!1,fog:!1})),W.geometry.deleteAttribute("normal"),Object.defineProperty(W.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(W);if(W.material.uniforms.t2D.value=S,W.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,W.material.toneMapped=t0.getTransfer(S.colorSpace)!==H8,S.matrixAutoUpdate===!0)S.updateMatrix();if(W.material.uniforms.uvTransform.value.copy(S.matrix),q!==S||D!==S.version||E!==J.toneMapping)W.material.needsUpdate=!0,q=S,D=S.version,E=J.toneMapping;W.layers.enableAll(),M.unshift(W,W.geometry,W.material,0,0,null)}}function O(M,I){M.getRGB(P7,$$(J)),Z.buffers.color.setClear(P7.r,P7.g,P7.b,I,X)}function B(){if(N!==void 0)N.geometry.dispose(),N.material.dispose();if(W!==void 0)W.geometry.dispose(),W.material.dispose()}return{getClearColor:function(){return U},setClearColor:function(M,I=1){U.set(M),H=I,O(U,H)},getClearAlpha:function(){return H},setClearAlpha:function(M){H=M,O(U,H)},render:R,addToRenderList:G,dispose:B}}function yH(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=D(null),Y=K,X=!1;function U(z,T,b,x,m){let n=!1,d=q(x,b,T);if(Y!==d)Y=d,W(Y.object);if(n=E(z,x,b,m),n)F(z,x,b,m);if(m!==null)Q.update(m,J.ELEMENT_ARRAY_BUFFER);if(n||X){if(X=!1,I(z,T,b,x),m!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(m).buffer)}}function H(){return J.createVertexArray()}function W(z){return J.bindVertexArray(z)}function N(z){return J.deleteVertexArray(z)}function q(z,T,b){let x=b.wireframe===!0,m=Z[z.id];if(m===void 0)m={},Z[z.id]=m;let n=m[T.id];if(n===void 0)n={},m[T.id]=n;let d=n[x];if(d===void 0)d=D(H()),n[x]=d;return d}function D(z){let T=[],b=[],x=[];for(let m=0;m<$;m++)T[m]=0,b[m]=0,x[m]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:b,attributeDivisors:x,object:z,attributes:{},index:null}}function E(z,T,b,x){let m=Y.attributes,n=T.attributes,d=0,r=b.getAttributes();for(let l in r)if(r[l].location>=0){let X0=m[l],c=n[l];if(c===void 0){if(l==="instanceMatrix"&&z.instanceMatrix)c=z.instanceMatrix;if(l==="instanceColor"&&z.instanceColor)c=z.instanceColor}if(X0===void 0)return!0;if(X0.attribute!==c)return!0;if(c&&X0.data!==c.data)return!0;d++}if(Y.attributesNum!==d)return!0;if(Y.index!==x)return!0;return!1}function F(z,T,b,x){let m={},n=T.attributes,d=0,r=b.getAttributes();for(let l in r)if(r[l].location>=0){let X0=n[l];if(X0===void 0){if(l==="instanceMatrix"&&z.instanceMatrix)X0=z.instanceMatrix;if(l==="instanceColor"&&z.instanceColor)X0=z.instanceColor}let c={};if(c.attribute=X0,X0&&X0.data)c.data=X0.data;m[l]=c,d++}Y.attributes=m,Y.attributesNum=d,Y.index=x}function R(){let z=Y.newAttributes;for(let T=0,b=z.length;T<b;T++)z[T]=0}function G(z){O(z,0)}function O(z,T){let{newAttributes:b,enabledAttributes:x,attributeDivisors:m}=Y;if(b[z]=1,x[z]===0)J.enableVertexAttribArray(z),x[z]=1;if(m[z]!==T)J.vertexAttribDivisor(z,T),m[z]=T}function B(){let{newAttributes:z,enabledAttributes:T}=Y;for(let b=0,x=T.length;b<x;b++)if(T[b]!==z[b])J.disableVertexAttribArray(b),T[b]=0}function M(z,T,b,x,m,n,d){if(d===!0)J.vertexAttribIPointer(z,T,b,m,n);else J.vertexAttribPointer(z,T,b,x,m,n)}function I(z,T,b,x){R();let m=x.attributes,n=b.getAttributes(),d=T.defaultAttributeValues;for(let r in n){let l=n[r];if(l.location>=0){let U0=m[r];if(U0===void 0){if(r==="instanceMatrix"&&z.instanceMatrix)U0=z.instanceMatrix;if(r==="instanceColor"&&z.instanceColor)U0=z.instanceColor}if(U0!==void 0){let{normalized:X0,itemSize:c}=U0,q0=Q.get(U0);if(q0===void 0)continue;let{buffer:g,type:$0,bytesPerElement:F0}=q0,G0=$0===J.INT||$0===J.UNSIGNED_INT||U0.gpuType===OQ;if(U0.isInterleavedBufferAttribute){let Y0=U0.data,O0=Y0.stride,y0=U0.offset;if(Y0.isInstancedInterleavedBuffer){for(let S0=0;S0<l.locationSize;S0++)O(l.location+S0,Y0.meshPerAttribute);if(z.isInstancedMesh!==!0&&x._maxInstanceCount===void 0)x._maxInstanceCount=Y0.meshPerAttribute*Y0.count}else for(let S0=0;S0<l.locationSize;S0++)G(l.location+S0);J.bindBuffer(J.ARRAY_BUFFER,g);for(let S0=0;S0<l.locationSize;S0++)M(l.location+S0,c/l.locationSize,$0,X0,O0*F0,(y0+c/l.locationSize*S0)*F0,G0)}else{if(U0.isInstancedBufferAttribute){for(let Y0=0;Y0<l.locationSize;Y0++)O(l.location+Y0,U0.meshPerAttribute);if(z.isInstancedMesh!==!0&&x._maxInstanceCount===void 0)x._maxInstanceCount=U0.meshPerAttribute*U0.count}else for(let Y0=0;Y0<l.locationSize;Y0++)G(l.location+Y0);J.bindBuffer(J.ARRAY_BUFFER,g);for(let Y0=0;Y0<l.locationSize;Y0++)M(l.location+Y0,c/l.locationSize,$0,X0,c*F0,c/l.locationSize*Y0*F0,G0)}}else if(d!==void 0){let X0=d[r];if(X0!==void 0)switch(X0.length){case 2:J.vertexAttrib2fv(l.location,X0);break;case 3:J.vertexAttrib3fv(l.location,X0);break;case 4:J.vertexAttrib4fv(l.location,X0);break;default:J.vertexAttrib1fv(l.location,X0)}}}}B()}function S(){y();for(let z in Z){let T=Z[z];for(let b in T){let x=T[b];for(let m in x)N(x[m].object),delete x[m];delete T[b]}delete Z[z]}}function C(z){if(Z[z.id]===void 0)return;let T=Z[z.id];for(let b in T){let x=T[b];for(let m in x)N(x[m].object),delete x[m];delete T[b]}delete Z[z.id]}function A(z){for(let T in Z){let b=Z[T];if(b[z.id]===void 0)continue;let x=b[z.id];for(let m in x)N(x[m].object),delete x[m];delete b[z.id]}}function y(){if(k(),X=!0,Y===K)return;Y=K,W(Y.object)}function k(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:U,reset:y,resetDefaultState:k,dispose:S,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:R,enableAttribute:G,disableUnusedAttributes:B}}function fH(J,Q,$){let Z;function K(W){Z=W}function Y(W,N){J.drawArrays(Z,W,N),$.update(N,Z,1)}function X(W,N,q){if(q===0)return;J.drawArraysInstanced(Z,W,N,q),$.update(N,Z,q)}function U(W,N,q){if(q===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,W,0,N,0,q);let E=0;for(let F=0;F<q;F++)E+=N[F];$.update(E,Z,1)}function H(W,N,q,D){if(q===0)return;let E=Q.get("WEBGL_multi_draw");if(E===null)for(let F=0;F<W.length;F++)X(W[F],N[F],D[F]);else{E.multiDrawArraysInstancedWEBGL(Z,W,0,N,0,D,0,q);let F=0;for(let R=0;R<q;R++)F+=N[R]*D[R];$.update(F,Z,1)}}this.setMode=K,this.render=Y,this.renderInstances=X,this.renderMultiDraw=U,this.renderMultiDrawInstances=H}function vH(J,Q,$,Z){let K;function Y(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let A=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function X(A){if(A!==K9&&Z.convert(A)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function U(A){let y=A===QJ&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(A!==P9&&Z.convert(A)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==T9&&!y)return!1;return!0}function H(A){if(A==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";A="mediump"}if(A==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let W=$.precision!==void 0?$.precision:"highp",N=H(W);if(N!==W)console.warn("THREE.WebGLRenderer:",W,"not supported, using",N,"instead."),W=N;let q=$.logarithmicDepthBuffer===!0,D=$.reverseDepthBuffer===!0&&Q.has("EXT_clip_control"),E=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),F=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_TEXTURE_SIZE),G=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),O=J.getParameter(J.MAX_VERTEX_ATTRIBS),B=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),M=J.getParameter(J.MAX_VARYING_VECTORS),I=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),S=F>0,C=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Y,getMaxPrecision:H,textureFormatReadable:X,textureTypeReadable:U,precision:W,logarithmicDepthBuffer:q,reverseDepthBuffer:D,maxTextures:E,maxVertexTextures:F,maxTextureSize:R,maxCubemapSize:G,maxAttributes:O,maxVertexUniforms:B,maxVaryings:M,maxFragmentUniforms:I,vertexTextures:S,maxSamples:C}}function bH(J){let Q=this,$=null,Z=0,K=!1,Y=!1,X=new r8,U=new m0,H={value:null,needsUpdate:!1};this.uniform=H,this.numPlanes=0,this.numIntersection=0,this.init=function(q,D){let E=q.length!==0||D||Z!==0||K;return K=D,Z=q.length,E},this.beginShadows=function(){Y=!0,N(null)},this.endShadows=function(){Y=!1},this.setGlobalState=function(q,D){$=N(q,D,0)},this.setState=function(q,D,E){let{clippingPlanes:F,clipIntersection:R,clipShadows:G}=q,O=J.get(q);if(!K||F===null||F.length===0||Y&&!G)if(Y)N(null);else W();else{let B=Y?0:Z,M=B*4,I=O.clippingState||null;H.value=I,I=N(F,D,M,E);for(let S=0;S!==M;++S)I[S]=$[S];O.clippingState=I,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=B}};function W(){if(H.value!==$)H.value=$,H.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function N(q,D,E,F){let R=q!==null?q.length:0,G=null;if(R!==0){if(G=H.value,F!==!0||G===null){let O=E+R*4,B=D.matrixWorldInverse;if(U.getNormalMatrix(B),G===null||G.length<O)G=new Float32Array(O);for(let M=0,I=E;M!==R;++M,I+=4)X.copy(q[M]).applyMatrix4(B,U),X.normal.toArray(G,I),G[I+3]=X.constant}H.value=G,H.needsUpdate=!0}return Q.numPlanes=R,Q.numIntersection=0,G}}function hH(J){let Q=new WeakMap;function $(X,U){if(U===J7)X.mapping=k6;else if(U===Q7)X.mapping=g9;return X}function Z(X){if(X&&X.isTexture){let U=X.mapping;if(U===J7||U===Q7)if(Q.has(X)){let H=Q.get(X).texture;return $(H,X.mapping)}else{let H=X.image;if(H&&H.height>0){let W=new K$(H.height);return W.fromEquirectangularTexture(J,X),Q.set(X,W),X.addEventListener("dispose",K),$(W.texture,X.mapping)}else return null}}return X}function K(X){let U=X.target;U.removeEventListener("dispose",K);let H=Q.get(U);if(H!==void 0)Q.delete(U),H.dispose()}function Y(){Q=new WeakMap}return{get:Z,dispose:Y}}var j6=4,yK=[0.125,0.215,0.35,0.446,0.526,0.582],J6=20,_$=new w7,fK=new i0,C$=null,w$=0,A$=0,P$=!1,e9=(1+Math.sqrt(5))/2,S6=1/e9,vK=[new w(-e9,S6,0),new w(e9,S6,0),new w(-S6,0,e9),new w(S6,0,e9),new w(0,e9,-S6),new w(0,e9,S6),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)];class FJ{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,$=0.1,Z=100){C$=this._renderer.getRenderTarget(),w$=this._renderer.getActiveCubeFace(),A$=this._renderer.getActiveMipmapLevel(),P$=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let K=this._allocateTargets();if(K.depthBuffer=!0,this._sceneToCubeUV(J,$,Z,K),Q>0)this._blur(K,0,0,Q);return this._applyPMREM(K),this._cleanup(K),K}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=xK(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=hK(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(C$,w$,A$),this._renderer.xr.enabled=P$,J.scissorTest=!1,T7(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===k6||J.mapping===g9)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);C$=this._renderer.getRenderTarget(),w$=this._renderer.getActiveCubeFace(),A$=this._renderer.getActiveMipmapLevel(),P$=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:p9,minFilter:p9,generateMipmaps:!1,type:QJ,format:K9,colorSpace:ZJ,depthBuffer:!1},Z=bK(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=bK(J,Q,$);let{_lodMax:K}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xH(K)),this._blurMaterial=gH(K,J,Q)}return Z}_compileMaterial(J){let Q=new s(this._lodPlanes[0],J);this._renderer.compile(Q,_$)}_sceneToCubeUV(J,Q,$,Z){let X=new _8(90,1,Q,$),U=[1,-1,1,1,1,1],H=[1,1,1,-1,-1,-1],W=this._renderer,N=W.autoClear,q=W.toneMapping;W.getClearColor(fK),W.toneMapping=O9,W.autoClear=!1;let D=new _6({name:"PMREM.Background",side:f8,depthWrite:!1,depthTest:!1}),E=new s(new w0,D),F=!1,R=J.background;if(R){if(R.isColor)D.color.copy(R),J.background=null,F=!0}else D.color.copy(fK),F=!0;for(let G=0;G<6;G++){let O=G%3;if(O===0)X.up.set(0,U[G],0),X.lookAt(H[G],0,0);else if(O===1)X.up.set(0,0,U[G]),X.lookAt(0,H[G],0);else X.up.set(0,U[G],0),X.lookAt(0,0,H[G]);let B=this._cubeSize;if(T7(Z,O*B,G>2?B:0,B,B),W.setRenderTarget(Z),F)W.render(E,X);W.render(J,X)}E.geometry.dispose(),E.material.dispose(),W.toneMapping=q,W.autoClear=N,J.background=R}_textureToCubeUV(J,Q){let $=this._renderer,Z=J.mapping===k6||J.mapping===g9;if(Z){if(this._cubemapMaterial===null)this._cubemapMaterial=xK();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=hK();let K=Z?this._cubemapMaterial:this._equirectMaterial,Y=new s(this._lodPlanes[0],K),X=K.uniforms;X.envMap.value=J;let U=this._cubeSize;T7(Q,0,0,3*U,2*U),$.setRenderTarget(Q),$.render(Y,_$)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let Z=this._lodPlanes.length;for(let K=1;K<Z;K++){let Y=Math.sqrt(this._sigmas[K]*this._sigmas[K]-this._sigmas[K-1]*this._sigmas[K-1]),X=vK[(Z-K-1)%vK.length];this._blur(J,K-1,K,Y,X)}Q.autoClear=$}_blur(J,Q,$,Z,K){let Y=this._pingPongRenderTarget;this._halfBlur(J,Y,Q,$,Z,"latitudinal",K),this._halfBlur(Y,J,$,$,Z,"longitudinal",K)}_halfBlur(J,Q,$,Z,K,Y,X){let U=this._renderer,H=this._blurMaterial;if(Y!=="latitudinal"&&Y!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let W=3,N=new s(this._lodPlanes[Z],H),q=H.uniforms,D=this._sizeLods[$]-1,E=isFinite(K)?Math.PI/(2*D):2*Math.PI/(2*J6-1),F=K/E,R=isFinite(K)?1+Math.floor(W*F):J6;if(R>J6)console.warn(`sigmaRadians, ${K}, is too large and will clip, as it requested ${R} samples when the maximum is set to ${J6}`);let G=[],O=0;for(let C=0;C<J6;++C){let A=C/F,y=Math.exp(-A*A/2);if(G.push(y),C===0)O+=y;else if(C<R)O+=2*y}for(let C=0;C<G.length;C++)G[C]=G[C]/O;if(q.envMap.value=J.texture,q.samples.value=R,q.weights.value=G,q.latitudinal.value=Y==="latitudinal",X)q.poleAxis.value=X;let{_lodMax:B}=this;q.dTheta.value=E,q.mipInt.value=B-$;let M=this._sizeLods[Z],I=3*M*(Z>B-j6?Z-B+j6:0),S=4*(this._cubeSize-M);T7(Q,I,S,3*M,2*M),U.setRenderTarget(Q),U.render(N,_$)}}function xH(J){let Q=[],$=[],Z=[],K=J,Y=J-j6+1+yK.length;for(let X=0;X<Y;X++){let U=Math.pow(2,K);$.push(U);let H=1/U;if(X>J-j6)H=yK[X-J+j6-1];else if(X===0)H=0;Z.push(H);let W=1/(U-2),N=-W,q=1+W,D=[N,N,q,N,q,q,N,N,q,q,N,q],E=6,F=6,R=3,G=2,O=1,B=new Float32Array(R*F*E),M=new Float32Array(G*F*E),I=new Float32Array(O*F*E);for(let C=0;C<E;C++){let A=C%3*2/3-1,y=C>2?0:-1,k=[A,y,0,A+0.6666666666666666,y,0,A+0.6666666666666666,y+1,0,A,y,0,A+0.6666666666666666,y+1,0,A,y+1,0];B.set(k,R*F*C),M.set(D,G*F*C);let z=[C,C,C,C,C,C];I.set(z,O*F*C)}let S=new P8;if(S.setAttribute("position",new c8(B,R)),S.setAttribute("uv",new c8(M,G)),S.setAttribute("faceIndex",new c8(I,O)),Q.push(S),K>j6)K--}return{lodPlanes:Q,sizeLods:$,sigmas:Z}}function bK(J,Q,$){let Z=new R9(J,Q,$);return Z.texture.mapping=r6,Z.texture.name="PMREM.cubeUv",Z.scissorTest=!0,Z}function T7(J,Q,$,Z,K){J.viewport.set(Q,$,Z,K),J.scissor.set(Q,$,Z,K)}function gH(J,Q,$){let Z=new Float32Array(J6),K=new w(0,1,0);return new Y9({name:"SphericalGaussianBlur",defines:{n:J6,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Z},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:K}},vertexShader:j$(),fragmentShader:`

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
		`,blending:A9,depthTest:!1,depthWrite:!1})}function hK(){return new Y9({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:j$(),fragmentShader:`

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
		`,blending:A9,depthTest:!1,depthWrite:!1})}function xK(){return new Y9({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:j$(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:A9,depthTest:!1,depthWrite:!1})}function j$(){return`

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
	`}function pH(J){let Q=new WeakMap,$=null;function Z(U){if(U&&U.isTexture){let H=U.mapping,W=H===J7||H===Q7,N=H===k6||H===g9;if(W||N){let q=Q.get(U),D=q!==void 0?q.texture.pmremVersion:0;if(U.isRenderTargetTexture&&U.pmremVersion!==D){if($===null)$=new FJ(J);return q=W?$.fromEquirectangular(U,q):$.fromCubemap(U,q),q.texture.pmremVersion=U.pmremVersion,Q.set(U,q),q.texture}else if(q!==void 0)return q.texture;else{let E=U.image;if(W&&E&&E.height>0||N&&E&&K(E)){if($===null)$=new FJ(J);return q=W?$.fromEquirectangular(U):$.fromCubemap(U),q.texture.pmremVersion=U.pmremVersion,Q.set(U,q),U.addEventListener("dispose",Y),q.texture}else return null}}}return U}function K(U){let H=0,W=6;for(let N=0;N<W;N++)if(U[N]!==void 0)H++;return H===W}function Y(U){let H=U.target;H.removeEventListener("dispose",Y);let W=Q.get(H);if(W!==void 0)Q.delete(H),W.dispose()}function X(){if(Q=new WeakMap,$!==null)$.dispose(),$=null}return{get:Z,dispose:X}}function mH(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K;switch(Z){case"WEBGL_depth_texture":K=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":K=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":K=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":K=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:K=J.getExtension(Z)}return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)u9("THREE.WebGLRenderer: "+Z+" extension not supported.");return K}}}function dH(J,Q,$,Z){let K={},Y=new WeakMap;function X(q){let D=q.target;if(D.index!==null)Q.remove(D.index);for(let F in D.attributes)Q.remove(D.attributes[F]);D.removeEventListener("dispose",X),delete K[D.id];let E=Y.get(D);if(E)Q.remove(E),Y.delete(D);if(Z.releaseStatesOfGeometry(D),D.isInstancedBufferGeometry===!0)delete D._maxInstanceCount;$.memory.geometries--}function U(q,D){if(K[D.id]===!0)return D;return D.addEventListener("dispose",X),K[D.id]=!0,$.memory.geometries++,D}function H(q){let D=q.attributes;for(let E in D)Q.update(D[E],J.ARRAY_BUFFER)}function W(q){let D=[],E=q.index,F=q.attributes.position,R=0;if(E!==null){let B=E.array;R=E.version;for(let M=0,I=B.length;M<I;M+=3){let S=B[M+0],C=B[M+1],A=B[M+2];D.push(S,C,C,A,A,S)}}else if(F!==void 0){let B=F.array;R=F.version;for(let M=0,I=B.length/3-1;M<I;M+=3){let S=M+0,C=M+1,A=M+2;D.push(S,C,C,A,A,S)}}else return;let G=new((tQ(D))?E7:D7)(D,1);G.version=R;let O=Y.get(q);if(O)Q.remove(O);Y.set(q,G)}function N(q){let D=Y.get(q);if(D){let E=q.index;if(E!==null){if(D.version<E.version)W(q)}}else W(q);return Y.get(q)}return{get:U,update:H,getWireframeAttribute:N}}function uH(J,Q,$){let Z;function K(D){Z=D}let Y,X;function U(D){Y=D.type,X=D.bytesPerElement}function H(D,E){J.drawElements(Z,E,Y,D*X),$.update(E,Z,1)}function W(D,E,F){if(F===0)return;J.drawElementsInstanced(Z,E,Y,D*X,F),$.update(E,Z,F)}function N(D,E,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,E,0,Y,D,0,F);let G=0;for(let O=0;O<F;O++)G+=E[O];$.update(G,Z,1)}function q(D,E,F,R){if(F===0)return;let G=Q.get("WEBGL_multi_draw");if(G===null)for(let O=0;O<D.length;O++)W(D[O]/X,E[O],R[O]);else{G.multiDrawElementsInstancedWEBGL(Z,E,0,Y,D,0,R,0,F);let O=0;for(let B=0;B<F;B++)O+=E[B]*R[B];$.update(O,Z,1)}}this.setMode=K,this.setIndex=U,this.render=H,this.renderInstances=W,this.renderMultiDraw=N,this.renderMultiDrawInstances=q}function lH(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(Y,X,U){switch($.calls++,X){case J.TRIANGLES:$.triangles+=U*(Y/3);break;case J.LINES:$.lines+=U*(Y/2);break;case J.LINE_STRIP:$.lines+=U*(Y-1);break;case J.LINE_LOOP:$.lines+=U*Y;break;case J.POINTS:$.points+=U*Y;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",X);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function cH(J,Q,$){let Z=new WeakMap,K=new U8;function Y(X,U,H){let W=X.morphTargetInfluences,N=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,q=N!==void 0?N.length:0,D=Z.get(U);if(D===void 0||D.count!==q){let k=function(){A.dispose(),Z.delete(U),U.removeEventListener("dispose",k)};if(D!==void 0)D.texture.dispose();let E=U.morphAttributes.position!==void 0,F=U.morphAttributes.normal!==void 0,R=U.morphAttributes.color!==void 0,G=U.morphAttributes.position||[],O=U.morphAttributes.normal||[],B=U.morphAttributes.color||[],M=0;if(E===!0)M=1;if(F===!0)M=2;if(R===!0)M=3;let I=U.attributes.position.count*M,S=1;if(I>Q.maxTextureSize)S=Math.ceil(I/Q.maxTextureSize),I=Q.maxTextureSize;let C=new Float32Array(I*S*4*q),A=new N7(C,I,S,q);A.type=T9,A.needsUpdate=!0;let y=M*4;for(let z=0;z<q;z++){let T=G[z],b=O[z],x=B[z],m=I*S*4*z;for(let n=0;n<T.count;n++){let d=n*y;if(E===!0)K.fromBufferAttribute(T,n),C[m+d+0]=K.x,C[m+d+1]=K.y,C[m+d+2]=K.z,C[m+d+3]=0;if(F===!0)K.fromBufferAttribute(b,n),C[m+d+4]=K.x,C[m+d+5]=K.y,C[m+d+6]=K.z,C[m+d+7]=0;if(R===!0)K.fromBufferAttribute(x,n),C[m+d+8]=K.x,C[m+d+9]=K.y,C[m+d+10]=K.z,C[m+d+11]=x.itemSize===4?K.w:1}}D={count:q,texture:A,size:new H0(I,S)},Z.set(U,D),U.addEventListener("dispose",k)}if(X.isInstancedMesh===!0&&X.morphTexture!==null)H.getUniforms().setValue(J,"morphTexture",X.morphTexture,$);else{let E=0;for(let R=0;R<W.length;R++)E+=W[R];let F=U.morphTargetsRelative?1:1-E;H.getUniforms().setValue(J,"morphTargetBaseInfluence",F),H.getUniforms().setValue(J,"morphTargetInfluences",W)}H.getUniforms().setValue(J,"morphTargetsTexture",D.texture,$),H.getUniforms().setValue(J,"morphTargetsTextureSize",D.size)}return{update:Y}}function sH(J,Q,$,Z){let K=new WeakMap;function Y(H){let W=Z.render.frame,N=H.geometry,q=Q.get(H,N);if(K.get(q)!==W)Q.update(q),K.set(q,W);if(H.isInstancedMesh){if(H.hasEventListener("dispose",U)===!1)H.addEventListener("dispose",U);if(K.get(H)!==W){if($.update(H.instanceMatrix,J.ARRAY_BUFFER),H.instanceColor!==null)$.update(H.instanceColor,J.ARRAY_BUFFER);K.set(H,W)}}if(H.isSkinnedMesh){let D=H.skeleton;if(K.get(D)!==W)D.update(),K.set(D,W)}return q}function X(){K=new WeakMap}function U(H){let W=H.target;if(W.removeEventListener("dispose",U),$.remove(W.instanceMatrix),W.instanceColor!==null)$.remove(W.instanceColor)}return{update:Y,dispose:X}}var ZY=new A8,gK=new R7(1,1),KY=new N7,YY=new Q$,UY=new O7,pK=[],mK=[],dK=new Float32Array(16),uK=new Float32Array(9),lK=new Float32Array(4);function y6(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,Y=pK[K];if(Y===void 0)Y=new Float32Array(K),pK[K]=Y;if(Q!==0){Z.toArray(Y,0);for(let X=1,U=0;X!==Q;++X)U+=$,J[X].toArray(Y,U)}return Y}function k8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function V8(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function y7(J,Q){let $=mK[Q];if($===void 0)$=new Int32Array(Q),mK[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function nH(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function iH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(k8($,Q))return;J.uniform2fv(this.addr,Q),V8($,Q)}}function oH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(k8($,Q))return;J.uniform3fv(this.addr,Q),V8($,Q)}}function aH(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(k8($,Q))return;J.uniform4fv(this.addr,Q),V8($,Q)}}function rH(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(k8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),V8($,Q)}else{if(k8($,Z))return;lK.set(Z),J.uniformMatrix2fv(this.addr,!1,lK),V8($,Z)}}function tH(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(k8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),V8($,Q)}else{if(k8($,Z))return;uK.set(Z),J.uniformMatrix3fv(this.addr,!1,uK),V8($,Z)}}function eH(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(k8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),V8($,Q)}else{if(k8($,Z))return;dK.set(Z),J.uniformMatrix4fv(this.addr,!1,dK),V8($,Z)}}function J1(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function Q1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(k8($,Q))return;J.uniform2iv(this.addr,Q),V8($,Q)}}function $1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(k8($,Q))return;J.uniform3iv(this.addr,Q),V8($,Q)}}function Z1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(k8($,Q))return;J.uniform4iv(this.addr,Q),V8($,Q)}}function K1(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function Y1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(k8($,Q))return;J.uniform2uiv(this.addr,Q),V8($,Q)}}function U1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(k8($,Q))return;J.uniform3uiv(this.addr,Q),V8($,Q)}}function X1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(k8($,Q))return;J.uniform4uiv(this.addr,Q),V8($,Q)}}function W1(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let Y;if(this.type===J.SAMPLER_2D_SHADOW)gK.compareFunction=iQ,Y=gK;else Y=ZY;$.setTexture2D(Q||Y,K)}function H1(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||YY,K)}function N1(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTextureCube(Q||UY,K)}function q1(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||KY,K)}function D1(J){switch(J){case 5126:return nH;case 35664:return iH;case 35665:return oH;case 35666:return aH;case 35674:return rH;case 35675:return tH;case 35676:return eH;case 5124:case 35670:return J1;case 35667:case 35671:return Q1;case 35668:case 35672:return $1;case 35669:case 35673:return Z1;case 5125:return K1;case 36294:return Y1;case 36295:return U1;case 36296:return X1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return q1}}function E1(J,Q){J.uniform1fv(this.addr,Q)}function G1(J,Q){let $=y6(Q,this.size,2);J.uniform2fv(this.addr,$)}function O1(J,Q){let $=y6(Q,this.size,3);J.uniform3fv(this.addr,$)}function F1(J,Q){let $=y6(Q,this.size,4);J.uniform4fv(this.addr,$)}function R1(J,Q){let $=y6(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function M1(J,Q){let $=y6(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function k1(J,Q){let $=y6(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function V1(J,Q){J.uniform1iv(this.addr,Q)}function z1(J,Q){J.uniform2iv(this.addr,Q)}function L1(J,Q){J.uniform3iv(this.addr,Q)}function B1(J,Q){J.uniform4iv(this.addr,Q)}function I1(J,Q){J.uniform1uiv(this.addr,Q)}function _1(J,Q){J.uniform2uiv(this.addr,Q)}function C1(J,Q){J.uniform3uiv(this.addr,Q)}function w1(J,Q){J.uniform4uiv(this.addr,Q)}function A1(J,Q,$){let Z=this.cache,K=Q.length,Y=y7($,K);if(!k8(Z,Y))J.uniform1iv(this.addr,Y),V8(Z,Y);for(let X=0;X!==K;++X)$.setTexture2D(Q[X]||ZY,Y[X])}function P1(J,Q,$){let Z=this.cache,K=Q.length,Y=y7($,K);if(!k8(Z,Y))J.uniform1iv(this.addr,Y),V8(Z,Y);for(let X=0;X!==K;++X)$.setTexture3D(Q[X]||YY,Y[X])}function T1(J,Q,$){let Z=this.cache,K=Q.length,Y=y7($,K);if(!k8(Z,Y))J.uniform1iv(this.addr,Y),V8(Z,Y);for(let X=0;X!==K;++X)$.setTextureCube(Q[X]||UY,Y[X])}function S1(J,Q,$){let Z=this.cache,K=Q.length,Y=y7($,K);if(!k8(Z,Y))J.uniform1iv(this.addr,Y),V8(Z,Y);for(let X=0;X!==K;++X)$.setTexture2DArray(Q[X]||KY,Y[X])}function j1(J){switch(J){case 5126:return E1;case 35664:return G1;case 35665:return O1;case 35666:return F1;case 35674:return R1;case 35675:return M1;case 35676:return k1;case 5124:case 35670:return V1;case 35667:case 35671:return z1;case 35668:case 35672:return L1;case 35669:case 35673:return B1;case 5125:return I1;case 36294:return _1;case 36295:return C1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return S1}}class XY{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=D1(Q.type)}}class WY{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=j1(Q.type)}}class HY{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,Y=Z.length;K!==Y;++K){let X=Z[K];X.setValue(J,Q[X.id],$)}}}var T$=/(\w+)(\])?(\[|\.)?/g;function cK(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function y1(J,Q,$){let Z=J.name,K=Z.length;T$.lastIndex=0;while(!0){let Y=T$.exec(Z),X=T$.lastIndex,U=Y[1],H=Y[2]==="]",W=Y[3];if(H)U=U|0;if(W===void 0||W==="["&&X+2===K){cK($,W===void 0?new XY(U,J,Q):new WY(U,J,Q));break}else{let q=$.map[U];if(q===void 0)q=new HY(U),cK($,q);$=q}}}class OJ{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let Z=0;Z<$;++Z){let K=J.getActiveUniform(Q,Z),Y=J.getUniformLocation(Q,K.name);y1(K,Y,this)}}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,Y=Q.length;K!==Y;++K){let X=Q[K],U=$[X.id];if(U.needsUpdate!==!1)X.setValue(J,U.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let Y=J[Z];if(Y.id in Q)$.push(Y)}return $}}function sK(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var f1=37297,v1=0;function b1(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),Y=Math.min(Q+6,$.length);for(let X=K;X<Y;X++){let U=X+1;Z.push(`${U===Q?">":" "} ${U}: ${$[X]}`)}return Z.join(`
`)}var nK=new m0;function h1(J){t0._getMatrix(nK,t0.workingColorSpace,J);let Q=`mat3( ${nK.elements.map(($)=>$.toFixed(4))} )`;switch(t0.getTransfer(J)){case nQ:return[Q,"LinearTransferOETF"];case H8:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function iK(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),K=J.getShaderInfoLog(Q).trim();if(Z&&K==="")return"";let Y=/ERROR: 0:(\d+)/.exec(K);if(Y){let X=parseInt(Y[1]);return $.toUpperCase()+`

`+K+`

`+b1(J.getShaderSource(Q),X)}else return K}function x1(J,Q){let $=h1(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}function g1(J,Q){let $;switch(Q){case uZ:$="Linear";break;case lZ:$="Reinhard";break;case cZ:$="Cineon";break;case eJ:$="ACESFilmic";break;case nZ:$="AgX";break;case iZ:$="Neutral";break;case sZ:$="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),$="Linear"}return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var S7=new w;function p1(){t0.getLuminanceCoefficients(S7);let J=S7.x.toFixed(4),Q=S7.y.toFixed(4),$=S7.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function m1(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(GJ).join(`
`)}function d1(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function u1(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let Y=J.getActiveAttrib(Q,K),X=Y.name,U=1;if(Y.type===J.FLOAT_MAT2)U=2;if(Y.type===J.FLOAT_MAT3)U=3;if(Y.type===J.FLOAT_MAT4)U=4;$[X]={type:Y.type,location:J.getAttribLocation(Q,X),locationSize:U}}return $}function GJ(J){return J!==""}function oK(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function aK(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var l1=/^[ \t]*#include +<([\w\d./]+)>/gm;function S$(J){return J.replace(l1,s1)}var c1=new Map;function s1(J,Q){let $=c0[Q];if($===void 0){let Z=c1.get(Q);if(Z!==void 0)$=c0[Z],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,Z);else throw new Error("Can not resolve #include <"+Q+">")}return S$($)}var n1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rK(J){return J.replace(n1,i1)}function i1(J,Q,$,Z){let K="";for(let Y=parseInt(Q);Y<parseInt($);Y++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+Y+" ]").replace(/UNROLLED_LOOP_INDEX/g,Y);return K}function tK(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function o1(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===qQ)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===cJ)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===Z9)Q="SHADOWMAP_TYPE_VSM";return Q}function a1(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case k6:case g9:Q="ENVMAP_TYPE_CUBE";break;case r6:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function r1(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case g9:Q="ENVMAP_MODE_REFRACTION";break}return Q}function t1(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case pZ:Q="ENVMAP_BLENDING_MULTIPLY";break;case mZ:Q="ENVMAP_BLENDING_MIX";break;case dZ:Q="ENVMAP_BLENDING_ADD";break}return Q}function e1(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,Z=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:Z,maxMip:$}}function JN(J,Q,$,Z){let K=J.getContext(),Y=$.defines,X=$.vertexShader,U=$.fragmentShader,H=o1($),W=a1($),N=r1($),q=t1($),D=e1($),E=m1($),F=d1(Y),R=K.createProgram(),G,O,B=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(G=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(GJ).join(`
`),G.length>0)G+=`
`;if(O=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(GJ).join(`
`),O.length>0)O+=`
`}else G=[tK($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+H:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(GJ).join(`
`),O=[tK($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+W:"",$.envMap?"#define "+N:"",$.envMap?"#define "+q:"",D?"#define CUBEUV_TEXEL_WIDTH "+D.texelWidth:"",D?"#define CUBEUV_TEXEL_HEIGHT "+D.texelHeight:"",D?"#define CUBEUV_MAX_MIP "+D.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor||$.batchingColor?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+H:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==O9?"#define TONE_MAPPING":"",$.toneMapping!==O9?c0.tonemapping_pars_fragment:"",$.toneMapping!==O9?g1("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",c0.colorspace_pars_fragment,x1("linearToOutputTexel",$.outputColorSpace),p1(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(GJ).join(`
`);if(X=S$(X),X=oK(X,$),X=aK(X,$),U=S$(U),U=oK(U,$),U=aK(U,$),X=rK(X),U=rK(U),$.isRawShaderMaterial!==!0)B=`#version 300 es
`,G=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+G,O=["#define varying in",$.glslVersion===oQ?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===oQ?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+O;let M=B+G+X,I=B+O+U,S=sK(K,K.VERTEX_SHADER,M),C=sK(K,K.FRAGMENT_SHADER,I);if(K.attachShader(R,S),K.attachShader(R,C),$.index0AttributeName!==void 0)K.bindAttribLocation(R,0,$.index0AttributeName);else if($.morphTargets===!0)K.bindAttribLocation(R,0,"position");K.linkProgram(R);function A(T){if(J.debug.checkShaderErrors){let b=K.getProgramInfoLog(R).trim(),x=K.getShaderInfoLog(S).trim(),m=K.getShaderInfoLog(C).trim(),n=!0,d=!0;if(K.getProgramParameter(R,K.LINK_STATUS)===!1)if(n=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,R,S,C);else{let r=iK(K,S,"vertex"),l=iK(K,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(R,K.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+b+`
`+r+`
`+l)}else if(b!=="")console.warn("THREE.WebGLProgram: Program Info Log:",b);else if(x===""||m==="")d=!1;if(d)T.diagnostics={runnable:n,programLog:b,vertexShader:{log:x,prefix:G},fragmentShader:{log:m,prefix:O}}}K.deleteShader(S),K.deleteShader(C),y=new OJ(K,R),k=u1(K,R)}let y;this.getUniforms=function(){if(y===void 0)A(this);return y};let k;this.getAttributes=function(){if(k===void 0)A(this);return k};let z=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(z===!1)z=K.getProgramParameter(R,f1);return z},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(R),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=v1++,this.cacheKey=Q,this.usedTimes=1,this.program=R,this.vertexShader=S,this.fragmentShader=C,this}var QN=0;class NY{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:$}=J,Z=this._getShaderStage(Q),K=this._getShaderStage($),Y=this._getShaderCacheForMaterial(J);if(Y.has(Z)===!1)Y.add(Z),Z.usedTimes++;if(Y.has(K)===!1)Y.add(K),K.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new qY(J),Q.set(J,$);return $}}class qY{constructor(J){this.id=QN++,this.code=J,this.usedTimes=0}}function $N(J,Q,$,Z,K,Y,X){let U=new q7,H=new NY,W=new Set,N=[],q=K.logarithmicDepthBuffer,D=K.vertexTextures,E=K.precision,F={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(k){if(W.add(k),k===0)return"uv";return`uv${k}`}function G(k,z,T,b,x){let m=b.fog,n=x.geometry,d=k.isMeshStandardMaterial?b.environment:null,r=(k.isMeshStandardMaterial?$:Q).get(k.envMap||d),l=!!r&&r.mapping===r6?r.image.height:null,U0=F[k.type];if(k.precision!==null){if(E=K.getMaxPrecision(k.precision),E!==k.precision)console.warn("THREE.WebGLProgram.getParameters:",k.precision,"not supported, using",E,"instead.")}let X0=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,c=X0!==void 0?X0.length:0,q0=0;if(n.morphAttributes.position!==void 0)q0=1;if(n.morphAttributes.normal!==void 0)q0=2;if(n.morphAttributes.color!==void 0)q0=3;let g,$0,F0,G0;if(U0){let Q8=U9[U0];g=Q8.vertexShader,$0=Q8.fragmentShader}else g=k.vertexShader,$0=k.fragmentShader,H.update(k),F0=H.getVertexShaderID(k),G0=H.getFragmentShaderID(k);let Y0=J.getRenderTarget(),O0=J.state.buffers.depth.getReversed(),y0=x.isInstancedMesh===!0,S0=x.isBatchedMesh===!0,o=!!k.map,K0=!!k.matcap,_=!!r,k0=!!k.aoMap,Z0=!!k.lightMap,z0=!!k.bumpMap,J0=!!k.normalMap,j0=!!k.displacementMap,E0=!!k.emissiveMap,A0=!!k.metalnessMap,P=!!k.roughnessMap,V=k.anisotropy>0,h=k.clearcoat>0,t=k.dispersion>0,Q0=k.iridescence>0,i=k.sheen>0,f0=k.transmission>0,M0=V&&!!k.anisotropyMap,I0=h&&!!k.clearcoatMap,g0=h&&!!k.clearcoatNormalMap,D0=h&&!!k.clearcoatRoughnessMap,_0=Q0&&!!k.iridescenceMap,n0=Q0&&!!k.iridescenceThicknessMap,h0=i&&!!k.sheenColorMap,P0=i&&!!k.sheenRoughnessMap,d0=!!k.specularMap,s0=!!k.specularColorMap,D8=!!k.specularIntensityMap,j=f0&&!!k.transmissionMap,N0=f0&&!!k.thicknessMap,a=!!k.gradientMap,e=!!k.alphaMap,B0=k.alphaTest>0,L0=!!k.alphaHash,u0=!!k.extensions,G8=O9;if(k.toneMapped){if(Y0===null||Y0.isXRRenderTarget===!0)G8=J.toneMapping}let B8={shaderID:U0,shaderType:k.type,shaderName:k.name,vertexShader:g,fragmentShader:$0,defines:k.defines,customVertexShaderID:F0,customFragmentShaderID:G0,isRawShaderMaterial:k.isRawShaderMaterial===!0,glslVersion:k.glslVersion,precision:E,batching:S0,batchingColor:S0&&x._colorsTexture!==null,instancing:y0,instancingColor:y0&&x.instanceColor!==null,instancingMorph:y0&&x.morphTexture!==null,supportsVertexTextures:D,outputColorSpace:Y0===null?J.outputColorSpace:Y0.isXRRenderTarget===!0?Y0.texture.colorSpace:ZJ,alphaToCoverage:!!k.alphaToCoverage,map:o,matcap:K0,envMap:_,envMapMode:_&&r.mapping,envMapCubeUVHeight:l,aoMap:k0,lightMap:Z0,bumpMap:z0,normalMap:J0,displacementMap:D&&j0,emissiveMap:E0,normalMapObjectSpace:J0&&k.normalMapType===NK,normalMapTangentSpace:J0&&k.normalMapType===HK,metalnessMap:A0,roughnessMap:P,anisotropy:V,anisotropyMap:M0,clearcoat:h,clearcoatMap:I0,clearcoatNormalMap:g0,clearcoatRoughnessMap:D0,dispersion:t,iridescence:Q0,iridescenceMap:_0,iridescenceThicknessMap:n0,sheen:i,sheenColorMap:h0,sheenRoughnessMap:P0,specularMap:d0,specularColorMap:s0,specularIntensityMap:D8,transmission:f0,transmissionMap:j,thicknessMap:N0,gradientMap:a,opaque:k.transparent===!1&&k.blending===o6&&k.alphaToCoverage===!1,alphaMap:e,alphaTest:B0,alphaHash:L0,combine:k.combine,mapUv:o&&R(k.map.channel),aoMapUv:k0&&R(k.aoMap.channel),lightMapUv:Z0&&R(k.lightMap.channel),bumpMapUv:z0&&R(k.bumpMap.channel),normalMapUv:J0&&R(k.normalMap.channel),displacementMapUv:j0&&R(k.displacementMap.channel),emissiveMapUv:E0&&R(k.emissiveMap.channel),metalnessMapUv:A0&&R(k.metalnessMap.channel),roughnessMapUv:P&&R(k.roughnessMap.channel),anisotropyMapUv:M0&&R(k.anisotropyMap.channel),clearcoatMapUv:I0&&R(k.clearcoatMap.channel),clearcoatNormalMapUv:g0&&R(k.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D0&&R(k.clearcoatRoughnessMap.channel),iridescenceMapUv:_0&&R(k.iridescenceMap.channel),iridescenceThicknessMapUv:n0&&R(k.iridescenceThicknessMap.channel),sheenColorMapUv:h0&&R(k.sheenColorMap.channel),sheenRoughnessMapUv:P0&&R(k.sheenRoughnessMap.channel),specularMapUv:d0&&R(k.specularMap.channel),specularColorMapUv:s0&&R(k.specularColorMap.channel),specularIntensityMapUv:D8&&R(k.specularIntensityMap.channel),transmissionMapUv:j&&R(k.transmissionMap.channel),thicknessMapUv:N0&&R(k.thicknessMap.channel),alphaMapUv:e&&R(k.alphaMap.channel),vertexTangents:!!n.attributes.tangent&&(J0||V),vertexColors:k.vertexColors,vertexAlphas:k.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!n.attributes.uv&&(o||e),fog:!!m,useFog:k.fog===!0,fogExp2:!!m&&m.isFogExp2,flatShading:k.flatShading===!0,sizeAttenuation:k.sizeAttenuation===!0,logarithmicDepthBuffer:q,reverseDepthBuffer:O0,skinning:x.isSkinnedMesh===!0,morphTargets:n.morphAttributes.position!==void 0,morphNormals:n.morphAttributes.normal!==void 0,morphColors:n.morphAttributes.color!==void 0,morphTargetsCount:c,morphTextureStride:q0,numDirLights:z.directional.length,numPointLights:z.point.length,numSpotLights:z.spot.length,numSpotLightMaps:z.spotLightMap.length,numRectAreaLights:z.rectArea.length,numHemiLights:z.hemi.length,numDirLightShadows:z.directionalShadowMap.length,numPointLightShadows:z.pointShadowMap.length,numSpotLightShadows:z.spotShadowMap.length,numSpotLightShadowsWithMaps:z.numSpotLightShadowsWithMaps,numLightProbes:z.numLightProbes,numClippingPlanes:X.numPlanes,numClipIntersection:X.numIntersection,dithering:k.dithering,shadowMapEnabled:J.shadowMap.enabled&&T.length>0,shadowMapType:J.shadowMap.type,toneMapping:G8,decodeVideoTexture:o&&k.map.isVideoTexture===!0&&t0.getTransfer(k.map.colorSpace)===H8,decodeVideoTextureEmissive:E0&&k.emissiveMap.isVideoTexture===!0&&t0.getTransfer(k.emissiveMap.colorSpace)===H8,premultipliedAlpha:k.premultipliedAlpha,doubleSided:k.side===b8,flipSided:k.side===f8,useDepthPacking:k.depthPacking>=0,depthPacking:k.depthPacking||0,index0AttributeName:k.index0AttributeName,extensionClipCullDistance:u0&&k.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(u0&&k.extensions.multiDraw===!0||S0)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:k.customProgramCacheKey()};return B8.vertexUv1s=W.has(1),B8.vertexUv2s=W.has(2),B8.vertexUv3s=W.has(3),W.clear(),B8}function O(k){let z=[];if(k.shaderID)z.push(k.shaderID);else z.push(k.customVertexShaderID),z.push(k.customFragmentShaderID);if(k.defines!==void 0)for(let T in k.defines)z.push(T),z.push(k.defines[T]);if(k.isRawShaderMaterial===!1)B(z,k),M(z,k),z.push(J.outputColorSpace);return z.push(k.customProgramCacheKey),z.join()}function B(k,z){k.push(z.precision),k.push(z.outputColorSpace),k.push(z.envMapMode),k.push(z.envMapCubeUVHeight),k.push(z.mapUv),k.push(z.alphaMapUv),k.push(z.lightMapUv),k.push(z.aoMapUv),k.push(z.bumpMapUv),k.push(z.normalMapUv),k.push(z.displacementMapUv),k.push(z.emissiveMapUv),k.push(z.metalnessMapUv),k.push(z.roughnessMapUv),k.push(z.anisotropyMapUv),k.push(z.clearcoatMapUv),k.push(z.clearcoatNormalMapUv),k.push(z.clearcoatRoughnessMapUv),k.push(z.iridescenceMapUv),k.push(z.iridescenceThicknessMapUv),k.push(z.sheenColorMapUv),k.push(z.sheenRoughnessMapUv),k.push(z.specularMapUv),k.push(z.specularColorMapUv),k.push(z.specularIntensityMapUv),k.push(z.transmissionMapUv),k.push(z.thicknessMapUv),k.push(z.combine),k.push(z.fogExp2),k.push(z.sizeAttenuation),k.push(z.morphTargetsCount),k.push(z.morphAttributeCount),k.push(z.numDirLights),k.push(z.numPointLights),k.push(z.numSpotLights),k.push(z.numSpotLightMaps),k.push(z.numHemiLights),k.push(z.numRectAreaLights),k.push(z.numDirLightShadows),k.push(z.numPointLightShadows),k.push(z.numSpotLightShadows),k.push(z.numSpotLightShadowsWithMaps),k.push(z.numLightProbes),k.push(z.shadowMapType),k.push(z.toneMapping),k.push(z.numClippingPlanes),k.push(z.numClipIntersection),k.push(z.depthPacking)}function M(k,z){if(U.disableAll(),z.supportsVertexTextures)U.enable(0);if(z.instancing)U.enable(1);if(z.instancingColor)U.enable(2);if(z.instancingMorph)U.enable(3);if(z.matcap)U.enable(4);if(z.envMap)U.enable(5);if(z.normalMapObjectSpace)U.enable(6);if(z.normalMapTangentSpace)U.enable(7);if(z.clearcoat)U.enable(8);if(z.iridescence)U.enable(9);if(z.alphaTest)U.enable(10);if(z.vertexColors)U.enable(11);if(z.vertexAlphas)U.enable(12);if(z.vertexUv1s)U.enable(13);if(z.vertexUv2s)U.enable(14);if(z.vertexUv3s)U.enable(15);if(z.vertexTangents)U.enable(16);if(z.anisotropy)U.enable(17);if(z.alphaHash)U.enable(18);if(z.batching)U.enable(19);if(z.dispersion)U.enable(20);if(z.batchingColor)U.enable(21);if(k.push(U.mask),U.disableAll(),z.fog)U.enable(0);if(z.useFog)U.enable(1);if(z.flatShading)U.enable(2);if(z.logarithmicDepthBuffer)U.enable(3);if(z.reverseDepthBuffer)U.enable(4);if(z.skinning)U.enable(5);if(z.morphTargets)U.enable(6);if(z.morphNormals)U.enable(7);if(z.morphColors)U.enable(8);if(z.premultipliedAlpha)U.enable(9);if(z.shadowMapEnabled)U.enable(10);if(z.doubleSided)U.enable(11);if(z.flipSided)U.enable(12);if(z.useDepthPacking)U.enable(13);if(z.dithering)U.enable(14);if(z.transmission)U.enable(15);if(z.sheen)U.enable(16);if(z.opaque)U.enable(17);if(z.pointsUvs)U.enable(18);if(z.decodeVideoTexture)U.enable(19);if(z.decodeVideoTextureEmissive)U.enable(20);if(z.alphaToCoverage)U.enable(21);k.push(U.mask)}function I(k){let z=F[k.type],T;if(z){let b=U9[z];T=IK.clone(b.uniforms)}else T=k.uniforms;return T}function S(k,z){let T;for(let b=0,x=N.length;b<x;b++){let m=N[b];if(m.cacheKey===z){T=m,++T.usedTimes;break}}if(T===void 0)T=new JN(J,z,k,Y),N.push(T);return T}function C(k){if(--k.usedTimes===0){let z=N.indexOf(k);N[z]=N[N.length-1],N.pop(),k.destroy()}}function A(k){H.remove(k)}function y(){H.dispose()}return{getParameters:G,getProgramCacheKey:O,getUniforms:I,acquireProgram:S,releaseProgram:C,releaseShaderCache:A,programs:N,dispose:y}}function ZN(){let J=new WeakMap;function Q(X){return J.has(X)}function $(X){let U=J.get(X);if(U===void 0)U={},J.set(X,U);return U}function Z(X){J.delete(X)}function K(X,U,H){J.get(X)[U]=H}function Y(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:Y}}function KN(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function eK(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function JY(){let J=[],Q=0,$=[],Z=[],K=[];function Y(){Q=0,$.length=0,Z.length=0,K.length=0}function X(q,D,E,F,R,G){let O=J[Q];if(O===void 0)O={id:q.id,object:q,geometry:D,material:E,groupOrder:F,renderOrder:q.renderOrder,z:R,group:G},J[Q]=O;else O.id=q.id,O.object=q,O.geometry=D,O.material=E,O.groupOrder=F,O.renderOrder=q.renderOrder,O.z=R,O.group=G;return Q++,O}function U(q,D,E,F,R,G){let O=X(q,D,E,F,R,G);if(E.transmission>0)Z.push(O);else if(E.transparent===!0)K.push(O);else $.push(O)}function H(q,D,E,F,R,G){let O=X(q,D,E,F,R,G);if(E.transmission>0)Z.unshift(O);else if(E.transparent===!0)K.unshift(O);else $.unshift(O)}function W(q,D){if($.length>1)$.sort(q||KN);if(Z.length>1)Z.sort(D||eK);if(K.length>1)K.sort(D||eK)}function N(){for(let q=Q,D=J.length;q<D;q++){let E=J[q];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:Y,push:U,unshift:H,finish:N,sort:W}}function YN(){let J=new WeakMap;function Q(Z,K){let Y=J.get(Z),X;if(Y===void 0)X=new JY,J.set(Z,[X]);else if(K>=Y.length)X=new JY,Y.push(X);else X=Y[K];return X}function $(){J=new WeakMap}return{get:Q,dispose:$}}function UN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={direction:new w,color:new i0};break;case"SpotLight":$={position:new w,direction:new w,color:new i0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new w,color:new i0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new w,skyColor:new i0,groundColor:new i0};break;case"RectAreaLight":$={color:new i0,position:new w,halfWidth:new w,halfHeight:new w};break}return J[Q.id]=$,$}}}function XN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var WN=0;function HN(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function NN(J){let Q=new UN,$=XN(),Z={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let W=0;W<9;W++)Z.probe.push(new w);let K=new w,Y=new N8,X=new N8;function U(W){let N=0,q=0,D=0;for(let k=0;k<9;k++)Z.probe[k].set(0,0,0);let E=0,F=0,R=0,G=0,O=0,B=0,M=0,I=0,S=0,C=0,A=0;W.sort(HN);for(let k=0,z=W.length;k<z;k++){let T=W[k],b=T.color,x=T.intensity,m=T.distance,n=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)N+=b.r*x,q+=b.g*x,D+=b.b*x;else if(T.isLightProbe){for(let d=0;d<9;d++)Z.probe[d].addScaledVector(T.sh.coefficients[d],x);A++}else if(T.isDirectionalLight){let d=Q.get(T);if(d.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let r=T.shadow,l=$.get(T);l.shadowIntensity=r.intensity,l.shadowBias=r.bias,l.shadowNormalBias=r.normalBias,l.shadowRadius=r.radius,l.shadowMapSize=r.mapSize,Z.directionalShadow[E]=l,Z.directionalShadowMap[E]=n,Z.directionalShadowMatrix[E]=T.shadow.matrix,B++}Z.directional[E]=d,E++}else if(T.isSpotLight){let d=Q.get(T);d.position.setFromMatrixPosition(T.matrixWorld),d.color.copy(b).multiplyScalar(x),d.distance=m,d.coneCos=Math.cos(T.angle),d.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),d.decay=T.decay,Z.spot[R]=d;let r=T.shadow;if(T.map){if(Z.spotLightMap[S]=T.map,S++,r.updateMatrices(T),T.castShadow)C++}if(Z.spotLightMatrix[R]=r.matrix,T.castShadow){let l=$.get(T);l.shadowIntensity=r.intensity,l.shadowBias=r.bias,l.shadowNormalBias=r.normalBias,l.shadowRadius=r.radius,l.shadowMapSize=r.mapSize,Z.spotShadow[R]=l,Z.spotShadowMap[R]=n,I++}R++}else if(T.isRectAreaLight){let d=Q.get(T);d.color.copy(b).multiplyScalar(x),d.halfWidth.set(T.width*0.5,0,0),d.halfHeight.set(0,T.height*0.5,0),Z.rectArea[G]=d,G++}else if(T.isPointLight){let d=Q.get(T);if(d.color.copy(T.color).multiplyScalar(T.intensity),d.distance=T.distance,d.decay=T.decay,T.castShadow){let r=T.shadow,l=$.get(T);l.shadowIntensity=r.intensity,l.shadowBias=r.bias,l.shadowNormalBias=r.normalBias,l.shadowRadius=r.radius,l.shadowMapSize=r.mapSize,l.shadowCameraNear=r.camera.near,l.shadowCameraFar=r.camera.far,Z.pointShadow[F]=l,Z.pointShadowMap[F]=n,Z.pointShadowMatrix[F]=T.shadow.matrix,M++}Z.point[F]=d,F++}else if(T.isHemisphereLight){let d=Q.get(T);d.skyColor.copy(T.color).multiplyScalar(x),d.groundColor.copy(T.groundColor).multiplyScalar(x),Z.hemi[O]=d,O++}}if(G>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=R0.LTC_FLOAT_1,Z.rectAreaLTC2=R0.LTC_FLOAT_2;else Z.rectAreaLTC1=R0.LTC_HALF_1,Z.rectAreaLTC2=R0.LTC_HALF_2;Z.ambient[0]=N,Z.ambient[1]=q,Z.ambient[2]=D;let y=Z.hash;if(y.directionalLength!==E||y.pointLength!==F||y.spotLength!==R||y.rectAreaLength!==G||y.hemiLength!==O||y.numDirectionalShadows!==B||y.numPointShadows!==M||y.numSpotShadows!==I||y.numSpotMaps!==S||y.numLightProbes!==A)Z.directional.length=E,Z.spot.length=R,Z.rectArea.length=G,Z.point.length=F,Z.hemi.length=O,Z.directionalShadow.length=B,Z.directionalShadowMap.length=B,Z.pointShadow.length=M,Z.pointShadowMap.length=M,Z.spotShadow.length=I,Z.spotShadowMap.length=I,Z.directionalShadowMatrix.length=B,Z.pointShadowMatrix.length=M,Z.spotLightMatrix.length=I+S-C,Z.spotLightMap.length=S,Z.numSpotLightShadowsWithMaps=C,Z.numLightProbes=A,y.directionalLength=E,y.pointLength=F,y.spotLength=R,y.rectAreaLength=G,y.hemiLength=O,y.numDirectionalShadows=B,y.numPointShadows=M,y.numSpotShadows=I,y.numSpotMaps=S,y.numLightProbes=A,Z.version=WN++}function H(W,N){let q=0,D=0,E=0,F=0,R=0,G=N.matrixWorldInverse;for(let O=0,B=W.length;O<B;O++){let M=W[O];if(M.isDirectionalLight){let I=Z.directional[q];I.direction.setFromMatrixPosition(M.matrixWorld),K.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(K),I.direction.transformDirection(G),q++}else if(M.isSpotLight){let I=Z.spot[E];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(G),I.direction.setFromMatrixPosition(M.matrixWorld),K.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(K),I.direction.transformDirection(G),E++}else if(M.isRectAreaLight){let I=Z.rectArea[F];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(G),X.identity(),Y.copy(M.matrixWorld),Y.premultiply(G),X.extractRotation(Y),I.halfWidth.set(M.width*0.5,0,0),I.halfHeight.set(0,M.height*0.5,0),I.halfWidth.applyMatrix4(X),I.halfHeight.applyMatrix4(X),F++}else if(M.isPointLight){let I=Z.point[D];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(G),D++}else if(M.isHemisphereLight){let I=Z.hemi[R];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(G),R++}}}return{setup:U,setupView:H,state:Z}}function QY(J){let Q=new NN(J),$=[],Z=[];function K(N){W.camera=N,$.length=0,Z.length=0}function Y(N){$.push(N)}function X(N){Z.push(N)}function U(){Q.setup($)}function H(N){Q.setupView($,N)}let W={lightsArray:$,shadowsArray:Z,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:K,state:W,setupLights:U,setupLightsView:H,pushLight:Y,pushShadow:X}}function qN(J){let Q=new WeakMap;function $(K,Y=0){let X=Q.get(K),U;if(X===void 0)U=new QY(J),Q.set(K,[U]);else if(Y>=X.length)U=new QY(J),X.push(U);else U=X[Y];return U}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var DN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EN=`uniform sampler2D shadow_pass;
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
}`;function GN(J,Q,$){let Z=new XJ,K=new H0,Y=new H0,X=new U8,U=new N$({depthPacking:WK}),H=new q$,W={},N=$.maxTextureSize,q={[R6]:f8,[f8]:R6,[b8]:b8},D=new Y9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H0},radius:{value:4}},vertexShader:DN,fragmentShader:EN}),E=D.clone();E.defines.HORIZONTAL_PASS=1;let F=new P8;F.setAttribute("position",new c8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new s(F,D),G=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qQ;let O=this.type;this.render=function(C,A,y){if(G.enabled===!1)return;if(G.autoUpdate===!1&&G.needsUpdate===!1)return;if(C.length===0)return;let k=J.getRenderTarget(),z=J.getActiveCubeFace(),T=J.getActiveMipmapLevel(),b=J.state;b.setBlending(A9),b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let x=O!==Z9&&this.type===Z9,m=O===Z9&&this.type!==Z9;for(let n=0,d=C.length;n<d;n++){let r=C[n],l=r.shadow;if(l===void 0){console.warn("THREE.WebGLShadowMap:",r,"has no shadow.");continue}if(l.autoUpdate===!1&&l.needsUpdate===!1)continue;K.copy(l.mapSize);let U0=l.getFrameExtents();if(K.multiply(U0),Y.copy(l.mapSize),K.x>N||K.y>N){if(K.x>N)Y.x=Math.floor(N/U0.x),K.x=Y.x*U0.x,l.mapSize.x=Y.x;if(K.y>N)Y.y=Math.floor(N/U0.y),K.y=Y.y*U0.y,l.mapSize.y=Y.y}if(l.map===null||x===!0||m===!0){let c=this.type!==Z9?{minFilter:V6,magFilter:V6}:{};if(l.map!==null)l.map.dispose();l.map=new R9(K.x,K.y,c),l.map.texture.name=r.name+".shadowMap",l.camera.updateProjectionMatrix()}J.setRenderTarget(l.map),J.clear();let X0=l.getViewportCount();for(let c=0;c<X0;c++){let q0=l.getViewport(c);X.set(Y.x*q0.x,Y.y*q0.y,Y.x*q0.z,Y.y*q0.w),b.viewport(X),l.updateMatrices(r,c),Z=l.getFrustum(),I(A,y,l.camera,r,this.type)}if(l.isPointLightShadow!==!0&&this.type===Z9)B(l,y);l.needsUpdate=!1}O=this.type,G.needsUpdate=!1,J.setRenderTarget(k,z,T)};function B(C,A){let y=Q.update(R);if(D.defines.VSM_SAMPLES!==C.blurSamples)D.defines.VSM_SAMPLES=C.blurSamples,E.defines.VSM_SAMPLES=C.blurSamples,D.needsUpdate=!0,E.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new R9(K.x,K.y);D.uniforms.shadow_pass.value=C.map.texture,D.uniforms.resolution.value=C.mapSize,D.uniforms.radius.value=C.radius,J.setRenderTarget(C.mapPass),J.clear(),J.renderBufferDirect(A,null,y,D,R,null),E.uniforms.shadow_pass.value=C.mapPass.texture,E.uniforms.resolution.value=C.mapSize,E.uniforms.radius.value=C.radius,J.setRenderTarget(C.map),J.clear(),J.renderBufferDirect(A,null,y,E,R,null)}function M(C,A,y,k){let z=null,T=y.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(T!==void 0)z=T;else if(z=y.isPointLight===!0?H:U,J.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let b=z.uuid,x=A.uuid,m=W[b];if(m===void 0)m={},W[b]=m;let n=m[x];if(n===void 0)n=z.clone(),m[x]=n,A.addEventListener("dispose",S);z=n}if(z.visible=A.visible,z.wireframe=A.wireframe,k===Z9)z.side=A.shadowSide!==null?A.shadowSide:A.side;else z.side=A.shadowSide!==null?A.shadowSide:q[A.side];if(z.alphaMap=A.alphaMap,z.alphaTest=A.alphaTest,z.map=A.map,z.clipShadows=A.clipShadows,z.clippingPlanes=A.clippingPlanes,z.clipIntersection=A.clipIntersection,z.displacementMap=A.displacementMap,z.displacementScale=A.displacementScale,z.displacementBias=A.displacementBias,z.wireframeLinewidth=A.wireframeLinewidth,z.linewidth=A.linewidth,y.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let b=J.properties.get(z);b.light=y}return z}function I(C,A,y,k,z){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&z===Z9)&&(!C.frustumCulled||Z.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,C.matrixWorld);let x=Q.update(C),m=C.material;if(Array.isArray(m)){let n=x.groups;for(let d=0,r=n.length;d<r;d++){let l=n[d],U0=m[l.materialIndex];if(U0&&U0.visible){let X0=M(C,U0,k,z);C.onBeforeShadow(J,C,A,y,x,X0,l),J.renderBufferDirect(y,null,x,X0,C,l),C.onAfterShadow(J,C,A,y,x,X0,l)}}}else if(m.visible){let n=M(C,m,k,z);C.onBeforeShadow(J,C,A,y,x,n,null),J.renderBufferDirect(y,null,x,n,C,null),C.onAfterShadow(J,C,A,y,x,n,null)}}}let b=C.children;for(let x=0,m=b.length;x<m;x++)I(b[x],A,y,k,z)}function S(C){C.target.removeEventListener("dispose",S);for(let y in W){let k=W[y],z=C.target.uuid;if(z in k)k[z].dispose(),delete k[z]}}}var ON={[sJ]:nJ,[iJ]:rJ,[oJ]:tJ,[a6]:aJ,[nJ]:sJ,[rJ]:iJ,[tJ]:oJ,[aJ]:a6};function FN(J,Q){function $(){let j=!1,N0=new U8,a=null,e=new U8(0,0,0,0);return{setMask:function(B0){if(a!==B0&&!j)J.colorMask(B0,B0,B0,B0),a=B0},setLocked:function(B0){j=B0},setClear:function(B0,L0,u0,G8,B8){if(B8===!0)B0*=G8,L0*=G8,u0*=G8;if(N0.set(B0,L0,u0,G8),e.equals(N0)===!1)J.clearColor(B0,L0,u0,G8),e.copy(N0)},reset:function(){j=!1,a=null,e.set(-1,0,0,0)}}}function Z(){let j=!1,N0=!1,a=null,e=null,B0=null;return{setReversed:function(L0){if(N0!==L0){let u0=Q.get("EXT_clip_control");if(N0)u0.clipControlEXT(u0.LOWER_LEFT_EXT,u0.ZERO_TO_ONE_EXT);else u0.clipControlEXT(u0.LOWER_LEFT_EXT,u0.NEGATIVE_ONE_TO_ONE_EXT);let G8=B0;B0=null,this.setClear(G8)}N0=L0},getReversed:function(){return N0},setTest:function(L0){if(L0)Y0(J.DEPTH_TEST);else O0(J.DEPTH_TEST)},setMask:function(L0){if(a!==L0&&!j)J.depthMask(L0),a=L0},setFunc:function(L0){if(N0)L0=ON[L0];if(e!==L0){switch(L0){case sJ:J.depthFunc(J.NEVER);break;case nJ:J.depthFunc(J.ALWAYS);break;case iJ:J.depthFunc(J.LESS);break;case a6:J.depthFunc(J.LEQUAL);break;case oJ:J.depthFunc(J.EQUAL);break;case aJ:J.depthFunc(J.GEQUAL);break;case rJ:J.depthFunc(J.GREATER);break;case tJ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}e=L0}},setLocked:function(L0){j=L0},setClear:function(L0){if(B0!==L0){if(N0)L0=1-L0;J.clearDepth(L0),B0=L0}},reset:function(){j=!1,a=null,e=null,B0=null,N0=!1}}}function K(){let j=!1,N0=null,a=null,e=null,B0=null,L0=null,u0=null,G8=null,B8=null;return{setTest:function(Q8){if(!j)if(Q8)Y0(J.STENCIL_TEST);else O0(J.STENCIL_TEST)},setMask:function(Q8){if(N0!==Q8&&!j)J.stencilMask(Q8),N0=Q8},setFunc:function(Q8,X9,$9){if(a!==Q8||e!==X9||B0!==$9)J.stencilFunc(Q8,X9,$9),a=Q8,e=X9,B0=$9},setOp:function(Q8,X9,$9){if(L0!==Q8||u0!==X9||G8!==$9)J.stencilOp(Q8,X9,$9),L0=Q8,u0=X9,G8=$9},setLocked:function(Q8){j=Q8},setClear:function(Q8){if(B8!==Q8)J.clearStencil(Q8),B8=Q8},reset:function(){j=!1,N0=null,a=null,e=null,B0=null,L0=null,u0=null,G8=null,B8=null}}}let Y=new $,X=new Z,U=new K,H=new WeakMap,W=new WeakMap,N={},q={},D=new WeakMap,E=[],F=null,R=!1,G=null,O=null,B=null,M=null,I=null,S=null,C=null,A=new i0(0,0,0),y=0,k=!1,z=null,T=null,b=null,x=null,m=null,n=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),d=!1,r=0,l=J.getParameter(J.VERSION);if(l.indexOf("WebGL")!==-1)r=parseFloat(/^WebGL (\d)/.exec(l)[1]),d=r>=1;else if(l.indexOf("OpenGL ES")!==-1)r=parseFloat(/^OpenGL ES (\d)/.exec(l)[1]),d=r>=2;let U0=null,X0={},c=J.getParameter(J.SCISSOR_BOX),q0=J.getParameter(J.VIEWPORT),g=new U8().fromArray(c),$0=new U8().fromArray(q0);function F0(j,N0,a,e){let B0=new Uint8Array(4),L0=J.createTexture();J.bindTexture(j,L0),J.texParameteri(j,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(j,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let u0=0;u0<a;u0++)if(j===J.TEXTURE_3D||j===J.TEXTURE_2D_ARRAY)J.texImage3D(N0,0,J.RGBA,1,1,e,0,J.RGBA,J.UNSIGNED_BYTE,B0);else J.texImage2D(N0+u0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,B0);return L0}let G0={};G0[J.TEXTURE_2D]=F0(J.TEXTURE_2D,J.TEXTURE_2D,1),G0[J.TEXTURE_CUBE_MAP]=F0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),G0[J.TEXTURE_2D_ARRAY]=F0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),G0[J.TEXTURE_3D]=F0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),Y.setClear(0,0,0,1),X.setClear(1),U.setClear(0),Y0(J.DEPTH_TEST),X.setFunc(a6),z0(!1),J0(NQ),Y0(J.CULL_FACE),k0(A9);function Y0(j){if(N[j]!==!0)J.enable(j),N[j]=!0}function O0(j){if(N[j]!==!1)J.disable(j),N[j]=!1}function y0(j,N0){if(q[j]!==N0){if(J.bindFramebuffer(j,N0),q[j]=N0,j===J.DRAW_FRAMEBUFFER)q[J.FRAMEBUFFER]=N0;if(j===J.FRAMEBUFFER)q[J.DRAW_FRAMEBUFFER]=N0;return!0}return!1}function S0(j,N0){let a=E,e=!1;if(j){if(a=D.get(N0),a===void 0)a=[],D.set(N0,a);let B0=j.textures;if(a.length!==B0.length||a[0]!==J.COLOR_ATTACHMENT0){for(let L0=0,u0=B0.length;L0<u0;L0++)a[L0]=J.COLOR_ATTACHMENT0+L0;a.length=B0.length,e=!0}}else if(a[0]!==J.BACK)a[0]=J.BACK,e=!0;if(e)J.drawBuffers(a)}function o(j){if(F!==j)return J.useProgram(j),F=j,!0;return!1}let K0={[M6]:J.FUNC_ADD,[zZ]:J.FUNC_SUBTRACT,[LZ]:J.FUNC_REVERSE_SUBTRACT};K0[BZ]=J.MIN,K0[IZ]=J.MAX;let _={[_Z]:J.ZERO,[CZ]:J.ONE,[wZ]:J.SRC_COLOR,[PZ]:J.SRC_ALPHA,[vZ]:J.SRC_ALPHA_SATURATE,[yZ]:J.DST_COLOR,[SZ]:J.DST_ALPHA,[AZ]:J.ONE_MINUS_SRC_COLOR,[TZ]:J.ONE_MINUS_SRC_ALPHA,[fZ]:J.ONE_MINUS_DST_COLOR,[jZ]:J.ONE_MINUS_DST_ALPHA,[bZ]:J.CONSTANT_COLOR,[hZ]:J.ONE_MINUS_CONSTANT_COLOR,[xZ]:J.CONSTANT_ALPHA,[gZ]:J.ONE_MINUS_CONSTANT_ALPHA};function k0(j,N0,a,e,B0,L0,u0,G8,B8,Q8){if(j===A9){if(R===!0)O0(J.BLEND),R=!1;return}if(R===!1)Y0(J.BLEND),R=!0;if(j!==VZ){if(j!==G||Q8!==k){if(O!==M6||I!==M6)J.blendEquation(J.FUNC_ADD),O=M6,I=M6;if(Q8)switch(j){case o6:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case DQ:J.blendFunc(J.ONE,J.ONE);break;case EQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case GQ:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case o6:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case DQ:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case EQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case GQ:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}B=null,M=null,S=null,C=null,A.set(0,0,0),y=0,G=j,k=Q8}return}if(B0=B0||N0,L0=L0||a,u0=u0||e,N0!==O||B0!==I)J.blendEquationSeparate(K0[N0],K0[B0]),O=N0,I=B0;if(a!==B||e!==M||L0!==S||u0!==C)J.blendFuncSeparate(_[a],_[e],_[L0],_[u0]),B=a,M=e,S=L0,C=u0;if(G8.equals(A)===!1||B8!==y)J.blendColor(G8.r,G8.g,G8.b,B8),A.copy(G8),y=B8;G=j,k=!1}function Z0(j,N0){j.side===b8?O0(J.CULL_FACE):Y0(J.CULL_FACE);let a=j.side===f8;if(N0)a=!a;z0(a),j.blending===o6&&j.transparent===!1?k0(A9):k0(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),X.setFunc(j.depthFunc),X.setTest(j.depthTest),X.setMask(j.depthWrite),Y.setMask(j.colorWrite);let e=j.stencilWrite;if(U.setTest(e),e)U.setMask(j.stencilWriteMask),U.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),U.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass);E0(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?Y0(J.SAMPLE_ALPHA_TO_COVERAGE):O0(J.SAMPLE_ALPHA_TO_COVERAGE)}function z0(j){if(z!==j){if(j)J.frontFace(J.CW);else J.frontFace(J.CCW);z=j}}function J0(j){if(j!==MZ){if(Y0(J.CULL_FACE),j!==T)if(j===NQ)J.cullFace(J.BACK);else if(j===kZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else O0(J.CULL_FACE);T=j}function j0(j){if(j!==b){if(d)J.lineWidth(j);b=j}}function E0(j,N0,a){if(j){if(Y0(J.POLYGON_OFFSET_FILL),x!==N0||m!==a)J.polygonOffset(N0,a),x=N0,m=a}else O0(J.POLYGON_OFFSET_FILL)}function A0(j){if(j)Y0(J.SCISSOR_TEST);else O0(J.SCISSOR_TEST)}function P(j){if(j===void 0)j=J.TEXTURE0+n-1;if(U0!==j)J.activeTexture(j),U0=j}function V(j,N0,a){if(a===void 0)if(U0===null)a=J.TEXTURE0+n-1;else a=U0;let e=X0[a];if(e===void 0)e={type:void 0,texture:void 0},X0[a]=e;if(e.type!==j||e.texture!==N0){if(U0!==a)J.activeTexture(a),U0=a;J.bindTexture(j,N0||G0[j]),e.type=j,e.texture=N0}}function h(){let j=X0[U0];if(j!==void 0&&j.type!==void 0)J.bindTexture(j.type,null),j.type=void 0,j.texture=void 0}function t(){try{J.compressedTexImage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Q0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function i(){try{J.texSubImage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function f0(){try{J.texSubImage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function M0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function I0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function g0(){try{J.texStorage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function D0(){try{J.texStorage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _0(){try{J.texImage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function n0(){try{J.texImage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function h0(j){if(g.equals(j)===!1)J.scissor(j.x,j.y,j.z,j.w),g.copy(j)}function P0(j){if($0.equals(j)===!1)J.viewport(j.x,j.y,j.z,j.w),$0.copy(j)}function d0(j,N0){let a=W.get(N0);if(a===void 0)a=new WeakMap,W.set(N0,a);let e=a.get(j);if(e===void 0)e=J.getUniformBlockIndex(N0,j.name),a.set(j,e)}function s0(j,N0){let e=W.get(N0).get(j);if(H.get(N0)!==e)J.uniformBlockBinding(N0,e,j.__bindingPointIndex),H.set(N0,e)}function D8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),X.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),N={},U0=null,X0={},q={},D=new WeakMap,E=[],F=null,R=!1,G=null,O=null,B=null,M=null,I=null,S=null,C=null,A=new i0(0,0,0),y=0,k=!1,z=null,T=null,b=null,x=null,m=null,g.set(0,0,J.canvas.width,J.canvas.height),$0.set(0,0,J.canvas.width,J.canvas.height),Y.reset(),X.reset(),U.reset()}return{buffers:{color:Y,depth:X,stencil:U},enable:Y0,disable:O0,bindFramebuffer:y0,drawBuffers:S0,useProgram:o,setBlending:k0,setMaterial:Z0,setFlipSided:z0,setCullFace:J0,setLineWidth:j0,setPolygonOffset:E0,setScissorTest:A0,activeTexture:P,bindTexture:V,unbindTexture:h,compressedTexImage2D:t,compressedTexImage3D:Q0,texImage2D:_0,texImage3D:n0,updateUBOMapping:d0,uniformBlockBinding:s0,texStorage2D:g0,texStorage3D:D0,texSubImage2D:i,texSubImage3D:f0,compressedTexSubImage2D:M0,compressedTexSubImage3D:I0,scissor:h0,viewport:P0,reset:D8}}function RN(J,Q,$,Z,K,Y,X){let U=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,H=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),W=new H0,N=new WeakMap,q,D=new WeakMap,E=!1;try{E=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(P){}function F(P,V){return E?new OffscreenCanvas(P,V):c6("canvas")}function R(P,V,h){let t=1,Q0=A0(P);if(Q0.width>h||Q0.height>h)t=h/Math.max(Q0.width,Q0.height);if(t<1)if(typeof HTMLImageElement!=="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&P instanceof VideoFrame){let i=Math.floor(t*Q0.width),f0=Math.floor(t*Q0.height);if(q===void 0)q=F(i,f0);let M0=V?F(i,f0):q;return M0.width=i,M0.height=f0,M0.getContext("2d").drawImage(P,0,0,i,f0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q0.width+"x"+Q0.height+") to ("+i+"x"+f0+")."),M0}else{if("data"in P)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q0.width+"x"+Q0.height+").");return P}return P}function G(P){return P.generateMipmaps}function O(P){J.generateMipmap(P)}function B(P){if(P.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(P.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function M(P,V,h,t,Q0=!1){if(P!==null){if(J[P]!==void 0)return J[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let i=V;if(V===J.RED){if(h===J.FLOAT)i=J.R32F;if(h===J.HALF_FLOAT)i=J.R16F;if(h===J.UNSIGNED_BYTE)i=J.R8}if(V===J.RED_INTEGER){if(h===J.UNSIGNED_BYTE)i=J.R8UI;if(h===J.UNSIGNED_SHORT)i=J.R16UI;if(h===J.UNSIGNED_INT)i=J.R32UI;if(h===J.BYTE)i=J.R8I;if(h===J.SHORT)i=J.R16I;if(h===J.INT)i=J.R32I}if(V===J.RG){if(h===J.FLOAT)i=J.RG32F;if(h===J.HALF_FLOAT)i=J.RG16F;if(h===J.UNSIGNED_BYTE)i=J.RG8}if(V===J.RG_INTEGER){if(h===J.UNSIGNED_BYTE)i=J.RG8UI;if(h===J.UNSIGNED_SHORT)i=J.RG16UI;if(h===J.UNSIGNED_INT)i=J.RG32UI;if(h===J.BYTE)i=J.RG8I;if(h===J.SHORT)i=J.RG16I;if(h===J.INT)i=J.RG32I}if(V===J.RGB_INTEGER){if(h===J.UNSIGNED_BYTE)i=J.RGB8UI;if(h===J.UNSIGNED_SHORT)i=J.RGB16UI;if(h===J.UNSIGNED_INT)i=J.RGB32UI;if(h===J.BYTE)i=J.RGB8I;if(h===J.SHORT)i=J.RGB16I;if(h===J.INT)i=J.RGB32I}if(V===J.RGBA_INTEGER){if(h===J.UNSIGNED_BYTE)i=J.RGBA8UI;if(h===J.UNSIGNED_SHORT)i=J.RGBA16UI;if(h===J.UNSIGNED_INT)i=J.RGBA32UI;if(h===J.BYTE)i=J.RGBA8I;if(h===J.SHORT)i=J.RGBA16I;if(h===J.INT)i=J.RGBA32I}if(V===J.RGB){if(h===J.UNSIGNED_INT_5_9_9_9_REV)i=J.RGB9_E5}if(V===J.RGBA){let f0=Q0?nQ:t0.getTransfer(t);if(h===J.FLOAT)i=J.RGBA32F;if(h===J.HALF_FLOAT)i=J.RGBA16F;if(h===J.UNSIGNED_BYTE)i=f0===H8?J.SRGB8_ALPHA8:J.RGBA8;if(h===J.UNSIGNED_SHORT_4_4_4_4)i=J.RGBA4;if(h===J.UNSIGNED_SHORT_5_5_5_1)i=J.RGB5_A1}if(i===J.R16F||i===J.R32F||i===J.RG16F||i===J.RG32F||i===J.RGBA16F||i===J.RGBA32F)Q.get("EXT_color_buffer_float");return i}function I(P,V){let h;if(P){if(V===null||V===L6||V===B6)h=J.DEPTH24_STENCIL8;else if(V===T9)h=J.DEPTH32F_STENCIL8;else if(V===JJ)h=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(V===null||V===L6||V===B6)h=J.DEPTH_COMPONENT24;else if(V===T9)h=J.DEPTH_COMPONENT32F;else if(V===JJ)h=J.DEPTH_COMPONENT16;return h}function S(P,V){if(G(P)===!0||P.isFramebufferTexture&&P.minFilter!==V6&&P.minFilter!==p9)return Math.log2(Math.max(V.width,V.height))+1;else if(P.mipmaps!==void 0&&P.mipmaps.length>0)return P.mipmaps.length;else if(P.isCompressedTexture&&Array.isArray(P.image))return V.mipmaps.length;else return 1}function C(P){let V=P.target;if(V.removeEventListener("dispose",C),y(V),V.isVideoTexture)N.delete(V)}function A(P){let V=P.target;V.removeEventListener("dispose",A),z(V)}function y(P){let V=Z.get(P);if(V.__webglInit===void 0)return;let h=P.source,t=D.get(h);if(t){let Q0=t[V.__cacheKey];if(Q0.usedTimes--,Q0.usedTimes===0)k(P);if(Object.keys(t).length===0)D.delete(h)}Z.remove(P)}function k(P){let V=Z.get(P);J.deleteTexture(V.__webglTexture);let h=P.source,t=D.get(h);delete t[V.__cacheKey],X.memory.textures--}function z(P){let V=Z.get(P);if(P.depthTexture)P.depthTexture.dispose(),Z.remove(P.depthTexture);if(P.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(V.__webglFramebuffer[t]))for(let Q0=0;Q0<V.__webglFramebuffer[t].length;Q0++)J.deleteFramebuffer(V.__webglFramebuffer[t][Q0]);else J.deleteFramebuffer(V.__webglFramebuffer[t]);if(V.__webglDepthbuffer)J.deleteRenderbuffer(V.__webglDepthbuffer[t])}else{if(Array.isArray(V.__webglFramebuffer))for(let t=0;t<V.__webglFramebuffer.length;t++)J.deleteFramebuffer(V.__webglFramebuffer[t]);else J.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer)J.deleteRenderbuffer(V.__webglDepthbuffer);if(V.__webglMultisampledFramebuffer)J.deleteFramebuffer(V.__webglMultisampledFramebuffer);if(V.__webglColorRenderbuffer){for(let t=0;t<V.__webglColorRenderbuffer.length;t++)if(V.__webglColorRenderbuffer[t])J.deleteRenderbuffer(V.__webglColorRenderbuffer[t])}if(V.__webglDepthRenderbuffer)J.deleteRenderbuffer(V.__webglDepthRenderbuffer)}let h=P.textures;for(let t=0,Q0=h.length;t<Q0;t++){let i=Z.get(h[t]);if(i.__webglTexture)J.deleteTexture(i.__webglTexture),X.memory.textures--;Z.remove(h[t])}Z.remove(P)}let T=0;function b(){T=0}function x(){let P=T;if(P>=K.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+K.maxTextures);return T+=1,P}function m(P){let V=[];return V.push(P.wrapS),V.push(P.wrapT),V.push(P.wrapR||0),V.push(P.magFilter),V.push(P.minFilter),V.push(P.anisotropy),V.push(P.internalFormat),V.push(P.format),V.push(P.type),V.push(P.generateMipmaps),V.push(P.premultiplyAlpha),V.push(P.flipY),V.push(P.unpackAlignment),V.push(P.colorSpace),V.join()}function n(P,V){let h=Z.get(P);if(P.isVideoTexture)j0(P);if(P.isRenderTargetTexture===!1&&P.version>0&&h.__version!==P.version){let t=P.image;if(t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$0(h,P,V);return}}$.bindTexture(J.TEXTURE_2D,h.__webglTexture,J.TEXTURE0+V)}function d(P,V){let h=Z.get(P);if(P.version>0&&h.__version!==P.version){$0(h,P,V);return}$.bindTexture(J.TEXTURE_2D_ARRAY,h.__webglTexture,J.TEXTURE0+V)}function r(P,V){let h=Z.get(P);if(P.version>0&&h.__version!==P.version){$0(h,P,V);return}$.bindTexture(J.TEXTURE_3D,h.__webglTexture,J.TEXTURE0+V)}function l(P,V){let h=Z.get(P);if(P.version>0&&h.__version!==P.version){F0(h,P,V);return}$.bindTexture(J.TEXTURE_CUBE_MAP,h.__webglTexture,J.TEXTURE0+V)}let U0={[t6]:J.REPEAT,[oZ]:J.CLAMP_TO_EDGE,[aZ]:J.MIRRORED_REPEAT},X0={[V6]:J.NEAREST,[rZ]:J.NEAREST_MIPMAP_NEAREST,[e6]:J.NEAREST_MIPMAP_LINEAR,[p9]:J.LINEAR,[$7]:J.LINEAR_MIPMAP_NEAREST,[z6]:J.LINEAR_MIPMAP_LINEAR},c={[qK]:J.NEVER,[RK]:J.ALWAYS,[DK]:J.LESS,[iQ]:J.LEQUAL,[EK]:J.EQUAL,[FK]:J.GEQUAL,[GK]:J.GREATER,[OK]:J.NOTEQUAL};function q0(P,V){if(V.type===T9&&Q.has("OES_texture_float_linear")===!1&&(V.magFilter===p9||V.magFilter===$7||V.magFilter===e6||V.magFilter===z6||V.minFilter===p9||V.minFilter===$7||V.minFilter===e6||V.minFilter===z6))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(P,J.TEXTURE_WRAP_S,U0[V.wrapS]),J.texParameteri(P,J.TEXTURE_WRAP_T,U0[V.wrapT]),P===J.TEXTURE_3D||P===J.TEXTURE_2D_ARRAY)J.texParameteri(P,J.TEXTURE_WRAP_R,U0[V.wrapR]);if(J.texParameteri(P,J.TEXTURE_MAG_FILTER,X0[V.magFilter]),J.texParameteri(P,J.TEXTURE_MIN_FILTER,X0[V.minFilter]),V.compareFunction)J.texParameteri(P,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(P,J.TEXTURE_COMPARE_FUNC,c[V.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(V.magFilter===V6)return;if(V.minFilter!==e6&&V.minFilter!==z6)return;if(V.type===T9&&Q.has("OES_texture_float_linear")===!1)return;if(V.anisotropy>1||Z.get(V).__currentAnisotropy){let h=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(P,h.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(V.anisotropy,K.getMaxAnisotropy())),Z.get(V).__currentAnisotropy=V.anisotropy}}}function g(P,V){let h=!1;if(P.__webglInit===void 0)P.__webglInit=!0,V.addEventListener("dispose",C);let t=V.source,Q0=D.get(t);if(Q0===void 0)Q0={},D.set(t,Q0);let i=m(V);if(i!==P.__cacheKey){if(Q0[i]===void 0)Q0[i]={texture:J.createTexture(),usedTimes:0},X.memory.textures++,h=!0;Q0[i].usedTimes++;let f0=Q0[P.__cacheKey];if(f0!==void 0){if(Q0[P.__cacheKey].usedTimes--,f0.usedTimes===0)k(V)}P.__cacheKey=i,P.__webglTexture=Q0[i].texture}return h}function $0(P,V,h){let t=J.TEXTURE_2D;if(V.isDataArrayTexture||V.isCompressedArrayTexture)t=J.TEXTURE_2D_ARRAY;if(V.isData3DTexture)t=J.TEXTURE_3D;let Q0=g(P,V),i=V.source;$.bindTexture(t,P.__webglTexture,J.TEXTURE0+h);let f0=Z.get(i);if(i.version!==f0.__version||Q0===!0){$.activeTexture(J.TEXTURE0+h);let M0=t0.getPrimaries(t0.workingColorSpace),I0=V.colorSpace===m9?null:t0.getPrimaries(V.colorSpace),g0=V.colorSpace===m9||M0===I0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,V.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,V.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,g0);let D0=R(V.image,!1,K.maxTextureSize);D0=E0(V,D0);let _0=Y.convert(V.format,V.colorSpace),n0=Y.convert(V.type),h0=M(V.internalFormat,_0,n0,V.colorSpace,V.isVideoTexture);q0(t,V);let P0,d0=V.mipmaps,s0=V.isVideoTexture!==!0,D8=f0.__version===void 0||Q0===!0,j=i.dataReady,N0=S(V,D0);if(V.isDepthTexture){if(h0=I(V.format===$J,V.type),D8)if(s0)$.texStorage2D(J.TEXTURE_2D,1,h0,D0.width,D0.height);else $.texImage2D(J.TEXTURE_2D,0,h0,D0.width,D0.height,0,_0,n0,null)}else if(V.isDataTexture)if(d0.length>0){if(s0&&D8)$.texStorage2D(J.TEXTURE_2D,N0,h0,d0[0].width,d0[0].height);for(let a=0,e=d0.length;a<e;a++)if(P0=d0[a],s0){if(j)$.texSubImage2D(J.TEXTURE_2D,a,0,0,P0.width,P0.height,_0,n0,P0.data)}else $.texImage2D(J.TEXTURE_2D,a,h0,P0.width,P0.height,0,_0,n0,P0.data);V.generateMipmaps=!1}else if(s0){if(D8)$.texStorage2D(J.TEXTURE_2D,N0,h0,D0.width,D0.height);if(j)$.texSubImage2D(J.TEXTURE_2D,0,0,0,D0.width,D0.height,_0,n0,D0.data)}else $.texImage2D(J.TEXTURE_2D,0,h0,D0.width,D0.height,0,_0,n0,D0.data);else if(V.isCompressedTexture)if(V.isCompressedArrayTexture){if(s0&&D8)$.texStorage3D(J.TEXTURE_2D_ARRAY,N0,h0,d0[0].width,d0[0].height,D0.depth);for(let a=0,e=d0.length;a<e;a++)if(P0=d0[a],V.format!==K9)if(_0!==null)if(s0){if(j)if(V.layerUpdates.size>0){let B0=I$(P0.width,P0.height,V.format,V.type);for(let L0 of V.layerUpdates){let u0=P0.data.subarray(L0*B0/P0.data.BYTES_PER_ELEMENT,(L0+1)*B0/P0.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,a,0,0,L0,P0.width,P0.height,1,_0,u0)}V.clearLayerUpdates()}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,a,0,0,0,P0.width,P0.height,D0.depth,_0,P0.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,a,h0,P0.width,P0.height,D0.depth,0,P0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(s0){if(j)$.texSubImage3D(J.TEXTURE_2D_ARRAY,a,0,0,0,P0.width,P0.height,D0.depth,_0,n0,P0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,a,h0,P0.width,P0.height,D0.depth,0,_0,n0,P0.data)}else{if(s0&&D8)$.texStorage2D(J.TEXTURE_2D,N0,h0,d0[0].width,d0[0].height);for(let a=0,e=d0.length;a<e;a++)if(P0=d0[a],V.format!==K9)if(_0!==null)if(s0){if(j)$.compressedTexSubImage2D(J.TEXTURE_2D,a,0,0,P0.width,P0.height,_0,P0.data)}else $.compressedTexImage2D(J.TEXTURE_2D,a,h0,P0.width,P0.height,0,P0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(s0){if(j)$.texSubImage2D(J.TEXTURE_2D,a,0,0,P0.width,P0.height,_0,n0,P0.data)}else $.texImage2D(J.TEXTURE_2D,a,h0,P0.width,P0.height,0,_0,n0,P0.data)}else if(V.isDataArrayTexture)if(s0){if(D8)$.texStorage3D(J.TEXTURE_2D_ARRAY,N0,h0,D0.width,D0.height,D0.depth);if(j)if(V.layerUpdates.size>0){let a=I$(D0.width,D0.height,V.format,V.type);for(let e of V.layerUpdates){let B0=D0.data.subarray(e*a/D0.data.BYTES_PER_ELEMENT,(e+1)*a/D0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,e,D0.width,D0.height,1,_0,n0,B0)}V.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,D0.width,D0.height,D0.depth,_0,n0,D0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,h0,D0.width,D0.height,D0.depth,0,_0,n0,D0.data);else if(V.isData3DTexture)if(s0){if(D8)$.texStorage3D(J.TEXTURE_3D,N0,h0,D0.width,D0.height,D0.depth);if(j)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,D0.width,D0.height,D0.depth,_0,n0,D0.data)}else $.texImage3D(J.TEXTURE_3D,0,h0,D0.width,D0.height,D0.depth,0,_0,n0,D0.data);else if(V.isFramebufferTexture){if(D8)if(s0)$.texStorage2D(J.TEXTURE_2D,N0,h0,D0.width,D0.height);else{let{width:a,height:e}=D0;for(let B0=0;B0<N0;B0++)$.texImage2D(J.TEXTURE_2D,B0,h0,a,e,0,_0,n0,null),a>>=1,e>>=1}}else if(d0.length>0){if(s0&&D8){let a=A0(d0[0]);$.texStorage2D(J.TEXTURE_2D,N0,h0,a.width,a.height)}for(let a=0,e=d0.length;a<e;a++)if(P0=d0[a],s0){if(j)$.texSubImage2D(J.TEXTURE_2D,a,0,0,_0,n0,P0)}else $.texImage2D(J.TEXTURE_2D,a,h0,_0,n0,P0);V.generateMipmaps=!1}else if(s0){if(D8){let a=A0(D0);$.texStorage2D(J.TEXTURE_2D,N0,h0,a.width,a.height)}if(j)$.texSubImage2D(J.TEXTURE_2D,0,0,0,_0,n0,D0)}else $.texImage2D(J.TEXTURE_2D,0,h0,_0,n0,D0);if(G(V))O(t);if(f0.__version=i.version,V.onUpdate)V.onUpdate(V)}P.__version=V.version}function F0(P,V,h){if(V.image.length!==6)return;let t=g(P,V),Q0=V.source;$.bindTexture(J.TEXTURE_CUBE_MAP,P.__webglTexture,J.TEXTURE0+h);let i=Z.get(Q0);if(Q0.version!==i.__version||t===!0){$.activeTexture(J.TEXTURE0+h);let f0=t0.getPrimaries(t0.workingColorSpace),M0=V.colorSpace===m9?null:t0.getPrimaries(V.colorSpace),I0=V.colorSpace===m9||f0===M0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,V.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,V.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,I0);let g0=V.isCompressedTexture||V.image[0].isCompressedTexture,D0=V.image[0]&&V.image[0].isDataTexture,_0=[];for(let e=0;e<6;e++){if(!g0&&!D0)_0[e]=R(V.image[e],!0,K.maxCubemapSize);else _0[e]=D0?V.image[e].image:V.image[e];_0[e]=E0(V,_0[e])}let n0=_0[0],h0=Y.convert(V.format,V.colorSpace),P0=Y.convert(V.type),d0=M(V.internalFormat,h0,P0,V.colorSpace),s0=V.isVideoTexture!==!0,D8=i.__version===void 0||t===!0,j=Q0.dataReady,N0=S(V,n0);q0(J.TEXTURE_CUBE_MAP,V);let a;if(g0){if(s0&&D8)$.texStorage2D(J.TEXTURE_CUBE_MAP,N0,d0,n0.width,n0.height);for(let e=0;e<6;e++){a=_0[e].mipmaps;for(let B0=0;B0<a.length;B0++){let L0=a[B0];if(V.format!==K9)if(h0!==null)if(s0){if(j)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0,0,0,L0.width,L0.height,h0,L0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0,d0,L0.width,L0.height,0,L0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(s0){if(j)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0,0,0,L0.width,L0.height,h0,P0,L0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0,d0,L0.width,L0.height,0,h0,P0,L0.data)}}}else{if(a=V.mipmaps,s0&&D8){if(a.length>0)N0++;let e=A0(_0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,N0,d0,e.width,e.height)}for(let e=0;e<6;e++)if(D0){if(s0){if(j)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,_0[e].width,_0[e].height,h0,P0,_0[e].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,d0,_0[e].width,_0[e].height,0,h0,P0,_0[e].data);for(let B0=0;B0<a.length;B0++){let u0=a[B0].image[e].image;if(s0){if(j)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0+1,0,0,u0.width,u0.height,h0,P0,u0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0+1,d0,u0.width,u0.height,0,h0,P0,u0.data)}}else{if(s0){if(j)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,h0,P0,_0[e])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,d0,h0,P0,_0[e]);for(let B0=0;B0<a.length;B0++){let L0=a[B0];if(s0){if(j)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0+1,0,0,h0,P0,L0.image[e])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,B0+1,d0,h0,P0,L0.image[e])}}}if(G(V))O(J.TEXTURE_CUBE_MAP);if(i.__version=Q0.version,V.onUpdate)V.onUpdate(V)}P.__version=V.version}function G0(P,V,h,t,Q0,i){let f0=Y.convert(h.format,h.colorSpace),M0=Y.convert(h.type),I0=M(h.internalFormat,f0,M0,h.colorSpace),g0=Z.get(V),D0=Z.get(h);if(D0.__renderTarget=V,!g0.__hasExternalTextures){let _0=Math.max(1,V.width>>i),n0=Math.max(1,V.height>>i);if(Q0===J.TEXTURE_3D||Q0===J.TEXTURE_2D_ARRAY)$.texImage3D(Q0,i,I0,_0,n0,V.depth,0,f0,M0,null);else $.texImage2D(Q0,i,I0,_0,n0,0,f0,M0,null)}if($.bindFramebuffer(J.FRAMEBUFFER,P),J0(V))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,t,Q0,D0.__webglTexture,0,z0(V));else if(Q0===J.TEXTURE_2D||Q0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&Q0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,t,Q0,D0.__webglTexture,i);$.bindFramebuffer(J.FRAMEBUFFER,null)}function Y0(P,V,h){if(J.bindRenderbuffer(J.RENDERBUFFER,P),V.depthBuffer){let t=V.depthTexture,Q0=t&&t.isDepthTexture?t.type:null,i=I(V.stencilBuffer,Q0),f0=V.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,M0=z0(V);if(J0(V))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,M0,i,V.width,V.height);else if(h)J.renderbufferStorageMultisample(J.RENDERBUFFER,M0,i,V.width,V.height);else J.renderbufferStorage(J.RENDERBUFFER,i,V.width,V.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,f0,J.RENDERBUFFER,P)}else{let t=V.textures;for(let Q0=0;Q0<t.length;Q0++){let i=t[Q0],f0=Y.convert(i.format,i.colorSpace),M0=Y.convert(i.type),I0=M(i.internalFormat,f0,M0,i.colorSpace),g0=z0(V);if(h&&J0(V)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,g0,I0,V.width,V.height);else if(J0(V))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,g0,I0,V.width,V.height);else J.renderbufferStorage(J.RENDERBUFFER,I0,V.width,V.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function O0(P,V){if(V&&V.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if($.bindFramebuffer(J.FRAMEBUFFER,P),!(V.depthTexture&&V.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let t=Z.get(V.depthTexture);if(t.__renderTarget=V,!t.__webglTexture||V.depthTexture.image.width!==V.width||V.depthTexture.image.height!==V.height)V.depthTexture.image.width=V.width,V.depthTexture.image.height=V.height,V.depthTexture.needsUpdate=!0;n(V.depthTexture,0);let Q0=t.__webglTexture,i=z0(V);if(V.depthTexture.format===Z7)if(J0(V))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,Q0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,Q0,0);else if(V.depthTexture.format===$J)if(J0(V))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,Q0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,Q0,0);else throw new Error("Unknown depthTexture format")}function y0(P){let V=Z.get(P),h=P.isWebGLCubeRenderTarget===!0;if(V.__boundDepthTexture!==P.depthTexture){let t=P.depthTexture;if(V.__depthDisposeCallback)V.__depthDisposeCallback();if(t){let Q0=()=>{delete V.__boundDepthTexture,delete V.__depthDisposeCallback,t.removeEventListener("dispose",Q0)};t.addEventListener("dispose",Q0),V.__depthDisposeCallback=Q0}V.__boundDepthTexture=t}if(P.depthTexture&&!V.__autoAllocateDepthBuffer){if(h)throw new Error("target.depthTexture not supported in Cube render targets");O0(V.__webglFramebuffer,P)}else if(h){V.__webglDepthbuffer=[];for(let t=0;t<6;t++)if($.bindFramebuffer(J.FRAMEBUFFER,V.__webglFramebuffer[t]),V.__webglDepthbuffer[t]===void 0)V.__webglDepthbuffer[t]=J.createRenderbuffer(),Y0(V.__webglDepthbuffer[t],P,!1);else{let Q0=P.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,i=V.__webglDepthbuffer[t];J.bindRenderbuffer(J.RENDERBUFFER,i),J.framebufferRenderbuffer(J.FRAMEBUFFER,Q0,J.RENDERBUFFER,i)}}else if($.bindFramebuffer(J.FRAMEBUFFER,V.__webglFramebuffer),V.__webglDepthbuffer===void 0)V.__webglDepthbuffer=J.createRenderbuffer(),Y0(V.__webglDepthbuffer,P,!1);else{let t=P.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Q0=V.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,Q0),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,Q0)}$.bindFramebuffer(J.FRAMEBUFFER,null)}function S0(P,V,h){let t=Z.get(P);if(V!==void 0)G0(t.__webglFramebuffer,P,P.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(h!==void 0)y0(P)}function o(P){let V=P.texture,h=Z.get(P),t=Z.get(V);P.addEventListener("dispose",A);let Q0=P.textures,i=P.isWebGLCubeRenderTarget===!0,f0=Q0.length>1;if(!f0){if(t.__webglTexture===void 0)t.__webglTexture=J.createTexture();t.__version=V.version,X.memory.textures++}if(i){h.__webglFramebuffer=[];for(let M0=0;M0<6;M0++)if(V.mipmaps&&V.mipmaps.length>0){h.__webglFramebuffer[M0]=[];for(let I0=0;I0<V.mipmaps.length;I0++)h.__webglFramebuffer[M0][I0]=J.createFramebuffer()}else h.__webglFramebuffer[M0]=J.createFramebuffer()}else{if(V.mipmaps&&V.mipmaps.length>0){h.__webglFramebuffer=[];for(let M0=0;M0<V.mipmaps.length;M0++)h.__webglFramebuffer[M0]=J.createFramebuffer()}else h.__webglFramebuffer=J.createFramebuffer();if(f0)for(let M0=0,I0=Q0.length;M0<I0;M0++){let g0=Z.get(Q0[M0]);if(g0.__webglTexture===void 0)g0.__webglTexture=J.createTexture(),X.memory.textures++}if(P.samples>0&&J0(P)===!1){h.__webglMultisampledFramebuffer=J.createFramebuffer(),h.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,h.__webglMultisampledFramebuffer);for(let M0=0;M0<Q0.length;M0++){let I0=Q0[M0];h.__webglColorRenderbuffer[M0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,h.__webglColorRenderbuffer[M0]);let g0=Y.convert(I0.format,I0.colorSpace),D0=Y.convert(I0.type),_0=M(I0.internalFormat,g0,D0,I0.colorSpace,P.isXRRenderTarget===!0),n0=z0(P);J.renderbufferStorageMultisample(J.RENDERBUFFER,n0,_0,P.width,P.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+M0,J.RENDERBUFFER,h.__webglColorRenderbuffer[M0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),P.depthBuffer)h.__webglDepthRenderbuffer=J.createRenderbuffer(),Y0(h.__webglDepthRenderbuffer,P,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(i){$.bindTexture(J.TEXTURE_CUBE_MAP,t.__webglTexture),q0(J.TEXTURE_CUBE_MAP,V);for(let M0=0;M0<6;M0++)if(V.mipmaps&&V.mipmaps.length>0)for(let I0=0;I0<V.mipmaps.length;I0++)G0(h.__webglFramebuffer[M0][I0],P,V,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,I0);else G0(h.__webglFramebuffer[M0],P,V,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0);if(G(V))O(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(f0){for(let M0=0,I0=Q0.length;M0<I0;M0++){let g0=Q0[M0],D0=Z.get(g0);if($.bindTexture(J.TEXTURE_2D,D0.__webglTexture),q0(J.TEXTURE_2D,g0),G0(h.__webglFramebuffer,P,g0,J.COLOR_ATTACHMENT0+M0,J.TEXTURE_2D,0),G(g0))O(J.TEXTURE_2D)}$.unbindTexture()}else{let M0=J.TEXTURE_2D;if(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)M0=P.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(M0,t.__webglTexture),q0(M0,V),V.mipmaps&&V.mipmaps.length>0)for(let I0=0;I0<V.mipmaps.length;I0++)G0(h.__webglFramebuffer[I0],P,V,J.COLOR_ATTACHMENT0,M0,I0);else G0(h.__webglFramebuffer,P,V,J.COLOR_ATTACHMENT0,M0,0);if(G(V))O(M0);$.unbindTexture()}if(P.depthBuffer)y0(P)}function K0(P){let V=P.textures;for(let h=0,t=V.length;h<t;h++){let Q0=V[h];if(G(Q0)){let i=B(P),f0=Z.get(Q0).__webglTexture;$.bindTexture(i,f0),O(i),$.unbindTexture()}}}let _=[],k0=[];function Z0(P){if(P.samples>0){if(J0(P)===!1){let{textures:V,width:h,height:t}=P,Q0=J.COLOR_BUFFER_BIT,i=P.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,f0=Z.get(P),M0=V.length>1;if(M0)for(let I0=0;I0<V.length;I0++)$.bindFramebuffer(J.FRAMEBUFFER,f0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+I0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,f0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+I0,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,f0.__webglMultisampledFramebuffer),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,f0.__webglFramebuffer);for(let I0=0;I0<V.length;I0++){if(P.resolveDepthBuffer){if(P.depthBuffer)Q0|=J.DEPTH_BUFFER_BIT;if(P.stencilBuffer&&P.resolveStencilBuffer)Q0|=J.STENCIL_BUFFER_BIT}if(M0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,f0.__webglColorRenderbuffer[I0]);let g0=Z.get(V[I0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,g0,0)}if(J.blitFramebuffer(0,0,h,t,0,0,h,t,Q0,J.NEAREST),H===!0){if(_.length=0,k0.length=0,_.push(J.COLOR_ATTACHMENT0+I0),P.depthBuffer&&P.resolveDepthBuffer===!1)_.push(i),k0.push(i),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,k0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,_)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),M0)for(let I0=0;I0<V.length;I0++){$.bindFramebuffer(J.FRAMEBUFFER,f0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+I0,J.RENDERBUFFER,f0.__webglColorRenderbuffer[I0]);let g0=Z.get(V[I0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,f0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+I0,J.TEXTURE_2D,g0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,f0.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&H){let V=P.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[V])}}}function z0(P){return Math.min(K.maxSamples,P.samples)}function J0(P){let V=Z.get(P);return P.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&V.__useRenderToTexture!==!1}function j0(P){let V=X.render.frame;if(N.get(P)!==V)N.set(P,V),P.update()}function E0(P,V){let{colorSpace:h,format:t,type:Q0}=P;if(P.isCompressedTexture===!0||P.isVideoTexture===!0)return V;if(h!==ZJ&&h!==m9)if(t0.getTransfer(h)===H8){if(t!==K9||Q0!==P9)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",h);return V}function A0(P){if(typeof HTMLImageElement!=="undefined"&&P instanceof HTMLImageElement)W.width=P.naturalWidth||P.width,W.height=P.naturalHeight||P.height;else if(typeof VideoFrame!=="undefined"&&P instanceof VideoFrame)W.width=P.displayWidth,W.height=P.displayHeight;else W.width=P.width,W.height=P.height;return W}this.allocateTextureUnit=x,this.resetTextureUnits=b,this.setTexture2D=n,this.setTexture2DArray=d,this.setTexture3D=r,this.setTextureCube=l,this.rebindTextures=S0,this.setupRenderTarget=o,this.updateRenderTargetMipmap=K0,this.updateMultisampleRenderTarget=Z0,this.setupDepthRenderbuffer=y0,this.setupFrameBufferTexture=G0,this.useMultisampledRTT=J0}function MN(J,Q){function $(Z,K=m9){let Y,X=t0.getTransfer(K);if(Z===P9)return J.UNSIGNED_BYTE;if(Z===FQ)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===RQ)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===JK)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===tZ)return J.BYTE;if(Z===eZ)return J.SHORT;if(Z===JJ)return J.UNSIGNED_SHORT;if(Z===OQ)return J.INT;if(Z===L6)return J.UNSIGNED_INT;if(Z===T9)return J.FLOAT;if(Z===QJ)return J.HALF_FLOAT;if(Z===QK)return J.ALPHA;if(Z===$K)return J.RGB;if(Z===K9)return J.RGBA;if(Z===ZK)return J.LUMINANCE;if(Z===KK)return J.LUMINANCE_ALPHA;if(Z===Z7)return J.DEPTH_COMPONENT;if(Z===$J)return J.DEPTH_STENCIL;if(Z===YK)return J.RED;if(Z===MQ)return J.RED_INTEGER;if(Z===UK)return J.RG;if(Z===kQ)return J.RG_INTEGER;if(Z===VQ)return J.RGBA_INTEGER;if(Z===K7||Z===Y7||Z===U7||Z===X7)if(X===H8)if(Y=Q.get("WEBGL_compressed_texture_s3tc_srgb"),Y!==null){if(Z===K7)return Y.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===Y7)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===U7)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===X7)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Y=Q.get("WEBGL_compressed_texture_s3tc"),Y!==null){if(Z===K7)return Y.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===Y7)return Y.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===U7)return Y.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===X7)return Y.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===zQ||Z===LQ||Z===BQ||Z===IQ)if(Y=Q.get("WEBGL_compressed_texture_pvrtc"),Y!==null){if(Z===zQ)return Y.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===LQ)return Y.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===BQ)return Y.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===IQ)return Y.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===_Q||Z===CQ||Z===wQ)if(Y=Q.get("WEBGL_compressed_texture_etc"),Y!==null){if(Z===_Q||Z===CQ)return X===H8?Y.COMPRESSED_SRGB8_ETC2:Y.COMPRESSED_RGB8_ETC2;if(Z===wQ)return X===H8?Y.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Y.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(Z===AQ||Z===PQ||Z===TQ||Z===SQ||Z===jQ||Z===yQ||Z===fQ||Z===vQ||Z===bQ||Z===hQ||Z===xQ||Z===gQ||Z===pQ||Z===mQ)if(Y=Q.get("WEBGL_compressed_texture_astc"),Y!==null){if(Z===AQ)return X===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Y.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===PQ)return X===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Y.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===TQ)return X===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Y.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===SQ)return X===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Y.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===jQ)return X===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Y.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===yQ)return X===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Y.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===fQ)return X===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Y.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===vQ)return X===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Y.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===bQ)return X===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Y.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===hQ)return X===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Y.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===xQ)return X===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Y.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===gQ)return X===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Y.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===pQ)return X===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Y.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===mQ)return X===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Y.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===W7||Z===dQ||Z===uQ)if(Y=Q.get("EXT_texture_compression_bptc"),Y!==null){if(Z===W7)return X===H8?Y.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Y.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===dQ)return Y.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===uQ)return Y.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===XK||Z===lQ||Z===cQ||Z===sQ)if(Y=Q.get("EXT_texture_compression_rgtc"),Y!==null){if(Z===W7)return Y.COMPRESSED_RED_RGTC1_EXT;if(Z===lQ)return Y.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===cQ)return Y.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===sQ)return Y.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===B6)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var kN={type:"move"};class j7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new o0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new o0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new o0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,Y=null,X=this._targetRay,U=this._grip,H=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(H&&J.hand){Y=!0;for(let F of J.hand.values()){let R=Q.getJointPose(F,$),G=this._getHandJoint(H,F);if(R!==null)G.matrix.fromArray(R.transform.matrix),G.matrix.decompose(G.position,G.rotation,G.scale),G.matrixWorldNeedsUpdate=!0,G.jointRadius=R.radius;G.visible=R!==null}let W=H.joints["index-finger-tip"],N=H.joints["thumb-tip"],q=W.position.distanceTo(N.position),D=0.02,E=0.005;if(H.inputState.pinching&&q>D+E)H.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!H.inputState.pinching&&q<=D-E)H.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(U!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(U.matrix.fromArray(K.transform.matrix),U.matrix.decompose(U.position,U.rotation,U.scale),U.matrixWorldNeedsUpdate=!0,K.linearVelocity)U.hasLinearVelocity=!0,U.linearVelocity.copy(K.linearVelocity);else U.hasLinearVelocity=!1;if(K.angularVelocity)U.hasAngularVelocity=!0,U.angularVelocity.copy(K.angularVelocity);else U.hasAngularVelocity=!1}}if(X!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(X.matrix.fromArray(Z.transform.matrix),X.matrix.decompose(X.position,X.rotation,X.scale),X.matrixWorldNeedsUpdate=!0,Z.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(Z.linearVelocity);else X.hasLinearVelocity=!1;if(Z.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(Z.angularVelocity);else X.hasAngularVelocity=!1;this.dispatchEvent(kN)}}}if(X!==null)X.visible=Z!==null;if(U!==null)U.visible=K!==null;if(H!==null)H.visible=Y!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new o0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var VN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zN=`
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

}`;class DY{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q,$){if(this.texture===null){let Z=new A8,K=J.properties.get(Z);if(K.__webglTexture=Q.texture,Q.depthNear!==$.depthNear||Q.depthFar!==$.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new Y9({vertexShader:VN,fragmentShader:zN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new s(new S8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class EY extends F9{constructor(J,Q){super();let $=this,Z=null,K=1,Y=null,X="local-floor",U=1,H=null,W=null,N=null,q=null,D=null,E=null,F=new DY,R=Q.getContextAttributes(),G=null,O=null,B=[],M=[],I=new H0,S=null,C=new _8;C.viewport=new U8;let A=new _8;A.viewport=new U8;let y=[C,A],k=new z$,z=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(g){let $0=B[g];if($0===void 0)$0=new j7,B[g]=$0;return $0.getTargetRaySpace()},this.getControllerGrip=function(g){let $0=B[g];if($0===void 0)$0=new j7,B[g]=$0;return $0.getGripSpace()},this.getHand=function(g){let $0=B[g];if($0===void 0)$0=new j7,B[g]=$0;return $0.getHandSpace()};function b(g){let $0=M.indexOf(g.inputSource);if($0===-1)return;let F0=B[$0];if(F0!==void 0)F0.update(g.inputSource,g.frame,H||Y),F0.dispatchEvent({type:g.type,data:g.inputSource})}function x(){Z.removeEventListener("select",b),Z.removeEventListener("selectstart",b),Z.removeEventListener("selectend",b),Z.removeEventListener("squeeze",b),Z.removeEventListener("squeezestart",b),Z.removeEventListener("squeezeend",b),Z.removeEventListener("end",x),Z.removeEventListener("inputsourceschange",m);for(let g=0;g<B.length;g++){let $0=M[g];if($0===null)continue;M[g]=null,B[g].disconnect($0)}z=null,T=null,F.reset(),J.setRenderTarget(G),D=null,q=null,N=null,Z=null,O=null,q0.stop(),$.isPresenting=!1,J.setPixelRatio(S),J.setSize(I.width,I.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(g){if(K=g,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(g){if(X=g,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return H||Y},this.setReferenceSpace=function(g){H=g},this.getBaseLayer=function(){return q!==null?q:D},this.getBinding=function(){return N},this.getFrame=function(){return E},this.getSession=function(){return Z},this.setSession=async function(g){if(Z=g,Z!==null){if(G=J.getRenderTarget(),Z.addEventListener("select",b),Z.addEventListener("selectstart",b),Z.addEventListener("selectend",b),Z.addEventListener("squeeze",b),Z.addEventListener("squeezestart",b),Z.addEventListener("squeezeend",b),Z.addEventListener("end",x),Z.addEventListener("inputsourceschange",m),R.xrCompatible!==!0)await Q.makeXRCompatible();if(S=J.getPixelRatio(),J.getSize(I),!(Z.enabledFeatures!==void 0&&Z.enabledFeatures.includes("layers"))){let F0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:K};D=new XRWebGLLayer(Z,Q,F0),Z.updateRenderState({baseLayer:D}),J.setPixelRatio(1),J.setSize(D.framebufferWidth,D.framebufferHeight,!1),O=new R9(D.framebufferWidth,D.framebufferHeight,{format:K9,type:P9,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil})}else{let F0=null,G0=null,Y0=null;if(R.depth)Y0=R.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,F0=R.stencil?$J:Z7,G0=R.stencil?B6:L6;let O0={colorFormat:Q.RGBA8,depthFormat:Y0,scaleFactor:K};N=new XRWebGLBinding(Z,Q),q=N.createProjectionLayer(O0),Z.updateRenderState({layers:[q]}),J.setPixelRatio(1),J.setSize(q.textureWidth,q.textureHeight,!1),O=new R9(q.textureWidth,q.textureHeight,{format:K9,type:P9,depthTexture:new R7(q.textureWidth,q.textureHeight,G0,void 0,void 0,void 0,void 0,void 0,void 0,F0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:q.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(U),H=null,Y=await Z.requestReferenceSpace(X),q0.setContext(Z),q0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return F.getDepthTexture()};function m(g){for(let $0=0;$0<g.removed.length;$0++){let F0=g.removed[$0],G0=M.indexOf(F0);if(G0>=0)M[G0]=null,B[G0].disconnect(F0)}for(let $0=0;$0<g.added.length;$0++){let F0=g.added[$0],G0=M.indexOf(F0);if(G0===-1){for(let O0=0;O0<B.length;O0++)if(O0>=M.length){M.push(F0),G0=O0;break}else if(M[O0]===null){M[O0]=F0,G0=O0;break}if(G0===-1)break}let Y0=B[G0];if(Y0)Y0.connect(F0)}}let n=new w,d=new w;function r(g,$0,F0){n.setFromMatrixPosition($0.matrixWorld),d.setFromMatrixPosition(F0.matrixWorld);let G0=n.distanceTo(d),Y0=$0.projectionMatrix.elements,O0=F0.projectionMatrix.elements,y0=Y0[14]/(Y0[10]-1),S0=Y0[14]/(Y0[10]+1),o=(Y0[9]+1)/Y0[5],K0=(Y0[9]-1)/Y0[5],_=(Y0[8]-1)/Y0[0],k0=(O0[8]+1)/O0[0],Z0=y0*_,z0=y0*k0,J0=G0/(-_+k0),j0=J0*-_;if($0.matrixWorld.decompose(g.position,g.quaternion,g.scale),g.translateX(j0),g.translateZ(J0),g.matrixWorld.compose(g.position,g.quaternion,g.scale),g.matrixWorldInverse.copy(g.matrixWorld).invert(),Y0[10]===-1)g.projectionMatrix.copy($0.projectionMatrix),g.projectionMatrixInverse.copy($0.projectionMatrixInverse);else{let E0=y0+J0,A0=S0+J0,P=Z0-j0,V=z0+(G0-j0),h=o*S0/A0*E0,t=K0*S0/A0*E0;g.projectionMatrix.makePerspective(P,V,h,t,E0,A0),g.projectionMatrixInverse.copy(g.projectionMatrix).invert()}}function l(g,$0){if($0===null)g.matrixWorld.copy(g.matrix);else g.matrixWorld.multiplyMatrices($0.matrixWorld,g.matrix);g.matrixWorldInverse.copy(g.matrixWorld).invert()}this.updateCamera=function(g){if(Z===null)return;let{near:$0,far:F0}=g;if(F.texture!==null){if(F.depthNear>0)$0=F.depthNear;if(F.depthFar>0)F0=F.depthFar}if(k.near=A.near=C.near=$0,k.far=A.far=C.far=F0,z!==k.near||T!==k.far)Z.updateRenderState({depthNear:k.near,depthFar:k.far}),z=k.near,T=k.far;C.layers.mask=g.layers.mask|2,A.layers.mask=g.layers.mask|4,k.layers.mask=C.layers.mask|A.layers.mask;let G0=g.parent,Y0=k.cameras;l(k,G0);for(let O0=0;O0<Y0.length;O0++)l(Y0[O0],G0);if(Y0.length===2)r(k,C,A);else k.projectionMatrix.copy(C.projectionMatrix);U0(g,k,G0)};function U0(g,$0,F0){if(F0===null)g.matrix.copy($0.matrixWorld);else g.matrix.copy(F0.matrixWorld),g.matrix.invert(),g.matrix.multiply($0.matrixWorld);if(g.matrix.decompose(g.position,g.quaternion,g.scale),g.updateMatrixWorld(!0),g.projectionMatrix.copy($0.projectionMatrix),g.projectionMatrixInverse.copy($0.projectionMatrixInverse),g.isPerspectiveCamera)g.fov=h9*2*Math.atan(1/g.projectionMatrix.elements[5]),g.zoom=1}this.getCamera=function(){return k},this.getFoveation=function(){if(q===null&&D===null)return;return U},this.setFoveation=function(g){if(U=g,q!==null)q.fixedFoveation=g;if(D!==null&&D.fixedFoveation!==void 0)D.fixedFoveation=g},this.hasDepthSensing=function(){return F.texture!==null},this.getDepthSensingMesh=function(){return F.getMesh(k)};let X0=null;function c(g,$0){if(W=$0.getViewerPose(H||Y),E=$0,W!==null){let F0=W.views;if(D!==null)J.setRenderTargetFramebuffer(O,D.framebuffer),J.setRenderTarget(O);let G0=!1;if(F0.length!==k.cameras.length)k.cameras.length=0,G0=!0;for(let O0=0;O0<F0.length;O0++){let y0=F0[O0],S0=null;if(D!==null)S0=D.getViewport(y0);else{let K0=N.getViewSubImage(q,y0);if(S0=K0.viewport,O0===0)J.setRenderTargetTextures(O,K0.colorTexture,q.ignoreDepthValues?void 0:K0.depthStencilTexture),J.setRenderTarget(O)}let o=y[O0];if(o===void 0)o=new _8,o.layers.enable(O0),o.viewport=new U8,y[O0]=o;if(o.matrix.fromArray(y0.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(y0.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(S0.x,S0.y,S0.width,S0.height),O0===0)k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale);if(G0===!0)k.cameras.push(o)}let Y0=Z.enabledFeatures;if(Y0&&Y0.includes("depth-sensing")){let O0=N.getDepthInformation(F0[0]);if(O0&&O0.isValid&&O0.texture)F.init(J,O0,Z.renderState)}}for(let F0=0;F0<B.length;F0++){let G0=M[F0],Y0=B[F0];if(G0!==null&&Y0!==void 0)Y0.update(G0,$0,H||Y)}if(X0)X0(g,$0);if($0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:$0});E=null}let q0=new $Y;q0.setAnimationLoop(c),this.setAnimationLoop=function(g){X0=g},this.dispose=function(){}}}var t9=new t8,LN=new N8;function BN(J,Q){function $(G,O){if(G.matrixAutoUpdate===!0)G.updateMatrix();O.value.copy(G.matrix)}function Z(G,O){if(O.color.getRGB(G.fogColor.value,$$(J)),O.isFog)G.fogNear.value=O.near,G.fogFar.value=O.far;else if(O.isFogExp2)G.fogDensity.value=O.density}function K(G,O,B,M,I){if(O.isMeshBasicMaterial)Y(G,O);else if(O.isMeshLambertMaterial)Y(G,O);else if(O.isMeshToonMaterial)Y(G,O),q(G,O);else if(O.isMeshPhongMaterial)Y(G,O),N(G,O);else if(O.isMeshStandardMaterial){if(Y(G,O),D(G,O),O.isMeshPhysicalMaterial)E(G,O,I)}else if(O.isMeshMatcapMaterial)Y(G,O),F(G,O);else if(O.isMeshDepthMaterial)Y(G,O);else if(O.isMeshDistanceMaterial)Y(G,O),R(G,O);else if(O.isMeshNormalMaterial)Y(G,O);else if(O.isLineBasicMaterial){if(X(G,O),O.isLineDashedMaterial)U(G,O)}else if(O.isPointsMaterial)H(G,O,B,M);else if(O.isSpriteMaterial)W(G,O);else if(O.isShadowMaterial)G.color.value.copy(O.color),G.opacity.value=O.opacity;else if(O.isShaderMaterial)O.uniformsNeedUpdate=!1}function Y(G,O){if(G.opacity.value=O.opacity,O.color)G.diffuse.value.copy(O.color);if(O.emissive)G.emissive.value.copy(O.emissive).multiplyScalar(O.emissiveIntensity);if(O.map)G.map.value=O.map,$(O.map,G.mapTransform);if(O.alphaMap)G.alphaMap.value=O.alphaMap,$(O.alphaMap,G.alphaMapTransform);if(O.bumpMap){if(G.bumpMap.value=O.bumpMap,$(O.bumpMap,G.bumpMapTransform),G.bumpScale.value=O.bumpScale,O.side===f8)G.bumpScale.value*=-1}if(O.normalMap){if(G.normalMap.value=O.normalMap,$(O.normalMap,G.normalMapTransform),G.normalScale.value.copy(O.normalScale),O.side===f8)G.normalScale.value.negate()}if(O.displacementMap)G.displacementMap.value=O.displacementMap,$(O.displacementMap,G.displacementMapTransform),G.displacementScale.value=O.displacementScale,G.displacementBias.value=O.displacementBias;if(O.emissiveMap)G.emissiveMap.value=O.emissiveMap,$(O.emissiveMap,G.emissiveMapTransform);if(O.specularMap)G.specularMap.value=O.specularMap,$(O.specularMap,G.specularMapTransform);if(O.alphaTest>0)G.alphaTest.value=O.alphaTest;let B=Q.get(O),M=B.envMap,I=B.envMapRotation;if(M){if(G.envMap.value=M,t9.copy(I),t9.x*=-1,t9.y*=-1,t9.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1)t9.y*=-1,t9.z*=-1;G.envMapRotation.value.setFromMatrix4(LN.makeRotationFromEuler(t9)),G.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,G.reflectivity.value=O.reflectivity,G.ior.value=O.ior,G.refractionRatio.value=O.refractionRatio}if(O.lightMap)G.lightMap.value=O.lightMap,G.lightMapIntensity.value=O.lightMapIntensity,$(O.lightMap,G.lightMapTransform);if(O.aoMap)G.aoMap.value=O.aoMap,G.aoMapIntensity.value=O.aoMapIntensity,$(O.aoMap,G.aoMapTransform)}function X(G,O){if(G.diffuse.value.copy(O.color),G.opacity.value=O.opacity,O.map)G.map.value=O.map,$(O.map,G.mapTransform)}function U(G,O){G.dashSize.value=O.dashSize,G.totalSize.value=O.dashSize+O.gapSize,G.scale.value=O.scale}function H(G,O,B,M){if(G.diffuse.value.copy(O.color),G.opacity.value=O.opacity,G.size.value=O.size*B,G.scale.value=M*0.5,O.map)G.map.value=O.map,$(O.map,G.uvTransform);if(O.alphaMap)G.alphaMap.value=O.alphaMap,$(O.alphaMap,G.alphaMapTransform);if(O.alphaTest>0)G.alphaTest.value=O.alphaTest}function W(G,O){if(G.diffuse.value.copy(O.color),G.opacity.value=O.opacity,G.rotation.value=O.rotation,O.map)G.map.value=O.map,$(O.map,G.mapTransform);if(O.alphaMap)G.alphaMap.value=O.alphaMap,$(O.alphaMap,G.alphaMapTransform);if(O.alphaTest>0)G.alphaTest.value=O.alphaTest}function N(G,O){G.specular.value.copy(O.specular),G.shininess.value=Math.max(O.shininess,0.0001)}function q(G,O){if(O.gradientMap)G.gradientMap.value=O.gradientMap}function D(G,O){if(G.metalness.value=O.metalness,O.metalnessMap)G.metalnessMap.value=O.metalnessMap,$(O.metalnessMap,G.metalnessMapTransform);if(G.roughness.value=O.roughness,O.roughnessMap)G.roughnessMap.value=O.roughnessMap,$(O.roughnessMap,G.roughnessMapTransform);if(O.envMap)G.envMapIntensity.value=O.envMapIntensity}function E(G,O,B){if(G.ior.value=O.ior,O.sheen>0){if(G.sheenColor.value.copy(O.sheenColor).multiplyScalar(O.sheen),G.sheenRoughness.value=O.sheenRoughness,O.sheenColorMap)G.sheenColorMap.value=O.sheenColorMap,$(O.sheenColorMap,G.sheenColorMapTransform);if(O.sheenRoughnessMap)G.sheenRoughnessMap.value=O.sheenRoughnessMap,$(O.sheenRoughnessMap,G.sheenRoughnessMapTransform)}if(O.clearcoat>0){if(G.clearcoat.value=O.clearcoat,G.clearcoatRoughness.value=O.clearcoatRoughness,O.clearcoatMap)G.clearcoatMap.value=O.clearcoatMap,$(O.clearcoatMap,G.clearcoatMapTransform);if(O.clearcoatRoughnessMap)G.clearcoatRoughnessMap.value=O.clearcoatRoughnessMap,$(O.clearcoatRoughnessMap,G.clearcoatRoughnessMapTransform);if(O.clearcoatNormalMap){if(G.clearcoatNormalMap.value=O.clearcoatNormalMap,$(O.clearcoatNormalMap,G.clearcoatNormalMapTransform),G.clearcoatNormalScale.value.copy(O.clearcoatNormalScale),O.side===f8)G.clearcoatNormalScale.value.negate()}}if(O.dispersion>0)G.dispersion.value=O.dispersion;if(O.iridescence>0){if(G.iridescence.value=O.iridescence,G.iridescenceIOR.value=O.iridescenceIOR,G.iridescenceThicknessMinimum.value=O.iridescenceThicknessRange[0],G.iridescenceThicknessMaximum.value=O.iridescenceThicknessRange[1],O.iridescenceMap)G.iridescenceMap.value=O.iridescenceMap,$(O.iridescenceMap,G.iridescenceMapTransform);if(O.iridescenceThicknessMap)G.iridescenceThicknessMap.value=O.iridescenceThicknessMap,$(O.iridescenceThicknessMap,G.iridescenceThicknessMapTransform)}if(O.transmission>0){if(G.transmission.value=O.transmission,G.transmissionSamplerMap.value=B.texture,G.transmissionSamplerSize.value.set(B.width,B.height),O.transmissionMap)G.transmissionMap.value=O.transmissionMap,$(O.transmissionMap,G.transmissionMapTransform);if(G.thickness.value=O.thickness,O.thicknessMap)G.thicknessMap.value=O.thicknessMap,$(O.thicknessMap,G.thicknessMapTransform);G.attenuationDistance.value=O.attenuationDistance,G.attenuationColor.value.copy(O.attenuationColor)}if(O.anisotropy>0){if(G.anisotropyVector.value.set(O.anisotropy*Math.cos(O.anisotropyRotation),O.anisotropy*Math.sin(O.anisotropyRotation)),O.anisotropyMap)G.anisotropyMap.value=O.anisotropyMap,$(O.anisotropyMap,G.anisotropyMapTransform)}if(G.specularIntensity.value=O.specularIntensity,G.specularColor.value.copy(O.specularColor),O.specularColorMap)G.specularColorMap.value=O.specularColorMap,$(O.specularColorMap,G.specularColorMapTransform);if(O.specularIntensityMap)G.specularIntensityMap.value=O.specularIntensityMap,$(O.specularIntensityMap,G.specularIntensityMapTransform)}function F(G,O){if(O.matcap)G.matcap.value=O.matcap}function R(G,O){let B=Q.get(O).light;G.referencePosition.value.setFromMatrixPosition(B.matrixWorld),G.nearDistance.value=B.shadow.camera.near,G.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function IN(J,Q,$,Z){let K={},Y={},X=[],U=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function H(B,M){let I=M.program;Z.uniformBlockBinding(B,I)}function W(B,M){let I=K[B.id];if(I===void 0)F(B),I=N(B),K[B.id]=I,B.addEventListener("dispose",G);let S=M.program;Z.updateUBOMapping(B,S);let C=Q.render.frame;if(Y[B.id]!==C)D(B),Y[B.id]=C}function N(B){let M=q();B.__bindingPointIndex=M;let I=J.createBuffer(),S=B.__size,C=B.usage;return J.bindBuffer(J.UNIFORM_BUFFER,I),J.bufferData(J.UNIFORM_BUFFER,S,C),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,M,I),I}function q(){for(let B=0;B<U;B++)if(X.indexOf(B)===-1)return X.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function D(B){let M=K[B.id],I=B.uniforms,S=B.__cache;J.bindBuffer(J.UNIFORM_BUFFER,M);for(let C=0,A=I.length;C<A;C++){let y=Array.isArray(I[C])?I[C]:[I[C]];for(let k=0,z=y.length;k<z;k++){let T=y[k];if(E(T,C,k,S)===!0){let b=T.__offset,x=Array.isArray(T.value)?T.value:[T.value],m=0;for(let n=0;n<x.length;n++){let d=x[n],r=R(d);if(typeof d==="number"||typeof d==="boolean")T.__data[0]=d,J.bufferSubData(J.UNIFORM_BUFFER,b+m,T.__data);else if(d.isMatrix3)T.__data[0]=d.elements[0],T.__data[1]=d.elements[1],T.__data[2]=d.elements[2],T.__data[3]=0,T.__data[4]=d.elements[3],T.__data[5]=d.elements[4],T.__data[6]=d.elements[5],T.__data[7]=0,T.__data[8]=d.elements[6],T.__data[9]=d.elements[7],T.__data[10]=d.elements[8],T.__data[11]=0;else d.toArray(T.__data,m),m+=r.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,b,T.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function E(B,M,I,S){let C=B.value,A=M+"_"+I;if(S[A]===void 0){if(typeof C==="number"||typeof C==="boolean")S[A]=C;else S[A]=C.clone();return!0}else{let y=S[A];if(typeof C==="number"||typeof C==="boolean"){if(y!==C)return S[A]=C,!0}else if(y.equals(C)===!1)return y.copy(C),!0}return!1}function F(B){let M=B.uniforms,I=0,S=16;for(let A=0,y=M.length;A<y;A++){let k=Array.isArray(M[A])?M[A]:[M[A]];for(let z=0,T=k.length;z<T;z++){let b=k[z],x=Array.isArray(b.value)?b.value:[b.value];for(let m=0,n=x.length;m<n;m++){let d=x[m],r=R(d),l=I%S,U0=l%r.boundary,X0=l+U0;if(I+=U0,X0!==0&&S-X0<r.storage)I+=S-X0;b.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=I,I+=r.storage}}}let C=I%S;if(C>0)I+=S-C;return B.__size=I,B.__cache={},this}function R(B){let M={boundary:0,storage:0};if(typeof B==="number"||typeof B==="boolean")M.boundary=4,M.storage=4;else if(B.isVector2)M.boundary=8,M.storage=8;else if(B.isVector3||B.isColor)M.boundary=16,M.storage=12;else if(B.isVector4)M.boundary=16,M.storage=16;else if(B.isMatrix3)M.boundary=48,M.storage=48;else if(B.isMatrix4)M.boundary=64,M.storage=64;else if(B.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B);return M}function G(B){let M=B.target;M.removeEventListener("dispose",G);let I=X.indexOf(M.__bindingPointIndex);X.splice(I,1),J.deleteBuffer(K[M.id]),delete K[M.id],delete Y[M.id]}function O(){for(let B in K)J.deleteBuffer(K[B]);X=[],K={},Y={}}return{bind:H,update:W,dispose:O}}class y${constructor(J={}){let{canvas:Q=kK(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:Y=!1,antialias:X=!1,premultipliedAlpha:U=!0,preserveDrawingBuffer:H=!1,powerPreference:W="default",failIfMajorPerformanceCaveat:N=!1,reverseDepthBuffer:q=!1}=J;this.isWebGLRenderer=!0;let D;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");D=$.getContextAttributes().alpha}else D=Y;let E=new Uint32Array(4),F=new Int32Array(4),R=null,G=null,O=[],B=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=I6,this.toneMapping=O9,this.toneMappingExposure=1;let M=this,I=!1,S=0,C=0,A=null,y=-1,k=null,z=new U8,T=new U8,b=null,x=new i0(0),m=0,n=Q.width,d=Q.height,r=1,l=null,U0=null,X0=new U8(0,0,n,d),c=new U8(0,0,n,d),q0=!1,g=new XJ,$0=!1,F0=!1;this.transmissionResolutionScale=1;let G0=new N8,Y0=new N8,O0=new w,y0=new U8,S0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},o=!1;function K0(){return A===null?r:1}let _=$;function k0(L,f){return Q.getContext(L,f)}try{let L={alpha:!0,depth:Z,stencil:K,antialias:X,premultipliedAlpha:U,preserveDrawingBuffer:H,powerPreference:W,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${RZ}`);if(Q.addEventListener("webglcontextlost",a,!1),Q.addEventListener("webglcontextrestored",e,!1),Q.addEventListener("webglcontextcreationerror",B0,!1),_===null){if(_=k0("webgl2",L),_===null)if(k0("webgl2"))throw new Error("Error creating WebGL context with your selected attributes.");else throw new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Z0,z0,J0,j0,E0,A0,P,V,h,t,Q0,i,f0,M0,I0,g0,D0,_0,n0,h0,P0,d0,s0,D8;function j(){if(Z0=new mH(_),Z0.init(),d0=new MN(_,Z0),z0=new vH(_,Z0,J,d0),J0=new FN(_,Z0),z0.reverseDepthBuffer&&q)J0.buffers.depth.setReversed(!0);j0=new lH(_),E0=new ZN,A0=new RN(_,Z0,J0,E0,z0,d0,j0),P=new hH(M),V=new pH(M),h=new rU(_),s0=new yH(_,h),t=new dH(_,h,j0,s0),Q0=new sH(_,t,h,j0),n0=new cH(_,z0,A0),g0=new bH(E0),i=new $N(M,P,V,Z0,z0,s0,g0),f0=new BN(M,E0),M0=new YN,I0=new qN(Z0),_0=new jH(M,P,V,J0,Q0,D,U),D0=new GN(M,Q0,z0),D8=new IN(_,j0,z0,J0),h0=new fH(_,Z0,j0),P0=new uH(_,Z0,j0),j0.programs=i.programs,M.capabilities=z0,M.extensions=Z0,M.properties=E0,M.renderLists=M0,M.shadowMap=D0,M.state=J0,M.info=j0}j();let N0=new EY(M,_);this.xr=N0,this.getContext=function(){return _},this.getContextAttributes=function(){return _.getContextAttributes()},this.forceContextLoss=function(){let L=Z0.get("WEBGL_lose_context");if(L)L.loseContext()},this.forceContextRestore=function(){let L=Z0.get("WEBGL_lose_context");if(L)L.restoreContext()},this.getPixelRatio=function(){return r},this.setPixelRatio=function(L){if(L===void 0)return;r=L,this.setSize(n,d,!1)},this.getSize=function(L){return L.set(n,d)},this.setSize=function(L,f,p=!0){if(N0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(n=L,d=f,Q.width=Math.floor(L*r),Q.height=Math.floor(f*r),p===!0)Q.style.width=L+"px",Q.style.height=f+"px";this.setViewport(0,0,L,f)},this.getDrawingBufferSize=function(L){return L.set(n*r,d*r).floor()},this.setDrawingBufferSize=function(L,f,p){n=L,d=f,r=p,Q.width=Math.floor(L*p),Q.height=Math.floor(f*p),this.setViewport(0,0,L,f)},this.getCurrentViewport=function(L){return L.copy(z)},this.getViewport=function(L){return L.copy(X0)},this.setViewport=function(L,f,p,u){if(L.isVector4)X0.set(L.x,L.y,L.z,L.w);else X0.set(L,f,p,u);J0.viewport(z.copy(X0).multiplyScalar(r).round())},this.getScissor=function(L){return L.copy(c)},this.setScissor=function(L,f,p,u){if(L.isVector4)c.set(L.x,L.y,L.z,L.w);else c.set(L,f,p,u);J0.scissor(T.copy(c).multiplyScalar(r).round())},this.getScissorTest=function(){return q0},this.setScissorTest=function(L){J0.setScissorTest(q0=L)},this.setOpaqueSort=function(L){l=L},this.setTransparentSort=function(L){U0=L},this.getClearColor=function(L){return L.copy(_0.getClearColor())},this.setClearColor=function(){_0.setClearColor.apply(_0,arguments)},this.getClearAlpha=function(){return _0.getClearAlpha()},this.setClearAlpha=function(){_0.setClearAlpha.apply(_0,arguments)},this.clear=function(L=!0,f=!0,p=!0){let u=0;if(L){let v=!1;if(A!==null){let W0=A.texture.format;v=W0===VQ||W0===kQ||W0===MQ}if(v){let W0=A.texture.type,V0=W0===P9||W0===L6||W0===JJ||W0===B6||W0===FQ||W0===RQ,C0=_0.getClearColor(),T0=_0.getClearAlpha(),x0=C0.r,p0=C0.g,v0=C0.b;if(V0)E[0]=x0,E[1]=p0,E[2]=v0,E[3]=T0,_.clearBufferuiv(_.COLOR,0,E);else F[0]=x0,F[1]=p0,F[2]=v0,F[3]=T0,_.clearBufferiv(_.COLOR,0,F)}else u|=_.COLOR_BUFFER_BIT}if(f)u|=_.DEPTH_BUFFER_BIT;if(p)u|=_.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);_.clear(u)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",a,!1),Q.removeEventListener("webglcontextrestored",e,!1),Q.removeEventListener("webglcontextcreationerror",B0,!1),_0.dispose(),M0.dispose(),I0.dispose(),E0.dispose(),P.dispose(),V.dispose(),Q0.dispose(),s0.dispose(),D8.dispose(),i.dispose(),N0.dispose(),N0.removeEventListener("sessionstart",$9),N0.removeEventListener("sessionend",p$),S9.stop()};function a(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function e(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let L=j0.autoReset,f=D0.enabled,p=D0.autoUpdate,u=D0.needsUpdate,v=D0.type;j(),j0.autoReset=L,D0.enabled=f,D0.autoUpdate=p,D0.needsUpdate=u,D0.type=v}function B0(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function L0(L){let f=L.target;f.removeEventListener("dispose",L0),u0(f)}function u0(L){G8(L),E0.remove(L)}function G8(L){let f=E0.get(L).programs;if(f!==void 0){if(f.forEach(function(p){i.releaseProgram(p)}),L.isShaderMaterial)i.releaseShaderCache(L)}}this.renderBufferDirect=function(L,f,p,u,v,W0){if(f===null)f=S0;let V0=v.isMesh&&v.matrixWorld.determinant()<0,C0=AY(L,f,p,u,v);J0.setMaterial(u,V0);let T0=p.index,x0=1;if(u.wireframe===!0){if(T0=t.getWireframeAttribute(p),T0===void 0)return;x0=2}let p0=p.drawRange,v0=p.attributes.position,r0=p0.start*x0,$8=(p0.start+p0.count)*x0;if(W0!==null)r0=Math.max(r0,W0.start*x0),$8=Math.min($8,(W0.start+W0.count)*x0);if(T0!==null)r0=Math.max(r0,0),$8=Math.min($8,T0.count);else if(v0!==void 0&&v0!==null)r0=Math.max(r0,0),$8=Math.min($8,v0.count);let F8=$8-r0;if(F8<0||F8===1/0)return;s0.setup(v,u,C0,p,T0);let O8,J8=h0;if(T0!==null)O8=h.get(T0),J8=P0,J8.setIndex(O8);if(v.isMesh)if(u.wireframe===!0)J0.setLineWidth(u.wireframeLinewidth*K0()),J8.setMode(_.LINES);else J8.setMode(_.TRIANGLES);else if(v.isLine){let b0=u.linewidth;if(b0===void 0)b0=1;if(J0.setLineWidth(b0*K0()),v.isLineSegments)J8.setMode(_.LINES);else if(v.isLineLoop)J8.setMode(_.LINE_LOOP);else J8.setMode(_.LINE_STRIP)}else if(v.isPoints)J8.setMode(_.POINTS);else if(v.isSprite)J8.setMode(_.TRIANGLES);if(v.isBatchedMesh)if(v._multiDrawInstances!==null)J8.renderMultiDrawInstances(v._multiDrawStarts,v._multiDrawCounts,v._multiDrawCount,v._multiDrawInstances);else if(!Z0.get("WEBGL_multi_draw")){let{_multiDrawStarts:b0,_multiDrawCounts:I8,_multiDrawCount:Z8}=v,n8=T0?h.get(T0).bytesPerElement:1,Q6=E0.get(u).currentProgram.getUniforms();for(let x8=0;x8<Z8;x8++)Q6.setValue(_,"_gl_DrawID",x8),J8.render(b0[x8]/n8,I8[x8])}else J8.renderMultiDraw(v._multiDrawStarts,v._multiDrawCounts,v._multiDrawCount);else if(v.isInstancedMesh)J8.renderInstances(r0,F8,v.count);else if(p.isInstancedBufferGeometry){let b0=p._maxInstanceCount!==void 0?p._maxInstanceCount:1/0,I8=Math.min(p.instanceCount,b0);J8.renderInstances(r0,F8,I8)}else J8.render(r0,F8)};function B8(L,f,p){if(L.transparent===!0&&L.side===b8&&L.forceSinglePass===!1)L.side=f8,L.needsUpdate=!0,zJ(L,f,p),L.side=R6,L.needsUpdate=!0,zJ(L,f,p),L.side=b8;else zJ(L,f,p)}this.compile=function(L,f,p=null){if(p===null)p=L;if(G=I0.get(p),G.init(f),B.push(G),p.traverseVisible(function(v){if(v.isLight&&v.layers.test(f.layers)){if(G.pushLight(v),v.castShadow)G.pushShadow(v)}}),L!==p)L.traverseVisible(function(v){if(v.isLight&&v.layers.test(f.layers)){if(G.pushLight(v),v.castShadow)G.pushShadow(v)}});G.setupLights();let u=new Set;return L.traverse(function(v){if(!(v.isMesh||v.isPoints||v.isLine||v.isSprite))return;let W0=v.material;if(W0)if(Array.isArray(W0))for(let V0=0;V0<W0.length;V0++){let C0=W0[V0];B8(C0,p,v),u.add(C0)}else B8(W0,p,v),u.add(W0)}),B.pop(),G=null,u},this.compileAsync=function(L,f,p=null){let u=this.compile(L,f,p);return new Promise((v)=>{function W0(){if(u.forEach(function(V0){if(E0.get(V0).currentProgram.isReady())u.delete(V0)}),u.size===0){v(L);return}setTimeout(W0,10)}if(Z0.get("KHR_parallel_shader_compile")!==null)W0();else setTimeout(W0,10)})};let Q8=null;function X9(L){if(Q8)Q8(L)}function $9(){S9.stop()}function p$(){S9.start()}let S9=new $Y;if(S9.setAnimationLoop(X9),typeof self!=="undefined")S9.setContext(self);this.setAnimationLoop=function(L){Q8=L,N0.setAnimationLoop(L),L===null?S9.stop():S9.start()},N0.addEventListener("sessionstart",$9),N0.addEventListener("sessionend",p$),this.render=function(L,f){if(f!==void 0&&f.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(f.parent===null&&f.matrixWorldAutoUpdate===!0)f.updateMatrixWorld();if(N0.enabled===!0&&N0.isPresenting===!0){if(N0.cameraAutoUpdate===!0)N0.updateCamera(f);f=N0.getCamera()}if(L.isScene===!0)L.onBeforeRender(M,L,f,A);if(G=I0.get(L,B.length),G.init(f),B.push(G),Y0.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),g.setFromProjectionMatrix(Y0),F0=this.localClippingEnabled,$0=g0.init(this.clippingPlanes,F0),R=M0.get(L,O.length),R.init(),O.push(R),N0.enabled===!0&&N0.isPresenting===!0){let W0=M.xr.getDepthSensingMesh();if(W0!==null)v7(W0,f,-1/0,M.sortObjects)}if(v7(L,f,0,M.sortObjects),R.finish(),M.sortObjects===!0)R.sort(l,U0);if(o=N0.enabled===!1||N0.isPresenting===!1||N0.hasDepthSensing()===!1,o)_0.addToRenderList(R,L);if(this.info.render.frame++,$0===!0)g0.beginShadows();let p=G.state.shadowsArray;if(D0.render(p,L,f),$0===!0)g0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:u,transmissive:v}=R;if(G.setupLights(),f.isArrayCamera){let W0=f.cameras;if(v.length>0)for(let V0=0,C0=W0.length;V0<C0;V0++){let T0=W0[V0];d$(u,v,L,T0)}if(o)_0.render(L);for(let V0=0,C0=W0.length;V0<C0;V0++){let T0=W0[V0];m$(R,L,T0,T0.viewport)}}else{if(v.length>0)d$(u,v,L,f);if(o)_0.render(L);m$(R,L,f)}if(A!==null&&C===0)A0.updateMultisampleRenderTarget(A),A0.updateRenderTargetMipmap(A);if(L.isScene===!0)L.onAfterRender(M,L,f);if(s0.resetDefaultState(),y=-1,k=null,B.pop(),B.length>0){if(G=B[B.length-1],$0===!0)g0.setGlobalState(M.clippingPlanes,G.state.camera)}else G=null;if(O.pop(),O.length>0)R=O[O.length-1];else R=null};function v7(L,f,p,u){if(L.visible===!1)return;if(L.layers.test(f.layers)){if(L.isGroup)p=L.renderOrder;else if(L.isLOD){if(L.autoUpdate===!0)L.update(f)}else if(L.isLight){if(G.pushLight(L),L.castShadow)G.pushShadow(L)}else if(L.isSprite){if(!L.frustumCulled||g.intersectsSprite(L)){if(u)y0.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Y0);let V0=Q0.update(L),C0=L.material;if(C0.visible)R.push(L,V0,C0,p,y0.z,null)}}else if(L.isMesh||L.isLine||L.isPoints){if(!L.frustumCulled||g.intersectsObject(L)){let V0=Q0.update(L),C0=L.material;if(u){if(L.boundingSphere!==void 0){if(L.boundingSphere===null)L.computeBoundingSphere();y0.copy(L.boundingSphere.center)}else{if(V0.boundingSphere===null)V0.computeBoundingSphere();y0.copy(V0.boundingSphere.center)}y0.applyMatrix4(L.matrixWorld).applyMatrix4(Y0)}if(Array.isArray(C0)){let T0=V0.groups;for(let x0=0,p0=T0.length;x0<p0;x0++){let v0=T0[x0],r0=C0[v0.materialIndex];if(r0&&r0.visible)R.push(L,V0,r0,p,y0.z,v0)}}else if(C0.visible)R.push(L,V0,C0,p,y0.z,null)}}}let W0=L.children;for(let V0=0,C0=W0.length;V0<C0;V0++)v7(W0[V0],f,p,u)}function m$(L,f,p,u){let{opaque:v,transmissive:W0,transparent:V0}=L;if(G.setupLightsView(p),$0===!0)g0.setGlobalState(M.clippingPlanes,p);if(u)J0.viewport(z.copy(u));if(v.length>0)VJ(v,f,p);if(W0.length>0)VJ(W0,f,p);if(V0.length>0)VJ(V0,f,p);J0.buffers.depth.setTest(!0),J0.buffers.depth.setMask(!0),J0.buffers.color.setMask(!0),J0.setPolygonOffset(!1)}function d$(L,f,p,u){if((p.isScene===!0?p.overrideMaterial:null)!==null)return;if(G.state.transmissionRenderTarget[u.id]===void 0)G.state.transmissionRenderTarget[u.id]=new R9(1,1,{generateMipmaps:!0,type:Z0.has("EXT_color_buffer_half_float")||Z0.has("EXT_color_buffer_float")?QJ:P9,minFilter:z6,samples:4,stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:t0.workingColorSpace});let W0=G.state.transmissionRenderTarget[u.id],V0=u.viewport||z;W0.setSize(V0.z*M.transmissionResolutionScale,V0.w*M.transmissionResolutionScale);let C0=M.getRenderTarget();if(M.setRenderTarget(W0),M.getClearColor(x),m=M.getClearAlpha(),m<1)M.setClearColor(16777215,0.5);if(M.clear(),o)_0.render(p);let T0=M.toneMapping;M.toneMapping=O9;let x0=u.viewport;if(u.viewport!==void 0)u.viewport=void 0;if(G.setupLightsView(u),$0===!0)g0.setGlobalState(M.clippingPlanes,u);if(VJ(L,p,u),A0.updateMultisampleRenderTarget(W0),A0.updateRenderTargetMipmap(W0),Z0.has("WEBGL_multisampled_render_to_texture")===!1){let p0=!1;for(let v0=0,r0=f.length;v0<r0;v0++){let $8=f[v0],F8=$8.object,O8=$8.geometry,J8=$8.material,b0=$8.group;if(J8.side===b8&&F8.layers.test(u.layers)){let I8=J8.side;J8.side=f8,J8.needsUpdate=!0,u$(F8,p,u,O8,J8,b0),J8.side=I8,J8.needsUpdate=!0,p0=!0}}if(p0===!0)A0.updateMultisampleRenderTarget(W0),A0.updateRenderTargetMipmap(W0)}if(M.setRenderTarget(C0),M.setClearColor(x,m),x0!==void 0)u.viewport=x0;M.toneMapping=T0}function VJ(L,f,p){let u=f.isScene===!0?f.overrideMaterial:null;for(let v=0,W0=L.length;v<W0;v++){let V0=L[v],C0=V0.object,T0=V0.geometry,x0=u===null?V0.material:u,p0=V0.group;if(C0.layers.test(p.layers))u$(C0,f,p,T0,x0,p0)}}function u$(L,f,p,u,v,W0){if(L.onBeforeRender(M,f,p,u,v,W0),L.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),v.onBeforeRender(M,f,p,u,L,W0),v.transparent===!0&&v.side===b8&&v.forceSinglePass===!1)v.side=f8,v.needsUpdate=!0,M.renderBufferDirect(p,f,u,v,L,W0),v.side=R6,v.needsUpdate=!0,M.renderBufferDirect(p,f,u,v,L,W0),v.side=b8;else M.renderBufferDirect(p,f,u,v,L,W0);L.onAfterRender(M,f,p,u,v,W0)}function zJ(L,f,p){if(f.isScene!==!0)f=S0;let u=E0.get(L),v=G.state.lights,W0=G.state.shadowsArray,V0=v.state.version,C0=i.getParameters(L,v.state,W0,f,p),T0=i.getProgramCacheKey(C0),x0=u.programs;if(u.environment=L.isMeshStandardMaterial?f.environment:null,u.fog=f.fog,u.envMap=(L.isMeshStandardMaterial?V:P).get(L.envMap||u.environment),u.envMapRotation=u.environment!==null&&L.envMap===null?f.environmentRotation:L.envMapRotation,x0===void 0)L.addEventListener("dispose",L0),x0=new Map,u.programs=x0;let p0=x0.get(T0);if(p0!==void 0){if(u.currentProgram===p0&&u.lightsStateVersion===V0)return c$(L,C0),p0}else C0.uniforms=i.getUniforms(L),L.onBeforeCompile(C0,M),p0=i.acquireProgram(C0,T0),x0.set(T0,p0),u.uniforms=C0.uniforms;let v0=u.uniforms;if(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)v0.clippingPlanes=g0.uniform;if(c$(L,C0),u.needsLights=TY(L),u.lightsStateVersion=V0,u.needsLights)v0.ambientLightColor.value=v.state.ambient,v0.lightProbe.value=v.state.probe,v0.directionalLights.value=v.state.directional,v0.directionalLightShadows.value=v.state.directionalShadow,v0.spotLights.value=v.state.spot,v0.spotLightShadows.value=v.state.spotShadow,v0.rectAreaLights.value=v.state.rectArea,v0.ltc_1.value=v.state.rectAreaLTC1,v0.ltc_2.value=v.state.rectAreaLTC2,v0.pointLights.value=v.state.point,v0.pointLightShadows.value=v.state.pointShadow,v0.hemisphereLights.value=v.state.hemi,v0.directionalShadowMap.value=v.state.directionalShadowMap,v0.directionalShadowMatrix.value=v.state.directionalShadowMatrix,v0.spotShadowMap.value=v.state.spotShadowMap,v0.spotLightMatrix.value=v.state.spotLightMatrix,v0.spotLightMap.value=v.state.spotLightMap,v0.pointShadowMap.value=v.state.pointShadowMap,v0.pointShadowMatrix.value=v.state.pointShadowMatrix;return u.currentProgram=p0,u.uniformsList=null,p0}function l$(L){if(L.uniformsList===null){let f=L.currentProgram.getUniforms();L.uniformsList=OJ.seqWithValue(f.seq,L.uniforms)}return L.uniformsList}function c$(L,f){let p=E0.get(L);p.outputColorSpace=f.outputColorSpace,p.batching=f.batching,p.batchingColor=f.batchingColor,p.instancing=f.instancing,p.instancingColor=f.instancingColor,p.instancingMorph=f.instancingMorph,p.skinning=f.skinning,p.morphTargets=f.morphTargets,p.morphNormals=f.morphNormals,p.morphColors=f.morphColors,p.morphTargetsCount=f.morphTargetsCount,p.numClippingPlanes=f.numClippingPlanes,p.numIntersection=f.numClipIntersection,p.vertexAlphas=f.vertexAlphas,p.vertexTangents=f.vertexTangents,p.toneMapping=f.toneMapping}function AY(L,f,p,u,v){if(f.isScene!==!0)f=S0;A0.resetTextureUnits();let W0=f.fog,V0=u.isMeshStandardMaterial?f.environment:null,C0=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ZJ,T0=(u.isMeshStandardMaterial?V:P).get(u.envMap||V0),x0=u.vertexColors===!0&&!!p.attributes.color&&p.attributes.color.itemSize===4,p0=!!p.attributes.tangent&&(!!u.normalMap||u.anisotropy>0),v0=!!p.morphAttributes.position,r0=!!p.morphAttributes.normal,$8=!!p.morphAttributes.color,F8=O9;if(u.toneMapped){if(A===null||A.isXRRenderTarget===!0)F8=M.toneMapping}let O8=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,J8=O8!==void 0?O8.length:0,b0=E0.get(u),I8=G.state.lights;if($0===!0){if(F0===!0||L!==k){let j8=L===k&&u.id===y;g0.setState(u,L,j8)}}let Z8=!1;if(u.version===b0.__version){if(b0.needsLights&&b0.lightsStateVersion!==I8.state.version)Z8=!0;else if(b0.outputColorSpace!==C0)Z8=!0;else if(v.isBatchedMesh&&b0.batching===!1)Z8=!0;else if(!v.isBatchedMesh&&b0.batching===!0)Z8=!0;else if(v.isBatchedMesh&&b0.batchingColor===!0&&v.colorTexture===null)Z8=!0;else if(v.isBatchedMesh&&b0.batchingColor===!1&&v.colorTexture!==null)Z8=!0;else if(v.isInstancedMesh&&b0.instancing===!1)Z8=!0;else if(!v.isInstancedMesh&&b0.instancing===!0)Z8=!0;else if(v.isSkinnedMesh&&b0.skinning===!1)Z8=!0;else if(!v.isSkinnedMesh&&b0.skinning===!0)Z8=!0;else if(v.isInstancedMesh&&b0.instancingColor===!0&&v.instanceColor===null)Z8=!0;else if(v.isInstancedMesh&&b0.instancingColor===!1&&v.instanceColor!==null)Z8=!0;else if(v.isInstancedMesh&&b0.instancingMorph===!0&&v.morphTexture===null)Z8=!0;else if(v.isInstancedMesh&&b0.instancingMorph===!1&&v.morphTexture!==null)Z8=!0;else if(b0.envMap!==T0)Z8=!0;else if(u.fog===!0&&b0.fog!==W0)Z8=!0;else if(b0.numClippingPlanes!==void 0&&(b0.numClippingPlanes!==g0.numPlanes||b0.numIntersection!==g0.numIntersection))Z8=!0;else if(b0.vertexAlphas!==x0)Z8=!0;else if(b0.vertexTangents!==p0)Z8=!0;else if(b0.morphTargets!==v0)Z8=!0;else if(b0.morphNormals!==r0)Z8=!0;else if(b0.morphColors!==$8)Z8=!0;else if(b0.toneMapping!==F8)Z8=!0;else if(b0.morphTargetsCount!==J8)Z8=!0}else Z8=!0,b0.__version=u.version;let n8=b0.currentProgram;if(Z8===!0)n8=zJ(u,f,v);let Q6=!1,x8=!1,v6=!1,q8=n8.getUniforms(),m8=b0.uniforms;if(J0.useProgram(n8.program))Q6=!0,x8=!0,v6=!0;if(u.id!==y)y=u.id,x8=!0;if(Q6||k!==L){if(J0.buffers.depth.getReversed())G0.copy(L.projectionMatrix),zK(G0),LK(G0),q8.setValue(_,"projectionMatrix",G0);else q8.setValue(_,"projectionMatrix",L.projectionMatrix);q8.setValue(_,"viewMatrix",L.matrixWorldInverse);let v8=q8.map.cameraPosition;if(v8!==void 0)v8.setValue(_,O0.setFromMatrixPosition(L.matrixWorld));if(z0.logarithmicDepthBuffer)q8.setValue(_,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2));if(u.isMeshPhongMaterial||u.isMeshToonMaterial||u.isMeshLambertMaterial||u.isMeshBasicMaterial||u.isMeshStandardMaterial||u.isShaderMaterial)q8.setValue(_,"isOrthographic",L.isOrthographicCamera===!0);if(k!==L)k=L,x8=!0,v6=!0}if(v.isSkinnedMesh){q8.setOptional(_,v,"bindMatrix"),q8.setOptional(_,v,"bindMatrixInverse");let j8=v.skeleton;if(j8){if(j8.boneTexture===null)j8.computeBoneTexture();q8.setValue(_,"boneTexture",j8.boneTexture,A0)}}if(v.isBatchedMesh){if(q8.setOptional(_,v,"batchingTexture"),q8.setValue(_,"batchingTexture",v._matricesTexture,A0),q8.setOptional(_,v,"batchingIdTexture"),q8.setValue(_,"batchingIdTexture",v._indirectTexture,A0),q8.setOptional(_,v,"batchingColorTexture"),v._colorsTexture!==null)q8.setValue(_,"batchingColorTexture",v._colorsTexture,A0)}let d8=p.morphAttributes;if(d8.position!==void 0||d8.normal!==void 0||d8.color!==void 0)n0.update(v,p,n8);if(x8||b0.receiveShadow!==v.receiveShadow)b0.receiveShadow=v.receiveShadow,q8.setValue(_,"receiveShadow",v.receiveShadow);if(u.isMeshGouraudMaterial&&u.envMap!==null)m8.envMap.value=T0,m8.flipEnvMap.value=T0.isCubeTexture&&T0.isRenderTargetTexture===!1?-1:1;if(u.isMeshStandardMaterial&&u.envMap===null&&f.environment!==null)m8.envMapIntensity.value=f.environmentIntensity;if(x8){if(q8.setValue(_,"toneMappingExposure",M.toneMappingExposure),b0.needsLights)PY(m8,v6);if(W0&&u.fog===!0)f0.refreshFogUniforms(m8,W0);f0.refreshMaterialUniforms(m8,u,r,d,G.state.transmissionRenderTarget[L.id]),OJ.upload(_,l$(b0),m8,A0)}if(u.isShaderMaterial&&u.uniformsNeedUpdate===!0)OJ.upload(_,l$(b0),m8,A0),u.uniformsNeedUpdate=!1;if(u.isSpriteMaterial)q8.setValue(_,"center",v.center);if(q8.setValue(_,"modelViewMatrix",v.modelViewMatrix),q8.setValue(_,"normalMatrix",v.normalMatrix),q8.setValue(_,"modelMatrix",v.matrixWorld),u.isShaderMaterial||u.isRawShaderMaterial){let j8=u.uniformsGroups;for(let v8=0,b7=j8.length;v8<b7;v8++){let j9=j8[v8];D8.update(j9,n8),D8.bind(j9,n8)}}return n8}function PY(L,f){L.ambientLightColor.needsUpdate=f,L.lightProbe.needsUpdate=f,L.directionalLights.needsUpdate=f,L.directionalLightShadows.needsUpdate=f,L.pointLights.needsUpdate=f,L.pointLightShadows.needsUpdate=f,L.spotLights.needsUpdate=f,L.spotLightShadows.needsUpdate=f,L.rectAreaLights.needsUpdate=f,L.hemisphereLights.needsUpdate=f}function TY(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,f,p){E0.get(L.texture).__webglTexture=f,E0.get(L.depthTexture).__webglTexture=p;let u=E0.get(L);if(u.__hasExternalTextures=!0,u.__autoAllocateDepthBuffer=p===void 0,!u.__autoAllocateDepthBuffer){if(Z0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),u.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(L,f){let p=E0.get(L);p.__webglFramebuffer=f,p.__useDefaultFramebuffer=f===void 0};let SY=_.createFramebuffer();this.setRenderTarget=function(L,f=0,p=0){A=L,S=f,C=p;let u=!0,v=null,W0=!1,V0=!1;if(L){let T0=E0.get(L);if(T0.__useDefaultFramebuffer!==void 0)J0.bindFramebuffer(_.FRAMEBUFFER,null),u=!1;else if(T0.__webglFramebuffer===void 0)A0.setupRenderTarget(L);else if(T0.__hasExternalTextures)A0.rebindTextures(L,E0.get(L.texture).__webglTexture,E0.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let v0=L.depthTexture;if(T0.__boundDepthTexture!==v0){if(v0!==null&&E0.has(v0)&&(L.width!==v0.image.width||L.height!==v0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A0.setupDepthRenderbuffer(L)}}let x0=L.texture;if(x0.isData3DTexture||x0.isDataArrayTexture||x0.isCompressedArrayTexture)V0=!0;let p0=E0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget){if(Array.isArray(p0[f]))v=p0[f][p];else v=p0[f];W0=!0}else if(L.samples>0&&A0.useMultisampledRTT(L)===!1)v=E0.get(L).__webglMultisampledFramebuffer;else if(Array.isArray(p0))v=p0[p];else v=p0;z.copy(L.viewport),T.copy(L.scissor),b=L.scissorTest}else z.copy(X0).multiplyScalar(r).floor(),T.copy(c).multiplyScalar(r).floor(),b=q0;if(p!==0)v=SY;if(J0.bindFramebuffer(_.FRAMEBUFFER,v)&&u)J0.drawBuffers(L,v);if(J0.viewport(z),J0.scissor(T),J0.setScissorTest(b),W0){let T0=E0.get(L.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_CUBE_MAP_POSITIVE_X+f,T0.__webglTexture,p)}else if(V0){let T0=E0.get(L.texture),x0=f;_.framebufferTextureLayer(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,T0.__webglTexture,p,x0)}else if(L!==null&&p!==0){let T0=E0.get(L.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,T0.__webglTexture,p)}y=-1},this.readRenderTargetPixels=function(L,f,p,u,v,W0,V0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let C0=E0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&V0!==void 0)C0=C0[V0];if(C0){J0.bindFramebuffer(_.FRAMEBUFFER,C0);try{let T0=L.texture,x0=T0.format,p0=T0.type;if(!z0.textureFormatReadable(x0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!z0.textureTypeReadable(p0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(f>=0&&f<=L.width-u&&(p>=0&&p<=L.height-v))_.readPixels(f,p,u,v,d0.convert(x0),d0.convert(p0),W0)}finally{let T0=A!==null?E0.get(A).__webglFramebuffer:null;J0.bindFramebuffer(_.FRAMEBUFFER,T0)}}},this.readRenderTargetPixelsAsync=async function(L,f,p,u,v,W0,V0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let C0=E0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&V0!==void 0)C0=C0[V0];if(C0){let T0=L.texture,x0=T0.format,p0=T0.type;if(!z0.textureFormatReadable(x0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!z0.textureTypeReadable(p0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(f>=0&&f<=L.width-u&&(p>=0&&p<=L.height-v)){J0.bindFramebuffer(_.FRAMEBUFFER,C0);let v0=_.createBuffer();_.bindBuffer(_.PIXEL_PACK_BUFFER,v0),_.bufferData(_.PIXEL_PACK_BUFFER,W0.byteLength,_.STREAM_READ),_.readPixels(f,p,u,v,d0.convert(x0),d0.convert(p0),0);let r0=A!==null?E0.get(A).__webglFramebuffer:null;J0.bindFramebuffer(_.FRAMEBUFFER,r0);let $8=_.fenceSync(_.SYNC_GPU_COMMANDS_COMPLETE,0);return _.flush(),await VK(_,$8,4),_.bindBuffer(_.PIXEL_PACK_BUFFER,v0),_.getBufferSubData(_.PIXEL_PACK_BUFFER,0,W0),_.deleteBuffer(v0),_.deleteSync($8),W0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,f=null,p=0){if(L.isTexture!==!0)u9("WebGLRenderer: copyFramebufferToTexture function signature has changed."),f=arguments[0]||null,L=arguments[1];let u=Math.pow(2,-p),v=Math.floor(L.image.width*u),W0=Math.floor(L.image.height*u),V0=f!==null?f.x:0,C0=f!==null?f.y:0;A0.setTexture2D(L,0),_.copyTexSubImage2D(_.TEXTURE_2D,p,0,0,V0,C0,v,W0),J0.unbindTexture()};let jY=_.createFramebuffer(),yY=_.createFramebuffer();if(this.copyTextureToTexture=function(L,f,p=null,u=null,v=0,W0=null){if(L.isTexture!==!0)u9("WebGLRenderer: copyTextureToTexture function signature has changed."),u=arguments[0]||null,L=arguments[1],f=arguments[2],W0=arguments[3]||0,p=null;if(W0===null)if(v!==0)u9("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),W0=v,v=0;else W0=0;let V0,C0,T0,x0,p0,v0,r0,$8,F8,O8=L.isCompressedTexture?L.mipmaps[W0]:L.image;if(p!==null)V0=p.max.x-p.min.x,C0=p.max.y-p.min.y,T0=p.isBox3?p.max.z-p.min.z:1,x0=p.min.x,p0=p.min.y,v0=p.isBox3?p.min.z:0;else{let d8=Math.pow(2,-v);if(V0=Math.floor(O8.width*d8),C0=Math.floor(O8.height*d8),L.isDataArrayTexture)T0=O8.depth;else if(L.isData3DTexture)T0=Math.floor(O8.depth*d8);else T0=1;x0=0,p0=0,v0=0}if(u!==null)r0=u.x,$8=u.y,F8=u.z;else r0=0,$8=0,F8=0;let J8=d0.convert(f.format),b0=d0.convert(f.type),I8;if(f.isData3DTexture)A0.setTexture3D(f,0),I8=_.TEXTURE_3D;else if(f.isDataArrayTexture||f.isCompressedArrayTexture)A0.setTexture2DArray(f,0),I8=_.TEXTURE_2D_ARRAY;else A0.setTexture2D(f,0),I8=_.TEXTURE_2D;_.pixelStorei(_.UNPACK_FLIP_Y_WEBGL,f.flipY),_.pixelStorei(_.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),_.pixelStorei(_.UNPACK_ALIGNMENT,f.unpackAlignment);let Z8=_.getParameter(_.UNPACK_ROW_LENGTH),n8=_.getParameter(_.UNPACK_IMAGE_HEIGHT),Q6=_.getParameter(_.UNPACK_SKIP_PIXELS),x8=_.getParameter(_.UNPACK_SKIP_ROWS),v6=_.getParameter(_.UNPACK_SKIP_IMAGES);_.pixelStorei(_.UNPACK_ROW_LENGTH,O8.width),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,O8.height),_.pixelStorei(_.UNPACK_SKIP_PIXELS,x0),_.pixelStorei(_.UNPACK_SKIP_ROWS,p0),_.pixelStorei(_.UNPACK_SKIP_IMAGES,v0);let q8=L.isDataArrayTexture||L.isData3DTexture,m8=f.isDataArrayTexture||f.isData3DTexture;if(L.isDepthTexture){let d8=E0.get(L),j8=E0.get(f),v8=E0.get(d8.__renderTarget),b7=E0.get(j8.__renderTarget);J0.bindFramebuffer(_.READ_FRAMEBUFFER,v8.__webglFramebuffer),J0.bindFramebuffer(_.DRAW_FRAMEBUFFER,b7.__webglFramebuffer);for(let j9=0;j9<T0;j9++){if(q8)_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,E0.get(L).__webglTexture,v,v0+j9),_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,E0.get(f).__webglTexture,W0,F8+j9);_.blitFramebuffer(x0,p0,V0,C0,r0,$8,V0,C0,_.DEPTH_BUFFER_BIT,_.NEAREST)}J0.bindFramebuffer(_.READ_FRAMEBUFFER,null),J0.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else if(v!==0||L.isRenderTargetTexture||E0.has(L)){let d8=E0.get(L),j8=E0.get(f);J0.bindFramebuffer(_.READ_FRAMEBUFFER,jY),J0.bindFramebuffer(_.DRAW_FRAMEBUFFER,yY);for(let v8=0;v8<T0;v8++){if(q8)_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,d8.__webglTexture,v,v0+v8);else _.framebufferTexture2D(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,d8.__webglTexture,v);if(m8)_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,j8.__webglTexture,W0,F8+v8);else _.framebufferTexture2D(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,j8.__webglTexture,W0);if(v!==0)_.blitFramebuffer(x0,p0,V0,C0,r0,$8,V0,C0,_.COLOR_BUFFER_BIT,_.NEAREST);else if(m8)_.copyTexSubImage3D(I8,W0,r0,$8,F8+v8,x0,p0,V0,C0);else _.copyTexSubImage2D(I8,W0,r0,$8,x0,p0,V0,C0)}J0.bindFramebuffer(_.READ_FRAMEBUFFER,null),J0.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else if(m8)if(L.isDataTexture||L.isData3DTexture)_.texSubImage3D(I8,W0,r0,$8,F8,V0,C0,T0,J8,b0,O8.data);else if(f.isCompressedArrayTexture)_.compressedTexSubImage3D(I8,W0,r0,$8,F8,V0,C0,T0,J8,O8.data);else _.texSubImage3D(I8,W0,r0,$8,F8,V0,C0,T0,J8,b0,O8);else if(L.isDataTexture)_.texSubImage2D(_.TEXTURE_2D,W0,r0,$8,V0,C0,J8,b0,O8.data);else if(L.isCompressedTexture)_.compressedTexSubImage2D(_.TEXTURE_2D,W0,r0,$8,O8.width,O8.height,J8,O8.data);else _.texSubImage2D(_.TEXTURE_2D,W0,r0,$8,V0,C0,J8,b0,O8);if(_.pixelStorei(_.UNPACK_ROW_LENGTH,Z8),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,n8),_.pixelStorei(_.UNPACK_SKIP_PIXELS,Q6),_.pixelStorei(_.UNPACK_SKIP_ROWS,x8),_.pixelStorei(_.UNPACK_SKIP_IMAGES,v6),W0===0&&f.generateMipmaps)_.generateMipmap(I8);J0.unbindTexture()},this.copyTextureToTexture3D=function(L,f,p=null,u=null,v=0){if(L.isTexture!==!0)u9("WebGLRenderer: copyTextureToTexture3D function signature has changed."),p=arguments[0]||null,u=arguments[1]||null,L=arguments[2],f=arguments[3],v=arguments[4]||0;return u9('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,f,p,u,v)},this.initRenderTarget=function(L){if(E0.get(L).__webglFramebuffer===void 0)A0.setupRenderTarget(L)},this.initTexture=function(L){if(L.isCubeTexture)A0.setTextureCube(L,0);else if(L.isData3DTexture)A0.setTexture3D(L,0);else if(L.isDataArrayTexture||L.isCompressedArrayTexture)A0.setTexture2DArray(L,0);else A0.setTexture2D(L,0);J0.unbindTexture()},this.resetState=function(){S=0,C=0,A=null,J0.reset(),s0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return MK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorspace=t0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=t0._getUnpackColorSpace()}}var GY={type:"change"},b$={type:"start"},FY={type:"end"},f7=new YJ,OY=new r8,_N=Math.cos(70*rQ.DEG2RAD),z8=new w,h8=2*Math.PI,W8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},v$=0.000001;class h$ extends A7{constructor(J,Q=null){super(J,Q);if(this.state=W8.NONE,this.enabled=!0,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:C9.ROTATE,MIDDLE:C9.DOLLY,RIGHT:C9.PAN},this.touches={ONE:w9.ROTATE,TWO:w9.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new e8,this._lastTargetPosition=new w,this._quat=new e8().setFromUnitVectors(J.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new EJ,this._sphericalDelta=new EJ,this._scale=1,this._panOffset=new w,this._rotateStart=new H0,this._rotateEnd=new H0,this._rotateDelta=new H0,this._panStart=new H0,this._panEnd=new H0,this._panDelta=new H0,this._dollyStart=new H0,this._dollyEnd=new H0,this._dollyDelta=new H0,this._dollyDirection=new w,this._mouse=new H0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wN.bind(this),this._onPointerDown=CN.bind(this),this._onPointerUp=AN.bind(this),this._onContextMenu=vN.bind(this),this._onMouseWheel=SN.bind(this),this._onKeyDown=jN.bind(this),this._onTouchStart=yN.bind(this),this._onTouchMove=fN.bind(this),this._onMouseDown=PN.bind(this),this._onMouseMove=TN.bind(this),this._interceptControlDown=bN.bind(this),this._interceptControlUp=hN.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(GY),this.update(),this.state=W8.NONE}update(J=null){let Q=this.object.position;if(z8.copy(Q).sub(this.target),z8.applyQuaternion(this._quat),this._spherical.setFromVector3(z8),this.autoRotate&&this.state===W8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite($)&&isFinite(Z)){if($<-Math.PI)$+=h8;else if($>Math.PI)$-=h8;if(Z<-Math.PI)Z+=h8;else if(Z>Math.PI)Z-=h8;if($<=Z)this._spherical.theta=Math.max($,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+Z)/2?Math.max($,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let K=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Y=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),K=Y!=this._spherical.radius}if(z8.setFromSpherical(this._spherical),z8.applyQuaternion(this._quatInverse),Q.copy(this.target).add(z8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Y=null;if(this.object.isPerspectiveCamera){let X=z8.length();Y=this._clampDistance(X*this._scale);let U=X-Y;this.object.position.addScaledVector(this._dollyDirection,U),this.object.updateMatrixWorld(),K=!!U}else if(this.object.isOrthographicCamera){let X=new w(this._mouse.x,this._mouse.y,0);X.unproject(this.object);let U=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),K=U!==this.object.zoom;let H=new w(this._mouse.x,this._mouse.y,0);H.unproject(this.object),this.object.position.sub(H).add(X),this.object.updateMatrixWorld(),Y=z8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Y!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Y).add(this.object.position);else if(f7.origin.copy(this.object.position),f7.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(f7.direction))<_N)this.object.lookAt(this.target);else OY.setFromNormalAndCoplanarPoint(this.object.up,this.target),f7.intersectPlane(OY,this.target)}else if(this.object.isOrthographicCamera){let Y=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Y!==this.object.zoom)this.object.updateProjectionMatrix(),K=!0}if(this._scale=1,this._performCursorZoom=!1,K||this._lastPosition.distanceToSquared(this.object.position)>v$||8*(1-this._lastQuaternion.dot(this.object.quaternion))>v$||this._lastTargetPosition.distanceToSquared(this.target)>v$)return this.dispatchEvent(GY),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return h8/60*this.autoRotateSpeed*J;else return h8/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){z8.setFromMatrixColumn(Q,0),z8.multiplyScalar(-J),this._panOffset.add(z8)}_panUp(J,Q){if(this.screenSpacePanning===!0)z8.setFromMatrixColumn(Q,1);else z8.setFromMatrixColumn(Q,0),z8.crossVectors(this.object.up,z8);z8.multiplyScalar(J),this._panOffset.add(z8)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;z8.copy(Z).sub(this.target);let K=z8.length();K*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*K/$.clientHeight,this.object.matrix),this._panUp(2*Q*K/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),Z=J-$.left,K=Q-$.top,Y=$.width,X=$.height;this._mouse.x=Z/Y*2-1,this._mouse.y=-(K/X)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientX),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(h8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(h8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(h8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-h8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(h8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-h8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._rotateStart.set($,Z)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panStart.set($,Z)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyStart.set(0,K)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+$.x),K=0.5*(J.pageY+$.y);this._rotateEnd.set(Z,K)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(h8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(h8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panEnd.set($,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyEnd.set(0,K),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Y=(J.pageX+Q.x)*0.5,X=(J.pageY+Q.y)*0.5;this._updateZoomParameters(Y,X)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new H0,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function CN(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J)}function wN(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function AN(J){switch(this._removePointer(J),this._pointers.length){case 0:this.domElement.releasePointerCapture(J.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(FY),this.state=W8.NONE;break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function PN(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case C9.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=W8.DOLLY;break;case C9.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=W8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=W8.ROTATE}break;case C9.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=W8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=W8.PAN}break;default:this.state=W8.NONE}if(this.state!==W8.NONE)this.dispatchEvent(b$)}function TN(J){switch(this.state){case W8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case W8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case W8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function SN(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==W8.NONE)return;J.preventDefault(),this.dispatchEvent(b$),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(FY)}function jN(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function yN(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case w9.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(J),this.state=W8.TOUCH_ROTATE;break;case w9.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(J),this.state=W8.TOUCH_PAN;break;default:this.state=W8.NONE}break;case 2:switch(this.touches.TWO){case w9.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=W8.TOUCH_DOLLY_PAN;break;case w9.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=W8.TOUCH_DOLLY_ROTATE;break;default:this.state=W8.NONE}break;default:this.state=W8.NONE}if(this.state!==W8.NONE)this.dispatchEvent(b$)}function fN(J){switch(this._trackPointer(J),this.state){case W8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case W8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case W8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case W8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=W8.NONE}}function vN(J){if(this.enabled===!1)return;J.preventDefault()}function bN(J){if(J.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function hN(J){if(J.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class x$ extends C6{constructor(){super();let J=new w0;J.deleteAttribute("uv");let Q=new e0({side:f8}),$=new e0,Z=new a9(16777215,900,28,2);Z.position.set(0.418,16.199,0.3),this.add(Z);let K=new s(J,Q);K.position.set(-0.757,13.219,0.717),K.scale.set(31.713,28.305,28.591),this.add(K);let Y=new s(J,$);Y.position.set(-10.906,2.009,1.846),Y.rotation.set(0,-0.195,0),Y.scale.set(2.328,7.905,4.651),this.add(Y);let X=new s(J,$);X.position.set(-5.607,-0.754,-0.758),X.rotation.set(0,0.994,0),X.scale.set(1.97,1.534,3.955),this.add(X);let U=new s(J,$);U.position.set(6.167,0.857,7.803),U.rotation.set(0,0.561,0),U.scale.set(3.927,6.285,3.687),this.add(U);let H=new s(J,$);H.position.set(-2.017,0.018,6.124),H.rotation.set(0,0.333,0),H.scale.set(2.002,4.566,2.064),this.add(H);let W=new s(J,$);W.position.set(2.291,-0.756,-2.621),W.rotation.set(0,-0.286,0),W.scale.set(1.546,1.552,1.496),this.add(W);let N=new s(J,$);N.position.set(-2.193,-0.369,-5.547),N.rotation.set(0,0.516,0),N.scale.set(3.875,3.487,2.986),this.add(N);let q=new s(J,f6(50));q.position.set(-16.116,14.37,8.208),q.scale.set(0.1,2.428,2.739),this.add(q);let D=new s(J,f6(50));D.position.set(-16.109,18.021,-8.207),D.scale.set(0.1,2.425,2.751),this.add(D);let E=new s(J,f6(17));E.position.set(14.904,12.198,-1.832),E.scale.set(0.15,4.265,6.331),this.add(E);let F=new s(J,f6(43));F.position.set(-0.462,8.89,14.52),F.scale.set(4.38,5.441,0.088),this.add(F);let R=new s(J,f6(20));R.position.set(3.235,11.486,-12.541),R.scale.set(2.5,2,0.1),this.add(R);let G=new s(J,f6(100));G.position.set(0,20,0),G.scale.set(1,0.1,1),this.add(G)}dispose(){let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function f6(J){let Q=new _6;return Q.color.setScalar(J),Q}function RJ(J=1337){let Q=J>>>0;return()=>{return Q=1664525*Q+1013904223>>>0,Q/4294967296}}function k9(J,Q=1,$=1,Z=!0){let K=new F7(J);if(K.wrapS=t6,K.wrapT=t6,K.repeat.set(Q,$),K.anisotropy=8,Z)K.colorSpace=I6;return K.needsUpdate=!0,K}function RY(){let $=document.createElement("canvas");$.width=1024,$.height=512;let Z=$.getContext("2d"),K=document.createElement("canvas");K.width=1024,K.height=512;let Y=K.getContext("2d"),X=RJ(4021),U=Z.createLinearGradient(0,0,1024,512);U.addColorStop(0,"#9c5227"),U.addColorStop(0.28,"#be6b35"),U.addColorStop(0.55,"#8e451e"),U.addColorStop(0.82,"#c57239"),U.addColorStop(1,"#984d23"),Z.fillStyle=U,Z.fillRect(0,0,1024,512),Y.fillStyle="#4c4c4c",Y.fillRect(0,0,1024,512);for(let H=0;H<4;H++){let W=H*512/4,N=128,q=(X()-0.5)*26;Z.fillStyle=q>0?`rgba(255,180,105,${q/255})`:`rgba(38,14,4,${-q/255})`,Z.fillRect(0,W,1024,128)}for(let H=0;H<512;H+=2){let W=0.005+X()*0.004,N=2+X()*6,q=X()*Math.PI*2,D=X()>0.42,E=0.05+X()*0.16;Z.strokeStyle=D?`rgba(42, 16, 6, ${E})`:`rgba(240, 158, 86, ${E*0.85})`,Z.lineWidth=1+X()*2.2,Z.beginPath();for(let F=0;F<=1024;F+=24){let R=H+Math.sin(F*W+q)*N;if(F===0)Z.moveTo(F,R);else Z.lineTo(F,R)}Z.stroke(),Y.strokeStyle=D?"rgba(95,95,95,0.22)":"rgba(55,55,55,0.18)",Y.lineWidth=1.5,Y.beginPath();for(let F=0;F<=1024;F+=32){let R=H+Math.sin(F*W+q)*N;if(F===0)Y.moveTo(F,R);else Y.lineTo(F,R)}Y.stroke()}for(let H=0;H<7;H++){let W=80+X()*864,N=40+X()*432,q=18+X()*34,D=7+X()*13,E=Z.createRadialGradient(W,N,1,W,N,q);E.addColorStop(0,"rgba(34, 12, 4, 0.72)"),E.addColorStop(0.55,"rgba(66, 26, 9, 0.35)"),E.addColorStop(1,"rgba(66, 26, 9, 0)"),Z.save(),Z.translate(W,N),Z.scale(1,D/q),Z.fillStyle=E,Z.beginPath(),Z.arc(0,0,q,0,Math.PI*2),Z.fill(),Z.restore()}return{map:k9($,1,1,!0),roughnessMap:k9(K,1,1,!1)}}function MY(){let $=document.createElement("canvas");$.width=512,$.height=512;let Z=$.getContext("2d"),K=RJ(8842),Y=Z.createLinearGradient(0,0,512,512);Y.addColorStop(0,"#c8b6a2"),Y.addColorStop(0.5,"#d5c4b0"),Y.addColorStop(1,"#bda893"),Z.fillStyle=Y,Z.fillRect(0,0,512,512);for(let X=0;X<240;X++){let U=K()*512,H=0.04+K()*0.1;Z.strokeStyle=K()>0.45?`rgba(115, 92, 70, ${H})`:`rgba(248, 238, 224, ${H})`,Z.lineWidth=0.8+K()*2.5,Z.beginPath(),Z.moveTo(0,U),Z.bezierCurveTo(168.96,U+(K()-0.5)*14,337.92,U+(K()-0.5)*14,512,U+(K()-0.5)*6),Z.stroke()}for(let X=0;X<2800;X++){let U=K()*512,H=K()*512;Z.fillStyle=K()>0.5?"rgba(95,78,62,0.06)":"rgba(255,248,238,0.05)",Z.fillRect(U,H,2,1.5)}return{map:k9($,2,2,!0)}}function kY(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=document.createElement("canvas");Z.width=512,Z.height=512;let K=Z.getContext("2d"),Y=RJ(5190);$.fillStyle="#365140",$.fillRect(0,0,512,512);for(let X=0;X<60;X++){let U=Y()*512,H=Y()*512,W=36+Y()*90,N=$.createRadialGradient(U,H,2,U,H,W),q=Y()>0.45;N.addColorStop(0,q?"rgba(94, 128, 104, 0.14)":"rgba(20, 34, 26, 0.16)"),N.addColorStop(1,"rgba(42, 64, 51, 0)"),$.fillStyle=N,$.beginPath(),$.arc(U,H,W,0,Math.PI*2),$.fill()}K.fillStyle="#808080",K.fillRect(0,0,512,512);for(let X=0;X<24000;X++){let U=Y()*512,H=Y()*512,W=Y();$.fillStyle=W>0.52?"rgba(116, 148, 126, 0.12)":"rgba(16, 28, 20, 0.16)",$.fillRect(U,H,1.8,1.8);let N=Math.floor(95+W*75);K.fillStyle=`rgb(${N},${N},${N})`,K.fillRect(U,H,2,2)}return{map:k9(Q,4,3,!0),bumpMap:k9(Z,6,4,!1)}}function VY(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=RJ(7712);$.fillStyle="#151916",$.fillRect(0,0,512,512);for(let K=0;K<90;K++){let Y=Z()*512,X=Z()*512,U=45+Z()*120,H=Z(),W=H<0.42?"rgba(38, 46, 36, 0.19)":H<0.72?"rgba(48, 36, 28, 0.16)":"rgba(8, 11, 9, 0.24)";for(let N of[-512,0,512])for(let q of[-512,0,512]){let D=Y+N,E=X+q;if(D+U<0||D-U>512||E+U<0||E-U>512)continue;let F=$.createRadialGradient(D,E,4,D,E,U);F.addColorStop(0,W),F.addColorStop(1,"rgba(20, 24, 20, 0)"),$.fillStyle=F,$.beginPath(),$.arc(D,E,U,0,Math.PI*2),$.fill()}}for(let K=0;K<14000;K++){let Y=Z()*512,X=Z()*512;$.fillStyle=Z()>0.5?"rgba(255,255,245,0.022)":"rgba(0,0,0,0.05)",$.fillRect(Y,X,1.5,1.5)}return k9(Q,1,1,!0)}function zY(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d");$.fillStyle="#1a1c1d",$.fillRect(0,0,256,256);let Z=8;for(let K=0;K<256;K+=Z){let Y=K/Z%2===0?0:Z/2;for(let X=0;X<256;X+=Z)$.fillStyle="#070809",$.beginPath(),$.arc(X+Y,K,2.3,0,Math.PI*2),$.fill()}return k9(Q,3,2,!0)}function LY(){let Q=document.createElement("canvas");Q.width=1024,Q.height=1024;let $=Q.getContext("2d"),Z=RJ(9921),K=$.createRadialGradient(512,512,40,512,512,512);K.addColorStop(0,"#222526"),K.addColorStop(0.45,"#151718"),K.addColorStop(0.85,"#0d0e10"),K.addColorStop(1,"#090a0b"),$.fillStyle=K,$.fillRect(0,0,1024,1024);for(let Y=0;Y<90;Y++){let X=Z()*1024,U=Z()*1024,H=40+Z()*140,W=$.createRadialGradient(X,U,2,X,U,H);W.addColorStop(0,Z()>0.5?"rgba(54, 58, 56, 0.08)":"rgba(6, 7, 8, 0.12)"),W.addColorStop(1,"rgba(18, 20, 21, 0)"),$.fillStyle=W,$.beginPath(),$.arc(X,U,H,0,Math.PI*2),$.fill()}return k9(Q,1,1,!0)}function BY(){let $=document.createElement("canvas");$.width=512,$.height=256;let Z=$.getContext("2d");Z.fillStyle="#141618",Z.fillRect(0,0,512,256),Z.strokeStyle="rgba(255,255,255,0.03)",Z.lineWidth=1;for(let K=0;K<512;K+=8)Z.beginPath(),Z.moveTo(K,0),Z.lineTo(K,256),Z.stroke();for(let K=0;K<256;K+=8)Z.beginPath(),Z.moveTo(0,K),Z.lineTo(512,K),Z.stroke();return Z.fillStyle="rgba(210, 214, 218, 0.55)",Z.font="bold 20px sans-serif",Z.textAlign="center",Z.fillText("STUDIO PRO",256,222),Z.fillStyle="rgba(180, 184, 188, 0.35)",Z.font="11px sans-serif",Z.fillText("SOFTBOX 90×60",256,238),k9($,1,1,!0)}var K8={length:10.8,width:6.5,height:3.6,eaveHeight:2.26,bevelStartZ:-1.72,wallThick:0.16,plinthHeight:0.24,plinthOverhang:0.22};function _Y(J){let Q=new o0;Q.name="WorshipHallDiorama",J.add(Q);let $=RY(),Z=MY(),K=kY(),Y=VY(),X=zY(),U=LY(),H=BY(),W={birch:new e0({map:Z.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new e0({map:Z.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new e0({color:1447961,roughness:0.88,metalness:0.05}),interiorWall:new e0({map:Y,color:16777215,roughness:0.92,metalness:0.02}),ceilingDark:new e0({map:Y,color:13159878,roughness:0.95,metalness:0.02}),carpet:new e0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.014,color:12046272,roughness:0.93,metalness:0}),stageCarpet:new e0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.012,color:13164240,roughness:0.9,metalness:0}),stepTrim:new e0({color:1316630,roughness:0.65,metalness:0.12}),curtain:new e0({color:855822,roughness:0.96,metalness:0}),pewWood:new e0({map:$.map,roughnessMap:$.roughnessMap,color:16766904,roughness:0.3,metalness:0.06}),pewSeat:new e0({color:2106402,roughness:0.86,metalness:0.02}),pewMetal:new e0({color:1316375,roughness:0.45,metalness:0.65}),aluminum:new e0({color:13685976,roughness:0.28,metalness:0.88}),darkMetal:new e0({color:1974564,roughness:0.42,metalness:0.78}),speakerBox:new e0({color:1382168,roughness:0.72,metalness:0.14}),speakerGrille:new e0({map:X,color:2040356,roughness:0.58,metalness:0.52}),paCabinet:new e0({color:1250582,roughness:0.68,metalness:0.16}),paGrille:new e0({map:X,color:1777184,roughness:0.54,metalness:0.55}),softboxHood:new e0({map:H,color:16777215,roughness:0.82,metalness:0.05,side:b8}),softboxPlain:new e0({color:1316376,roughness:0.84,metalness:0.05,side:b8}),softboxDiffuser:new e0({color:16775406,emissive:16773336,emissiveIntensity:2.2,roughness:0.3,side:b8}),ledTube:new e0({color:16777215,emissive:16251903,emissiveIntensity:3.4,roughness:0.15}),crossMetal:new e0({color:2500906,roughness:0.34,metalness:0.78}),crossGlow:new e0({color:13621972,emissive:11058354,emissiveIntensity:0.65,roughness:0.4}),tvBezel:new e0({color:1184533,roughness:0.38,metalness:0.45}),tvScreen:new e0({color:1840145,roughness:0.12,metalness:0.28}),studioFloor:new e0({map:U,color:16777215,roughness:0.9,metalness:0.04})},N=new s(new HJ(46,64),W.studioFloor);N.rotation.x=-Math.PI/2,N.position.y=-(K8.plinthHeight+0.08),N.receiveShadow=!0,Q.add(N);let q=xN(Q,W);gN(Q,W),pN(Q,W);let D=mN(Q,W),E=uN(Q,W);lN(Q,W,E),cN(Q,W);let F=sN(Q,W);iN(Q,W);let R=oN(J,Q,E,F,D);return{root:Q,lights:R,materials:W,softboxParts:E,ceilingParts:F,crossGlowParts:D,leftWallGroup:q}}function xN(J,Q){let{length:$,width:Z,height:K,eaveHeight:Y,bevelStartZ:X,wallThick:U,plinthHeight:H,plinthOverhang:W}=K8,N=$/2,q=Z/2,D=new o0;D.name="DioramaShell",J.add(D);let E=new s(new w0($+2*(U+W),H,Z+2*(U+W)),Q.birch);E.position.set(0,-H/2-0.08,0),E.castShadow=!0,E.receiveShadow=!0,D.add(E);let F=new s(new w0($+2*U,0.1,Z+2*U),Q.birchDarker);F.position.set(0,-0.05,0),F.castShadow=!0,F.receiveShadow=!0,D.add(F);let R=new s(new S8($,Z),Q.carpet);R.rotation.x=-Math.PI/2,R.position.set(0,0.002,0),R.receiveShadow=!0,D.add(R);let G=new s(new w0($+U,0.075,U),Q.birch);G.position.set(-U/2,0.0375,q+U/2),G.castShadow=!0,G.receiveShadow=!0,D.add(G);let O=new s(new w0(U,0.075,Z+2*U),Q.birch);O.position.set(N+U/2,0.0375,0),O.castShadow=!0,O.receiveShadow=!0,D.add(O);let B=new J9;B.moveTo(-(q+U),0),B.lineTo(q+U,0),B.lineTo(q+U,Y+0.06),B.lineTo(-(X-0.05),K+U),B.lineTo(-(q+U),K+U),B.closePath();let M=new M9(B,{depth:U,bevelEnabled:!1});M.rotateY(Math.PI/2);let I=new s(M,Q.exteriorShell);I.position.set(-N-U,0,0),I.castShadow=!0,I.receiveShadow=!0,D.add(I);let S=new J9;S.moveTo(-q,0),S.lineTo(q,0),S.lineTo(q,Y),S.lineTo(-X,K),S.lineTo(-q,K),S.closePath();let C=new NJ(S);C.rotateY(Math.PI/2);let A=C.attributes.position,y=C.attributes.uv;for(let z0=0;z0<A.count;z0++)y.setXY(z0,(A.getZ(z0)+q)/Z,A.getY(z0)/K);y.needsUpdate=!0;let k=new s(C,Q.interiorWall);k.position.set(-N+0.005,0,0),k.receiveShadow=!0,D.add(k);let z=new s(new w0(U+0.008,K+U,0.03),Q.birch);z.position.set(-N-U/2,(K+U)/2,q+U-0.01),z.castShadow=!0,z.receiveShadow=!0,D.add(z);let T=new s(new w0(0.03,K+U,U+0.008),Q.birch);T.position.set(-N-0.01,(K+U)/2,q+U/2),T.castShadow=!0,T.receiveShadow=!0,D.add(T);let b=new s(new w0($+U,Y+0.06,U),Q.exteriorShell);b.position.set(-U/2,(Y+0.06)/2,-q-U/2),b.castShadow=!0,b.receiveShadow=!0,D.add(b);let x=new s(new S8($,Y),Q.interiorWall);x.position.set(0,Y/2,-q+0.004),x.receiveShadow=!0,D.add(x);let m=X- -q,n=K-Y,d=Math.hypot(m,n),r=Math.atan2(n,m),l=(-q+X)/2,U0=(Y+K)/2,X0=new o0;X0.position.set(0,U0,l),X0.rotation.x=-r;let c=new s(new w0($+U,U,d+0.14),Q.exteriorShell);c.position.set(-U/2,U/2,0),c.castShadow=!0,c.receiveShadow=!0,X0.add(c);let q0=new s(new S8($,d+0.02),Q.ceilingDark);q0.rotation.x=Math.PI/2,q0.position.set(0,-0.003,0),q0.receiveShadow=!0,X0.add(q0),D.add(X0);let g=q+U-X,$0=(X+q+U)/2,F0=new s(new w0($+U,U,g),Q.exteriorShell);F0.position.set(-U/2,K+U/2,$0-0.028),F0.castShadow=!0,F0.receiveShadow=!0,D.add(F0);let G0=new s(new S8($,q-X+0.02),Q.ceilingDark);G0.rotation.x=Math.PI/2,G0.position.set(0,K-0.003,(X+q)/2),G0.receiveShadow=!0,D.add(G0);let Y0=new s(new w0($+U+0.012,U+0.006,0.036),Q.birch);Y0.position.set(-U/2,K+U/2,q+U-0.008),Y0.castShadow=!0,Y0.receiveShadow=!0,D.add(Y0);let O0=new J9;O0.moveTo(-(q+U),K),O0.lineTo(-X,K),O0.lineTo(q,Y),O0.lineTo(q,0),O0.lineTo(q+U,0),O0.lineTo(q+U,Y+0.08),O0.lineTo(-(X-0.06),K+U),O0.lineTo(-(q+U),K+U),O0.closePath();let y0=new M9(O0,{depth:0.032,bevelEnabled:!1});y0.rotateY(Math.PI/2);let S0=new s(y0,Q.birch);S0.position.set(N-0.004,0,0),S0.castShadow=!0,S0.receiveShadow=!0,D.add(S0);let o=new s(new w0($+U,0.025,U),Q.birchDarker);o.position.set(-U/2,K+0.004,q+U/2),D.add(o);let K0=new o0;K0.name="SymmetricLeftWall",K0.visible=!1,D.add(K0);let _=new s(new S8($+0.04,Y),Q.interiorWall);_.rotation.y=Math.PI,_.position.set(0,Y/2,q-0.008),_.castShadow=!1,_.receiveShadow=!0,K0.add(_);let k0=new o0;k0.position.set(0,U0,-l),k0.rotation.x=r;let Z0=new s(new S8($+0.04,d+0.04),Q.ceilingDark);return Z0.rotation.x=Math.PI/2,Z0.position.set(0,-0.003,0),Z0.castShadow=!1,Z0.receiveShadow=!0,k0.add(Z0),K0.add(k0),K0}function gN(J,Q){let{length:$,width:Z}=K8,K=$/2,Y=Z/2,X=new o0;X.name="CurvedStage",J.add(X);function U(q,D,E,F,R){let G=new J9,O=40;G.moveTo(-K,-Y),G.lineTo(-K,Y);for(let C=0;C<=40;C++){let A=C/40,y=Y-A*Z,k=y/Y,z=q+D*Math.cos(k*(Math.PI/2));G.lineTo(z,y)}G.closePath();let B=new M9(G,{depth:E,bevelEnabled:!1,curveSegments:32});B.rotateX(-Math.PI/2);let M=B.attributes.position,I=B.attributes.uv;for(let C=0;C<M.count;C++)I.setXY(C,(M.getX(C)+K)*0.18,(M.getZ(C)+Y)*0.18);I.needsUpdate=!0;let S=new s(B,[R,Q.stepTrim]);return S.position.y=F,S.castShadow=!0,S.receiveShadow=!0,S}let H=U(-2.42,0.42,0.2,0.001,Q.carpet);X.add(H);let W=U(-2.82,0.4,0.21,0.201,Q.stageCarpet);X.add(W);function N(q,D,E){let F=[],R=36;for(let B=0;B<=36;B++){let M=B/36,I=-Y+M*Z,S=I/Y,C=q+D*Math.cos(S*(Math.PI/2))+0.008;F.push(new w(C,E,I))}let G=new w6(F),O=new s(new A6(G,44,0.014,8,!1),Q.stepTrim);O.castShadow=!0,X.add(O)}N(-2.42,0.42,0.198),N(-2.82,0.4,0.408)}function IY(J){let Q=new o0,$=new J9;$.moveTo(0,0),$.lineTo(0.42,0),$.lineTo(0.42,0.11),$.lineTo(0.14,0.34),$.lineTo(0.02,0.32),$.lineTo(0,0.22),$.closePath();let Z=new M9($,{depth:0.62,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});Z.translate(-0.21,0,-0.31);let K=new s(Z,J.speakerBox);K.castShadow=!0,K.receiveShadow=!0,Q.add(K);let Y=Math.atan2(0.23000000000000004,0.27999999999999997),X=Math.hypot(0.27999999999999997,0.23000000000000004),U=new s(new w0(X*0.88,0.014,0.54),J.speakerGrille);U.position.set(0.075,0.228,0),U.rotation.z=-Y,U.castShadow=!0,Q.add(U);let H=new w0(0.12,0.06,0.018);for(let W of[-1,1]){let N=new s(H,J.darkMetal);N.position.set(-0.02,0.13,W*0.315),Q.add(N)}return Q}function pN(J,Q){let Z=IY(Q);Z.position.set(-3.12,0.412,2.02),Z.rotation.y=Math.PI-0.32,J.add(Z);let K=IY(Q);K.position.set(-3.08,0.412,-1.68),K.rotation.y=Math.PI+0.36,J.add(K)}function mN(J,Q){let $=-K8.length/2,Z=K8.width/2,K=0.41,Y=new o0;Y.name="StageCurtains";let X=-Z+0.03,H=Z-0.03-X,W=44,N=W*4,D=new S8(H,1,N,6),E=D.attributes.position;for(let c=0;c<E.count;c++){let q0=E.getX(c),g=E.getY(c)+0.5,$0=-q0,F0=K8.height-0.025;if($0<K8.bevelStartZ){let y0=(K8.bevelStartZ-$0)/(K8.bevelStartZ- -Z);F0=K8.height-0.025-y0*(K8.height-K8.eaveHeight)}let G0=0.41+g*(F0-0.41),Y0=0.048*(0.72+0.28*(1-g)),O0=Math.sin(q0/H*W*Math.PI*2)*Y0+Math.sin(q0/H*(W*0.37)*Math.PI*2)*0.012;E.setY(c,G0),E.setZ(c,O0)}D.computeVertexNormals();let F=new s(D,Q.curtain);F.rotation.y=Math.PI/2,F.position.set($+0.09,0,0),F.castShadow=!0,F.receiveShadow=!0,Y.add(F),J.add(Y);let R=new o0;R.position.set($+0.21,2.02,0);let G=new s(new w0(0.055,1.32,0.068),Q.crossMetal);G.castShadow=!0,R.add(G);let O=new s(new w0(0.055,0.068,0.78),Q.crossMetal);O.position.set(0,0.24,0),O.castShadow=!0,R.add(O);let B=new s(new w0(0.018,1.34,0.088),Q.crossGlow);B.position.set(-0.032,0,0),R.add(B);let M=new s(new w0(0.018,0.088,0.8),Q.crossGlow);M.position.set(-0.032,0.24,0),R.add(M);for(let c of[-0.42,0.24]){let q0=new s(new a0(0.012,0.012,0.16,8),Q.darkMetal);q0.rotation.z=Math.PI/2,q0.position.set(-0.1,c,0),R.add(q0)}J.add(R);let I=-2.45,S=0,C=3.08,A=new o0;A.name="CeilingSuspendedTV",A.position.set(I,C,S);let y=K8.height-C,k=new s(new w0(0.24,0.024,0.24),Q.darkMetal);k.position.set(-0.08,y-0.014,0),A.add(k);let z=new a0(0.008,0.008,0.018,8);for(let c of[-0.08,0.08])for(let q0 of[-0.08,0.08]){let g=new s(z,Q.aluminum);g.position.set(-0.08+c,y-0.026,q0),A.add(g)}let T=y*0.55,b=y-T+0.04,x=new s(new a0(0.026,0.026,T,14),Q.darkMetal);x.position.set(-0.08,y-T/2,0),x.castShadow=!0,A.add(x);let m=new s(new a0(0.034,0.034,0.05,14),Q.aluminum);m.position.set(-0.08,y-T,0),A.add(m);let n=new s(new a0(0.02,0.02,b,14),Q.darkMetal);n.position.set(-0.08,b/2-0.02,0),n.castShadow=!0,A.add(n);let d=new o0;d.rotation.z=-0.09,A.add(d);let r=new s(new w0(0.07,0.16,0.14),Q.darkMetal);r.position.set(-0.055,0,0),d.add(r);let l=new s(new w0(0.025,0.06,0.58),Q.darkMetal);l.position.set(-0.035,0,0),d.add(l);for(let c of[-0.24,0.24]){let q0=new s(new w0(0.022,0.42,0.035),Q.darkMetal);q0.position.set(-0.025,0,c),d.add(q0)}let U0=new s(new w0(0.048,0.78,1.36),Q.tvBezel);U0.castShadow=!0,U0.receiveShadow=!0,d.add(U0);let X0=new s(new S8(1.31,0.73),Q.tvScreen);return X0.rotation.y=Math.PI/2,X0.position.set(0.026,0,0),d.add(X0),J.add(A),{glowMeshes:[B,M],crossPosition:R.position.clone()}}function dN(J,Q=0.018){let $=new o0;$.name="HalfCouplerClamp";let Z=Q+0.017,K=0.046,Y=new s(new n9(Q+0.009,0.011,10,22),J.aluminum);Y.scale.set(1,1,1.85),Y.castShadow=!0,$.add(Y);let X=new s(new w0(0.026,0.024,K),J.aluminum);X.position.set(-Z-0.004,0,0),$.add(X);let U=new s(new a0(0.0055,0.0055,K+0.01,8),J.darkMetal);U.rotation.x=Math.PI/2,U.position.set(-Z-0.008,0,0),$.add(U);let H=new s(new w0(0.032,0.028,K*0.85),J.aluminum);H.position.set(Z+0.006,0.004,0),$.add(H);let W=new s(new a0(0.0055,0.0055,0.075,8),J.aluminum);W.rotation.z=Math.PI/2,W.position.set(Z+0.026,0.006,0),$.add(W);let N=new s(new a0(0.013,0.013,0.02,12),J.darkMetal);N.rotation.z=Math.PI/2,N.position.set(Z+0.056,0.006,0),$.add(N);let q=new s(new w0(0.014,0.068,0.018),J.darkMetal);q.position.set(Z+0.062,0.006,0),q.rotation.x=0.35,$.add(q);let D=new s(new w0(0.034,0.026,0.042),J.aluminum);D.position.set(0,-Z-0.004,0),$.add(D);let E=0.11,F=new s(new a0(0.0095,0.0095,E,12),J.aluminum);F.position.set(0,-Z-0.014-E/2,0),F.castShadow=!0,$.add(F);let R=new s(new a0(0.013,0.013,0.012,12),J.darkMetal);return R.position.set(0,-Z-0.022,0),$.add(R),{group:$,pinTipY:-Z-0.014-E}}function CY(J,Q,$,Z,K){let Y=J/2,X=Q/2,U=$/2,H=Z/2,W=-K/2,N=K/2,q=[],D=[];function E(A,y,k,z,T=!1){if(q.push(...A,...y,...k,...A,...k,...z),T)D.push(1,0,0,0,0,1,1,0,0,1,1,1);else D.push(0,0,1,0,1,1,0,0,1,1,0,1)}let F=[-Y,X,W],R=[Y,X,W],G=[Y,-X,W],O=[-Y,-X,W],B=[-U,H,N],M=[U,H,N],I=[U,-H,N],S=[-U,-H,N];E(F,R,M,B),E(O,F,B,S),E(R,G,I,M),E(I,S,O,G,!1);let C=new P8;return C.setAttribute("position",new X8(q,3)),C.setAttribute("uv",new X8(D,2)),C.addGroup(0,18,0),C.addGroup(18,6,1),C.computeVertexNormals(),C}function uN(J,Q){let $=new o0;$.name="LightingTruss",J.add($);let Z=-0.42,K=3.36,Y=-1.68,X=1.68,U=X-Y,H=(Y+X)/2,W=0.125,N=0.018,q=new a0(N,N,U,10);q.rotateX(Math.PI/2);let D=[[-W,-W],[W,-W],[-W,W],[W,W]];for(let[y,k]of D){let z=new s(q,Q.aluminum);z.position.set(Z+y,K+k,H),z.castShadow=!0,$.add(z)}let E=new w(0,1,0);function F(y,k,z=0.009){let T=new w().subVectors(k,y),b=T.length(),x=new s(new a0(z,z,b,6),Q.aluminum);x.position.copy(y).add(k).multiplyScalar(0.5),x.quaternion.setFromUnitVectors(E,T.normalize()),$.add(x)}let R=15,G=U/R;for(let y=0;y<=R;y++){let k=Y+y*G;if(y===0||y===R||y%2===0){let z=new w(Z-W,K-W,k),T=new w(Z+W,K-W,k),b=new w(Z+W,K+W,k),x=new w(Z-W,K+W,k);F(z,T,0.011),F(T,b,0.011),F(b,x,0.011),F(x,z,0.011)}if(y<R){let z=k+G,T=y%2===0;F(new w(Z+W,K+(T?-W:W),k),new w(Z+W,K+(T?W:-W),z)),F(new w(Z-W,K+(T?W:-W),k),new w(Z-W,K+(T?-W:W),z)),F(new w(Z+(T?-W:W),K+W,k),new w(Z+(T?W:-W),K+W,z)),F(new w(Z+(T?W:-W),K-W,k),new w(Z+(T?-W:W),K-W,z))}}let O=[-1.46,0,1.46];for(let y of O){let k=K8.height-(K+W),z=new s(new a0(0.014,0.014,k,8),Q.darkMetal);z.position.set(Z,K+W+k/2,y),$.add(z);let T=new s(new w0(0.18,0.025,0.18),Q.darkMetal);T.position.set(Z,K8.height-0.014,y),$.add(T)}let B=CY(0.24,0.22,0.94,0.48,0.44),M=[Q.softboxPlain,Q.softboxHood],I=new w(-4.05,1.32,0),S=[],C=[];function A(y,k=1){let z=Z+k*W,T=K-W,b=new o0;b.position.set(z,T,y),$.add(b);let{group:x,pinTipY:m}=dN(Q,N);if(k<0)x.rotation.y=Math.PI;b.add(x);let n=T+m-0.16,d=new w(z,n,y),r=new w().subVectors(I,d),l=Math.hypot(r.x,r.z),U0=Math.atan2(r.x,r.z),X0=Math.atan2(-r.y,l),c=new o0;c.position.set(0,m,0),c.rotation.y=U0,b.add(c);let q0=new s(new a0(0.019,0.022,0.072,14),Q.darkMetal);q0.position.set(0,0.018,0),c.add(q0);let g=new s(new a0(0.005,0.005,0.045,8),Q.aluminum);g.rotation.z=Math.PI/2,g.position.set(0.024,0.022,0),c.add(g);let $0=new s(new w0(0.012,0.036,0.014),Q.darkMetal);$0.position.set(0.046,0.022,0),c.add($0);let F0=new s(new w0(0.31,0.026,0.034),Q.darkMetal);F0.position.set(0,-0.022,0),F0.castShadow=!0,c.add(F0);for(let z0 of[-1,1]){let J0=new s(new w0(0.024,0.165,0.034),Q.darkMetal);J0.position.set(z0*0.145,-0.095,0),J0.castShadow=!0,c.add(J0);let j0=new s(new a0(0.024,0.024,0.02,14),Q.aluminum);if(j0.rotation.z=Math.PI/2,j0.position.set(z0*0.164,-0.16,0),c.add(j0),z0===1){let E0=new s(new w0(0.014,0.068,0.018),Q.darkMetal);E0.position.set(0.18,-0.175,-0.018),E0.rotation.x=0.5,c.add(E0)}}let G0=new o0;G0.position.set(0,-0.16,0),G0.rotation.x=X0,c.add(G0);let Y0=new s(new a0(0.11,0.118,0.28,18),Q.darkMetal);Y0.rotation.x=Math.PI/2,Y0.position.set(0,0,-0.02),Y0.castShadow=!0,G0.add(Y0);let O0=new s(new a0(0.125,0.125,0.04,18),Q.aluminum);O0.rotation.x=Math.PI/2,O0.position.set(0,0,0.11),G0.add(O0);let y0=new s(new a0(0.082,0.102,0.055,16),Q.aluminum);y0.rotation.x=Math.PI/2,y0.position.set(0,0,-0.175),G0.add(y0);let S0=new s(new n9(0.052,0.008,8,16,Math.PI),Q.darkMetal);S0.position.set(0,0.095,-0.11),S0.rotation.y=Math.PI/2,G0.add(S0);let o=new s(B,M);o.position.set(0,0,0.34),o.castShadow=!0,G0.add(o);let K0=new s(new S8(0.88,0.43),Q.softboxDiffuser);K0.position.set(0,0,0.545),G0.add(K0),S.push(K0);let _=new w6([new w(-k*W*0.2,2*W,0.08),new w(0.06*k,W,0.11),new w(0.08*k,-0.06,0.05),new w(0,m-0.03,0)]),k0=new s(new A6(_,18,0.0038,6,!1),Q.aluminum);b.add(k0);let Z0=r.clone().normalize();C.push(d.clone().addScaledVector(Z0,0.56))}return A(1.32,1),A(-1.32,-1),{diffuserMeshes:S,lampPositions:C,stageAimCenter:I}}function lN(J,Q,$){let Z=new o0;Z.name="WallMountedSquareSoftbox",J.add(Z);let K=K8.width/2,Y=K8.bevelStartZ- -K,X=K8.height-K8.eaveHeight,U=Math.atan2(X,Y),H=0.78,W=2.45,N=-K+H*Y,q=K8.eaveHeight+H*X,D=-Math.cos(U),E=Math.sin(U),F=0.14,R=new o0;R.position.set(W,q,N),R.rotation.x=-U,Z.add(R);let G=new s(new w0(0.16,0.016,0.26),Q.darkMetal);G.position.set(0,-0.01,0),G.castShadow=!0,G.receiveShadow=!0,R.add(G);let O=new a0(0.007,0.007,0.014,6);for(let J0 of[-0.055,0.055])for(let j0 of[-0.095,0.095]){let E0=new s(O,Q.aluminum);E0.position.set(J0,-0.02,j0),R.add(E0)}let B=new s(new w0(0.036,F,0.036),Q.darkMetal);B.position.set(0,-0.01-F/2,0),B.castShadow=!0,R.add(B);let M=new w(0,-0.012,0.095),I=new w(0,-0.1,0),S=new w().subVectors(I,M),C=new s(new w0(0.024,S.length(),0.024),Q.darkMetal);C.position.copy(M).add(I).multiplyScalar(0.5),C.quaternion.setFromUnitVectors(new w(0,1,0),S.clone().normalize()),C.castShadow=!0,R.add(C);let A=q+D*F,y=N+E*F,k=new s(new w0(0.044,0.044,0.044),Q.darkMetal);k.position.set(W,A,y),Z.add(k);let z=0.065,T=A-0.022,b=T-z,x=new s(new a0(0.0095,0.0095,z,12),Q.aluminum);x.position.set(W,T-z/2,y),x.castShadow=!0,Z.add(x);let m=new s(new a0(0.013,0.013,0.012,12),Q.darkMetal);m.position.set(W,T-0.016,y),Z.add(m);let n=y,d=b-0.14,r=new w(W,d,n),l=new w(-1.05,1.1,0.15),U0=new w().subVectors(l,r),X0=Math.hypot(U0.x,U0.z),c=Math.atan2(U0.x,U0.z),q0=Math.atan2(-U0.y,X0),g=new o0;g.position.set(W,b,n),g.rotation.y=c,Z.add(g);let $0=new s(new a0(0.019,0.022,0.072,14),Q.darkMetal);$0.position.set(0,0.018,0),g.add($0);let F0=new s(new a0(0.005,0.005,0.045,8),Q.aluminum);F0.rotation.z=Math.PI/2,F0.position.set(0.024,0.022,0),g.add(F0);let G0=new s(new w0(0.012,0.036,0.014),Q.darkMetal);G0.position.set(0.046,0.022,0),g.add(G0);let Y0=new s(new w0(0.31,0.026,0.034),Q.darkMetal);Y0.position.set(0,-0.022,0),Y0.castShadow=!0,g.add(Y0);for(let J0 of[-1,1]){let j0=new s(new w0(0.024,0.145,0.034),Q.darkMetal);j0.position.set(J0*0.145,-0.088,0),j0.castShadow=!0,g.add(j0);let E0=new s(new a0(0.024,0.024,0.02,14),Q.aluminum);if(E0.rotation.z=Math.PI/2,E0.position.set(J0*0.164,-0.14,0),g.add(E0),J0===1){let A0=new s(new w0(0.014,0.068,0.018),Q.darkMetal);A0.position.set(0.18,-0.155,-0.018),A0.rotation.x=0.5,g.add(A0)}}let O0=new o0;O0.position.set(0,-0.14,0),O0.rotation.x=q0,g.add(O0);let y0=new s(new a0(0.11,0.118,0.28,18),Q.darkMetal);y0.rotation.x=Math.PI/2,y0.position.set(0,0,-0.02),y0.castShadow=!0,O0.add(y0);let S0=new s(new a0(0.125,0.125,0.04,18),Q.aluminum);S0.rotation.x=Math.PI/2,S0.position.set(0,0,0.11),O0.add(S0);let o=new s(new a0(0.082,0.102,0.055,16),Q.aluminum);o.rotation.x=Math.PI/2,o.position.set(0,0,-0.175),O0.add(o);let K0=new s(new n9(0.052,0.008,8,16,Math.PI),Q.darkMetal);K0.position.set(0,0.095,-0.11),K0.rotation.y=Math.PI/2,O0.add(K0);let _=CY(0.22,0.22,0.62,0.62,0.42),k0=new s(_,[Q.softboxPlain,Q.softboxHood]);k0.position.set(0,0,0.33),k0.castShadow=!0,O0.add(k0);let Z0=new s(new S8(0.57,0.57),Q.softboxDiffuser);Z0.position.set(0,0,0.525),O0.add(Z0),$.diffuserMeshes.push(Z0);let z0=U0.clone().normalize();$.wallSpotInfo={pos:r.clone().addScaledVector(z0,0.54),target:new w(-1.05,0.55,0.15)}}function cN(J,Q){let $=new o0;$.name="SuspendedPASpeakers",J.add($);let Z=new J9;Z.moveTo(-0.17,-0.13),Z.lineTo(0.17,-0.175),Z.lineTo(0.17,0.175),Z.lineTo(-0.17,0.13),Z.closePath();let K=0.56,Y=new M9(Z,{depth:K,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});Y.translate(0,0,-K/2);function X(){let W=new o0,N=K8.height-3.28,q=0.23,D=Math.max(0.05,N-0.23-0.015),E=new s(new a0(0.017,0.017,D,10),Q.darkMetal);E.position.set(0,0.23+D/2,0),W.add(E);let F=new s(new w0(0.16,0.022,0.16),Q.darkMetal);F.position.set(0,N-0.014,0),W.add(F);let R=new s(new w0(0.032,0.022,K+0.09),Q.darkMetal);R.position.set(0,0.23,0),W.add(R);for(let M of[-1,1]){let I=new s(new w0(0.032,0.25,0.02),Q.darkMetal);I.position.set(0,0.10500000000000001,M*(K/2+0.038)),W.add(I);let S=new s(new a0(0.015,0.015,0.028,10),Q.darkMetal);S.rotation.x=Math.PI/2,S.position.set(0,0,M*(K/2+0.032)),W.add(S)}let G=new o0;G.rotation.z=-0.22,W.add(G);let O=new s(Y,Q.paCabinet);O.castShadow=!0,O.receiveShadow=!0,G.add(O);let B=new s(new w0(0.014,0.325,K-0.025),Q.paGrille);return B.position.set(0.18,0,0),G.add(B),W}let U=X();U.position.set(-2.45,3.28,1.38),U.rotation.y=-0.16,$.add(U);let H=X();H.position.set(-2.45,3.28,-1.38),H.rotation.y=0.16,$.add(H)}function sN(J,Q){let $=new o0;$.name="CeilingLEDs",J.add($);let Z=[],K=[{x:-3.95,z:0,len:1.15},{x:-1.45,z:0,len:1.05},{x:1.45,z:0,len:1.18},{x:3.75,z:0,len:1.18}];for(let Y of K){let X=new o0;X.position.set(Y.x,K8.height-0.032,Y.z);let U=new s(new w0(Y.len+0.08,0.028,0.09),Q.darkMetal);U.position.y=0.014,X.add(U);let H=new s(new w0(Y.len,0.028,0.068),Q.ledTube);H.position.y=-0.008,X.add(H),Z.push(H);for(let W of[-1,1]){let N=new s(new w0(0.03,0.04,0.094),Q.aluminum);N.position.set(W*(Y.len/2+0.02),0.004,0),X.add(N)}$.add(X)}return{tubeMeshes:Z,fixturePositions:K}}function nN(J,Q=0){let $=new o0,Z=2.28,K=0.45,Y=0.42,X=0.032,U=new s(new w0(0.42,0.055,2.28),J.pewSeat);U.position.set(0,0.45,0),U.castShadow=!0,U.receiveShadow=!0,$.add(U);let H=new s(new w0(0.39,0.016,2.25),J.pewSeat);H.position.set(0,0.481,0),$.add(H);let W=-0.17,N=new o0;N.position.set(0.245,0.72,0),N.rotation.z=W;let q=J.pewWood,D=new w0(0.036,0.165,2.2399999999999998),E=new w0(0.036,0.155,2.2399999999999998);for(let B of[D,E]){let M=B.attributes.uv;for(let I=0;I<M.count;I++)M.setXY(I,M.getX(I)+Q*0.17,M.getY(I)+Q*0.23);M.needsUpdate=!0}let F=new s(D,q);F.position.set(0,0.095,0),F.castShadow=!0,F.receiveShadow=!0,N.add(F);let R=new s(E,q);R.position.set(0,-0.085,0),R.castShadow=!0,R.receiveShadow=!0,N.add(R);for(let B of[-1.1219999999999999,1.1219999999999999]){let M=new s(new w0(0.044,0.44,0.03),J.pewMetal);M.position.set(0.004,-0.02,B),M.castShadow=!0,N.add(M)}$.add(N);let G=[-1.0799999999999998,0,1.0799999999999998];for(let B of G){let M=new s(new w0(0.032,0.45,0.032),J.pewMetal);M.position.set(-0.16999999999999998,0.225,B),M.castShadow=!0,$.add(M);let I=new s(new w0(0.032,0.47000000000000003,0.032),J.pewMetal);I.position.set(0.19,0.225,B),I.rotation.z=-0.08,I.castShadow=!0,$.add(I);let S=new s(new w0(0.39999999999999997,0.032,0.032),J.pewMetal);S.position.set(0.01,0.41200000000000003,B),$.add(S);let C=new s(new w0(0.39999999999999997,0.022,0.022),J.pewMetal);C.position.set(0.01,0.14,B),$.add(C)}let O=new s(new w0(0.024,0.024,2.1599999999999997),J.pewMetal);return O.position.set(0.04,0.14,0),$.add(O),$}function iN(J,Q){let $=new o0;$.name="SeatingPews",J.add($);let Z=5,K=0.5,Y=0.96,X=[1.58,-1.58],U=0;for(let H=0;H<Z;H++){let W=K+H*Y;for(let N=0;N<X.length;N++){let q=nN(Q,U++);q.position.set(W,0.002,X[N]),$.add(q)}}}function oN(J,Q,$,Z,K){let Y=new _7(14477024,1975840,0.42);J.add(Y);let X=new DJ(16774374,1.35);X.position.set(9.5,11.5,10.5),X.castShadow=!0,X.shadow.mapSize.set(2048,2048),X.shadow.camera.near=2,X.shadow.camera.far=34,X.shadow.camera.left=-9.5,X.shadow.camera.right=9.5,X.shadow.camera.top=9.5,X.shadow.camera.bottom=-9.5,X.shadow.bias=-0.0004,X.shadow.normalBias=0.025,J.add(X);let U=new DJ(13359332,0.36);U.position.set(-8,6.5,-9),J.add(U);let H=[],W=$.stageAimCenter||new w(-4.05,1,0);if($.lampPositions.forEach((E)=>{let F=new qJ(16773596,44,16,Math.PI/3.1,0.65,1.45);F.position.copy(E),F.target.position.set(W.x,0.72,W.z),F.castShadow=!0,F.shadow.mapSize.set(1024,1024),F.shadow.bias=-0.0006,F.shadow.normalBias=0.02,F.userData.baseIntensity=44,Q.add(F),Q.add(F.target),H.push(F)}),$.wallSpotInfo){let E=new qJ(16773596,38,16,Math.PI/3.1,0.65,1.45);E.position.copy($.wallSpotInfo.pos),E.target.position.copy($.wallSpotInfo.target),E.castShadow=!0,E.shadow.mapSize.set(1024,1024),E.shadow.bias=-0.0006,E.shadow.normalBias=0.02,E.userData.baseIntensity=38,Q.add(E),Q.add(E.target),H.push(E)}let N=[],q=[{x:-3.95,y:K8.height-0.22,z:0,intensity:9},{x:-1.45,y:K8.height-0.22,z:0,intensity:11.5},{x:1.45,y:K8.height-0.22,z:0,intensity:12.5},{x:3.75,y:K8.height-0.22,z:0,intensity:11.5}];for(let E of q){let F=new a9(16185596,E.intensity,13.5,1.6);F.position.set(E.x,E.y,E.z),F.userData.baseIntensity=E.intensity,Q.add(F),N.push(F)}let D=new a9(14477536,2.8,3.6,1.8);return D.position.set(K.crossPosition.x+0.35,K.crossPosition.y+0.15,K.crossPosition.z),Q.add(D),{hemiLight:Y,studioKey:X,studioRim:U,softboxLights:H,ceilingLights:N,crossLight:D}}var MJ={hero:{pos:new w(12.2,3.05,11.9),target:new w(-0.2,1.38,-0.25),fov:33},wide_rear:{pos:new w(4.85,1.86,0),target:new w(-3.4,1.82,0),fov:38},right_wall:{pos:new w(2.45,1.98,-2.94),target:new w(-3.65,1.78,0.12),fov:45},stage:{pos:new w(2.8,1.88,2.55),target:new w(-4.1,1.65,0),fov:35},truss:{pos:new w(2.65,2.88,1.55),target:new w(-1.15,3.08,0),fov:38},top:{pos:new w(1.5,13,5.4),target:new w(-0.3,0.5,0),fov:33},side_cutaway:{pos:new w(0,1.82,18),target:new w(0,1.66,0),fov:28}},kJ={studio:{exposure:1.08,envIntensity:0.34,hemi:0.44,studioKey:1.38,studioRim:0.38,softboxMult:1,ceilingMult:1,crossMult:1},worship:{exposure:0.98,envIntensity:0.18,hemi:0.2,studioKey:0.58,studioRim:0.24,softboxMult:1.45,ceilingMult:0.28,crossMult:1.8},inspect:{exposure:1.28,envIntensity:0.62,hemi:0.82,studioKey:1.95,studioRim:0.72,softboxMult:1.15,ceilingMult:1.35,crossMult:1.1}};function g$(J){let Q=document.getElementById("error-banner"),$=document.getElementById("loading-overlay");if($)$.classList.add("is-hidden");if(Q)Q.textContent=J,Q.classList.remove("hidden")}function wY(){let J=document.getElementById("scene-canvas");if(!J){g$("Не удалось найти элемент canvas для отображения 3D-сцены.");return}let Q;try{Q=new y$({canvas:J,antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!1})}catch(c){g$(`Ваш браузер не поддерживает WebGL: ${c?.message||c}`);return}Q.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Q.setSize(window.innerWidth,window.innerHeight),Q.outputColorSpace=I6,Q.toneMapping=eJ,Q.toneMappingExposure=kJ.studio.exposure,Q.shadowMap.enabled=!0,Q.shadowMap.type=cJ,Q.shadowMap.autoUpdate=!1,Q.shadowMap.needsUpdate=!0;let $=new C6;$.background=new i0(723981),$.fog=new UJ(723981,0.022);let Z=new FJ(Q),K=Z.fromScene(new x$,0.04).texture;$.environment=K,$.environmentIntensity=kJ.studio.envIntensity,Z.dispose();let Y=new _8(33,window.innerWidth/window.innerHeight,0.1,120);Y.position.copy(MJ.hero.pos);let X=new h$(Y,J);X.target.copy(MJ.hero.target),X.enableDamping=!0,X.dampingFactor=0.08,X.rotateSpeed=0.72,X.zoomSpeed=0.85,X.panSpeed=0.7,X.minDistance=1.6,X.maxDistance=28,X.maxPolarAngle=Math.PI*0.495,X.autoRotate=!1,X.autoRotateSpeed=0.55,X.update();let U=_Y($),H="studio",W=!1,N=!0,q=!0,D=null,E=null,F=!1,R=0,G=new w,O=new w;function B(c=2){if(R=Math.max(R,c),E===null)E=requestAnimationFrame(X0)}function M(c){let q0=MJ[c];if(!q0)return;D={startTime:performance.now(),duration:750,fromPos:Y.position.clone(),toPos:q0.pos.clone(),fromTarget:X.target.clone(),toTarget:q0.target.clone(),fromFov:Y.fov,toFov:q0.fov??33},B(4)}function I(){let c=kJ[H]||kJ.studio;Q.toneMappingExposure=c.exposure,$.environmentIntensity=c.envIntensity,U.lights.hemiLight.intensity=c.hemi,U.lights.studioKey.intensity=c.studioKey,U.lights.studioRim.intensity=c.studioRim,U.lights.softboxLights.forEach((q0)=>{let g=q0.userData.baseIntensity||44;q0.intensity=N?g*c.softboxMult:0}),U.materials.softboxDiffuser.emissiveIntensity=N?2.2*c.softboxMult:0.04,U.lights.ceilingLights.forEach((q0)=>{q0.intensity=W?q0.userData.baseIntensity*c.ceilingMult:0}),U.materials.ledTube.emissiveIntensity=W?3.4*Math.max(0.45,c.ceilingMult):0.06,U.lights.crossLight.intensity=q?2.8*c.crossMult:0,U.materials.crossGlow.emissiveIntensity=q?0.9*c.crossMult:0,Q.shadowMap.needsUpdate=!0,B(2)}I();let S=new URLSearchParams(window.location.search),C=S.get("mood");if(C&&kJ[C])H=C,I();let A=S.get("cam");if(A&&MJ[A]){let c=MJ[A];Y.position.copy(c.pos),X.target.copy(c.target),Y.fov=c.fov??33,Y.updateProjectionMatrix(),X.update(),B(3)}if(S.get("clean")==="1")for(let c of["hud-header","control-panel","hud-footer"]){let q0=document.getElementById(c);if(q0)q0.style.display="none"}X.addEventListener("start",()=>{D=null,F=!0,B(4)}),X.addEventListener("end",()=>{F=!1,B(10)}),X.addEventListener("change",()=>{B(2)});let y=document.querySelectorAll("[data-camera]");y.forEach((c)=>{c.addEventListener("click",()=>{let q0=c.getAttribute("data-camera");y.forEach((g)=>g.classList.toggle("active",g===c)),M(q0)})});let k=document.querySelectorAll("[data-mood]");k.forEach((c)=>{c.addEventListener("click",()=>{H=c.getAttribute("data-mood")||"studio",k.forEach((q0)=>q0.classList.toggle("active",q0===c)),I()})});let z=document.getElementById("toggle-ceiling");if(z)z.addEventListener("change",(c)=>{W=c.target.checked,I()});let T=document.getElementById("toggle-softboxes");if(T)T.addEventListener("change",(c)=>{N=c.target.checked,I()});let b=document.getElementById("toggle-cross-glow");if(b)b.addEventListener("change",(c)=>{q=c.target.checked,I()});let x=document.getElementById("toggle-autorotate");if(x)x.addEventListener("change",(c)=>{if(X.autoRotate=c.target.checked,X.autoRotate)B(2)});let m=document.getElementById("btn-reset");if(m)m.addEventListener("click",()=>{y.forEach((c)=>c.classList.toggle("active",c.getAttribute("data-camera")==="hero")),M("hero")});let n=document.getElementById("btn-toggle-panel"),d=document.getElementById("control-panel");if(n&&d)n.addEventListener("click",()=>{let c=d.classList.toggle("is-collapsed");n.setAttribute("aria-expanded",String(!c))});J.addEventListener("webglcontextlost",(c)=>{if(c.preventDefault(),E!==null)cancelAnimationFrame(E),E=null;g$("Контекст WebGL был потерян. Попробуйте обновить страницу.")});function r(){let{innerWidth:c,innerHeight:q0}=window;Y.aspect=c/q0,Y.updateProjectionMatrix(),Q.setSize(c,q0),B(2)}window.addEventListener("resize",r);function l(c){return 1-Math.pow(1-c,3)}let U0=!1;function X0(c){if(E=null,D){let g=Math.min(1,(c-D.startTime)/D.duration),$0=l(g);Y.position.lerpVectors(D.fromPos,D.toPos,$0),X.target.lerpVectors(D.fromTarget,D.toTarget,$0);let F0=D.fromFov+(D.toFov-D.fromFov)*$0;if(Math.abs(F0-Y.fov)>0.0001)Y.fov=F0,Y.updateProjectionMatrix();if(g>=1)D=null}if(G.copy(Y.position),O.copy(X.target),X.update(),U.leftWallGroup){let g=Y.position;U.leftWallGroup.visible=g.z<K8.width/2-0.02&&g.x<K8.length/2+0.15&&g.y<K8.height+0.1}if(Q.render($,Y),!U0){U0=!0;let g=document.getElementById("loading-overlay");if(g)g.classList.add("is-hidden")}let q0=G.distanceToSquared(Y.position)>0.0000001||O.distanceToSquared(X.target)>0.0000001;if(R>0)R-=1;if(D||X.autoRotate||F||q0||R>0)E=requestAnimationFrame(X0)}B(2)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",wY);else wY();

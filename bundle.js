var RZ="172",_9={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},w9={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},MZ=0,NQ=1,VZ=2;var qQ=1,cJ=2,Z9=3,R6=0,f8=1,x8=2,P9=0,o6=1,DQ=2,EQ=3,OQ=4,kZ=5,M6=100,LZ=101,zZ=102,BZ=103,IZ=104,CZ=200,_Z=201,wZ=202,PZ=203,AZ=204,TZ=205,SZ=206,jZ=207,yZ=208,fZ=209,vZ=210,hZ=211,xZ=212,bZ=213,gZ=214,sJ=0,nJ=1,iJ=2,a6=3,oJ=4,aJ=5,rJ=6,tJ=7,pZ=0,mZ=1,dZ=2,F9=0,lZ=1,uZ=2,cZ=3,eJ=4,sZ=5,nZ=6,iZ=7;var V6=301,g9=302,J7=303,Q7=304,r6=306,t6=1000,oZ=1001,aZ=1002,k6=1003,rZ=1004;var e6=1005;var p9=1006,$7=1007;var L6=1008;var A9=1009,tZ=1010,eZ=1011,JJ=1012,FQ=1013,z6=1014,T9=1015,QJ=1016,GQ=1017,RQ=1018,B6=1020,JK=35902,QK=1021,$K=1022,K9=1023,ZK=1024,KK=1025,Z7=1026,$J=1027,YK=1028,MQ=1029,UK=1030,VQ=1031;var kQ=1033,K7=33776,Y7=33777,U7=33778,X7=33779,LQ=35840,zQ=35841,BQ=35842,IQ=35843,CQ=36196,_Q=37492,wQ=37496,PQ=37808,AQ=37809,TQ=37810,SQ=37811,jQ=37812,yQ=37813,fQ=37814,vQ=37815,hQ=37816,xQ=37817,bQ=37818,gQ=37819,pQ=37820,mQ=37821,W7=36492,dQ=36494,lQ=36495,XK=36283,uQ=36284,cQ=36285,sQ=36286;var WK=3201;var HK=0,NK=1,m9="",I6="srgb",ZJ="srgb-linear",nQ="linear",H8="srgb";var qK=512,DK=513,EK=514,iQ=515,OK=516,FK=517,GK=518,RK=519;var oQ="300 es",MK=2000;class G9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){if(this._listeners===void 0)return!1;let $=this._listeners;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){if(this._listeners===void 0)return;let Z=this._listeners[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let $=this._listeners[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,Y=Z.length;K<Y;K++)Z[K].call(this,J);J.target=null}}}var w8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],s$=1234567,m6=Math.PI/180,x9=180/Math.PI;function d9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(w8[J&255]+w8[J>>8&255]+w8[J>>16&255]+w8[J>>24&255]+"-"+w8[Q&255]+w8[Q>>8&255]+"-"+w8[Q>>16&15|64]+w8[Q>>24&255]+"-"+w8[$&63|128]+w8[$>>8&255]+"-"+w8[$>>16&255]+w8[$>>24&255]+w8[Z&255]+w8[Z>>8&255]+w8[Z>>16&255]+w8[Z>>24&255]).toLowerCase()}function u0(J,Q,$){return Math.max(Q,Math.min($,J))}function aQ(J,Q){return(J%Q+Q)%Q}function hY(J,Q,$,Z,K){return Z+(J-Q)*(K-Z)/($-Q)}function xY(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function d6(J,Q,$){return(1-$)*J+$*Q}function bY(J,Q,$,Z){return d6(J,Q,1-Math.exp(-$*Z))}function gY(J,Q=1){return Q-Math.abs(aQ(J,Q*2)-Q)}function pY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function mY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function dY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function lY(J,Q){return J+Math.random()*(Q-J)}function uY(J){return J*(0.5-Math.random())}function cY(J){if(J!==void 0)s$=J;let Q=s$+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function sY(J){return J*m6}function nY(J){return J*x9}function iY(J){return(J&J-1)===0&&J!==0}function oY(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function aY(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function rY(J,Q,$,Z,K){let{cos:Y,sin:U}=Math,X=Y($/2),H=U($/2),W=Y((Q+Z)/2),N=U((Q+Z)/2),q=Y((Q-Z)/2),D=U((Q-Z)/2),E=Y((Z-Q)/2),G=U((Z-Q)/2);switch(K){case"XYX":J.set(X*N,H*q,H*D,X*W);break;case"YZY":J.set(H*D,X*N,H*q,X*W);break;case"ZXZ":J.set(H*q,H*D,X*N,X*W);break;case"XZX":J.set(X*N,H*G,H*E,X*W);break;case"YXY":J.set(H*E,X*N,H*G,X*W);break;case"ZYZ":J.set(H*G,H*E,X*N,X*W);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function O6(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw new Error("Invalid component type.")}}function y8(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw new Error("Invalid component type.")}}var rQ={DEG2RAD:m6,RAD2DEG:x9,generateUUID:d9,clamp:u0,euclideanModulo:aQ,mapLinear:hY,inverseLerp:xY,lerp:d6,damp:bY,pingpong:gY,smoothstep:pY,smootherstep:mY,randInt:dY,randFloat:lY,randFloatSpread:uY,seededRandom:cY,degToRad:sY,radToDeg:nY,isPowerOfTwo:iY,ceilPowerOfTwo:oY,floorPowerOfTwo:aY,setQuaternionFromProperEuler:rY,normalize:y8,denormalize:O6};class W0{constructor(J=0,Q=0){W0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=u0(this.x,J.x,Q.x),this.y=u0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=u0(this.x,J,Q),this.y=u0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(u0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(u0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,Y=this.y-J.y;return this.x=K*$-Y*Z+J.x,this.y=K*Z+Y*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class m0{constructor(J,Q,$,Z,K,Y,U,X,H){if(m0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,Y,U,X,H)}set(J,Q,$,Z,K,Y,U,X,H){let W=this.elements;return W[0]=J,W[1]=Z,W[2]=U,W[3]=Q,W[4]=K,W[5]=X,W[6]=$,W[7]=Y,W[8]=H,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,Y=$[0],U=$[3],X=$[6],H=$[1],W=$[4],N=$[7],q=$[2],D=$[5],E=$[8],G=Z[0],R=Z[3],O=Z[6],F=Z[1],I=Z[4],M=Z[7],B=Z[2],S=Z[5],C=Z[8];return K[0]=Y*G+U*F+X*B,K[3]=Y*R+U*I+X*S,K[6]=Y*O+U*M+X*C,K[1]=H*G+W*F+N*B,K[4]=H*R+W*I+N*S,K[7]=H*O+W*M+N*C,K[2]=q*G+D*F+E*B,K[5]=q*R+D*I+E*S,K[8]=q*O+D*M+E*C,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],Y=J[4],U=J[5],X=J[6],H=J[7],W=J[8];return Q*Y*W-Q*U*H-$*K*W+$*U*X+Z*K*H-Z*Y*X}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],Y=J[4],U=J[5],X=J[6],H=J[7],W=J[8],N=W*Y-U*H,q=U*X-W*K,D=H*K-Y*X,E=Q*N+$*q+Z*D;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);let G=1/E;return J[0]=N*G,J[1]=(Z*H-W*$)*G,J[2]=(U*$-Z*Y)*G,J[3]=q*G,J[4]=(W*Q-Z*X)*G,J[5]=(Z*K-U*Q)*G,J[6]=D*G,J[7]=($*X-H*Q)*G,J[8]=(Y*Q-$*K)*G,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,Y,U){let X=Math.cos(K),H=Math.sin(K);return this.set($*X,$*H,-$*(X*Y+H*U)+Y+J,-Z*H,Z*X,-Z*(-H*Y+X*U)+U+Q,0,0,1),this}scale(J,Q){return this.premultiply(x7.makeScale(J,Q)),this}rotate(J){return this.premultiply(x7.makeRotation(-J)),this}translate(J,Q){return this.premultiply(x7.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var x7=new m0;function tQ(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function c6(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function VK(){let J=c6("canvas");return J.style.display="block",J}var n$={};function l9(J){if(J in n$)return;n$[J]=!0,console.warn(J)}function kK(J,Q,$){return new Promise(function(Z,K){function Y(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(Y,$);break;default:Z()}}setTimeout(Y,$)})}function LK(J){let Q=J.elements;Q[2]=0.5*Q[2]+0.5*Q[3],Q[6]=0.5*Q[6]+0.5*Q[7],Q[10]=0.5*Q[10]+0.5*Q[11],Q[14]=0.5*Q[14]+0.5*Q[15]}function zK(J){let Q=J.elements;if(Q[11]===-1)Q[10]=-Q[10]-1,Q[14]=-Q[14];else Q[10]=-Q[10],Q[14]=-Q[14]+1}var i$=new m0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),o$=new m0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function tY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,Y,U){if(this.enabled===!1||Y===U||!Y||!U)return K;if(this.spaces[Y].transfer==="srgb")K.r=E9(K.r),K.g=E9(K.g),K.b=E9(K.b);if(this.spaces[Y].primaries!==this.spaces[U].primaries)K.applyMatrix3(this.spaces[Y].toXYZ),K.applyMatrix3(this.spaces[U].fromXYZ);if(this.spaces[U].transfer==="srgb")K.r=G6(K.r),K.g=G6(K.g),K.b=G6(K.b);return K},fromWorkingColorSpace:function(K,Y){return this.convert(K,this.workingColorSpace,Y)},toWorkingColorSpace:function(K,Y){return this.convert(K,Y,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getLuminanceCoefficients:function(K,Y=this.workingColorSpace){return K.fromArray(this.spaces[Y].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,Y,U){return K.copy(this.spaces[Y].toXYZ).multiply(this.spaces[U].fromXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:i$,fromXYZ:o$,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:i$,fromXYZ:o$,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var t0=tY();function E9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function G6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var $6;class eQ{static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let Q;if(J instanceof HTMLCanvasElement)Q=J;else{if($6===void 0)$6=c6("canvas");$6.width=J.width,$6.height=J.height;let $=$6.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);Q=$6}if(Q.width>2048||Q.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Q.toDataURL("image/jpeg",0.6);else return Q.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=c6("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let Y=0;Y<K.length;Y++)K[Y]=E9(K[Y]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(E9(Q[$]/255)*255);else Q[$]=E9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var eY=0;class H7{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eY++}),this.uuid=d9(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let Y=0,U=Z.length;Y<U;Y++)if(Z[Y].isDataTexture)K.push(b7(Z[Y].image));else K.push(b7(Z[Y]))}else K=b7(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function b7(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return eQ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var JU=0;class A8 extends G9{constructor(J=A8.DEFAULT_IMAGE,Q=A8.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,Y=1008,U=1023,X=1009,H=A8.DEFAULT_ANISOTROPY,W=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:JU++}),this.uuid=d9(),this.name="",this.source=new H7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=Y,this.anisotropy=H,this.format=U,this.internalFormat=null,this.type=X,this.offset=new W0(0,0),this.repeat=new W0(1,1),this.center=new W0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new m0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=W,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}A8.DEFAULT_IMAGE=null;A8.DEFAULT_MAPPING=300;A8.DEFAULT_ANISOTROPY=1;class X8{constructor(J=0,Q=0,$=0,Z=1){X8.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,Y=J.elements;return this.x=Y[0]*Q+Y[4]*$+Y[8]*Z+Y[12]*K,this.y=Y[1]*Q+Y[5]*$+Y[9]*Z+Y[13]*K,this.z=Y[2]*Q+Y[6]*$+Y[10]*Z+Y[14]*K,this.w=Y[3]*Q+Y[7]*$+Y[11]*Z+Y[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,Y=0.01,U=0.1,X=J.elements,H=X[0],W=X[4],N=X[8],q=X[1],D=X[5],E=X[9],G=X[2],R=X[6],O=X[10];if(Math.abs(W-q)<0.01&&Math.abs(N-G)<0.01&&Math.abs(E-R)<0.01){if(Math.abs(W+q)<0.1&&Math.abs(N+G)<0.1&&Math.abs(E+R)<0.1&&Math.abs(H+D+O-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let I=(H+1)/2,M=(D+1)/2,B=(O+1)/2,S=(W+q)/4,C=(N+G)/4,w=(E+R)/4;if(I>M&&I>B)if(I<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(I),Z=S/$,K=C/$;else if(M>B)if(M<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(M),$=S/Z,K=w/Z;else if(B<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(B),$=C/K,Z=w/K;return this.set($,Z,K,Q),this}let F=Math.sqrt((R-E)*(R-E)+(N-G)*(N-G)+(q-W)*(q-W));if(Math.abs(F)<0.001)F=1;return this.x=(R-E)/F,this.y=(N-G)/F,this.z=(q-W)/F,this.w=Math.acos((H+D+O-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=u0(this.x,J.x,Q.x),this.y=u0(this.y,J.y,Q.y),this.z=u0(this.z,J.z,Q.z),this.w=u0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=u0(this.x,J,Q),this.y=u0(this.y,J,Q),this.z=u0(this.z,J,Q),this.w=u0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(u0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class J$ extends G9{constructor(J=1,Q=1,$={}){super();this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=1,this.scissor=new X8(0,0,J,Q),this.scissorTest=!1,this.viewport=new X8(0,0,J,Q);let Z={width:J,height:Q,depth:1};$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},$);let K=new A8(Z,$.mapping,$.wrapS,$.wrapT,$.magFilter,$.minFilter,$.format,$.type,$.anisotropy,$.colorSpace);K.flipY=!1,K.generateMipmaps=$.generateMipmaps,K.internalFormat=$.internalFormat,this.textures=[];let Y=$.count;for(let U=0;U<Y;U++)this.textures[U]=K.clone(),this.textures[U].isRenderTargetTexture=!0,this.textures[U].renderTarget=this;this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,K=this.textures.length;Z<K;Z++)this.textures[Z].image.width=J,this.textures[Z].image.height=Q,this.textures[Z].image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let $=0,Z=J.textures.length;$<Z;$++)this.textures[$]=J.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let Q=Object.assign({},J.texture.image);if(this.texture.source=new H7(Q),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class R9 extends J${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class N7 extends A8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class Q$ extends A8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class e8{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,Y,U){let X=$[Z+0],H=$[Z+1],W=$[Z+2],N=$[Z+3],q=K[Y+0],D=K[Y+1],E=K[Y+2],G=K[Y+3];if(U===0){J[Q+0]=X,J[Q+1]=H,J[Q+2]=W,J[Q+3]=N;return}if(U===1){J[Q+0]=q,J[Q+1]=D,J[Q+2]=E,J[Q+3]=G;return}if(N!==G||X!==q||H!==D||W!==E){let R=1-U,O=X*q+H*D+W*E+N*G,F=O>=0?1:-1,I=1-O*O;if(I>Number.EPSILON){let B=Math.sqrt(I),S=Math.atan2(B,O*F);R=Math.sin(R*S)/B,U=Math.sin(U*S)/B}let M=U*F;if(X=X*R+q*M,H=H*R+D*M,W=W*R+E*M,N=N*R+G*M,R===1-U){let B=1/Math.sqrt(X*X+H*H+W*W+N*N);X*=B,H*=B,W*=B,N*=B}}J[Q]=X,J[Q+1]=H,J[Q+2]=W,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,$,Z,K,Y){let U=$[Z],X=$[Z+1],H=$[Z+2],W=$[Z+3],N=K[Y],q=K[Y+1],D=K[Y+2],E=K[Y+3];return J[Q]=U*E+W*N+X*D-H*q,J[Q+1]=X*E+W*q+H*N-U*D,J[Q+2]=H*E+W*D+U*q-X*N,J[Q+3]=W*E-U*N-X*q-H*D,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:Y}=J,U=Math.cos,X=Math.sin,H=U($/2),W=U(Z/2),N=U(K/2),q=X($/2),D=X(Z/2),E=X(K/2);switch(Y){case"XYZ":this._x=q*W*N+H*D*E,this._y=H*D*N-q*W*E,this._z=H*W*E+q*D*N,this._w=H*W*N-q*D*E;break;case"YXZ":this._x=q*W*N+H*D*E,this._y=H*D*N-q*W*E,this._z=H*W*E-q*D*N,this._w=H*W*N+q*D*E;break;case"ZXY":this._x=q*W*N-H*D*E,this._y=H*D*N+q*W*E,this._z=H*W*E+q*D*N,this._w=H*W*N-q*D*E;break;case"ZYX":this._x=q*W*N-H*D*E,this._y=H*D*N+q*W*E,this._z=H*W*E-q*D*N,this._w=H*W*N+q*D*E;break;case"YZX":this._x=q*W*N+H*D*E,this._y=H*D*N+q*W*E,this._z=H*W*E-q*D*N,this._w=H*W*N-q*D*E;break;case"XZY":this._x=q*W*N-H*D*E,this._y=H*D*N-q*W*E,this._z=H*W*E+q*D*N,this._w=H*W*N+q*D*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+Y)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],Y=Q[1],U=Q[5],X=Q[9],H=Q[2],W=Q[6],N=Q[10],q=$+U+N;if(q>0){let D=0.5/Math.sqrt(q+1);this._w=0.25/D,this._x=(W-X)*D,this._y=(K-H)*D,this._z=(Y-Z)*D}else if($>U&&$>N){let D=2*Math.sqrt(1+$-U-N);this._w=(W-X)/D,this._x=0.25*D,this._y=(Z+Y)/D,this._z=(K+H)/D}else if(U>N){let D=2*Math.sqrt(1+U-$-N);this._w=(K-H)/D,this._x=(Z+Y)/D,this._y=0.25*D,this._z=(X+W)/D}else{let D=2*Math.sqrt(1+N-$-U);this._w=(Y-Z)/D,this._x=(K+H)/D,this._y=(X+W)/D,this._z=0.25*D}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<Number.EPSILON)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(u0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:Y}=J,U=Q._x,X=Q._y,H=Q._z,W=Q._w;return this._x=$*W+Y*U+Z*H-K*X,this._y=Z*W+Y*X+K*U-$*H,this._z=K*W+Y*H+$*X-Z*U,this._w=Y*W-$*U-Z*X-K*H,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let $=this._x,Z=this._y,K=this._z,Y=this._w,U=Y*J._w+$*J._x+Z*J._y+K*J._z;if(U<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,U=-U;else this.copy(J);if(U>=1)return this._w=Y,this._x=$,this._y=Z,this._z=K,this;let X=1-U*U;if(X<=Number.EPSILON){let D=1-Q;return this._w=D*Y+Q*this._w,this._x=D*$+Q*this._x,this._y=D*Z+Q*this._y,this._z=D*K+Q*this._z,this.normalize(),this}let H=Math.sqrt(X),W=Math.atan2(H,U),N=Math.sin((1-Q)*W)/H,q=Math.sin(Q*W)/H;return this._w=Y*N+this._w*q,this._x=$*N+this._x*q,this._y=Z*N+this._y*q,this._z=K*N+this._z*q,this._onChangeCallback(),this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(J=0,Q=0,$=0){P.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(a$.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(a$.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,Y=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*Y,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*Y,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*Y,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,Y=J.y,U=J.z,X=J.w,H=2*(Y*Z-U*$),W=2*(U*Q-K*Z),N=2*(K*$-Y*Q);return this.x=Q+X*H+Y*N-U*W,this.y=$+X*W+U*H-K*N,this.z=Z+X*N+K*W-Y*H,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=u0(this.x,J.x,Q.x),this.y=u0(this.y,J.y,Q.y),this.z=u0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=u0(this.x,J,Q),this.y=u0(this.y,J,Q),this.z=u0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(u0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,Y=Q.x,U=Q.y,X=Q.z;return this.x=Z*X-K*U,this.y=K*Y-$*X,this.z=$*U-Z*Y,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return g7.copy(this).projectOnVector(J),this.sub(g7)}reflect(J){return this.sub(g7.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(u0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var g7=new P,a$=new e8;class u9{constructor(J=new P(1/0,1/0,1/0),Q=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(i8.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(i8.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=i8.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0)for(let Y=0,U=K.count;Y<U;Y++){if(J.isMesh===!0)J.getVertexPosition(Y,i8);else i8.fromBufferAttribute(K,Y);i8.applyMatrix4(J.matrixWorld),this.expandByPoint(i8)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();zJ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();zJ.copy($.boundingBox)}zJ.applyMatrix4(J.matrixWorld),this.union(zJ)}}let Z=J.children;for(let K=0,Y=Z.length;K<Y;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,i8),i8.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(h6),BJ.subVectors(this.max,h6),Z6.subVectors(J.a,h6),K6.subVectors(J.b,h6),Y6.subVectors(J.c,h6),k9.subVectors(K6,Z6),L9.subVectors(Y6,K6),y9.subVectors(Z6,Y6);let Q=[0,-k9.z,k9.y,0,-L9.z,L9.y,0,-y9.z,y9.y,k9.z,0,-k9.x,L9.z,0,-L9.x,y9.z,0,-y9.x,-k9.y,k9.x,0,-L9.y,L9.x,0,-y9.y,y9.x,0];if(!p7(Q,Z6,K6,Y6,BJ))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!p7(Q,Z6,K6,Y6,BJ))return!1;return IJ.crossVectors(k9,L9),Q=[IJ.x,IJ.y,IJ.z],p7(Q,Z6,K6,Y6,BJ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,i8).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(i8).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return W9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),W9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),W9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),W9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),W9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),W9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),W9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),W9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(W9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var W9=[new P,new P,new P,new P,new P,new P,new P,new P],i8=new P,zJ=new u9,Z6=new P,K6=new P,Y6=new P,k9=new P,L9=new P,y9=new P,h6=new P,BJ=new P,IJ=new P,f9=new P;function p7(J,Q,$,Z,K){for(let Y=0,U=J.length-3;Y<=U;Y+=3){f9.fromArray(J,Y);let X=K.x*Math.abs(f9.x)+K.y*Math.abs(f9.y)+K.z*Math.abs(f9.z),H=Q.dot(f9),W=$.dot(f9),N=Z.dot(f9);if(Math.max(-Math.max(H,W,N),Math.min(H,W,N))>X)return!1}return!0}var QU=new u9,x6=new P,m7=new P;class KJ{constructor(J=new P,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else QU.setFromPoints(J).getCenter($);let Z=0;for(let K=0,Y=J.length;K<Y;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;x6.subVectors(J,this.center);let Q=x6.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(x6,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else m7.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(x6.copy(J.center).add(m7)),this.expandByPoint(x6.copy(J.center).sub(m7));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var H9=new P,d7=new P,CJ=new P,z9=new P,l7=new P,_J=new P,u7=new P;class YJ{constructor(J=new P,Q=new P(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,H9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=H9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return H9.copy(this.origin).addScaledVector(this.direction,Q),H9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){d7.copy(J).add(Q).multiplyScalar(0.5),CJ.copy(Q).sub(J).normalize(),z9.copy(this.origin).sub(d7);let K=J.distanceTo(Q)*0.5,Y=-this.direction.dot(CJ),U=z9.dot(this.direction),X=-z9.dot(CJ),H=z9.lengthSq(),W=Math.abs(1-Y*Y),N,q,D,E;if(W>0)if(N=Y*X-U,q=Y*U-X,E=K*W,N>=0)if(q>=-E)if(q<=E){let G=1/W;N*=G,q*=G,D=N*(N+Y*q+2*U)+q*(Y*N+q+2*X)+H}else q=K,N=Math.max(0,-(Y*q+U)),D=-N*N+q*(q+2*X)+H;else q=-K,N=Math.max(0,-(Y*q+U)),D=-N*N+q*(q+2*X)+H;else if(q<=-E)N=Math.max(0,-(-Y*K+U)),q=N>0?-K:Math.min(Math.max(-K,-X),K),D=-N*N+q*(q+2*X)+H;else if(q<=E)N=0,q=Math.min(Math.max(-K,-X),K),D=q*(q+2*X)+H;else N=Math.max(0,-(Y*K+U)),q=N>0?K:Math.min(Math.max(-K,-X),K),D=-N*N+q*(q+2*X)+H;else q=Y>0?-K:K,N=Math.max(0,-(Y*q+U)),D=-N*N+q*(q+2*X)+H;if($)$.copy(this.origin).addScaledVector(this.direction,N);if(Z)Z.copy(d7).addScaledVector(CJ,q);return D}intersectSphere(J,Q){H9.subVectors(J.center,this.origin);let $=H9.dot(this.direction),Z=H9.dot(H9)-$*$,K=J.radius*J.radius;if(Z>K)return null;let Y=Math.sqrt(K-Z),U=$-Y,X=$+Y;if(X<0)return null;if(U<0)return this.at(X,Q);return this.at(U,Q)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,Y,U,X,H=1/this.direction.x,W=1/this.direction.y,N=1/this.direction.z,q=this.origin;if(H>=0)$=(J.min.x-q.x)*H,Z=(J.max.x-q.x)*H;else $=(J.max.x-q.x)*H,Z=(J.min.x-q.x)*H;if(W>=0)K=(J.min.y-q.y)*W,Y=(J.max.y-q.y)*W;else K=(J.max.y-q.y)*W,Y=(J.min.y-q.y)*W;if($>Y||K>Z)return null;if(K>$||isNaN($))$=K;if(Y<Z||isNaN(Z))Z=Y;if(N>=0)U=(J.min.z-q.z)*N,X=(J.max.z-q.z)*N;else U=(J.max.z-q.z)*N,X=(J.min.z-q.z)*N;if($>X||U>Z)return null;if(U>$||$!==$)$=U;if(X<Z||Z!==Z)Z=X;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,H9)!==null}intersectTriangle(J,Q,$,Z,K){l7.subVectors(Q,J),_J.subVectors($,J),u7.crossVectors(l7,_J);let Y=this.direction.dot(u7),U;if(Y>0){if(Z)return null;U=1}else if(Y<0)U=-1,Y=-Y;else return null;z9.subVectors(this.origin,J);let X=U*this.direction.dot(_J.crossVectors(z9,_J));if(X<0)return null;let H=U*this.direction.dot(l7.cross(z9));if(H<0)return null;if(X+H>Y)return null;let W=-U*z9.dot(u7);if(W<0)return null;return this.at(W/Y,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class N8{constructor(J,Q,$,Z,K,Y,U,X,H,W,N,q,D,E,G,R){if(N8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,Y,U,X,H,W,N,q,D,E,G,R)}set(J,Q,$,Z,K,Y,U,X,H,W,N,q,D,E,G,R){let O=this.elements;return O[0]=J,O[4]=Q,O[8]=$,O[12]=Z,O[1]=K,O[5]=Y,O[9]=U,O[13]=X,O[2]=H,O[6]=W,O[10]=N,O[14]=q,O[3]=D,O[7]=E,O[11]=G,O[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new N8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,$=J.elements,Z=1/U6.setFromMatrixColumn(J,0).length(),K=1/U6.setFromMatrixColumn(J,1).length(),Y=1/U6.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*Y,Q[9]=$[9]*Y,Q[10]=$[10]*Y,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,Y=Math.cos($),U=Math.sin($),X=Math.cos(Z),H=Math.sin(Z),W=Math.cos(K),N=Math.sin(K);if(J.order==="XYZ"){let q=Y*W,D=Y*N,E=U*W,G=U*N;Q[0]=X*W,Q[4]=-X*N,Q[8]=H,Q[1]=D+E*H,Q[5]=q-G*H,Q[9]=-U*X,Q[2]=G-q*H,Q[6]=E+D*H,Q[10]=Y*X}else if(J.order==="YXZ"){let q=X*W,D=X*N,E=H*W,G=H*N;Q[0]=q+G*U,Q[4]=E*U-D,Q[8]=Y*H,Q[1]=Y*N,Q[5]=Y*W,Q[9]=-U,Q[2]=D*U-E,Q[6]=G+q*U,Q[10]=Y*X}else if(J.order==="ZXY"){let q=X*W,D=X*N,E=H*W,G=H*N;Q[0]=q-G*U,Q[4]=-Y*N,Q[8]=E+D*U,Q[1]=D+E*U,Q[5]=Y*W,Q[9]=G-q*U,Q[2]=-Y*H,Q[6]=U,Q[10]=Y*X}else if(J.order==="ZYX"){let q=Y*W,D=Y*N,E=U*W,G=U*N;Q[0]=X*W,Q[4]=E*H-D,Q[8]=q*H+G,Q[1]=X*N,Q[5]=G*H+q,Q[9]=D*H-E,Q[2]=-H,Q[6]=U*X,Q[10]=Y*X}else if(J.order==="YZX"){let q=Y*X,D=Y*H,E=U*X,G=U*H;Q[0]=X*W,Q[4]=G-q*N,Q[8]=E*N+D,Q[1]=N,Q[5]=Y*W,Q[9]=-U*W,Q[2]=-H*W,Q[6]=D*N+E,Q[10]=q-G*N}else if(J.order==="XZY"){let q=Y*X,D=Y*H,E=U*X,G=U*H;Q[0]=X*W,Q[4]=-N,Q[8]=H*W,Q[1]=q*N+G,Q[5]=Y*W,Q[9]=D*N-E,Q[2]=E*N-D,Q[6]=U*W,Q[10]=G*N+q}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose($U,J,ZU)}lookAt(J,Q,$){let Z=this.elements;if(p8.subVectors(J,Q),p8.lengthSq()===0)p8.z=1;if(p8.normalize(),B9.crossVectors($,p8),B9.lengthSq()===0){if(Math.abs($.z)===1)p8.x+=0.0001;else p8.z+=0.0001;p8.normalize(),B9.crossVectors($,p8)}return B9.normalize(),wJ.crossVectors(p8,B9),Z[0]=B9.x,Z[4]=wJ.x,Z[8]=p8.x,Z[1]=B9.y,Z[5]=wJ.y,Z[9]=p8.y,Z[2]=B9.z,Z[6]=wJ.z,Z[10]=p8.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,Y=$[0],U=$[4],X=$[8],H=$[12],W=$[1],N=$[5],q=$[9],D=$[13],E=$[2],G=$[6],R=$[10],O=$[14],F=$[3],I=$[7],M=$[11],B=$[15],S=Z[0],C=Z[4],w=Z[8],f=Z[12],V=Z[1],L=Z[5],T=Z[9],x=Z[13],g=Z[2],m=Z[6],s=Z[10],d=Z[14],a=Z[3],l=Z[7],Y0=Z[11],U0=Z[15];return K[0]=Y*S+U*V+X*g+H*a,K[4]=Y*C+U*L+X*m+H*l,K[8]=Y*w+U*T+X*s+H*Y0,K[12]=Y*f+U*x+X*d+H*U0,K[1]=W*S+N*V+q*g+D*a,K[5]=W*C+N*L+q*m+D*l,K[9]=W*w+N*T+q*s+D*Y0,K[13]=W*f+N*x+q*d+D*U0,K[2]=E*S+G*V+R*g+O*a,K[6]=E*C+G*L+R*m+O*l,K[10]=E*w+G*T+R*s+O*Y0,K[14]=E*f+G*x+R*d+O*U0,K[3]=F*S+I*V+M*g+B*a,K[7]=F*C+I*L+M*m+B*l,K[11]=F*w+I*T+M*s+B*Y0,K[15]=F*f+I*x+M*d+B*U0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],Y=J[1],U=J[5],X=J[9],H=J[13],W=J[2],N=J[6],q=J[10],D=J[14],E=J[3],G=J[7],R=J[11],O=J[15];return E*(+K*X*N-Z*H*N-K*U*q+$*H*q+Z*U*D-$*X*D)+G*(+Q*X*D-Q*H*q+K*Y*q-Z*Y*D+Z*H*W-K*X*W)+R*(+Q*H*N-Q*U*D-K*Y*N+$*Y*D+K*U*W-$*H*W)+O*(-Z*U*W-Q*X*N+Q*U*q+Z*Y*N-$*Y*q+$*X*W)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],Y=J[4],U=J[5],X=J[6],H=J[7],W=J[8],N=J[9],q=J[10],D=J[11],E=J[12],G=J[13],R=J[14],O=J[15],F=N*R*H-G*q*H+G*X*D-U*R*D-N*X*O+U*q*O,I=E*q*H-W*R*H-E*X*D+Y*R*D+W*X*O-Y*q*O,M=W*G*H-E*N*H+E*U*D-Y*G*D-W*U*O+Y*N*O,B=E*N*X-W*G*X-E*U*q+Y*G*q+W*U*R-Y*N*R,S=Q*F+$*I+Z*M+K*B;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/S;return J[0]=F*C,J[1]=(G*q*K-N*R*K-G*Z*D+$*R*D+N*Z*O-$*q*O)*C,J[2]=(U*R*K-G*X*K+G*Z*H-$*R*H-U*Z*O+$*X*O)*C,J[3]=(N*X*K-U*q*K-N*Z*H+$*q*H+U*Z*D-$*X*D)*C,J[4]=I*C,J[5]=(W*R*K-E*q*K+E*Z*D-Q*R*D-W*Z*O+Q*q*O)*C,J[6]=(E*X*K-Y*R*K-E*Z*H+Q*R*H+Y*Z*O-Q*X*O)*C,J[7]=(Y*q*K-W*X*K+W*Z*H-Q*q*H-Y*Z*D+Q*X*D)*C,J[8]=M*C,J[9]=(E*N*K-W*G*K-E*$*D+Q*G*D+W*$*O-Q*N*O)*C,J[10]=(Y*G*K-E*U*K+E*$*H-Q*G*H-Y*$*O+Q*U*O)*C,J[11]=(W*U*K-Y*N*K-W*$*H+Q*N*H+Y*$*D-Q*U*D)*C,J[12]=B*C,J[13]=(W*G*Z-E*N*Z+E*$*q-Q*G*q-W*$*R+Q*N*R)*C,J[14]=(E*U*Z-Y*G*Z-E*$*X+Q*G*X+Y*$*R-Q*U*R)*C,J[15]=(Y*N*Z-W*U*Z+W*$*X-Q*N*X-Y*$*q+Q*U*q)*C,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,Y=J.x,U=J.y,X=J.z,H=K*Y,W=K*U;return this.set(H*Y+$,H*U-Z*X,H*X+Z*U,0,H*U+Z*X,W*U+$,W*X-Z*Y,0,H*X-Z*U,W*X+Z*Y,K*X*X+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,Y){return this.set(1,$,K,0,J,1,Y,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,Y=Q._y,U=Q._z,X=Q._w,H=K+K,W=Y+Y,N=U+U,q=K*H,D=K*W,E=K*N,G=Y*W,R=Y*N,O=U*N,F=X*H,I=X*W,M=X*N,B=$.x,S=$.y,C=$.z;return Z[0]=(1-(G+O))*B,Z[1]=(D+M)*B,Z[2]=(E-I)*B,Z[3]=0,Z[4]=(D-M)*S,Z[5]=(1-(q+O))*S,Z[6]=(R+F)*S,Z[7]=0,Z[8]=(E+I)*C,Z[9]=(R-F)*C,Z[10]=(1-(q+G))*C,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements,K=U6.set(Z[0],Z[1],Z[2]).length(),Y=U6.set(Z[4],Z[5],Z[6]).length(),U=U6.set(Z[8],Z[9],Z[10]).length();if(this.determinant()<0)K=-K;J.x=Z[12],J.y=Z[13],J.z=Z[14],o8.copy(this);let H=1/K,W=1/Y,N=1/U;return o8.elements[0]*=H,o8.elements[1]*=H,o8.elements[2]*=H,o8.elements[4]*=W,o8.elements[5]*=W,o8.elements[6]*=W,o8.elements[8]*=N,o8.elements[9]*=N,o8.elements[10]*=N,Q.setFromRotationMatrix(o8),$.x=K,$.y=Y,$.z=U,this}makePerspective(J,Q,$,Z,K,Y,U=2000){let X=this.elements,H=2*K/(Q-J),W=2*K/($-Z),N=(Q+J)/(Q-J),q=($+Z)/($-Z),D,E;if(U===2000)D=-(Y+K)/(Y-K),E=-2*Y*K/(Y-K);else if(U===2001)D=-Y/(Y-K),E=-Y*K/(Y-K);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+U);return X[0]=H,X[4]=0,X[8]=N,X[12]=0,X[1]=0,X[5]=W,X[9]=q,X[13]=0,X[2]=0,X[6]=0,X[10]=D,X[14]=E,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,$,Z,K,Y,U=2000){let X=this.elements,H=1/(Q-J),W=1/($-Z),N=1/(Y-K),q=(Q+J)*H,D=($+Z)*W,E,G;if(U===2000)E=(Y+K)*N,G=-2*N;else if(U===2001)E=K*N,G=-1*N;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+U);return X[0]=2*H,X[4]=0,X[8]=0,X[12]=-q,X[1]=0,X[5]=2*W,X[9]=0,X[13]=-D,X[2]=0,X[6]=0,X[10]=G,X[14]=-E,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var U6=new P,o8=new N8,$U=new P(0,0,0),ZU=new P(1,1,1),B9=new P,wJ=new P,p8=new P,r$=new N8,t$=new e8;class t8{constructor(J=0,Q=0,$=0,Z=t8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],Y=Z[4],U=Z[8],X=Z[1],H=Z[5],W=Z[9],N=Z[2],q=Z[6],D=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(u0(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(-W,D),this._z=Math.atan2(-Y,K);else this._x=Math.atan2(q,H),this._z=0;break;case"YXZ":if(this._x=Math.asin(-u0(W,-1,1)),Math.abs(W)<0.9999999)this._y=Math.atan2(U,D),this._z=Math.atan2(X,H);else this._y=Math.atan2(-N,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(u0(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(-N,D),this._z=Math.atan2(-Y,H);else this._y=0,this._z=Math.atan2(X,K);break;case"ZYX":if(this._y=Math.asin(-u0(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(q,D),this._z=Math.atan2(X,K);else this._x=0,this._z=Math.atan2(-Y,H);break;case"YZX":if(this._z=Math.asin(u0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-W,H),this._y=Math.atan2(-N,K);else this._x=0,this._y=Math.atan2(U,D);break;case"XZY":if(this._z=Math.asin(-u0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(q,H),this._y=Math.atan2(U,K);else this._x=Math.atan2(-W,D),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return r$.makeRotationFromQuaternion(J),this.setFromRotationMatrix(r$,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return t$.setFromEuler(this),this.setFromQuaternion(t$,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}t8.DEFAULT_ORDER="XYZ";class q7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var KU=0,e$=new P,X6=new e8,N9=new N8,PJ=new P,b6=new P,YU=new P,UU=new e8,JZ=new P(1,0,0),QZ=new P(0,1,0),$Z=new P(0,0,1),ZZ={type:"added"},XU={type:"removed"},W6={type:"childadded",child:null},c7={type:"childremoved",child:null};class M8 extends G9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:KU++}),this.uuid=d9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=M8.DEFAULT_UP.clone();let J=new P,Q=new t8,$=new e8,Z=new P(1,1,1);function K(){$.setFromEuler(Q,!1)}function Y(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(Y),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new N8},normalMatrix:{value:new m0}}),this.matrix=new N8,this.matrixWorld=new N8,this.matrixAutoUpdate=M8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=M8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new q7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return X6.setFromAxisAngle(J,Q),this.quaternion.multiply(X6),this}rotateOnWorldAxis(J,Q){return X6.setFromAxisAngle(J,Q),this.quaternion.premultiply(X6),this}rotateX(J){return this.rotateOnAxis(JZ,J)}rotateY(J){return this.rotateOnAxis(QZ,J)}rotateZ(J){return this.rotateOnAxis($Z,J)}translateOnAxis(J,Q){return e$.copy(J).applyQuaternion(this.quaternion),this.position.add(e$.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(JZ,J)}translateY(J){return this.translateOnAxis(QZ,J)}translateZ(J){return this.translateOnAxis($Z,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(N9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)PJ.copy(J);else PJ.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),b6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)N9.lookAt(b6,PJ,this.up);else N9.lookAt(PJ,b6,this.up);if(this.quaternion.setFromRotationMatrix(N9),Z)N9.extractRotation(Z.matrixWorld),X6.setFromRotationMatrix(N9),this.quaternion.premultiply(X6.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(ZZ),W6.child=J,this.dispatchEvent(W6),W6.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(XU),c7.child=J,this.dispatchEvent(c7),c7.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),N9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),N9.multiply(J.parent.matrixWorld);return J.applyMatrix4(N9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(ZZ),W6.child=J,this.dispatchEvent(W6),W6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let Y=this.children[$].getObjectByProperty(J,Q);if(Y!==void 0)return Y}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,Y=Z.length;K<Y;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(b6,J,YU),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(b6,UU,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let Z=this.children;for(let K=0,Y=Z.length;K<Y;K++)Z[K].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.castShadow===!0)Z.castShadow=!0;if(this.receiveShadow===!0)Z.receiveShadow=!0;if(this.visible===!1)Z.visible=!1;if(this.frustumCulled===!1)Z.frustumCulled=!1;if(this.renderOrder!==0)Z.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.matrixAutoUpdate===!1)Z.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.visibility=this._visibility,Z.active=this._active,Z.bounds=this._bounds.map((U)=>({boxInitialized:U.boxInitialized,boxMin:U.box.min.toArray(),boxMax:U.box.max.toArray(),sphereInitialized:U.sphereInitialized,sphereRadius:U.sphere.radius,sphereCenter:U.sphere.center.toArray()})),Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.geometryCount=this._geometryCount,Z.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere={center:Z.boundingSphere.center.toArray(),radius:Z.boundingSphere.radius};if(this.boundingBox!==null)Z.boundingBox={min:Z.boundingBox.min.toArray(),max:Z.boundingBox.max.toArray()}}function K(U,X){if(U[X.uuid]===void 0)U[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let U=this.geometry.parameters;if(U!==void 0&&U.shapes!==void 0){let X=U.shapes;if(Array.isArray(X))for(let H=0,W=X.length;H<W;H++){let N=X[H];K(J.shapes,N)}else K(J.shapes,X)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let U=[];for(let X=0,H=this.material.length;X<H;X++)U.push(K(J.materials,this.material[X]));Z.material=U}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let U=0;U<this.children.length;U++)Z.children.push(this.children[U].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let U=0;U<this.animations.length;U++){let X=this.animations[U];Z.animations.push(K(J.animations,X))}}if(Q){let U=Y(J.geometries),X=Y(J.materials),H=Y(J.textures),W=Y(J.images),N=Y(J.shapes),q=Y(J.skeletons),D=Y(J.animations),E=Y(J.nodes);if(U.length>0)$.geometries=U;if(X.length>0)$.materials=X;if(H.length>0)$.textures=H;if(W.length>0)$.images=W;if(N.length>0)$.shapes=N;if(q.length>0)$.skeletons=q;if(D.length>0)$.animations=D;if(E.length>0)$.nodes=E}return $.object=Z,$;function Y(U){let X=[];for(let H in U){let W=U[H];delete W.metadata,X.push(W)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}}M8.DEFAULT_UP=new P(0,1,0);M8.DEFAULT_MATRIX_AUTO_UPDATE=!0;M8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var a8=new P,q9=new P,s7=new P,D9=new P,H6=new P,N6=new P,KZ=new P,n7=new P,i7=new P,o7=new P,a7=new X8,r7=new X8,t7=new X8;class c8{constructor(J=new P,Q=new P,$=new P){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),a8.subVectors(J,Q),Z.cross(a8);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){a8.subVectors(Z,Q),q9.subVectors($,Q),s7.subVectors(J,Q);let Y=a8.dot(a8),U=a8.dot(q9),X=a8.dot(s7),H=q9.dot(q9),W=q9.dot(s7),N=Y*H-U*U;if(N===0)return K.set(0,0,0),null;let q=1/N,D=(H*X-U*W)*q,E=(Y*W-U*X)*q;return K.set(1-D-E,E,D)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,D9)===null)return!1;return D9.x>=0&&D9.y>=0&&D9.x+D9.y<=1}static getInterpolation(J,Q,$,Z,K,Y,U,X){if(this.getBarycoord(J,Q,$,Z,D9)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(K,D9.x),X.addScaledVector(Y,D9.y),X.addScaledVector(U,D9.z),X}static getInterpolatedAttribute(J,Q,$,Z,K,Y){return a7.setScalar(0),r7.setScalar(0),t7.setScalar(0),a7.fromBufferAttribute(J,Q),r7.fromBufferAttribute(J,$),t7.fromBufferAttribute(J,Z),Y.setScalar(0),Y.addScaledVector(a7,K.x),Y.addScaledVector(r7,K.y),Y.addScaledVector(t7,K.z),Y}static isFrontFacing(J,Q,$,Z){return a8.subVectors($,Q),q9.subVectors(J,Q),a8.cross(q9).dot(Z)<0?!0:!1}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return a8.subVectors(this.c,this.b),q9.subVectors(this.a,this.b),a8.cross(q9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return c8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return c8.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return c8.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return c8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return c8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,Y,U;H6.subVectors(Z,$),N6.subVectors(K,$),n7.subVectors(J,$);let X=H6.dot(n7),H=N6.dot(n7);if(X<=0&&H<=0)return Q.copy($);i7.subVectors(J,Z);let W=H6.dot(i7),N=N6.dot(i7);if(W>=0&&N<=W)return Q.copy(Z);let q=X*N-W*H;if(q<=0&&X>=0&&W<=0)return Y=X/(X-W),Q.copy($).addScaledVector(H6,Y);o7.subVectors(J,K);let D=H6.dot(o7),E=N6.dot(o7);if(E>=0&&D<=E)return Q.copy(K);let G=D*H-X*E;if(G<=0&&H>=0&&E<=0)return U=H/(H-E),Q.copy($).addScaledVector(N6,U);let R=W*E-D*N;if(R<=0&&N-W>=0&&D-E>=0)return KZ.subVectors(K,Z),U=(N-W)/(N-W+(D-E)),Q.copy(Z).addScaledVector(KZ,U);let O=1/(R+G+q);return Y=G*O,U=q*O,Q.copy($).addScaledVector(H6,Y).addScaledVector(N6,U)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var BK={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},I9={h:0,s:0,l:0},AJ={h:0,s:0,l:0};function e7(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class i0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,t0.toWorkingColorSpace(this,Q),this}setRGB(J,Q,$,Z=t0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,t0.toWorkingColorSpace(this,Z),this}setHSL(J,Q,$,Z=t0.workingColorSpace){if(J=aQ(J,1),Q=u0(Q,0,1),$=u0($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,Y=2*$-K;this.r=e7(Y,K,J+0.3333333333333333),this.g=e7(Y,K,J),this.b=e7(Y,K,J-0.3333333333333333)}return t0.toWorkingColorSpace(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,Y=Z[1],U=Z[2];switch(Y){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(U))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(U))return $(K[4]),this.setRGB(Math.min(100,parseInt(K[1],10))/100,Math.min(100,parseInt(K[2],10))/100,Math.min(100,parseInt(K[3],10))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(U))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],Y=K.length;if(Y===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(Y===6)return this.setHex(parseInt(K,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=BK[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=E9(J.r),this.g=E9(J.g),this.b=E9(J.b),this}copyLinearToSRGB(J){return this.r=G6(J.r),this.g=G6(J.g),this.b=G6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return t0.fromWorkingColorSpace(P8.copy(this),J),Math.round(u0(P8.r*255,0,255))*65536+Math.round(u0(P8.g*255,0,255))*256+Math.round(u0(P8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=t0.workingColorSpace){t0.fromWorkingColorSpace(P8.copy(this),Q);let{r:$,g:Z,b:K}=P8,Y=Math.max($,Z,K),U=Math.min($,Z,K),X,H,W=(U+Y)/2;if(U===Y)X=0,H=0;else{let N=Y-U;switch(H=W<=0.5?N/(Y+U):N/(2-Y-U),Y){case $:X=(Z-K)/N+(Z<K?6:0);break;case Z:X=(K-$)/N+2;break;case K:X=($-Z)/N+4;break}X/=6}return J.h=X,J.s=H,J.l=W,J}getRGB(J,Q=t0.workingColorSpace){return t0.fromWorkingColorSpace(P8.copy(this),Q),J.r=P8.r,J.g=P8.g,J.b=P8.b,J}getStyle(J="srgb"){t0.fromWorkingColorSpace(P8.copy(this),J);let{r:Q,g:$,b:Z}=P8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(I9),this.setHSL(I9.h+J,I9.s+Q,I9.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(I9),J.getHSL(AJ);let $=d6(I9.h,AJ.h,Q),Z=d6(I9.s,AJ.s,Q),K=d6(I9.l,AJ.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var P8=new i0;i0.NAMES=BK;var WU=0;class c9 extends G9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:WU++}),this.uuid=d9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new i0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.shadowSide!==null)$.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)$.blending=this.blending;if(this.side!==0)$.side=this.side;if(this.vertexColors===!0)$.vertexColors=!0;if(this.opacity<1)$.opacity=this.opacity;if(this.transparent===!0)$.transparent=!0;if(this.blendSrc!==204)$.blendSrc=this.blendSrc;if(this.blendDst!==205)$.blendDst=this.blendDst;if(this.blendEquation!==100)$.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)$.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)$.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)$.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)$.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)$.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)$.depthFunc=this.depthFunc;if(this.depthTest===!1)$.depthTest=this.depthTest;if(this.depthWrite===!1)$.depthWrite=this.depthWrite;if(this.colorWrite===!1)$.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)$.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)$.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)$.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)$.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)$.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)$.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)$.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)$.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)$.rotation=this.rotation;if(this.polygonOffset===!0)$.polygonOffset=!0;if(this.polygonOffsetFactor!==0)$.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)$.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)$.linewidth=this.linewidth;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.dithering===!0)$.dithering=!0;if(this.alphaTest>0)$.alphaTest=this.alphaTest;if(this.alphaHash===!0)$.alphaHash=!0;if(this.alphaToCoverage===!0)$.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)$.premultipliedAlpha=!0;if(this.forceSinglePass===!0)$.forceSinglePass=!0;if(this.wireframe===!0)$.wireframe=!0;if(this.wireframeLinewidth>1)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)$.flatShading=!0;if(this.visible===!1)$.visible=!1;if(this.toneMapped===!1)$.toneMapped=!1;if(this.fog===!1)$.fog=!1;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let Y=[];for(let U in K){let X=K[U];delete X.metadata,Y.push(X)}return Y}if(Q){let K=Z(J.textures),Y=Z(J.images);if(K.length>0)$.textures=K;if(Y.length>0)$.images=Y}return $}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=new Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class C6 extends c9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new i0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new t8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var R8=new P,TJ=new W0;class h8{constructor(J,Q,$=!1){if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)TJ.fromBufferAttribute(this,Q),TJ.applyMatrix3(J),this.setXY(Q,TJ.x,TJ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)R8.fromBufferAttribute(this,Q),R8.applyMatrix3(J),this.setXYZ(Q,R8.x,R8.y,R8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)R8.fromBufferAttribute(this,Q),R8.applyMatrix4(J),this.setXYZ(Q,R8.x,R8.y,R8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)R8.fromBufferAttribute(this,Q),R8.applyNormalMatrix(J),this.setXYZ(Q,R8.x,R8.y,R8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)R8.fromBufferAttribute(this,Q),R8.transformDirection(J),this.setXYZ(Q,R8.x,R8.y,R8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=O6($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=y8($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=O6(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=y8(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=O6(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=y8(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=O6(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=y8(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=O6(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=y8(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=y8(Q,this.array),$=y8($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=y8(Q,this.array),$=y8($,this.array),Z=y8(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=y8(Q,this.array),$=y8($,this.array),Z=y8(Z,this.array),K=y8(K,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class D7 extends h8{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class E7 extends h8{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class Q8 extends h8{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var HU=0,u8=new N8,JQ=new M8,q6=new P,m8=new u9,g6=new u9,z8=new P;class B8 extends G9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:HU++}),this.uuid=d9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((tQ(J))?E7:D7)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new m0().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return u8.makeRotationFromQuaternion(J),this.applyMatrix4(u8),this}rotateX(J){return u8.makeRotationX(J),this.applyMatrix4(u8),this}rotateY(J){return u8.makeRotationY(J),this.applyMatrix4(u8),this}rotateZ(J){return u8.makeRotationZ(J),this.applyMatrix4(u8),this}translate(J,Q,$){return u8.makeTranslation(J,Q,$),this.applyMatrix4(u8),this}scale(J,Q,$){return u8.makeScale(J,Q,$),this.applyMatrix4(u8),this}lookAt(J){return JQ.lookAt(J),JQ.updateMatrix(),this.applyMatrix4(JQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(q6).negate(),this.translate(q6.x,q6.y,q6.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let Y=J[Z];$.push(Y.x,Y.y,Y.z||0)}this.setAttribute("position",new Q8($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new u9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if(m8.setFromBufferAttribute(K),this.morphTargetsRelative)z8.addVectors(this.boundingBox.min,m8.min),this.boundingBox.expandByPoint(z8),z8.addVectors(this.boundingBox.max,m8.max),this.boundingBox.expandByPoint(z8);else this.boundingBox.expandByPoint(m8.min),this.boundingBox.expandByPoint(m8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new KJ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(J){let $=this.boundingSphere.center;if(m8.setFromBufferAttribute(J),Q)for(let K=0,Y=Q.length;K<Y;K++){let U=Q[K];if(g6.setFromBufferAttribute(U),this.morphTargetsRelative)z8.addVectors(m8.min,g6.min),m8.expandByPoint(z8),z8.addVectors(m8.max,g6.max),m8.expandByPoint(z8);else m8.expandByPoint(g6.min),m8.expandByPoint(g6.max)}m8.getCenter($);let Z=0;for(let K=0,Y=J.count;K<Y;K++)z8.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared(z8));if(Q)for(let K=0,Y=Q.length;K<Y;K++){let U=Q[K],X=this.morphTargetsRelative;for(let H=0,W=U.count;H<W;H++){if(z8.fromBufferAttribute(U,H),X)q6.fromBufferAttribute(J,H),z8.add(q6);Z=Math.max(Z,$.distanceToSquared(z8))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new h8(new Float32Array(4*$.count),4));let Y=this.getAttribute("tangent"),U=[],X=[];for(let w=0;w<$.count;w++)U[w]=new P,X[w]=new P;let H=new P,W=new P,N=new P,q=new W0,D=new W0,E=new W0,G=new P,R=new P;function O(w,f,V){H.fromBufferAttribute($,w),W.fromBufferAttribute($,f),N.fromBufferAttribute($,V),q.fromBufferAttribute(K,w),D.fromBufferAttribute(K,f),E.fromBufferAttribute(K,V),W.sub(H),N.sub(H),D.sub(q),E.sub(q);let L=1/(D.x*E.y-E.x*D.y);if(!isFinite(L))return;G.copy(W).multiplyScalar(E.y).addScaledVector(N,-D.y).multiplyScalar(L),R.copy(N).multiplyScalar(D.x).addScaledVector(W,-E.x).multiplyScalar(L),U[w].add(G),U[f].add(G),U[V].add(G),X[w].add(R),X[f].add(R),X[V].add(R)}let F=this.groups;if(F.length===0)F=[{start:0,count:J.count}];for(let w=0,f=F.length;w<f;++w){let V=F[w],L=V.start,T=V.count;for(let x=L,g=L+T;x<g;x+=3)O(J.getX(x+0),J.getX(x+1),J.getX(x+2))}let I=new P,M=new P,B=new P,S=new P;function C(w){B.fromBufferAttribute(Z,w),S.copy(B);let f=U[w];I.copy(f),I.sub(B.multiplyScalar(B.dot(f))).normalize(),M.crossVectors(S,f);let L=M.dot(X[w])<0?-1:1;Y.setXYZW(w,I.x,I.y,I.z,L)}for(let w=0,f=F.length;w<f;++w){let V=F[w],L=V.start,T=V.count;for(let x=L,g=L+T;x<g;x+=3)C(J.getX(x+0)),C(J.getX(x+1)),C(J.getX(x+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new h8(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let q=0,D=$.count;q<D;q++)$.setXYZ(q,0,0,0);let Z=new P,K=new P,Y=new P,U=new P,X=new P,H=new P,W=new P,N=new P;if(J)for(let q=0,D=J.count;q<D;q+=3){let E=J.getX(q+0),G=J.getX(q+1),R=J.getX(q+2);Z.fromBufferAttribute(Q,E),K.fromBufferAttribute(Q,G),Y.fromBufferAttribute(Q,R),W.subVectors(Y,K),N.subVectors(Z,K),W.cross(N),U.fromBufferAttribute($,E),X.fromBufferAttribute($,G),H.fromBufferAttribute($,R),U.add(W),X.add(W),H.add(W),$.setXYZ(E,U.x,U.y,U.z),$.setXYZ(G,X.x,X.y,X.z),$.setXYZ(R,H.x,H.y,H.z)}else for(let q=0,D=Q.count;q<D;q+=3)Z.fromBufferAttribute(Q,q+0),K.fromBufferAttribute(Q,q+1),Y.fromBufferAttribute(Q,q+2),W.subVectors(Y,K),N.subVectors(Z,K),W.cross(N),$.setXYZ(q+0,W.x,W.y,W.z),$.setXYZ(q+1,W.x,W.y,W.z),$.setXYZ(q+2,W.x,W.y,W.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)z8.fromBufferAttribute(J,Q),z8.normalize(),J.setXYZ(Q,z8.x,z8.y,z8.z)}toNonIndexed(){function J(U,X){let{array:H,itemSize:W,normalized:N}=U,q=new H.constructor(X.length*W),D=0,E=0;for(let G=0,R=X.length;G<R;G++){if(U.isInterleavedBufferAttribute)D=X[G]*U.data.stride+U.offset;else D=X[G]*W;for(let O=0;O<W;O++)q[E++]=H[D++]}return new h8(q,W,N)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new B8,$=this.index.array,Z=this.attributes;for(let U in Z){let X=Z[U],H=J(X,$);Q.setAttribute(U,H)}let K=this.morphAttributes;for(let U in K){let X=[],H=K[U];for(let W=0,N=H.length;W<N;W++){let q=H[W],D=J(q,$);X.push(D)}Q.morphAttributes[U]=X}Q.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;for(let U=0,X=Y.length;U<X;U++){let H=Y[U];Q.addGroup(H.start,H.count,H.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let X=this.parameters;for(let H in X)if(X[H]!==void 0)J[H]=X[H];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let X in $){let H=$[X];J.data.attributes[X]=H.toJSON(J.data)}let Z={},K=!1;for(let X in this.morphAttributes){let H=this.morphAttributes[X],W=[];for(let N=0,q=H.length;N<q;N++){let D=H[N];W.push(D.toJSON(J.data))}if(W.length>0)Z[X]=W,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;if(Y.length>0)J.data.groups=JSON.parse(JSON.stringify(Y));let U=this.boundingSphere;if(U!==null)J.data.boundingSphere={center:U.center.toArray(),radius:U.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone(Q));let Z=J.attributes;for(let H in Z){let W=Z[H];this.setAttribute(H,W.clone(Q))}let K=J.morphAttributes;for(let H in K){let W=[],N=K[H];for(let q=0,D=N.length;q<D;q++)W.push(N[q].clone(Q));this.morphAttributes[H]=W}this.morphTargetsRelative=J.morphTargetsRelative;let Y=J.groups;for(let H=0,W=Y.length;H<W;H++){let N=Y[H];this.addGroup(N.start,N.count,N.materialIndex)}let U=J.boundingBox;if(U!==null)this.boundingBox=U.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var YZ=new N8,v9=new YJ,SJ=new KJ,UZ=new P,jJ=new P,yJ=new P,fJ=new P,QQ=new P,vJ=new P,XZ=new P,hJ=new P;class c extends M8{constructor(J=new B8,Q=new C6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,Y=Z.length;K<Y;K++){let U=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[U]=K}}}}getVertexPosition(J,Q){let $=this.geometry,Z=$.attributes.position,K=$.morphAttributes.position,Y=$.morphTargetsRelative;Q.fromBufferAttribute(Z,J);let U=this.morphTargetInfluences;if(K&&U){vJ.set(0,0,0);for(let X=0,H=K.length;X<H;X++){let W=U[X],N=K[X];if(W===0)continue;if(QQ.fromBufferAttribute(N,J),Y)vJ.addScaledVector(QQ,W);else vJ.addScaledVector(QQ.sub(Q),W)}Q.add(vJ)}return Q}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(SJ.copy($.boundingSphere),SJ.applyMatrix4(K),v9.copy(J.ray).recast(J.near),SJ.containsPoint(v9.origin)===!1){if(v9.intersectSphere(SJ,UZ)===null)return;if(v9.origin.distanceToSquared(UZ)>(J.far-J.near)**2)return}if(YZ.copy(K).invert(),v9.copy(J.ray).applyMatrix4(YZ),$.boundingBox!==null){if(v9.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,v9)}_computeIntersections(J,Q,$){let Z,K=this.geometry,Y=this.material,U=K.index,X=K.attributes.position,H=K.attributes.uv,W=K.attributes.uv1,N=K.attributes.normal,q=K.groups,D=K.drawRange;if(U!==null)if(Array.isArray(Y))for(let E=0,G=q.length;E<G;E++){let R=q[E],O=Y[R.materialIndex],F=Math.max(R.start,D.start),I=Math.min(U.count,Math.min(R.start+R.count,D.start+D.count));for(let M=F,B=I;M<B;M+=3){let S=U.getX(M),C=U.getX(M+1),w=U.getX(M+2);if(Z=xJ(this,O,J,$,H,W,N,S,C,w),Z)Z.faceIndex=Math.floor(M/3),Z.face.materialIndex=R.materialIndex,Q.push(Z)}}else{let E=Math.max(0,D.start),G=Math.min(U.count,D.start+D.count);for(let R=E,O=G;R<O;R+=3){let F=U.getX(R),I=U.getX(R+1),M=U.getX(R+2);if(Z=xJ(this,Y,J,$,H,W,N,F,I,M),Z)Z.faceIndex=Math.floor(R/3),Q.push(Z)}}else if(X!==void 0)if(Array.isArray(Y))for(let E=0,G=q.length;E<G;E++){let R=q[E],O=Y[R.materialIndex],F=Math.max(R.start,D.start),I=Math.min(X.count,Math.min(R.start+R.count,D.start+D.count));for(let M=F,B=I;M<B;M+=3){let S=M,C=M+1,w=M+2;if(Z=xJ(this,O,J,$,H,W,N,S,C,w),Z)Z.faceIndex=Math.floor(M/3),Z.face.materialIndex=R.materialIndex,Q.push(Z)}}else{let E=Math.max(0,D.start),G=Math.min(X.count,D.start+D.count);for(let R=E,O=G;R<O;R+=3){let F=R,I=R+1,M=R+2;if(Z=xJ(this,Y,J,$,H,W,N,F,I,M),Z)Z.faceIndex=Math.floor(R/3),Q.push(Z)}}}}function NU(J,Q,$,Z,K,Y,U,X){let H;if(Q.side===1)H=Z.intersectTriangle(U,Y,K,!0,X);else H=Z.intersectTriangle(K,Y,U,Q.side===0,X);if(H===null)return null;hJ.copy(X),hJ.applyMatrix4(J.matrixWorld);let W=$.ray.origin.distanceTo(hJ);if(W<$.near||W>$.far)return null;return{distance:W,point:hJ.clone(),object:J}}function xJ(J,Q,$,Z,K,Y,U,X,H,W){J.getVertexPosition(X,jJ),J.getVertexPosition(H,yJ),J.getVertexPosition(W,fJ);let N=NU(J,Q,$,Z,jJ,yJ,fJ,XZ);if(N){let q=new P;if(c8.getBarycoord(XZ,jJ,yJ,fJ,q),K)N.uv=c8.getInterpolatedAttribute(K,X,H,W,q,new W0);if(Y)N.uv1=c8.getInterpolatedAttribute(Y,X,H,W,q,new W0);if(U){if(N.normal=c8.getInterpolatedAttribute(U,X,H,W,q,new P),N.normal.dot(Z.direction)>0)N.normal.multiplyScalar(-1)}let D={a:X,b:H,c:W,normal:new P,materialIndex:0};c8.getNormal(jJ,yJ,fJ,D.normal),N.face=D,N.barycoord=q}return N}class w0 extends B8{constructor(J=1,Q=1,$=1,Z=1,K=1,Y=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:Y};let U=this;Z=Math.floor(Z),K=Math.floor(K),Y=Math.floor(Y);let X=[],H=[],W=[],N=[],q=0,D=0;E("z","y","x",-1,-1,$,Q,J,Y,K,0),E("z","y","x",1,-1,$,Q,-J,Y,K,1),E("x","z","y",1,1,J,$,Q,Z,Y,2),E("x","z","y",1,-1,J,$,-Q,Z,Y,3),E("x","y","z",1,-1,J,Q,$,Z,K,4),E("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(X),this.setAttribute("position",new Q8(H,3)),this.setAttribute("normal",new Q8(W,3)),this.setAttribute("uv",new Q8(N,2));function E(G,R,O,F,I,M,B,S,C,w,f){let V=M/C,L=B/w,T=M/2,x=B/2,g=S/2,m=C+1,s=w+1,d=0,a=0,l=new P;for(let Y0=0;Y0<s;Y0++){let U0=Y0*L-x;for(let q0=0;q0<m;q0++){let I0=q0*V-T;l[G]=I0*F,l[R]=U0*I,l[O]=g,H.push(l.x,l.y,l.z),l[G]=0,l[R]=0,l[O]=S>0?1:-1,W.push(l.x,l.y,l.z),N.push(q0/C),N.push(1-Y0/w),d+=1}}for(let Y0=0;Y0<w;Y0++)for(let U0=0;U0<C;U0++){let q0=q+U0+m*Y0,I0=q+U0+m*(Y0+1),j=q+(U0+1)+m*(Y0+1),n=q+(U0+1)+m*Y0;X.push(q0,I0,n),X.push(I0,j,n),a+=6}U.addGroup(D,a,f),D+=a,q+=d}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new w0(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function s9(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(K&&(K.isColor||K.isMatrix3||K.isMatrix4||K.isVector2||K.isVector3||K.isVector4||K.isTexture||K.isQuaternion))if(K.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function T8(J){let Q={};for(let $=0;$<J.length;$++){let Z=s9(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function qU(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function $$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return t0.workingColorSpace}var IK={clone:s9,merge:T8},DU=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,EU=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Y9 extends c9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=DU,this.fragmentShader=EU,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=s9(J.uniforms),this.uniformsGroups=qU(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let Y=this.uniforms[Z].value;if(Y&&Y.isTexture)Q.uniforms[Z]={type:"t",value:Y.toJSON(J).uuid};else if(Y&&Y.isColor)Q.uniforms[Z]={type:"c",value:Y.getHex()};else if(Y&&Y.isVector2)Q.uniforms[Z]={type:"v2",value:Y.toArray()};else if(Y&&Y.isVector3)Q.uniforms[Z]={type:"v3",value:Y.toArray()};else if(Y&&Y.isVector4)Q.uniforms[Z]={type:"v4",value:Y.toArray()};else if(Y&&Y.isMatrix3)Q.uniforms[Z]={type:"m3",value:Y.toArray()};else if(Y&&Y.isMatrix4)Q.uniforms[Z]={type:"m4",value:Y.toArray()};else Q.uniforms[Z]={value:Y}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}}class O7 extends M8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new N8,this.projectionMatrix=new N8,this.projectionMatrixInverse=new N8,this.coordinateSystem=2000}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var C9=new P,WZ=new W0,HZ=new W0;class _8 extends O7{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=x9*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(m6*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return x9*2*Math.atan(Math.tan(m6*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){C9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(C9.x,C9.y).multiplyScalar(-J/C9.z),C9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(C9.x,C9.y).multiplyScalar(-J/C9.z)}getViewSize(J,Q){return this.getViewBounds(J,WZ,HZ),Q.subVectors(HZ,WZ)}setViewOffset(J,Q,$,Z,K,Y){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(m6*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,Y=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:H}=Y;K+=Y.offsetX*Z/X,Q-=Y.offsetY*$/H,Z*=Y.width/X,$*=Y.height/H}let U=this.filmOffset;if(U!==0)K+=J*U/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var D6=-90,E6=1;class Z$ extends M8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new _8(D6,E6,J,Q);Z.layers=this.layers,this.add(Z);let K=new _8(D6,E6,J,Q);K.layers=this.layers,this.add(K);let Y=new _8(D6,E6,J,Q);Y.layers=this.layers,this.add(Y);let U=new _8(D6,E6,J,Q);U.layers=this.layers,this.add(U);let X=new _8(D6,E6,J,Q);X.layers=this.layers,this.add(X);let H=new _8(D6,E6,J,Q);H.layers=this.layers,this.add(H)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,Y,U,X]=Q;for(let H of Q)this.remove(H);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),Y.up.set(0,0,1),Y.lookAt(0,-1,0),U.up.set(0,1,0),U.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),Y.up.set(0,0,-1),Y.lookAt(0,-1,0),U.up.set(0,-1,0),U.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let H of Q)this.add(H),H.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,Y,U,X,H,W]=this.children,N=J.getRenderTarget(),q=J.getActiveCubeFace(),D=J.getActiveMipmapLevel(),E=J.xr.enabled;J.xr.enabled=!1;let G=$.texture.generateMipmaps;$.texture.generateMipmaps=!1,J.setRenderTarget($,0,Z),J.render(Q,K),J.setRenderTarget($,1,Z),J.render(Q,Y),J.setRenderTarget($,2,Z),J.render(Q,U),J.setRenderTarget($,3,Z),J.render(Q,X),J.setRenderTarget($,4,Z),J.render(Q,H),$.texture.generateMipmaps=G,J.setRenderTarget($,5,Z),J.render(Q,W),J.setRenderTarget(N,q,D),J.xr.enabled=E,$.texture.needsPMREMUpdate=!0}}class F7 extends A8{constructor(J,Q,$,Z,K,Y,U,X,H,W){J=J!==void 0?J:[],Q=Q!==void 0?Q:301;super(J,Q,$,Z,K,Y,U,X,H,W);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class K$ extends R9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new F7(Z,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Q.generateMipmaps!==void 0?Q.generateMipmaps:!1,this.texture.minFilter=Q.minFilter!==void 0?Q.minFilter:1006}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new w0(5,5,5),K=new Y9({name:"CubemapFromEquirect",uniforms:s9($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:1,blending:0});K.uniforms.tEquirect.value=Q;let Y=new c(Z,K),U=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new Z$(1,10,this).update(J,Y),Q.minFilter=U,Y.geometry.dispose(),Y.material.dispose(),this}clear(J,Q,$,Z){let K=J.getRenderTarget();for(let Y=0;Y<6;Y++)J.setRenderTarget(this,Y),J.clear(Q,$,Z);J.setRenderTarget(K)}}class UJ{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new i0(J),this.density=Q}clone(){return new UJ(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _6 extends M8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new t8,this.environmentIntensity=1,this.environmentRotation=new t8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var $Q=new P,OU=new P,FU=new m0;class r8{constructor(J=new P(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=$Q.subVectors($,Q).cross(OU.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let $=J.delta($Q),Z=this.normal.dot($);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/Z;if(K<0||K>1)return null;return Q.copy(J.start).addScaledVector($,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||FU.getNormalMatrix(J),Z=this.coplanarPoint($Q).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var h9=new KJ,bJ=new P;class XJ{constructor(J=new r8,Q=new r8,$=new r8,Z=new r8,K=new r8,Y=new r8){this.planes=[J,Q,$,Z,K,Y]}set(J,Q,$,Z,K,Y){let U=this.planes;return U[0].copy(J),U[1].copy(Q),U[2].copy($),U[3].copy(Z),U[4].copy(K),U[5].copy(Y),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000){let $=this.planes,Z=J.elements,K=Z[0],Y=Z[1],U=Z[2],X=Z[3],H=Z[4],W=Z[5],N=Z[6],q=Z[7],D=Z[8],E=Z[9],G=Z[10],R=Z[11],O=Z[12],F=Z[13],I=Z[14],M=Z[15];if($[0].setComponents(X-K,q-H,R-D,M-O).normalize(),$[1].setComponents(X+K,q+H,R+D,M+O).normalize(),$[2].setComponents(X+Y,q+W,R+E,M+F).normalize(),$[3].setComponents(X-Y,q-W,R-E,M-F).normalize(),$[4].setComponents(X-U,q-N,R-G,M-I).normalize(),Q===2000)$[5].setComponents(X+U,q+N,R+G,M+I).normalize();else if(Q===2001)$[5].setComponents(U,N,G,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();h9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();h9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(h9)}intersectsSprite(J){return h9.center.set(0,0,0),h9.radius=0.7071067811865476,h9.applyMatrix4(J.matrixWorld),this.intersectsSphere(h9)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(bJ.x=Z.normal.x>0?J.max.x:J.min.x,bJ.y=Z.normal.y>0?J.max.y:J.min.y,bJ.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(bJ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class o0 extends M8{constructor(){super();this.isGroup=!0,this.type="Group"}}class G7 extends A8{constructor(J,Q,$,Z,K,Y,U,X,H){super(J,Q,$,Z,K,Y,U,X,H);this.isCanvasTexture=!0,this.needsUpdate=!0}}class R7 extends A8{constructor(J,Q,$,Z,K,Y,U,X,H,W=1026){if(W!==1026&&W!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if($===void 0&&W===1026)$=1014;if($===void 0&&W===1027)$=1020;super(null,Z,K,Y,U,X,W,$,H);this.isDepthTexture=!0,this.image={width:J,height:Q},this.magFilter=U!==void 0?U:1003,this.minFilter=X!==void 0?X:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class s8{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,Z=this.getPoint(0),K=0;Q.push(0);for(let Y=1;Y<=J;Y++)$=this.getPoint(Y/J),K+=$.distanceTo(Z),Q.push(K),Z=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q){let $=this.getLengths(),Z=0,K=$.length,Y;if(Q)Y=Q;else Y=J*$[K-1];let U=0,X=K-1,H;while(U<=X)if(Z=Math.floor(U+(X-U)/2),H=$[Z]-Y,H<0)U=Z+1;else if(H>0)X=Z-1;else{X=Z;break}if(Z=X,$[Z]===Y)return Z/(K-1);let W=$[Z],q=$[Z+1]-W,D=(Y-W)/q;return(Z+D)/(K-1)}getTangent(J,Q){let Z=J-0.0001,K=J+0.0001;if(Z<0)Z=0;if(K>1)K=1;let Y=this.getPoint(Z),U=this.getPoint(K),X=Q||(Y.isVector2?new W0:new P);return X.copy(U).sub(Y).normalize(),X}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q){let $=new P,Z=[],K=[],Y=[],U=new P,X=new N8;for(let D=0;D<=J;D++){let E=D/J;Z[D]=this.getTangentAt(E,new P)}K[0]=new P,Y[0]=new P;let H=Number.MAX_VALUE,W=Math.abs(Z[0].x),N=Math.abs(Z[0].y),q=Math.abs(Z[0].z);if(W<=H)H=W,$.set(1,0,0);if(N<=H)H=N,$.set(0,1,0);if(q<=H)$.set(0,0,1);U.crossVectors(Z[0],$).normalize(),K[0].crossVectors(Z[0],U),Y[0].crossVectors(Z[0],K[0]);for(let D=1;D<=J;D++){if(K[D]=K[D-1].clone(),Y[D]=Y[D-1].clone(),U.crossVectors(Z[D-1],Z[D]),U.length()>Number.EPSILON){U.normalize();let E=Math.acos(u0(Z[D-1].dot(Z[D]),-1,1));K[D].applyMatrix4(X.makeRotationAxis(U,E))}Y[D].crossVectors(Z[D],K[D])}if(Q===!0){let D=Math.acos(u0(K[0].dot(K[J]),-1,1));if(D/=J,Z[0].dot(U.crossVectors(K[0],K[J]))>0)D=-D;for(let E=1;E<=J;E++)K[E].applyMatrix4(X.makeRotationAxis(Z[E],D*E)),Y[E].crossVectors(Z[E],K[E])}return{tangents:Z,normals:K,binormals:Y}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class WJ extends s8{constructor(J=0,Q=0,$=1,Z=1,K=0,Y=Math.PI*2,U=!1,X=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=Z,this.aStartAngle=K,this.aEndAngle=Y,this.aClockwise=U,this.aRotation=X}getPoint(J,Q=new W0){let $=Q,Z=Math.PI*2,K=this.aEndAngle-this.aStartAngle,Y=Math.abs(K)<Number.EPSILON;while(K<0)K+=Z;while(K>Z)K-=Z;if(K<Number.EPSILON)if(Y)K=0;else K=Z;if(this.aClockwise===!0&&!Y)if(K===Z)K=-Z;else K=K-Z;let U=this.aStartAngle+J*K,X=this.aX+this.xRadius*Math.cos(U),H=this.aY+this.yRadius*Math.sin(U);if(this.aRotation!==0){let W=Math.cos(this.aRotation),N=Math.sin(this.aRotation),q=X-this.aX,D=H-this.aY;X=q*W-D*N+this.aX,H=q*N+D*W+this.aY}return $.set(X,H)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class Y$ extends WJ{constructor(J,Q,$,Z,K,Y){super(J,Q,$,$,Z,K,Y);this.isArcCurve=!0,this.type="ArcCurve"}}function U$(){let J=0,Q=0,$=0,Z=0;function K(Y,U,X,H){J=Y,Q=X,$=-3*Y+3*U-2*X-H,Z=2*Y-2*U+X+H}return{initCatmullRom:function(Y,U,X,H,W){K(U,X,W*(X-Y),W*(H-U))},initNonuniformCatmullRom:function(Y,U,X,H,W,N,q){let D=(U-Y)/W-(X-Y)/(W+N)+(X-U)/N,E=(X-U)/N-(H-U)/(N+q)+(H-X)/q;D*=N,E*=N,K(U,X,D,E)},calc:function(Y){let U=Y*Y,X=U*Y;return J+Q*Y+$*U+Z*X}}}var gJ=new P,ZQ=new U$,KQ=new U$,YQ=new U$;class w6 extends s8{constructor(J=[],Q=!1,$="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=Z}getPoint(J,Q=new P){let $=Q,Z=this.points,K=Z.length,Y=(K-(this.closed?0:1))*J,U=Math.floor(Y),X=Y-U;if(this.closed)U+=U>0?0:(Math.floor(Math.abs(U)/K)+1)*K;else if(X===0&&U===K-1)U=K-2,X=1;let H,W;if(this.closed||U>0)H=Z[(U-1)%K];else gJ.subVectors(Z[0],Z[1]).add(Z[0]),H=gJ;let N=Z[U%K],q=Z[(U+1)%K];if(this.closed||U+2<K)W=Z[(U+2)%K];else gJ.subVectors(Z[K-1],Z[K-2]).add(Z[K-1]),W=gJ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let D=this.curveType==="chordal"?0.5:0.25,E=Math.pow(H.distanceToSquared(N),D),G=Math.pow(N.distanceToSquared(q),D),R=Math.pow(q.distanceToSquared(W),D);if(G<0.0001)G=1;if(E<0.0001)E=G;if(R<0.0001)R=G;ZQ.initNonuniformCatmullRom(H.x,N.x,q.x,W.x,E,G,R),KQ.initNonuniformCatmullRom(H.y,N.y,q.y,W.y,E,G,R),YQ.initNonuniformCatmullRom(H.z,N.z,q.z,W.z,E,G,R)}else if(this.curveType==="catmullrom")ZQ.initCatmullRom(H.x,N.x,q.x,W.x,this.tension),KQ.initCatmullRom(H.y,N.y,q.y,W.y,this.tension),YQ.initCatmullRom(H.z,N.z,q.z,W.z,this.tension);return $.set(ZQ.calc(X),KQ.calc(X),YQ.calc(X)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new P().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function NZ(J,Q,$,Z,K){let Y=(Z-Q)*0.5,U=(K-$)*0.5,X=J*J,H=J*X;return(2*$-2*Z+Y+U)*H+(-3*$+3*Z-2*Y-U)*X+Y*J+$}function GU(J,Q){let $=1-J;return $*$*Q}function RU(J,Q){return 2*(1-J)*J*Q}function MU(J,Q){return J*J*Q}function l6(J,Q,$,Z){return GU(J,Q)+RU(J,$)+MU(J,Z)}function VU(J,Q){let $=1-J;return $*$*$*Q}function kU(J,Q){let $=1-J;return 3*$*$*J*Q}function LU(J,Q){return 3*(1-J)*J*J*Q}function zU(J,Q){return J*J*J*Q}function u6(J,Q,$,Z,K){return VU(J,Q)+kU(J,$)+LU(J,Z)+zU(J,K)}class M7 extends s8{constructor(J=new W0,Q=new W0,$=new W0,Z=new W0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new W0){let $=Q,Z=this.v0,K=this.v1,Y=this.v2,U=this.v3;return $.set(u6(J,Z.x,K.x,Y.x,U.x),u6(J,Z.y,K.y,Y.y,U.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class X$ extends s8{constructor(J=new P,Q=new P,$=new P,Z=new P){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new P){let $=Q,Z=this.v0,K=this.v1,Y=this.v2,U=this.v3;return $.set(u6(J,Z.x,K.x,Y.x,U.x),u6(J,Z.y,K.y,Y.y,U.y),u6(J,Z.z,K.z,Y.z,U.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class V7 extends s8{constructor(J=new W0,Q=new W0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new W0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new W0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class W$ extends s8{constructor(J=new P,Q=new P){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new P){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new P){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class k7 extends s8{constructor(J=new W0,Q=new W0,$=new W0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new W0){let $=Q,Z=this.v0,K=this.v1,Y=this.v2;return $.set(l6(J,Z.x,K.x,Y.x),l6(J,Z.y,K.y,Y.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class L7 extends s8{constructor(J=new P,Q=new P,$=new P){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new P){let $=Q,Z=this.v0,K=this.v1,Y=this.v2;return $.set(l6(J,Z.x,K.x,Y.x),l6(J,Z.y,K.y,Y.y),l6(J,Z.z,K.z,Y.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class z7 extends s8{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new W0){let $=Q,Z=this.points,K=(Z.length-1)*J,Y=Math.floor(K),U=K-Y,X=Z[Y===0?Y:Y-1],H=Z[Y],W=Z[Y>Z.length-2?Z.length-1:Y+1],N=Z[Y>Z.length-3?Z.length-1:Y+2];return $.set(NZ(U,X.x,H.x,W.x,N.x),NZ(U,X.y,H.y,W.y,N.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new W0().fromArray(Z))}return this}}var lJ=Object.freeze({__proto__:null,ArcCurve:Y$,CatmullRomCurve3:w6,CubicBezierCurve:M7,CubicBezierCurve3:X$,EllipseCurve:WJ,LineCurve:V7,LineCurve3:W$,QuadraticBezierCurve:k7,QuadraticBezierCurve3:L7,SplineCurve:z7});class H$ extends s8{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lJ[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),Z=this.getCurveLengths(),K=0;while(K<Z.length){if(Z[K]>=$){let Y=Z[K]-$,U=this.curves[K],X=U.getLength(),H=X===0?0:1-Y/X;return U.getPointAt(H,Q)}K++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,Z=this.curves.length;$<Z;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let Z=0,K=this.curves;Z<K.length;Z++){let Y=K[Z],U=Y.isEllipseCurve?J*2:Y.isLineCurve||Y.isLineCurve3?1:Y.isSplineCurve?J*Y.points.length:J,X=Y.getPoints(U);for(let H=0;H<X.length;H++){let W=X[H];if($&&$.equals(W))continue;Q.push(W),$=W}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(new lJ[Z.type]().fromJSON(Z))}return this}}class uJ extends H${constructor(J){super();if(this.type="Path",this.currentPoint=new W0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new V7(this.currentPoint.clone(),new W0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,Z){let K=new k7(this.currentPoint.clone(),new W0(J,Q),new W0($,Z));return this.curves.push(K),this.currentPoint.set($,Z),this}bezierCurveTo(J,Q,$,Z,K,Y){let U=new M7(this.currentPoint.clone(),new W0(J,Q),new W0($,Z),new W0(K,Y));return this.curves.push(U),this.currentPoint.set(K,Y),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new z7(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,Z,K,Y){let U=this.currentPoint.x,X=this.currentPoint.y;return this.absarc(J+U,Q+X,$,Z,K,Y),this}absarc(J,Q,$,Z,K,Y){return this.absellipse(J,Q,$,$,Z,K,Y),this}ellipse(J,Q,$,Z,K,Y,U,X){let H=this.currentPoint.x,W=this.currentPoint.y;return this.absellipse(J+H,Q+W,$,Z,K,Y,U,X),this}absellipse(J,Q,$,Z,K,Y,U,X){let H=new WJ(J,Q,$,Z,K,Y,U,X);if(this.curves.length>0){let N=H.getPoint(0);if(!N.equals(this.currentPoint))this.lineTo(N.x,N.y)}this.curves.push(H);let W=H.getPoint(1);return this.currentPoint.copy(W),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class HJ extends B8{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let K=[],Y=[],U=[],X=[],H=new P,W=new W0;Y.push(0,0,0),U.push(0,0,1),X.push(0.5,0.5);for(let N=0,q=3;N<=Q;N++,q+=3){let D=$+N/Q*Z;H.x=J*Math.cos(D),H.y=J*Math.sin(D),Y.push(H.x,H.y,H.z),U.push(0,0,1),W.x=(Y[q]/J+1)/2,W.y=(Y[q+1]/J+1)/2,X.push(W.x,W.y)}for(let N=1;N<=Q;N++)K.push(N,N+1,0);this.setIndex(K),this.setAttribute("position",new Q8(Y,3)),this.setAttribute("normal",new Q8(U,3)),this.setAttribute("uv",new Q8(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new HJ(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class a0 extends B8{constructor(J=1,Q=1,$=1,Z=32,K=1,Y=!1,U=0,X=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:K,openEnded:Y,thetaStart:U,thetaLength:X};let H=this;Z=Math.floor(Z),K=Math.floor(K);let W=[],N=[],q=[],D=[],E=0,G=[],R=$/2,O=0;if(F(),Y===!1){if(J>0)I(!0);if(Q>0)I(!1)}this.setIndex(W),this.setAttribute("position",new Q8(N,3)),this.setAttribute("normal",new Q8(q,3)),this.setAttribute("uv",new Q8(D,2));function F(){let M=new P,B=new P,S=0,C=(Q-J)/$;for(let w=0;w<=K;w++){let f=[],V=w/K,L=V*(Q-J)+J;for(let T=0;T<=Z;T++){let x=T/Z,g=x*X+U,m=Math.sin(g),s=Math.cos(g);B.x=L*m,B.y=-V*$+R,B.z=L*s,N.push(B.x,B.y,B.z),M.set(m,C,s).normalize(),q.push(M.x,M.y,M.z),D.push(x,1-V),f.push(E++)}G.push(f)}for(let w=0;w<Z;w++)for(let f=0;f<K;f++){let V=G[f][w],L=G[f+1][w],T=G[f+1][w+1],x=G[f][w+1];if(J>0||f!==0)W.push(V,L,x),S+=3;if(Q>0||f!==K-1)W.push(L,T,x),S+=3}H.addGroup(O,S,0),O+=S}function I(M){let B=E,S=new W0,C=new P,w=0,f=M===!0?J:Q,V=M===!0?1:-1;for(let T=1;T<=Z;T++)N.push(0,R*V,0),q.push(0,V,0),D.push(0.5,0.5),E++;let L=E;for(let T=0;T<=Z;T++){let g=T/Z*X+U,m=Math.cos(g),s=Math.sin(g);C.x=f*s,C.y=R*V,C.z=f*m,N.push(C.x,C.y,C.z),q.push(0,V,0),S.x=m*0.5+0.5,S.y=s*0.5*V+0.5,D.push(S.x,S.y),E++}for(let T=0;T<Z;T++){let x=B+T,g=L+T;if(M===!0)W.push(g,g+1,x);else W.push(g+1,g,x);w+=3}H.addGroup(O,w,M===!0?1:2),O+=w}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new a0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class J9 extends uJ{constructor(J){super(J);this.uuid=d9(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,Z=this.holes.length;$<Z;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let Z=this.holes[Q];J.holes.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(new uJ().fromJSON(Z))}return this}}var BU={triangulate:function(J,Q,$=2){let Z=Q&&Q.length,K=Z?Q[0]*$:J.length,Y=CK(J,0,K,$,!0),U=[];if(!Y||Y.next===Y.prev)return U;let X,H,W,N,q,D,E;if(Z)Y=PU(J,Q,Y,$);if(J.length>80*$){X=W=J[0],H=N=J[1];for(let G=$;G<K;G+=$){if(q=J[G],D=J[G+1],q<X)X=q;if(D<H)H=D;if(q>W)W=q;if(D>N)N=D}E=Math.max(W-X,N-H),E=E!==0?32767/E:0}return s6(Y,U,$,X,H,E,0),U}};function CK(J,Q,$,Z,K){let Y,U;if(K===gU(J,Q,$,Z)>0)for(Y=Q;Y<$;Y+=Z)U=qZ(Y,J[Y],J[Y+1],U);else for(Y=$-Z;Y>=Q;Y-=Z)U=qZ(Y,J[Y],J[Y+1],U);if(U&&B7(U,U.next))i6(U),U=U.next;return U}function b9(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,Z;do if(Z=!1,!$.steiner&&(B7($,$.next)||E8($.prev,$,$.next)===0)){if(i6($),$=Q=$.prev,$===$.next)break;Z=!0}else $=$.next;while(Z||$!==Q);return Q}function s6(J,Q,$,Z,K,Y,U){if(!J)return;if(!U&&Y)yU(J,Z,K,Y);let X=J,H,W;while(J.prev!==J.next){if(H=J.prev,W=J.next,Y?CU(J,Z,K,Y):IU(J)){Q.push(H.i/$|0),Q.push(J.i/$|0),Q.push(W.i/$|0),i6(J),J=W.next,X=W.next;continue}if(J=W,J===X){if(!U)s6(b9(J),Q,$,Z,K,Y,1);else if(U===1)J=_U(b9(J),Q,$),s6(J,Q,$,Z,K,Y,2);else if(U===2)wU(J,Q,$,Z,K,Y);break}}}function IU(J){let Q=J.prev,$=J,Z=J.next;if(E8(Q,$,Z)>=0)return!1;let K=Q.x,Y=$.x,U=Z.x,X=Q.y,H=$.y,W=Z.y,N=K<Y?K<U?K:U:Y<U?Y:U,q=X<H?X<W?X:W:H<W?H:W,D=K>Y?K>U?K:U:Y>U?Y:U,E=X>H?X>W?X:W:H>W?H:W,G=Z.next;while(G!==Q){if(G.x>=N&&G.x<=D&&G.y>=q&&G.y<=E&&F6(K,X,Y,H,U,W,G.x,G.y)&&E8(G.prev,G,G.next)>=0)return!1;G=G.next}return!0}function CU(J,Q,$,Z){let K=J.prev,Y=J,U=J.next;if(E8(K,Y,U)>=0)return!1;let X=K.x,H=Y.x,W=U.x,N=K.y,q=Y.y,D=U.y,E=X<H?X<W?X:W:H<W?H:W,G=N<q?N<D?N:D:q<D?q:D,R=X>H?X>W?X:W:H>W?H:W,O=N>q?N>D?N:D:q>D?q:D,F=WQ(E,G,Q,$,Z),I=WQ(R,O,Q,$,Z),M=J.prevZ,B=J.nextZ;while(M&&M.z>=F&&B&&B.z<=I){if(M.x>=E&&M.x<=R&&M.y>=G&&M.y<=O&&M!==K&&M!==U&&F6(X,N,H,q,W,D,M.x,M.y)&&E8(M.prev,M,M.next)>=0)return!1;if(M=M.prevZ,B.x>=E&&B.x<=R&&B.y>=G&&B.y<=O&&B!==K&&B!==U&&F6(X,N,H,q,W,D,B.x,B.y)&&E8(B.prev,B,B.next)>=0)return!1;B=B.nextZ}while(M&&M.z>=F){if(M.x>=E&&M.x<=R&&M.y>=G&&M.y<=O&&M!==K&&M!==U&&F6(X,N,H,q,W,D,M.x,M.y)&&E8(M.prev,M,M.next)>=0)return!1;M=M.prevZ}while(B&&B.z<=I){if(B.x>=E&&B.x<=R&&B.y>=G&&B.y<=O&&B!==K&&B!==U&&F6(X,N,H,q,W,D,B.x,B.y)&&E8(B.prev,B,B.next)>=0)return!1;B=B.nextZ}return!0}function _U(J,Q,$){let Z=J;do{let K=Z.prev,Y=Z.next.next;if(!B7(K,Y)&&_K(K,Z,Z.next,Y)&&n6(K,Y)&&n6(Y,K))Q.push(K.i/$|0),Q.push(Z.i/$|0),Q.push(Y.i/$|0),i6(Z),i6(Z.next),Z=J=Y;Z=Z.next}while(Z!==J);return b9(Z)}function wU(J,Q,$,Z,K,Y){let U=J;do{let X=U.next.next;while(X!==U.prev){if(U.i!==X.i&&hU(U,X)){let H=wK(U,X);U=b9(U,U.next),H=b9(H,H.next),s6(U,Q,$,Z,K,Y,0),s6(H,Q,$,Z,K,Y,0);return}X=X.next}U=U.next}while(U!==J)}function PU(J,Q,$,Z){let K=[],Y,U,X,H,W;for(Y=0,U=Q.length;Y<U;Y++){if(X=Q[Y]*Z,H=Y<U-1?Q[Y+1]*Z:J.length,W=CK(J,X,H,Z,!1),W===W.next)W.steiner=!0;K.push(vU(W))}K.sort(AU);for(Y=0;Y<K.length;Y++)$=TU(K[Y],$);return $}function AU(J,Q){return J.x-Q.x}function TU(J,Q){let $=SU(J,Q);if(!$)return Q;let Z=wK($,J);return b9(Z,Z.next),b9($,$.next)}function SU(J,Q){let $=Q,Z=-1/0,K,Y=J.x,U=J.y;do{if(U<=$.y&&U>=$.next.y&&$.next.y!==$.y){let D=$.x+(U-$.y)*($.next.x-$.x)/($.next.y-$.y);if(D<=Y&&D>Z){if(Z=D,K=$.x<$.next.x?$:$.next,D===Y)return K}}$=$.next}while($!==Q);if(!K)return null;let X=K,H=K.x,W=K.y,N=1/0,q;$=K;do{if(Y>=$.x&&$.x>=H&&Y!==$.x&&F6(U<W?Y:Z,U,H,W,U<W?Z:Y,U,$.x,$.y)){if(q=Math.abs(U-$.y)/(Y-$.x),n6($,J)&&(q<N||q===N&&($.x>K.x||$.x===K.x&&jU(K,$))))K=$,N=q}$=$.next}while($!==X);return K}function jU(J,Q){return E8(J.prev,J,Q.prev)<0&&E8(Q.next,J,J.next)<0}function yU(J,Q,$,Z){let K=J;do{if(K.z===0)K.z=WQ(K.x,K.y,Q,$,Z);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==J);K.prevZ.nextZ=null,K.prevZ=null,fU(K)}function fU(J){let Q,$,Z,K,Y,U,X,H,W=1;do{$=J,J=null,Y=null,U=0;while($){U++,Z=$,X=0;for(Q=0;Q<W;Q++)if(X++,Z=Z.nextZ,!Z)break;H=W;while(X>0||H>0&&Z){if(X!==0&&(H===0||!Z||$.z<=Z.z))K=$,$=$.nextZ,X--;else K=Z,Z=Z.nextZ,H--;if(Y)Y.nextZ=K;else J=K;K.prevZ=Y,Y=K}$=Z}Y.nextZ=null,W*=2}while(U>1);return J}function WQ(J,Q,$,Z,K){return J=(J-$)*K|0,Q=(Q-Z)*K|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function vU(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function F6(J,Q,$,Z,K,Y,U,X){return(K-U)*(Q-X)>=(J-U)*(Y-X)&&(J-U)*(Z-X)>=($-U)*(Q-X)&&($-U)*(Y-X)>=(K-U)*(Z-X)}function hU(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!xU(J,Q)&&(n6(J,Q)&&n6(Q,J)&&bU(J,Q)&&(E8(J.prev,J,Q.prev)||E8(J,Q.prev,Q))||B7(J,Q)&&E8(J.prev,J,J.next)>0&&E8(Q.prev,Q,Q.next)>0)}function E8(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function B7(J,Q){return J.x===Q.x&&J.y===Q.y}function _K(J,Q,$,Z){let K=mJ(E8(J,Q,$)),Y=mJ(E8(J,Q,Z)),U=mJ(E8($,Z,J)),X=mJ(E8($,Z,Q));if(K!==Y&&U!==X)return!0;if(K===0&&pJ(J,$,Q))return!0;if(Y===0&&pJ(J,Z,Q))return!0;if(U===0&&pJ($,J,Z))return!0;if(X===0&&pJ($,Q,Z))return!0;return!1}function pJ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function mJ(J){return J>0?1:J<0?-1:0}function xU(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&_K($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function n6(J,Q){return E8(J.prev,J,J.next)<0?E8(J,Q,J.next)>=0&&E8(J,J.prev,Q)>=0:E8(J,Q,J.prev)<0||E8(J,J.next,Q)<0}function bU(J,Q){let $=J,Z=!1,K=(J.x+Q.x)/2,Y=(J.y+Q.y)/2;do{if($.y>Y!==$.next.y>Y&&$.next.y!==$.y&&K<($.next.x-$.x)*(Y-$.y)/($.next.y-$.y)+$.x)Z=!Z;$=$.next}while($!==J);return Z}function wK(J,Q){let $=new HQ(J.i,J.x,J.y),Z=new HQ(Q.i,Q.x,Q.y),K=J.next,Y=Q.prev;return J.next=Q,Q.prev=J,$.next=K,K.prev=$,Z.next=$,$.prev=Z,Y.next=Z,Z.prev=Y,Z}function qZ(J,Q,$,Z){let K=new HQ(J,Q,$);if(!Z)K.prev=K,K.next=K;else K.next=Z.next,K.prev=Z,Z.next.prev=K,Z.next=K;return K}function i6(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function HQ(J,Q,$){this.i=J,this.x=Q,this.y=$,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function gU(J,Q,$,Z){let K=0;for(let Y=Q,U=$-Z;Y<$;Y+=Z)K+=(J[U]-J[Y])*(J[Y+1]+J[U+1]),U=Y;return K}class O9{static area(J){let Q=J.length,$=0;for(let Z=Q-1,K=0;K<Q;Z=K++)$+=J[Z].x*J[K].y-J[K].x*J[Z].y;return $*0.5}static isClockWise(J){return O9.area(J)<0}static triangulateShape(J,Q){let $=[],Z=[],K=[];DZ(J),EZ($,J);let Y=J.length;Q.forEach(DZ);for(let X=0;X<Q.length;X++)Z.push(Y),Y+=Q[X].length,EZ($,Q[X]);let U=BU.triangulate($,Z);for(let X=0;X<U.length;X+=3)K.push(U.slice(X,X+3));return K}}function DZ(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function EZ(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class M9 extends B8{constructor(J=new J9([new W0(0.5,0.5),new W0(-0.5,0.5),new W0(-0.5,-0.5),new W0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,Z=[],K=[];for(let U=0,X=J.length;U<X;U++){let H=J[U];Y(H)}this.setAttribute("position",new Q8(Z,3)),this.setAttribute("uv",new Q8(K,2)),this.computeVertexNormals();function Y(U){let X=[],H=Q.curveSegments!==void 0?Q.curveSegments:12,W=Q.steps!==void 0?Q.steps:1,N=Q.depth!==void 0?Q.depth:1,q=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,D=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,E=Q.bevelSize!==void 0?Q.bevelSize:D-0.1,G=Q.bevelOffset!==void 0?Q.bevelOffset:0,R=Q.bevelSegments!==void 0?Q.bevelSegments:3,O=Q.extrudePath,F=Q.UVGenerator!==void 0?Q.UVGenerator:pU,I,M=!1,B,S,C,w;if(O)I=O.getSpacedPoints(W),M=!0,q=!1,B=O.computeFrenetFrames(W,!1),S=new P,C=new P,w=new P;if(!q)R=0,D=0,E=0,G=0;let f=U.extractPoints(H),V=f.shape,L=f.holes;if(!O9.isClockWise(V)){V=V.reverse();for(let o=0,K0=L.length;o<K0;o++){let _=L[o];if(O9.isClockWise(_))L[o]=_.reverse()}}let x=O9.triangulateShape(V,L),g=V;for(let o=0,K0=L.length;o<K0;o++){let _=L[o];V=V.concat(_)}function m(o,K0,_){if(!K0)console.error("THREE.ExtrudeGeometry: vec does not exist");return o.clone().addScaledVector(K0,_)}let s=V.length,d=x.length;function a(o,K0,_){let M0,$0,k0,J0=o.x-K0.x,j0=o.y-K0.y,O0=_.x-o.x,P0=_.y-o.y,A=J0*J0+j0*j0,k=J0*P0-j0*O0;if(Math.abs(k)>Number.EPSILON){let b=Math.sqrt(A),t=Math.sqrt(O0*O0+P0*P0),Q0=K0.x-j0/b,i=K0.y+J0/b,f0=_.x-P0/t,R0=_.y+O0/t,B0=((f0-Q0)*P0-(R0-i)*O0)/(J0*P0-j0*O0);M0=Q0+J0*B0-o.x,$0=i+j0*B0-o.y;let g0=M0*M0+$0*$0;if(g0<=2)return new W0(M0,$0);else k0=Math.sqrt(g0/2)}else{let b=!1;if(J0>Number.EPSILON){if(O0>Number.EPSILON)b=!0}else if(J0<-Number.EPSILON){if(O0<-Number.EPSILON)b=!0}else if(Math.sign(j0)===Math.sign(P0))b=!0;if(b)M0=-j0,$0=J0,k0=Math.sqrt(A);else M0=J0,$0=j0,k0=Math.sqrt(A/2)}return new W0(M0/k0,$0/k0)}let l=[];for(let o=0,K0=g.length,_=K0-1,M0=o+1;o<K0;o++,_++,M0++){if(_===K0)_=0;if(M0===K0)M0=0;l[o]=a(g[o],g[_],g[M0])}let Y0=[],U0,q0=l.concat();for(let o=0,K0=L.length;o<K0;o++){let _=L[o];U0=[];for(let M0=0,$0=_.length,k0=$0-1,J0=M0+1;M0<$0;M0++,k0++,J0++){if(k0===$0)k0=0;if(J0===$0)J0=0;U0[M0]=a(_[M0],_[k0],_[J0])}Y0.push(U0),q0=q0.concat(U0)}for(let o=0;o<R;o++){let K0=o/R,_=D*Math.cos(K0*Math.PI/2),M0=E*Math.sin(K0*Math.PI/2)+G;for(let $0=0,k0=g.length;$0<k0;$0++){let J0=m(g[$0],l[$0],M0);E0(J0.x,J0.y,-_)}for(let $0=0,k0=L.length;$0<k0;$0++){let J0=L[$0];U0=Y0[$0];for(let j0=0,O0=J0.length;j0<O0;j0++){let P0=m(J0[j0],U0[j0],M0);E0(P0.x,P0.y,-_)}}}let I0=E+G;for(let o=0;o<s;o++){let K0=q?m(V[o],q0[o],I0):V[o];if(!M)E0(K0.x,K0.y,0);else C.copy(B.normals[0]).multiplyScalar(K0.x),S.copy(B.binormals[0]).multiplyScalar(K0.y),w.copy(I[0]).add(C).add(S),E0(w.x,w.y,w.z)}for(let o=1;o<=W;o++)for(let K0=0;K0<s;K0++){let _=q?m(V[K0],q0[K0],I0):V[K0];if(!M)E0(_.x,_.y,N/W*o);else C.copy(B.normals[o]).multiplyScalar(_.x),S.copy(B.binormals[o]).multiplyScalar(_.y),w.copy(I[o]).add(C).add(S),E0(w.x,w.y,w.z)}for(let o=R-1;o>=0;o--){let K0=o/R,_=D*Math.cos(K0*Math.PI/2),M0=E*Math.sin(K0*Math.PI/2)+G;for(let $0=0,k0=g.length;$0<k0;$0++){let J0=m(g[$0],l[$0],M0);E0(J0.x,J0.y,N+_)}for(let $0=0,k0=L.length;$0<k0;$0++){let J0=L[$0];U0=Y0[$0];for(let j0=0,O0=J0.length;j0<O0;j0++){let P0=m(J0[j0],U0[j0],M0);if(!M)E0(P0.x,P0.y,N+_);else E0(P0.x,P0.y+I[W-1].y,I[W-1].x+_)}}}j(),n();function j(){let o=Z.length/3;if(q){let K0=0,_=s*K0;for(let M0=0;M0<d;M0++){let $0=x[M0];Z0($0[2]+_,$0[1]+_,$0[0]+_)}K0=W+R*2,_=s*K0;for(let M0=0;M0<d;M0++){let $0=x[M0];Z0($0[0]+_,$0[1]+_,$0[2]+_)}}else{for(let K0=0;K0<d;K0++){let _=x[K0];Z0(_[2],_[1],_[0])}for(let K0=0;K0<d;K0++){let _=x[K0];Z0(_[0]+s*W,_[1]+s*W,_[2]+s*W)}}$.addGroup(o,Z.length/3-o,0)}function n(){let o=Z.length/3,K0=0;H0(g,K0),K0+=g.length;for(let _=0,M0=L.length;_<M0;_++){let $0=L[_];H0($0,K0),K0+=$0.length}$.addGroup(o,Z.length/3-o,1)}function H0(o,K0){let _=o.length;while(--_>=0){let M0=_,$0=_-1;if($0<0)$0=o.length-1;for(let k0=0,J0=W+R*2;k0<J0;k0++){let j0=s*k0,O0=s*(k0+1),P0=K0+M0+j0,A=K0+$0+j0,k=K0+$0+O0,b=K0+M0+O0;F0(P0,A,k,b)}}}function E0(o,K0,_){X.push(o),X.push(K0),X.push(_)}function Z0(o,K0,_){y0(o),y0(K0),y0(_);let M0=Z.length/3,$0=F.generateTopUV($,Z,M0-3,M0-2,M0-1);S0($0[0]),S0($0[1]),S0($0[2])}function F0(o,K0,_,M0){y0(o),y0(K0),y0(M0),y0(K0),y0(_),y0(M0);let $0=Z.length/3,k0=F.generateSideWallUV($,Z,$0-6,$0-3,$0-2,$0-1);S0(k0[0]),S0(k0[1]),S0(k0[3]),S0(k0[1]),S0(k0[2]),S0(k0[3])}function y0(o){Z.push(X[o*3+0]),Z.push(X[o*3+1]),Z.push(X[o*3+2])}function S0(o){K.push(o.x),K.push(o.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return mU(Q,$,J)}static fromJSON(J,Q){let $=[];for(let K=0,Y=J.shapes.length;K<Y;K++){let U=Q[J.shapes[K]];$.push(U)}let Z=J.options.extrudePath;if(Z!==void 0)J.options.extrudePath=new lJ[Z.type]().fromJSON(Z);return new M9($,J.options)}}var pU={generateTopUV:function(J,Q,$,Z,K){let Y=Q[$*3],U=Q[$*3+1],X=Q[Z*3],H=Q[Z*3+1],W=Q[K*3],N=Q[K*3+1];return[new W0(Y,U),new W0(X,H),new W0(W,N)]},generateSideWallUV:function(J,Q,$,Z,K,Y){let U=Q[$*3],X=Q[$*3+1],H=Q[$*3+2],W=Q[Z*3],N=Q[Z*3+1],q=Q[Z*3+2],D=Q[K*3],E=Q[K*3+1],G=Q[K*3+2],R=Q[Y*3],O=Q[Y*3+1],F=Q[Y*3+2];if(Math.abs(X-N)<Math.abs(U-W))return[new W0(U,1-H),new W0(W,1-q),new W0(D,1-G),new W0(R,1-F)];else return[new W0(X,1-H),new W0(N,1-q),new W0(E,1-G),new W0(O,1-F)]}};function mU(J,Q,$){if($.shapes=[],Array.isArray(J))for(let Z=0,K=J.length;Z<K;Z++){let Y=J[Z];$.shapes.push(Y.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class S8 extends B8{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,Y=Q/2,U=Math.floor($),X=Math.floor(Z),H=U+1,W=X+1,N=J/U,q=Q/X,D=[],E=[],G=[],R=[];for(let O=0;O<W;O++){let F=O*q-Y;for(let I=0;I<H;I++){let M=I*N-K;E.push(M,-F,0),G.push(0,0,1),R.push(I/U),R.push(1-O/X)}}for(let O=0;O<X;O++)for(let F=0;F<U;F++){let I=F+H*O,M=F+H*(O+1),B=F+1+H*(O+1),S=F+1+H*O;D.push(I,M,S),D.push(M,B,S)}this.setIndex(D),this.setAttribute("position",new Q8(E,3)),this.setAttribute("normal",new Q8(G,3)),this.setAttribute("uv",new Q8(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new S8(J.width,J.height,J.widthSegments,J.heightSegments)}}class NJ extends B8{constructor(J=new J9([new W0(0,0.5),new W0(-0.5,-0.5),new W0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],Z=[],K=[],Y=[],U=0,X=0;if(Array.isArray(J)===!1)H(J);else for(let W=0;W<J.length;W++)H(J[W]),this.addGroup(U,X,W),U+=X,X=0;this.setIndex($),this.setAttribute("position",new Q8(Z,3)),this.setAttribute("normal",new Q8(K,3)),this.setAttribute("uv",new Q8(Y,2));function H(W){let N=Z.length/3,q=W.extractPoints(Q),D=q.shape,E=q.holes;if(O9.isClockWise(D)===!1)D=D.reverse();for(let R=0,O=E.length;R<O;R++){let F=E[R];if(O9.isClockWise(F)===!0)E[R]=F.reverse()}let G=O9.triangulateShape(D,E);for(let R=0,O=E.length;R<O;R++){let F=E[R];D=D.concat(F)}for(let R=0,O=D.length;R<O;R++){let F=D[R];Z.push(F.x,F.y,0),K.push(0,0,1),Y.push(F.x,F.y)}for(let R=0,O=G.length;R<O;R++){let F=G[R],I=F[0]+N,M=F[1]+N,B=F[2]+N;$.push(I,M,B),X+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return dU(Q,J)}static fromJSON(J,Q){let $=[];for(let Z=0,K=J.shapes.length;Z<K;Z++){let Y=Q[J.shapes[Z]];$.push(Y)}return new NJ($,J.curveSegments)}}function dU(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,Z=J.length;$<Z;$++){let K=J[$];Q.shapes.push(K.uuid)}else Q.shapes.push(J.uuid);return Q}class n9 extends B8{constructor(J=1,Q=0.4,$=12,Z=48,K=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:K},$=Math.floor($),Z=Math.floor(Z);let Y=[],U=[],X=[],H=[],W=new P,N=new P,q=new P;for(let D=0;D<=$;D++)for(let E=0;E<=Z;E++){let G=E/Z*K,R=D/$*Math.PI*2;N.x=(J+Q*Math.cos(R))*Math.cos(G),N.y=(J+Q*Math.cos(R))*Math.sin(G),N.z=Q*Math.sin(R),U.push(N.x,N.y,N.z),W.x=J*Math.cos(G),W.y=J*Math.sin(G),q.subVectors(N,W).normalize(),X.push(q.x,q.y,q.z),H.push(E/Z),H.push(D/$)}for(let D=1;D<=$;D++)for(let E=1;E<=Z;E++){let G=(Z+1)*D+E-1,R=(Z+1)*(D-1)+E-1,O=(Z+1)*(D-1)+E,F=(Z+1)*D+E;Y.push(G,R,F),Y.push(R,O,F)}this.setIndex(Y),this.setAttribute("position",new Q8(U,3)),this.setAttribute("normal",new Q8(X,3)),this.setAttribute("uv",new Q8(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new n9(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class P6 extends B8{constructor(J=new L7(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),Q=64,$=1,Z=8,K=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:Z,closed:K};let Y=J.computeFrenetFrames(Q,K);this.tangents=Y.tangents,this.normals=Y.normals,this.binormals=Y.binormals;let U=new P,X=new P,H=new W0,W=new P,N=[],q=[],D=[],E=[];G(),this.setIndex(E),this.setAttribute("position",new Q8(N,3)),this.setAttribute("normal",new Q8(q,3)),this.setAttribute("uv",new Q8(D,2));function G(){for(let I=0;I<Q;I++)R(I);R(K===!1?Q:0),F(),O()}function R(I){W=J.getPointAt(I/Q,W);let M=Y.normals[I],B=Y.binormals[I];for(let S=0;S<=Z;S++){let C=S/Z*Math.PI*2,w=Math.sin(C),f=-Math.cos(C);X.x=f*M.x+w*B.x,X.y=f*M.y+w*B.y,X.z=f*M.z+w*B.z,X.normalize(),q.push(X.x,X.y,X.z),U.x=W.x+$*X.x,U.y=W.y+$*X.y,U.z=W.z+$*X.z,N.push(U.x,U.y,U.z)}}function O(){for(let I=1;I<=Q;I++)for(let M=1;M<=Z;M++){let B=(Z+1)*(I-1)+(M-1),S=(Z+1)*I+(M-1),C=(Z+1)*I+M,w=(Z+1)*(I-1)+M;E.push(B,S,w),E.push(S,C,w)}}function F(){for(let I=0;I<=Q;I++)for(let M=0;M<=Z;M++)H.x=I/Q,H.y=M/Z,D.push(H.x,H.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new P6(new lJ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class e0 extends c9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new i0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new i0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new t8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class N$ extends c9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class q$ extends c9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function dJ(J,Q,$){if(!J||!$&&J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function lU(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class A6{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let Y;Q:{Z:if(!(J<Z)){for(let U=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===U)break;if(K=Z,Z=Q[++$],J<Z)break J}Y=Q.length;break Q}if(!(J>=K)){let U=Q[1];if(J<U)$=2,K=U;for(let X=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===X)break;if(Z=K,K=Q[--$-1],J>=K)break J}Y=$,$=0;break Q}break $}while($<Y){let U=$+Y>>>1;if(J<Q[U])Y=U;else $=U+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let Y=0;Y!==Z;++Y)Q[Y]=$[K+Y];return Q}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class D$ extends A6{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,Y=J+1,U=Z[K],X=Z[Y];if(U===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,U=2*Q-$;break;case 2402:K=Z.length-2,U=Q+Z[K]-Z[K+1];break;default:K=J,U=$}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:Y=J,X=2*$-Q;break;case 2402:Y=1,X=$+Z[1]-Z[0];break;default:Y=J-1,X=Q}let H=($-Q)*0.5,W=this.valueSize;this._weightPrev=H/(Q-U),this._weightNext=H/(X-$),this._offsetPrev=K*W,this._offsetNext=Y*W}interpolate_(J,Q,$,Z){let K=this.resultBuffer,Y=this.sampleValues,U=this.valueSize,X=J*U,H=X-U,W=this._offsetPrev,N=this._offsetNext,q=this._weightPrev,D=this._weightNext,E=($-Q)/(Z-Q),G=E*E,R=G*E,O=-q*R+2*q*G-q*E,F=(1+q)*R+(-1.5-2*q)*G+(-0.5+q)*E+1,I=(-1-D)*R+(1.5+D)*G+0.5*E,M=D*R-D*G;for(let B=0;B!==U;++B)K[B]=O*Y[W+B]+F*Y[H+B]+I*Y[X+B]+M*Y[N+B];return K}}class E$ extends A6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,Y=this.sampleValues,U=this.valueSize,X=J*U,H=X-U,W=($-Q)/(Z-Q),N=1-W;for(let q=0;q!==U;++q)K[q]=Y[H+q]*N+Y[X+q]*W;return K}}class O$ extends A6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class Q9{constructor(J,Q,$,Z){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=dJ(Q,this.TimeBufferType),this.values=dJ($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:dJ(J.times,Array),values:dJ(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new O$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new E$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new D$(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return console.warn("THREE.KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,Y=Z-1;while(K!==Z&&$[K]<J)++K;while(Y!==-1&&$[Y]>Q)--Y;if(++Y,K!==0||Y!==Z){if(K>=Y)Y=Math.max(Y,1),K=Y-1;let U=this.getValueSize();this.times=$.slice(K,Y),this.values=this.values.slice(K*U,Y*U)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let Y=null;for(let U=0;U!==K;U++){let X=$[U];if(typeof X==="number"&&isNaN(X)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,U,X),J=!1;break}if(Y!==null&&Y>X){console.error("THREE.KeyframeTrack: Out of order keys.",this,U,X,Y),J=!1;break}Y=X}if(Z!==void 0){if(lU(Z))for(let U=0,X=Z.length;U!==X;++U){let H=Z[U];if(isNaN(H)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,U,H),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,Y=1;for(let U=1;U<K;++U){let X=!1,H=J[U],W=J[U+1];if(H!==W&&(U!==1||H!==J[0]))if(!Z){let N=U*$,q=N-$,D=N+$;for(let E=0;E!==$;++E){let G=Q[N+E];if(G!==Q[q+E]||G!==Q[D+E]){X=!0;break}}}else X=!0;if(X){if(U!==Y){J[Y]=J[U];let N=U*$,q=Y*$;for(let D=0;D!==$;++D)Q[q+D]=Q[N+D]}++Y}}if(K>0){J[Y]=J[K];for(let U=K*$,X=Y*$,H=0;H!==$;++H)Q[X+H]=Q[U+H];++Y}if(Y!==J.length)this.times=J.slice(0,Y),this.values=Q.slice(0,Y*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);return Z.createInterpolant=this.createInterpolant,Z}}Q9.prototype.TimeBufferType=Float32Array;Q9.prototype.ValueBufferType=Float32Array;Q9.prototype.DefaultInterpolation=2301;class i9 extends Q9{constructor(J,Q,$){super(J,Q,$)}}i9.prototype.ValueTypeName="bool";i9.prototype.ValueBufferType=Array;i9.prototype.DefaultInterpolation=2300;i9.prototype.InterpolantFactoryMethodLinear=void 0;i9.prototype.InterpolantFactoryMethodSmooth=void 0;class F$ extends Q9{}F$.prototype.ValueTypeName="color";class G$ extends Q9{}G$.prototype.ValueTypeName="number";class R$ extends A6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,Y=this.sampleValues,U=this.valueSize,X=($-Q)/(Z-Q),H=J*U;for(let W=H+U;H!==W;H+=4)e8.slerpFlat(K,0,Y,H-U,Y,H,X);return K}}class I7 extends Q9{InterpolantFactoryMethodLinear(J){return new R$(this.times,this.values,this.getValueSize(),J)}}I7.prototype.ValueTypeName="quaternion";I7.prototype.InterpolantFactoryMethodSmooth=void 0;class o9 extends Q9{constructor(J,Q,$){super(J,Q,$)}}o9.prototype.ValueTypeName="string";o9.prototype.ValueBufferType=Array;o9.prototype.DefaultInterpolation=2300;o9.prototype.InterpolantFactoryMethodLinear=void 0;o9.prototype.InterpolantFactoryMethodSmooth=void 0;class M$ extends Q9{}M$.prototype.ValueTypeName="vector";class V${constructor(J,Q,$){let Z=this,K=!1,Y=0,U=0,X=void 0,H=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this.itemStart=function(W){if(U++,K===!1){if(Z.onStart!==void 0)Z.onStart(W,Y,U)}K=!0},this.itemEnd=function(W){if(Y++,Z.onProgress!==void 0)Z.onProgress(W,Y,U);if(Y===U){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(W){if(Z.onError!==void 0)Z.onError(W)},this.resolveURL=function(W){if(X)return X(W);return W},this.setURLModifier=function(W){return X=W,this},this.addHandler=function(W,N){return H.push(W,N),this},this.removeHandler=function(W){let N=H.indexOf(W);if(N!==-1)H.splice(N,2);return this},this.getHandler=function(W){for(let N=0,q=H.length;N<q;N+=2){let D=H[N],E=H[N+1];if(D.global)D.lastIndex=0;if(D.test(W))return E}return null}}}var PK=new V$;class k${constructor(J){this.manager=J!==void 0?J:PK,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}k$.DEFAULT_MATERIAL_NAME="__DEFAULT";class T6 extends M8{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new i0(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class C7 extends T6{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(M8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new i0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var UQ=new N8,OZ=new P,FZ=new P;class _7{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W0(512,512),this.map=null,this.mapPass=null,this.matrix=new N8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new XJ,this._frameExtents=new W0(1,1),this._viewportCount=1,this._viewports=[new X8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,$=this.matrix;OZ.setFromMatrixPosition(J.matrixWorld),Q.position.copy(OZ),FZ.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(FZ),Q.updateMatrixWorld(),UQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(UQ),$.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),$.multiply(UQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class AK extends _7{constructor(){super(new _8(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(J){let Q=this.camera,$=x9*2*J.angle*this.focus,Z=this.mapSize.width/this.mapSize.height,K=J.distance||Q.far;if($!==Q.fov||Z!==Q.aspect||K!==Q.far)Q.fov=$,Q.aspect=Z,Q.far=K,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class qJ extends T6{constructor(J,Q,$=0,Z=Math.PI/3,K=0,Y=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(M8.DEFAULT_UP),this.updateMatrix(),this.target=new M8,this.distance=$,this.angle=Z,this.penumbra=K,this.decay=Y,this.map=null,this.shadow=new AK}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var GZ=new N8,p6=new P,XQ=new P;class TK extends _7{constructor(){super(new _8(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new W0(4,2),this._viewportCount=6,this._viewports=[new X8(2,1,1,1),new X8(0,1,1,1),new X8(3,1,1,1),new X8(1,1,1,1),new X8(3,0,1,1),new X8(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(J,Q=0){let $=this.camera,Z=this.matrix,K=J.distance||$.far;if(K!==$.far)$.far=K,$.updateProjectionMatrix();p6.setFromMatrixPosition(J.matrixWorld),$.position.copy(p6),XQ.copy($.position),XQ.add(this._cubeDirections[Q]),$.up.copy(this._cubeUps[Q]),$.lookAt(XQ),$.updateMatrixWorld(),Z.makeTranslation(-p6.x,-p6.y,-p6.z),GZ.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(GZ)}}class a9 extends T6{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new TK}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class w7 extends O7{constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,Y=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=Y,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,Y){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,Y=$+J,U=Z+Q,X=Z-Q;if(this.view!==null&&this.view.enabled){let H=(this.right-this.left)/this.view.fullWidth/this.zoom,W=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=H*this.view.offsetX,Y=K+H*this.view.width,U-=W*this.view.offsetY,X=U-W*this.view.height}this.projectionMatrix.makeOrthographic(K,Y,U,X,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class SK extends _7{constructor(){super(new w7(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class DJ extends T6{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(M8.DEFAULT_UP),this.updateMatrix(),this.target=new M8,this.shadow=new SK}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class L$ extends _8{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}var z$="\\[\\]\\.:\\/",uU=new RegExp("["+z$+"]","g"),B$="[^"+z$+"]",cU="[^"+z$.replace("\\.","")+"]",sU=/((?:WC+[\/:])*)/.source.replace("WC",B$),nU=/(WCOD+)?/.source.replace("WCOD",cU),iU=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",B$),oU=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",B$),aU=new RegExp("^"+sU+nU+iU+oU+"$"),rU=["material","materials","bones","map"];class jK{constructor(J,Q,$){let Z=$||U8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class U8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||U8.parseTrackName(Q),this.node=U8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new U8(J,Q,$);else return new U8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(uU,"")}static parseTrackName(J){let Q=aU.exec(J);if(Q===null)throw new Error("PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(rU.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let Y=0;Y<K.length;Y++){let U=K[Y];if(U.name===Q||U.uuid===Q)return U;let X=$(U.children);if(X)return X}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=U8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if($){let H=Q.objectIndex;switch($){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let W=0;W<J.length;W++)if(J[W].name===H){H=W;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(H!==void 0){if(J[H]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[H]}}let Y=J[Z];if(Y===void 0){let H=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+H+"."+Z+" but it wasn't found.",J);return}let U=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)U=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)U=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}X=this.BindingType.ArrayElement,this.resolvedProperty=Y,this.propertyIndex=K}else if(Y.fromArray!==void 0&&Y.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=Y;else if(Array.isArray(Y))X=this.BindingType.EntireArray,this.resolvedProperty=Y;else this.propertyName=Z;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][U]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}U8.Composite=jK;U8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};U8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};U8.prototype.GetterByBindingType=[U8.prototype._getValue_direct,U8.prototype._getValue_array,U8.prototype._getValue_arrayElement,U8.prototype._getValue_toArray];U8.prototype.SetterByBindingTypeAndVersioning=[[U8.prototype._setValue_direct,U8.prototype._setValue_direct_setNeedsUpdate,U8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[U8.prototype._setValue_array,U8.prototype._setValue_array_setNeedsUpdate,U8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[U8.prototype._setValue_arrayElement,U8.prototype._setValue_arrayElement_setNeedsUpdate,U8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[U8.prototype._setValue_fromArray,U8.prototype._setValue_fromArray_setNeedsUpdate,U8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var YN=new Float32Array(1);class EJ{constructor(J=1,Q=0,$=0){return this.radius=J,this.phi=Q,this.theta=$,this}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=u0(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(u0(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class P7 extends G9{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function I$(J,Q,$,Z){let K=tU(Z);switch($){case 1021:return J*Q;case 1024:return J*Q;case 1025:return J*Q*2;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function tU(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));if(typeof window!=="undefined")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="172";function $Y(){let J=null,Q=!1,$=null,Z=null;function K(Y,U){$(Y,U),Z=J.requestAnimationFrame(K)}return{start:function(){if(Q===!0)return;if($===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){J.cancelAnimationFrame(Z),Q=!1},setAnimationLoop:function(Y){$=Y},setContext:function(Y){J=Y}}}function YX(J){let Q=new WeakMap;function $(X,H){let{array:W,usage:N}=X,q=W.byteLength,D=J.createBuffer();J.bindBuffer(H,D),J.bufferData(H,W,N),X.onUploadCallback();let E;if(W instanceof Float32Array)E=J.FLOAT;else if(W instanceof Uint16Array)if(X.isFloat16BufferAttribute)E=J.HALF_FLOAT;else E=J.UNSIGNED_SHORT;else if(W instanceof Int16Array)E=J.SHORT;else if(W instanceof Uint32Array)E=J.UNSIGNED_INT;else if(W instanceof Int32Array)E=J.INT;else if(W instanceof Int8Array)E=J.BYTE;else if(W instanceof Uint8Array)E=J.UNSIGNED_BYTE;else if(W instanceof Uint8ClampedArray)E=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+W);return{buffer:D,type:E,bytesPerElement:W.BYTES_PER_ELEMENT,version:X.version,size:q}}function Z(X,H,W){let{array:N,updateRanges:q}=H;if(J.bindBuffer(W,X),q.length===0)J.bufferSubData(W,0,N);else{q.sort((E,G)=>E.start-G.start);let D=0;for(let E=1;E<q.length;E++){let G=q[D],R=q[E];if(R.start<=G.start+G.count+1)G.count=Math.max(G.count,R.start+R.count-G.start);else++D,q[D]=R}q.length=D+1;for(let E=0,G=q.length;E<G;E++){let R=q[E];J.bufferSubData(W,R.start*N.BYTES_PER_ELEMENT,N,R.start,R.count)}H.clearUpdateRanges()}H.onUploadCallback()}function K(X){if(X.isInterleavedBufferAttribute)X=X.data;return Q.get(X)}function Y(X){if(X.isInterleavedBufferAttribute)X=X.data;let H=Q.get(X);if(H)J.deleteBuffer(H.buffer),Q.delete(X)}function U(X,H){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let N=Q.get(X);if(!N||N.version<X.version)Q.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let W=Q.get(X);if(W===void 0)Q.set(X,$(X,H));else if(W.version<X.version){if(W.size!==X.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(W.buffer,X,H),W.version=X.version}}return{get:K,remove:Y,update:U}}var UX=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,XX=`#ifdef USE_ALPHAHASH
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
#endif`,WX=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,HX=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,NX=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qX=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,DX=`#ifdef USE_AOMAP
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
#endif`,EX=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,OX=`#ifdef USE_BATCHING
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
#endif`,FX=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,GX=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,RX=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,MX=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,VX=`#ifdef USE_IRIDESCENCE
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
#endif`,kX=`#ifdef USE_BUMPMAP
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
#endif`,LX=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,BX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,IX=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,CX=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_X=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,PX=`#if defined( USE_COLOR_ALPHA )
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
#endif`,AX=`#define PI 3.141592653589793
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
} // validated`,TX=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,SX=`vec3 transformedNormal = objectNormal;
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
#endif`,jX=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yX=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fX=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vX=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hX="gl_FragColor = linearToOutputTexel( gl_FragColor );",xX=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bX=`#ifdef USE_ENVMAP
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
#endif`,gX=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pX=`#ifdef USE_ENVMAP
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
#endif`,mX=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dX=`#ifdef USE_ENVMAP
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
#endif`,lX=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uX=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cX=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sX=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nX=`#ifdef USE_GRADIENTMAP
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
}`,iX=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,oX=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,aX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rX=`uniform bool receiveShadow;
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
#endif`,tX=`#ifdef USE_ENVMAP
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
#endif`,eX=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,JW=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,QW=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$W=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ZW=`PhysicalMaterial material;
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
#endif`,KW=`struct PhysicalMaterial {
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
}`,YW=`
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
#endif`,UW=`#if defined( RE_IndirectDiffuse )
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
#endif`,XW=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,WW=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,HW=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NW=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qW=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DW=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,EW=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,OW=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,FW=`#if defined( USE_POINTS_UV )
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
#endif`,GW=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,RW=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,MW=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,VW=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kW=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LW=`#ifdef USE_MORPHTARGETS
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
#endif`,zW=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,BW=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,IW=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,CW=`#ifndef FLAT_SHADED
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
#endif`,wW=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,PW=`#ifdef USE_NORMALMAP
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
#endif`,AW=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,TW=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SW=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jW=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yW=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fW=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vW=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hW=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xW=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bW=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gW=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pW=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mW=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dW=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lW=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uW=`float getShadowMask() {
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
}`,cW=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sW=`#ifdef USE_SKINNING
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
#endif`,nW=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iW=`#ifdef USE_SKINNING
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
#endif`,oW=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aW=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rW=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tW=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eW=`#ifdef USE_TRANSMISSION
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
#endif`,JH=`#ifdef USE_TRANSMISSION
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
#endif`,QH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$H=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KH=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,YH=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,UH=`uniform sampler2D t2D;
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
}`,XH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WH=`#ifdef ENVMAP_TYPE_CUBE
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
}`,HH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NH=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qH=`#include <common>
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
}`,DH=`#if DEPTH_PACKING == 3200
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
}`,EH=`#define DISTANCE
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
}`,OH=`#define DISTANCE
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
}`,FH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GH=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RH=`uniform float scale;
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
}`,MH=`uniform vec3 diffuse;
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
}`,VH=`#include <common>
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
}`,kH=`uniform vec3 diffuse;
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
}`,LH=`#define LAMBERT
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
}`,zH=`#define LAMBERT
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
}`,BH=`#define MATCAP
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
}`,IH=`#define MATCAP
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
}`,CH=`#define NORMAL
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
}`,_H=`#define NORMAL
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
}`,wH=`#define PHONG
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
}`,PH=`#define PHONG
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
}`,AH=`#define STANDARD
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
}`,TH=`#define STANDARD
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
}`,SH=`#define TOON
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
}`,jH=`#define TOON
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
}`,yH=`uniform float size;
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
}`,fH=`uniform vec3 diffuse;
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
}`,vH=`#include <common>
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
}`,hH=`uniform vec3 color;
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
}`,xH=`uniform float rotation;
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
}`,bH=`uniform vec3 diffuse;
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
}`,c0={alphahash_fragment:UX,alphahash_pars_fragment:XX,alphamap_fragment:WX,alphamap_pars_fragment:HX,alphatest_fragment:NX,alphatest_pars_fragment:qX,aomap_fragment:DX,aomap_pars_fragment:EX,batching_pars_vertex:OX,batching_vertex:FX,begin_vertex:GX,beginnormal_vertex:RX,bsdfs:MX,iridescence_fragment:VX,bumpmap_pars_fragment:kX,clipping_planes_fragment:LX,clipping_planes_pars_fragment:zX,clipping_planes_pars_vertex:BX,clipping_planes_vertex:IX,color_fragment:CX,color_pars_fragment:_X,color_pars_vertex:wX,color_vertex:PX,common:AX,cube_uv_reflection_fragment:TX,defaultnormal_vertex:SX,displacementmap_pars_vertex:jX,displacementmap_vertex:yX,emissivemap_fragment:fX,emissivemap_pars_fragment:vX,colorspace_fragment:hX,colorspace_pars_fragment:xX,envmap_fragment:bX,envmap_common_pars_fragment:gX,envmap_pars_fragment:pX,envmap_pars_vertex:mX,envmap_physical_pars_fragment:tX,envmap_vertex:dX,fog_vertex:lX,fog_pars_vertex:uX,fog_fragment:cX,fog_pars_fragment:sX,gradientmap_pars_fragment:nX,lightmap_pars_fragment:iX,lights_lambert_fragment:oX,lights_lambert_pars_fragment:aX,lights_pars_begin:rX,lights_toon_fragment:eX,lights_toon_pars_fragment:JW,lights_phong_fragment:QW,lights_phong_pars_fragment:$W,lights_physical_fragment:ZW,lights_physical_pars_fragment:KW,lights_fragment_begin:YW,lights_fragment_maps:UW,lights_fragment_end:XW,logdepthbuf_fragment:WW,logdepthbuf_pars_fragment:HW,logdepthbuf_pars_vertex:NW,logdepthbuf_vertex:qW,map_fragment:DW,map_pars_fragment:EW,map_particle_fragment:OW,map_particle_pars_fragment:FW,metalnessmap_fragment:GW,metalnessmap_pars_fragment:RW,morphinstance_vertex:MW,morphcolor_vertex:VW,morphnormal_vertex:kW,morphtarget_pars_vertex:LW,morphtarget_vertex:zW,normal_fragment_begin:BW,normal_fragment_maps:IW,normal_pars_fragment:CW,normal_pars_vertex:_W,normal_vertex:wW,normalmap_pars_fragment:PW,clearcoat_normal_fragment_begin:AW,clearcoat_normal_fragment_maps:TW,clearcoat_pars_fragment:SW,iridescence_pars_fragment:jW,opaque_fragment:yW,packing:fW,premultiplied_alpha_fragment:vW,project_vertex:hW,dithering_fragment:xW,dithering_pars_fragment:bW,roughnessmap_fragment:gW,roughnessmap_pars_fragment:pW,shadowmap_pars_fragment:mW,shadowmap_pars_vertex:dW,shadowmap_vertex:lW,shadowmask_pars_fragment:uW,skinbase_vertex:cW,skinning_pars_vertex:sW,skinning_vertex:nW,skinnormal_vertex:iW,specularmap_fragment:oW,specularmap_pars_fragment:aW,tonemapping_fragment:rW,tonemapping_pars_fragment:tW,transmission_fragment:eW,transmission_pars_fragment:JH,uv_pars_fragment:QH,uv_pars_vertex:$H,uv_vertex:ZH,worldpos_vertex:KH,background_vert:YH,background_frag:UH,backgroundCube_vert:XH,backgroundCube_frag:WH,cube_vert:HH,cube_frag:NH,depth_vert:qH,depth_frag:DH,distanceRGBA_vert:EH,distanceRGBA_frag:OH,equirect_vert:FH,equirect_frag:GH,linedashed_vert:RH,linedashed_frag:MH,meshbasic_vert:VH,meshbasic_frag:kH,meshlambert_vert:LH,meshlambert_frag:zH,meshmatcap_vert:BH,meshmatcap_frag:IH,meshnormal_vert:CH,meshnormal_frag:_H,meshphong_vert:wH,meshphong_frag:PH,meshphysical_vert:AH,meshphysical_frag:TH,meshtoon_vert:SH,meshtoon_frag:jH,points_vert:yH,points_frag:fH,shadow_vert:vH,shadow_frag:hH,sprite_vert:xH,sprite_frag:bH},G0={common:{diffuse:{value:new i0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new m0},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new m0}},envmap:{envMap:{value:null},envMapRotation:{value:new m0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new m0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new m0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new m0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new m0},normalScale:{value:new W0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new m0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new m0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new m0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new m0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new i0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new i0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0},uvTransform:{value:new m0}},sprite:{diffuse:{value:new i0(16777215)},opacity:{value:1},center:{value:new W0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new m0},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0}}},U9={basic:{uniforms:T8([G0.common,G0.specularmap,G0.envmap,G0.aomap,G0.lightmap,G0.fog]),vertexShader:c0.meshbasic_vert,fragmentShader:c0.meshbasic_frag},lambert:{uniforms:T8([G0.common,G0.specularmap,G0.envmap,G0.aomap,G0.lightmap,G0.emissivemap,G0.bumpmap,G0.normalmap,G0.displacementmap,G0.fog,G0.lights,{emissive:{value:new i0(0)}}]),vertexShader:c0.meshlambert_vert,fragmentShader:c0.meshlambert_frag},phong:{uniforms:T8([G0.common,G0.specularmap,G0.envmap,G0.aomap,G0.lightmap,G0.emissivemap,G0.bumpmap,G0.normalmap,G0.displacementmap,G0.fog,G0.lights,{emissive:{value:new i0(0)},specular:{value:new i0(1118481)},shininess:{value:30}}]),vertexShader:c0.meshphong_vert,fragmentShader:c0.meshphong_frag},standard:{uniforms:T8([G0.common,G0.envmap,G0.aomap,G0.lightmap,G0.emissivemap,G0.bumpmap,G0.normalmap,G0.displacementmap,G0.roughnessmap,G0.metalnessmap,G0.fog,G0.lights,{emissive:{value:new i0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag},toon:{uniforms:T8([G0.common,G0.aomap,G0.lightmap,G0.emissivemap,G0.bumpmap,G0.normalmap,G0.displacementmap,G0.gradientmap,G0.fog,G0.lights,{emissive:{value:new i0(0)}}]),vertexShader:c0.meshtoon_vert,fragmentShader:c0.meshtoon_frag},matcap:{uniforms:T8([G0.common,G0.bumpmap,G0.normalmap,G0.displacementmap,G0.fog,{matcap:{value:null}}]),vertexShader:c0.meshmatcap_vert,fragmentShader:c0.meshmatcap_frag},points:{uniforms:T8([G0.points,G0.fog]),vertexShader:c0.points_vert,fragmentShader:c0.points_frag},dashed:{uniforms:T8([G0.common,G0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:c0.linedashed_vert,fragmentShader:c0.linedashed_frag},depth:{uniforms:T8([G0.common,G0.displacementmap]),vertexShader:c0.depth_vert,fragmentShader:c0.depth_frag},normal:{uniforms:T8([G0.common,G0.bumpmap,G0.normalmap,G0.displacementmap,{opacity:{value:1}}]),vertexShader:c0.meshnormal_vert,fragmentShader:c0.meshnormal_frag},sprite:{uniforms:T8([G0.sprite,G0.fog]),vertexShader:c0.sprite_vert,fragmentShader:c0.sprite_frag},background:{uniforms:{uvTransform:{value:new m0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:c0.background_vert,fragmentShader:c0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new m0}},vertexShader:c0.backgroundCube_vert,fragmentShader:c0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:c0.cube_vert,fragmentShader:c0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:c0.equirect_vert,fragmentShader:c0.equirect_frag},distanceRGBA:{uniforms:T8([G0.common,G0.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:c0.distanceRGBA_vert,fragmentShader:c0.distanceRGBA_frag},shadow:{uniforms:T8([G0.lights,G0.fog,{color:{value:new i0(0)},opacity:{value:1}}]),vertexShader:c0.shadow_vert,fragmentShader:c0.shadow_frag}};U9.physical={uniforms:T8([U9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new m0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new m0},clearcoatNormalScale:{value:new W0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new m0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new m0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new m0},sheen:{value:0},sheenColor:{value:new i0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new m0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new m0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new m0},transmissionSamplerSize:{value:new W0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new m0},attenuationDistance:{value:0},attenuationColor:{value:new i0(0)},specularColor:{value:new i0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new m0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new m0},anisotropyVector:{value:new W0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new m0}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag};var A7={r:0,b:0,g:0},r9=new t8,gH=new N8;function pH(J,Q,$,Z,K,Y,U){let X=new i0(0),H=Y===!0?0:1,W,N,q=null,D=0,E=null;function G(M){let B=M.isScene===!0?M.background:null;if(B&&B.isTexture)B=(M.backgroundBlurriness>0?$:Q).get(B);return B}function R(M){let B=!1,S=G(M);if(S===null)F(X,H);else if(S&&S.isColor)F(S,1),B=!0;let C=J.xr.getEnvironmentBlendMode();if(C==="additive")Z.buffers.color.setClear(0,0,0,1,U);else if(C==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,U);if(J.autoClear||B)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function O(M,B){let S=G(B);if(S&&(S.isCubeTexture||S.mapping===r6)){if(N===void 0)N=new c(new w0(1,1,1),new Y9({name:"BackgroundCubeMaterial",uniforms:s9(U9.backgroundCube.uniforms),vertexShader:U9.backgroundCube.vertexShader,fragmentShader:U9.backgroundCube.fragmentShader,side:f8,depthTest:!1,depthWrite:!1,fog:!1})),N.geometry.deleteAttribute("normal"),N.geometry.deleteAttribute("uv"),N.onBeforeRender=function(C,w,f){this.matrixWorld.copyPosition(f.matrixWorld)},Object.defineProperty(N.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(N);if(r9.copy(B.backgroundRotation),r9.x*=-1,r9.y*=-1,r9.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1)r9.y*=-1,r9.z*=-1;if(N.material.uniforms.envMap.value=S,N.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,N.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,N.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,N.material.uniforms.backgroundRotation.value.setFromMatrix4(gH.makeRotationFromEuler(r9)),N.material.toneMapped=t0.getTransfer(S.colorSpace)!==H8,q!==S||D!==S.version||E!==J.toneMapping)N.material.needsUpdate=!0,q=S,D=S.version,E=J.toneMapping;N.layers.enableAll(),M.unshift(N,N.geometry,N.material,0,0,null)}else if(S&&S.isTexture){if(W===void 0)W=new c(new S8(2,2),new Y9({name:"BackgroundMaterial",uniforms:s9(U9.background.uniforms),vertexShader:U9.background.vertexShader,fragmentShader:U9.background.fragmentShader,side:R6,depthTest:!1,depthWrite:!1,fog:!1})),W.geometry.deleteAttribute("normal"),Object.defineProperty(W.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(W);if(W.material.uniforms.t2D.value=S,W.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,W.material.toneMapped=t0.getTransfer(S.colorSpace)!==H8,S.matrixAutoUpdate===!0)S.updateMatrix();if(W.material.uniforms.uvTransform.value.copy(S.matrix),q!==S||D!==S.version||E!==J.toneMapping)W.material.needsUpdate=!0,q=S,D=S.version,E=J.toneMapping;W.layers.enableAll(),M.unshift(W,W.geometry,W.material,0,0,null)}}function F(M,B){M.getRGB(A7,$$(J)),Z.buffers.color.setClear(A7.r,A7.g,A7.b,B,U)}function I(){if(N!==void 0)N.geometry.dispose(),N.material.dispose();if(W!==void 0)W.geometry.dispose(),W.material.dispose()}return{getClearColor:function(){return X},setClearColor:function(M,B=1){X.set(M),H=B,F(X,H)},getClearAlpha:function(){return H},setClearAlpha:function(M){H=M,F(X,H)},render:R,addToRenderList:O,dispose:I}}function mH(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=D(null),Y=K,U=!1;function X(L,T,x,g,m){let s=!1,d=q(g,x,T);if(Y!==d)Y=d,W(Y.object);if(s=E(L,g,x,m),s)G(L,g,x,m);if(m!==null)Q.update(m,J.ELEMENT_ARRAY_BUFFER);if(s||U){if(U=!1,B(L,T,x,g),m!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(m).buffer)}}function H(){return J.createVertexArray()}function W(L){return J.bindVertexArray(L)}function N(L){return J.deleteVertexArray(L)}function q(L,T,x){let g=x.wireframe===!0,m=Z[L.id];if(m===void 0)m={},Z[L.id]=m;let s=m[T.id];if(s===void 0)s={},m[T.id]=s;let d=s[g];if(d===void 0)d=D(H()),s[g]=d;return d}function D(L){let T=[],x=[],g=[];for(let m=0;m<$;m++)T[m]=0,x[m]=0,g[m]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:x,attributeDivisors:g,object:L,attributes:{},index:null}}function E(L,T,x,g){let m=Y.attributes,s=T.attributes,d=0,a=x.getAttributes();for(let l in a)if(a[l].location>=0){let U0=m[l],q0=s[l];if(q0===void 0){if(l==="instanceMatrix"&&L.instanceMatrix)q0=L.instanceMatrix;if(l==="instanceColor"&&L.instanceColor)q0=L.instanceColor}if(U0===void 0)return!0;if(U0.attribute!==q0)return!0;if(q0&&U0.data!==q0.data)return!0;d++}if(Y.attributesNum!==d)return!0;if(Y.index!==g)return!0;return!1}function G(L,T,x,g){let m={},s=T.attributes,d=0,a=x.getAttributes();for(let l in a)if(a[l].location>=0){let U0=s[l];if(U0===void 0){if(l==="instanceMatrix"&&L.instanceMatrix)U0=L.instanceMatrix;if(l==="instanceColor"&&L.instanceColor)U0=L.instanceColor}let q0={};if(q0.attribute=U0,U0&&U0.data)q0.data=U0.data;m[l]=q0,d++}Y.attributes=m,Y.attributesNum=d,Y.index=g}function R(){let L=Y.newAttributes;for(let T=0,x=L.length;T<x;T++)L[T]=0}function O(L){F(L,0)}function F(L,T){let{newAttributes:x,enabledAttributes:g,attributeDivisors:m}=Y;if(x[L]=1,g[L]===0)J.enableVertexAttribArray(L),g[L]=1;if(m[L]!==T)J.vertexAttribDivisor(L,T),m[L]=T}function I(){let{newAttributes:L,enabledAttributes:T}=Y;for(let x=0,g=T.length;x<g;x++)if(T[x]!==L[x])J.disableVertexAttribArray(x),T[x]=0}function M(L,T,x,g,m,s,d){if(d===!0)J.vertexAttribIPointer(L,T,x,m,s);else J.vertexAttribPointer(L,T,x,g,m,s)}function B(L,T,x,g){R();let m=g.attributes,s=x.getAttributes(),d=T.defaultAttributeValues;for(let a in s){let l=s[a];if(l.location>=0){let Y0=m[a];if(Y0===void 0){if(a==="instanceMatrix"&&L.instanceMatrix)Y0=L.instanceMatrix;if(a==="instanceColor"&&L.instanceColor)Y0=L.instanceColor}if(Y0!==void 0){let{normalized:U0,itemSize:q0}=Y0,I0=Q.get(Y0);if(I0===void 0)continue;let{buffer:j,type:n,bytesPerElement:H0}=I0,E0=n===J.INT||n===J.UNSIGNED_INT||Y0.gpuType===FQ;if(Y0.isInterleavedBufferAttribute){let Z0=Y0.data,F0=Z0.stride,y0=Y0.offset;if(Z0.isInstancedInterleavedBuffer){for(let S0=0;S0<l.locationSize;S0++)F(l.location+S0,Z0.meshPerAttribute);if(L.isInstancedMesh!==!0&&g._maxInstanceCount===void 0)g._maxInstanceCount=Z0.meshPerAttribute*Z0.count}else for(let S0=0;S0<l.locationSize;S0++)O(l.location+S0);J.bindBuffer(J.ARRAY_BUFFER,j);for(let S0=0;S0<l.locationSize;S0++)M(l.location+S0,q0/l.locationSize,n,U0,F0*H0,(y0+q0/l.locationSize*S0)*H0,E0)}else{if(Y0.isInstancedBufferAttribute){for(let Z0=0;Z0<l.locationSize;Z0++)F(l.location+Z0,Y0.meshPerAttribute);if(L.isInstancedMesh!==!0&&g._maxInstanceCount===void 0)g._maxInstanceCount=Y0.meshPerAttribute*Y0.count}else for(let Z0=0;Z0<l.locationSize;Z0++)O(l.location+Z0);J.bindBuffer(J.ARRAY_BUFFER,j);for(let Z0=0;Z0<l.locationSize;Z0++)M(l.location+Z0,q0/l.locationSize,n,U0,q0*H0,q0/l.locationSize*Z0*H0,E0)}}else if(d!==void 0){let U0=d[a];if(U0!==void 0)switch(U0.length){case 2:J.vertexAttrib2fv(l.location,U0);break;case 3:J.vertexAttrib3fv(l.location,U0);break;case 4:J.vertexAttrib4fv(l.location,U0);break;default:J.vertexAttrib1fv(l.location,U0)}}}}I()}function S(){f();for(let L in Z){let T=Z[L];for(let x in T){let g=T[x];for(let m in g)N(g[m].object),delete g[m];delete T[x]}delete Z[L]}}function C(L){if(Z[L.id]===void 0)return;let T=Z[L.id];for(let x in T){let g=T[x];for(let m in g)N(g[m].object),delete g[m];delete T[x]}delete Z[L.id]}function w(L){for(let T in Z){let x=Z[T];if(x[L.id]===void 0)continue;let g=x[L.id];for(let m in g)N(g[m].object),delete g[m];delete x[L.id]}}function f(){if(V(),U=!0,Y===K)return;Y=K,W(Y.object)}function V(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:X,reset:f,resetDefaultState:V,dispose:S,releaseStatesOfGeometry:C,releaseStatesOfProgram:w,initAttributes:R,enableAttribute:O,disableUnusedAttributes:I}}function dH(J,Q,$){let Z;function K(W){Z=W}function Y(W,N){J.drawArrays(Z,W,N),$.update(N,Z,1)}function U(W,N,q){if(q===0)return;J.drawArraysInstanced(Z,W,N,q),$.update(N,Z,q)}function X(W,N,q){if(q===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,W,0,N,0,q);let E=0;for(let G=0;G<q;G++)E+=N[G];$.update(E,Z,1)}function H(W,N,q,D){if(q===0)return;let E=Q.get("WEBGL_multi_draw");if(E===null)for(let G=0;G<W.length;G++)U(W[G],N[G],D[G]);else{E.multiDrawArraysInstancedWEBGL(Z,W,0,N,0,D,0,q);let G=0;for(let R=0;R<q;R++)G+=N[R]*D[R];$.update(G,Z,1)}}this.setMode=K,this.render=Y,this.renderInstances=U,this.renderMultiDraw=X,this.renderMultiDrawInstances=H}function lH(J,Q,$,Z){let K;function Y(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let w=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function U(w){if(w!==K9&&Z.convert(w)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(w){let f=w===QJ&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(w!==A9&&Z.convert(w)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==T9&&!f)return!1;return!0}function H(w){if(w==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";w="mediump"}if(w==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let W=$.precision!==void 0?$.precision:"highp",N=H(W);if(N!==W)console.warn("THREE.WebGLRenderer:",W,"not supported, using",N,"instead."),W=N;let q=$.logarithmicDepthBuffer===!0,D=$.reverseDepthBuffer===!0&&Q.has("EXT_clip_control"),E=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),G=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_TEXTURE_SIZE),O=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),F=J.getParameter(J.MAX_VERTEX_ATTRIBS),I=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),M=J.getParameter(J.MAX_VARYING_VECTORS),B=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),S=G>0,C=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Y,getMaxPrecision:H,textureFormatReadable:U,textureTypeReadable:X,precision:W,logarithmicDepthBuffer:q,reverseDepthBuffer:D,maxTextures:E,maxVertexTextures:G,maxTextureSize:R,maxCubemapSize:O,maxAttributes:F,maxVertexUniforms:I,maxVaryings:M,maxFragmentUniforms:B,vertexTextures:S,maxSamples:C}}function uH(J){let Q=this,$=null,Z=0,K=!1,Y=!1,U=new r8,X=new m0,H={value:null,needsUpdate:!1};this.uniform=H,this.numPlanes=0,this.numIntersection=0,this.init=function(q,D){let E=q.length!==0||D||Z!==0||K;return K=D,Z=q.length,E},this.beginShadows=function(){Y=!0,N(null)},this.endShadows=function(){Y=!1},this.setGlobalState=function(q,D){$=N(q,D,0)},this.setState=function(q,D,E){let{clippingPlanes:G,clipIntersection:R,clipShadows:O}=q,F=J.get(q);if(!K||G===null||G.length===0||Y&&!O)if(Y)N(null);else W();else{let I=Y?0:Z,M=I*4,B=F.clippingState||null;H.value=B,B=N(G,D,M,E);for(let S=0;S!==M;++S)B[S]=$[S];F.clippingState=B,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=I}};function W(){if(H.value!==$)H.value=$,H.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function N(q,D,E,G){let R=q!==null?q.length:0,O=null;if(R!==0){if(O=H.value,G!==!0||O===null){let F=E+R*4,I=D.matrixWorldInverse;if(X.getNormalMatrix(I),O===null||O.length<F)O=new Float32Array(F);for(let M=0,B=E;M!==R;++M,B+=4)U.copy(q[M]).applyMatrix4(I,X),U.normal.toArray(O,B),O[B+3]=U.constant}H.value=O,H.needsUpdate=!0}return Q.numPlanes=R,Q.numIntersection=0,O}}function cH(J){let Q=new WeakMap;function $(U,X){if(X===J7)U.mapping=V6;else if(X===Q7)U.mapping=g9;return U}function Z(U){if(U&&U.isTexture){let X=U.mapping;if(X===J7||X===Q7)if(Q.has(U)){let H=Q.get(U).texture;return $(H,U.mapping)}else{let H=U.image;if(H&&H.height>0){let W=new K$(H.height);return W.fromEquirectangularTexture(J,U),Q.set(U,W),U.addEventListener("dispose",K),$(W.texture,U.mapping)}else return null}}return U}function K(U){let X=U.target;X.removeEventListener("dispose",K);let H=Q.get(X);if(H!==void 0)Q.delete(X),H.dispose()}function Y(){Q=new WeakMap}return{get:Z,dispose:Y}}var j6=4,yK=[0.125,0.215,0.35,0.446,0.526,0.582],J6=20,C$=new w7,fK=new i0,_$=null,w$=0,P$=0,A$=!1,e9=(1+Math.sqrt(5))/2,S6=1/e9,vK=[new P(-e9,S6,0),new P(e9,S6,0),new P(-S6,0,e9),new P(S6,0,e9),new P(0,e9,-S6),new P(0,e9,S6),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class GJ{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,$=0.1,Z=100){_$=this._renderer.getRenderTarget(),w$=this._renderer.getActiveCubeFace(),P$=this._renderer.getActiveMipmapLevel(),A$=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let K=this._allocateTargets();if(K.depthBuffer=!0,this._sceneToCubeUV(J,$,Z,K),Q>0)this._blur(K,0,0,Q);return this._applyPMREM(K),this._cleanup(K),K}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=bK(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=xK(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(_$,w$,P$),this._renderer.xr.enabled=A$,J.scissorTest=!1,T7(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===V6||J.mapping===g9)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);_$=this._renderer.getRenderTarget(),w$=this._renderer.getActiveCubeFace(),P$=this._renderer.getActiveMipmapLevel(),A$=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:p9,minFilter:p9,generateMipmaps:!1,type:QJ,format:K9,colorSpace:ZJ,depthBuffer:!1},Z=hK(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=hK(J,Q,$);let{_lodMax:K}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sH(K)),this._blurMaterial=nH(K,J,Q)}return Z}_compileMaterial(J){let Q=new c(this._lodPlanes[0],J);this._renderer.compile(Q,C$)}_sceneToCubeUV(J,Q,$,Z){let U=new _8(90,1,Q,$),X=[1,-1,1,1,1,1],H=[1,1,1,-1,-1,-1],W=this._renderer,N=W.autoClear,q=W.toneMapping;W.getClearColor(fK),W.toneMapping=F9,W.autoClear=!1;let D=new C6({name:"PMREM.Background",side:f8,depthWrite:!1,depthTest:!1}),E=new c(new w0,D),G=!1,R=J.background;if(R){if(R.isColor)D.color.copy(R),J.background=null,G=!0}else D.color.copy(fK),G=!0;for(let O=0;O<6;O++){let F=O%3;if(F===0)U.up.set(0,X[O],0),U.lookAt(H[O],0,0);else if(F===1)U.up.set(0,0,X[O]),U.lookAt(0,H[O],0);else U.up.set(0,X[O],0),U.lookAt(0,0,H[O]);let I=this._cubeSize;if(T7(Z,F*I,O>2?I:0,I,I),W.setRenderTarget(Z),G)W.render(E,U);W.render(J,U)}E.geometry.dispose(),E.material.dispose(),W.toneMapping=q,W.autoClear=N,J.background=R}_textureToCubeUV(J,Q){let $=this._renderer,Z=J.mapping===V6||J.mapping===g9;if(Z){if(this._cubemapMaterial===null)this._cubemapMaterial=bK();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=xK();let K=Z?this._cubemapMaterial:this._equirectMaterial,Y=new c(this._lodPlanes[0],K),U=K.uniforms;U.envMap.value=J;let X=this._cubeSize;T7(Q,0,0,3*X,2*X),$.setRenderTarget(Q),$.render(Y,C$)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let Z=this._lodPlanes.length;for(let K=1;K<Z;K++){let Y=Math.sqrt(this._sigmas[K]*this._sigmas[K]-this._sigmas[K-1]*this._sigmas[K-1]),U=vK[(Z-K-1)%vK.length];this._blur(J,K-1,K,Y,U)}Q.autoClear=$}_blur(J,Q,$,Z,K){let Y=this._pingPongRenderTarget;this._halfBlur(J,Y,Q,$,Z,"latitudinal",K),this._halfBlur(Y,J,$,$,Z,"longitudinal",K)}_halfBlur(J,Q,$,Z,K,Y,U){let X=this._renderer,H=this._blurMaterial;if(Y!=="latitudinal"&&Y!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let W=3,N=new c(this._lodPlanes[Z],H),q=H.uniforms,D=this._sizeLods[$]-1,E=isFinite(K)?Math.PI/(2*D):2*Math.PI/(2*J6-1),G=K/E,R=isFinite(K)?1+Math.floor(W*G):J6;if(R>J6)console.warn(`sigmaRadians, ${K}, is too large and will clip, as it requested ${R} samples when the maximum is set to ${J6}`);let O=[],F=0;for(let C=0;C<J6;++C){let w=C/G,f=Math.exp(-w*w/2);if(O.push(f),C===0)F+=f;else if(C<R)F+=2*f}for(let C=0;C<O.length;C++)O[C]=O[C]/F;if(q.envMap.value=J.texture,q.samples.value=R,q.weights.value=O,q.latitudinal.value=Y==="latitudinal",U)q.poleAxis.value=U;let{_lodMax:I}=this;q.dTheta.value=E,q.mipInt.value=I-$;let M=this._sizeLods[Z],B=3*M*(Z>I-j6?Z-I+j6:0),S=4*(this._cubeSize-M);T7(Q,B,S,3*M,2*M),X.setRenderTarget(Q),X.render(N,C$)}}function sH(J){let Q=[],$=[],Z=[],K=J,Y=J-j6+1+yK.length;for(let U=0;U<Y;U++){let X=Math.pow(2,K);$.push(X);let H=1/X;if(U>J-j6)H=yK[U-J+j6-1];else if(U===0)H=0;Z.push(H);let W=1/(X-2),N=-W,q=1+W,D=[N,N,q,N,q,q,N,N,q,q,N,q],E=6,G=6,R=3,O=2,F=1,I=new Float32Array(R*G*E),M=new Float32Array(O*G*E),B=new Float32Array(F*G*E);for(let C=0;C<E;C++){let w=C%3*2/3-1,f=C>2?0:-1,V=[w,f,0,w+0.6666666666666666,f,0,w+0.6666666666666666,f+1,0,w,f,0,w+0.6666666666666666,f+1,0,w,f+1,0];I.set(V,R*G*C),M.set(D,O*G*C);let L=[C,C,C,C,C,C];B.set(L,F*G*C)}let S=new B8;if(S.setAttribute("position",new h8(I,R)),S.setAttribute("uv",new h8(M,O)),S.setAttribute("faceIndex",new h8(B,F)),Q.push(S),K>j6)K--}return{lodPlanes:Q,sizeLods:$,sigmas:Z}}function hK(J,Q,$){let Z=new R9(J,Q,$);return Z.texture.mapping=r6,Z.texture.name="PMREM.cubeUv",Z.scissorTest=!0,Z}function T7(J,Q,$,Z,K){J.viewport.set(Q,$,Z,K),J.scissor.set(Q,$,Z,K)}function nH(J,Q,$){let Z=new Float32Array(J6),K=new P(0,1,0);return new Y9({name:"SphericalGaussianBlur",defines:{n:J6,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Z},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:K}},vertexShader:j$(),fragmentShader:`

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
		`,blending:P9,depthTest:!1,depthWrite:!1})}function xK(){return new Y9({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:j$(),fragmentShader:`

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
		`,blending:P9,depthTest:!1,depthWrite:!1})}function bK(){return new Y9({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:j$(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:P9,depthTest:!1,depthWrite:!1})}function j$(){return`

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
	`}function iH(J){let Q=new WeakMap,$=null;function Z(X){if(X&&X.isTexture){let H=X.mapping,W=H===J7||H===Q7,N=H===V6||H===g9;if(W||N){let q=Q.get(X),D=q!==void 0?q.texture.pmremVersion:0;if(X.isRenderTargetTexture&&X.pmremVersion!==D){if($===null)$=new GJ(J);return q=W?$.fromEquirectangular(X,q):$.fromCubemap(X,q),q.texture.pmremVersion=X.pmremVersion,Q.set(X,q),q.texture}else if(q!==void 0)return q.texture;else{let E=X.image;if(W&&E&&E.height>0||N&&E&&K(E)){if($===null)$=new GJ(J);return q=W?$.fromEquirectangular(X):$.fromCubemap(X),q.texture.pmremVersion=X.pmremVersion,Q.set(X,q),X.addEventListener("dispose",Y),q.texture}else return null}}}return X}function K(X){let H=0,W=6;for(let N=0;N<W;N++)if(X[N]!==void 0)H++;return H===W}function Y(X){let H=X.target;H.removeEventListener("dispose",Y);let W=Q.get(H);if(W!==void 0)Q.delete(H),W.dispose()}function U(){if(Q=new WeakMap,$!==null)$.dispose(),$=null}return{get:Z,dispose:U}}function oH(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K;switch(Z){case"WEBGL_depth_texture":K=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":K=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":K=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":K=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:K=J.getExtension(Z)}return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)l9("THREE.WebGLRenderer: "+Z+" extension not supported.");return K}}}function aH(J,Q,$,Z){let K={},Y=new WeakMap;function U(q){let D=q.target;if(D.index!==null)Q.remove(D.index);for(let G in D.attributes)Q.remove(D.attributes[G]);D.removeEventListener("dispose",U),delete K[D.id];let E=Y.get(D);if(E)Q.remove(E),Y.delete(D);if(Z.releaseStatesOfGeometry(D),D.isInstancedBufferGeometry===!0)delete D._maxInstanceCount;$.memory.geometries--}function X(q,D){if(K[D.id]===!0)return D;return D.addEventListener("dispose",U),K[D.id]=!0,$.memory.geometries++,D}function H(q){let D=q.attributes;for(let E in D)Q.update(D[E],J.ARRAY_BUFFER)}function W(q){let D=[],E=q.index,G=q.attributes.position,R=0;if(E!==null){let I=E.array;R=E.version;for(let M=0,B=I.length;M<B;M+=3){let S=I[M+0],C=I[M+1],w=I[M+2];D.push(S,C,C,w,w,S)}}else if(G!==void 0){let I=G.array;R=G.version;for(let M=0,B=I.length/3-1;M<B;M+=3){let S=M+0,C=M+1,w=M+2;D.push(S,C,C,w,w,S)}}else return;let O=new((tQ(D))?E7:D7)(D,1);O.version=R;let F=Y.get(q);if(F)Q.remove(F);Y.set(q,O)}function N(q){let D=Y.get(q);if(D){let E=q.index;if(E!==null){if(D.version<E.version)W(q)}}else W(q);return Y.get(q)}return{get:X,update:H,getWireframeAttribute:N}}function rH(J,Q,$){let Z;function K(D){Z=D}let Y,U;function X(D){Y=D.type,U=D.bytesPerElement}function H(D,E){J.drawElements(Z,E,Y,D*U),$.update(E,Z,1)}function W(D,E,G){if(G===0)return;J.drawElementsInstanced(Z,E,Y,D*U,G),$.update(E,Z,G)}function N(D,E,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,E,0,Y,D,0,G);let O=0;for(let F=0;F<G;F++)O+=E[F];$.update(O,Z,1)}function q(D,E,G,R){if(G===0)return;let O=Q.get("WEBGL_multi_draw");if(O===null)for(let F=0;F<D.length;F++)W(D[F]/U,E[F],R[F]);else{O.multiDrawElementsInstancedWEBGL(Z,E,0,Y,D,0,R,0,G);let F=0;for(let I=0;I<G;I++)F+=E[I]*R[I];$.update(F,Z,1)}}this.setMode=K,this.setIndex=X,this.render=H,this.renderInstances=W,this.renderMultiDraw=N,this.renderMultiDrawInstances=q}function tH(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(Y,U,X){switch($.calls++,U){case J.TRIANGLES:$.triangles+=X*(Y/3);break;case J.LINES:$.lines+=X*(Y/2);break;case J.LINE_STRIP:$.lines+=X*(Y-1);break;case J.LINE_LOOP:$.lines+=X*Y;break;case J.POINTS:$.points+=X*Y;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",U);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function eH(J,Q,$){let Z=new WeakMap,K=new X8;function Y(U,X,H){let W=U.morphTargetInfluences,N=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,q=N!==void 0?N.length:0,D=Z.get(X);if(D===void 0||D.count!==q){let V=function(){w.dispose(),Z.delete(X),X.removeEventListener("dispose",V)};if(D!==void 0)D.texture.dispose();let E=X.morphAttributes.position!==void 0,G=X.morphAttributes.normal!==void 0,R=X.morphAttributes.color!==void 0,O=X.morphAttributes.position||[],F=X.morphAttributes.normal||[],I=X.morphAttributes.color||[],M=0;if(E===!0)M=1;if(G===!0)M=2;if(R===!0)M=3;let B=X.attributes.position.count*M,S=1;if(B>Q.maxTextureSize)S=Math.ceil(B/Q.maxTextureSize),B=Q.maxTextureSize;let C=new Float32Array(B*S*4*q),w=new N7(C,B,S,q);w.type=T9,w.needsUpdate=!0;let f=M*4;for(let L=0;L<q;L++){let T=O[L],x=F[L],g=I[L],m=B*S*4*L;for(let s=0;s<T.count;s++){let d=s*f;if(E===!0)K.fromBufferAttribute(T,s),C[m+d+0]=K.x,C[m+d+1]=K.y,C[m+d+2]=K.z,C[m+d+3]=0;if(G===!0)K.fromBufferAttribute(x,s),C[m+d+4]=K.x,C[m+d+5]=K.y,C[m+d+6]=K.z,C[m+d+7]=0;if(R===!0)K.fromBufferAttribute(g,s),C[m+d+8]=K.x,C[m+d+9]=K.y,C[m+d+10]=K.z,C[m+d+11]=g.itemSize===4?K.w:1}}D={count:q,texture:w,size:new W0(B,S)},Z.set(X,D),X.addEventListener("dispose",V)}if(U.isInstancedMesh===!0&&U.morphTexture!==null)H.getUniforms().setValue(J,"morphTexture",U.morphTexture,$);else{let E=0;for(let R=0;R<W.length;R++)E+=W[R];let G=X.morphTargetsRelative?1:1-E;H.getUniforms().setValue(J,"morphTargetBaseInfluence",G),H.getUniforms().setValue(J,"morphTargetInfluences",W)}H.getUniforms().setValue(J,"morphTargetsTexture",D.texture,$),H.getUniforms().setValue(J,"morphTargetsTextureSize",D.size)}return{update:Y}}function J1(J,Q,$,Z){let K=new WeakMap;function Y(H){let W=Z.render.frame,N=H.geometry,q=Q.get(H,N);if(K.get(q)!==W)Q.update(q),K.set(q,W);if(H.isInstancedMesh){if(H.hasEventListener("dispose",X)===!1)H.addEventListener("dispose",X);if(K.get(H)!==W){if($.update(H.instanceMatrix,J.ARRAY_BUFFER),H.instanceColor!==null)$.update(H.instanceColor,J.ARRAY_BUFFER);K.set(H,W)}}if(H.isSkinnedMesh){let D=H.skeleton;if(K.get(D)!==W)D.update(),K.set(D,W)}return q}function U(){K=new WeakMap}function X(H){let W=H.target;if(W.removeEventListener("dispose",X),$.remove(W.instanceMatrix),W.instanceColor!==null)$.remove(W.instanceColor)}return{update:Y,dispose:U}}var ZY=new A8,gK=new R7(1,1),KY=new N7,YY=new Q$,UY=new F7,pK=[],mK=[],dK=new Float32Array(16),lK=new Float32Array(9),uK=new Float32Array(4);function y6(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,Y=pK[K];if(Y===void 0)Y=new Float32Array(K),pK[K]=Y;if(Q!==0){Z.toArray(Y,0);for(let U=1,X=0;U!==Q;++U)X+=$,J[U].toArray(Y,X)}return Y}function V8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function k8(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function y7(J,Q){let $=mK[Q];if($===void 0)$=new Int32Array(Q),mK[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function Q1(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function $1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(V8($,Q))return;J.uniform2fv(this.addr,Q),k8($,Q)}}function Z1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(V8($,Q))return;J.uniform3fv(this.addr,Q),k8($,Q)}}function K1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(V8($,Q))return;J.uniform4fv(this.addr,Q),k8($,Q)}}function Y1(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(V8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),k8($,Q)}else{if(V8($,Z))return;uK.set(Z),J.uniformMatrix2fv(this.addr,!1,uK),k8($,Z)}}function U1(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(V8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),k8($,Q)}else{if(V8($,Z))return;lK.set(Z),J.uniformMatrix3fv(this.addr,!1,lK),k8($,Z)}}function X1(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(V8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),k8($,Q)}else{if(V8($,Z))return;dK.set(Z),J.uniformMatrix4fv(this.addr,!1,dK),k8($,Z)}}function W1(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function H1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(V8($,Q))return;J.uniform2iv(this.addr,Q),k8($,Q)}}function N1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(V8($,Q))return;J.uniform3iv(this.addr,Q),k8($,Q)}}function q1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(V8($,Q))return;J.uniform4iv(this.addr,Q),k8($,Q)}}function D1(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function E1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(V8($,Q))return;J.uniform2uiv(this.addr,Q),k8($,Q)}}function O1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(V8($,Q))return;J.uniform3uiv(this.addr,Q),k8($,Q)}}function F1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(V8($,Q))return;J.uniform4uiv(this.addr,Q),k8($,Q)}}function G1(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let Y;if(this.type===J.SAMPLER_2D_SHADOW)gK.compareFunction=iQ,Y=gK;else Y=ZY;$.setTexture2D(Q||Y,K)}function R1(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||YY,K)}function M1(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTextureCube(Q||UY,K)}function V1(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||KY,K)}function k1(J){switch(J){case 5126:return Q1;case 35664:return $1;case 35665:return Z1;case 35666:return K1;case 35674:return Y1;case 35675:return U1;case 35676:return X1;case 5124:case 35670:return W1;case 35667:case 35671:return H1;case 35668:case 35672:return N1;case 35669:case 35673:return q1;case 5125:return D1;case 36294:return E1;case 36295:return O1;case 36296:return F1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return V1}}function L1(J,Q){J.uniform1fv(this.addr,Q)}function z1(J,Q){let $=y6(Q,this.size,2);J.uniform2fv(this.addr,$)}function B1(J,Q){let $=y6(Q,this.size,3);J.uniform3fv(this.addr,$)}function I1(J,Q){let $=y6(Q,this.size,4);J.uniform4fv(this.addr,$)}function C1(J,Q){let $=y6(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function _1(J,Q){let $=y6(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function w1(J,Q){let $=y6(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function P1(J,Q){J.uniform1iv(this.addr,Q)}function A1(J,Q){J.uniform2iv(this.addr,Q)}function T1(J,Q){J.uniform3iv(this.addr,Q)}function S1(J,Q){J.uniform4iv(this.addr,Q)}function j1(J,Q){J.uniform1uiv(this.addr,Q)}function y1(J,Q){J.uniform2uiv(this.addr,Q)}function f1(J,Q){J.uniform3uiv(this.addr,Q)}function v1(J,Q){J.uniform4uiv(this.addr,Q)}function h1(J,Q,$){let Z=this.cache,K=Q.length,Y=y7($,K);if(!V8(Z,Y))J.uniform1iv(this.addr,Y),k8(Z,Y);for(let U=0;U!==K;++U)$.setTexture2D(Q[U]||ZY,Y[U])}function x1(J,Q,$){let Z=this.cache,K=Q.length,Y=y7($,K);if(!V8(Z,Y))J.uniform1iv(this.addr,Y),k8(Z,Y);for(let U=0;U!==K;++U)$.setTexture3D(Q[U]||YY,Y[U])}function b1(J,Q,$){let Z=this.cache,K=Q.length,Y=y7($,K);if(!V8(Z,Y))J.uniform1iv(this.addr,Y),k8(Z,Y);for(let U=0;U!==K;++U)$.setTextureCube(Q[U]||UY,Y[U])}function g1(J,Q,$){let Z=this.cache,K=Q.length,Y=y7($,K);if(!V8(Z,Y))J.uniform1iv(this.addr,Y),k8(Z,Y);for(let U=0;U!==K;++U)$.setTexture2DArray(Q[U]||KY,Y[U])}function p1(J){switch(J){case 5126:return L1;case 35664:return z1;case 35665:return B1;case 35666:return I1;case 35674:return C1;case 35675:return _1;case 35676:return w1;case 5124:case 35670:return P1;case 35667:case 35671:return A1;case 35668:case 35672:return T1;case 35669:case 35673:return S1;case 5125:return j1;case 36294:return y1;case 36295:return f1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return h1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return g1}}class XY{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=k1(Q.type)}}class WY{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=p1(Q.type)}}class HY{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,Y=Z.length;K!==Y;++K){let U=Z[K];U.setValue(J,Q[U.id],$)}}}var T$=/(\w+)(\])?(\[|\.)?/g;function cK(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function m1(J,Q,$){let Z=J.name,K=Z.length;T$.lastIndex=0;while(!0){let Y=T$.exec(Z),U=T$.lastIndex,X=Y[1],H=Y[2]==="]",W=Y[3];if(H)X=X|0;if(W===void 0||W==="["&&U+2===K){cK($,W===void 0?new XY(X,J,Q):new WY(X,J,Q));break}else{let q=$.map[X];if(q===void 0)q=new HY(X),cK($,q);$=q}}}class FJ{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let Z=0;Z<$;++Z){let K=J.getActiveUniform(Q,Z),Y=J.getUniformLocation(Q,K.name);m1(K,Y,this)}}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,Y=Q.length;K!==Y;++K){let U=Q[K],X=$[U.id];if(X.needsUpdate!==!1)U.setValue(J,X.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let Y=J[Z];if(Y.id in Q)$.push(Y)}return $}}function sK(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var d1=37297,l1=0;function u1(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),Y=Math.min(Q+6,$.length);for(let U=K;U<Y;U++){let X=U+1;Z.push(`${X===Q?">":" "} ${X}: ${$[U]}`)}return Z.join(`
`)}var nK=new m0;function c1(J){t0._getMatrix(nK,t0.workingColorSpace,J);let Q=`mat3( ${nK.elements.map(($)=>$.toFixed(4))} )`;switch(t0.getTransfer(J)){case nQ:return[Q,"LinearTransferOETF"];case H8:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function iK(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),K=J.getShaderInfoLog(Q).trim();if(Z&&K==="")return"";let Y=/ERROR: 0:(\d+)/.exec(K);if(Y){let U=parseInt(Y[1]);return $.toUpperCase()+`

`+K+`

`+u1(J.getShaderSource(Q),U)}else return K}function s1(J,Q){let $=c1(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}function n1(J,Q){let $;switch(Q){case lZ:$="Linear";break;case uZ:$="Reinhard";break;case cZ:$="Cineon";break;case eJ:$="ACESFilmic";break;case nZ:$="AgX";break;case iZ:$="Neutral";break;case sZ:$="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),$="Linear"}return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var S7=new P;function i1(){t0.getLuminanceCoefficients(S7);let J=S7.x.toFixed(4),Q=S7.y.toFixed(4),$=S7.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function o1(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(OJ).join(`
`)}function a1(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function r1(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let Y=J.getActiveAttrib(Q,K),U=Y.name,X=1;if(Y.type===J.FLOAT_MAT2)X=2;if(Y.type===J.FLOAT_MAT3)X=3;if(Y.type===J.FLOAT_MAT4)X=4;$[U]={type:Y.type,location:J.getAttribLocation(Q,U),locationSize:X}}return $}function OJ(J){return J!==""}function oK(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function aK(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var t1=/^[ \t]*#include +<([\w\d./]+)>/gm;function S$(J){return J.replace(t1,J5)}var e1=new Map;function J5(J,Q){let $=c0[Q];if($===void 0){let Z=e1.get(Q);if(Z!==void 0)$=c0[Z],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,Z);else throw new Error("Can not resolve #include <"+Q+">")}return S$($)}var Q5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rK(J){return J.replace(Q5,$5)}function $5(J,Q,$,Z){let K="";for(let Y=parseInt(Q);Y<parseInt($);Y++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+Y+" ]").replace(/UNROLLED_LOOP_INDEX/g,Y);return K}function tK(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function Z5(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===qQ)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===cJ)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===Z9)Q="SHADOWMAP_TYPE_VSM";return Q}function K5(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case V6:case g9:Q="ENVMAP_TYPE_CUBE";break;case r6:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function Y5(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case g9:Q="ENVMAP_MODE_REFRACTION";break}return Q}function U5(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case pZ:Q="ENVMAP_BLENDING_MULTIPLY";break;case mZ:Q="ENVMAP_BLENDING_MIX";break;case dZ:Q="ENVMAP_BLENDING_ADD";break}return Q}function X5(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,Z=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:Z,maxMip:$}}function W5(J,Q,$,Z){let K=J.getContext(),Y=$.defines,U=$.vertexShader,X=$.fragmentShader,H=Z5($),W=K5($),N=Y5($),q=U5($),D=X5($),E=o1($),G=a1(Y),R=K.createProgram(),O,F,I=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(O=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G].filter(OJ).join(`
`),O.length>0)O+=`
`;if(F=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G].filter(OJ).join(`
`),F.length>0)F+=`
`}else O=[tK($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+H:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(OJ).join(`
`),F=[tK($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+W:"",$.envMap?"#define "+N:"",$.envMap?"#define "+q:"",D?"#define CUBEUV_TEXEL_WIDTH "+D.texelWidth:"",D?"#define CUBEUV_TEXEL_HEIGHT "+D.texelHeight:"",D?"#define CUBEUV_MAX_MIP "+D.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor||$.batchingColor?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+H:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==F9?"#define TONE_MAPPING":"",$.toneMapping!==F9?c0.tonemapping_pars_fragment:"",$.toneMapping!==F9?n1("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",c0.colorspace_pars_fragment,s1("linearToOutputTexel",$.outputColorSpace),i1(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(OJ).join(`
`);if(U=S$(U),U=oK(U,$),U=aK(U,$),X=S$(X),X=oK(X,$),X=aK(X,$),U=rK(U),X=rK(X),$.isRawShaderMaterial!==!0)I=`#version 300 es
`,O=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+O,F=["#define varying in",$.glslVersion===oQ?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===oQ?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let M=I+O+U,B=I+F+X,S=sK(K,K.VERTEX_SHADER,M),C=sK(K,K.FRAGMENT_SHADER,B);if(K.attachShader(R,S),K.attachShader(R,C),$.index0AttributeName!==void 0)K.bindAttribLocation(R,0,$.index0AttributeName);else if($.morphTargets===!0)K.bindAttribLocation(R,0,"position");K.linkProgram(R);function w(T){if(J.debug.checkShaderErrors){let x=K.getProgramInfoLog(R).trim(),g=K.getShaderInfoLog(S).trim(),m=K.getShaderInfoLog(C).trim(),s=!0,d=!0;if(K.getProgramParameter(R,K.LINK_STATUS)===!1)if(s=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,R,S,C);else{let a=iK(K,S,"vertex"),l=iK(K,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(R,K.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+x+`
`+a+`
`+l)}else if(x!=="")console.warn("THREE.WebGLProgram: Program Info Log:",x);else if(g===""||m==="")d=!1;if(d)T.diagnostics={runnable:s,programLog:x,vertexShader:{log:g,prefix:O},fragmentShader:{log:m,prefix:F}}}K.deleteShader(S),K.deleteShader(C),f=new FJ(K,R),V=r1(K,R)}let f;this.getUniforms=function(){if(f===void 0)w(this);return f};let V;this.getAttributes=function(){if(V===void 0)w(this);return V};let L=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(L===!1)L=K.getProgramParameter(R,d1);return L},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(R),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=l1++,this.cacheKey=Q,this.usedTimes=1,this.program=R,this.vertexShader=S,this.fragmentShader=C,this}var H5=0;class NY{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:$}=J,Z=this._getShaderStage(Q),K=this._getShaderStage($),Y=this._getShaderCacheForMaterial(J);if(Y.has(Z)===!1)Y.add(Z),Z.usedTimes++;if(Y.has(K)===!1)Y.add(K),K.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new qY(J),Q.set(J,$);return $}}class qY{constructor(J){this.id=H5++,this.code=J,this.usedTimes=0}}function N5(J,Q,$,Z,K,Y,U){let X=new q7,H=new NY,W=new Set,N=[],q=K.logarithmicDepthBuffer,D=K.vertexTextures,E=K.precision,G={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(V){if(W.add(V),V===0)return"uv";return`uv${V}`}function O(V,L,T,x,g){let m=x.fog,s=g.geometry,d=V.isMeshStandardMaterial?x.environment:null,a=(V.isMeshStandardMaterial?$:Q).get(V.envMap||d),l=!!a&&a.mapping===r6?a.image.height:null,Y0=G[V.type];if(V.precision!==null){if(E=K.getMaxPrecision(V.precision),E!==V.precision)console.warn("THREE.WebGLProgram.getParameters:",V.precision,"not supported, using",E,"instead.")}let U0=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,q0=U0!==void 0?U0.length:0,I0=0;if(s.morphAttributes.position!==void 0)I0=1;if(s.morphAttributes.normal!==void 0)I0=2;if(s.morphAttributes.color!==void 0)I0=3;let j,n,H0,E0;if(Y0){let $8=U9[Y0];j=$8.vertexShader,n=$8.fragmentShader}else j=V.vertexShader,n=V.fragmentShader,H.update(V),H0=H.getVertexShaderID(V),E0=H.getFragmentShaderID(V);let Z0=J.getRenderTarget(),F0=J.state.buffers.depth.getReversed(),y0=g.isInstancedMesh===!0,S0=g.isBatchedMesh===!0,o=!!V.map,K0=!!V.matcap,_=!!a,M0=!!V.aoMap,$0=!!V.lightMap,k0=!!V.bumpMap,J0=!!V.normalMap,j0=!!V.displacementMap,O0=!!V.emissiveMap,P0=!!V.metalnessMap,A=!!V.roughnessMap,k=V.anisotropy>0,b=V.clearcoat>0,t=V.dispersion>0,Q0=V.iridescence>0,i=V.sheen>0,f0=V.transmission>0,R0=k&&!!V.anisotropyMap,B0=b&&!!V.clearcoatMap,g0=b&&!!V.clearcoatNormalMap,D0=b&&!!V.clearcoatRoughnessMap,C0=Q0&&!!V.iridescenceMap,n0=Q0&&!!V.iridescenceThicknessMap,x0=i&&!!V.sheenColorMap,A0=i&&!!V.sheenRoughnessMap,d0=!!V.specularMap,s0=!!V.specularColorMap,D8=!!V.specularIntensityMap,y=f0&&!!V.transmissionMap,N0=f0&&!!V.thicknessMap,r=!!V.gradientMap,e=!!V.alphaMap,z0=V.alphaTest>0,L0=!!V.alphaHash,l0=!!V.extensions,O8=F9;if(V.toneMapped){if(Z0===null||Z0.isXRRenderTarget===!0)O8=J.toneMapping}let I8={shaderID:Y0,shaderType:V.type,shaderName:V.name,vertexShader:j,fragmentShader:n,defines:V.defines,customVertexShaderID:H0,customFragmentShaderID:E0,isRawShaderMaterial:V.isRawShaderMaterial===!0,glslVersion:V.glslVersion,precision:E,batching:S0,batchingColor:S0&&g._colorsTexture!==null,instancing:y0,instancingColor:y0&&g.instanceColor!==null,instancingMorph:y0&&g.morphTexture!==null,supportsVertexTextures:D,outputColorSpace:Z0===null?J.outputColorSpace:Z0.isXRRenderTarget===!0?Z0.texture.colorSpace:ZJ,alphaToCoverage:!!V.alphaToCoverage,map:o,matcap:K0,envMap:_,envMapMode:_&&a.mapping,envMapCubeUVHeight:l,aoMap:M0,lightMap:$0,bumpMap:k0,normalMap:J0,displacementMap:D&&j0,emissiveMap:O0,normalMapObjectSpace:J0&&V.normalMapType===NK,normalMapTangentSpace:J0&&V.normalMapType===HK,metalnessMap:P0,roughnessMap:A,anisotropy:k,anisotropyMap:R0,clearcoat:b,clearcoatMap:B0,clearcoatNormalMap:g0,clearcoatRoughnessMap:D0,dispersion:t,iridescence:Q0,iridescenceMap:C0,iridescenceThicknessMap:n0,sheen:i,sheenColorMap:x0,sheenRoughnessMap:A0,specularMap:d0,specularColorMap:s0,specularIntensityMap:D8,transmission:f0,transmissionMap:y,thicknessMap:N0,gradientMap:r,opaque:V.transparent===!1&&V.blending===o6&&V.alphaToCoverage===!1,alphaMap:e,alphaTest:z0,alphaHash:L0,combine:V.combine,mapUv:o&&R(V.map.channel),aoMapUv:M0&&R(V.aoMap.channel),lightMapUv:$0&&R(V.lightMap.channel),bumpMapUv:k0&&R(V.bumpMap.channel),normalMapUv:J0&&R(V.normalMap.channel),displacementMapUv:j0&&R(V.displacementMap.channel),emissiveMapUv:O0&&R(V.emissiveMap.channel),metalnessMapUv:P0&&R(V.metalnessMap.channel),roughnessMapUv:A&&R(V.roughnessMap.channel),anisotropyMapUv:R0&&R(V.anisotropyMap.channel),clearcoatMapUv:B0&&R(V.clearcoatMap.channel),clearcoatNormalMapUv:g0&&R(V.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D0&&R(V.clearcoatRoughnessMap.channel),iridescenceMapUv:C0&&R(V.iridescenceMap.channel),iridescenceThicknessMapUv:n0&&R(V.iridescenceThicknessMap.channel),sheenColorMapUv:x0&&R(V.sheenColorMap.channel),sheenRoughnessMapUv:A0&&R(V.sheenRoughnessMap.channel),specularMapUv:d0&&R(V.specularMap.channel),specularColorMapUv:s0&&R(V.specularColorMap.channel),specularIntensityMapUv:D8&&R(V.specularIntensityMap.channel),transmissionMapUv:y&&R(V.transmissionMap.channel),thicknessMapUv:N0&&R(V.thicknessMap.channel),alphaMapUv:e&&R(V.alphaMap.channel),vertexTangents:!!s.attributes.tangent&&(J0||k),vertexColors:V.vertexColors,vertexAlphas:V.vertexColors===!0&&!!s.attributes.color&&s.attributes.color.itemSize===4,pointsUvs:g.isPoints===!0&&!!s.attributes.uv&&(o||e),fog:!!m,useFog:V.fog===!0,fogExp2:!!m&&m.isFogExp2,flatShading:V.flatShading===!0,sizeAttenuation:V.sizeAttenuation===!0,logarithmicDepthBuffer:q,reverseDepthBuffer:F0,skinning:g.isSkinnedMesh===!0,morphTargets:s.morphAttributes.position!==void 0,morphNormals:s.morphAttributes.normal!==void 0,morphColors:s.morphAttributes.color!==void 0,morphTargetsCount:q0,morphTextureStride:I0,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:U.numPlanes,numClipIntersection:U.numIntersection,dithering:V.dithering,shadowMapEnabled:J.shadowMap.enabled&&T.length>0,shadowMapType:J.shadowMap.type,toneMapping:O8,decodeVideoTexture:o&&V.map.isVideoTexture===!0&&t0.getTransfer(V.map.colorSpace)===H8,decodeVideoTextureEmissive:O0&&V.emissiveMap.isVideoTexture===!0&&t0.getTransfer(V.emissiveMap.colorSpace)===H8,premultipliedAlpha:V.premultipliedAlpha,doubleSided:V.side===x8,flipSided:V.side===f8,useDepthPacking:V.depthPacking>=0,depthPacking:V.depthPacking||0,index0AttributeName:V.index0AttributeName,extensionClipCullDistance:l0&&V.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(l0&&V.extensions.multiDraw===!0||S0)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:V.customProgramCacheKey()};return I8.vertexUv1s=W.has(1),I8.vertexUv2s=W.has(2),I8.vertexUv3s=W.has(3),W.clear(),I8}function F(V){let L=[];if(V.shaderID)L.push(V.shaderID);else L.push(V.customVertexShaderID),L.push(V.customFragmentShaderID);if(V.defines!==void 0)for(let T in V.defines)L.push(T),L.push(V.defines[T]);if(V.isRawShaderMaterial===!1)I(L,V),M(L,V),L.push(J.outputColorSpace);return L.push(V.customProgramCacheKey),L.join()}function I(V,L){V.push(L.precision),V.push(L.outputColorSpace),V.push(L.envMapMode),V.push(L.envMapCubeUVHeight),V.push(L.mapUv),V.push(L.alphaMapUv),V.push(L.lightMapUv),V.push(L.aoMapUv),V.push(L.bumpMapUv),V.push(L.normalMapUv),V.push(L.displacementMapUv),V.push(L.emissiveMapUv),V.push(L.metalnessMapUv),V.push(L.roughnessMapUv),V.push(L.anisotropyMapUv),V.push(L.clearcoatMapUv),V.push(L.clearcoatNormalMapUv),V.push(L.clearcoatRoughnessMapUv),V.push(L.iridescenceMapUv),V.push(L.iridescenceThicknessMapUv),V.push(L.sheenColorMapUv),V.push(L.sheenRoughnessMapUv),V.push(L.specularMapUv),V.push(L.specularColorMapUv),V.push(L.specularIntensityMapUv),V.push(L.transmissionMapUv),V.push(L.thicknessMapUv),V.push(L.combine),V.push(L.fogExp2),V.push(L.sizeAttenuation),V.push(L.morphTargetsCount),V.push(L.morphAttributeCount),V.push(L.numDirLights),V.push(L.numPointLights),V.push(L.numSpotLights),V.push(L.numSpotLightMaps),V.push(L.numHemiLights),V.push(L.numRectAreaLights),V.push(L.numDirLightShadows),V.push(L.numPointLightShadows),V.push(L.numSpotLightShadows),V.push(L.numSpotLightShadowsWithMaps),V.push(L.numLightProbes),V.push(L.shadowMapType),V.push(L.toneMapping),V.push(L.numClippingPlanes),V.push(L.numClipIntersection),V.push(L.depthPacking)}function M(V,L){if(X.disableAll(),L.supportsVertexTextures)X.enable(0);if(L.instancing)X.enable(1);if(L.instancingColor)X.enable(2);if(L.instancingMorph)X.enable(3);if(L.matcap)X.enable(4);if(L.envMap)X.enable(5);if(L.normalMapObjectSpace)X.enable(6);if(L.normalMapTangentSpace)X.enable(7);if(L.clearcoat)X.enable(8);if(L.iridescence)X.enable(9);if(L.alphaTest)X.enable(10);if(L.vertexColors)X.enable(11);if(L.vertexAlphas)X.enable(12);if(L.vertexUv1s)X.enable(13);if(L.vertexUv2s)X.enable(14);if(L.vertexUv3s)X.enable(15);if(L.vertexTangents)X.enable(16);if(L.anisotropy)X.enable(17);if(L.alphaHash)X.enable(18);if(L.batching)X.enable(19);if(L.dispersion)X.enable(20);if(L.batchingColor)X.enable(21);if(V.push(X.mask),X.disableAll(),L.fog)X.enable(0);if(L.useFog)X.enable(1);if(L.flatShading)X.enable(2);if(L.logarithmicDepthBuffer)X.enable(3);if(L.reverseDepthBuffer)X.enable(4);if(L.skinning)X.enable(5);if(L.morphTargets)X.enable(6);if(L.morphNormals)X.enable(7);if(L.morphColors)X.enable(8);if(L.premultipliedAlpha)X.enable(9);if(L.shadowMapEnabled)X.enable(10);if(L.doubleSided)X.enable(11);if(L.flipSided)X.enable(12);if(L.useDepthPacking)X.enable(13);if(L.dithering)X.enable(14);if(L.transmission)X.enable(15);if(L.sheen)X.enable(16);if(L.opaque)X.enable(17);if(L.pointsUvs)X.enable(18);if(L.decodeVideoTexture)X.enable(19);if(L.decodeVideoTextureEmissive)X.enable(20);if(L.alphaToCoverage)X.enable(21);V.push(X.mask)}function B(V){let L=G[V.type],T;if(L){let x=U9[L];T=IK.clone(x.uniforms)}else T=V.uniforms;return T}function S(V,L){let T;for(let x=0,g=N.length;x<g;x++){let m=N[x];if(m.cacheKey===L){T=m,++T.usedTimes;break}}if(T===void 0)T=new W5(J,L,V,Y),N.push(T);return T}function C(V){if(--V.usedTimes===0){let L=N.indexOf(V);N[L]=N[N.length-1],N.pop(),V.destroy()}}function w(V){H.remove(V)}function f(){H.dispose()}return{getParameters:O,getProgramCacheKey:F,getUniforms:B,acquireProgram:S,releaseProgram:C,releaseShaderCache:w,programs:N,dispose:f}}function q5(){let J=new WeakMap;function Q(U){return J.has(U)}function $(U){let X=J.get(U);if(X===void 0)X={},J.set(U,X);return X}function Z(U){J.delete(U)}function K(U,X,H){J.get(U)[X]=H}function Y(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:Y}}function D5(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function eK(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function JY(){let J=[],Q=0,$=[],Z=[],K=[];function Y(){Q=0,$.length=0,Z.length=0,K.length=0}function U(q,D,E,G,R,O){let F=J[Q];if(F===void 0)F={id:q.id,object:q,geometry:D,material:E,groupOrder:G,renderOrder:q.renderOrder,z:R,group:O},J[Q]=F;else F.id=q.id,F.object=q,F.geometry=D,F.material=E,F.groupOrder=G,F.renderOrder=q.renderOrder,F.z=R,F.group=O;return Q++,F}function X(q,D,E,G,R,O){let F=U(q,D,E,G,R,O);if(E.transmission>0)Z.push(F);else if(E.transparent===!0)K.push(F);else $.push(F)}function H(q,D,E,G,R,O){let F=U(q,D,E,G,R,O);if(E.transmission>0)Z.unshift(F);else if(E.transparent===!0)K.unshift(F);else $.unshift(F)}function W(q,D){if($.length>1)$.sort(q||D5);if(Z.length>1)Z.sort(D||eK);if(K.length>1)K.sort(D||eK)}function N(){for(let q=Q,D=J.length;q<D;q++){let E=J[q];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:Y,push:X,unshift:H,finish:N,sort:W}}function E5(){let J=new WeakMap;function Q(Z,K){let Y=J.get(Z),U;if(Y===void 0)U=new JY,J.set(Z,[U]);else if(K>=Y.length)U=new JY,Y.push(U);else U=Y[K];return U}function $(){J=new WeakMap}return{get:Q,dispose:$}}function O5(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={direction:new P,color:new i0};break;case"SpotLight":$={position:new P,direction:new P,color:new i0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new P,color:new i0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new P,skyColor:new i0,groundColor:new i0};break;case"RectAreaLight":$={color:new i0,position:new P,halfWidth:new P,halfHeight:new P};break}return J[Q.id]=$,$}}}function F5(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var G5=0;function R5(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function M5(J){let Q=new O5,$=F5(),Z={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let W=0;W<9;W++)Z.probe.push(new P);let K=new P,Y=new N8,U=new N8;function X(W){let N=0,q=0,D=0;for(let V=0;V<9;V++)Z.probe[V].set(0,0,0);let E=0,G=0,R=0,O=0,F=0,I=0,M=0,B=0,S=0,C=0,w=0;W.sort(R5);for(let V=0,L=W.length;V<L;V++){let T=W[V],x=T.color,g=T.intensity,m=T.distance,s=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)N+=x.r*g,q+=x.g*g,D+=x.b*g;else if(T.isLightProbe){for(let d=0;d<9;d++)Z.probe[d].addScaledVector(T.sh.coefficients[d],g);w++}else if(T.isDirectionalLight){let d=Q.get(T);if(d.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let a=T.shadow,l=$.get(T);l.shadowIntensity=a.intensity,l.shadowBias=a.bias,l.shadowNormalBias=a.normalBias,l.shadowRadius=a.radius,l.shadowMapSize=a.mapSize,Z.directionalShadow[E]=l,Z.directionalShadowMap[E]=s,Z.directionalShadowMatrix[E]=T.shadow.matrix,I++}Z.directional[E]=d,E++}else if(T.isSpotLight){let d=Q.get(T);d.position.setFromMatrixPosition(T.matrixWorld),d.color.copy(x).multiplyScalar(g),d.distance=m,d.coneCos=Math.cos(T.angle),d.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),d.decay=T.decay,Z.spot[R]=d;let a=T.shadow;if(T.map){if(Z.spotLightMap[S]=T.map,S++,a.updateMatrices(T),T.castShadow)C++}if(Z.spotLightMatrix[R]=a.matrix,T.castShadow){let l=$.get(T);l.shadowIntensity=a.intensity,l.shadowBias=a.bias,l.shadowNormalBias=a.normalBias,l.shadowRadius=a.radius,l.shadowMapSize=a.mapSize,Z.spotShadow[R]=l,Z.spotShadowMap[R]=s,B++}R++}else if(T.isRectAreaLight){let d=Q.get(T);d.color.copy(x).multiplyScalar(g),d.halfWidth.set(T.width*0.5,0,0),d.halfHeight.set(0,T.height*0.5,0),Z.rectArea[O]=d,O++}else if(T.isPointLight){let d=Q.get(T);if(d.color.copy(T.color).multiplyScalar(T.intensity),d.distance=T.distance,d.decay=T.decay,T.castShadow){let a=T.shadow,l=$.get(T);l.shadowIntensity=a.intensity,l.shadowBias=a.bias,l.shadowNormalBias=a.normalBias,l.shadowRadius=a.radius,l.shadowMapSize=a.mapSize,l.shadowCameraNear=a.camera.near,l.shadowCameraFar=a.camera.far,Z.pointShadow[G]=l,Z.pointShadowMap[G]=s,Z.pointShadowMatrix[G]=T.shadow.matrix,M++}Z.point[G]=d,G++}else if(T.isHemisphereLight){let d=Q.get(T);d.skyColor.copy(T.color).multiplyScalar(g),d.groundColor.copy(T.groundColor).multiplyScalar(g),Z.hemi[F]=d,F++}}if(O>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=G0.LTC_FLOAT_1,Z.rectAreaLTC2=G0.LTC_FLOAT_2;else Z.rectAreaLTC1=G0.LTC_HALF_1,Z.rectAreaLTC2=G0.LTC_HALF_2;Z.ambient[0]=N,Z.ambient[1]=q,Z.ambient[2]=D;let f=Z.hash;if(f.directionalLength!==E||f.pointLength!==G||f.spotLength!==R||f.rectAreaLength!==O||f.hemiLength!==F||f.numDirectionalShadows!==I||f.numPointShadows!==M||f.numSpotShadows!==B||f.numSpotMaps!==S||f.numLightProbes!==w)Z.directional.length=E,Z.spot.length=R,Z.rectArea.length=O,Z.point.length=G,Z.hemi.length=F,Z.directionalShadow.length=I,Z.directionalShadowMap.length=I,Z.pointShadow.length=M,Z.pointShadowMap.length=M,Z.spotShadow.length=B,Z.spotShadowMap.length=B,Z.directionalShadowMatrix.length=I,Z.pointShadowMatrix.length=M,Z.spotLightMatrix.length=B+S-C,Z.spotLightMap.length=S,Z.numSpotLightShadowsWithMaps=C,Z.numLightProbes=w,f.directionalLength=E,f.pointLength=G,f.spotLength=R,f.rectAreaLength=O,f.hemiLength=F,f.numDirectionalShadows=I,f.numPointShadows=M,f.numSpotShadows=B,f.numSpotMaps=S,f.numLightProbes=w,Z.version=G5++}function H(W,N){let q=0,D=0,E=0,G=0,R=0,O=N.matrixWorldInverse;for(let F=0,I=W.length;F<I;F++){let M=W[F];if(M.isDirectionalLight){let B=Z.directional[q];B.direction.setFromMatrixPosition(M.matrixWorld),K.setFromMatrixPosition(M.target.matrixWorld),B.direction.sub(K),B.direction.transformDirection(O),q++}else if(M.isSpotLight){let B=Z.spot[E];B.position.setFromMatrixPosition(M.matrixWorld),B.position.applyMatrix4(O),B.direction.setFromMatrixPosition(M.matrixWorld),K.setFromMatrixPosition(M.target.matrixWorld),B.direction.sub(K),B.direction.transformDirection(O),E++}else if(M.isRectAreaLight){let B=Z.rectArea[G];B.position.setFromMatrixPosition(M.matrixWorld),B.position.applyMatrix4(O),U.identity(),Y.copy(M.matrixWorld),Y.premultiply(O),U.extractRotation(Y),B.halfWidth.set(M.width*0.5,0,0),B.halfHeight.set(0,M.height*0.5,0),B.halfWidth.applyMatrix4(U),B.halfHeight.applyMatrix4(U),G++}else if(M.isPointLight){let B=Z.point[D];B.position.setFromMatrixPosition(M.matrixWorld),B.position.applyMatrix4(O),D++}else if(M.isHemisphereLight){let B=Z.hemi[R];B.direction.setFromMatrixPosition(M.matrixWorld),B.direction.transformDirection(O),R++}}}return{setup:X,setupView:H,state:Z}}function QY(J){let Q=new M5(J),$=[],Z=[];function K(N){W.camera=N,$.length=0,Z.length=0}function Y(N){$.push(N)}function U(N){Z.push(N)}function X(){Q.setup($)}function H(N){Q.setupView($,N)}let W={lightsArray:$,shadowsArray:Z,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:K,state:W,setupLights:X,setupLightsView:H,pushLight:Y,pushShadow:U}}function V5(J){let Q=new WeakMap;function $(K,Y=0){let U=Q.get(K),X;if(U===void 0)X=new QY(J),Q.set(K,[X]);else if(Y>=U.length)X=new QY(J),U.push(X);else X=U[Y];return X}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var k5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L5=`uniform sampler2D shadow_pass;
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
}`;function z5(J,Q,$){let Z=new XJ,K=new W0,Y=new W0,U=new X8,X=new N$({depthPacking:WK}),H=new q$,W={},N=$.maxTextureSize,q={[R6]:f8,[f8]:R6,[x8]:x8},D=new Y9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W0},radius:{value:4}},vertexShader:k5,fragmentShader:L5}),E=D.clone();E.defines.HORIZONTAL_PASS=1;let G=new B8;G.setAttribute("position",new h8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new c(G,D),O=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qQ;let F=this.type;this.render=function(C,w,f){if(O.enabled===!1)return;if(O.autoUpdate===!1&&O.needsUpdate===!1)return;if(C.length===0)return;let V=J.getRenderTarget(),L=J.getActiveCubeFace(),T=J.getActiveMipmapLevel(),x=J.state;x.setBlending(P9),x.buffers.color.setClear(1,1,1,1),x.buffers.depth.setTest(!0),x.setScissorTest(!1);let g=F!==Z9&&this.type===Z9,m=F===Z9&&this.type!==Z9;for(let s=0,d=C.length;s<d;s++){let a=C[s],l=a.shadow;if(l===void 0){console.warn("THREE.WebGLShadowMap:",a,"has no shadow.");continue}if(l.autoUpdate===!1&&l.needsUpdate===!1)continue;K.copy(l.mapSize);let Y0=l.getFrameExtents();if(K.multiply(Y0),Y.copy(l.mapSize),K.x>N||K.y>N){if(K.x>N)Y.x=Math.floor(N/Y0.x),K.x=Y.x*Y0.x,l.mapSize.x=Y.x;if(K.y>N)Y.y=Math.floor(N/Y0.y),K.y=Y.y*Y0.y,l.mapSize.y=Y.y}if(l.map===null||g===!0||m===!0){let q0=this.type!==Z9?{minFilter:k6,magFilter:k6}:{};if(l.map!==null)l.map.dispose();l.map=new R9(K.x,K.y,q0),l.map.texture.name=a.name+".shadowMap",l.camera.updateProjectionMatrix()}J.setRenderTarget(l.map),J.clear();let U0=l.getViewportCount();for(let q0=0;q0<U0;q0++){let I0=l.getViewport(q0);U.set(Y.x*I0.x,Y.y*I0.y,Y.x*I0.z,Y.y*I0.w),x.viewport(U),l.updateMatrices(a,q0),Z=l.getFrustum(),B(w,f,l.camera,a,this.type)}if(l.isPointLightShadow!==!0&&this.type===Z9)I(l,f);l.needsUpdate=!1}F=this.type,O.needsUpdate=!1,J.setRenderTarget(V,L,T)};function I(C,w){let f=Q.update(R);if(D.defines.VSM_SAMPLES!==C.blurSamples)D.defines.VSM_SAMPLES=C.blurSamples,E.defines.VSM_SAMPLES=C.blurSamples,D.needsUpdate=!0,E.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new R9(K.x,K.y);D.uniforms.shadow_pass.value=C.map.texture,D.uniforms.resolution.value=C.mapSize,D.uniforms.radius.value=C.radius,J.setRenderTarget(C.mapPass),J.clear(),J.renderBufferDirect(w,null,f,D,R,null),E.uniforms.shadow_pass.value=C.mapPass.texture,E.uniforms.resolution.value=C.mapSize,E.uniforms.radius.value=C.radius,J.setRenderTarget(C.map),J.clear(),J.renderBufferDirect(w,null,f,E,R,null)}function M(C,w,f,V){let L=null,T=f.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(T!==void 0)L=T;else if(L=f.isPointLight===!0?H:X,J.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let x=L.uuid,g=w.uuid,m=W[x];if(m===void 0)m={},W[x]=m;let s=m[g];if(s===void 0)s=L.clone(),m[g]=s,w.addEventListener("dispose",S);L=s}if(L.visible=w.visible,L.wireframe=w.wireframe,V===Z9)L.side=w.shadowSide!==null?w.shadowSide:w.side;else L.side=w.shadowSide!==null?w.shadowSide:q[w.side];if(L.alphaMap=w.alphaMap,L.alphaTest=w.alphaTest,L.map=w.map,L.clipShadows=w.clipShadows,L.clippingPlanes=w.clippingPlanes,L.clipIntersection=w.clipIntersection,L.displacementMap=w.displacementMap,L.displacementScale=w.displacementScale,L.displacementBias=w.displacementBias,L.wireframeLinewidth=w.wireframeLinewidth,L.linewidth=w.linewidth,f.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let x=J.properties.get(L);x.light=f}return L}function B(C,w,f,V,L){if(C.visible===!1)return;if(C.layers.test(w.layers)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&L===Z9)&&(!C.frustumCulled||Z.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(f.matrixWorldInverse,C.matrixWorld);let g=Q.update(C),m=C.material;if(Array.isArray(m)){let s=g.groups;for(let d=0,a=s.length;d<a;d++){let l=s[d],Y0=m[l.materialIndex];if(Y0&&Y0.visible){let U0=M(C,Y0,V,L);C.onBeforeShadow(J,C,w,f,g,U0,l),J.renderBufferDirect(f,null,g,U0,C,l),C.onAfterShadow(J,C,w,f,g,U0,l)}}}else if(m.visible){let s=M(C,m,V,L);C.onBeforeShadow(J,C,w,f,g,s,null),J.renderBufferDirect(f,null,g,s,C,null),C.onAfterShadow(J,C,w,f,g,s,null)}}}let x=C.children;for(let g=0,m=x.length;g<m;g++)B(x[g],w,f,V,L)}function S(C){C.target.removeEventListener("dispose",S);for(let f in W){let V=W[f],L=C.target.uuid;if(L in V)V[L].dispose(),delete V[L]}}}var B5={[sJ]:nJ,[iJ]:rJ,[oJ]:tJ,[a6]:aJ,[nJ]:sJ,[rJ]:iJ,[tJ]:oJ,[aJ]:a6};function I5(J,Q){function $(){let y=!1,N0=new X8,r=null,e=new X8(0,0,0,0);return{setMask:function(z0){if(r!==z0&&!y)J.colorMask(z0,z0,z0,z0),r=z0},setLocked:function(z0){y=z0},setClear:function(z0,L0,l0,O8,I8){if(I8===!0)z0*=O8,L0*=O8,l0*=O8;if(N0.set(z0,L0,l0,O8),e.equals(N0)===!1)J.clearColor(z0,L0,l0,O8),e.copy(N0)},reset:function(){y=!1,r=null,e.set(-1,0,0,0)}}}function Z(){let y=!1,N0=!1,r=null,e=null,z0=null;return{setReversed:function(L0){if(N0!==L0){let l0=Q.get("EXT_clip_control");if(N0)l0.clipControlEXT(l0.LOWER_LEFT_EXT,l0.ZERO_TO_ONE_EXT);else l0.clipControlEXT(l0.LOWER_LEFT_EXT,l0.NEGATIVE_ONE_TO_ONE_EXT);let O8=z0;z0=null,this.setClear(O8)}N0=L0},getReversed:function(){return N0},setTest:function(L0){if(L0)Z0(J.DEPTH_TEST);else F0(J.DEPTH_TEST)},setMask:function(L0){if(r!==L0&&!y)J.depthMask(L0),r=L0},setFunc:function(L0){if(N0)L0=B5[L0];if(e!==L0){switch(L0){case sJ:J.depthFunc(J.NEVER);break;case nJ:J.depthFunc(J.ALWAYS);break;case iJ:J.depthFunc(J.LESS);break;case a6:J.depthFunc(J.LEQUAL);break;case oJ:J.depthFunc(J.EQUAL);break;case aJ:J.depthFunc(J.GEQUAL);break;case rJ:J.depthFunc(J.GREATER);break;case tJ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}e=L0}},setLocked:function(L0){y=L0},setClear:function(L0){if(z0!==L0){if(N0)L0=1-L0;J.clearDepth(L0),z0=L0}},reset:function(){y=!1,r=null,e=null,z0=null,N0=!1}}}function K(){let y=!1,N0=null,r=null,e=null,z0=null,L0=null,l0=null,O8=null,I8=null;return{setTest:function($8){if(!y)if($8)Z0(J.STENCIL_TEST);else F0(J.STENCIL_TEST)},setMask:function($8){if(N0!==$8&&!y)J.stencilMask($8),N0=$8},setFunc:function($8,X9,$9){if(r!==$8||e!==X9||z0!==$9)J.stencilFunc($8,X9,$9),r=$8,e=X9,z0=$9},setOp:function($8,X9,$9){if(L0!==$8||l0!==X9||O8!==$9)J.stencilOp($8,X9,$9),L0=$8,l0=X9,O8=$9},setLocked:function($8){y=$8},setClear:function($8){if(I8!==$8)J.clearStencil($8),I8=$8},reset:function(){y=!1,N0=null,r=null,e=null,z0=null,L0=null,l0=null,O8=null,I8=null}}}let Y=new $,U=new Z,X=new K,H=new WeakMap,W=new WeakMap,N={},q={},D=new WeakMap,E=[],G=null,R=!1,O=null,F=null,I=null,M=null,B=null,S=null,C=null,w=new i0(0,0,0),f=0,V=!1,L=null,T=null,x=null,g=null,m=null,s=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),d=!1,a=0,l=J.getParameter(J.VERSION);if(l.indexOf("WebGL")!==-1)a=parseFloat(/^WebGL (\d)/.exec(l)[1]),d=a>=1;else if(l.indexOf("OpenGL ES")!==-1)a=parseFloat(/^OpenGL ES (\d)/.exec(l)[1]),d=a>=2;let Y0=null,U0={},q0=J.getParameter(J.SCISSOR_BOX),I0=J.getParameter(J.VIEWPORT),j=new X8().fromArray(q0),n=new X8().fromArray(I0);function H0(y,N0,r,e){let z0=new Uint8Array(4),L0=J.createTexture();J.bindTexture(y,L0),J.texParameteri(y,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(y,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let l0=0;l0<r;l0++)if(y===J.TEXTURE_3D||y===J.TEXTURE_2D_ARRAY)J.texImage3D(N0,0,J.RGBA,1,1,e,0,J.RGBA,J.UNSIGNED_BYTE,z0);else J.texImage2D(N0+l0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,z0);return L0}let E0={};E0[J.TEXTURE_2D]=H0(J.TEXTURE_2D,J.TEXTURE_2D,1),E0[J.TEXTURE_CUBE_MAP]=H0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),E0[J.TEXTURE_2D_ARRAY]=H0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),E0[J.TEXTURE_3D]=H0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),Y.setClear(0,0,0,1),U.setClear(1),X.setClear(0),Z0(J.DEPTH_TEST),U.setFunc(a6),k0(!1),J0(NQ),Z0(J.CULL_FACE),M0(P9);function Z0(y){if(N[y]!==!0)J.enable(y),N[y]=!0}function F0(y){if(N[y]!==!1)J.disable(y),N[y]=!1}function y0(y,N0){if(q[y]!==N0){if(J.bindFramebuffer(y,N0),q[y]=N0,y===J.DRAW_FRAMEBUFFER)q[J.FRAMEBUFFER]=N0;if(y===J.FRAMEBUFFER)q[J.DRAW_FRAMEBUFFER]=N0;return!0}return!1}function S0(y,N0){let r=E,e=!1;if(y){if(r=D.get(N0),r===void 0)r=[],D.set(N0,r);let z0=y.textures;if(r.length!==z0.length||r[0]!==J.COLOR_ATTACHMENT0){for(let L0=0,l0=z0.length;L0<l0;L0++)r[L0]=J.COLOR_ATTACHMENT0+L0;r.length=z0.length,e=!0}}else if(r[0]!==J.BACK)r[0]=J.BACK,e=!0;if(e)J.drawBuffers(r)}function o(y){if(G!==y)return J.useProgram(y),G=y,!0;return!1}let K0={[M6]:J.FUNC_ADD,[LZ]:J.FUNC_SUBTRACT,[zZ]:J.FUNC_REVERSE_SUBTRACT};K0[BZ]=J.MIN,K0[IZ]=J.MAX;let _={[CZ]:J.ZERO,[_Z]:J.ONE,[wZ]:J.SRC_COLOR,[AZ]:J.SRC_ALPHA,[vZ]:J.SRC_ALPHA_SATURATE,[yZ]:J.DST_COLOR,[SZ]:J.DST_ALPHA,[PZ]:J.ONE_MINUS_SRC_COLOR,[TZ]:J.ONE_MINUS_SRC_ALPHA,[fZ]:J.ONE_MINUS_DST_COLOR,[jZ]:J.ONE_MINUS_DST_ALPHA,[hZ]:J.CONSTANT_COLOR,[xZ]:J.ONE_MINUS_CONSTANT_COLOR,[bZ]:J.CONSTANT_ALPHA,[gZ]:J.ONE_MINUS_CONSTANT_ALPHA};function M0(y,N0,r,e,z0,L0,l0,O8,I8,$8){if(y===P9){if(R===!0)F0(J.BLEND),R=!1;return}if(R===!1)Z0(J.BLEND),R=!0;if(y!==kZ){if(y!==O||$8!==V){if(F!==M6||B!==M6)J.blendEquation(J.FUNC_ADD),F=M6,B=M6;if($8)switch(y){case o6:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case DQ:J.blendFunc(J.ONE,J.ONE);break;case EQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case OQ:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",y);break}else switch(y){case o6:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case DQ:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case EQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case OQ:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",y);break}I=null,M=null,S=null,C=null,w.set(0,0,0),f=0,O=y,V=$8}return}if(z0=z0||N0,L0=L0||r,l0=l0||e,N0!==F||z0!==B)J.blendEquationSeparate(K0[N0],K0[z0]),F=N0,B=z0;if(r!==I||e!==M||L0!==S||l0!==C)J.blendFuncSeparate(_[r],_[e],_[L0],_[l0]),I=r,M=e,S=L0,C=l0;if(O8.equals(w)===!1||I8!==f)J.blendColor(O8.r,O8.g,O8.b,I8),w.copy(O8),f=I8;O=y,V=!1}function $0(y,N0){y.side===x8?F0(J.CULL_FACE):Z0(J.CULL_FACE);let r=y.side===f8;if(N0)r=!r;k0(r),y.blending===o6&&y.transparent===!1?M0(P9):M0(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),U.setFunc(y.depthFunc),U.setTest(y.depthTest),U.setMask(y.depthWrite),Y.setMask(y.colorWrite);let e=y.stencilWrite;if(X.setTest(e),e)X.setMask(y.stencilWriteMask),X.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),X.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass);O0(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?Z0(J.SAMPLE_ALPHA_TO_COVERAGE):F0(J.SAMPLE_ALPHA_TO_COVERAGE)}function k0(y){if(L!==y){if(y)J.frontFace(J.CW);else J.frontFace(J.CCW);L=y}}function J0(y){if(y!==MZ){if(Z0(J.CULL_FACE),y!==T)if(y===NQ)J.cullFace(J.BACK);else if(y===VZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else F0(J.CULL_FACE);T=y}function j0(y){if(y!==x){if(d)J.lineWidth(y);x=y}}function O0(y,N0,r){if(y){if(Z0(J.POLYGON_OFFSET_FILL),g!==N0||m!==r)J.polygonOffset(N0,r),g=N0,m=r}else F0(J.POLYGON_OFFSET_FILL)}function P0(y){if(y)Z0(J.SCISSOR_TEST);else F0(J.SCISSOR_TEST)}function A(y){if(y===void 0)y=J.TEXTURE0+s-1;if(Y0!==y)J.activeTexture(y),Y0=y}function k(y,N0,r){if(r===void 0)if(Y0===null)r=J.TEXTURE0+s-1;else r=Y0;let e=U0[r];if(e===void 0)e={type:void 0,texture:void 0},U0[r]=e;if(e.type!==y||e.texture!==N0){if(Y0!==r)J.activeTexture(r),Y0=r;J.bindTexture(y,N0||E0[y]),e.type=y,e.texture=N0}}function b(){let y=U0[Y0];if(y!==void 0&&y.type!==void 0)J.bindTexture(y.type,null),y.type=void 0,y.texture=void 0}function t(){try{J.compressedTexImage2D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function Q0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function i(){try{J.texSubImage2D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function f0(){try{J.texSubImage3D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function R0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function B0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function g0(){try{J.texStorage2D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function D0(){try{J.texStorage3D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function C0(){try{J.texImage2D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function n0(){try{J.texImage3D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function x0(y){if(j.equals(y)===!1)J.scissor(y.x,y.y,y.z,y.w),j.copy(y)}function A0(y){if(n.equals(y)===!1)J.viewport(y.x,y.y,y.z,y.w),n.copy(y)}function d0(y,N0){let r=W.get(N0);if(r===void 0)r=new WeakMap,W.set(N0,r);let e=r.get(y);if(e===void 0)e=J.getUniformBlockIndex(N0,y.name),r.set(y,e)}function s0(y,N0){let e=W.get(N0).get(y);if(H.get(N0)!==e)J.uniformBlockBinding(N0,e,y.__bindingPointIndex),H.set(N0,e)}function D8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),U.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),N={},Y0=null,U0={},q={},D=new WeakMap,E=[],G=null,R=!1,O=null,F=null,I=null,M=null,B=null,S=null,C=null,w=new i0(0,0,0),f=0,V=!1,L=null,T=null,x=null,g=null,m=null,j.set(0,0,J.canvas.width,J.canvas.height),n.set(0,0,J.canvas.width,J.canvas.height),Y.reset(),U.reset(),X.reset()}return{buffers:{color:Y,depth:U,stencil:X},enable:Z0,disable:F0,bindFramebuffer:y0,drawBuffers:S0,useProgram:o,setBlending:M0,setMaterial:$0,setFlipSided:k0,setCullFace:J0,setLineWidth:j0,setPolygonOffset:O0,setScissorTest:P0,activeTexture:A,bindTexture:k,unbindTexture:b,compressedTexImage2D:t,compressedTexImage3D:Q0,texImage2D:C0,texImage3D:n0,updateUBOMapping:d0,uniformBlockBinding:s0,texStorage2D:g0,texStorage3D:D0,texSubImage2D:i,texSubImage3D:f0,compressedTexSubImage2D:R0,compressedTexSubImage3D:B0,scissor:x0,viewport:A0,reset:D8}}function C5(J,Q,$,Z,K,Y,U){let X=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,H=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),W=new W0,N=new WeakMap,q,D=new WeakMap,E=!1;try{E=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function G(A,k){return E?new OffscreenCanvas(A,k):c6("canvas")}function R(A,k,b){let t=1,Q0=P0(A);if(Q0.width>b||Q0.height>b)t=b/Math.max(Q0.width,Q0.height);if(t<1)if(typeof HTMLImageElement!=="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&A instanceof VideoFrame){let i=Math.floor(t*Q0.width),f0=Math.floor(t*Q0.height);if(q===void 0)q=G(i,f0);let R0=k?G(i,f0):q;return R0.width=i,R0.height=f0,R0.getContext("2d").drawImage(A,0,0,i,f0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q0.width+"x"+Q0.height+") to ("+i+"x"+f0+")."),R0}else{if("data"in A)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q0.width+"x"+Q0.height+").");return A}return A}function O(A){return A.generateMipmaps}function F(A){J.generateMipmap(A)}function I(A){if(A.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function M(A,k,b,t,Q0=!1){if(A!==null){if(J[A]!==void 0)return J[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let i=k;if(k===J.RED){if(b===J.FLOAT)i=J.R32F;if(b===J.HALF_FLOAT)i=J.R16F;if(b===J.UNSIGNED_BYTE)i=J.R8}if(k===J.RED_INTEGER){if(b===J.UNSIGNED_BYTE)i=J.R8UI;if(b===J.UNSIGNED_SHORT)i=J.R16UI;if(b===J.UNSIGNED_INT)i=J.R32UI;if(b===J.BYTE)i=J.R8I;if(b===J.SHORT)i=J.R16I;if(b===J.INT)i=J.R32I}if(k===J.RG){if(b===J.FLOAT)i=J.RG32F;if(b===J.HALF_FLOAT)i=J.RG16F;if(b===J.UNSIGNED_BYTE)i=J.RG8}if(k===J.RG_INTEGER){if(b===J.UNSIGNED_BYTE)i=J.RG8UI;if(b===J.UNSIGNED_SHORT)i=J.RG16UI;if(b===J.UNSIGNED_INT)i=J.RG32UI;if(b===J.BYTE)i=J.RG8I;if(b===J.SHORT)i=J.RG16I;if(b===J.INT)i=J.RG32I}if(k===J.RGB_INTEGER){if(b===J.UNSIGNED_BYTE)i=J.RGB8UI;if(b===J.UNSIGNED_SHORT)i=J.RGB16UI;if(b===J.UNSIGNED_INT)i=J.RGB32UI;if(b===J.BYTE)i=J.RGB8I;if(b===J.SHORT)i=J.RGB16I;if(b===J.INT)i=J.RGB32I}if(k===J.RGBA_INTEGER){if(b===J.UNSIGNED_BYTE)i=J.RGBA8UI;if(b===J.UNSIGNED_SHORT)i=J.RGBA16UI;if(b===J.UNSIGNED_INT)i=J.RGBA32UI;if(b===J.BYTE)i=J.RGBA8I;if(b===J.SHORT)i=J.RGBA16I;if(b===J.INT)i=J.RGBA32I}if(k===J.RGB){if(b===J.UNSIGNED_INT_5_9_9_9_REV)i=J.RGB9_E5}if(k===J.RGBA){let f0=Q0?nQ:t0.getTransfer(t);if(b===J.FLOAT)i=J.RGBA32F;if(b===J.HALF_FLOAT)i=J.RGBA16F;if(b===J.UNSIGNED_BYTE)i=f0===H8?J.SRGB8_ALPHA8:J.RGBA8;if(b===J.UNSIGNED_SHORT_4_4_4_4)i=J.RGBA4;if(b===J.UNSIGNED_SHORT_5_5_5_1)i=J.RGB5_A1}if(i===J.R16F||i===J.R32F||i===J.RG16F||i===J.RG32F||i===J.RGBA16F||i===J.RGBA32F)Q.get("EXT_color_buffer_float");return i}function B(A,k){let b;if(A){if(k===null||k===z6||k===B6)b=J.DEPTH24_STENCIL8;else if(k===T9)b=J.DEPTH32F_STENCIL8;else if(k===JJ)b=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(k===null||k===z6||k===B6)b=J.DEPTH_COMPONENT24;else if(k===T9)b=J.DEPTH_COMPONENT32F;else if(k===JJ)b=J.DEPTH_COMPONENT16;return b}function S(A,k){if(O(A)===!0||A.isFramebufferTexture&&A.minFilter!==k6&&A.minFilter!==p9)return Math.log2(Math.max(k.width,k.height))+1;else if(A.mipmaps!==void 0&&A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return k.mipmaps.length;else return 1}function C(A){let k=A.target;if(k.removeEventListener("dispose",C),f(k),k.isVideoTexture)N.delete(k)}function w(A){let k=A.target;k.removeEventListener("dispose",w),L(k)}function f(A){let k=Z.get(A);if(k.__webglInit===void 0)return;let b=A.source,t=D.get(b);if(t){let Q0=t[k.__cacheKey];if(Q0.usedTimes--,Q0.usedTimes===0)V(A);if(Object.keys(t).length===0)D.delete(b)}Z.remove(A)}function V(A){let k=Z.get(A);J.deleteTexture(k.__webglTexture);let b=A.source,t=D.get(b);delete t[k.__cacheKey],U.memory.textures--}function L(A){let k=Z.get(A);if(A.depthTexture)A.depthTexture.dispose(),Z.remove(A.depthTexture);if(A.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(k.__webglFramebuffer[t]))for(let Q0=0;Q0<k.__webglFramebuffer[t].length;Q0++)J.deleteFramebuffer(k.__webglFramebuffer[t][Q0]);else J.deleteFramebuffer(k.__webglFramebuffer[t]);if(k.__webglDepthbuffer)J.deleteRenderbuffer(k.__webglDepthbuffer[t])}else{if(Array.isArray(k.__webglFramebuffer))for(let t=0;t<k.__webglFramebuffer.length;t++)J.deleteFramebuffer(k.__webglFramebuffer[t]);else J.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer)J.deleteRenderbuffer(k.__webglDepthbuffer);if(k.__webglMultisampledFramebuffer)J.deleteFramebuffer(k.__webglMultisampledFramebuffer);if(k.__webglColorRenderbuffer){for(let t=0;t<k.__webglColorRenderbuffer.length;t++)if(k.__webglColorRenderbuffer[t])J.deleteRenderbuffer(k.__webglColorRenderbuffer[t])}if(k.__webglDepthRenderbuffer)J.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let b=A.textures;for(let t=0,Q0=b.length;t<Q0;t++){let i=Z.get(b[t]);if(i.__webglTexture)J.deleteTexture(i.__webglTexture),U.memory.textures--;Z.remove(b[t])}Z.remove(A)}let T=0;function x(){T=0}function g(){let A=T;if(A>=K.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+K.maxTextures);return T+=1,A}function m(A){let k=[];return k.push(A.wrapS),k.push(A.wrapT),k.push(A.wrapR||0),k.push(A.magFilter),k.push(A.minFilter),k.push(A.anisotropy),k.push(A.internalFormat),k.push(A.format),k.push(A.type),k.push(A.generateMipmaps),k.push(A.premultiplyAlpha),k.push(A.flipY),k.push(A.unpackAlignment),k.push(A.colorSpace),k.join()}function s(A,k){let b=Z.get(A);if(A.isVideoTexture)j0(A);if(A.isRenderTargetTexture===!1&&A.version>0&&b.__version!==A.version){let t=A.image;if(t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{n(b,A,k);return}}$.bindTexture(J.TEXTURE_2D,b.__webglTexture,J.TEXTURE0+k)}function d(A,k){let b=Z.get(A);if(A.version>0&&b.__version!==A.version){n(b,A,k);return}$.bindTexture(J.TEXTURE_2D_ARRAY,b.__webglTexture,J.TEXTURE0+k)}function a(A,k){let b=Z.get(A);if(A.version>0&&b.__version!==A.version){n(b,A,k);return}$.bindTexture(J.TEXTURE_3D,b.__webglTexture,J.TEXTURE0+k)}function l(A,k){let b=Z.get(A);if(A.version>0&&b.__version!==A.version){H0(b,A,k);return}$.bindTexture(J.TEXTURE_CUBE_MAP,b.__webglTexture,J.TEXTURE0+k)}let Y0={[t6]:J.REPEAT,[oZ]:J.CLAMP_TO_EDGE,[aZ]:J.MIRRORED_REPEAT},U0={[k6]:J.NEAREST,[rZ]:J.NEAREST_MIPMAP_NEAREST,[e6]:J.NEAREST_MIPMAP_LINEAR,[p9]:J.LINEAR,[$7]:J.LINEAR_MIPMAP_NEAREST,[L6]:J.LINEAR_MIPMAP_LINEAR},q0={[qK]:J.NEVER,[RK]:J.ALWAYS,[DK]:J.LESS,[iQ]:J.LEQUAL,[EK]:J.EQUAL,[GK]:J.GEQUAL,[OK]:J.GREATER,[FK]:J.NOTEQUAL};function I0(A,k){if(k.type===T9&&Q.has("OES_texture_float_linear")===!1&&(k.magFilter===p9||k.magFilter===$7||k.magFilter===e6||k.magFilter===L6||k.minFilter===p9||k.minFilter===$7||k.minFilter===e6||k.minFilter===L6))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(A,J.TEXTURE_WRAP_S,Y0[k.wrapS]),J.texParameteri(A,J.TEXTURE_WRAP_T,Y0[k.wrapT]),A===J.TEXTURE_3D||A===J.TEXTURE_2D_ARRAY)J.texParameteri(A,J.TEXTURE_WRAP_R,Y0[k.wrapR]);if(J.texParameteri(A,J.TEXTURE_MAG_FILTER,U0[k.magFilter]),J.texParameteri(A,J.TEXTURE_MIN_FILTER,U0[k.minFilter]),k.compareFunction)J.texParameteri(A,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(A,J.TEXTURE_COMPARE_FUNC,q0[k.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===k6)return;if(k.minFilter!==e6&&k.minFilter!==L6)return;if(k.type===T9&&Q.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||Z.get(k).__currentAnisotropy){let b=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(A,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,K.getMaxAnisotropy())),Z.get(k).__currentAnisotropy=k.anisotropy}}}function j(A,k){let b=!1;if(A.__webglInit===void 0)A.__webglInit=!0,k.addEventListener("dispose",C);let t=k.source,Q0=D.get(t);if(Q0===void 0)Q0={},D.set(t,Q0);let i=m(k);if(i!==A.__cacheKey){if(Q0[i]===void 0)Q0[i]={texture:J.createTexture(),usedTimes:0},U.memory.textures++,b=!0;Q0[i].usedTimes++;let f0=Q0[A.__cacheKey];if(f0!==void 0){if(Q0[A.__cacheKey].usedTimes--,f0.usedTimes===0)V(k)}A.__cacheKey=i,A.__webglTexture=Q0[i].texture}return b}function n(A,k,b){let t=J.TEXTURE_2D;if(k.isDataArrayTexture||k.isCompressedArrayTexture)t=J.TEXTURE_2D_ARRAY;if(k.isData3DTexture)t=J.TEXTURE_3D;let Q0=j(A,k),i=k.source;$.bindTexture(t,A.__webglTexture,J.TEXTURE0+b);let f0=Z.get(i);if(i.version!==f0.__version||Q0===!0){$.activeTexture(J.TEXTURE0+b);let R0=t0.getPrimaries(t0.workingColorSpace),B0=k.colorSpace===m9?null:t0.getPrimaries(k.colorSpace),g0=k.colorSpace===m9||R0===B0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,k.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,k.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,g0);let D0=R(k.image,!1,K.maxTextureSize);D0=O0(k,D0);let C0=Y.convert(k.format,k.colorSpace),n0=Y.convert(k.type),x0=M(k.internalFormat,C0,n0,k.colorSpace,k.isVideoTexture);I0(t,k);let A0,d0=k.mipmaps,s0=k.isVideoTexture!==!0,D8=f0.__version===void 0||Q0===!0,y=i.dataReady,N0=S(k,D0);if(k.isDepthTexture){if(x0=B(k.format===$J,k.type),D8)if(s0)$.texStorage2D(J.TEXTURE_2D,1,x0,D0.width,D0.height);else $.texImage2D(J.TEXTURE_2D,0,x0,D0.width,D0.height,0,C0,n0,null)}else if(k.isDataTexture)if(d0.length>0){if(s0&&D8)$.texStorage2D(J.TEXTURE_2D,N0,x0,d0[0].width,d0[0].height);for(let r=0,e=d0.length;r<e;r++)if(A0=d0[r],s0){if(y)$.texSubImage2D(J.TEXTURE_2D,r,0,0,A0.width,A0.height,C0,n0,A0.data)}else $.texImage2D(J.TEXTURE_2D,r,x0,A0.width,A0.height,0,C0,n0,A0.data);k.generateMipmaps=!1}else if(s0){if(D8)$.texStorage2D(J.TEXTURE_2D,N0,x0,D0.width,D0.height);if(y)$.texSubImage2D(J.TEXTURE_2D,0,0,0,D0.width,D0.height,C0,n0,D0.data)}else $.texImage2D(J.TEXTURE_2D,0,x0,D0.width,D0.height,0,C0,n0,D0.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){if(s0&&D8)$.texStorage3D(J.TEXTURE_2D_ARRAY,N0,x0,d0[0].width,d0[0].height,D0.depth);for(let r=0,e=d0.length;r<e;r++)if(A0=d0[r],k.format!==K9)if(C0!==null)if(s0){if(y)if(k.layerUpdates.size>0){let z0=I$(A0.width,A0.height,k.format,k.type);for(let L0 of k.layerUpdates){let l0=A0.data.subarray(L0*z0/A0.data.BYTES_PER_ELEMENT,(L0+1)*z0/A0.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,r,0,0,L0,A0.width,A0.height,1,C0,l0)}k.clearLayerUpdates()}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,r,0,0,0,A0.width,A0.height,D0.depth,C0,A0.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,r,x0,A0.width,A0.height,D0.depth,0,A0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(s0){if(y)$.texSubImage3D(J.TEXTURE_2D_ARRAY,r,0,0,0,A0.width,A0.height,D0.depth,C0,n0,A0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,r,x0,A0.width,A0.height,D0.depth,0,C0,n0,A0.data)}else{if(s0&&D8)$.texStorage2D(J.TEXTURE_2D,N0,x0,d0[0].width,d0[0].height);for(let r=0,e=d0.length;r<e;r++)if(A0=d0[r],k.format!==K9)if(C0!==null)if(s0){if(y)$.compressedTexSubImage2D(J.TEXTURE_2D,r,0,0,A0.width,A0.height,C0,A0.data)}else $.compressedTexImage2D(J.TEXTURE_2D,r,x0,A0.width,A0.height,0,A0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(s0){if(y)$.texSubImage2D(J.TEXTURE_2D,r,0,0,A0.width,A0.height,C0,n0,A0.data)}else $.texImage2D(J.TEXTURE_2D,r,x0,A0.width,A0.height,0,C0,n0,A0.data)}else if(k.isDataArrayTexture)if(s0){if(D8)$.texStorage3D(J.TEXTURE_2D_ARRAY,N0,x0,D0.width,D0.height,D0.depth);if(y)if(k.layerUpdates.size>0){let r=I$(D0.width,D0.height,k.format,k.type);for(let e of k.layerUpdates){let z0=D0.data.subarray(e*r/D0.data.BYTES_PER_ELEMENT,(e+1)*r/D0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,e,D0.width,D0.height,1,C0,n0,z0)}k.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,D0.width,D0.height,D0.depth,C0,n0,D0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,x0,D0.width,D0.height,D0.depth,0,C0,n0,D0.data);else if(k.isData3DTexture)if(s0){if(D8)$.texStorage3D(J.TEXTURE_3D,N0,x0,D0.width,D0.height,D0.depth);if(y)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,D0.width,D0.height,D0.depth,C0,n0,D0.data)}else $.texImage3D(J.TEXTURE_3D,0,x0,D0.width,D0.height,D0.depth,0,C0,n0,D0.data);else if(k.isFramebufferTexture){if(D8)if(s0)$.texStorage2D(J.TEXTURE_2D,N0,x0,D0.width,D0.height);else{let{width:r,height:e}=D0;for(let z0=0;z0<N0;z0++)$.texImage2D(J.TEXTURE_2D,z0,x0,r,e,0,C0,n0,null),r>>=1,e>>=1}}else if(d0.length>0){if(s0&&D8){let r=P0(d0[0]);$.texStorage2D(J.TEXTURE_2D,N0,x0,r.width,r.height)}for(let r=0,e=d0.length;r<e;r++)if(A0=d0[r],s0){if(y)$.texSubImage2D(J.TEXTURE_2D,r,0,0,C0,n0,A0)}else $.texImage2D(J.TEXTURE_2D,r,x0,C0,n0,A0);k.generateMipmaps=!1}else if(s0){if(D8){let r=P0(D0);$.texStorage2D(J.TEXTURE_2D,N0,x0,r.width,r.height)}if(y)$.texSubImage2D(J.TEXTURE_2D,0,0,0,C0,n0,D0)}else $.texImage2D(J.TEXTURE_2D,0,x0,C0,n0,D0);if(O(k))F(t);if(f0.__version=i.version,k.onUpdate)k.onUpdate(k)}A.__version=k.version}function H0(A,k,b){if(k.image.length!==6)return;let t=j(A,k),Q0=k.source;$.bindTexture(J.TEXTURE_CUBE_MAP,A.__webglTexture,J.TEXTURE0+b);let i=Z.get(Q0);if(Q0.version!==i.__version||t===!0){$.activeTexture(J.TEXTURE0+b);let f0=t0.getPrimaries(t0.workingColorSpace),R0=k.colorSpace===m9?null:t0.getPrimaries(k.colorSpace),B0=k.colorSpace===m9||f0===R0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,k.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,k.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,B0);let g0=k.isCompressedTexture||k.image[0].isCompressedTexture,D0=k.image[0]&&k.image[0].isDataTexture,C0=[];for(let e=0;e<6;e++){if(!g0&&!D0)C0[e]=R(k.image[e],!0,K.maxCubemapSize);else C0[e]=D0?k.image[e].image:k.image[e];C0[e]=O0(k,C0[e])}let n0=C0[0],x0=Y.convert(k.format,k.colorSpace),A0=Y.convert(k.type),d0=M(k.internalFormat,x0,A0,k.colorSpace),s0=k.isVideoTexture!==!0,D8=i.__version===void 0||t===!0,y=Q0.dataReady,N0=S(k,n0);I0(J.TEXTURE_CUBE_MAP,k);let r;if(g0){if(s0&&D8)$.texStorage2D(J.TEXTURE_CUBE_MAP,N0,d0,n0.width,n0.height);for(let e=0;e<6;e++){r=C0[e].mipmaps;for(let z0=0;z0<r.length;z0++){let L0=r[z0];if(k.format!==K9)if(x0!==null)if(s0){if(y)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,z0,0,0,L0.width,L0.height,x0,L0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,z0,d0,L0.width,L0.height,0,L0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(s0){if(y)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,z0,0,0,L0.width,L0.height,x0,A0,L0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,z0,d0,L0.width,L0.height,0,x0,A0,L0.data)}}}else{if(r=k.mipmaps,s0&&D8){if(r.length>0)N0++;let e=P0(C0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,N0,d0,e.width,e.height)}for(let e=0;e<6;e++)if(D0){if(s0){if(y)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,C0[e].width,C0[e].height,x0,A0,C0[e].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,d0,C0[e].width,C0[e].height,0,x0,A0,C0[e].data);for(let z0=0;z0<r.length;z0++){let l0=r[z0].image[e].image;if(s0){if(y)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,z0+1,0,0,l0.width,l0.height,x0,A0,l0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,z0+1,d0,l0.width,l0.height,0,x0,A0,l0.data)}}else{if(s0){if(y)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,x0,A0,C0[e])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,d0,x0,A0,C0[e]);for(let z0=0;z0<r.length;z0++){let L0=r[z0];if(s0){if(y)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,z0+1,0,0,x0,A0,L0.image[e])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,z0+1,d0,x0,A0,L0.image[e])}}}if(O(k))F(J.TEXTURE_CUBE_MAP);if(i.__version=Q0.version,k.onUpdate)k.onUpdate(k)}A.__version=k.version}function E0(A,k,b,t,Q0,i){let f0=Y.convert(b.format,b.colorSpace),R0=Y.convert(b.type),B0=M(b.internalFormat,f0,R0,b.colorSpace),g0=Z.get(k),D0=Z.get(b);if(D0.__renderTarget=k,!g0.__hasExternalTextures){let C0=Math.max(1,k.width>>i),n0=Math.max(1,k.height>>i);if(Q0===J.TEXTURE_3D||Q0===J.TEXTURE_2D_ARRAY)$.texImage3D(Q0,i,B0,C0,n0,k.depth,0,f0,R0,null);else $.texImage2D(Q0,i,B0,C0,n0,0,f0,R0,null)}if($.bindFramebuffer(J.FRAMEBUFFER,A),J0(k))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,t,Q0,D0.__webglTexture,0,k0(k));else if(Q0===J.TEXTURE_2D||Q0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&Q0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,t,Q0,D0.__webglTexture,i);$.bindFramebuffer(J.FRAMEBUFFER,null)}function Z0(A,k,b){if(J.bindRenderbuffer(J.RENDERBUFFER,A),k.depthBuffer){let t=k.depthTexture,Q0=t&&t.isDepthTexture?t.type:null,i=B(k.stencilBuffer,Q0),f0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,R0=k0(k);if(J0(k))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,R0,i,k.width,k.height);else if(b)J.renderbufferStorageMultisample(J.RENDERBUFFER,R0,i,k.width,k.height);else J.renderbufferStorage(J.RENDERBUFFER,i,k.width,k.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,f0,J.RENDERBUFFER,A)}else{let t=k.textures;for(let Q0=0;Q0<t.length;Q0++){let i=t[Q0],f0=Y.convert(i.format,i.colorSpace),R0=Y.convert(i.type),B0=M(i.internalFormat,f0,R0,i.colorSpace),g0=k0(k);if(b&&J0(k)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,g0,B0,k.width,k.height);else if(J0(k))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,g0,B0,k.width,k.height);else J.renderbufferStorage(J.RENDERBUFFER,B0,k.width,k.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function F0(A,k){if(k&&k.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if($.bindFramebuffer(J.FRAMEBUFFER,A),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let t=Z.get(k.depthTexture);if(t.__renderTarget=k,!t.__webglTexture||k.depthTexture.image.width!==k.width||k.depthTexture.image.height!==k.height)k.depthTexture.image.width=k.width,k.depthTexture.image.height=k.height,k.depthTexture.needsUpdate=!0;s(k.depthTexture,0);let Q0=t.__webglTexture,i=k0(k);if(k.depthTexture.format===Z7)if(J0(k))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,Q0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,Q0,0);else if(k.depthTexture.format===$J)if(J0(k))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,Q0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,Q0,0);else throw new Error("Unknown depthTexture format")}function y0(A){let k=Z.get(A),b=A.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==A.depthTexture){let t=A.depthTexture;if(k.__depthDisposeCallback)k.__depthDisposeCallback();if(t){let Q0=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,t.removeEventListener("dispose",Q0)};t.addEventListener("dispose",Q0),k.__depthDisposeCallback=Q0}k.__boundDepthTexture=t}if(A.depthTexture&&!k.__autoAllocateDepthBuffer){if(b)throw new Error("target.depthTexture not supported in Cube render targets");F0(k.__webglFramebuffer,A)}else if(b){k.__webglDepthbuffer=[];for(let t=0;t<6;t++)if($.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer[t]),k.__webglDepthbuffer[t]===void 0)k.__webglDepthbuffer[t]=J.createRenderbuffer(),Z0(k.__webglDepthbuffer[t],A,!1);else{let Q0=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,i=k.__webglDepthbuffer[t];J.bindRenderbuffer(J.RENDERBUFFER,i),J.framebufferRenderbuffer(J.FRAMEBUFFER,Q0,J.RENDERBUFFER,i)}}else if($.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=J.createRenderbuffer(),Z0(k.__webglDepthbuffer,A,!1);else{let t=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Q0=k.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,Q0),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,Q0)}$.bindFramebuffer(J.FRAMEBUFFER,null)}function S0(A,k,b){let t=Z.get(A);if(k!==void 0)E0(t.__webglFramebuffer,A,A.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(b!==void 0)y0(A)}function o(A){let k=A.texture,b=Z.get(A),t=Z.get(k);A.addEventListener("dispose",w);let Q0=A.textures,i=A.isWebGLCubeRenderTarget===!0,f0=Q0.length>1;if(!f0){if(t.__webglTexture===void 0)t.__webglTexture=J.createTexture();t.__version=k.version,U.memory.textures++}if(i){b.__webglFramebuffer=[];for(let R0=0;R0<6;R0++)if(k.mipmaps&&k.mipmaps.length>0){b.__webglFramebuffer[R0]=[];for(let B0=0;B0<k.mipmaps.length;B0++)b.__webglFramebuffer[R0][B0]=J.createFramebuffer()}else b.__webglFramebuffer[R0]=J.createFramebuffer()}else{if(k.mipmaps&&k.mipmaps.length>0){b.__webglFramebuffer=[];for(let R0=0;R0<k.mipmaps.length;R0++)b.__webglFramebuffer[R0]=J.createFramebuffer()}else b.__webglFramebuffer=J.createFramebuffer();if(f0)for(let R0=0,B0=Q0.length;R0<B0;R0++){let g0=Z.get(Q0[R0]);if(g0.__webglTexture===void 0)g0.__webglTexture=J.createTexture(),U.memory.textures++}if(A.samples>0&&J0(A)===!1){b.__webglMultisampledFramebuffer=J.createFramebuffer(),b.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let R0=0;R0<Q0.length;R0++){let B0=Q0[R0];b.__webglColorRenderbuffer[R0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,b.__webglColorRenderbuffer[R0]);let g0=Y.convert(B0.format,B0.colorSpace),D0=Y.convert(B0.type),C0=M(B0.internalFormat,g0,D0,B0.colorSpace,A.isXRRenderTarget===!0),n0=k0(A);J.renderbufferStorageMultisample(J.RENDERBUFFER,n0,C0,A.width,A.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+R0,J.RENDERBUFFER,b.__webglColorRenderbuffer[R0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),A.depthBuffer)b.__webglDepthRenderbuffer=J.createRenderbuffer(),Z0(b.__webglDepthRenderbuffer,A,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(i){$.bindTexture(J.TEXTURE_CUBE_MAP,t.__webglTexture),I0(J.TEXTURE_CUBE_MAP,k);for(let R0=0;R0<6;R0++)if(k.mipmaps&&k.mipmaps.length>0)for(let B0=0;B0<k.mipmaps.length;B0++)E0(b.__webglFramebuffer[R0][B0],A,k,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,B0);else E0(b.__webglFramebuffer[R0],A,k,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+R0,0);if(O(k))F(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(f0){for(let R0=0,B0=Q0.length;R0<B0;R0++){let g0=Q0[R0],D0=Z.get(g0);if($.bindTexture(J.TEXTURE_2D,D0.__webglTexture),I0(J.TEXTURE_2D,g0),E0(b.__webglFramebuffer,A,g0,J.COLOR_ATTACHMENT0+R0,J.TEXTURE_2D,0),O(g0))F(J.TEXTURE_2D)}$.unbindTexture()}else{let R0=J.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)R0=A.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(R0,t.__webglTexture),I0(R0,k),k.mipmaps&&k.mipmaps.length>0)for(let B0=0;B0<k.mipmaps.length;B0++)E0(b.__webglFramebuffer[B0],A,k,J.COLOR_ATTACHMENT0,R0,B0);else E0(b.__webglFramebuffer,A,k,J.COLOR_ATTACHMENT0,R0,0);if(O(k))F(R0);$.unbindTexture()}if(A.depthBuffer)y0(A)}function K0(A){let k=A.textures;for(let b=0,t=k.length;b<t;b++){let Q0=k[b];if(O(Q0)){let i=I(A),f0=Z.get(Q0).__webglTexture;$.bindTexture(i,f0),F(i),$.unbindTexture()}}}let _=[],M0=[];function $0(A){if(A.samples>0){if(J0(A)===!1){let{textures:k,width:b,height:t}=A,Q0=J.COLOR_BUFFER_BIT,i=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,f0=Z.get(A),R0=k.length>1;if(R0)for(let B0=0;B0<k.length;B0++)$.bindFramebuffer(J.FRAMEBUFFER,f0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+B0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,f0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+B0,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,f0.__webglMultisampledFramebuffer),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,f0.__webglFramebuffer);for(let B0=0;B0<k.length;B0++){if(A.resolveDepthBuffer){if(A.depthBuffer)Q0|=J.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)Q0|=J.STENCIL_BUFFER_BIT}if(R0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,f0.__webglColorRenderbuffer[B0]);let g0=Z.get(k[B0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,g0,0)}if(J.blitFramebuffer(0,0,b,t,0,0,b,t,Q0,J.NEAREST),H===!0){if(_.length=0,M0.length=0,_.push(J.COLOR_ATTACHMENT0+B0),A.depthBuffer&&A.resolveDepthBuffer===!1)_.push(i),M0.push(i),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,M0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,_)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),R0)for(let B0=0;B0<k.length;B0++){$.bindFramebuffer(J.FRAMEBUFFER,f0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+B0,J.RENDERBUFFER,f0.__webglColorRenderbuffer[B0]);let g0=Z.get(k[B0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,f0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+B0,J.TEXTURE_2D,g0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,f0.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&H){let k=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[k])}}}function k0(A){return Math.min(K.maxSamples,A.samples)}function J0(A){let k=Z.get(A);return A.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function j0(A){let k=U.render.frame;if(N.get(A)!==k)N.set(A,k),A.update()}function O0(A,k){let{colorSpace:b,format:t,type:Q0}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return k;if(b!==ZJ&&b!==m9)if(t0.getTransfer(b)===H8){if(t!==K9||Q0!==A9)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",b);return k}function P0(A){if(typeof HTMLImageElement!=="undefined"&&A instanceof HTMLImageElement)W.width=A.naturalWidth||A.width,W.height=A.naturalHeight||A.height;else if(typeof VideoFrame!=="undefined"&&A instanceof VideoFrame)W.width=A.displayWidth,W.height=A.displayHeight;else W.width=A.width,W.height=A.height;return W}this.allocateTextureUnit=g,this.resetTextureUnits=x,this.setTexture2D=s,this.setTexture2DArray=d,this.setTexture3D=a,this.setTextureCube=l,this.rebindTextures=S0,this.setupRenderTarget=o,this.updateRenderTargetMipmap=K0,this.updateMultisampleRenderTarget=$0,this.setupDepthRenderbuffer=y0,this.setupFrameBufferTexture=E0,this.useMultisampledRTT=J0}function _5(J,Q){function $(Z,K=m9){let Y,U=t0.getTransfer(K);if(Z===A9)return J.UNSIGNED_BYTE;if(Z===GQ)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===RQ)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===JK)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===tZ)return J.BYTE;if(Z===eZ)return J.SHORT;if(Z===JJ)return J.UNSIGNED_SHORT;if(Z===FQ)return J.INT;if(Z===z6)return J.UNSIGNED_INT;if(Z===T9)return J.FLOAT;if(Z===QJ)return J.HALF_FLOAT;if(Z===QK)return J.ALPHA;if(Z===$K)return J.RGB;if(Z===K9)return J.RGBA;if(Z===ZK)return J.LUMINANCE;if(Z===KK)return J.LUMINANCE_ALPHA;if(Z===Z7)return J.DEPTH_COMPONENT;if(Z===$J)return J.DEPTH_STENCIL;if(Z===YK)return J.RED;if(Z===MQ)return J.RED_INTEGER;if(Z===UK)return J.RG;if(Z===VQ)return J.RG_INTEGER;if(Z===kQ)return J.RGBA_INTEGER;if(Z===K7||Z===Y7||Z===U7||Z===X7)if(U===H8)if(Y=Q.get("WEBGL_compressed_texture_s3tc_srgb"),Y!==null){if(Z===K7)return Y.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===Y7)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===U7)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===X7)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Y=Q.get("WEBGL_compressed_texture_s3tc"),Y!==null){if(Z===K7)return Y.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===Y7)return Y.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===U7)return Y.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===X7)return Y.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===LQ||Z===zQ||Z===BQ||Z===IQ)if(Y=Q.get("WEBGL_compressed_texture_pvrtc"),Y!==null){if(Z===LQ)return Y.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===zQ)return Y.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===BQ)return Y.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===IQ)return Y.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===CQ||Z===_Q||Z===wQ)if(Y=Q.get("WEBGL_compressed_texture_etc"),Y!==null){if(Z===CQ||Z===_Q)return U===H8?Y.COMPRESSED_SRGB8_ETC2:Y.COMPRESSED_RGB8_ETC2;if(Z===wQ)return U===H8?Y.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Y.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(Z===PQ||Z===AQ||Z===TQ||Z===SQ||Z===jQ||Z===yQ||Z===fQ||Z===vQ||Z===hQ||Z===xQ||Z===bQ||Z===gQ||Z===pQ||Z===mQ)if(Y=Q.get("WEBGL_compressed_texture_astc"),Y!==null){if(Z===PQ)return U===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Y.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===AQ)return U===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Y.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===TQ)return U===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Y.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===SQ)return U===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Y.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===jQ)return U===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Y.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===yQ)return U===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Y.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===fQ)return U===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Y.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===vQ)return U===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Y.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===hQ)return U===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Y.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===xQ)return U===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Y.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===bQ)return U===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Y.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===gQ)return U===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Y.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===pQ)return U===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Y.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===mQ)return U===H8?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Y.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===W7||Z===dQ||Z===lQ)if(Y=Q.get("EXT_texture_compression_bptc"),Y!==null){if(Z===W7)return U===H8?Y.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Y.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===dQ)return Y.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===lQ)return Y.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===XK||Z===uQ||Z===cQ||Z===sQ)if(Y=Q.get("EXT_texture_compression_rgtc"),Y!==null){if(Z===W7)return Y.COMPRESSED_RED_RGTC1_EXT;if(Z===uQ)return Y.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===cQ)return Y.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===sQ)return Y.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===B6)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var w5={type:"move"};class j7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new o0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new o0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new o0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,Y=null,U=this._targetRay,X=this._grip,H=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(H&&J.hand){Y=!0;for(let G of J.hand.values()){let R=Q.getJointPose(G,$),O=this._getHandJoint(H,G);if(R!==null)O.matrix.fromArray(R.transform.matrix),O.matrix.decompose(O.position,O.rotation,O.scale),O.matrixWorldNeedsUpdate=!0,O.jointRadius=R.radius;O.visible=R!==null}let W=H.joints["index-finger-tip"],N=H.joints["thumb-tip"],q=W.position.distanceTo(N.position),D=0.02,E=0.005;if(H.inputState.pinching&&q>D+E)H.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!H.inputState.pinching&&q<=D-E)H.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(X.matrix.fromArray(K.transform.matrix),X.matrix.decompose(X.position,X.rotation,X.scale),X.matrixWorldNeedsUpdate=!0,K.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(K.linearVelocity);else X.hasLinearVelocity=!1;if(K.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(K.angularVelocity);else X.hasAngularVelocity=!1}}if(U!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(U.matrix.fromArray(Z.transform.matrix),U.matrix.decompose(U.position,U.rotation,U.scale),U.matrixWorldNeedsUpdate=!0,Z.linearVelocity)U.hasLinearVelocity=!0,U.linearVelocity.copy(Z.linearVelocity);else U.hasLinearVelocity=!1;if(Z.angularVelocity)U.hasAngularVelocity=!0,U.angularVelocity.copy(Z.angularVelocity);else U.hasAngularVelocity=!1;this.dispatchEvent(w5)}}}if(U!==null)U.visible=Z!==null;if(X!==null)X.visible=K!==null;if(H!==null)H.visible=Y!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new o0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var P5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A5=`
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

}`;class DY{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q,$){if(this.texture===null){let Z=new A8,K=J.properties.get(Z);if(K.__webglTexture=Q.texture,Q.depthNear!==$.depthNear||Q.depthFar!==$.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new Y9({vertexShader:P5,fragmentShader:A5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new c(new S8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class EY extends G9{constructor(J,Q){super();let $=this,Z=null,K=1,Y=null,U="local-floor",X=1,H=null,W=null,N=null,q=null,D=null,E=null,G=new DY,R=Q.getContextAttributes(),O=null,F=null,I=[],M=[],B=new W0,S=null,C=new _8;C.viewport=new X8;let w=new _8;w.viewport=new X8;let f=[C,w],V=new L$,L=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let n=I[j];if(n===void 0)n=new j7,I[j]=n;return n.getTargetRaySpace()},this.getControllerGrip=function(j){let n=I[j];if(n===void 0)n=new j7,I[j]=n;return n.getGripSpace()},this.getHand=function(j){let n=I[j];if(n===void 0)n=new j7,I[j]=n;return n.getHandSpace()};function x(j){let n=M.indexOf(j.inputSource);if(n===-1)return;let H0=I[n];if(H0!==void 0)H0.update(j.inputSource,j.frame,H||Y),H0.dispatchEvent({type:j.type,data:j.inputSource})}function g(){Z.removeEventListener("select",x),Z.removeEventListener("selectstart",x),Z.removeEventListener("selectend",x),Z.removeEventListener("squeeze",x),Z.removeEventListener("squeezestart",x),Z.removeEventListener("squeezeend",x),Z.removeEventListener("end",g),Z.removeEventListener("inputsourceschange",m);for(let j=0;j<I.length;j++){let n=M[j];if(n===null)continue;M[j]=null,I[j].disconnect(n)}L=null,T=null,G.reset(),J.setRenderTarget(O),D=null,q=null,N=null,Z=null,F=null,I0.stop(),$.isPresenting=!1,J.setPixelRatio(S),J.setSize(B.width,B.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){if(K=j,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){if(U=j,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return H||Y},this.setReferenceSpace=function(j){H=j},this.getBaseLayer=function(){return q!==null?q:D},this.getBinding=function(){return N},this.getFrame=function(){return E},this.getSession=function(){return Z},this.setSession=async function(j){if(Z=j,Z!==null){if(O=J.getRenderTarget(),Z.addEventListener("select",x),Z.addEventListener("selectstart",x),Z.addEventListener("selectend",x),Z.addEventListener("squeeze",x),Z.addEventListener("squeezestart",x),Z.addEventListener("squeezeend",x),Z.addEventListener("end",g),Z.addEventListener("inputsourceschange",m),R.xrCompatible!==!0)await Q.makeXRCompatible();if(S=J.getPixelRatio(),J.getSize(B),!(Z.enabledFeatures!==void 0&&Z.enabledFeatures.includes("layers"))){let H0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:K};D=new XRWebGLLayer(Z,Q,H0),Z.updateRenderState({baseLayer:D}),J.setPixelRatio(1),J.setSize(D.framebufferWidth,D.framebufferHeight,!1),F=new R9(D.framebufferWidth,D.framebufferHeight,{format:K9,type:A9,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil})}else{let H0=null,E0=null,Z0=null;if(R.depth)Z0=R.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,H0=R.stencil?$J:Z7,E0=R.stencil?B6:z6;let F0={colorFormat:Q.RGBA8,depthFormat:Z0,scaleFactor:K};N=new XRWebGLBinding(Z,Q),q=N.createProjectionLayer(F0),Z.updateRenderState({layers:[q]}),J.setPixelRatio(1),J.setSize(q.textureWidth,q.textureHeight,!1),F=new R9(q.textureWidth,q.textureHeight,{format:K9,type:A9,depthTexture:new R7(q.textureWidth,q.textureHeight,E0,void 0,void 0,void 0,void 0,void 0,void 0,H0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:q.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(X),H=null,Y=await Z.requestReferenceSpace(U),I0.setContext(Z),I0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return G.getDepthTexture()};function m(j){for(let n=0;n<j.removed.length;n++){let H0=j.removed[n],E0=M.indexOf(H0);if(E0>=0)M[E0]=null,I[E0].disconnect(H0)}for(let n=0;n<j.added.length;n++){let H0=j.added[n],E0=M.indexOf(H0);if(E0===-1){for(let F0=0;F0<I.length;F0++)if(F0>=M.length){M.push(H0),E0=F0;break}else if(M[F0]===null){M[F0]=H0,E0=F0;break}if(E0===-1)break}let Z0=I[E0];if(Z0)Z0.connect(H0)}}let s=new P,d=new P;function a(j,n,H0){s.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(H0.matrixWorld);let E0=s.distanceTo(d),Z0=n.projectionMatrix.elements,F0=H0.projectionMatrix.elements,y0=Z0[14]/(Z0[10]-1),S0=Z0[14]/(Z0[10]+1),o=(Z0[9]+1)/Z0[5],K0=(Z0[9]-1)/Z0[5],_=(Z0[8]-1)/Z0[0],M0=(F0[8]+1)/F0[0],$0=y0*_,k0=y0*M0,J0=E0/(-_+M0),j0=J0*-_;if(n.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(j0),j.translateZ(J0),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Z0[10]===-1)j.projectionMatrix.copy(n.projectionMatrix),j.projectionMatrixInverse.copy(n.projectionMatrixInverse);else{let O0=y0+J0,P0=S0+J0,A=$0-j0,k=k0+(E0-j0),b=o*S0/P0*O0,t=K0*S0/P0*O0;j.projectionMatrix.makePerspective(A,k,b,t,O0,P0),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function l(j,n){if(n===null)j.matrixWorld.copy(j.matrix);else j.matrixWorld.multiplyMatrices(n.matrixWorld,j.matrix);j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(Z===null)return;let{near:n,far:H0}=j;if(G.texture!==null){if(G.depthNear>0)n=G.depthNear;if(G.depthFar>0)H0=G.depthFar}if(V.near=w.near=C.near=n,V.far=w.far=C.far=H0,L!==V.near||T!==V.far)Z.updateRenderState({depthNear:V.near,depthFar:V.far}),L=V.near,T=V.far;C.layers.mask=j.layers.mask|2,w.layers.mask=j.layers.mask|4,V.layers.mask=C.layers.mask|w.layers.mask;let E0=j.parent,Z0=V.cameras;l(V,E0);for(let F0=0;F0<Z0.length;F0++)l(Z0[F0],E0);if(Z0.length===2)a(V,C,w);else V.projectionMatrix.copy(C.projectionMatrix);Y0(j,V,E0)};function Y0(j,n,H0){if(H0===null)j.matrix.copy(n.matrixWorld);else j.matrix.copy(H0.matrixWorld),j.matrix.invert(),j.matrix.multiply(n.matrixWorld);if(j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(n.projectionMatrix),j.projectionMatrixInverse.copy(n.projectionMatrixInverse),j.isPerspectiveCamera)j.fov=x9*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1}this.getCamera=function(){return V},this.getFoveation=function(){if(q===null&&D===null)return;return X},this.setFoveation=function(j){if(X=j,q!==null)q.fixedFoveation=j;if(D!==null&&D.fixedFoveation!==void 0)D.fixedFoveation=j},this.hasDepthSensing=function(){return G.texture!==null},this.getDepthSensingMesh=function(){return G.getMesh(V)};let U0=null;function q0(j,n){if(W=n.getViewerPose(H||Y),E=n,W!==null){let H0=W.views;if(D!==null)J.setRenderTargetFramebuffer(F,D.framebuffer),J.setRenderTarget(F);let E0=!1;if(H0.length!==V.cameras.length)V.cameras.length=0,E0=!0;for(let F0=0;F0<H0.length;F0++){let y0=H0[F0],S0=null;if(D!==null)S0=D.getViewport(y0);else{let K0=N.getViewSubImage(q,y0);if(S0=K0.viewport,F0===0)J.setRenderTargetTextures(F,K0.colorTexture,q.ignoreDepthValues?void 0:K0.depthStencilTexture),J.setRenderTarget(F)}let o=f[F0];if(o===void 0)o=new _8,o.layers.enable(F0),o.viewport=new X8,f[F0]=o;if(o.matrix.fromArray(y0.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(y0.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(S0.x,S0.y,S0.width,S0.height),F0===0)V.matrix.copy(o.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale);if(E0===!0)V.cameras.push(o)}let Z0=Z.enabledFeatures;if(Z0&&Z0.includes("depth-sensing")){let F0=N.getDepthInformation(H0[0]);if(F0&&F0.isValid&&F0.texture)G.init(J,F0,Z.renderState)}}for(let H0=0;H0<I.length;H0++){let E0=M[H0],Z0=I[H0];if(E0!==null&&Z0!==void 0)Z0.update(E0,n,H||Y)}if(U0)U0(j,n);if(n.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:n});E=null}let I0=new $Y;I0.setAnimationLoop(q0),this.setAnimationLoop=function(j){U0=j},this.dispose=function(){}}}var t9=new t8,T5=new N8;function S5(J,Q){function $(O,F){if(O.matrixAutoUpdate===!0)O.updateMatrix();F.value.copy(O.matrix)}function Z(O,F){if(F.color.getRGB(O.fogColor.value,$$(J)),F.isFog)O.fogNear.value=F.near,O.fogFar.value=F.far;else if(F.isFogExp2)O.fogDensity.value=F.density}function K(O,F,I,M,B){if(F.isMeshBasicMaterial)Y(O,F);else if(F.isMeshLambertMaterial)Y(O,F);else if(F.isMeshToonMaterial)Y(O,F),q(O,F);else if(F.isMeshPhongMaterial)Y(O,F),N(O,F);else if(F.isMeshStandardMaterial){if(Y(O,F),D(O,F),F.isMeshPhysicalMaterial)E(O,F,B)}else if(F.isMeshMatcapMaterial)Y(O,F),G(O,F);else if(F.isMeshDepthMaterial)Y(O,F);else if(F.isMeshDistanceMaterial)Y(O,F),R(O,F);else if(F.isMeshNormalMaterial)Y(O,F);else if(F.isLineBasicMaterial){if(U(O,F),F.isLineDashedMaterial)X(O,F)}else if(F.isPointsMaterial)H(O,F,I,M);else if(F.isSpriteMaterial)W(O,F);else if(F.isShadowMaterial)O.color.value.copy(F.color),O.opacity.value=F.opacity;else if(F.isShaderMaterial)F.uniformsNeedUpdate=!1}function Y(O,F){if(O.opacity.value=F.opacity,F.color)O.diffuse.value.copy(F.color);if(F.emissive)O.emissive.value.copy(F.emissive).multiplyScalar(F.emissiveIntensity);if(F.map)O.map.value=F.map,$(F.map,O.mapTransform);if(F.alphaMap)O.alphaMap.value=F.alphaMap,$(F.alphaMap,O.alphaMapTransform);if(F.bumpMap){if(O.bumpMap.value=F.bumpMap,$(F.bumpMap,O.bumpMapTransform),O.bumpScale.value=F.bumpScale,F.side===f8)O.bumpScale.value*=-1}if(F.normalMap){if(O.normalMap.value=F.normalMap,$(F.normalMap,O.normalMapTransform),O.normalScale.value.copy(F.normalScale),F.side===f8)O.normalScale.value.negate()}if(F.displacementMap)O.displacementMap.value=F.displacementMap,$(F.displacementMap,O.displacementMapTransform),O.displacementScale.value=F.displacementScale,O.displacementBias.value=F.displacementBias;if(F.emissiveMap)O.emissiveMap.value=F.emissiveMap,$(F.emissiveMap,O.emissiveMapTransform);if(F.specularMap)O.specularMap.value=F.specularMap,$(F.specularMap,O.specularMapTransform);if(F.alphaTest>0)O.alphaTest.value=F.alphaTest;let I=Q.get(F),M=I.envMap,B=I.envMapRotation;if(M){if(O.envMap.value=M,t9.copy(B),t9.x*=-1,t9.y*=-1,t9.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1)t9.y*=-1,t9.z*=-1;O.envMapRotation.value.setFromMatrix4(T5.makeRotationFromEuler(t9)),O.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,O.reflectivity.value=F.reflectivity,O.ior.value=F.ior,O.refractionRatio.value=F.refractionRatio}if(F.lightMap)O.lightMap.value=F.lightMap,O.lightMapIntensity.value=F.lightMapIntensity,$(F.lightMap,O.lightMapTransform);if(F.aoMap)O.aoMap.value=F.aoMap,O.aoMapIntensity.value=F.aoMapIntensity,$(F.aoMap,O.aoMapTransform)}function U(O,F){if(O.diffuse.value.copy(F.color),O.opacity.value=F.opacity,F.map)O.map.value=F.map,$(F.map,O.mapTransform)}function X(O,F){O.dashSize.value=F.dashSize,O.totalSize.value=F.dashSize+F.gapSize,O.scale.value=F.scale}function H(O,F,I,M){if(O.diffuse.value.copy(F.color),O.opacity.value=F.opacity,O.size.value=F.size*I,O.scale.value=M*0.5,F.map)O.map.value=F.map,$(F.map,O.uvTransform);if(F.alphaMap)O.alphaMap.value=F.alphaMap,$(F.alphaMap,O.alphaMapTransform);if(F.alphaTest>0)O.alphaTest.value=F.alphaTest}function W(O,F){if(O.diffuse.value.copy(F.color),O.opacity.value=F.opacity,O.rotation.value=F.rotation,F.map)O.map.value=F.map,$(F.map,O.mapTransform);if(F.alphaMap)O.alphaMap.value=F.alphaMap,$(F.alphaMap,O.alphaMapTransform);if(F.alphaTest>0)O.alphaTest.value=F.alphaTest}function N(O,F){O.specular.value.copy(F.specular),O.shininess.value=Math.max(F.shininess,0.0001)}function q(O,F){if(F.gradientMap)O.gradientMap.value=F.gradientMap}function D(O,F){if(O.metalness.value=F.metalness,F.metalnessMap)O.metalnessMap.value=F.metalnessMap,$(F.metalnessMap,O.metalnessMapTransform);if(O.roughness.value=F.roughness,F.roughnessMap)O.roughnessMap.value=F.roughnessMap,$(F.roughnessMap,O.roughnessMapTransform);if(F.envMap)O.envMapIntensity.value=F.envMapIntensity}function E(O,F,I){if(O.ior.value=F.ior,F.sheen>0){if(O.sheenColor.value.copy(F.sheenColor).multiplyScalar(F.sheen),O.sheenRoughness.value=F.sheenRoughness,F.sheenColorMap)O.sheenColorMap.value=F.sheenColorMap,$(F.sheenColorMap,O.sheenColorMapTransform);if(F.sheenRoughnessMap)O.sheenRoughnessMap.value=F.sheenRoughnessMap,$(F.sheenRoughnessMap,O.sheenRoughnessMapTransform)}if(F.clearcoat>0){if(O.clearcoat.value=F.clearcoat,O.clearcoatRoughness.value=F.clearcoatRoughness,F.clearcoatMap)O.clearcoatMap.value=F.clearcoatMap,$(F.clearcoatMap,O.clearcoatMapTransform);if(F.clearcoatRoughnessMap)O.clearcoatRoughnessMap.value=F.clearcoatRoughnessMap,$(F.clearcoatRoughnessMap,O.clearcoatRoughnessMapTransform);if(F.clearcoatNormalMap){if(O.clearcoatNormalMap.value=F.clearcoatNormalMap,$(F.clearcoatNormalMap,O.clearcoatNormalMapTransform),O.clearcoatNormalScale.value.copy(F.clearcoatNormalScale),F.side===f8)O.clearcoatNormalScale.value.negate()}}if(F.dispersion>0)O.dispersion.value=F.dispersion;if(F.iridescence>0){if(O.iridescence.value=F.iridescence,O.iridescenceIOR.value=F.iridescenceIOR,O.iridescenceThicknessMinimum.value=F.iridescenceThicknessRange[0],O.iridescenceThicknessMaximum.value=F.iridescenceThicknessRange[1],F.iridescenceMap)O.iridescenceMap.value=F.iridescenceMap,$(F.iridescenceMap,O.iridescenceMapTransform);if(F.iridescenceThicknessMap)O.iridescenceThicknessMap.value=F.iridescenceThicknessMap,$(F.iridescenceThicknessMap,O.iridescenceThicknessMapTransform)}if(F.transmission>0){if(O.transmission.value=F.transmission,O.transmissionSamplerMap.value=I.texture,O.transmissionSamplerSize.value.set(I.width,I.height),F.transmissionMap)O.transmissionMap.value=F.transmissionMap,$(F.transmissionMap,O.transmissionMapTransform);if(O.thickness.value=F.thickness,F.thicknessMap)O.thicknessMap.value=F.thicknessMap,$(F.thicknessMap,O.thicknessMapTransform);O.attenuationDistance.value=F.attenuationDistance,O.attenuationColor.value.copy(F.attenuationColor)}if(F.anisotropy>0){if(O.anisotropyVector.value.set(F.anisotropy*Math.cos(F.anisotropyRotation),F.anisotropy*Math.sin(F.anisotropyRotation)),F.anisotropyMap)O.anisotropyMap.value=F.anisotropyMap,$(F.anisotropyMap,O.anisotropyMapTransform)}if(O.specularIntensity.value=F.specularIntensity,O.specularColor.value.copy(F.specularColor),F.specularColorMap)O.specularColorMap.value=F.specularColorMap,$(F.specularColorMap,O.specularColorMapTransform);if(F.specularIntensityMap)O.specularIntensityMap.value=F.specularIntensityMap,$(F.specularIntensityMap,O.specularIntensityMapTransform)}function G(O,F){if(F.matcap)O.matcap.value=F.matcap}function R(O,F){let I=Q.get(F).light;O.referencePosition.value.setFromMatrixPosition(I.matrixWorld),O.nearDistance.value=I.shadow.camera.near,O.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function j5(J,Q,$,Z){let K={},Y={},U=[],X=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function H(I,M){let B=M.program;Z.uniformBlockBinding(I,B)}function W(I,M){let B=K[I.id];if(B===void 0)G(I),B=N(I),K[I.id]=B,I.addEventListener("dispose",O);let S=M.program;Z.updateUBOMapping(I,S);let C=Q.render.frame;if(Y[I.id]!==C)D(I),Y[I.id]=C}function N(I){let M=q();I.__bindingPointIndex=M;let B=J.createBuffer(),S=I.__size,C=I.usage;return J.bindBuffer(J.UNIFORM_BUFFER,B),J.bufferData(J.UNIFORM_BUFFER,S,C),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,M,B),B}function q(){for(let I=0;I<X;I++)if(U.indexOf(I)===-1)return U.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function D(I){let M=K[I.id],B=I.uniforms,S=I.__cache;J.bindBuffer(J.UNIFORM_BUFFER,M);for(let C=0,w=B.length;C<w;C++){let f=Array.isArray(B[C])?B[C]:[B[C]];for(let V=0,L=f.length;V<L;V++){let T=f[V];if(E(T,C,V,S)===!0){let x=T.__offset,g=Array.isArray(T.value)?T.value:[T.value],m=0;for(let s=0;s<g.length;s++){let d=g[s],a=R(d);if(typeof d==="number"||typeof d==="boolean")T.__data[0]=d,J.bufferSubData(J.UNIFORM_BUFFER,x+m,T.__data);else if(d.isMatrix3)T.__data[0]=d.elements[0],T.__data[1]=d.elements[1],T.__data[2]=d.elements[2],T.__data[3]=0,T.__data[4]=d.elements[3],T.__data[5]=d.elements[4],T.__data[6]=d.elements[5],T.__data[7]=0,T.__data[8]=d.elements[6],T.__data[9]=d.elements[7],T.__data[10]=d.elements[8],T.__data[11]=0;else d.toArray(T.__data,m),m+=a.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,x,T.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function E(I,M,B,S){let C=I.value,w=M+"_"+B;if(S[w]===void 0){if(typeof C==="number"||typeof C==="boolean")S[w]=C;else S[w]=C.clone();return!0}else{let f=S[w];if(typeof C==="number"||typeof C==="boolean"){if(f!==C)return S[w]=C,!0}else if(f.equals(C)===!1)return f.copy(C),!0}return!1}function G(I){let M=I.uniforms,B=0,S=16;for(let w=0,f=M.length;w<f;w++){let V=Array.isArray(M[w])?M[w]:[M[w]];for(let L=0,T=V.length;L<T;L++){let x=V[L],g=Array.isArray(x.value)?x.value:[x.value];for(let m=0,s=g.length;m<s;m++){let d=g[m],a=R(d),l=B%S,Y0=l%a.boundary,U0=l+Y0;if(B+=Y0,U0!==0&&S-U0<a.storage)B+=S-U0;x.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),x.__offset=B,B+=a.storage}}}let C=B%S;if(C>0)B+=S-C;return I.__size=B,I.__cache={},this}function R(I){let M={boundary:0,storage:0};if(typeof I==="number"||typeof I==="boolean")M.boundary=4,M.storage=4;else if(I.isVector2)M.boundary=8,M.storage=8;else if(I.isVector3||I.isColor)M.boundary=16,M.storage=12;else if(I.isVector4)M.boundary=16,M.storage=16;else if(I.isMatrix3)M.boundary=48,M.storage=48;else if(I.isMatrix4)M.boundary=64,M.storage=64;else if(I.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I);return M}function O(I){let M=I.target;M.removeEventListener("dispose",O);let B=U.indexOf(M.__bindingPointIndex);U.splice(B,1),J.deleteBuffer(K[M.id]),delete K[M.id],delete Y[M.id]}function F(){for(let I in K)J.deleteBuffer(K[I]);U=[],K={},Y={}}return{bind:H,update:W,dispose:F}}class y${constructor(J={}){let{canvas:Q=VK(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:Y=!1,antialias:U=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:H=!1,powerPreference:W="default",failIfMajorPerformanceCaveat:N=!1,reverseDepthBuffer:q=!1}=J;this.isWebGLRenderer=!0;let D;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");D=$.getContextAttributes().alpha}else D=Y;let E=new Uint32Array(4),G=new Int32Array(4),R=null,O=null,F=[],I=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=I6,this.toneMapping=F9,this.toneMappingExposure=1;let M=this,B=!1,S=0,C=0,w=null,f=-1,V=null,L=new X8,T=new X8,x=null,g=new i0(0),m=0,s=Q.width,d=Q.height,a=1,l=null,Y0=null,U0=new X8(0,0,s,d),q0=new X8(0,0,s,d),I0=!1,j=new XJ,n=!1,H0=!1;this.transmissionResolutionScale=1;let E0=new N8,Z0=new N8,F0=new P,y0=new X8,S0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},o=!1;function K0(){return w===null?a:1}let _=$;function M0(z,v){return Q.getContext(z,v)}try{let z={alpha:!0,depth:Z,stencil:K,antialias:U,premultipliedAlpha:X,preserveDrawingBuffer:H,powerPreference:W,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${RZ}`);if(Q.addEventListener("webglcontextlost",r,!1),Q.addEventListener("webglcontextrestored",e,!1),Q.addEventListener("webglcontextcreationerror",z0,!1),_===null){if(_=M0("webgl2",z),_===null)if(M0("webgl2"))throw new Error("Error creating WebGL context with your selected attributes.");else throw new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let $0,k0,J0,j0,O0,P0,A,k,b,t,Q0,i,f0,R0,B0,g0,D0,C0,n0,x0,A0,d0,s0,D8;function y(){if($0=new oH(_),$0.init(),d0=new _5(_,$0),k0=new lH(_,$0,J,d0),J0=new I5(_,$0),k0.reverseDepthBuffer&&q)J0.buffers.depth.setReversed(!0);j0=new tH(_),O0=new q5,P0=new C5(_,$0,J0,O0,k0,d0,j0),A=new cH(M),k=new iH(M),b=new YX(_),s0=new mH(_,b),t=new aH(_,b,j0,s0),Q0=new J1(_,t,b,j0),n0=new eH(_,k0,P0),g0=new uH(O0),i=new N5(M,A,k,$0,k0,s0,g0),f0=new S5(M,O0),R0=new E5,B0=new V5($0),C0=new pH(M,A,k,J0,Q0,D,X),D0=new z5(M,Q0,k0),D8=new j5(_,j0,k0,J0),x0=new dH(_,$0,j0),A0=new rH(_,$0,j0),j0.programs=i.programs,M.capabilities=k0,M.extensions=$0,M.properties=O0,M.renderLists=R0,M.shadowMap=D0,M.state=J0,M.info=j0}y();let N0=new EY(M,_);this.xr=N0,this.getContext=function(){return _},this.getContextAttributes=function(){return _.getContextAttributes()},this.forceContextLoss=function(){let z=$0.get("WEBGL_lose_context");if(z)z.loseContext()},this.forceContextRestore=function(){let z=$0.get("WEBGL_lose_context");if(z)z.restoreContext()},this.getPixelRatio=function(){return a},this.setPixelRatio=function(z){if(z===void 0)return;a=z,this.setSize(s,d,!1)},this.getSize=function(z){return z.set(s,d)},this.setSize=function(z,v,p=!0){if(N0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(s=z,d=v,Q.width=Math.floor(z*a),Q.height=Math.floor(v*a),p===!0)Q.style.width=z+"px",Q.style.height=v+"px";this.setViewport(0,0,z,v)},this.getDrawingBufferSize=function(z){return z.set(s*a,d*a).floor()},this.setDrawingBufferSize=function(z,v,p){s=z,d=v,a=p,Q.width=Math.floor(z*p),Q.height=Math.floor(v*p),this.setViewport(0,0,z,v)},this.getCurrentViewport=function(z){return z.copy(L)},this.getViewport=function(z){return z.copy(U0)},this.setViewport=function(z,v,p,u){if(z.isVector4)U0.set(z.x,z.y,z.z,z.w);else U0.set(z,v,p,u);J0.viewport(L.copy(U0).multiplyScalar(a).round())},this.getScissor=function(z){return z.copy(q0)},this.setScissor=function(z,v,p,u){if(z.isVector4)q0.set(z.x,z.y,z.z,z.w);else q0.set(z,v,p,u);J0.scissor(T.copy(q0).multiplyScalar(a).round())},this.getScissorTest=function(){return I0},this.setScissorTest=function(z){J0.setScissorTest(I0=z)},this.setOpaqueSort=function(z){l=z},this.setTransparentSort=function(z){Y0=z},this.getClearColor=function(z){return z.copy(C0.getClearColor())},this.setClearColor=function(){C0.setClearColor.apply(C0,arguments)},this.getClearAlpha=function(){return C0.getClearAlpha()},this.setClearAlpha=function(){C0.setClearAlpha.apply(C0,arguments)},this.clear=function(z=!0,v=!0,p=!0){let u=0;if(z){let h=!1;if(w!==null){let X0=w.texture.format;h=X0===kQ||X0===VQ||X0===MQ}if(h){let X0=w.texture.type,V0=X0===A9||X0===z6||X0===JJ||X0===B6||X0===GQ||X0===RQ,_0=C0.getClearColor(),T0=C0.getClearAlpha(),b0=_0.r,p0=_0.g,v0=_0.b;if(V0)E[0]=b0,E[1]=p0,E[2]=v0,E[3]=T0,_.clearBufferuiv(_.COLOR,0,E);else G[0]=b0,G[1]=p0,G[2]=v0,G[3]=T0,_.clearBufferiv(_.COLOR,0,G)}else u|=_.COLOR_BUFFER_BIT}if(v)u|=_.DEPTH_BUFFER_BIT;if(p)u|=_.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);_.clear(u)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",r,!1),Q.removeEventListener("webglcontextrestored",e,!1),Q.removeEventListener("webglcontextcreationerror",z0,!1),C0.dispose(),R0.dispose(),B0.dispose(),O0.dispose(),A.dispose(),k.dispose(),Q0.dispose(),s0.dispose(),D8.dispose(),i.dispose(),N0.dispose(),N0.removeEventListener("sessionstart",$9),N0.removeEventListener("sessionend",p$),S9.stop()};function r(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function e(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let z=j0.autoReset,v=D0.enabled,p=D0.autoUpdate,u=D0.needsUpdate,h=D0.type;y(),j0.autoReset=z,D0.enabled=v,D0.autoUpdate=p,D0.needsUpdate=u,D0.type=h}function z0(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function L0(z){let v=z.target;v.removeEventListener("dispose",L0),l0(v)}function l0(z){O8(z),O0.remove(z)}function O8(z){let v=O0.get(z).programs;if(v!==void 0){if(v.forEach(function(p){i.releaseProgram(p)}),z.isShaderMaterial)i.releaseShaderCache(z)}}this.renderBufferDirect=function(z,v,p,u,h,X0){if(v===null)v=S0;let V0=h.isMesh&&h.matrixWorld.determinant()<0,_0=TY(z,v,p,u,h);J0.setMaterial(u,V0);let T0=p.index,b0=1;if(u.wireframe===!0){if(T0=t.getWireframeAttribute(p),T0===void 0)return;b0=2}let p0=p.drawRange,v0=p.attributes.position,r0=p0.start*b0,Z8=(p0.start+p0.count)*b0;if(X0!==null)r0=Math.max(r0,X0.start*b0),Z8=Math.min(Z8,(X0.start+X0.count)*b0);if(T0!==null)r0=Math.max(r0,0),Z8=Math.min(Z8,T0.count);else if(v0!==void 0&&v0!==null)r0=Math.max(r0,0),Z8=Math.min(Z8,v0.count);let G8=Z8-r0;if(G8<0||G8===1/0)return;s0.setup(h,u,_0,p,T0);let F8,J8=x0;if(T0!==null)F8=b.get(T0),J8=A0,J8.setIndex(F8);if(h.isMesh)if(u.wireframe===!0)J0.setLineWidth(u.wireframeLinewidth*K0()),J8.setMode(_.LINES);else J8.setMode(_.TRIANGLES);else if(h.isLine){let h0=u.linewidth;if(h0===void 0)h0=1;if(J0.setLineWidth(h0*K0()),h.isLineSegments)J8.setMode(_.LINES);else if(h.isLineLoop)J8.setMode(_.LINE_LOOP);else J8.setMode(_.LINE_STRIP)}else if(h.isPoints)J8.setMode(_.POINTS);else if(h.isSprite)J8.setMode(_.TRIANGLES);if(h.isBatchedMesh)if(h._multiDrawInstances!==null)J8.renderMultiDrawInstances(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount,h._multiDrawInstances);else if(!$0.get("WEBGL_multi_draw")){let{_multiDrawStarts:h0,_multiDrawCounts:C8,_multiDrawCount:K8}=h,n8=T0?b.get(T0).bytesPerElement:1,Q6=O0.get(u).currentProgram.getUniforms();for(let g8=0;g8<K8;g8++)Q6.setValue(_,"_gl_DrawID",g8),J8.render(h0[g8]/n8,C8[g8])}else J8.renderMultiDraw(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount);else if(h.isInstancedMesh)J8.renderInstances(r0,G8,h.count);else if(p.isInstancedBufferGeometry){let h0=p._maxInstanceCount!==void 0?p._maxInstanceCount:1/0,C8=Math.min(p.instanceCount,h0);J8.renderInstances(r0,G8,C8)}else J8.render(r0,G8)};function I8(z,v,p){if(z.transparent===!0&&z.side===x8&&z.forceSinglePass===!1)z.side=f8,z.needsUpdate=!0,LJ(z,v,p),z.side=R6,z.needsUpdate=!0,LJ(z,v,p),z.side=x8;else LJ(z,v,p)}this.compile=function(z,v,p=null){if(p===null)p=z;if(O=B0.get(p),O.init(v),I.push(O),p.traverseVisible(function(h){if(h.isLight&&h.layers.test(v.layers)){if(O.pushLight(h),h.castShadow)O.pushShadow(h)}}),z!==p)z.traverseVisible(function(h){if(h.isLight&&h.layers.test(v.layers)){if(O.pushLight(h),h.castShadow)O.pushShadow(h)}});O.setupLights();let u=new Set;return z.traverse(function(h){if(!(h.isMesh||h.isPoints||h.isLine||h.isSprite))return;let X0=h.material;if(X0)if(Array.isArray(X0))for(let V0=0;V0<X0.length;V0++){let _0=X0[V0];I8(_0,p,h),u.add(_0)}else I8(X0,p,h),u.add(X0)}),I.pop(),O=null,u},this.compileAsync=function(z,v,p=null){let u=this.compile(z,v,p);return new Promise((h)=>{function X0(){if(u.forEach(function(V0){if(O0.get(V0).currentProgram.isReady())u.delete(V0)}),u.size===0){h(z);return}setTimeout(X0,10)}if($0.get("KHR_parallel_shader_compile")!==null)X0();else setTimeout(X0,10)})};let $8=null;function X9(z){if($8)$8(z)}function $9(){S9.stop()}function p$(){S9.start()}let S9=new $Y;if(S9.setAnimationLoop(X9),typeof self!=="undefined")S9.setContext(self);this.setAnimationLoop=function(z){$8=z,N0.setAnimationLoop(z),z===null?S9.stop():S9.start()},N0.addEventListener("sessionstart",$9),N0.addEventListener("sessionend",p$),this.render=function(z,v){if(v!==void 0&&v.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(z.matrixWorldAutoUpdate===!0)z.updateMatrixWorld();if(v.parent===null&&v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(N0.enabled===!0&&N0.isPresenting===!0){if(N0.cameraAutoUpdate===!0)N0.updateCamera(v);v=N0.getCamera()}if(z.isScene===!0)z.onBeforeRender(M,z,v,w);if(O=B0.get(z,I.length),O.init(v),I.push(O),Z0.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),j.setFromProjectionMatrix(Z0),H0=this.localClippingEnabled,n=g0.init(this.clippingPlanes,H0),R=R0.get(z,F.length),R.init(),F.push(R),N0.enabled===!0&&N0.isPresenting===!0){let X0=M.xr.getDepthSensingMesh();if(X0!==null)v7(X0,v,-1/0,M.sortObjects)}if(v7(z,v,0,M.sortObjects),R.finish(),M.sortObjects===!0)R.sort(l,Y0);if(o=N0.enabled===!1||N0.isPresenting===!1||N0.hasDepthSensing()===!1,o)C0.addToRenderList(R,z);if(this.info.render.frame++,n===!0)g0.beginShadows();let p=O.state.shadowsArray;if(D0.render(p,z,v),n===!0)g0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:u,transmissive:h}=R;if(O.setupLights(),v.isArrayCamera){let X0=v.cameras;if(h.length>0)for(let V0=0,_0=X0.length;V0<_0;V0++){let T0=X0[V0];d$(u,h,z,T0)}if(o)C0.render(z);for(let V0=0,_0=X0.length;V0<_0;V0++){let T0=X0[V0];m$(R,z,T0,T0.viewport)}}else{if(h.length>0)d$(u,h,z,v);if(o)C0.render(z);m$(R,z,v)}if(w!==null&&C===0)P0.updateMultisampleRenderTarget(w),P0.updateRenderTargetMipmap(w);if(z.isScene===!0)z.onAfterRender(M,z,v);if(s0.resetDefaultState(),f=-1,V=null,I.pop(),I.length>0){if(O=I[I.length-1],n===!0)g0.setGlobalState(M.clippingPlanes,O.state.camera)}else O=null;if(F.pop(),F.length>0)R=F[F.length-1];else R=null};function v7(z,v,p,u){if(z.visible===!1)return;if(z.layers.test(v.layers)){if(z.isGroup)p=z.renderOrder;else if(z.isLOD){if(z.autoUpdate===!0)z.update(v)}else if(z.isLight){if(O.pushLight(z),z.castShadow)O.pushShadow(z)}else if(z.isSprite){if(!z.frustumCulled||j.intersectsSprite(z)){if(u)y0.setFromMatrixPosition(z.matrixWorld).applyMatrix4(Z0);let V0=Q0.update(z),_0=z.material;if(_0.visible)R.push(z,V0,_0,p,y0.z,null)}}else if(z.isMesh||z.isLine||z.isPoints){if(!z.frustumCulled||j.intersectsObject(z)){let V0=Q0.update(z),_0=z.material;if(u){if(z.boundingSphere!==void 0){if(z.boundingSphere===null)z.computeBoundingSphere();y0.copy(z.boundingSphere.center)}else{if(V0.boundingSphere===null)V0.computeBoundingSphere();y0.copy(V0.boundingSphere.center)}y0.applyMatrix4(z.matrixWorld).applyMatrix4(Z0)}if(Array.isArray(_0)){let T0=V0.groups;for(let b0=0,p0=T0.length;b0<p0;b0++){let v0=T0[b0],r0=_0[v0.materialIndex];if(r0&&r0.visible)R.push(z,V0,r0,p,y0.z,v0)}}else if(_0.visible)R.push(z,V0,_0,p,y0.z,null)}}}let X0=z.children;for(let V0=0,_0=X0.length;V0<_0;V0++)v7(X0[V0],v,p,u)}function m$(z,v,p,u){let{opaque:h,transmissive:X0,transparent:V0}=z;if(O.setupLightsView(p),n===!0)g0.setGlobalState(M.clippingPlanes,p);if(u)J0.viewport(L.copy(u));if(h.length>0)kJ(h,v,p);if(X0.length>0)kJ(X0,v,p);if(V0.length>0)kJ(V0,v,p);J0.buffers.depth.setTest(!0),J0.buffers.depth.setMask(!0),J0.buffers.color.setMask(!0),J0.setPolygonOffset(!1)}function d$(z,v,p,u){if((p.isScene===!0?p.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[u.id]===void 0)O.state.transmissionRenderTarget[u.id]=new R9(1,1,{generateMipmaps:!0,type:$0.has("EXT_color_buffer_half_float")||$0.has("EXT_color_buffer_float")?QJ:A9,minFilter:L6,samples:4,stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:t0.workingColorSpace});let X0=O.state.transmissionRenderTarget[u.id],V0=u.viewport||L;X0.setSize(V0.z*M.transmissionResolutionScale,V0.w*M.transmissionResolutionScale);let _0=M.getRenderTarget();if(M.setRenderTarget(X0),M.getClearColor(g),m=M.getClearAlpha(),m<1)M.setClearColor(16777215,0.5);if(M.clear(),o)C0.render(p);let T0=M.toneMapping;M.toneMapping=F9;let b0=u.viewport;if(u.viewport!==void 0)u.viewport=void 0;if(O.setupLightsView(u),n===!0)g0.setGlobalState(M.clippingPlanes,u);if(kJ(z,p,u),P0.updateMultisampleRenderTarget(X0),P0.updateRenderTargetMipmap(X0),$0.has("WEBGL_multisampled_render_to_texture")===!1){let p0=!1;for(let v0=0,r0=v.length;v0<r0;v0++){let Z8=v[v0],G8=Z8.object,F8=Z8.geometry,J8=Z8.material,h0=Z8.group;if(J8.side===x8&&G8.layers.test(u.layers)){let C8=J8.side;J8.side=f8,J8.needsUpdate=!0,l$(G8,p,u,F8,J8,h0),J8.side=C8,J8.needsUpdate=!0,p0=!0}}if(p0===!0)P0.updateMultisampleRenderTarget(X0),P0.updateRenderTargetMipmap(X0)}if(M.setRenderTarget(_0),M.setClearColor(g,m),b0!==void 0)u.viewport=b0;M.toneMapping=T0}function kJ(z,v,p){let u=v.isScene===!0?v.overrideMaterial:null;for(let h=0,X0=z.length;h<X0;h++){let V0=z[h],_0=V0.object,T0=V0.geometry,b0=u===null?V0.material:u,p0=V0.group;if(_0.layers.test(p.layers))l$(_0,v,p,T0,b0,p0)}}function l$(z,v,p,u,h,X0){if(z.onBeforeRender(M,v,p,u,h,X0),z.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),h.onBeforeRender(M,v,p,u,z,X0),h.transparent===!0&&h.side===x8&&h.forceSinglePass===!1)h.side=f8,h.needsUpdate=!0,M.renderBufferDirect(p,v,u,h,z,X0),h.side=R6,h.needsUpdate=!0,M.renderBufferDirect(p,v,u,h,z,X0),h.side=x8;else M.renderBufferDirect(p,v,u,h,z,X0);z.onAfterRender(M,v,p,u,h,X0)}function LJ(z,v,p){if(v.isScene!==!0)v=S0;let u=O0.get(z),h=O.state.lights,X0=O.state.shadowsArray,V0=h.state.version,_0=i.getParameters(z,h.state,X0,v,p),T0=i.getProgramCacheKey(_0),b0=u.programs;if(u.environment=z.isMeshStandardMaterial?v.environment:null,u.fog=v.fog,u.envMap=(z.isMeshStandardMaterial?k:A).get(z.envMap||u.environment),u.envMapRotation=u.environment!==null&&z.envMap===null?v.environmentRotation:z.envMapRotation,b0===void 0)z.addEventListener("dispose",L0),b0=new Map,u.programs=b0;let p0=b0.get(T0);if(p0!==void 0){if(u.currentProgram===p0&&u.lightsStateVersion===V0)return c$(z,_0),p0}else _0.uniforms=i.getUniforms(z),z.onBeforeCompile(_0,M),p0=i.acquireProgram(_0,T0),b0.set(T0,p0),u.uniforms=_0.uniforms;let v0=u.uniforms;if(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)v0.clippingPlanes=g0.uniform;if(c$(z,_0),u.needsLights=jY(z),u.lightsStateVersion=V0,u.needsLights)v0.ambientLightColor.value=h.state.ambient,v0.lightProbe.value=h.state.probe,v0.directionalLights.value=h.state.directional,v0.directionalLightShadows.value=h.state.directionalShadow,v0.spotLights.value=h.state.spot,v0.spotLightShadows.value=h.state.spotShadow,v0.rectAreaLights.value=h.state.rectArea,v0.ltc_1.value=h.state.rectAreaLTC1,v0.ltc_2.value=h.state.rectAreaLTC2,v0.pointLights.value=h.state.point,v0.pointLightShadows.value=h.state.pointShadow,v0.hemisphereLights.value=h.state.hemi,v0.directionalShadowMap.value=h.state.directionalShadowMap,v0.directionalShadowMatrix.value=h.state.directionalShadowMatrix,v0.spotShadowMap.value=h.state.spotShadowMap,v0.spotLightMatrix.value=h.state.spotLightMatrix,v0.spotLightMap.value=h.state.spotLightMap,v0.pointShadowMap.value=h.state.pointShadowMap,v0.pointShadowMatrix.value=h.state.pointShadowMatrix;return u.currentProgram=p0,u.uniformsList=null,p0}function u$(z){if(z.uniformsList===null){let v=z.currentProgram.getUniforms();z.uniformsList=FJ.seqWithValue(v.seq,z.uniforms)}return z.uniformsList}function c$(z,v){let p=O0.get(z);p.outputColorSpace=v.outputColorSpace,p.batching=v.batching,p.batchingColor=v.batchingColor,p.instancing=v.instancing,p.instancingColor=v.instancingColor,p.instancingMorph=v.instancingMorph,p.skinning=v.skinning,p.morphTargets=v.morphTargets,p.morphNormals=v.morphNormals,p.morphColors=v.morphColors,p.morphTargetsCount=v.morphTargetsCount,p.numClippingPlanes=v.numClippingPlanes,p.numIntersection=v.numClipIntersection,p.vertexAlphas=v.vertexAlphas,p.vertexTangents=v.vertexTangents,p.toneMapping=v.toneMapping}function TY(z,v,p,u,h){if(v.isScene!==!0)v=S0;P0.resetTextureUnits();let X0=v.fog,V0=u.isMeshStandardMaterial?v.environment:null,_0=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ZJ,T0=(u.isMeshStandardMaterial?k:A).get(u.envMap||V0),b0=u.vertexColors===!0&&!!p.attributes.color&&p.attributes.color.itemSize===4,p0=!!p.attributes.tangent&&(!!u.normalMap||u.anisotropy>0),v0=!!p.morphAttributes.position,r0=!!p.morphAttributes.normal,Z8=!!p.morphAttributes.color,G8=F9;if(u.toneMapped){if(w===null||w.isXRRenderTarget===!0)G8=M.toneMapping}let F8=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,J8=F8!==void 0?F8.length:0,h0=O0.get(u),C8=O.state.lights;if(n===!0){if(H0===!0||z!==V){let j8=z===V&&u.id===f;g0.setState(u,z,j8)}}let K8=!1;if(u.version===h0.__version){if(h0.needsLights&&h0.lightsStateVersion!==C8.state.version)K8=!0;else if(h0.outputColorSpace!==_0)K8=!0;else if(h.isBatchedMesh&&h0.batching===!1)K8=!0;else if(!h.isBatchedMesh&&h0.batching===!0)K8=!0;else if(h.isBatchedMesh&&h0.batchingColor===!0&&h.colorTexture===null)K8=!0;else if(h.isBatchedMesh&&h0.batchingColor===!1&&h.colorTexture!==null)K8=!0;else if(h.isInstancedMesh&&h0.instancing===!1)K8=!0;else if(!h.isInstancedMesh&&h0.instancing===!0)K8=!0;else if(h.isSkinnedMesh&&h0.skinning===!1)K8=!0;else if(!h.isSkinnedMesh&&h0.skinning===!0)K8=!0;else if(h.isInstancedMesh&&h0.instancingColor===!0&&h.instanceColor===null)K8=!0;else if(h.isInstancedMesh&&h0.instancingColor===!1&&h.instanceColor!==null)K8=!0;else if(h.isInstancedMesh&&h0.instancingMorph===!0&&h.morphTexture===null)K8=!0;else if(h.isInstancedMesh&&h0.instancingMorph===!1&&h.morphTexture!==null)K8=!0;else if(h0.envMap!==T0)K8=!0;else if(u.fog===!0&&h0.fog!==X0)K8=!0;else if(h0.numClippingPlanes!==void 0&&(h0.numClippingPlanes!==g0.numPlanes||h0.numIntersection!==g0.numIntersection))K8=!0;else if(h0.vertexAlphas!==b0)K8=!0;else if(h0.vertexTangents!==p0)K8=!0;else if(h0.morphTargets!==v0)K8=!0;else if(h0.morphNormals!==r0)K8=!0;else if(h0.morphColors!==Z8)K8=!0;else if(h0.toneMapping!==G8)K8=!0;else if(h0.morphTargetsCount!==J8)K8=!0}else K8=!0,h0.__version=u.version;let n8=h0.currentProgram;if(K8===!0)n8=LJ(u,v,h);let Q6=!1,g8=!1,v6=!1,q8=n8.getUniforms(),d8=h0.uniforms;if(J0.useProgram(n8.program))Q6=!0,g8=!0,v6=!0;if(u.id!==f)f=u.id,g8=!0;if(Q6||V!==z){if(J0.buffers.depth.getReversed())E0.copy(z.projectionMatrix),LK(E0),zK(E0),q8.setValue(_,"projectionMatrix",E0);else q8.setValue(_,"projectionMatrix",z.projectionMatrix);q8.setValue(_,"viewMatrix",z.matrixWorldInverse);let v8=q8.map.cameraPosition;if(v8!==void 0)v8.setValue(_,F0.setFromMatrixPosition(z.matrixWorld));if(k0.logarithmicDepthBuffer)q8.setValue(_,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2));if(u.isMeshPhongMaterial||u.isMeshToonMaterial||u.isMeshLambertMaterial||u.isMeshBasicMaterial||u.isMeshStandardMaterial||u.isShaderMaterial)q8.setValue(_,"isOrthographic",z.isOrthographicCamera===!0);if(V!==z)V=z,g8=!0,v6=!0}if(h.isSkinnedMesh){q8.setOptional(_,h,"bindMatrix"),q8.setOptional(_,h,"bindMatrixInverse");let j8=h.skeleton;if(j8){if(j8.boneTexture===null)j8.computeBoneTexture();q8.setValue(_,"boneTexture",j8.boneTexture,P0)}}if(h.isBatchedMesh){if(q8.setOptional(_,h,"batchingTexture"),q8.setValue(_,"batchingTexture",h._matricesTexture,P0),q8.setOptional(_,h,"batchingIdTexture"),q8.setValue(_,"batchingIdTexture",h._indirectTexture,P0),q8.setOptional(_,h,"batchingColorTexture"),h._colorsTexture!==null)q8.setValue(_,"batchingColorTexture",h._colorsTexture,P0)}let l8=p.morphAttributes;if(l8.position!==void 0||l8.normal!==void 0||l8.color!==void 0)n0.update(h,p,n8);if(g8||h0.receiveShadow!==h.receiveShadow)h0.receiveShadow=h.receiveShadow,q8.setValue(_,"receiveShadow",h.receiveShadow);if(u.isMeshGouraudMaterial&&u.envMap!==null)d8.envMap.value=T0,d8.flipEnvMap.value=T0.isCubeTexture&&T0.isRenderTargetTexture===!1?-1:1;if(u.isMeshStandardMaterial&&u.envMap===null&&v.environment!==null)d8.envMapIntensity.value=v.environmentIntensity;if(g8){if(q8.setValue(_,"toneMappingExposure",M.toneMappingExposure),h0.needsLights)SY(d8,v6);if(X0&&u.fog===!0)f0.refreshFogUniforms(d8,X0);f0.refreshMaterialUniforms(d8,u,a,d,O.state.transmissionRenderTarget[z.id]),FJ.upload(_,u$(h0),d8,P0)}if(u.isShaderMaterial&&u.uniformsNeedUpdate===!0)FJ.upload(_,u$(h0),d8,P0),u.uniformsNeedUpdate=!1;if(u.isSpriteMaterial)q8.setValue(_,"center",h.center);if(q8.setValue(_,"modelViewMatrix",h.modelViewMatrix),q8.setValue(_,"normalMatrix",h.normalMatrix),q8.setValue(_,"modelMatrix",h.matrixWorld),u.isShaderMaterial||u.isRawShaderMaterial){let j8=u.uniformsGroups;for(let v8=0,h7=j8.length;v8<h7;v8++){let j9=j8[v8];D8.update(j9,n8),D8.bind(j9,n8)}}return n8}function SY(z,v){z.ambientLightColor.needsUpdate=v,z.lightProbe.needsUpdate=v,z.directionalLights.needsUpdate=v,z.directionalLightShadows.needsUpdate=v,z.pointLights.needsUpdate=v,z.pointLightShadows.needsUpdate=v,z.spotLights.needsUpdate=v,z.spotLightShadows.needsUpdate=v,z.rectAreaLights.needsUpdate=v,z.hemisphereLights.needsUpdate=v}function jY(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(z,v,p){O0.get(z.texture).__webglTexture=v,O0.get(z.depthTexture).__webglTexture=p;let u=O0.get(z);if(u.__hasExternalTextures=!0,u.__autoAllocateDepthBuffer=p===void 0,!u.__autoAllocateDepthBuffer){if($0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),u.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(z,v){let p=O0.get(z);p.__webglFramebuffer=v,p.__useDefaultFramebuffer=v===void 0};let yY=_.createFramebuffer();this.setRenderTarget=function(z,v=0,p=0){w=z,S=v,C=p;let u=!0,h=null,X0=!1,V0=!1;if(z){let T0=O0.get(z);if(T0.__useDefaultFramebuffer!==void 0)J0.bindFramebuffer(_.FRAMEBUFFER,null),u=!1;else if(T0.__webglFramebuffer===void 0)P0.setupRenderTarget(z);else if(T0.__hasExternalTextures)P0.rebindTextures(z,O0.get(z.texture).__webglTexture,O0.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let v0=z.depthTexture;if(T0.__boundDepthTexture!==v0){if(v0!==null&&O0.has(v0)&&(z.width!==v0.image.width||z.height!==v0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P0.setupDepthRenderbuffer(z)}}let b0=z.texture;if(b0.isData3DTexture||b0.isDataArrayTexture||b0.isCompressedArrayTexture)V0=!0;let p0=O0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget){if(Array.isArray(p0[v]))h=p0[v][p];else h=p0[v];X0=!0}else if(z.samples>0&&P0.useMultisampledRTT(z)===!1)h=O0.get(z).__webglMultisampledFramebuffer;else if(Array.isArray(p0))h=p0[p];else h=p0;L.copy(z.viewport),T.copy(z.scissor),x=z.scissorTest}else L.copy(U0).multiplyScalar(a).floor(),T.copy(q0).multiplyScalar(a).floor(),x=I0;if(p!==0)h=yY;if(J0.bindFramebuffer(_.FRAMEBUFFER,h)&&u)J0.drawBuffers(z,h);if(J0.viewport(L),J0.scissor(T),J0.setScissorTest(x),X0){let T0=O0.get(z.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_CUBE_MAP_POSITIVE_X+v,T0.__webglTexture,p)}else if(V0){let T0=O0.get(z.texture),b0=v;_.framebufferTextureLayer(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,T0.__webglTexture,p,b0)}else if(z!==null&&p!==0){let T0=O0.get(z.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,T0.__webglTexture,p)}f=-1},this.readRenderTargetPixels=function(z,v,p,u,h,X0,V0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _0=O0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&V0!==void 0)_0=_0[V0];if(_0){J0.bindFramebuffer(_.FRAMEBUFFER,_0);try{let T0=z.texture,b0=T0.format,p0=T0.type;if(!k0.textureFormatReadable(b0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!k0.textureTypeReadable(p0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(v>=0&&v<=z.width-u&&(p>=0&&p<=z.height-h))_.readPixels(v,p,u,h,d0.convert(b0),d0.convert(p0),X0)}finally{let T0=w!==null?O0.get(w).__webglFramebuffer:null;J0.bindFramebuffer(_.FRAMEBUFFER,T0)}}},this.readRenderTargetPixelsAsync=async function(z,v,p,u,h,X0,V0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _0=O0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&V0!==void 0)_0=_0[V0];if(_0){let T0=z.texture,b0=T0.format,p0=T0.type;if(!k0.textureFormatReadable(b0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!k0.textureTypeReadable(p0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(v>=0&&v<=z.width-u&&(p>=0&&p<=z.height-h)){J0.bindFramebuffer(_.FRAMEBUFFER,_0);let v0=_.createBuffer();_.bindBuffer(_.PIXEL_PACK_BUFFER,v0),_.bufferData(_.PIXEL_PACK_BUFFER,X0.byteLength,_.STREAM_READ),_.readPixels(v,p,u,h,d0.convert(b0),d0.convert(p0),0);let r0=w!==null?O0.get(w).__webglFramebuffer:null;J0.bindFramebuffer(_.FRAMEBUFFER,r0);let Z8=_.fenceSync(_.SYNC_GPU_COMMANDS_COMPLETE,0);return _.flush(),await kK(_,Z8,4),_.bindBuffer(_.PIXEL_PACK_BUFFER,v0),_.getBufferSubData(_.PIXEL_PACK_BUFFER,0,X0),_.deleteBuffer(v0),_.deleteSync(Z8),X0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(z,v=null,p=0){if(z.isTexture!==!0)l9("WebGLRenderer: copyFramebufferToTexture function signature has changed."),v=arguments[0]||null,z=arguments[1];let u=Math.pow(2,-p),h=Math.floor(z.image.width*u),X0=Math.floor(z.image.height*u),V0=v!==null?v.x:0,_0=v!==null?v.y:0;P0.setTexture2D(z,0),_.copyTexSubImage2D(_.TEXTURE_2D,p,0,0,V0,_0,h,X0),J0.unbindTexture()};let fY=_.createFramebuffer(),vY=_.createFramebuffer();if(this.copyTextureToTexture=function(z,v,p=null,u=null,h=0,X0=null){if(z.isTexture!==!0)l9("WebGLRenderer: copyTextureToTexture function signature has changed."),u=arguments[0]||null,z=arguments[1],v=arguments[2],X0=arguments[3]||0,p=null;if(X0===null)if(h!==0)l9("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),X0=h,h=0;else X0=0;let V0,_0,T0,b0,p0,v0,r0,Z8,G8,F8=z.isCompressedTexture?z.mipmaps[X0]:z.image;if(p!==null)V0=p.max.x-p.min.x,_0=p.max.y-p.min.y,T0=p.isBox3?p.max.z-p.min.z:1,b0=p.min.x,p0=p.min.y,v0=p.isBox3?p.min.z:0;else{let l8=Math.pow(2,-h);if(V0=Math.floor(F8.width*l8),_0=Math.floor(F8.height*l8),z.isDataArrayTexture)T0=F8.depth;else if(z.isData3DTexture)T0=Math.floor(F8.depth*l8);else T0=1;b0=0,p0=0,v0=0}if(u!==null)r0=u.x,Z8=u.y,G8=u.z;else r0=0,Z8=0,G8=0;let J8=d0.convert(v.format),h0=d0.convert(v.type),C8;if(v.isData3DTexture)P0.setTexture3D(v,0),C8=_.TEXTURE_3D;else if(v.isDataArrayTexture||v.isCompressedArrayTexture)P0.setTexture2DArray(v,0),C8=_.TEXTURE_2D_ARRAY;else P0.setTexture2D(v,0),C8=_.TEXTURE_2D;_.pixelStorei(_.UNPACK_FLIP_Y_WEBGL,v.flipY),_.pixelStorei(_.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),_.pixelStorei(_.UNPACK_ALIGNMENT,v.unpackAlignment);let K8=_.getParameter(_.UNPACK_ROW_LENGTH),n8=_.getParameter(_.UNPACK_IMAGE_HEIGHT),Q6=_.getParameter(_.UNPACK_SKIP_PIXELS),g8=_.getParameter(_.UNPACK_SKIP_ROWS),v6=_.getParameter(_.UNPACK_SKIP_IMAGES);_.pixelStorei(_.UNPACK_ROW_LENGTH,F8.width),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,F8.height),_.pixelStorei(_.UNPACK_SKIP_PIXELS,b0),_.pixelStorei(_.UNPACK_SKIP_ROWS,p0),_.pixelStorei(_.UNPACK_SKIP_IMAGES,v0);let q8=z.isDataArrayTexture||z.isData3DTexture,d8=v.isDataArrayTexture||v.isData3DTexture;if(z.isDepthTexture){let l8=O0.get(z),j8=O0.get(v),v8=O0.get(l8.__renderTarget),h7=O0.get(j8.__renderTarget);J0.bindFramebuffer(_.READ_FRAMEBUFFER,v8.__webglFramebuffer),J0.bindFramebuffer(_.DRAW_FRAMEBUFFER,h7.__webglFramebuffer);for(let j9=0;j9<T0;j9++){if(q8)_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,O0.get(z).__webglTexture,h,v0+j9),_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,O0.get(v).__webglTexture,X0,G8+j9);_.blitFramebuffer(b0,p0,V0,_0,r0,Z8,V0,_0,_.DEPTH_BUFFER_BIT,_.NEAREST)}J0.bindFramebuffer(_.READ_FRAMEBUFFER,null),J0.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else if(h!==0||z.isRenderTargetTexture||O0.has(z)){let l8=O0.get(z),j8=O0.get(v);J0.bindFramebuffer(_.READ_FRAMEBUFFER,fY),J0.bindFramebuffer(_.DRAW_FRAMEBUFFER,vY);for(let v8=0;v8<T0;v8++){if(q8)_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,l8.__webglTexture,h,v0+v8);else _.framebufferTexture2D(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,l8.__webglTexture,h);if(d8)_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,j8.__webglTexture,X0,G8+v8);else _.framebufferTexture2D(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,j8.__webglTexture,X0);if(h!==0)_.blitFramebuffer(b0,p0,V0,_0,r0,Z8,V0,_0,_.COLOR_BUFFER_BIT,_.NEAREST);else if(d8)_.copyTexSubImage3D(C8,X0,r0,Z8,G8+v8,b0,p0,V0,_0);else _.copyTexSubImage2D(C8,X0,r0,Z8,b0,p0,V0,_0)}J0.bindFramebuffer(_.READ_FRAMEBUFFER,null),J0.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else if(d8)if(z.isDataTexture||z.isData3DTexture)_.texSubImage3D(C8,X0,r0,Z8,G8,V0,_0,T0,J8,h0,F8.data);else if(v.isCompressedArrayTexture)_.compressedTexSubImage3D(C8,X0,r0,Z8,G8,V0,_0,T0,J8,F8.data);else _.texSubImage3D(C8,X0,r0,Z8,G8,V0,_0,T0,J8,h0,F8);else if(z.isDataTexture)_.texSubImage2D(_.TEXTURE_2D,X0,r0,Z8,V0,_0,J8,h0,F8.data);else if(z.isCompressedTexture)_.compressedTexSubImage2D(_.TEXTURE_2D,X0,r0,Z8,F8.width,F8.height,J8,F8.data);else _.texSubImage2D(_.TEXTURE_2D,X0,r0,Z8,V0,_0,J8,h0,F8);if(_.pixelStorei(_.UNPACK_ROW_LENGTH,K8),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,n8),_.pixelStorei(_.UNPACK_SKIP_PIXELS,Q6),_.pixelStorei(_.UNPACK_SKIP_ROWS,g8),_.pixelStorei(_.UNPACK_SKIP_IMAGES,v6),X0===0&&v.generateMipmaps)_.generateMipmap(C8);J0.unbindTexture()},this.copyTextureToTexture3D=function(z,v,p=null,u=null,h=0){if(z.isTexture!==!0)l9("WebGLRenderer: copyTextureToTexture3D function signature has changed."),p=arguments[0]||null,u=arguments[1]||null,z=arguments[2],v=arguments[3],h=arguments[4]||0;return l9('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(z,v,p,u,h)},this.initRenderTarget=function(z){if(O0.get(z).__webglFramebuffer===void 0)P0.setupRenderTarget(z)},this.initTexture=function(z){if(z.isCubeTexture)P0.setTextureCube(z,0);else if(z.isData3DTexture)P0.setTexture3D(z,0);else if(z.isDataArrayTexture||z.isCompressedArrayTexture)P0.setTexture2DArray(z,0);else P0.setTexture2D(z,0);J0.unbindTexture()},this.resetState=function(){S=0,C=0,w=null,J0.reset(),s0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return MK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorspace=t0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=t0._getUnpackColorSpace()}}var OY={type:"change"},h$={type:"start"},GY={type:"end"},f7=new YJ,FY=new r8,y5=Math.cos(70*rQ.DEG2RAD),L8=new P,b8=2*Math.PI,W8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},v$=0.000001;class x$ extends P7{constructor(J,Q=null){super(J,Q);if(this.state=W8.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_9.ROTATE,MIDDLE:_9.DOLLY,RIGHT:_9.PAN},this.touches={ONE:w9.ROTATE,TWO:w9.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new e8,this._lastTargetPosition=new P,this._quat=new e8().setFromUnitVectors(J.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new EJ,this._sphericalDelta=new EJ,this._scale=1,this._panOffset=new P,this._rotateStart=new W0,this._rotateEnd=new W0,this._rotateDelta=new W0,this._panStart=new W0,this._panEnd=new W0,this._panDelta=new W0,this._dollyStart=new W0,this._dollyEnd=new W0,this._dollyDelta=new W0,this._dollyDirection=new P,this._mouse=new W0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=v5.bind(this),this._onPointerDown=f5.bind(this),this._onPointerUp=h5.bind(this),this._onContextMenu=l5.bind(this),this._onMouseWheel=g5.bind(this),this._onKeyDown=p5.bind(this),this._onTouchStart=m5.bind(this),this._onTouchMove=d5.bind(this),this._onMouseDown=x5.bind(this),this._onMouseMove=b5.bind(this),this._interceptControlDown=u5.bind(this),this._interceptControlUp=c5.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(OY),this.update(),this.state=W8.NONE}update(J=null){let Q=this.object.position;if(L8.copy(Q).sub(this.target),L8.applyQuaternion(this._quat),this._spherical.setFromVector3(L8),this.autoRotate&&this.state===W8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite($)&&isFinite(Z)){if($<-Math.PI)$+=b8;else if($>Math.PI)$-=b8;if(Z<-Math.PI)Z+=b8;else if(Z>Math.PI)Z-=b8;if($<=Z)this._spherical.theta=Math.max($,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+Z)/2?Math.max($,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let K=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Y=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),K=Y!=this._spherical.radius}if(L8.setFromSpherical(this._spherical),L8.applyQuaternion(this._quatInverse),Q.copy(this.target).add(L8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Y=null;if(this.object.isPerspectiveCamera){let U=L8.length();Y=this._clampDistance(U*this._scale);let X=U-Y;this.object.position.addScaledVector(this._dollyDirection,X),this.object.updateMatrixWorld(),K=!!X}else if(this.object.isOrthographicCamera){let U=new P(this._mouse.x,this._mouse.y,0);U.unproject(this.object);let X=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),K=X!==this.object.zoom;let H=new P(this._mouse.x,this._mouse.y,0);H.unproject(this.object),this.object.position.sub(H).add(U),this.object.updateMatrixWorld(),Y=L8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Y!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Y).add(this.object.position);else if(f7.origin.copy(this.object.position),f7.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(f7.direction))<y5)this.object.lookAt(this.target);else FY.setFromNormalAndCoplanarPoint(this.object.up,this.target),f7.intersectPlane(FY,this.target)}else if(this.object.isOrthographicCamera){let Y=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Y!==this.object.zoom)this.object.updateProjectionMatrix(),K=!0}if(this._scale=1,this._performCursorZoom=!1,K||this._lastPosition.distanceToSquared(this.object.position)>v$||8*(1-this._lastQuaternion.dot(this.object.quaternion))>v$||this._lastTargetPosition.distanceToSquared(this.target)>v$)return this.dispatchEvent(OY),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return b8/60*this.autoRotateSpeed*J;else return b8/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){L8.setFromMatrixColumn(Q,0),L8.multiplyScalar(-J),this._panOffset.add(L8)}_panUp(J,Q){if(this.screenSpacePanning===!0)L8.setFromMatrixColumn(Q,1);else L8.setFromMatrixColumn(Q,0),L8.crossVectors(this.object.up,L8);L8.multiplyScalar(J),this._panOffset.add(L8)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;L8.copy(Z).sub(this.target);let K=L8.length();K*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*K/$.clientHeight,this.object.matrix),this._panUp(2*Q*K/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),Z=J-$.left,K=Q-$.top,Y=$.width,U=$.height;this._mouse.x=Z/Y*2-1,this._mouse.y=-(K/U)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientX),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(b8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(b8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(b8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-b8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(b8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-b8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._rotateStart.set($,Z)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panStart.set($,Z)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyStart.set(0,K)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+$.x),K=0.5*(J.pageY+$.y);this._rotateEnd.set(Z,K)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(b8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(b8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panEnd.set($,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyEnd.set(0,K),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Y=(J.pageX+Q.x)*0.5,U=(J.pageY+Q.y)*0.5;this._updateZoomParameters(Y,U)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new W0,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function f5(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J)}function v5(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function h5(J){switch(this._removePointer(J),this._pointers.length){case 0:this.domElement.releasePointerCapture(J.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(GY),this.state=W8.NONE;break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function x5(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case _9.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=W8.DOLLY;break;case _9.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=W8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=W8.ROTATE}break;case _9.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=W8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=W8.PAN}break;default:this.state=W8.NONE}if(this.state!==W8.NONE)this.dispatchEvent(h$)}function b5(J){switch(this.state){case W8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case W8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case W8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function g5(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==W8.NONE)return;J.preventDefault(),this.dispatchEvent(h$),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(GY)}function p5(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function m5(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case w9.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(J),this.state=W8.TOUCH_ROTATE;break;case w9.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(J),this.state=W8.TOUCH_PAN;break;default:this.state=W8.NONE}break;case 2:switch(this.touches.TWO){case w9.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=W8.TOUCH_DOLLY_PAN;break;case w9.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=W8.TOUCH_DOLLY_ROTATE;break;default:this.state=W8.NONE}break;default:this.state=W8.NONE}if(this.state!==W8.NONE)this.dispatchEvent(h$)}function d5(J){switch(this._trackPointer(J),this.state){case W8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case W8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case W8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case W8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=W8.NONE}}function l5(J){if(this.enabled===!1)return;J.preventDefault()}function u5(J){if(J.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function c5(J){if(J.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class b$ extends _6{constructor(){super();let J=new w0;J.deleteAttribute("uv");let Q=new e0({side:f8}),$=new e0,Z=new a9(16777215,900,28,2);Z.position.set(0.418,16.199,0.3),this.add(Z);let K=new c(J,Q);K.position.set(-0.757,13.219,0.717),K.scale.set(31.713,28.305,28.591),this.add(K);let Y=new c(J,$);Y.position.set(-10.906,2.009,1.846),Y.rotation.set(0,-0.195,0),Y.scale.set(2.328,7.905,4.651),this.add(Y);let U=new c(J,$);U.position.set(-5.607,-0.754,-0.758),U.rotation.set(0,0.994,0),U.scale.set(1.97,1.534,3.955),this.add(U);let X=new c(J,$);X.position.set(6.167,0.857,7.803),X.rotation.set(0,0.561,0),X.scale.set(3.927,6.285,3.687),this.add(X);let H=new c(J,$);H.position.set(-2.017,0.018,6.124),H.rotation.set(0,0.333,0),H.scale.set(2.002,4.566,2.064),this.add(H);let W=new c(J,$);W.position.set(2.291,-0.756,-2.621),W.rotation.set(0,-0.286,0),W.scale.set(1.546,1.552,1.496),this.add(W);let N=new c(J,$);N.position.set(-2.193,-0.369,-5.547),N.rotation.set(0,0.516,0),N.scale.set(3.875,3.487,2.986),this.add(N);let q=new c(J,f6(50));q.position.set(-16.116,14.37,8.208),q.scale.set(0.1,2.428,2.739),this.add(q);let D=new c(J,f6(50));D.position.set(-16.109,18.021,-8.207),D.scale.set(0.1,2.425,2.751),this.add(D);let E=new c(J,f6(17));E.position.set(14.904,12.198,-1.832),E.scale.set(0.15,4.265,6.331),this.add(E);let G=new c(J,f6(43));G.position.set(-0.462,8.89,14.52),G.scale.set(4.38,5.441,0.088),this.add(G);let R=new c(J,f6(20));R.position.set(3.235,11.486,-12.541),R.scale.set(2.5,2,0.1),this.add(R);let O=new c(J,f6(100));O.position.set(0,20,0),O.scale.set(1,0.1,1),this.add(O)}dispose(){let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function f6(J){let Q=new C6;return Q.color.setScalar(J),Q}function MY(J,Q=!1){let $=J[0].index!==null,Z=new Set(Object.keys(J[0].attributes)),K=new Set(Object.keys(J[0].morphAttributes)),Y={},U={},X=J[0].morphTargetsRelative,H=new B8,W=0;for(let N=0;N<J.length;++N){let q=J[N],D=0;if($!==(q.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let E in q.attributes){if(!Z.has(E))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+'. All geometries must have compatible attributes; make sure "'+E+'" attribute exists among all geometries, or in none of them.'),null;if(Y[E]===void 0)Y[E]=[];Y[E].push(q.attributes[E]),D++}if(D!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". Make sure all geometries have the same number of attributes."),null;if(X!==q.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let E in q.morphAttributes){if(!K.has(E))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+".  .morphAttributes must be consistent throughout all geometries."),null;if(U[E]===void 0)U[E]=[];U[E].push(q.morphAttributes[E])}if(Q){let E;if($)E=q.index.count;else if(q.attributes.position!==void 0)E=q.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". The geometry must have either an index or a position attribute"),null;H.addGroup(W,E,N),W+=E}}if($){let N=0,q=[];for(let D=0;D<J.length;++D){let E=J[D].index;for(let G=0;G<E.count;++G)q.push(E.getX(G)+N);N+=J[D].attributes.position.count}H.setIndex(q)}for(let N in Y){let q=RY(Y[N]);if(!q)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+N+" attribute."),null;H.setAttribute(N,q)}for(let N in U){let q=U[N][0].length;if(q===0)break;H.morphAttributes=H.morphAttributes||{},H.morphAttributes[N]=[];for(let D=0;D<q;++D){let E=[];for(let R=0;R<U[N].length;++R)E.push(U[N][R][D]);let G=RY(E);if(!G)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+N+" morphAttribute."),null;H.morphAttributes[N].push(G)}}return H}function RY(J){let Q,$,Z,K=-1,Y=0;for(let W=0;W<J.length;++W){let N=J[W];if(Q===void 0)Q=N.array.constructor;if(Q!==N.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=N.itemSize;if($!==N.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(Z===void 0)Z=N.normalized;if(Z!==N.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(K===-1)K=N.gpuType;if(K!==N.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;Y+=N.count*$}let U=new Q(Y),X=new h8(U,$,Z),H=0;for(let W=0;W<J.length;++W){let N=J[W];if(N.isInterleavedBufferAttribute){let q=H/$;for(let D=0,E=N.count;D<E;D++)for(let G=0;G<$;G++){let R=N.getComponent(D,G);X.setComponent(D+q,G,R)}}else U.set(N.array,H);H+=N.count*$}if(K!==void 0)X.gpuType=K;return X}function RJ(J=1337){let Q=J>>>0;return()=>{return Q=1664525*Q+1013904223>>>0,Q/4294967296}}function V9(J,Q=1,$=1,Z=!0){let K=new G7(J);if(K.wrapS=t6,K.wrapT=t6,K.repeat.set(Q,$),K.anisotropy=8,Z)K.colorSpace=I6;return K.needsUpdate=!0,K}function VY(){let $=document.createElement("canvas");$.width=1024,$.height=512;let Z=$.getContext("2d"),K=document.createElement("canvas");K.width=1024,K.height=512;let Y=K.getContext("2d"),U=RJ(4021),X=Z.createLinearGradient(0,0,1024,512);X.addColorStop(0,"#9c5227"),X.addColorStop(0.28,"#be6b35"),X.addColorStop(0.55,"#8e451e"),X.addColorStop(0.82,"#c57239"),X.addColorStop(1,"#984d23"),Z.fillStyle=X,Z.fillRect(0,0,1024,512),Y.fillStyle="#4c4c4c",Y.fillRect(0,0,1024,512);for(let H=0;H<4;H++){let W=H*512/4,N=128,q=(U()-0.5)*26;Z.fillStyle=q>0?`rgba(255,180,105,${q/255})`:`rgba(38,14,4,${-q/255})`,Z.fillRect(0,W,1024,128)}for(let H=0;H<512;H+=2){let W=0.005+U()*0.004,N=2+U()*6,q=U()*Math.PI*2,D=U()>0.42,E=0.05+U()*0.16;Z.strokeStyle=D?`rgba(42, 16, 6, ${E})`:`rgba(240, 158, 86, ${E*0.85})`,Z.lineWidth=1+U()*2.2,Z.beginPath();for(let G=0;G<=1024;G+=24){let R=H+Math.sin(G*W+q)*N;if(G===0)Z.moveTo(G,R);else Z.lineTo(G,R)}Z.stroke(),Y.strokeStyle=D?"rgba(95,95,95,0.22)":"rgba(55,55,55,0.18)",Y.lineWidth=1.5,Y.beginPath();for(let G=0;G<=1024;G+=32){let R=H+Math.sin(G*W+q)*N;if(G===0)Y.moveTo(G,R);else Y.lineTo(G,R)}Y.stroke()}for(let H=0;H<7;H++){let W=80+U()*864,N=40+U()*432,q=18+U()*34,D=7+U()*13,E=Z.createRadialGradient(W,N,1,W,N,q);E.addColorStop(0,"rgba(34, 12, 4, 0.72)"),E.addColorStop(0.55,"rgba(66, 26, 9, 0.35)"),E.addColorStop(1,"rgba(66, 26, 9, 0)"),Z.save(),Z.translate(W,N),Z.scale(1,D/q),Z.fillStyle=E,Z.beginPath(),Z.arc(0,0,q,0,Math.PI*2),Z.fill(),Z.restore()}return{map:V9($,1,1,!0),roughnessMap:V9(K,1,1,!1)}}function kY(){let $=document.createElement("canvas");$.width=512,$.height=512;let Z=$.getContext("2d"),K=RJ(8842),Y=Z.createLinearGradient(0,0,512,512);Y.addColorStop(0,"#c8b6a2"),Y.addColorStop(0.5,"#d5c4b0"),Y.addColorStop(1,"#bda893"),Z.fillStyle=Y,Z.fillRect(0,0,512,512);for(let H=0;H<240;H++){let W=K()*512,N=0.04+K()*0.1;Z.strokeStyle=K()>0.45?`rgba(115, 92, 70, ${N})`:`rgba(248, 238, 224, ${N})`,Z.lineWidth=0.8+K()*2.5,Z.beginPath(),Z.moveTo(0,W),Z.bezierCurveTo(168.96,W+(K()-0.5)*14,337.92,W+(K()-0.5)*14,512,W+(K()-0.5)*6),Z.stroke()}let U=Z.getImageData(0,0,512,512),X=U.data;for(let H=0;H<2800;H++){let W=Math.floor(K()*511),N=Math.floor(K()*511),q=K()>0.5,D=q?255:95,E=q?248:78,G=q?238:62,R=q?0.05:0.06,O=1-R;for(let F=0;F<2;F++)for(let I=0;I<2;I++){let M=((N+F)*512+(W+I))*4;X[M]=X[M]*O+D*R,X[M+1]=X[M+1]*O+E*R,X[M+2]=X[M+2]*O+G*R}}return Z.putImageData(U,0,0),{map:V9($,2,2,!0)}}function LY(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=document.createElement("canvas");Z.width=512,Z.height=512;let K=Z.getContext("2d"),Y=RJ(5190);$.fillStyle="#365140",$.fillRect(0,0,512,512);for(let N=0;N<60;N++){let q=Y()*512,D=Y()*512,E=36+Y()*90,G=$.createRadialGradient(q,D,2,q,D,E),R=Y()>0.45;G.addColorStop(0,R?"rgba(94, 128, 104, 0.14)":"rgba(20, 34, 26, 0.16)"),G.addColorStop(1,"rgba(42, 64, 51, 0)"),$.fillStyle=G,$.beginPath(),$.arc(q,D,E,0,Math.PI*2),$.fill()}K.fillStyle="#808080",K.fillRect(0,0,512,512);let U=$.getImageData(0,0,512,512),X=K.getImageData(0,0,512,512),H=U.data,W=X.data;for(let N=0;N<24000;N++){let q=Math.floor(Y()*511),D=Math.floor(Y()*511),E=Y(),G=E>0.52,R=G?116:16,O=G?148:28,F=G?126:20,I=G?0.12:0.16,M=1-I,B=Math.floor(95+E*75);for(let S=0;S<2;S++)for(let C=0;C<2;C++){let w=((D+S)*512+(q+C))*4;H[w]=H[w]*M+R*I,H[w+1]=H[w+1]*M+O*I,H[w+2]=H[w+2]*M+F*I,W[w]=B,W[w+1]=B,W[w+2]=B}}return $.putImageData(U,0,0),K.putImageData(X,0,0),{map:V9(Q,4,3,!0),bumpMap:V9(Z,6,4,!1)}}function zY(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=RJ(7712);$.fillStyle="#151916",$.fillRect(0,0,512,512);for(let U=0;U<90;U++){let X=Z()*512,H=Z()*512,W=45+Z()*120,N=Z(),q=N<0.42?"rgba(38, 46, 36, 0.19)":N<0.72?"rgba(48, 36, 28, 0.16)":"rgba(8, 11, 9, 0.24)";for(let D of[-512,0,512])for(let E of[-512,0,512]){let G=X+D,R=H+E;if(G+W<0||G-W>512||R+W<0||R-W>512)continue;let O=$.createRadialGradient(G,R,4,G,R,W);O.addColorStop(0,q),O.addColorStop(1,"rgba(20, 24, 20, 0)"),$.fillStyle=O,$.beginPath(),$.arc(G,R,W,0,Math.PI*2),$.fill()}}let K=$.getImageData(0,0,512,512),Y=K.data;for(let U=0;U<14000;U++){let X=Math.floor(Z()*511),H=Math.floor(Z()*511),W=Z()>0.5,N=W?255:0,q=W?255:0,D=W?245:0,E=W?0.022:0.05,G=1-E;for(let R=0;R<2;R++)for(let O=0;O<2;O++){let F=((H+R)*512+(X+O))*4;Y[F]=Y[F]*G+N*E,Y[F+1]=Y[F+1]*G+q*E,Y[F+2]=Y[F+2]*G+D*E}}return $.putImageData(K,0,0),V9(Q,1,1,!0)}function BY(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d");$.fillStyle="#1a1c1d",$.fillRect(0,0,256,256);let Z=8;for(let K=0;K<256;K+=Z){let Y=K/Z%2===0?0:Z/2;for(let U=0;U<256;U+=Z)$.fillStyle="#070809",$.beginPath(),$.arc(U+Y,K,2.3,0,Math.PI*2),$.fill()}return V9(Q,3,2,!0)}function IY(){let Q=document.createElement("canvas");Q.width=1024,Q.height=1024;let $=Q.getContext("2d"),Z=RJ(9921),K=$.createRadialGradient(512,512,40,512,512,512);K.addColorStop(0,"#222526"),K.addColorStop(0.45,"#151718"),K.addColorStop(0.85,"#0d0e10"),K.addColorStop(1,"#090a0b"),$.fillStyle=K,$.fillRect(0,0,1024,1024);for(let Y=0;Y<90;Y++){let U=Z()*1024,X=Z()*1024,H=40+Z()*140,W=$.createRadialGradient(U,X,2,U,X,H);W.addColorStop(0,Z()>0.5?"rgba(54, 58, 56, 0.08)":"rgba(6, 7, 8, 0.12)"),W.addColorStop(1,"rgba(18, 20, 21, 0)"),$.fillStyle=W,$.beginPath(),$.arc(U,X,H,0,Math.PI*2),$.fill()}return V9(Q,1,1,!0)}function CY(){let $=document.createElement("canvas");$.width=512,$.height=256;let Z=$.getContext("2d");Z.fillStyle="#141618",Z.fillRect(0,0,512,256),Z.strokeStyle="rgba(255,255,255,0.03)",Z.lineWidth=1;for(let K=0;K<512;K+=8)Z.beginPath(),Z.moveTo(K,0),Z.lineTo(K,256),Z.stroke();for(let K=0;K<256;K+=8)Z.beginPath(),Z.moveTo(0,K),Z.lineTo(512,K),Z.stroke();return Z.fillStyle="rgba(210, 214, 218, 0.55)",Z.font="bold 20px sans-serif",Z.textAlign="center",Z.fillText("STUDIO PRO",256,222),Z.fillStyle="rgba(180, 184, 188, 0.35)",Z.font="11px sans-serif",Z.fillText("SOFTBOX 90×60",256,238),V9($,1,1,!0)}var Y8={length:10.8,width:6.5,height:3.6,eaveHeight:2.26,bevelStartZ:-1.72,wallThick:0.16,plinthHeight:0.24,plinthOverhang:0.22};function wY(J){let Q=new o0;Q.name="WorshipHallDiorama",J.add(Q);let $=VY(),Z=kY(),K=LY(),Y=zY(),U=BY(),X=IY(),H=CY(),W={birch:new e0({map:Z.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new e0({map:Z.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new e0({color:1447961,roughness:0.88,metalness:0.05}),interiorWall:new e0({map:Y,color:16777215,roughness:0.92,metalness:0.02}),ceilingDark:new e0({map:Y,color:13159878,roughness:0.95,metalness:0.02}),carpet:new e0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.014,color:12046272,roughness:0.93,metalness:0}),stageCarpet:new e0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.012,color:13164240,roughness:0.9,metalness:0}),stepTrim:new e0({color:1316630,roughness:0.65,metalness:0.12}),curtain:new e0({color:855822,roughness:0.96,metalness:0}),pewWood:new e0({map:$.map,roughnessMap:$.roughnessMap,color:16766904,roughness:0.3,metalness:0.06}),pewSeat:new e0({color:2106402,roughness:0.86,metalness:0.02}),pewMetal:new e0({color:1316375,roughness:0.45,metalness:0.65}),aluminum:new e0({color:13685976,roughness:0.28,metalness:0.88}),darkMetal:new e0({color:1974564,roughness:0.42,metalness:0.78}),speakerBox:new e0({color:1382168,roughness:0.72,metalness:0.14}),speakerGrille:new e0({map:U,color:2040356,roughness:0.58,metalness:0.52}),paCabinet:new e0({color:1250582,roughness:0.68,metalness:0.16}),paGrille:new e0({map:U,color:1777184,roughness:0.54,metalness:0.55}),softboxHood:new e0({map:H,color:16777215,roughness:0.82,metalness:0.05,side:x8}),softboxPlain:new e0({color:1316376,roughness:0.84,metalness:0.05,side:x8}),softboxDiffuser:new e0({color:16775406,emissive:16773336,emissiveIntensity:2.2,roughness:0.3,side:x8}),ledTube:new e0({color:16777215,emissive:16251903,emissiveIntensity:3.4,roughness:0.15}),crossMetal:new e0({color:2500906,roughness:0.34,metalness:0.78}),crossGlow:new e0({color:13621972,emissive:11058354,emissiveIntensity:0.65,roughness:0.4}),tvBezel:new e0({color:1184533,roughness:0.38,metalness:0.45}),tvScreen:new e0({color:1840145,roughness:0.12,metalness:0.28}),studioFloor:new e0({map:X,color:16777215,roughness:0.9,metalness:0.04})},N=new c(new HJ(46,64),W.studioFloor);N.rotation.x=-Math.PI/2,N.position.y=-(Y8.plinthHeight+0.08),N.receiveShadow=!0,Q.add(N);let q=s5(Q,W);n5(Q,W),i5(Q,W);let D=o5(Q,W),E=r5(Q,W);t5(Q,W,E),e5(Q,W);let G=JN(Q,W);$N(Q,W),KN(Q,[q]);let R=ZN(J,Q,E,G,D);return{root:Q,lights:R,materials:W,softboxParts:E,ceilingParts:G,crossGlowParts:D,leftWallGroup:q}}function s5(J,Q){let{length:$,width:Z,height:K,eaveHeight:Y,bevelStartZ:U,wallThick:X,plinthHeight:H,plinthOverhang:W}=Y8,N=$/2,q=Z/2,D=new o0;D.name="DioramaShell",J.add(D);let E=new c(new w0($+2*(X+W),H,Z+2*(X+W)),Q.birch);E.position.set(0,-H/2-0.08,0),E.castShadow=!0,E.receiveShadow=!0,D.add(E);let G=new c(new w0($+2*X,0.1,Z+2*X),Q.birchDarker);G.position.set(0,-0.05,0),G.castShadow=!0,G.receiveShadow=!0,D.add(G);let R=new c(new S8($,Z),Q.carpet);R.rotation.x=-Math.PI/2,R.position.set(0,0.002,0),R.receiveShadow=!0,D.add(R);let O=new c(new w0($+X,0.075,X),Q.birch);O.position.set(-X/2,0.0375,q+X/2),O.castShadow=!0,O.receiveShadow=!0,D.add(O);let F=new c(new w0(X,0.075,Z+2*X),Q.birch);F.position.set(N+X/2,0.0375,0),F.castShadow=!0,F.receiveShadow=!0,D.add(F);let I=new J9;I.moveTo(-(q+X),0),I.lineTo(q+X,0),I.lineTo(q+X,Y+0.06),I.lineTo(-(U-0.05),K+X),I.lineTo(-(q+X),K+X),I.closePath();let M=new M9(I,{depth:X,bevelEnabled:!1});M.rotateY(Math.PI/2);let B=new c(M,Q.exteriorShell);B.position.set(-N-X,0,0),B.castShadow=!0,B.receiveShadow=!0,D.add(B);let S=new J9;S.moveTo(-q,0),S.lineTo(q,0),S.lineTo(q,Y),S.lineTo(-U,K),S.lineTo(-q,K),S.closePath();let C=new NJ(S);C.rotateY(Math.PI/2);let w=C.attributes.position,f=C.attributes.uv;for(let k0=0;k0<w.count;k0++)f.setXY(k0,(w.getZ(k0)+q)/Z,w.getY(k0)/K);f.needsUpdate=!0;let V=new c(C,Q.interiorWall);V.position.set(-N+0.005,0,0),V.receiveShadow=!0,D.add(V);let L=new c(new w0(X+0.008,K+X,0.03),Q.birch);L.position.set(-N-X/2,(K+X)/2,q+X-0.01),L.castShadow=!0,L.receiveShadow=!0,D.add(L);let T=new c(new w0(0.03,K+X,X+0.008),Q.birch);T.position.set(-N-0.01,(K+X)/2,q+X/2),T.castShadow=!0,T.receiveShadow=!0,D.add(T);let x=new c(new w0($+X,Y+0.06,X),Q.exteriorShell);x.position.set(-X/2,(Y+0.06)/2,-q-X/2),x.castShadow=!0,x.receiveShadow=!0,D.add(x);let g=new c(new S8($,Y),Q.interiorWall);g.position.set(0,Y/2,-q+0.004),g.receiveShadow=!0,D.add(g);let m=U- -q,s=K-Y,d=Math.hypot(m,s),a=Math.atan2(s,m),l=(-q+U)/2,Y0=(Y+K)/2,U0=new o0;U0.position.set(0,Y0,l),U0.rotation.x=-a;let q0=new c(new w0($+X,X,d+0.14),Q.exteriorShell);q0.position.set(-X/2,X/2,0),q0.castShadow=!0,q0.receiveShadow=!0,U0.add(q0);let I0=new c(new S8($,d+0.02),Q.ceilingDark);I0.rotation.x=Math.PI/2,I0.position.set(0,-0.003,0),I0.receiveShadow=!0,U0.add(I0),D.add(U0);let j=q+X-U,n=(U+q+X)/2,H0=new c(new w0($+X,X,j),Q.exteriorShell);H0.position.set(-X/2,K+X/2,n-0.028),H0.castShadow=!0,H0.receiveShadow=!0,D.add(H0);let E0=new c(new S8($,q-U+0.02),Q.ceilingDark);E0.rotation.x=Math.PI/2,E0.position.set(0,K-0.003,(U+q)/2),E0.receiveShadow=!0,D.add(E0);let Z0=new c(new w0($+X+0.012,X+0.006,0.036),Q.birch);Z0.position.set(-X/2,K+X/2,q+X-0.008),Z0.castShadow=!0,Z0.receiveShadow=!0,D.add(Z0);let F0=new J9;F0.moveTo(-(q+X),K),F0.lineTo(-U,K),F0.lineTo(q,Y),F0.lineTo(q,0),F0.lineTo(q+X,0),F0.lineTo(q+X,Y+0.08),F0.lineTo(-(U-0.06),K+X),F0.lineTo(-(q+X),K+X),F0.closePath();let y0=new M9(F0,{depth:0.032,bevelEnabled:!1});y0.rotateY(Math.PI/2);let S0=new c(y0,Q.birch);S0.position.set(N-0.004,0,0),S0.castShadow=!0,S0.receiveShadow=!0,D.add(S0);let o=new c(new w0($+X,0.025,X),Q.birchDarker);o.position.set(-X/2,K+0.004,q+X/2),D.add(o);let K0=new o0;K0.name="SymmetricLeftWall",K0.visible=!1,D.add(K0);let _=new c(new S8($+0.04,Y),Q.interiorWall);_.rotation.y=Math.PI,_.position.set(0,Y/2,q-0.008),_.castShadow=!1,_.receiveShadow=!0,K0.add(_);let M0=new o0;M0.position.set(0,Y0,-l),M0.rotation.x=a;let $0=new c(new S8($+0.04,d+0.04),Q.ceilingDark);return $0.rotation.x=Math.PI/2,$0.position.set(0,-0.003,0),$0.castShadow=!1,$0.receiveShadow=!0,M0.add($0),K0.add(M0),K0}function n5(J,Q){let{length:$,width:Z}=Y8,K=$/2,Y=Z/2,U=new o0;U.name="CurvedStage",J.add(U);function X(q,D,E,G,R){let O=new J9,F=40;O.moveTo(-K,-Y),O.lineTo(-K,Y);for(let C=0;C<=40;C++){let w=C/40,f=Y-w*Z,V=f/Y,L=q+D*Math.cos(V*(Math.PI/2));O.lineTo(L,f)}O.closePath();let I=new M9(O,{depth:E,bevelEnabled:!1,curveSegments:32});I.rotateX(-Math.PI/2);let M=I.attributes.position,B=I.attributes.uv;for(let C=0;C<M.count;C++)B.setXY(C,(M.getX(C)+K)*0.18,(M.getZ(C)+Y)*0.18);B.needsUpdate=!0;let S=new c(I,[R,Q.stepTrim]);return S.position.y=G,S.castShadow=!0,S.receiveShadow=!0,S}let H=X(-2.42,0.42,0.2,0.001,Q.carpet);U.add(H);let W=X(-2.82,0.4,0.21,0.201,Q.stageCarpet);U.add(W);function N(q,D,E){let G=[],R=36;for(let I=0;I<=36;I++){let M=I/36,B=-Y+M*Z,S=B/Y,C=q+D*Math.cos(S*(Math.PI/2))+0.008;G.push(new P(C,E,B))}let O=new w6(G),F=new c(new P6(O,44,0.014,8,!1),Q.stepTrim);F.castShadow=!0,U.add(F)}N(-2.42,0.42,0.198),N(-2.82,0.4,0.408)}function _Y(J){let Q=new o0,$=new J9;$.moveTo(0,0),$.lineTo(0.42,0),$.lineTo(0.42,0.11),$.lineTo(0.14,0.34),$.lineTo(0.02,0.32),$.lineTo(0,0.22),$.closePath();let Z=new M9($,{depth:0.62,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});Z.translate(-0.21,0,-0.31);let K=new c(Z,J.speakerBox);K.castShadow=!0,K.receiveShadow=!0,Q.add(K);let Y=Math.atan2(0.23000000000000004,0.27999999999999997),U=Math.hypot(0.27999999999999997,0.23000000000000004),X=new c(new w0(U*0.88,0.014,0.54),J.speakerGrille);X.position.set(0.075,0.228,0),X.rotation.z=-Y,X.castShadow=!0,Q.add(X);let H=new w0(0.12,0.06,0.018);for(let W of[-1,1]){let N=new c(H,J.darkMetal);N.position.set(-0.02,0.13,W*0.315),Q.add(N)}return Q}function i5(J,Q){let Z=_Y(Q);Z.position.set(-3.12,0.412,2.02),Z.rotation.y=Math.PI-0.32,J.add(Z);let K=_Y(Q);K.position.set(-3.08,0.412,-1.68),K.rotation.y=Math.PI+0.36,J.add(K)}function o5(J,Q){let $=-Y8.length/2,Z=Y8.width/2,K=0.41,Y=new o0;Y.name="StageCurtains";let U=-Z+0.03,H=Z-0.03-U,W=44,N=W*4,D=new S8(H,1,N,6),E=D.attributes.position;for(let q0=0;q0<E.count;q0++){let I0=E.getX(q0),j=E.getY(q0)+0.5,n=-I0,H0=Y8.height-0.025;if(n<Y8.bevelStartZ){let y0=(Y8.bevelStartZ-n)/(Y8.bevelStartZ- -Z);H0=Y8.height-0.025-y0*(Y8.height-Y8.eaveHeight)}let E0=0.41+j*(H0-0.41),Z0=0.048*(0.72+0.28*(1-j)),F0=Math.sin(I0/H*W*Math.PI*2)*Z0+Math.sin(I0/H*(W*0.37)*Math.PI*2)*0.012;E.setY(q0,E0),E.setZ(q0,F0)}D.computeVertexNormals();let G=new c(D,Q.curtain);G.rotation.y=Math.PI/2,G.position.set($+0.09,0,0),G.castShadow=!0,G.receiveShadow=!0,Y.add(G),J.add(Y);let R=new o0;R.position.set($+0.21,2.02,0);let O=new c(new w0(0.055,1.32,0.068),Q.crossMetal);O.castShadow=!0,R.add(O);let F=new c(new w0(0.055,0.068,0.78),Q.crossMetal);F.position.set(0,0.24,0),F.castShadow=!0,R.add(F);let I=new c(new w0(0.018,1.34,0.088),Q.crossGlow);I.position.set(-0.032,0,0),R.add(I);let M=new c(new w0(0.018,0.088,0.8),Q.crossGlow);M.position.set(-0.032,0.24,0),R.add(M);for(let q0 of[-0.42,0.24]){let I0=new c(new a0(0.012,0.012,0.16,8),Q.darkMetal);I0.rotation.z=Math.PI/2,I0.position.set(-0.1,q0,0),R.add(I0)}J.add(R);let B=-2.45,S=0,C=3.08,w=new o0;w.name="CeilingSuspendedTV",w.position.set(B,C,S);let f=Y8.height-C,V=new c(new w0(0.24,0.024,0.24),Q.darkMetal);V.position.set(-0.08,f-0.014,0),w.add(V);let L=new a0(0.008,0.008,0.018,8);for(let q0 of[-0.08,0.08])for(let I0 of[-0.08,0.08]){let j=new c(L,Q.aluminum);j.position.set(-0.08+q0,f-0.026,I0),w.add(j)}let T=f*0.55,x=f-T+0.04,g=new c(new a0(0.026,0.026,T,14),Q.darkMetal);g.position.set(-0.08,f-T/2,0),g.castShadow=!0,w.add(g);let m=new c(new a0(0.034,0.034,0.05,14),Q.aluminum);m.position.set(-0.08,f-T,0),w.add(m);let s=new c(new a0(0.02,0.02,x,14),Q.darkMetal);s.position.set(-0.08,x/2-0.02,0),s.castShadow=!0,w.add(s);let d=new o0;d.rotation.z=-0.09,w.add(d);let a=new c(new w0(0.07,0.16,0.14),Q.darkMetal);a.position.set(-0.055,0,0),d.add(a);let l=new c(new w0(0.025,0.06,0.58),Q.darkMetal);l.position.set(-0.035,0,0),d.add(l);for(let q0 of[-0.24,0.24]){let I0=new c(new w0(0.022,0.42,0.035),Q.darkMetal);I0.position.set(-0.025,0,q0),d.add(I0)}let Y0=new c(new w0(0.048,0.78,1.36),Q.tvBezel);Y0.castShadow=!0,Y0.receiveShadow=!0,d.add(Y0);let U0=new c(new S8(1.31,0.73),Q.tvScreen);return U0.rotation.y=Math.PI/2,U0.position.set(0.026,0,0),d.add(U0),J.add(w),{glowMeshes:[I,M],crossPosition:R.position.clone()}}function a5(J,Q=0.018){let $=new o0;$.name="HalfCouplerClamp";let Z=Q+0.017,K=0.046,Y=new c(new n9(Q+0.009,0.011,10,22),J.aluminum);Y.scale.set(1,1,1.85),Y.castShadow=!0,$.add(Y);let U=new c(new w0(0.026,0.024,K),J.aluminum);U.position.set(-Z-0.004,0,0),$.add(U);let X=new c(new a0(0.0055,0.0055,K+0.01,8),J.darkMetal);X.rotation.x=Math.PI/2,X.position.set(-Z-0.008,0,0),$.add(X);let H=new c(new w0(0.032,0.028,K*0.85),J.aluminum);H.position.set(Z+0.006,0.004,0),$.add(H);let W=new c(new a0(0.0055,0.0055,0.075,8),J.aluminum);W.rotation.z=Math.PI/2,W.position.set(Z+0.026,0.006,0),$.add(W);let N=new c(new a0(0.013,0.013,0.02,12),J.darkMetal);N.rotation.z=Math.PI/2,N.position.set(Z+0.056,0.006,0),$.add(N);let q=new c(new w0(0.014,0.068,0.018),J.darkMetal);q.position.set(Z+0.062,0.006,0),q.rotation.x=0.35,$.add(q);let D=new c(new w0(0.034,0.026,0.042),J.aluminum);D.position.set(0,-Z-0.004,0),$.add(D);let E=0.11,G=new c(new a0(0.0095,0.0095,E,12),J.aluminum);G.position.set(0,-Z-0.014-E/2,0),G.castShadow=!0,$.add(G);let R=new c(new a0(0.013,0.013,0.012,12),J.darkMetal);return R.position.set(0,-Z-0.022,0),$.add(R),{group:$,pinTipY:-Z-0.014-E}}function PY(J,Q,$,Z,K){let Y=J/2,U=Q/2,X=$/2,H=Z/2,W=-K/2,N=K/2,q=[],D=[];function E(w,f,V,L,T=!1){if(q.push(...w,...f,...V,...w,...V,...L),T)D.push(1,0,0,0,0,1,1,0,0,1,1,1);else D.push(0,0,1,0,1,1,0,0,1,1,0,1)}let G=[-Y,U,W],R=[Y,U,W],O=[Y,-U,W],F=[-Y,-U,W],I=[-X,H,N],M=[X,H,N],B=[X,-H,N],S=[-X,-H,N];E(G,R,M,I),E(F,G,I,S),E(R,O,B,M),E(B,S,F,O,!1);let C=new B8;return C.setAttribute("position",new Q8(q,3)),C.setAttribute("uv",new Q8(D,2)),C.addGroup(0,18,0),C.addGroup(18,6,1),C.computeVertexNormals(),C}function r5(J,Q){let $=new o0;$.name="LightingTruss",J.add($);let Z=-0.42,K=3.36,Y=-1.68,U=1.68,X=U-Y,H=(Y+U)/2,W=0.125,N=0.018,q=new a0(N,N,X,10);q.rotateX(Math.PI/2);let D=[[-W,-W],[W,-W],[-W,W],[W,W]];for(let[f,V]of D){let L=new c(q,Q.aluminum);L.position.set(Z+f,K+V,H),L.castShadow=!0,$.add(L)}let E=new P(0,1,0);function G(f,V,L=0.009){let T=new P().subVectors(V,f),x=T.length(),g=new c(new a0(L,L,x,6),Q.aluminum);g.position.copy(f).add(V).multiplyScalar(0.5),g.quaternion.setFromUnitVectors(E,T.normalize()),$.add(g)}let R=15,O=X/R;for(let f=0;f<=R;f++){let V=Y+f*O;if(f===0||f===R||f%2===0){let L=new P(Z-W,K-W,V),T=new P(Z+W,K-W,V),x=new P(Z+W,K+W,V),g=new P(Z-W,K+W,V);G(L,T,0.011),G(T,x,0.011),G(x,g,0.011),G(g,L,0.011)}if(f<R){let L=V+O,T=f%2===0;G(new P(Z+W,K+(T?-W:W),V),new P(Z+W,K+(T?W:-W),L)),G(new P(Z-W,K+(T?W:-W),V),new P(Z-W,K+(T?-W:W),L)),G(new P(Z+(T?-W:W),K+W,V),new P(Z+(T?W:-W),K+W,L)),G(new P(Z+(T?W:-W),K-W,V),new P(Z+(T?-W:W),K-W,L))}}let F=[-1.46,0,1.46];for(let f of F){let V=Y8.height-(K+W),L=new c(new a0(0.014,0.014,V,8),Q.darkMetal);L.position.set(Z,K+W+V/2,f),$.add(L);let T=new c(new w0(0.18,0.025,0.18),Q.darkMetal);T.position.set(Z,Y8.height-0.014,f),$.add(T)}let I=PY(0.24,0.22,0.94,0.48,0.44),M=[Q.softboxPlain,Q.softboxHood],B=new P(-4.05,1.32,0),S=[],C=[];function w(f,V=1){let L=Z+V*W,T=K-W,x=new o0;x.position.set(L,T,f),$.add(x);let{group:g,pinTipY:m}=a5(Q,N);if(V<0)g.rotation.y=Math.PI;x.add(g);let s=T+m-0.16,d=new P(L,s,f),a=new P().subVectors(B,d),l=Math.hypot(a.x,a.z),Y0=Math.atan2(a.x,a.z),U0=Math.atan2(-a.y,l),q0=new o0;q0.position.set(0,m,0),q0.rotation.y=Y0,x.add(q0);let I0=new c(new a0(0.019,0.022,0.072,14),Q.darkMetal);I0.position.set(0,0.018,0),q0.add(I0);let j=new c(new a0(0.005,0.005,0.045,8),Q.aluminum);j.rotation.z=Math.PI/2,j.position.set(0.024,0.022,0),q0.add(j);let n=new c(new w0(0.012,0.036,0.014),Q.darkMetal);n.position.set(0.046,0.022,0),q0.add(n);let H0=new c(new w0(0.31,0.026,0.034),Q.darkMetal);H0.position.set(0,-0.022,0),H0.castShadow=!0,q0.add(H0);for(let k0 of[-1,1]){let J0=new c(new w0(0.024,0.165,0.034),Q.darkMetal);J0.position.set(k0*0.145,-0.095,0),J0.castShadow=!0,q0.add(J0);let j0=new c(new a0(0.024,0.024,0.02,14),Q.aluminum);if(j0.rotation.z=Math.PI/2,j0.position.set(k0*0.164,-0.16,0),q0.add(j0),k0===1){let O0=new c(new w0(0.014,0.068,0.018),Q.darkMetal);O0.position.set(0.18,-0.175,-0.018),O0.rotation.x=0.5,q0.add(O0)}}let E0=new o0;E0.position.set(0,-0.16,0),E0.rotation.x=U0,q0.add(E0);let Z0=new c(new a0(0.11,0.118,0.28,18),Q.darkMetal);Z0.rotation.x=Math.PI/2,Z0.position.set(0,0,-0.02),Z0.castShadow=!0,E0.add(Z0);let F0=new c(new a0(0.125,0.125,0.04,18),Q.aluminum);F0.rotation.x=Math.PI/2,F0.position.set(0,0,0.11),E0.add(F0);let y0=new c(new a0(0.082,0.102,0.055,16),Q.aluminum);y0.rotation.x=Math.PI/2,y0.position.set(0,0,-0.175),E0.add(y0);let S0=new c(new n9(0.052,0.008,8,16,Math.PI),Q.darkMetal);S0.position.set(0,0.095,-0.11),S0.rotation.y=Math.PI/2,E0.add(S0);let o=new c(I,M);o.position.set(0,0,0.34),o.castShadow=!0,E0.add(o);let K0=new c(new S8(0.88,0.43),Q.softboxDiffuser);K0.position.set(0,0,0.545),E0.add(K0),S.push(K0);let _=new w6([new P(-V*W*0.2,2*W,0.08),new P(0.06*V,W,0.11),new P(0.08*V,-0.06,0.05),new P(0,m-0.03,0)]),M0=new c(new P6(_,18,0.0038,6,!1),Q.aluminum);x.add(M0);let $0=a.clone().normalize();C.push(d.clone().addScaledVector($0,0.56))}return w(1.32,1),w(-1.32,-1),{diffuserMeshes:S,lampPositions:C,stageAimCenter:B}}function t5(J,Q,$){let Z=new o0;Z.name="WallMountedSquareSoftbox",J.add(Z);let K=Y8.width/2,Y=Y8.bevelStartZ- -K,U=Y8.height-Y8.eaveHeight,X=Math.atan2(U,Y),H=0.78,W=2.45,N=-K+H*Y,q=Y8.eaveHeight+H*U,D=-Math.cos(X),E=Math.sin(X),G=0.14,R=new o0;R.position.set(W,q,N),R.rotation.x=-X,Z.add(R);let O=new c(new w0(0.16,0.016,0.26),Q.darkMetal);O.position.set(0,-0.01,0),O.castShadow=!0,O.receiveShadow=!0,R.add(O);let F=new a0(0.007,0.007,0.014,6);for(let J0 of[-0.055,0.055])for(let j0 of[-0.095,0.095]){let O0=new c(F,Q.aluminum);O0.position.set(J0,-0.02,j0),R.add(O0)}let I=new c(new w0(0.036,G,0.036),Q.darkMetal);I.position.set(0,-0.01-G/2,0),I.castShadow=!0,R.add(I);let M=new P(0,-0.012,0.095),B=new P(0,-0.1,0),S=new P().subVectors(B,M),C=new c(new w0(0.024,S.length(),0.024),Q.darkMetal);C.position.copy(M).add(B).multiplyScalar(0.5),C.quaternion.setFromUnitVectors(new P(0,1,0),S.clone().normalize()),C.castShadow=!0,R.add(C);let w=q+D*G,f=N+E*G,V=new c(new w0(0.044,0.044,0.044),Q.darkMetal);V.position.set(W,w,f),Z.add(V);let L=0.065,T=w-0.022,x=T-L,g=new c(new a0(0.0095,0.0095,L,12),Q.aluminum);g.position.set(W,T-L/2,f),g.castShadow=!0,Z.add(g);let m=new c(new a0(0.013,0.013,0.012,12),Q.darkMetal);m.position.set(W,T-0.016,f),Z.add(m);let s=f,d=x-0.14,a=new P(W,d,s),l=new P(-1.05,1.1,0.15),Y0=new P().subVectors(l,a),U0=Math.hypot(Y0.x,Y0.z),q0=Math.atan2(Y0.x,Y0.z),I0=Math.atan2(-Y0.y,U0),j=new o0;j.position.set(W,x,s),j.rotation.y=q0,Z.add(j);let n=new c(new a0(0.019,0.022,0.072,14),Q.darkMetal);n.position.set(0,0.018,0),j.add(n);let H0=new c(new a0(0.005,0.005,0.045,8),Q.aluminum);H0.rotation.z=Math.PI/2,H0.position.set(0.024,0.022,0),j.add(H0);let E0=new c(new w0(0.012,0.036,0.014),Q.darkMetal);E0.position.set(0.046,0.022,0),j.add(E0);let Z0=new c(new w0(0.31,0.026,0.034),Q.darkMetal);Z0.position.set(0,-0.022,0),Z0.castShadow=!0,j.add(Z0);for(let J0 of[-1,1]){let j0=new c(new w0(0.024,0.145,0.034),Q.darkMetal);j0.position.set(J0*0.145,-0.088,0),j0.castShadow=!0,j.add(j0);let O0=new c(new a0(0.024,0.024,0.02,14),Q.aluminum);if(O0.rotation.z=Math.PI/2,O0.position.set(J0*0.164,-0.14,0),j.add(O0),J0===1){let P0=new c(new w0(0.014,0.068,0.018),Q.darkMetal);P0.position.set(0.18,-0.155,-0.018),P0.rotation.x=0.5,j.add(P0)}}let F0=new o0;F0.position.set(0,-0.14,0),F0.rotation.x=I0,j.add(F0);let y0=new c(new a0(0.11,0.118,0.28,18),Q.darkMetal);y0.rotation.x=Math.PI/2,y0.position.set(0,0,-0.02),y0.castShadow=!0,F0.add(y0);let S0=new c(new a0(0.125,0.125,0.04,18),Q.aluminum);S0.rotation.x=Math.PI/2,S0.position.set(0,0,0.11),F0.add(S0);let o=new c(new a0(0.082,0.102,0.055,16),Q.aluminum);o.rotation.x=Math.PI/2,o.position.set(0,0,-0.175),F0.add(o);let K0=new c(new n9(0.052,0.008,8,16,Math.PI),Q.darkMetal);K0.position.set(0,0.095,-0.11),K0.rotation.y=Math.PI/2,F0.add(K0);let _=PY(0.22,0.22,0.62,0.62,0.42),M0=new c(_,[Q.softboxPlain,Q.softboxHood]);M0.position.set(0,0,0.33),M0.castShadow=!0,F0.add(M0);let $0=new c(new S8(0.57,0.57),Q.softboxDiffuser);$0.position.set(0,0,0.525),F0.add($0),$.diffuserMeshes.push($0);let k0=Y0.clone().normalize();$.wallSpotInfo={pos:a.clone().addScaledVector(k0,0.54),target:new P(-1.05,0.55,0.15)}}function e5(J,Q){let $=new o0;$.name="SuspendedPASpeakers",J.add($);let Z=new J9;Z.moveTo(-0.17,-0.13),Z.lineTo(0.17,-0.175),Z.lineTo(0.17,0.175),Z.lineTo(-0.17,0.13),Z.closePath();let K=0.56,Y=new M9(Z,{depth:K,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});Y.translate(0,0,-K/2);function U(){let W=new o0,N=Y8.height-3.28,q=0.23,D=Math.max(0.05,N-0.23-0.015),E=new c(new a0(0.017,0.017,D,10),Q.darkMetal);E.position.set(0,0.23+D/2,0),W.add(E);let G=new c(new w0(0.16,0.022,0.16),Q.darkMetal);G.position.set(0,N-0.014,0),W.add(G);let R=new c(new w0(0.032,0.022,K+0.09),Q.darkMetal);R.position.set(0,0.23,0),W.add(R);for(let M of[-1,1]){let B=new c(new w0(0.032,0.25,0.02),Q.darkMetal);B.position.set(0,0.10500000000000001,M*(K/2+0.038)),W.add(B);let S=new c(new a0(0.015,0.015,0.028,10),Q.darkMetal);S.rotation.x=Math.PI/2,S.position.set(0,0,M*(K/2+0.032)),W.add(S)}let O=new o0;O.rotation.z=-0.22,W.add(O);let F=new c(Y,Q.paCabinet);F.castShadow=!0,F.receiveShadow=!0,O.add(F);let I=new c(new w0(0.014,0.325,K-0.025),Q.paGrille);return I.position.set(0.18,0,0),O.add(I),W}let X=U();X.position.set(-2.45,3.28,1.38),X.rotation.y=-0.16,$.add(X);let H=U();H.position.set(-2.45,3.28,-1.38),H.rotation.y=0.16,$.add(H)}function JN(J,Q){let $=new o0;$.name="CeilingLEDs",J.add($);let Z=[],K=[{x:-3.95,z:0,len:1.15},{x:-1.45,z:0,len:1.05},{x:1.45,z:0,len:1.18},{x:3.75,z:0,len:1.18}];for(let Y of K){let U=new o0;U.position.set(Y.x,Y8.height-0.032,Y.z);let X=new c(new w0(Y.len+0.08,0.028,0.09),Q.darkMetal);X.position.y=0.014,U.add(X);let H=new c(new w0(Y.len,0.028,0.068),Q.ledTube);H.position.y=-0.008,U.add(H),Z.push(H);for(let W of[-1,1]){let N=new c(new w0(0.03,0.04,0.094),Q.aluminum);N.position.set(W*(Y.len/2+0.02),0.004,0),U.add(N)}$.add(U)}return{tubeMeshes:Z,fixturePositions:K}}function QN(J,Q=0){let $=new o0,Z=2.28,K=0.45,Y=0.42,U=0.032,X=new c(new w0(0.42,0.055,2.28),J.pewSeat);X.position.set(0,0.45,0),X.castShadow=!0,X.receiveShadow=!0,$.add(X);let H=new c(new w0(0.39,0.016,2.25),J.pewSeat);H.position.set(0,0.481,0),$.add(H);let W=-0.17,N=new o0;N.position.set(0.245,0.72,0),N.rotation.z=W;let q=J.pewWood,D=new w0(0.036,0.165,2.2399999999999998),E=new w0(0.036,0.155,2.2399999999999998);for(let I of[D,E]){let M=I.attributes.uv;for(let B=0;B<M.count;B++)M.setXY(B,M.getX(B)+Q*0.17,M.getY(B)+Q*0.23);M.needsUpdate=!0}let G=new c(D,q);G.position.set(0,0.095,0),G.castShadow=!0,G.receiveShadow=!0,N.add(G);let R=new c(E,q);R.position.set(0,-0.085,0),R.castShadow=!0,R.receiveShadow=!0,N.add(R);for(let I of[-1.1219999999999999,1.1219999999999999]){let M=new c(new w0(0.044,0.44,0.03),J.pewMetal);M.position.set(0.004,-0.02,I),M.castShadow=!0,N.add(M)}$.add(N);let O=[-1.0799999999999998,0,1.0799999999999998];for(let I of O){let M=new c(new w0(0.032,0.45,0.032),J.pewMetal);M.position.set(-0.16999999999999998,0.225,I),M.castShadow=!0,$.add(M);let B=new c(new w0(0.032,0.47000000000000003,0.032),J.pewMetal);B.position.set(0.19,0.225,I),B.rotation.z=-0.08,B.castShadow=!0,$.add(B);let S=new c(new w0(0.39999999999999997,0.032,0.032),J.pewMetal);S.position.set(0.01,0.41200000000000003,I),$.add(S);let C=new c(new w0(0.39999999999999997,0.022,0.022),J.pewMetal);C.position.set(0.01,0.14,I),$.add(C)}let F=new c(new w0(0.024,0.024,2.1599999999999997),J.pewMetal);return F.position.set(0.04,0.14,0),$.add(F),$}function $N(J,Q){let $=new o0;$.name="SeatingPews",J.add($);let Z=5,K=0.5,Y=0.96,U=[1.58,-1.58],X=0;for(let H=0;H<Z;H++){let W=K+H*Y;for(let N=0;N<U.length;N++){let q=QN(Q,X++);q.position.set(W,0.002,U[N]),$.add(q)}}}function ZN(J,Q,$,Z,K){let Y=new C7(14477024,1975840,0.42);J.add(Y);let U=new DJ(16774374,1.35);U.position.set(9.5,11.5,10.5),U.castShadow=!0,U.shadow.mapSize.set(2048,2048),U.shadow.camera.near=2,U.shadow.camera.far=34,U.shadow.camera.left=-9.5,U.shadow.camera.right=9.5,U.shadow.camera.top=9.5,U.shadow.camera.bottom=-9.5,U.shadow.bias=-0.0004,U.shadow.normalBias=0.025,J.add(U);let X=new DJ(13359332,0.36);X.position.set(-8,6.5,-9),J.add(X);let H=[],W=$.stageAimCenter||new P(-4.05,1,0);if($.lampPositions.forEach((E)=>{let G=new qJ(16773596,44,16,Math.PI/3.1,0.65,1.45);G.position.copy(E),G.target.position.set(W.x,0.72,W.z),G.castShadow=!0,G.shadow.mapSize.set(1024,1024),G.shadow.bias=-0.0006,G.shadow.normalBias=0.02,G.userData.baseIntensity=44,Q.add(G),Q.add(G.target),H.push(G)}),$.wallSpotInfo){let E=new qJ(16773596,38,16,Math.PI/3.1,0.65,1.45);E.position.copy($.wallSpotInfo.pos),E.target.position.copy($.wallSpotInfo.target),E.castShadow=!0,E.shadow.mapSize.set(1024,1024),E.shadow.bias=-0.0006,E.shadow.normalBias=0.02,E.userData.baseIntensity=38,Q.add(E),Q.add(E.target),H.push(E)}let N=[],q=[{x:-3.95,y:Y8.height-0.22,z:0,intensity:9},{x:-1.45,y:Y8.height-0.22,z:0,intensity:11.5},{x:1.45,y:Y8.height-0.22,z:0,intensity:12.5},{x:3.75,y:Y8.height-0.22,z:0,intensity:11.5}];for(let E of q){let G=new a9(16185596,E.intensity,13.5,1.6);G.position.set(E.x,E.y,E.z),G.userData.baseIntensity=E.intensity,Q.add(G),N.push(G)}let D=new a9(14477536,2.8,3.6,1.8);return D.position.set(K.crossPosition.x+0.35,K.crossPosition.y+0.15,K.crossPosition.z),Q.add(D),{hemiLight:Y,studioKey:U,studioRim:X,softboxLights:H,ceilingLights:N,crossLight:D}}function KN(J,Q=[]){J.updateMatrixWorld(!0);let $=new Set;for(let H of Q){if(!H)continue;H.traverse((W)=>$.add(W))}let Z=new Map;J.traverse((H)=>{if(!H.isMesh||$.has(H))return;if(Array.isArray(H.material))return;if(H.matrixWorld.determinant()<0)return;let W=`${H.material.uuid}|${H.castShadow?1:0}|${H.receiveShadow?1:0}`,N=Z.get(W);if(!N)N={material:H.material,castShadow:H.castShadow,receiveShadow:H.receiveShadow,meshes:[]},Z.set(W,N);N.meshes.push(H)});let K=new o0;K.name="MergedStaticGeometry",J.add(K);let Y=new Set;for(let H of Z.values()){if(H.meshes.length<2)continue;let W=[],N=!0;for(let E of H.meshes){if(!E.geometry||!E.geometry.attributes?.position){N=!1;break}let G=E.geometry.index?E.geometry.toNonIndexed():E.geometry.clone();if(!G.attributes.normal)G.computeVertexNormals();if(!G.attributes.uv)G.setAttribute("uv",new Q8(new Float32Array(G.attributes.position.count*2),2));for(let R of Object.keys(G.attributes))if(R!=="position"&&R!=="normal"&&R!=="uv")G.deleteAttribute(R);G.morphAttributes={},G.applyMatrix4(E.matrixWorld),W.push(G)}if(!N||W.length<2){for(let E of W)E.dispose();continue}let q=MY(W,!1);for(let E of W)E.dispose();if(!q)continue;let D=new c(q,H.material);D.castShadow=H.castShadow,D.receiveShadow=H.receiveShadow,K.add(D);for(let E of H.meshes)E.parent?.remove(E),Y.add(E.geometry)}let U=new Set;J.traverse((H)=>{if(H.isMesh&&H.geometry)U.add(H.geometry)});for(let H of Y)if(!U.has(H))H.dispose();function X(H){if(!H.children||H.children.length===0)return;for(let W=H.children.length-1;W>=0;W--){let N=H.children[W];if(X(N),N.isGroup&&N!==K&&!$.has(N)&&N.children.length===0)H.remove(N)}}X(J),J.updateMatrixWorld(!0),J.traverse((H)=>{if(H.isMesh||H.isGroup)H.matrixAutoUpdate=!1})}var MJ={hero:{pos:new P(12.2,3.05,11.9),target:new P(-0.2,1.38,-0.25),fov:33},wide_rear:{pos:new P(4.85,1.86,0),target:new P(-3.4,1.82,0),fov:38},right_wall:{pos:new P(2.45,1.98,-2.94),target:new P(-3.65,1.78,0.12),fov:45},stage:{pos:new P(2.8,1.88,2.55),target:new P(-4.1,1.65,0),fov:35},truss:{pos:new P(2.65,2.88,1.55),target:new P(-1.15,3.08,0),fov:38},top:{pos:new P(1.5,13,5.4),target:new P(-0.3,0.5,0),fov:33},side_cutaway:{pos:new P(0,1.82,18),target:new P(0,1.66,0),fov:28}},VJ={studio:{exposure:1.08,envIntensity:0.34,hemi:0.44,studioKey:1.38,studioRim:0.38,softboxMult:1,ceilingMult:1,crossMult:1},worship:{exposure:0.98,envIntensity:0.18,hemi:0.2,studioKey:0.58,studioRim:0.24,softboxMult:1.45,ceilingMult:0.28,crossMult:1.8},inspect:{exposure:1.28,envIntensity:0.62,hemi:0.82,studioKey:1.95,studioRim:0.72,softboxMult:1.15,ceilingMult:1.35,crossMult:1.1}};function g$(J){let Q=document.getElementById("error-banner"),$=document.getElementById("loading-overlay");if($)$.classList.add("is-hidden");if(Q)Q.textContent=J,Q.classList.remove("hidden")}function AY(){let J=document.getElementById("scene-canvas");if(!J){g$("Не удалось найти элемент canvas для отображения 3D-сцены.");return}let Q;try{Q=new y$({canvas:J,antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!1})}catch(j){g$(`Ваш браузер не поддерживает WebGL: ${j?.message||j}`);return}Q.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Q.setSize(window.innerWidth,window.innerHeight),Q.outputColorSpace=I6,Q.toneMapping=eJ,Q.toneMappingExposure=VJ.studio.exposure,Q.shadowMap.enabled=!0,Q.shadowMap.type=cJ,Q.shadowMap.autoUpdate=!1,Q.shadowMap.needsUpdate=!0;let $=new _6;$.background=new i0(723981),$.fog=new UJ(723981,0.022);let Z=new GJ(Q),K=Z.fromScene(new b$,0.04).texture;$.environment=K,$.environmentIntensity=VJ.studio.envIntensity,Z.dispose();let Y=new _8(33,window.innerWidth/window.innerHeight,0.1,120);Y.position.copy(MJ.hero.pos);let U=new x$(Y,J);U.target.copy(MJ.hero.target),U.enableDamping=!0,U.dampingFactor=0.08,U.rotateSpeed=0.72,U.zoomSpeed=0.85,U.panSpeed=0.7,U.minDistance=1.6,U.maxDistance=28,U.maxPolarAngle=Math.PI*0.495,U.autoRotate=!1,U.autoRotateSpeed=0.55,U.update();let X=wY($),H="studio",W=!1,N=!0,q=!0,D=null,E=null,G=!1,R=0,O=0,F=14;window.__HALL_STATS__=()=>({calls:Q.info.render.calls,triangles:Q.info.render.triangles,geometries:Q.info.memory.geometries,textures:Q.info.memory.textures,programs:Q.info.programs?Q.info.programs.length:0,pixelRatio:Q.getPixelRatio()});let I=new P,M=new P;function B(j=2){if(R=Math.max(R,j),E===null)E=requestAnimationFrame(I0)}function S(j){let n=MJ[j];if(!n)return;D={startTime:performance.now(),duration:750,fromPos:Y.position.clone(),toPos:n.pos.clone(),fromTarget:U.target.clone(),toTarget:n.target.clone(),fromFov:Y.fov,toFov:n.fov??33},B(4)}function C(){let j=VJ[H]||VJ.studio;Q.toneMappingExposure=j.exposure,$.environmentIntensity=j.envIntensity,X.lights.hemiLight.intensity=j.hemi,X.lights.studioKey.intensity=j.studioKey,X.lights.studioRim.intensity=j.studioRim,X.lights.softboxLights.forEach((n)=>{let H0=n.userData.baseIntensity||44;n.visible=N,n.intensity=N?H0*j.softboxMult:0}),X.materials.softboxDiffuser.emissiveIntensity=N?2.2*j.softboxMult:0.04,X.lights.ceilingLights.forEach((n)=>{n.visible=W,n.intensity=W?n.userData.baseIntensity*j.ceilingMult:0}),X.materials.ledTube.emissiveIntensity=W?3.4*Math.max(0.45,j.ceilingMult):0.06,X.lights.crossLight.visible=q,X.lights.crossLight.intensity=q?2.8*j.crossMult:0,X.materials.crossGlow.emissiveIntensity=q?0.9*j.crossMult:0,Q.shadowMap.needsUpdate=!0,B(2)}let w=new URLSearchParams(window.location.search),f=w.get("mood");if(f&&VJ[f])H=f;C();let V=w.get("cam");if(V&&MJ[V]){let j=MJ[V];Y.position.copy(j.pos),U.target.copy(j.target),Y.fov=j.fov??33,Y.updateProjectionMatrix(),U.update(),B(3)}if(w.get("clean")==="1")for(let j of["hud-header","control-panel","hud-footer"]){let n=document.getElementById(j);if(n)n.style.display="none"}U.addEventListener("start",()=>{D=null,G=!0,B(1)}),U.addEventListener("end",()=>{G=!1,B(1)}),U.addEventListener("change",()=>{B(2)}),J.addEventListener("pointermove",()=>{if(G)B(1)},{passive:!0}),J.addEventListener("wheel",()=>B(1),{passive:!0});let L=document.querySelectorAll("[data-camera]");L.forEach((j)=>{j.addEventListener("click",()=>{let n=j.getAttribute("data-camera");L.forEach((H0)=>H0.classList.toggle("active",H0===j)),S(n)})});let T=document.querySelectorAll("[data-mood]");T.forEach((j)=>{j.addEventListener("click",()=>{H=j.getAttribute("data-mood")||"studio",T.forEach((n)=>n.classList.toggle("active",n===j)),C()})});let x=document.getElementById("toggle-ceiling");if(x)x.addEventListener("change",(j)=>{W=j.target.checked,C()});let g=document.getElementById("toggle-softboxes");if(g)g.addEventListener("change",(j)=>{N=j.target.checked,C()});let m=document.getElementById("toggle-cross-glow");if(m)m.addEventListener("change",(j)=>{q=j.target.checked,C()});let s=document.getElementById("toggle-autorotate");if(s)s.addEventListener("change",(j)=>{if(U.autoRotate=j.target.checked,U.autoRotate)B(2)});let d=document.getElementById("btn-reset");if(d)d.addEventListener("click",()=>{L.forEach((j)=>j.classList.toggle("active",j.getAttribute("data-camera")==="hero")),S("hero")});let a=document.getElementById("btn-toggle-panel"),l=document.getElementById("control-panel");if(a&&l)a.addEventListener("click",()=>{let j=l.classList.toggle("is-collapsed");a.setAttribute("aria-expanded",String(!j))});J.addEventListener("webglcontextlost",(j)=>{if(j.preventDefault(),E!==null)cancelAnimationFrame(E),E=null;g$("Контекст WebGL был потерян. Попробуйте обновить страницу.")});function Y0(){let{innerWidth:j,innerHeight:n}=window;Y.aspect=j/n,Y.updateProjectionMatrix(),Q.setSize(j,n),B(2)}window.addEventListener("resize",Y0);function U0(j){return 1-Math.pow(1-j,3)}let q0=!1;function I0(j){if(E=null,q0&&j-O<F){E=requestAnimationFrame(I0);return}if(O=j,D){let H0=Math.min(1,(j-D.startTime)/D.duration),E0=U0(H0);Y.position.lerpVectors(D.fromPos,D.toPos,E0),U.target.lerpVectors(D.fromTarget,D.toTarget,E0);let Z0=D.fromFov+(D.toFov-D.fromFov)*E0;if(Math.abs(Z0-Y.fov)>0.0001)Y.fov=Z0,Y.updateProjectionMatrix();if(H0>=1)D=null}if(I.copy(Y.position),M.copy(U.target),U.update(),X.leftWallGroup){let H0=Y.position;X.leftWallGroup.visible=H0.z<Y8.width/2-0.02&&H0.x<Y8.length/2+0.15&&H0.y<Y8.height+0.1}if(Q.render($,Y),!q0){q0=!0;let H0=document.getElementById("loading-overlay");if(H0)H0.classList.add("is-hidden")}let n=I.distanceToSquared(Y.position)>0.0000001||M.distanceToSquared(U.target)>0.0000001;if(R>0)R-=1;if(D||U.autoRotate||n||R>0)E=requestAnimationFrame(I0)}B(2)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",AY);else AY();

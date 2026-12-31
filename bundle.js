var uK="172",i6={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},o6={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},dK=0,x$=1,lK=2;var b$=1,FQ=2,q6=3,a6=0,T9=1,N9=2,X6=0,_7=1,h$=2,g$=3,p$=4,cK=5,dJ=100,nK=101,sK=102,iK=103,oK=104,aK=200,rK=201,tK=202,eK=203,JU=204,QU=205,$U=206,ZU=207,KU=208,UU=209,YU=210,NU=211,qU=212,XU=213,EU=214,HQ=0,DQ=1,VQ=2,I7=3,GQ=4,RQ=5,zQ=6,MQ=7,WU=0,OU=1,FU=2,j6=0,HU=1,DU=2,VU=3,kQ=4,GU=5,RU=6,zU=7;var lJ=301,EJ=302,cJ=303,_Q=304,L7=306,B7=1000,C7=1001,MU=1002,nJ=1003,kU=1004;var P7=1005;var E6=1006,IQ=1007;var sJ=1008;var r6=1009,_U=1010,IU=1011,A7=1012,m$=1013,iJ=1014,c9=1015,W6=1016,u$=1017,d$=1018,oJ=1020,LU=35902,BU=1021,CU=1022,O6=1023,PU=1024,AU=1025,LQ=1026,w7=1027,wU=1028,l$=1029,TU=1030,c$=1031;var n$=1033,BQ=33776,CQ=33777,PQ=33778,AQ=33779,s$=35840,i$=35841,o$=35842,a$=35843,r$=36196,t$=37492,e$=37496,JZ=37808,QZ=37809,$Z=37810,ZZ=37811,KZ=37812,UZ=37813,YZ=37814,NZ=37815,qZ=37816,XZ=37817,EZ=37818,WZ=37819,OZ=37820,FZ=37821,wQ=36492,HZ=36494,DZ=36495,SU=36283,VZ=36284,GZ=36285,RZ=36286;var jU=3201;var yU=0,vU=1,WJ="",F6="srgb",OJ="srgb-linear",zZ="linear",y8="srgb";var fU=512,xU=513,bU=514,MZ=515,hU=516,gU=517,pU=518,mU=519;var kZ="300 es",uU=2000;class y6{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){if(this._listeners===void 0)return!1;let $=this._listeners;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){if(this._listeners===void 0)return;let Z=this._listeners[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let $=this._listeners[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,U=Z.length;K<U;K++)Z[K].call(this,J);J.target=null}}}var _9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],GK=1234567,H7=Math.PI/180,qJ=180/Math.PI;function FJ(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(_9[J&255]+_9[J>>8&255]+_9[J>>16&255]+_9[J>>24&255]+"-"+_9[Q&255]+_9[Q>>8&255]+"-"+_9[Q>>16&15|64]+_9[Q>>24&255]+"-"+_9[$&63|128]+_9[$>>8&255]+"-"+_9[$>>16&255]+_9[$>>24&255]+_9[Z&255]+_9[Z>>8&255]+_9[Z>>16&255]+_9[Z>>24&255]).toLowerCase()}function N8(J,Q,$){return Math.max(Q,Math.min($,J))}function _Z(J,Q){return(J%Q+Q)%Q}function L5(J,Q,$,Z,K){return Z+(J-Q)*(K-Z)/($-Q)}function B5(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function D7(J,Q,$){return(1-$)*J+$*Q}function C5(J,Q,$,Z){return D7(J,Q,1-Math.exp(-$*Z))}function P5(J,Q=1){return Q-Math.abs(_Z(J,Q*2)-Q)}function A5(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function w5(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function T5(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function S5(J,Q){return J+Math.random()*(Q-J)}function j5(J){return J*(0.5-Math.random())}function y5(J){if(J!==void 0)GK=J;let Q=GK+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function v5(J){return J*H7}function f5(J){return J*qJ}function x5(J){return(J&J-1)===0&&J!==0}function b5(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function h5(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function g5(J,Q,$,Z,K){let{cos:U,sin:Y}=Math,N=U($/2),X=Y($/2),q=U((Q+Z)/2),E=Y((Q+Z)/2),O=U((Q-Z)/2),W=Y((Q-Z)/2),H=U((Z-Q)/2),G=Y((Z-Q)/2);switch(K){case"XYX":J.set(N*E,X*O,X*W,N*q);break;case"YZY":J.set(X*W,N*E,X*O,N*q);break;case"ZXZ":J.set(X*O,X*W,N*E,N*q);break;case"XZX":J.set(N*E,X*G,X*H,N*q);break;case"YXY":J.set(X*H,N*E,X*G,N*q);break;case"ZYZ":J.set(X*G,X*H,N*E,N*q);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function gJ(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw new Error("Invalid component type.")}}function w9(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw new Error("Invalid component type.")}}var v8={DEG2RAD:H7,RAD2DEG:qJ,generateUUID:FJ,clamp:N8,euclideanModulo:_Z,mapLinear:L5,inverseLerp:B5,lerp:D7,damp:C5,pingpong:P5,smoothstep:A5,smootherstep:w5,randInt:T5,randFloat:S5,randFloatSpread:j5,seededRandom:y5,degToRad:v5,radToDeg:f5,isPowerOfTwo:x5,ceilPowerOfTwo:b5,floorPowerOfTwo:h5,setQuaternionFromProperEuler:g5,normalize:w9,denormalize:gJ};class V0{constructor(J=0,Q=0){V0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=N8(this.x,J.x,Q.x),this.y=N8(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=N8(this.x,J,Q),this.y=N8(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(N8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(N8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,U=this.y-J.y;return this.x=K*$-U*Z+J.x,this.y=K*Z+U*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Y8{constructor(J,Q,$,Z,K,U,Y,N,X){if(Y8.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,U,Y,N,X)}set(J,Q,$,Z,K,U,Y,N,X){let q=this.elements;return q[0]=J,q[1]=Z,q[2]=Y,q[3]=Q,q[4]=K,q[5]=N,q[6]=$,q[7]=U,q[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,U=$[0],Y=$[3],N=$[6],X=$[1],q=$[4],E=$[7],O=$[2],W=$[5],H=$[8],G=Z[0],R=Z[3],F=Z[6],D=Z[1],_=Z[4],V=Z[7],z=Z[2],P=Z[5],L=Z[8];return K[0]=U*G+Y*D+N*z,K[3]=U*R+Y*_+N*P,K[6]=U*F+Y*V+N*L,K[1]=X*G+q*D+E*z,K[4]=X*R+q*_+E*P,K[7]=X*F+q*V+E*L,K[2]=O*G+W*D+H*z,K[5]=O*R+W*_+H*P,K[8]=O*F+W*V+H*L,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],U=J[4],Y=J[5],N=J[6],X=J[7],q=J[8];return Q*U*q-Q*Y*X-$*K*q+$*Y*N+Z*K*X-Z*U*N}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],U=J[4],Y=J[5],N=J[6],X=J[7],q=J[8],E=q*U-Y*X,O=Y*N-q*K,W=X*K-U*N,H=Q*E+$*O+Z*W;if(H===0)return this.set(0,0,0,0,0,0,0,0,0);let G=1/H;return J[0]=E*G,J[1]=(Z*X-q*$)*G,J[2]=(Y*$-Z*U)*G,J[3]=O*G,J[4]=(q*Q-Z*N)*G,J[5]=(Z*K-Y*Q)*G,J[6]=W*G,J[7]=($*N-X*Q)*G,J[8]=(U*Q-$*K)*G,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,U,Y){let N=Math.cos(K),X=Math.sin(K);return this.set($*N,$*X,-$*(N*U+X*Y)+U+J,-Z*X,Z*N,-Z*(-X*U+N*Y)+Y+Q,0,0,1),this}scale(J,Q){return this.premultiply(q$.makeScale(J,Q)),this}rotate(J){return this.premultiply(q$.makeRotation(-J)),this}translate(J,Q){return this.premultiply(q$.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var q$=new Y8;function IZ(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function R7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function dU(){let J=R7("canvas");return J.style.display="block",J}var RK={};function HJ(J){if(J in RK)return;RK[J]=!0,console.warn(J)}function lU(J,Q,$){return new Promise(function(Z,K){function U(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(U,$);break;default:Z()}}setTimeout(U,$)})}function cU(J){let Q=J.elements;Q[2]=0.5*Q[2]+0.5*Q[3],Q[6]=0.5*Q[6]+0.5*Q[7],Q[10]=0.5*Q[10]+0.5*Q[11],Q[14]=0.5*Q[14]+0.5*Q[15]}function nU(J){let Q=J.elements;if(Q[11]===-1)Q[10]=-Q[10]-1,Q[14]=-Q[14];else Q[10]=-Q[10],Q[14]=-Q[14]+1}var zK=new Y8().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),MK=new Y8().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function p5(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,U,Y){if(this.enabled===!1||U===Y||!U||!Y)return K;if(this.spaces[U].transfer==="srgb")K.r=T6(K.r),K.g=T6(K.g),K.b=T6(K.b);if(this.spaces[U].primaries!==this.spaces[Y].primaries)K.applyMatrix3(this.spaces[U].toXYZ),K.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")K.r=mJ(K.r),K.g=mJ(K.g),K.b=mJ(K.b);return K},fromWorkingColorSpace:function(K,U){return this.convert(K,this.workingColorSpace,U)},toWorkingColorSpace:function(K,U){return this.convert(K,U,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getLuminanceCoefficients:function(K,U=this.workingColorSpace){return K.fromArray(this.spaces[U].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,U,Y){return K.copy(this.spaces[U].toXYZ).multiply(this.spaces[Y].fromXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:zK,fromXYZ:MK,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:zK,fromXYZ:MK,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var D8=p5();function T6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function mJ(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var PJ;class LZ{static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let Q;if(J instanceof HTMLCanvasElement)Q=J;else{if(PJ===void 0)PJ=R7("canvas");PJ.width=J.width,PJ.height=J.height;let $=PJ.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);Q=PJ}if(Q.width>2048||Q.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Q.toDataURL("image/jpeg",0.6);else return Q.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=R7("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let U=0;U<K.length;U++)K[U]=T6(K[U]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(T6(Q[$]/255)*255);else Q[$]=T6(Q[$]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var m5=0;class TQ{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:m5++}),this.uuid=FJ(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let U=0,Y=Z.length;U<Y;U++)if(Z[U].isDataTexture)K.push(X$(Z[U].image));else K.push(X$(Z[U]))}else K=X$(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function X$(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return LZ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var u5=0;class H9 extends y6{constructor(J=H9.DEFAULT_IMAGE,Q=H9.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,U=1008,Y=1023,N=1009,X=H9.DEFAULT_ANISOTROPY,q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:u5++}),this.uuid=FJ(),this.name="",this.source=new TQ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=U,this.anisotropy=X,this.format=Y,this.internalFormat=null,this.type=N,this.offset=new V0(0,0),this.repeat=new V0(1,1),this.center=new V0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y8,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=q,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}H9.DEFAULT_IMAGE=null;H9.DEFAULT_MAPPING=300;H9.DEFAULT_ANISOTROPY=1;class B8{constructor(J=0,Q=0,$=0,Z=1){B8.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,U=J.elements;return this.x=U[0]*Q+U[4]*$+U[8]*Z+U[12]*K,this.y=U[1]*Q+U[5]*$+U[9]*Z+U[13]*K,this.z=U[2]*Q+U[6]*$+U[10]*Z+U[14]*K,this.w=U[3]*Q+U[7]*$+U[11]*Z+U[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,U=0.01,Y=0.1,N=J.elements,X=N[0],q=N[4],E=N[8],O=N[1],W=N[5],H=N[9],G=N[2],R=N[6],F=N[10];if(Math.abs(q-O)<0.01&&Math.abs(E-G)<0.01&&Math.abs(H-R)<0.01){if(Math.abs(q+O)<0.1&&Math.abs(E+G)<0.1&&Math.abs(H+R)<0.1&&Math.abs(X+W+F-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let _=(X+1)/2,V=(W+1)/2,z=(F+1)/2,P=(q+O)/4,L=(E+G)/4,I=(H+R)/4;if(_>V&&_>z)if(_<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(_),Z=P/$,K=L/$;else if(V>z)if(V<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(V),$=P/Z,K=I/Z;else if(z<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(z),$=L/K,Z=I/K;return this.set($,Z,K,Q),this}let D=Math.sqrt((R-H)*(R-H)+(E-G)*(E-G)+(O-q)*(O-q));if(Math.abs(D)<0.001)D=1;return this.x=(R-H)/D,this.y=(E-G)/D,this.z=(O-q)/D,this.w=Math.acos((X+W+F-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=N8(this.x,J.x,Q.x),this.y=N8(this.y,J.y,Q.y),this.z=N8(this.z,J.z,Q.z),this.w=N8(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=N8(this.x,J,Q),this.y=N8(this.y,J,Q),this.z=N8(this.z,J,Q),this.w=N8(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(N8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class BZ extends y6{constructor(J=1,Q=1,$={}){super();this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=1,this.scissor=new B8(0,0,J,Q),this.scissorTest=!1,this.viewport=new B8(0,0,J,Q);let Z={width:J,height:Q,depth:1};$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},$);let K=new H9(Z,$.mapping,$.wrapS,$.wrapT,$.magFilter,$.minFilter,$.format,$.type,$.anisotropy,$.colorSpace);K.flipY=!1,K.generateMipmaps=$.generateMipmaps,K.internalFormat=$.internalFormat,this.textures=[];let U=$.count;for(let Y=0;Y<U;Y++)this.textures[Y]=K.clone(),this.textures[Y].isRenderTargetTexture=!0,this.textures[Y].renderTarget=this;this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,K=this.textures.length;Z<K;Z++)this.textures[Z].image.width=J,this.textures[Z].image.height=Q,this.textures[Z].image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let $=0,Z=J.textures.length;$<Z;$++)this.textures[$]=J.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let Q=Object.assign({},J.texture.image);if(this.texture.source=new TQ(Q),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class v6 extends BZ{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class SQ extends H9{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class CZ extends H9{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class u9{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,U,Y){let N=$[Z+0],X=$[Z+1],q=$[Z+2],E=$[Z+3],O=K[U+0],W=K[U+1],H=K[U+2],G=K[U+3];if(Y===0){J[Q+0]=N,J[Q+1]=X,J[Q+2]=q,J[Q+3]=E;return}if(Y===1){J[Q+0]=O,J[Q+1]=W,J[Q+2]=H,J[Q+3]=G;return}if(E!==G||N!==O||X!==W||q!==H){let R=1-Y,F=N*O+X*W+q*H+E*G,D=F>=0?1:-1,_=1-F*F;if(_>Number.EPSILON){let z=Math.sqrt(_),P=Math.atan2(z,F*D);R=Math.sin(R*P)/z,Y=Math.sin(Y*P)/z}let V=Y*D;if(N=N*R+O*V,X=X*R+W*V,q=q*R+H*V,E=E*R+G*V,R===1-Y){let z=1/Math.sqrt(N*N+X*X+q*q+E*E);N*=z,X*=z,q*=z,E*=z}}J[Q]=N,J[Q+1]=X,J[Q+2]=q,J[Q+3]=E}static multiplyQuaternionsFlat(J,Q,$,Z,K,U){let Y=$[Z],N=$[Z+1],X=$[Z+2],q=$[Z+3],E=K[U],O=K[U+1],W=K[U+2],H=K[U+3];return J[Q]=Y*H+q*E+N*W-X*O,J[Q+1]=N*H+q*O+X*E-Y*W,J[Q+2]=X*H+q*W+Y*O-N*E,J[Q+3]=q*H-Y*E-N*O-X*W,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:U}=J,Y=Math.cos,N=Math.sin,X=Y($/2),q=Y(Z/2),E=Y(K/2),O=N($/2),W=N(Z/2),H=N(K/2);switch(U){case"XYZ":this._x=O*q*E+X*W*H,this._y=X*W*E-O*q*H,this._z=X*q*H+O*W*E,this._w=X*q*E-O*W*H;break;case"YXZ":this._x=O*q*E+X*W*H,this._y=X*W*E-O*q*H,this._z=X*q*H-O*W*E,this._w=X*q*E+O*W*H;break;case"ZXY":this._x=O*q*E-X*W*H,this._y=X*W*E+O*q*H,this._z=X*q*H+O*W*E,this._w=X*q*E-O*W*H;break;case"ZYX":this._x=O*q*E-X*W*H,this._y=X*W*E+O*q*H,this._z=X*q*H-O*W*E,this._w=X*q*E+O*W*H;break;case"YZX":this._x=O*q*E+X*W*H,this._y=X*W*E+O*q*H,this._z=X*q*H-O*W*E,this._w=X*q*E-O*W*H;break;case"XZY":this._x=O*q*E-X*W*H,this._y=X*W*E-O*q*H,this._z=X*q*H+O*W*E,this._w=X*q*E+O*W*H;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+U)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],U=Q[1],Y=Q[5],N=Q[9],X=Q[2],q=Q[6],E=Q[10],O=$+Y+E;if(O>0){let W=0.5/Math.sqrt(O+1);this._w=0.25/W,this._x=(q-N)*W,this._y=(K-X)*W,this._z=(U-Z)*W}else if($>Y&&$>E){let W=2*Math.sqrt(1+$-Y-E);this._w=(q-N)/W,this._x=0.25*W,this._y=(Z+U)/W,this._z=(K+X)/W}else if(Y>E){let W=2*Math.sqrt(1+Y-$-E);this._w=(K-X)/W,this._x=(Z+U)/W,this._y=0.25*W,this._z=(N+q)/W}else{let W=2*Math.sqrt(1+E-$-Y);this._w=(U-Z)/W,this._x=(K+X)/W,this._y=(N+q)/W,this._z=0.25*W}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<Number.EPSILON)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(N8(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:U}=J,Y=Q._x,N=Q._y,X=Q._z,q=Q._w;return this._x=$*q+U*Y+Z*X-K*N,this._y=Z*q+U*N+K*Y-$*X,this._z=K*q+U*X+$*N-Z*Y,this._w=U*q-$*Y-Z*N-K*X,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let $=this._x,Z=this._y,K=this._z,U=this._w,Y=U*J._w+$*J._x+Z*J._y+K*J._z;if(Y<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,Y=-Y;else this.copy(J);if(Y>=1)return this._w=U,this._x=$,this._y=Z,this._z=K,this;let N=1-Y*Y;if(N<=Number.EPSILON){let W=1-Q;return this._w=W*U+Q*this._w,this._x=W*$+Q*this._x,this._y=W*Z+Q*this._y,this._z=W*K+Q*this._z,this.normalize(),this}let X=Math.sqrt(N),q=Math.atan2(X,Y),E=Math.sin((1-Q)*q)/X,O=Math.sin(Q*q)/X;return this._w=U*E+this._w*O,this._x=$*E+this._x*O,this._y=Z*E+this._y*O,this._z=K*E+this._z*O,this._onChangeCallback(),this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(J=0,Q=0,$=0){A.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(kK.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(kK.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,U=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*U,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*U,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*U,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,U=J.y,Y=J.z,N=J.w,X=2*(U*Z-Y*$),q=2*(Y*Q-K*Z),E=2*(K*$-U*Q);return this.x=Q+N*X+U*E-Y*q,this.y=$+N*q+Y*X-K*E,this.z=Z+N*E+K*q-U*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=N8(this.x,J.x,Q.x),this.y=N8(this.y,J.y,Q.y),this.z=N8(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=N8(this.x,J,Q),this.y=N8(this.y,J,Q),this.z=N8(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(N8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,U=Q.x,Y=Q.y,N=Q.z;return this.x=Z*N-K*Y,this.y=K*U-$*N,this.z=$*Y-Z*U,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return E$.copy(this).projectOnVector(J),this.sub(E$)}reflect(J){return this.sub(E$.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(N8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var E$=new A,kK=new u9;class DJ{constructor(J=new A(1/0,1/0,1/0),Q=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(e9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(e9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=e9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0)for(let U=0,Y=K.count;U<Y;U++){if(J.isMesh===!0)J.getVertexPosition(U,e9);else e9.fromBufferAttribute(K,U);e9.applyMatrix4(J.matrixWorld),this.expandByPoint(e9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();c7.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();c7.copy($.boundingBox)}c7.applyMatrix4(J.matrixWorld),this.union(c7)}}let Z=J.children;for(let K=0,U=Z.length;K<U;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,e9),e9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(X7),n7.subVectors(this.max,X7),AJ.subVectors(J.a,X7),wJ.subVectors(J.b,X7),TJ.subVectors(J.c,X7),u6.subVectors(wJ,AJ),d6.subVectors(TJ,wJ),KJ.subVectors(AJ,TJ);let Q=[0,-u6.z,u6.y,0,-d6.z,d6.y,0,-KJ.z,KJ.y,u6.z,0,-u6.x,d6.z,0,-d6.x,KJ.z,0,-KJ.x,-u6.y,u6.x,0,-d6.y,d6.x,0,-KJ.y,KJ.x,0];if(!W$(Q,AJ,wJ,TJ,n7))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!W$(Q,AJ,wJ,TJ,n7))return!1;return s7.crossVectors(u6,d6),Q=[s7.x,s7.y,s7.z],W$(Q,AJ,wJ,TJ,n7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,e9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(e9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return I6[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),I6[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),I6[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),I6[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),I6[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),I6[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),I6[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),I6[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(I6),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var I6=[new A,new A,new A,new A,new A,new A,new A,new A],e9=new A,c7=new DJ,AJ=new A,wJ=new A,TJ=new A,u6=new A,d6=new A,KJ=new A,X7=new A,n7=new A,s7=new A,UJ=new A;function W$(J,Q,$,Z,K){for(let U=0,Y=J.length-3;U<=Y;U+=3){UJ.fromArray(J,U);let N=K.x*Math.abs(UJ.x)+K.y*Math.abs(UJ.y)+K.z*Math.abs(UJ.z),X=Q.dot(UJ),q=$.dot(UJ),E=Z.dot(UJ);if(Math.max(-Math.max(X,q,E),Math.min(X,q,E))>N)return!1}return!0}var d5=new DJ,E7=new A,O$=new A;class T7{constructor(J=new A,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else d5.setFromPoints(J).getCenter($);let Z=0;for(let K=0,U=J.length;K<U;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;E7.subVectors(J,this.center);let Q=E7.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(E7,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else O$.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(E7.copy(J.center).add(O$)),this.expandByPoint(E7.copy(J.center).sub(O$));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var L6=new A,F$=new A,i7=new A,l6=new A,H$=new A,o7=new A,D$=new A;class S7{constructor(J=new A,Q=new A(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,L6)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=L6.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return L6.copy(this.origin).addScaledVector(this.direction,Q),L6.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){F$.copy(J).add(Q).multiplyScalar(0.5),i7.copy(Q).sub(J).normalize(),l6.copy(this.origin).sub(F$);let K=J.distanceTo(Q)*0.5,U=-this.direction.dot(i7),Y=l6.dot(this.direction),N=-l6.dot(i7),X=l6.lengthSq(),q=Math.abs(1-U*U),E,O,W,H;if(q>0)if(E=U*N-Y,O=U*Y-N,H=K*q,E>=0)if(O>=-H)if(O<=H){let G=1/q;E*=G,O*=G,W=E*(E+U*O+2*Y)+O*(U*E+O+2*N)+X}else O=K,E=Math.max(0,-(U*O+Y)),W=-E*E+O*(O+2*N)+X;else O=-K,E=Math.max(0,-(U*O+Y)),W=-E*E+O*(O+2*N)+X;else if(O<=-H)E=Math.max(0,-(-U*K+Y)),O=E>0?-K:Math.min(Math.max(-K,-N),K),W=-E*E+O*(O+2*N)+X;else if(O<=H)E=0,O=Math.min(Math.max(-K,-N),K),W=O*(O+2*N)+X;else E=Math.max(0,-(U*K+Y)),O=E>0?K:Math.min(Math.max(-K,-N),K),W=-E*E+O*(O+2*N)+X;else O=U>0?-K:K,E=Math.max(0,-(U*O+Y)),W=-E*E+O*(O+2*N)+X;if($)$.copy(this.origin).addScaledVector(this.direction,E);if(Z)Z.copy(F$).addScaledVector(i7,O);return W}intersectSphere(J,Q){L6.subVectors(J.center,this.origin);let $=L6.dot(this.direction),Z=L6.dot(L6)-$*$,K=J.radius*J.radius;if(Z>K)return null;let U=Math.sqrt(K-Z),Y=$-U,N=$+U;if(N<0)return null;if(Y<0)return this.at(N,Q);return this.at(Y,Q)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,U,Y,N,X=1/this.direction.x,q=1/this.direction.y,E=1/this.direction.z,O=this.origin;if(X>=0)$=(J.min.x-O.x)*X,Z=(J.max.x-O.x)*X;else $=(J.max.x-O.x)*X,Z=(J.min.x-O.x)*X;if(q>=0)K=(J.min.y-O.y)*q,U=(J.max.y-O.y)*q;else K=(J.max.y-O.y)*q,U=(J.min.y-O.y)*q;if($>U||K>Z)return null;if(K>$||isNaN($))$=K;if(U<Z||isNaN(Z))Z=U;if(E>=0)Y=(J.min.z-O.z)*E,N=(J.max.z-O.z)*E;else Y=(J.max.z-O.z)*E,N=(J.min.z-O.z)*E;if($>N||Y>Z)return null;if(Y>$||$!==$)$=Y;if(N<Z||Z!==Z)Z=N;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,L6)!==null}intersectTriangle(J,Q,$,Z,K){H$.subVectors(Q,J),o7.subVectors($,J),D$.crossVectors(H$,o7);let U=this.direction.dot(D$),Y;if(U>0){if(Z)return null;Y=1}else if(U<0)Y=-1,U=-U;else return null;l6.subVectors(this.origin,J);let N=Y*this.direction.dot(o7.crossVectors(l6,o7));if(N<0)return null;let X=Y*this.direction.dot(H$.cross(l6));if(X<0)return null;if(N+X>U)return null;let q=-Y*l6.dot(D$);if(q<0)return null;return this.at(q/U,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class I8{constructor(J,Q,$,Z,K,U,Y,N,X,q,E,O,W,H,G,R){if(I8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,U,Y,N,X,q,E,O,W,H,G,R)}set(J,Q,$,Z,K,U,Y,N,X,q,E,O,W,H,G,R){let F=this.elements;return F[0]=J,F[4]=Q,F[8]=$,F[12]=Z,F[1]=K,F[5]=U,F[9]=Y,F[13]=N,F[2]=X,F[6]=q,F[10]=E,F[14]=O,F[3]=W,F[7]=H,F[11]=G,F[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new I8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,$=J.elements,Z=1/SJ.setFromMatrixColumn(J,0).length(),K=1/SJ.setFromMatrixColumn(J,1).length(),U=1/SJ.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*U,Q[9]=$[9]*U,Q[10]=$[10]*U,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,U=Math.cos($),Y=Math.sin($),N=Math.cos(Z),X=Math.sin(Z),q=Math.cos(K),E=Math.sin(K);if(J.order==="XYZ"){let O=U*q,W=U*E,H=Y*q,G=Y*E;Q[0]=N*q,Q[4]=-N*E,Q[8]=X,Q[1]=W+H*X,Q[5]=O-G*X,Q[9]=-Y*N,Q[2]=G-O*X,Q[6]=H+W*X,Q[10]=U*N}else if(J.order==="YXZ"){let O=N*q,W=N*E,H=X*q,G=X*E;Q[0]=O+G*Y,Q[4]=H*Y-W,Q[8]=U*X,Q[1]=U*E,Q[5]=U*q,Q[9]=-Y,Q[2]=W*Y-H,Q[6]=G+O*Y,Q[10]=U*N}else if(J.order==="ZXY"){let O=N*q,W=N*E,H=X*q,G=X*E;Q[0]=O-G*Y,Q[4]=-U*E,Q[8]=H+W*Y,Q[1]=W+H*Y,Q[5]=U*q,Q[9]=G-O*Y,Q[2]=-U*X,Q[6]=Y,Q[10]=U*N}else if(J.order==="ZYX"){let O=U*q,W=U*E,H=Y*q,G=Y*E;Q[0]=N*q,Q[4]=H*X-W,Q[8]=O*X+G,Q[1]=N*E,Q[5]=G*X+O,Q[9]=W*X-H,Q[2]=-X,Q[6]=Y*N,Q[10]=U*N}else if(J.order==="YZX"){let O=U*N,W=U*X,H=Y*N,G=Y*X;Q[0]=N*q,Q[4]=G-O*E,Q[8]=H*E+W,Q[1]=E,Q[5]=U*q,Q[9]=-Y*q,Q[2]=-X*q,Q[6]=W*E+H,Q[10]=O-G*E}else if(J.order==="XZY"){let O=U*N,W=U*X,H=Y*N,G=Y*X;Q[0]=N*q,Q[4]=-E,Q[8]=X*q,Q[1]=O*E+G,Q[5]=U*q,Q[9]=W*E-H,Q[2]=H*E-W,Q[6]=Y*q,Q[10]=G*E+O}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(l5,J,c5)}lookAt(J,Q,$){let Z=this.elements;if(p9.subVectors(J,Q),p9.lengthSq()===0)p9.z=1;if(p9.normalize(),c6.crossVectors($,p9),c6.lengthSq()===0){if(Math.abs($.z)===1)p9.x+=0.0001;else p9.z+=0.0001;p9.normalize(),c6.crossVectors($,p9)}return c6.normalize(),a7.crossVectors(p9,c6),Z[0]=c6.x,Z[4]=a7.x,Z[8]=p9.x,Z[1]=c6.y,Z[5]=a7.y,Z[9]=p9.y,Z[2]=c6.z,Z[6]=a7.z,Z[10]=p9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,U=$[0],Y=$[4],N=$[8],X=$[12],q=$[1],E=$[5],O=$[9],W=$[13],H=$[2],G=$[6],R=$[10],F=$[14],D=$[3],_=$[7],V=$[11],z=$[15],P=Z[0],L=Z[4],I=Z[8],y=Z[12],M=Z[1],k=Z[5],T=Z[9],x=Z[13],f=Z[2],p=Z[6],d=Z[10],c=Z[14],t=Z[3],l=Z[7],r=Z[11],$0=Z[15];return K[0]=U*P+Y*M+N*f+X*t,K[4]=U*L+Y*k+N*p+X*l,K[8]=U*I+Y*T+N*d+X*r,K[12]=U*y+Y*x+N*c+X*$0,K[1]=q*P+E*M+O*f+W*t,K[5]=q*L+E*k+O*p+W*l,K[9]=q*I+E*T+O*d+W*r,K[13]=q*y+E*x+O*c+W*$0,K[2]=H*P+G*M+R*f+F*t,K[6]=H*L+G*k+R*p+F*l,K[10]=H*I+G*T+R*d+F*r,K[14]=H*y+G*x+R*c+F*$0,K[3]=D*P+_*M+V*f+z*t,K[7]=D*L+_*k+V*p+z*l,K[11]=D*I+_*T+V*d+z*r,K[15]=D*y+_*x+V*c+z*$0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],U=J[1],Y=J[5],N=J[9],X=J[13],q=J[2],E=J[6],O=J[10],W=J[14],H=J[3],G=J[7],R=J[11],F=J[15];return H*(+K*N*E-Z*X*E-K*Y*O+$*X*O+Z*Y*W-$*N*W)+G*(+Q*N*W-Q*X*O+K*U*O-Z*U*W+Z*X*q-K*N*q)+R*(+Q*X*E-Q*Y*W-K*U*E+$*U*W+K*Y*q-$*X*q)+F*(-Z*Y*q-Q*N*E+Q*Y*O+Z*U*E-$*U*O+$*N*q)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],U=J[4],Y=J[5],N=J[6],X=J[7],q=J[8],E=J[9],O=J[10],W=J[11],H=J[12],G=J[13],R=J[14],F=J[15],D=E*R*X-G*O*X+G*N*W-Y*R*W-E*N*F+Y*O*F,_=H*O*X-q*R*X-H*N*W+U*R*W+q*N*F-U*O*F,V=q*G*X-H*E*X+H*Y*W-U*G*W-q*Y*F+U*E*F,z=H*E*N-q*G*N-H*Y*O+U*G*O+q*Y*R-U*E*R,P=Q*D+$*_+Z*V+K*z;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return J[0]=D*L,J[1]=(G*O*K-E*R*K-G*Z*W+$*R*W+E*Z*F-$*O*F)*L,J[2]=(Y*R*K-G*N*K+G*Z*X-$*R*X-Y*Z*F+$*N*F)*L,J[3]=(E*N*K-Y*O*K-E*Z*X+$*O*X+Y*Z*W-$*N*W)*L,J[4]=_*L,J[5]=(q*R*K-H*O*K+H*Z*W-Q*R*W-q*Z*F+Q*O*F)*L,J[6]=(H*N*K-U*R*K-H*Z*X+Q*R*X+U*Z*F-Q*N*F)*L,J[7]=(U*O*K-q*N*K+q*Z*X-Q*O*X-U*Z*W+Q*N*W)*L,J[8]=V*L,J[9]=(H*E*K-q*G*K-H*$*W+Q*G*W+q*$*F-Q*E*F)*L,J[10]=(U*G*K-H*Y*K+H*$*X-Q*G*X-U*$*F+Q*Y*F)*L,J[11]=(q*Y*K-U*E*K-q*$*X+Q*E*X+U*$*W-Q*Y*W)*L,J[12]=z*L,J[13]=(q*G*Z-H*E*Z+H*$*O-Q*G*O-q*$*R+Q*E*R)*L,J[14]=(H*Y*Z-U*G*Z-H*$*N+Q*G*N+U*$*R-Q*Y*R)*L,J[15]=(U*E*Z-q*Y*Z+q*$*N-Q*E*N-U*$*O+Q*Y*O)*L,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,U=J.x,Y=J.y,N=J.z,X=K*U,q=K*Y;return this.set(X*U+$,X*Y-Z*N,X*N+Z*Y,0,X*Y+Z*N,q*Y+$,q*N-Z*U,0,X*N-Z*Y,q*N+Z*U,K*N*N+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,U){return this.set(1,$,K,0,J,1,U,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,U=Q._y,Y=Q._z,N=Q._w,X=K+K,q=U+U,E=Y+Y,O=K*X,W=K*q,H=K*E,G=U*q,R=U*E,F=Y*E,D=N*X,_=N*q,V=N*E,z=$.x,P=$.y,L=$.z;return Z[0]=(1-(G+F))*z,Z[1]=(W+V)*z,Z[2]=(H-_)*z,Z[3]=0,Z[4]=(W-V)*P,Z[5]=(1-(O+F))*P,Z[6]=(R+D)*P,Z[7]=0,Z[8]=(H+_)*L,Z[9]=(R-D)*L,Z[10]=(1-(O+G))*L,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements,K=SJ.set(Z[0],Z[1],Z[2]).length(),U=SJ.set(Z[4],Z[5],Z[6]).length(),Y=SJ.set(Z[8],Z[9],Z[10]).length();if(this.determinant()<0)K=-K;J.x=Z[12],J.y=Z[13],J.z=Z[14],J6.copy(this);let X=1/K,q=1/U,E=1/Y;return J6.elements[0]*=X,J6.elements[1]*=X,J6.elements[2]*=X,J6.elements[4]*=q,J6.elements[5]*=q,J6.elements[6]*=q,J6.elements[8]*=E,J6.elements[9]*=E,J6.elements[10]*=E,Q.setFromRotationMatrix(J6),$.x=K,$.y=U,$.z=Y,this}makePerspective(J,Q,$,Z,K,U,Y=2000){let N=this.elements,X=2*K/(Q-J),q=2*K/($-Z),E=(Q+J)/(Q-J),O=($+Z)/($-Z),W,H;if(Y===2000)W=-(U+K)/(U-K),H=-2*U*K/(U-K);else if(Y===2001)W=-U/(U-K),H=-U*K/(U-K);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return N[0]=X,N[4]=0,N[8]=E,N[12]=0,N[1]=0,N[5]=q,N[9]=O,N[13]=0,N[2]=0,N[6]=0,N[10]=W,N[14]=H,N[3]=0,N[7]=0,N[11]=-1,N[15]=0,this}makeOrthographic(J,Q,$,Z,K,U,Y=2000){let N=this.elements,X=1/(Q-J),q=1/($-Z),E=1/(U-K),O=(Q+J)*X,W=($+Z)*q,H,G;if(Y===2000)H=(U+K)*E,G=-2*E;else if(Y===2001)H=K*E,G=-1*E;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return N[0]=2*X,N[4]=0,N[8]=0,N[12]=-O,N[1]=0,N[5]=2*q,N[9]=0,N[13]=-W,N[2]=0,N[6]=0,N[10]=G,N[14]=-H,N[3]=0,N[7]=0,N[11]=0,N[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var SJ=new A,J6=new I8,l5=new A(0,0,0),c5=new A(1,1,1),c6=new A,a7=new A,p9=new A,_K=new I8,IK=new u9;class Z6{constructor(J=0,Q=0,$=0,Z=Z6.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],U=Z[4],Y=Z[8],N=Z[1],X=Z[5],q=Z[9],E=Z[2],O=Z[6],W=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(N8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-q,W),this._z=Math.atan2(-U,K);else this._x=Math.atan2(O,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-N8(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(Y,W),this._z=Math.atan2(N,X);else this._y=Math.atan2(-E,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(N8(O,-1,1)),Math.abs(O)<0.9999999)this._y=Math.atan2(-E,W),this._z=Math.atan2(-U,X);else this._y=0,this._z=Math.atan2(N,K);break;case"ZYX":if(this._y=Math.asin(-N8(E,-1,1)),Math.abs(E)<0.9999999)this._x=Math.atan2(O,W),this._z=Math.atan2(N,K);else this._x=0,this._z=Math.atan2(-U,X);break;case"YZX":if(this._z=Math.asin(N8(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(-q,X),this._y=Math.atan2(-E,K);else this._x=0,this._y=Math.atan2(Y,W);break;case"XZY":if(this._z=Math.asin(-N8(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(O,X),this._y=Math.atan2(Y,K);else this._x=Math.atan2(-q,W),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return _K.makeRotationFromQuaternion(J),this.setFromRotationMatrix(_K,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return IK.setFromEuler(this),this.setFromQuaternion(IK,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Z6.DEFAULT_ORDER="XYZ";class jQ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var n5=0,LK=new A,jJ=new u9,B6=new I8,r7=new A,W7=new A,s5=new A,i5=new u9,BK=new A(1,0,0),CK=new A(0,1,0),PK=new A(0,0,1),AK={type:"added"},o5={type:"removed"},yJ={type:"childadded",child:null},V$={type:"childremoved",child:null};class l8 extends y6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:n5++}),this.uuid=FJ(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=l8.DEFAULT_UP.clone();let J=new A,Q=new Z6,$=new u9,Z=new A(1,1,1);function K(){$.setFromEuler(Q,!1)}function U(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(U),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new I8},normalMatrix:{value:new Y8}}),this.matrix=new I8,this.matrixWorld=new I8,this.matrixAutoUpdate=l8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=l8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jQ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return jJ.setFromAxisAngle(J,Q),this.quaternion.multiply(jJ),this}rotateOnWorldAxis(J,Q){return jJ.setFromAxisAngle(J,Q),this.quaternion.premultiply(jJ),this}rotateX(J){return this.rotateOnAxis(BK,J)}rotateY(J){return this.rotateOnAxis(CK,J)}rotateZ(J){return this.rotateOnAxis(PK,J)}translateOnAxis(J,Q){return LK.copy(J).applyQuaternion(this.quaternion),this.position.add(LK.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(BK,J)}translateY(J){return this.translateOnAxis(CK,J)}translateZ(J){return this.translateOnAxis(PK,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(B6.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)r7.copy(J);else r7.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),W7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)B6.lookAt(W7,r7,this.up);else B6.lookAt(r7,W7,this.up);if(this.quaternion.setFromRotationMatrix(B6),Z)B6.extractRotation(Z.matrixWorld),jJ.setFromRotationMatrix(B6),this.quaternion.premultiply(jJ.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(AK),yJ.child=J,this.dispatchEvent(yJ),yJ.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(o5),V$.child=J,this.dispatchEvent(V$),V$.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),B6.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),B6.multiply(J.parent.matrixWorld);return J.applyMatrix4(B6),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(AK),yJ.child=J,this.dispatchEvent(yJ),yJ.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let U=this.children[$].getObjectByProperty(J,Q);if(U!==void 0)return U}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,U=Z.length;K<U;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(W7,J,s5),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(W7,i5,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let Z=this.children;for(let K=0,U=Z.length;K<U;K++)Z[K].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.castShadow===!0)Z.castShadow=!0;if(this.receiveShadow===!0)Z.receiveShadow=!0;if(this.visible===!1)Z.visible=!1;if(this.frustumCulled===!1)Z.frustumCulled=!1;if(this.renderOrder!==0)Z.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.matrixAutoUpdate===!1)Z.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.visibility=this._visibility,Z.active=this._active,Z.bounds=this._bounds.map((Y)=>({boxInitialized:Y.boxInitialized,boxMin:Y.box.min.toArray(),boxMax:Y.box.max.toArray(),sphereInitialized:Y.sphereInitialized,sphereRadius:Y.sphere.radius,sphereCenter:Y.sphere.center.toArray()})),Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.geometryCount=this._geometryCount,Z.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere={center:Z.boundingSphere.center.toArray(),radius:Z.boundingSphere.radius};if(this.boundingBox!==null)Z.boundingBox={min:Z.boundingBox.min.toArray(),max:Z.boundingBox.max.toArray()}}function K(Y,N){if(Y[N.uuid]===void 0)Y[N.uuid]=N.toJSON(J);return N.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let N=Y.shapes;if(Array.isArray(N))for(let X=0,q=N.length;X<q;X++){let E=N[X];K(J.shapes,E)}else K(J.shapes,N)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let N=0,X=this.material.length;N<X;N++)Y.push(K(J.materials,this.material[N]));Z.material=Y}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let Y=0;Y<this.children.length;Y++)Z.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let Y=0;Y<this.animations.length;Y++){let N=this.animations[Y];Z.animations.push(K(J.animations,N))}}if(Q){let Y=U(J.geometries),N=U(J.materials),X=U(J.textures),q=U(J.images),E=U(J.shapes),O=U(J.skeletons),W=U(J.animations),H=U(J.nodes);if(Y.length>0)$.geometries=Y;if(N.length>0)$.materials=N;if(X.length>0)$.textures=X;if(q.length>0)$.images=q;if(E.length>0)$.shapes=E;if(O.length>0)$.skeletons=O;if(W.length>0)$.animations=W;if(H.length>0)$.nodes=H}return $.object=Z,$;function U(Y){let N=[];for(let X in Y){let q=Y[X];delete q.metadata,N.push(q)}return N}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}}l8.DEFAULT_UP=new A(0,1,0);l8.DEFAULT_MATRIX_AUTO_UPDATE=!0;l8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Q6=new A,C6=new A,G$=new A,P6=new A,vJ=new A,fJ=new A,wK=new A,R$=new A,z$=new A,M$=new A,k$=new B8,_$=new B8,I$=new B8;class l9{constructor(J=new A,Q=new A,$=new A){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),Q6.subVectors(J,Q),Z.cross(Q6);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){Q6.subVectors(Z,Q),C6.subVectors($,Q),G$.subVectors(J,Q);let U=Q6.dot(Q6),Y=Q6.dot(C6),N=Q6.dot(G$),X=C6.dot(C6),q=C6.dot(G$),E=U*X-Y*Y;if(E===0)return K.set(0,0,0),null;let O=1/E,W=(X*N-Y*q)*O,H=(U*q-Y*N)*O;return K.set(1-W-H,H,W)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,P6)===null)return!1;return P6.x>=0&&P6.y>=0&&P6.x+P6.y<=1}static getInterpolation(J,Q,$,Z,K,U,Y,N){if(this.getBarycoord(J,Q,$,Z,P6)===null){if(N.x=0,N.y=0,"z"in N)N.z=0;if("w"in N)N.w=0;return null}return N.setScalar(0),N.addScaledVector(K,P6.x),N.addScaledVector(U,P6.y),N.addScaledVector(Y,P6.z),N}static getInterpolatedAttribute(J,Q,$,Z,K,U){return k$.setScalar(0),_$.setScalar(0),I$.setScalar(0),k$.fromBufferAttribute(J,Q),_$.fromBufferAttribute(J,$),I$.fromBufferAttribute(J,Z),U.setScalar(0),U.addScaledVector(k$,K.x),U.addScaledVector(_$,K.y),U.addScaledVector(I$,K.z),U}static isFrontFacing(J,Q,$,Z){return Q6.subVectors($,Q),C6.subVectors(J,Q),Q6.cross(C6).dot(Z)<0?!0:!1}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return Q6.subVectors(this.c,this.b),C6.subVectors(this.a,this.b),Q6.cross(C6).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return l9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return l9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return l9.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return l9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return l9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,U,Y;vJ.subVectors(Z,$),fJ.subVectors(K,$),R$.subVectors(J,$);let N=vJ.dot(R$),X=fJ.dot(R$);if(N<=0&&X<=0)return Q.copy($);z$.subVectors(J,Z);let q=vJ.dot(z$),E=fJ.dot(z$);if(q>=0&&E<=q)return Q.copy(Z);let O=N*E-q*X;if(O<=0&&N>=0&&q<=0)return U=N/(N-q),Q.copy($).addScaledVector(vJ,U);M$.subVectors(J,K);let W=vJ.dot(M$),H=fJ.dot(M$);if(H>=0&&W<=H)return Q.copy(K);let G=W*X-N*H;if(G<=0&&X>=0&&H<=0)return Y=X/(X-H),Q.copy($).addScaledVector(fJ,Y);let R=q*H-W*E;if(R<=0&&E-q>=0&&W-H>=0)return wK.subVectors(K,Z),Y=(E-q)/(E-q+(W-H)),Q.copy(Z).addScaledVector(wK,Y);let F=1/(R+G+O);return U=G*F,Y=O*F,Q.copy($).addScaledVector(vJ,U).addScaledVector(fJ,Y)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var sU={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},n6={h:0,s:0,l:0},t7={h:0,s:0,l:0};function L$(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class F8{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,D8.toWorkingColorSpace(this,Q),this}setRGB(J,Q,$,Z=D8.workingColorSpace){return this.r=J,this.g=Q,this.b=$,D8.toWorkingColorSpace(this,Z),this}setHSL(J,Q,$,Z=D8.workingColorSpace){if(J=_Z(J,1),Q=N8(Q,0,1),$=N8($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,U=2*$-K;this.r=L$(U,K,J+0.3333333333333333),this.g=L$(U,K,J),this.b=L$(U,K,J-0.3333333333333333)}return D8.toWorkingColorSpace(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,U=Z[1],Y=Z[2];switch(U){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(K[4]),this.setRGB(Math.min(100,parseInt(K[1],10))/100,Math.min(100,parseInt(K[2],10))/100,Math.min(100,parseInt(K[3],10))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],U=K.length;if(U===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(U===6)return this.setHex(parseInt(K,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=sU[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=T6(J.r),this.g=T6(J.g),this.b=T6(J.b),this}copyLinearToSRGB(J){return this.r=mJ(J.r),this.g=mJ(J.g),this.b=mJ(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return D8.fromWorkingColorSpace(I9.copy(this),J),Math.round(N8(I9.r*255,0,255))*65536+Math.round(N8(I9.g*255,0,255))*256+Math.round(N8(I9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=D8.workingColorSpace){D8.fromWorkingColorSpace(I9.copy(this),Q);let{r:$,g:Z,b:K}=I9,U=Math.max($,Z,K),Y=Math.min($,Z,K),N,X,q=(Y+U)/2;if(Y===U)N=0,X=0;else{let E=U-Y;switch(X=q<=0.5?E/(U+Y):E/(2-U-Y),U){case $:N=(Z-K)/E+(Z<K?6:0);break;case Z:N=(K-$)/E+2;break;case K:N=($-Z)/E+4;break}N/=6}return J.h=N,J.s=X,J.l=q,J}getRGB(J,Q=D8.workingColorSpace){return D8.fromWorkingColorSpace(I9.copy(this),Q),J.r=I9.r,J.g=I9.g,J.b=I9.b,J}getStyle(J="srgb"){D8.fromWorkingColorSpace(I9.copy(this),J);let{r:Q,g:$,b:Z}=I9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(n6),this.setHSL(n6.h+J,n6.s+Q,n6.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(n6),J.getHSL(t7);let $=D7(n6.h,t7.h,Q),Z=D7(n6.s,t7.s,Q),K=D7(n6.l,t7.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var I9=new F8;F8.NAMES=sU;var a5=0;class t6 extends y6{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:a5++}),this.uuid=FJ(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new F8(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.shadowSide!==null)$.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)$.blending=this.blending;if(this.side!==0)$.side=this.side;if(this.vertexColors===!0)$.vertexColors=!0;if(this.opacity<1)$.opacity=this.opacity;if(this.transparent===!0)$.transparent=!0;if(this.blendSrc!==204)$.blendSrc=this.blendSrc;if(this.blendDst!==205)$.blendDst=this.blendDst;if(this.blendEquation!==100)$.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)$.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)$.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)$.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)$.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)$.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)$.depthFunc=this.depthFunc;if(this.depthTest===!1)$.depthTest=this.depthTest;if(this.depthWrite===!1)$.depthWrite=this.depthWrite;if(this.colorWrite===!1)$.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)$.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)$.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)$.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)$.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)$.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)$.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)$.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)$.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)$.rotation=this.rotation;if(this.polygonOffset===!0)$.polygonOffset=!0;if(this.polygonOffsetFactor!==0)$.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)$.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)$.linewidth=this.linewidth;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.dithering===!0)$.dithering=!0;if(this.alphaTest>0)$.alphaTest=this.alphaTest;if(this.alphaHash===!0)$.alphaHash=!0;if(this.alphaToCoverage===!0)$.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)$.premultipliedAlpha=!0;if(this.forceSinglePass===!0)$.forceSinglePass=!0;if(this.wireframe===!0)$.wireframe=!0;if(this.wireframeLinewidth>1)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)$.flatShading=!0;if(this.visible===!1)$.visible=!1;if(this.toneMapped===!1)$.toneMapped=!1;if(this.fog===!1)$.fog=!1;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let U=[];for(let Y in K){let N=K[Y];delete N.metadata,U.push(N)}return U}if(Q){let K=Z(J.textures),U=Z(J.images);if(K.length>0)$.textures=K;if(U.length>0)$.images=U}return $}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=new Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class e6 extends t6{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new F8(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Z6,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var w6=r5();function r5(){let J=new ArrayBuffer(4),Q=new Float32Array(J),$=new Uint32Array(J),Z=new Uint32Array(512),K=new Uint32Array(512);for(let X=0;X<256;++X){let q=X-127;if(q<-27)Z[X]=0,Z[X|256]=32768,K[X]=24,K[X|256]=24;else if(q<-14)Z[X]=1024>>-q-14,Z[X|256]=1024>>-q-14|32768,K[X]=-q-1,K[X|256]=-q-1;else if(q<=15)Z[X]=q+15<<10,Z[X|256]=q+15<<10|32768,K[X]=13,K[X|256]=13;else if(q<128)Z[X]=31744,Z[X|256]=64512,K[X]=24,K[X|256]=24;else Z[X]=31744,Z[X|256]=64512,K[X]=13,K[X|256]=13}let U=new Uint32Array(2048),Y=new Uint32Array(64),N=new Uint32Array(64);for(let X=1;X<1024;++X){let q=X<<13,E=0;while((q&8388608)===0)q<<=1,E-=8388608;q&=-8388609,E+=947912704,U[X]=q|E}for(let X=1024;X<2048;++X)U[X]=939524096+(X-1024<<13);for(let X=1;X<31;++X)Y[X]=X<<23;Y[31]=1199570944,Y[32]=2147483648;for(let X=33;X<63;++X)Y[X]=2147483648+(X-32<<23);Y[63]=3347054592;for(let X=1;X<64;++X)if(X!==32)N[X]=1024;return{floatView:Q,uint32View:$,baseTable:Z,shiftTable:K,mantissaTable:U,exponentTable:Y,offsetTable:N}}function t5(J){if(Math.abs(J)>65504)console.warn("THREE.DataUtils.toHalfFloat(): Value out of range.");J=N8(J,-65504,65504),w6.floatView[0]=J;let Q=w6.uint32View[0],$=Q>>23&511;return w6.baseTable[$]+((Q&8388607)>>w6.shiftTable[$])}function e5(J){let Q=J>>10;return w6.uint32View[0]=w6.mantissaTable[w6.offsetTable[Q]+(J&1023)]+w6.exponentTable[Q],w6.floatView[0]}var aJ={toHalfFloat:t5,fromHalfFloat:e5},s8=new A,e7=new V0;class y9{constructor(J,Q,$=!1){if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)e7.fromBufferAttribute(this,Q),e7.applyMatrix3(J),this.setXY(Q,e7.x,e7.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)s8.fromBufferAttribute(this,Q),s8.applyMatrix3(J),this.setXYZ(Q,s8.x,s8.y,s8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)s8.fromBufferAttribute(this,Q),s8.applyMatrix4(J),this.setXYZ(Q,s8.x,s8.y,s8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)s8.fromBufferAttribute(this,Q),s8.applyNormalMatrix(J),this.setXYZ(Q,s8.x,s8.y,s8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)s8.fromBufferAttribute(this,Q),s8.transformDirection(J),this.setXYZ(Q,s8.x,s8.y,s8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=gJ($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=w9($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=gJ(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=w9(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=gJ(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=w9(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=gJ(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=w9(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=gJ(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=w9(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=w9(Q,this.array),$=w9($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=w9(Q,this.array),$=w9($,this.array),Z=w9(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=w9(Q,this.array),$=w9($,this.array),Z=w9(Z,this.array),K=w9(K,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class yQ extends y9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class vQ extends y9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class H8 extends y9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var JY=0,d9=new I8,B$=new l8,xJ=new A,m9=new DJ,O7=new DJ,U9=new A;class r8 extends y6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:JY++}),this.uuid=FJ(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((IZ(J))?vQ:yQ)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new Y8().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return d9.makeRotationFromQuaternion(J),this.applyMatrix4(d9),this}rotateX(J){return d9.makeRotationX(J),this.applyMatrix4(d9),this}rotateY(J){return d9.makeRotationY(J),this.applyMatrix4(d9),this}rotateZ(J){return d9.makeRotationZ(J),this.applyMatrix4(d9),this}translate(J,Q,$){return d9.makeTranslation(J,Q,$),this.applyMatrix4(d9),this}scale(J,Q,$){return d9.makeScale(J,Q,$),this.applyMatrix4(d9),this}lookAt(J){return B$.lookAt(J),B$.updateMatrix(),this.applyMatrix4(B$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xJ).negate(),this.translate(xJ.x,xJ.y,xJ.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let U=J[Z];$.push(U.x,U.y,U.z||0)}this.setAttribute("position",new H8($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new DJ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if(m9.setFromBufferAttribute(K),this.morphTargetsRelative)U9.addVectors(this.boundingBox.min,m9.min),this.boundingBox.expandByPoint(U9),U9.addVectors(this.boundingBox.max,m9.max),this.boundingBox.expandByPoint(U9);else this.boundingBox.expandByPoint(m9.min),this.boundingBox.expandByPoint(m9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new T7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(J){let $=this.boundingSphere.center;if(m9.setFromBufferAttribute(J),Q)for(let K=0,U=Q.length;K<U;K++){let Y=Q[K];if(O7.setFromBufferAttribute(Y),this.morphTargetsRelative)U9.addVectors(m9.min,O7.min),m9.expandByPoint(U9),U9.addVectors(m9.max,O7.max),m9.expandByPoint(U9);else m9.expandByPoint(O7.min),m9.expandByPoint(O7.max)}m9.getCenter($);let Z=0;for(let K=0,U=J.count;K<U;K++)U9.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared(U9));if(Q)for(let K=0,U=Q.length;K<U;K++){let Y=Q[K],N=this.morphTargetsRelative;for(let X=0,q=Y.count;X<q;X++){if(U9.fromBufferAttribute(Y,X),N)xJ.fromBufferAttribute(J,X),U9.add(xJ);Z=Math.max(Z,$.distanceToSquared(U9))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new y9(new Float32Array(4*$.count),4));let U=this.getAttribute("tangent"),Y=[],N=[];for(let I=0;I<$.count;I++)Y[I]=new A,N[I]=new A;let X=new A,q=new A,E=new A,O=new V0,W=new V0,H=new V0,G=new A,R=new A;function F(I,y,M){X.fromBufferAttribute($,I),q.fromBufferAttribute($,y),E.fromBufferAttribute($,M),O.fromBufferAttribute(K,I),W.fromBufferAttribute(K,y),H.fromBufferAttribute(K,M),q.sub(X),E.sub(X),W.sub(O),H.sub(O);let k=1/(W.x*H.y-H.x*W.y);if(!isFinite(k))return;G.copy(q).multiplyScalar(H.y).addScaledVector(E,-W.y).multiplyScalar(k),R.copy(E).multiplyScalar(W.x).addScaledVector(q,-H.x).multiplyScalar(k),Y[I].add(G),Y[y].add(G),Y[M].add(G),N[I].add(R),N[y].add(R),N[M].add(R)}let D=this.groups;if(D.length===0)D=[{start:0,count:J.count}];for(let I=0,y=D.length;I<y;++I){let M=D[I],k=M.start,T=M.count;for(let x=k,f=k+T;x<f;x+=3)F(J.getX(x+0),J.getX(x+1),J.getX(x+2))}let _=new A,V=new A,z=new A,P=new A;function L(I){z.fromBufferAttribute(Z,I),P.copy(z);let y=Y[I];_.copy(y),_.sub(z.multiplyScalar(z.dot(y))).normalize(),V.crossVectors(P,y);let k=V.dot(N[I])<0?-1:1;U.setXYZW(I,_.x,_.y,_.z,k)}for(let I=0,y=D.length;I<y;++I){let M=D[I],k=M.start,T=M.count;for(let x=k,f=k+T;x<f;x+=3)L(J.getX(x+0)),L(J.getX(x+1)),L(J.getX(x+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new y9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let O=0,W=$.count;O<W;O++)$.setXYZ(O,0,0,0);let Z=new A,K=new A,U=new A,Y=new A,N=new A,X=new A,q=new A,E=new A;if(J)for(let O=0,W=J.count;O<W;O+=3){let H=J.getX(O+0),G=J.getX(O+1),R=J.getX(O+2);Z.fromBufferAttribute(Q,H),K.fromBufferAttribute(Q,G),U.fromBufferAttribute(Q,R),q.subVectors(U,K),E.subVectors(Z,K),q.cross(E),Y.fromBufferAttribute($,H),N.fromBufferAttribute($,G),X.fromBufferAttribute($,R),Y.add(q),N.add(q),X.add(q),$.setXYZ(H,Y.x,Y.y,Y.z),$.setXYZ(G,N.x,N.y,N.z),$.setXYZ(R,X.x,X.y,X.z)}else for(let O=0,W=Q.count;O<W;O+=3)Z.fromBufferAttribute(Q,O+0),K.fromBufferAttribute(Q,O+1),U.fromBufferAttribute(Q,O+2),q.subVectors(U,K),E.subVectors(Z,K),q.cross(E),$.setXYZ(O+0,q.x,q.y,q.z),$.setXYZ(O+1,q.x,q.y,q.z),$.setXYZ(O+2,q.x,q.y,q.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)U9.fromBufferAttribute(J,Q),U9.normalize(),J.setXYZ(Q,U9.x,U9.y,U9.z)}toNonIndexed(){function J(Y,N){let{array:X,itemSize:q,normalized:E}=Y,O=new X.constructor(N.length*q),W=0,H=0;for(let G=0,R=N.length;G<R;G++){if(Y.isInterleavedBufferAttribute)W=N[G]*Y.data.stride+Y.offset;else W=N[G]*q;for(let F=0;F<q;F++)O[H++]=X[W++]}return new y9(O,q,E)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new r8,$=this.index.array,Z=this.attributes;for(let Y in Z){let N=Z[Y],X=J(N,$);Q.setAttribute(Y,X)}let K=this.morphAttributes;for(let Y in K){let N=[],X=K[Y];for(let q=0,E=X.length;q<E;q++){let O=X[q],W=J(O,$);N.push(W)}Q.morphAttributes[Y]=N}Q.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;for(let Y=0,N=U.length;Y<N;Y++){let X=U[Y];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let N=this.parameters;for(let X in N)if(N[X]!==void 0)J[X]=N[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let N in $){let X=$[N];J.data.attributes[N]=X.toJSON(J.data)}let Z={},K=!1;for(let N in this.morphAttributes){let X=this.morphAttributes[N],q=[];for(let E=0,O=X.length;E<O;E++){let W=X[E];q.push(W.toJSON(J.data))}if(q.length>0)Z[N]=q,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;if(U.length>0)J.data.groups=JSON.parse(JSON.stringify(U));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere={center:Y.center.toArray(),radius:Y.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone(Q));let Z=J.attributes;for(let X in Z){let q=Z[X];this.setAttribute(X,q.clone(Q))}let K=J.morphAttributes;for(let X in K){let q=[],E=K[X];for(let O=0,W=E.length;O<W;O++)q.push(E[O].clone(Q));this.morphAttributes[X]=q}this.morphTargetsRelative=J.morphTargetsRelative;let U=J.groups;for(let X=0,q=U.length;X<q;X++){let E=U[X];this.addGroup(E.start,E.count,E.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let N=J.boundingSphere;if(N!==null)this.boundingSphere=N.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var TK=new I8,YJ=new S7,JQ=new T7,SK=new A,QQ=new A,$Q=new A,ZQ=new A,C$=new A,KQ=new A,jK=new A,UQ=new A;class S extends l8{constructor(J=new r8,Q=new e6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,U=Z.length;K<U;K++){let Y=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=K}}}}getVertexPosition(J,Q){let $=this.geometry,Z=$.attributes.position,K=$.morphAttributes.position,U=$.morphTargetsRelative;Q.fromBufferAttribute(Z,J);let Y=this.morphTargetInfluences;if(K&&Y){KQ.set(0,0,0);for(let N=0,X=K.length;N<X;N++){let q=Y[N],E=K[N];if(q===0)continue;if(C$.fromBufferAttribute(E,J),U)KQ.addScaledVector(C$,q);else KQ.addScaledVector(C$.sub(Q),q)}Q.add(KQ)}return Q}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(JQ.copy($.boundingSphere),JQ.applyMatrix4(K),YJ.copy(J.ray).recast(J.near),JQ.containsPoint(YJ.origin)===!1){if(YJ.intersectSphere(JQ,SK)===null)return;if(YJ.origin.distanceToSquared(SK)>(J.far-J.near)**2)return}if(TK.copy(K).invert(),YJ.copy(J.ray).applyMatrix4(TK),$.boundingBox!==null){if(YJ.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,YJ)}_computeIntersections(J,Q,$){let Z,K=this.geometry,U=this.material,Y=K.index,N=K.attributes.position,X=K.attributes.uv,q=K.attributes.uv1,E=K.attributes.normal,O=K.groups,W=K.drawRange;if(Y!==null)if(Array.isArray(U))for(let H=0,G=O.length;H<G;H++){let R=O[H],F=U[R.materialIndex],D=Math.max(R.start,W.start),_=Math.min(Y.count,Math.min(R.start+R.count,W.start+W.count));for(let V=D,z=_;V<z;V+=3){let P=Y.getX(V),L=Y.getX(V+1),I=Y.getX(V+2);if(Z=YQ(this,F,J,$,X,q,E,P,L,I),Z)Z.faceIndex=Math.floor(V/3),Z.face.materialIndex=R.materialIndex,Q.push(Z)}}else{let H=Math.max(0,W.start),G=Math.min(Y.count,W.start+W.count);for(let R=H,F=G;R<F;R+=3){let D=Y.getX(R),_=Y.getX(R+1),V=Y.getX(R+2);if(Z=YQ(this,U,J,$,X,q,E,D,_,V),Z)Z.faceIndex=Math.floor(R/3),Q.push(Z)}}else if(N!==void 0)if(Array.isArray(U))for(let H=0,G=O.length;H<G;H++){let R=O[H],F=U[R.materialIndex],D=Math.max(R.start,W.start),_=Math.min(N.count,Math.min(R.start+R.count,W.start+W.count));for(let V=D,z=_;V<z;V+=3){let P=V,L=V+1,I=V+2;if(Z=YQ(this,F,J,$,X,q,E,P,L,I),Z)Z.faceIndex=Math.floor(V/3),Z.face.materialIndex=R.materialIndex,Q.push(Z)}}else{let H=Math.max(0,W.start),G=Math.min(N.count,W.start+W.count);for(let R=H,F=G;R<F;R+=3){let D=R,_=R+1,V=R+2;if(Z=YQ(this,U,J,$,X,q,E,D,_,V),Z)Z.faceIndex=Math.floor(R/3),Q.push(Z)}}}}function QY(J,Q,$,Z,K,U,Y,N){let X;if(Q.side===1)X=Z.intersectTriangle(Y,U,K,!0,N);else X=Z.intersectTriangle(K,U,Y,Q.side===0,N);if(X===null)return null;UQ.copy(N),UQ.applyMatrix4(J.matrixWorld);let q=$.ray.origin.distanceTo(UQ);if(q<$.near||q>$.far)return null;return{distance:q,point:UQ.clone(),object:J}}function YQ(J,Q,$,Z,K,U,Y,N,X,q){J.getVertexPosition(N,QQ),J.getVertexPosition(X,$Q),J.getVertexPosition(q,ZQ);let E=QY(J,Q,$,Z,QQ,$Q,ZQ,jK);if(E){let O=new A;if(l9.getBarycoord(jK,QQ,$Q,ZQ,O),K)E.uv=l9.getInterpolatedAttribute(K,N,X,q,O,new V0);if(U)E.uv1=l9.getInterpolatedAttribute(U,N,X,q,O,new V0);if(Y){if(E.normal=l9.getInterpolatedAttribute(Y,N,X,q,O,new A),E.normal.dot(Z.direction)>0)E.normal.multiplyScalar(-1)}let W={a:N,b:X,c:q,normal:new A,materialIndex:0};l9.getNormal(QQ,$Q,ZQ,W.normal),E.face=W,E.barycoord=O}return E}class i extends r8{constructor(J=1,Q=1,$=1,Z=1,K=1,U=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:U};let Y=this;Z=Math.floor(Z),K=Math.floor(K),U=Math.floor(U);let N=[],X=[],q=[],E=[],O=0,W=0;H("z","y","x",-1,-1,$,Q,J,U,K,0),H("z","y","x",1,-1,$,Q,-J,U,K,1),H("x","z","y",1,1,J,$,Q,Z,U,2),H("x","z","y",1,-1,J,$,-Q,Z,U,3),H("x","y","z",1,-1,J,Q,$,Z,K,4),H("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(N),this.setAttribute("position",new H8(X,3)),this.setAttribute("normal",new H8(q,3)),this.setAttribute("uv",new H8(E,2));function H(G,R,F,D,_,V,z,P,L,I,y){let M=V/L,k=z/I,T=V/2,x=z/2,f=P/2,p=L+1,d=I+1,c=0,t=0,l=new A;for(let r=0;r<d;r++){let $0=r*k-x;for(let Z0=0;Z0<p;Z0++){let R0=Z0*M-T;l[G]=R0*D,l[R]=$0*_,l[F]=f,X.push(l.x,l.y,l.z),l[G]=0,l[R]=0,l[F]=P>0?1:-1,q.push(l.x,l.y,l.z),E.push(Z0/L),E.push(1-r/I),c+=1}}for(let r=0;r<I;r++)for(let $0=0;$0<L;$0++){let Z0=O+$0+p*r,R0=O+$0+p*(r+1),o=O+($0+1)+p*(r+1),X0=O+($0+1)+p*r;N.push(Z0,R0,X0),N.push(R0,o,X0),t+=6}Y.addGroup(W,t,y),W+=t,O+=c}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new i(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function VJ(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(K&&(K.isColor||K.isMatrix3||K.isMatrix4||K.isVector2||K.isVector3||K.isVector4||K.isTexture||K.isQuaternion))if(K.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function L9(J){let Q={};for(let $=0;$<J.length;$++){let Z=VJ(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function $Y(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function PZ(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return D8.workingColorSpace}var iU={clone:VJ,merge:L9},ZY=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,KY=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class H6 extends t6{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ZY,this.fragmentShader=KY,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=VJ(J.uniforms),this.uniformsGroups=$Y(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let U=this.uniforms[Z].value;if(U&&U.isTexture)Q.uniforms[Z]={type:"t",value:U.toJSON(J).uuid};else if(U&&U.isColor)Q.uniforms[Z]={type:"c",value:U.getHex()};else if(U&&U.isVector2)Q.uniforms[Z]={type:"v2",value:U.toArray()};else if(U&&U.isVector3)Q.uniforms[Z]={type:"v3",value:U.toArray()};else if(U&&U.isVector4)Q.uniforms[Z]={type:"v4",value:U.toArray()};else if(U&&U.isMatrix3)Q.uniforms[Z]={type:"m3",value:U.toArray()};else if(U&&U.isMatrix4)Q.uniforms[Z]={type:"m4",value:U.toArray()};else Q.uniforms[Z]={value:U}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}}class fQ extends l8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new I8,this.projectionMatrix=new I8,this.projectionMatrixInverse=new I8,this.coordinateSystem=2000}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var s6=new A,yK=new V0,vK=new V0;class Y9 extends fQ{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=qJ*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(H7*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return qJ*2*Math.atan(Math.tan(H7*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){s6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(s6.x,s6.y).multiplyScalar(-J/s6.z),s6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(s6.x,s6.y).multiplyScalar(-J/s6.z)}getViewSize(J,Q){return this.getViewBounds(J,yK,vK),Q.subVectors(vK,yK)}setViewOffset(J,Q,$,Z,K,U){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(H7*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,U=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:N,fullHeight:X}=U;K+=U.offsetX*Z/N,Q-=U.offsetY*$/X,Z*=U.width/N,$*=U.height/X}let Y=this.filmOffset;if(Y!==0)K+=J*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var bJ=-90,hJ=1;class AZ extends l8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new Y9(bJ,hJ,J,Q);Z.layers=this.layers,this.add(Z);let K=new Y9(bJ,hJ,J,Q);K.layers=this.layers,this.add(K);let U=new Y9(bJ,hJ,J,Q);U.layers=this.layers,this.add(U);let Y=new Y9(bJ,hJ,J,Q);Y.layers=this.layers,this.add(Y);let N=new Y9(bJ,hJ,J,Q);N.layers=this.layers,this.add(N);let X=new Y9(bJ,hJ,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,U,Y,N]=Q;for(let X of Q)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),U.up.set(0,0,1),U.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),N.up.set(0,1,0),N.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),U.up.set(0,0,-1),U.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),N.up.set(0,-1,0),N.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,U,Y,N,X,q]=this.children,E=J.getRenderTarget(),O=J.getActiveCubeFace(),W=J.getActiveMipmapLevel(),H=J.xr.enabled;J.xr.enabled=!1;let G=$.texture.generateMipmaps;$.texture.generateMipmaps=!1,J.setRenderTarget($,0,Z),J.render(Q,K),J.setRenderTarget($,1,Z),J.render(Q,U),J.setRenderTarget($,2,Z),J.render(Q,Y),J.setRenderTarget($,3,Z),J.render(Q,N),J.setRenderTarget($,4,Z),J.render(Q,X),$.texture.generateMipmaps=G,J.setRenderTarget($,5,Z),J.render(Q,q),J.setRenderTarget(E,O,W),J.xr.enabled=H,$.texture.needsPMREMUpdate=!0}}class xQ extends H9{constructor(J,Q,$,Z,K,U,Y,N,X,q){J=J!==void 0?J:[],Q=Q!==void 0?Q:301;super(J,Q,$,Z,K,U,Y,N,X,q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class wZ extends v6{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new xQ(Z,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Q.generateMipmaps!==void 0?Q.generateMipmaps:!1,this.texture.minFilter=Q.minFilter!==void 0?Q.minFilter:1006}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new i(5,5,5),K=new H6({name:"CubemapFromEquirect",uniforms:VJ($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:1,blending:0});K.uniforms.tEquirect.value=Q;let U=new S(Z,K),Y=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new AZ(1,10,this).update(J,U),Q.minFilter=Y,U.geometry.dispose(),U.material.dispose(),this}clear(J,Q,$,Z){let K=J.getRenderTarget();for(let U=0;U<6;U++)J.setRenderTarget(this,U),J.clear(Q,$,Z);J.setRenderTarget(K)}}class j7{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new F8(J),this.density=Q}clone(){return new j7(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class GJ extends l8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Z6,this.environmentIntensity=1,this.environmentRotation=new Z6,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}class TZ extends H9{constructor(J=null,Q=1,$=1,Z,K,U,Y,N,X=1003,q=1003,E,O){super(null,U,Y,N,X,q,Z,K,E,O);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var P$=new A,UY=new A,YY=new Y8;class $6{constructor(J=new A(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=P$.subVectors($,Q).cross(UY.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let $=J.delta(P$),Z=this.normal.dot($);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/Z;if(K<0||K>1)return null;return Q.copy(J.start).addScaledVector($,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||YY.getNormalMatrix(J),Z=this.coplanarPoint(P$).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var NJ=new T7,NQ=new A;class y7{constructor(J=new $6,Q=new $6,$=new $6,Z=new $6,K=new $6,U=new $6){this.planes=[J,Q,$,Z,K,U]}set(J,Q,$,Z,K,U){let Y=this.planes;return Y[0].copy(J),Y[1].copy(Q),Y[2].copy($),Y[3].copy(Z),Y[4].copy(K),Y[5].copy(U),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000){let $=this.planes,Z=J.elements,K=Z[0],U=Z[1],Y=Z[2],N=Z[3],X=Z[4],q=Z[5],E=Z[6],O=Z[7],W=Z[8],H=Z[9],G=Z[10],R=Z[11],F=Z[12],D=Z[13],_=Z[14],V=Z[15];if($[0].setComponents(N-K,O-X,R-W,V-F).normalize(),$[1].setComponents(N+K,O+X,R+W,V+F).normalize(),$[2].setComponents(N+U,O+q,R+H,V+D).normalize(),$[3].setComponents(N-U,O-q,R-H,V-D).normalize(),$[4].setComponents(N-Y,O-E,R-G,V-_).normalize(),Q===2000)$[5].setComponents(N+Y,O+E,R+G,V+_).normalize();else if(Q===2001)$[5].setComponents(Y,E,G,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();NJ.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();NJ.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(NJ)}intersectsSprite(J){return NJ.center.set(0,0,0),NJ.radius=0.7071067811865476,NJ.applyMatrix4(J.matrixWorld),this.intersectsSphere(NJ)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(NQ.x=Z.normal.x>0?J.max.x:J.min.x,NQ.y=Z.normal.y>0?J.max.y:J.min.y,NQ.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(NQ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class u0 extends l8{constructor(){super();this.isGroup=!0,this.type="Group"}}class bQ extends H9{constructor(J,Q,$,Z,K,U,Y,N,X){super(J,Q,$,Z,K,U,Y,N,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class hQ extends H9{constructor(J,Q,$,Z,K,U,Y,N,X,q=1026){if(q!==1026&&q!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if($===void 0&&q===1026)$=1014;if($===void 0&&q===1027)$=1020;super(null,Z,K,U,Y,N,q,$,X);this.isDepthTexture=!0,this.image={width:J,height:Q},this.magFilter=Y!==void 0?Y:1003,this.minFilter=N!==void 0?N:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class n9{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,Z=this.getPoint(0),K=0;Q.push(0);for(let U=1;U<=J;U++)$=this.getPoint(U/J),K+=$.distanceTo(Z),Q.push(K),Z=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q){let $=this.getLengths(),Z=0,K=$.length,U;if(Q)U=Q;else U=J*$[K-1];let Y=0,N=K-1,X;while(Y<=N)if(Z=Math.floor(Y+(N-Y)/2),X=$[Z]-U,X<0)Y=Z+1;else if(X>0)N=Z-1;else{N=Z;break}if(Z=N,$[Z]===U)return Z/(K-1);let q=$[Z],O=$[Z+1]-q,W=(U-q)/O;return(Z+W)/(K-1)}getTangent(J,Q){let Z=J-0.0001,K=J+0.0001;if(Z<0)Z=0;if(K>1)K=1;let U=this.getPoint(Z),Y=this.getPoint(K),N=Q||(U.isVector2?new V0:new A);return N.copy(Y).sub(U).normalize(),N}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q){let $=new A,Z=[],K=[],U=[],Y=new A,N=new I8;for(let W=0;W<=J;W++){let H=W/J;Z[W]=this.getTangentAt(H,new A)}K[0]=new A,U[0]=new A;let X=Number.MAX_VALUE,q=Math.abs(Z[0].x),E=Math.abs(Z[0].y),O=Math.abs(Z[0].z);if(q<=X)X=q,$.set(1,0,0);if(E<=X)X=E,$.set(0,1,0);if(O<=X)$.set(0,0,1);Y.crossVectors(Z[0],$).normalize(),K[0].crossVectors(Z[0],Y),U[0].crossVectors(Z[0],K[0]);for(let W=1;W<=J;W++){if(K[W]=K[W-1].clone(),U[W]=U[W-1].clone(),Y.crossVectors(Z[W-1],Z[W]),Y.length()>Number.EPSILON){Y.normalize();let H=Math.acos(N8(Z[W-1].dot(Z[W]),-1,1));K[W].applyMatrix4(N.makeRotationAxis(Y,H))}U[W].crossVectors(Z[W],K[W])}if(Q===!0){let W=Math.acos(N8(K[0].dot(K[J]),-1,1));if(W/=J,Z[0].dot(Y.crossVectors(K[0],K[J]))>0)W=-W;for(let H=1;H<=J;H++)K[H].applyMatrix4(N.makeRotationAxis(Z[H],W*H)),U[H].crossVectors(Z[H],K[H])}return{tangents:Z,normals:K,binormals:U}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class v7 extends n9{constructor(J=0,Q=0,$=1,Z=1,K=0,U=Math.PI*2,Y=!1,N=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=Z,this.aStartAngle=K,this.aEndAngle=U,this.aClockwise=Y,this.aRotation=N}getPoint(J,Q=new V0){let $=Q,Z=Math.PI*2,K=this.aEndAngle-this.aStartAngle,U=Math.abs(K)<Number.EPSILON;while(K<0)K+=Z;while(K>Z)K-=Z;if(K<Number.EPSILON)if(U)K=0;else K=Z;if(this.aClockwise===!0&&!U)if(K===Z)K=-Z;else K=K-Z;let Y=this.aStartAngle+J*K,N=this.aX+this.xRadius*Math.cos(Y),X=this.aY+this.yRadius*Math.sin(Y);if(this.aRotation!==0){let q=Math.cos(this.aRotation),E=Math.sin(this.aRotation),O=N-this.aX,W=X-this.aY;N=O*q-W*E+this.aX,X=O*E+W*q+this.aY}return $.set(N,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class SZ extends v7{constructor(J,Q,$,Z,K,U){super(J,Q,$,$,Z,K,U);this.isArcCurve=!0,this.type="ArcCurve"}}function jZ(){let J=0,Q=0,$=0,Z=0;function K(U,Y,N,X){J=U,Q=N,$=-3*U+3*Y-2*N-X,Z=2*U-2*Y+N+X}return{initCatmullRom:function(U,Y,N,X,q){K(Y,N,q*(N-U),q*(X-Y))},initNonuniformCatmullRom:function(U,Y,N,X,q,E,O){let W=(Y-U)/q-(N-U)/(q+E)+(N-Y)/E,H=(N-Y)/E-(X-Y)/(E+O)+(X-N)/O;W*=E,H*=E,K(Y,N,W,H)},calc:function(U){let Y=U*U,N=Y*U;return J+Q*U+$*Y+Z*N}}}var qQ=new A,A$=new jZ,w$=new jZ,T$=new jZ;class rJ extends n9{constructor(J=[],Q=!1,$="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=Z}getPoint(J,Q=new A){let $=Q,Z=this.points,K=Z.length,U=(K-(this.closed?0:1))*J,Y=Math.floor(U),N=U-Y;if(this.closed)Y+=Y>0?0:(Math.floor(Math.abs(Y)/K)+1)*K;else if(N===0&&Y===K-1)Y=K-2,N=1;let X,q;if(this.closed||Y>0)X=Z[(Y-1)%K];else qQ.subVectors(Z[0],Z[1]).add(Z[0]),X=qQ;let E=Z[Y%K],O=Z[(Y+1)%K];if(this.closed||Y+2<K)q=Z[(Y+2)%K];else qQ.subVectors(Z[K-1],Z[K-2]).add(Z[K-1]),q=qQ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let W=this.curveType==="chordal"?0.5:0.25,H=Math.pow(X.distanceToSquared(E),W),G=Math.pow(E.distanceToSquared(O),W),R=Math.pow(O.distanceToSquared(q),W);if(G<0.0001)G=1;if(H<0.0001)H=G;if(R<0.0001)R=G;A$.initNonuniformCatmullRom(X.x,E.x,O.x,q.x,H,G,R),w$.initNonuniformCatmullRom(X.y,E.y,O.y,q.y,H,G,R),T$.initNonuniformCatmullRom(X.z,E.z,O.z,q.z,H,G,R)}else if(this.curveType==="catmullrom")A$.initCatmullRom(X.x,E.x,O.x,q.x,this.tension),w$.initCatmullRom(X.y,E.y,O.y,q.y,this.tension),T$.initCatmullRom(X.z,E.z,O.z,q.z,this.tension);return $.set(A$.calc(N),w$.calc(N),T$.calc(N)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new A().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function fK(J,Q,$,Z,K){let U=(Z-Q)*0.5,Y=(K-$)*0.5,N=J*J,X=J*N;return(2*$-2*Z+U+Y)*X+(-3*$+3*Z-2*U-Y)*N+U*J+$}function NY(J,Q){let $=1-J;return $*$*Q}function qY(J,Q){return 2*(1-J)*J*Q}function XY(J,Q){return J*J*Q}function V7(J,Q,$,Z){return NY(J,Q)+qY(J,$)+XY(J,Z)}function EY(J,Q){let $=1-J;return $*$*$*Q}function WY(J,Q){let $=1-J;return 3*$*$*J*Q}function OY(J,Q){return 3*(1-J)*J*J*Q}function FY(J,Q){return J*J*J*Q}function G7(J,Q,$,Z,K){return EY(J,Q)+WY(J,$)+OY(J,Z)+FY(J,K)}class gQ extends n9{constructor(J=new V0,Q=new V0,$=new V0,Z=new V0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new V0){let $=Q,Z=this.v0,K=this.v1,U=this.v2,Y=this.v3;return $.set(G7(J,Z.x,K.x,U.x,Y.x),G7(J,Z.y,K.y,U.y,Y.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class yZ extends n9{constructor(J=new A,Q=new A,$=new A,Z=new A){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new A){let $=Q,Z=this.v0,K=this.v1,U=this.v2,Y=this.v3;return $.set(G7(J,Z.x,K.x,U.x,Y.x),G7(J,Z.y,K.y,U.y,Y.y),G7(J,Z.z,K.z,U.z,Y.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class pQ extends n9{constructor(J=new V0,Q=new V0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new V0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new V0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class vZ extends n9{constructor(J=new A,Q=new A){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new A){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new A){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class mQ extends n9{constructor(J=new V0,Q=new V0,$=new V0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new V0){let $=Q,Z=this.v0,K=this.v1,U=this.v2;return $.set(V7(J,Z.x,K.x,U.x),V7(J,Z.y,K.y,U.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class uQ extends n9{constructor(J=new A,Q=new A,$=new A){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new A){let $=Q,Z=this.v0,K=this.v1,U=this.v2;return $.set(V7(J,Z.x,K.x,U.x),V7(J,Z.y,K.y,U.y),V7(J,Z.z,K.z,U.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class dQ extends n9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new V0){let $=Q,Z=this.points,K=(Z.length-1)*J,U=Math.floor(K),Y=K-U,N=Z[U===0?U:U-1],X=Z[U],q=Z[U>Z.length-2?Z.length-1:U+1],E=Z[U>Z.length-3?Z.length-1:U+2];return $.set(fK(Y,N.x,X.x,q.x,E.x),fK(Y,N.y,X.y,q.y,E.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new V0().fromArray(Z))}return this}}var OQ=Object.freeze({__proto__:null,ArcCurve:SZ,CatmullRomCurve3:rJ,CubicBezierCurve:gQ,CubicBezierCurve3:yZ,EllipseCurve:v7,LineCurve:pQ,LineCurve3:vZ,QuadraticBezierCurve:mQ,QuadraticBezierCurve3:uQ,SplineCurve:dQ});class fZ extends n9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new OQ[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),Z=this.getCurveLengths(),K=0;while(K<Z.length){if(Z[K]>=$){let U=Z[K]-$,Y=this.curves[K],N=Y.getLength(),X=N===0?0:1-U/N;return Y.getPointAt(X,Q)}K++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,Z=this.curves.length;$<Z;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let Z=0,K=this.curves;Z<K.length;Z++){let U=K[Z],Y=U.isEllipseCurve?J*2:U.isLineCurve||U.isLineCurve3?1:U.isSplineCurve?J*U.points.length:J,N=U.getPoints(Y);for(let X=0;X<N.length;X++){let q=N[X];if($&&$.equals(q))continue;Q.push(q),$=q}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(new OQ[Z.type]().fromJSON(Z))}return this}}class uJ extends fZ{constructor(J){super();if(this.type="Path",this.currentPoint=new V0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new pQ(this.currentPoint.clone(),new V0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,Z){let K=new mQ(this.currentPoint.clone(),new V0(J,Q),new V0($,Z));return this.curves.push(K),this.currentPoint.set($,Z),this}bezierCurveTo(J,Q,$,Z,K,U){let Y=new gQ(this.currentPoint.clone(),new V0(J,Q),new V0($,Z),new V0(K,U));return this.curves.push(Y),this.currentPoint.set(K,U),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new dQ(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,Z,K,U){let Y=this.currentPoint.x,N=this.currentPoint.y;return this.absarc(J+Y,Q+N,$,Z,K,U),this}absarc(J,Q,$,Z,K,U){return this.absellipse(J,Q,$,$,Z,K,U),this}ellipse(J,Q,$,Z,K,U,Y,N){let X=this.currentPoint.x,q=this.currentPoint.y;return this.absellipse(J+X,Q+q,$,Z,K,U,Y,N),this}absellipse(J,Q,$,Z,K,U,Y,N){let X=new v7(J,Q,$,Z,K,U,Y,N);if(this.curves.length>0){let E=X.getPoint(0);if(!E.equals(this.currentPoint))this.lineTo(E.x,E.y)}this.curves.push(X);let q=X.getPoint(1);return this.currentPoint.copy(q),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class D6 extends r8{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let K=[],U=[],Y=[],N=[],X=new A,q=new V0;U.push(0,0,0),Y.push(0,0,1),N.push(0.5,0.5);for(let E=0,O=3;E<=Q;E++,O+=3){let W=$+E/Q*Z;X.x=J*Math.cos(W),X.y=J*Math.sin(W),U.push(X.x,X.y,X.z),Y.push(0,0,1),q.x=(U[O]/J+1)/2,q.y=(U[O+1]/J+1)/2,N.push(q.x,q.y)}for(let E=1;E<=Q;E++)K.push(E,E+1,0);this.setIndex(K),this.setAttribute("position",new H8(U,3)),this.setAttribute("normal",new H8(Y,3)),this.setAttribute("uv",new H8(N,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new D6(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class r0 extends r8{constructor(J=1,Q=1,$=1,Z=32,K=1,U=!1,Y=0,N=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:K,openEnded:U,thetaStart:Y,thetaLength:N};let X=this;Z=Math.floor(Z),K=Math.floor(K);let q=[],E=[],O=[],W=[],H=0,G=[],R=$/2,F=0;if(D(),U===!1){if(J>0)_(!0);if(Q>0)_(!1)}this.setIndex(q),this.setAttribute("position",new H8(E,3)),this.setAttribute("normal",new H8(O,3)),this.setAttribute("uv",new H8(W,2));function D(){let V=new A,z=new A,P=0,L=(Q-J)/$;for(let I=0;I<=K;I++){let y=[],M=I/K,k=M*(Q-J)+J;for(let T=0;T<=Z;T++){let x=T/Z,f=x*N+Y,p=Math.sin(f),d=Math.cos(f);z.x=k*p,z.y=-M*$+R,z.z=k*d,E.push(z.x,z.y,z.z),V.set(p,L,d).normalize(),O.push(V.x,V.y,V.z),W.push(x,1-M),y.push(H++)}G.push(y)}for(let I=0;I<Z;I++)for(let y=0;y<K;y++){let M=G[y][I],k=G[y+1][I],T=G[y+1][I+1],x=G[y][I+1];if(J>0||y!==0)q.push(M,k,x),P+=3;if(Q>0||y!==K-1)q.push(k,T,x),P+=3}X.addGroup(F,P,0),F+=P}function _(V){let z=H,P=new V0,L=new A,I=0,y=V===!0?J:Q,M=V===!0?1:-1;for(let T=1;T<=Z;T++)E.push(0,R*M,0),O.push(0,M,0),W.push(0.5,0.5),H++;let k=H;for(let T=0;T<=Z;T++){let f=T/Z*N+Y,p=Math.cos(f),d=Math.sin(f);L.x=y*d,L.y=R*M,L.z=y*p,E.push(L.x,L.y,L.z),O.push(0,M,0),P.x=p*0.5+0.5,P.y=d*0.5*M+0.5,W.push(P.x,P.y),H++}for(let T=0;T<Z;T++){let x=z+T,f=k+T;if(V===!0)q.push(f,f+1,x);else q.push(f+1,f,x);I+=3}X.addGroup(F,I,V===!0?1:2),F+=I}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new r0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class n8 extends uJ{constructor(J){super(J);this.uuid=FJ(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,Z=this.holes.length;$<Z;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let Z=this.holes[Q];J.holes.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(new uJ().fromJSON(Z))}return this}}var HY={triangulate:function(J,Q,$=2){let Z=Q&&Q.length,K=Z?Q[0]*$:J.length,U=oU(J,0,K,$,!0),Y=[];if(!U||U.next===U.prev)return Y;let N,X,q,E,O,W,H;if(Z)U=zY(J,Q,U,$);if(J.length>80*$){N=q=J[0],X=E=J[1];for(let G=$;G<K;G+=$){if(O=J[G],W=J[G+1],O<N)N=O;if(W<X)X=W;if(O>q)q=O;if(W>E)E=W}H=Math.max(q-N,E-X),H=H!==0?32767/H:0}return z7(U,Y,$,N,X,H,0),Y}};function oU(J,Q,$,Z,K){let U,Y;if(K===TY(J,Q,$,Z)>0)for(U=Q;U<$;U+=Z)Y=xK(U,J[U],J[U+1],Y);else for(U=$-Z;U>=Q;U-=Z)Y=xK(U,J[U],J[U+1],Y);if(Y&&lQ(Y,Y.next))k7(Y),Y=Y.next;return Y}function XJ(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,Z;do if(Z=!1,!$.steiner&&(lQ($,$.next)||g8($.prev,$,$.next)===0)){if(k7($),$=Q=$.prev,$===$.next)break;Z=!0}else $=$.next;while(Z||$!==Q);return Q}function z7(J,Q,$,Z,K,U,Y){if(!J)return;if(!Y&&U)LY(J,Z,K,U);let N=J,X,q;while(J.prev!==J.next){if(X=J.prev,q=J.next,U?VY(J,Z,K,U):DY(J)){Q.push(X.i/$|0),Q.push(J.i/$|0),Q.push(q.i/$|0),k7(J),J=q.next,N=q.next;continue}if(J=q,J===N){if(!Y)z7(XJ(J),Q,$,Z,K,U,1);else if(Y===1)J=GY(XJ(J),Q,$),z7(J,Q,$,Z,K,U,2);else if(Y===2)RY(J,Q,$,Z,K,U);break}}}function DY(J){let Q=J.prev,$=J,Z=J.next;if(g8(Q,$,Z)>=0)return!1;let K=Q.x,U=$.x,Y=Z.x,N=Q.y,X=$.y,q=Z.y,E=K<U?K<Y?K:Y:U<Y?U:Y,O=N<X?N<q?N:q:X<q?X:q,W=K>U?K>Y?K:Y:U>Y?U:Y,H=N>X?N>q?N:q:X>q?X:q,G=Z.next;while(G!==Q){if(G.x>=E&&G.x<=W&&G.y>=O&&G.y<=H&&pJ(K,N,U,X,Y,q,G.x,G.y)&&g8(G.prev,G,G.next)>=0)return!1;G=G.next}return!0}function VY(J,Q,$,Z){let K=J.prev,U=J,Y=J.next;if(g8(K,U,Y)>=0)return!1;let N=K.x,X=U.x,q=Y.x,E=K.y,O=U.y,W=Y.y,H=N<X?N<q?N:q:X<q?X:q,G=E<O?E<W?E:W:O<W?O:W,R=N>X?N>q?N:q:X>q?X:q,F=E>O?E>W?E:W:O>W?O:W,D=y$(H,G,Q,$,Z),_=y$(R,F,Q,$,Z),V=J.prevZ,z=J.nextZ;while(V&&V.z>=D&&z&&z.z<=_){if(V.x>=H&&V.x<=R&&V.y>=G&&V.y<=F&&V!==K&&V!==Y&&pJ(N,E,X,O,q,W,V.x,V.y)&&g8(V.prev,V,V.next)>=0)return!1;if(V=V.prevZ,z.x>=H&&z.x<=R&&z.y>=G&&z.y<=F&&z!==K&&z!==Y&&pJ(N,E,X,O,q,W,z.x,z.y)&&g8(z.prev,z,z.next)>=0)return!1;z=z.nextZ}while(V&&V.z>=D){if(V.x>=H&&V.x<=R&&V.y>=G&&V.y<=F&&V!==K&&V!==Y&&pJ(N,E,X,O,q,W,V.x,V.y)&&g8(V.prev,V,V.next)>=0)return!1;V=V.prevZ}while(z&&z.z<=_){if(z.x>=H&&z.x<=R&&z.y>=G&&z.y<=F&&z!==K&&z!==Y&&pJ(N,E,X,O,q,W,z.x,z.y)&&g8(z.prev,z,z.next)>=0)return!1;z=z.nextZ}return!0}function GY(J,Q,$){let Z=J;do{let K=Z.prev,U=Z.next.next;if(!lQ(K,U)&&aU(K,Z,Z.next,U)&&M7(K,U)&&M7(U,K))Q.push(K.i/$|0),Q.push(Z.i/$|0),Q.push(U.i/$|0),k7(Z),k7(Z.next),Z=J=U;Z=Z.next}while(Z!==J);return XJ(Z)}function RY(J,Q,$,Z,K,U){let Y=J;do{let N=Y.next.next;while(N!==Y.prev){if(Y.i!==N.i&&PY(Y,N)){let X=rU(Y,N);Y=XJ(Y,Y.next),X=XJ(X,X.next),z7(Y,Q,$,Z,K,U,0),z7(X,Q,$,Z,K,U,0);return}N=N.next}Y=Y.next}while(Y!==J)}function zY(J,Q,$,Z){let K=[],U,Y,N,X,q;for(U=0,Y=Q.length;U<Y;U++){if(N=Q[U]*Z,X=U<Y-1?Q[U+1]*Z:J.length,q=oU(J,N,X,Z,!1),q===q.next)q.steiner=!0;K.push(CY(q))}K.sort(MY);for(U=0;U<K.length;U++)$=kY(K[U],$);return $}function MY(J,Q){return J.x-Q.x}function kY(J,Q){let $=_Y(J,Q);if(!$)return Q;let Z=rU($,J);return XJ(Z,Z.next),XJ($,$.next)}function _Y(J,Q){let $=Q,Z=-1/0,K,U=J.x,Y=J.y;do{if(Y<=$.y&&Y>=$.next.y&&$.next.y!==$.y){let W=$.x+(Y-$.y)*($.next.x-$.x)/($.next.y-$.y);if(W<=U&&W>Z){if(Z=W,K=$.x<$.next.x?$:$.next,W===U)return K}}$=$.next}while($!==Q);if(!K)return null;let N=K,X=K.x,q=K.y,E=1/0,O;$=K;do{if(U>=$.x&&$.x>=X&&U!==$.x&&pJ(Y<q?U:Z,Y,X,q,Y<q?Z:U,Y,$.x,$.y)){if(O=Math.abs(Y-$.y)/(U-$.x),M7($,J)&&(O<E||O===E&&($.x>K.x||$.x===K.x&&IY(K,$))))K=$,E=O}$=$.next}while($!==N);return K}function IY(J,Q){return g8(J.prev,J,Q.prev)<0&&g8(Q.next,J,J.next)<0}function LY(J,Q,$,Z){let K=J;do{if(K.z===0)K.z=y$(K.x,K.y,Q,$,Z);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==J);K.prevZ.nextZ=null,K.prevZ=null,BY(K)}function BY(J){let Q,$,Z,K,U,Y,N,X,q=1;do{$=J,J=null,U=null,Y=0;while($){Y++,Z=$,N=0;for(Q=0;Q<q;Q++)if(N++,Z=Z.nextZ,!Z)break;X=q;while(N>0||X>0&&Z){if(N!==0&&(X===0||!Z||$.z<=Z.z))K=$,$=$.nextZ,N--;else K=Z,Z=Z.nextZ,X--;if(U)U.nextZ=K;else J=K;K.prevZ=U,U=K}$=Z}U.nextZ=null,q*=2}while(Y>1);return J}function y$(J,Q,$,Z,K){return J=(J-$)*K|0,Q=(Q-Z)*K|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function CY(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function pJ(J,Q,$,Z,K,U,Y,N){return(K-Y)*(Q-N)>=(J-Y)*(U-N)&&(J-Y)*(Z-N)>=($-Y)*(Q-N)&&($-Y)*(U-N)>=(K-Y)*(Z-N)}function PY(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!AY(J,Q)&&(M7(J,Q)&&M7(Q,J)&&wY(J,Q)&&(g8(J.prev,J,Q.prev)||g8(J,Q.prev,Q))||lQ(J,Q)&&g8(J.prev,J,J.next)>0&&g8(Q.prev,Q,Q.next)>0)}function g8(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function lQ(J,Q){return J.x===Q.x&&J.y===Q.y}function aU(J,Q,$,Z){let K=EQ(g8(J,Q,$)),U=EQ(g8(J,Q,Z)),Y=EQ(g8($,Z,J)),N=EQ(g8($,Z,Q));if(K!==U&&Y!==N)return!0;if(K===0&&XQ(J,$,Q))return!0;if(U===0&&XQ(J,Z,Q))return!0;if(Y===0&&XQ($,J,Z))return!0;if(N===0&&XQ($,Q,Z))return!0;return!1}function XQ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function EQ(J){return J>0?1:J<0?-1:0}function AY(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&aU($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function M7(J,Q){return g8(J.prev,J,J.next)<0?g8(J,Q,J.next)>=0&&g8(J,J.prev,Q)>=0:g8(J,Q,J.prev)<0||g8(J,J.next,Q)<0}function wY(J,Q){let $=J,Z=!1,K=(J.x+Q.x)/2,U=(J.y+Q.y)/2;do{if($.y>U!==$.next.y>U&&$.next.y!==$.y&&K<($.next.x-$.x)*(U-$.y)/($.next.y-$.y)+$.x)Z=!Z;$=$.next}while($!==J);return Z}function rU(J,Q){let $=new v$(J.i,J.x,J.y),Z=new v$(Q.i,Q.x,Q.y),K=J.next,U=Q.prev;return J.next=Q,Q.prev=J,$.next=K,K.prev=$,Z.next=$,$.prev=Z,U.next=Z,Z.prev=U,Z}function xK(J,Q,$,Z){let K=new v$(J,Q,$);if(!Z)K.prev=K,K.next=K;else K.next=Z.next,K.prev=Z,Z.next.prev=K,Z.next=K;return K}function k7(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function v$(J,Q,$){this.i=J,this.x=Q,this.y=$,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function TY(J,Q,$,Z){let K=0;for(let U=Q,Y=$-Z;U<$;U+=Z)K+=(J[Y]-J[U])*(J[U+1]+J[Y+1]),Y=U;return K}class S6{static area(J){let Q=J.length,$=0;for(let Z=Q-1,K=0;K<Q;Z=K++)$+=J[Z].x*J[K].y-J[K].x*J[Z].y;return $*0.5}static isClockWise(J){return S6.area(J)<0}static triangulateShape(J,Q){let $=[],Z=[],K=[];bK(J),hK($,J);let U=J.length;Q.forEach(bK);for(let N=0;N<Q.length;N++)Z.push(U),U+=Q[N].length,hK($,Q[N]);let Y=HY.triangulate($,Z);for(let N=0;N<Y.length;N+=3)K.push(Y.slice(N,N+3));return K}}function bK(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function hK(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class s9 extends r8{constructor(J=new n8([new V0(0.5,0.5),new V0(-0.5,0.5),new V0(-0.5,-0.5),new V0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,Z=[],K=[];for(let Y=0,N=J.length;Y<N;Y++){let X=J[Y];U(X)}this.setAttribute("position",new H8(Z,3)),this.setAttribute("uv",new H8(K,2)),this.computeVertexNormals();function U(Y){let N=[],X=Q.curveSegments!==void 0?Q.curveSegments:12,q=Q.steps!==void 0?Q.steps:1,E=Q.depth!==void 0?Q.depth:1,O=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,W=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,H=Q.bevelSize!==void 0?Q.bevelSize:W-0.1,G=Q.bevelOffset!==void 0?Q.bevelOffset:0,R=Q.bevelSegments!==void 0?Q.bevelSegments:3,F=Q.extrudePath,D=Q.UVGenerator!==void 0?Q.UVGenerator:SY,_,V=!1,z,P,L,I;if(F)_=F.getSpacedPoints(q),V=!0,O=!1,z=F.computeFrenetFrames(q,!1),P=new A,L=new A,I=new A;if(!O)R=0,W=0,H=0,G=0;let y=Y.extractPoints(X),M=y.shape,k=y.holes;if(!S6.isClockWise(M)){M=M.reverse();for(let J0=0,E0=k.length;J0<E0;J0++){let w=k[J0];if(S6.isClockWise(w))k[J0]=w.reverse()}}let x=S6.triangulateShape(M,k),f=M;for(let J0=0,E0=k.length;J0<E0;J0++){let w=k[J0];M=M.concat(w)}function p(J0,E0,w){if(!E0)console.error("THREE.ExtrudeGeometry: vec does not exist");return J0.clone().addScaledVector(E0,w)}let d=M.length,c=x.length;function t(J0,E0,w){let L0,W0,I0,U0=J0.x-E0.x,l0=J0.y-E0.y,G0=w.x-J0.x,y0=w.y-J0.y,v=U0*U0+l0*l0,B=U0*y0-l0*G0;if(Math.abs(B)>Number.EPSILON){let s=Math.sqrt(v),Y0=Math.sqrt(G0*G0+y0*y0),q0=E0.x-l0/s,e=E0.y+U0/s,n0=w.x-y0/Y0,B0=w.y+G0/Y0,j0=((n0-q0)*y0-(B0-e)*G0)/(U0*y0-l0*G0);L0=q0+U0*j0-J0.x,W0=e+l0*j0-J0.y;let i0=L0*L0+W0*W0;if(i0<=2)return new V0(L0,W0);else I0=Math.sqrt(i0/2)}else{let s=!1;if(U0>Number.EPSILON){if(G0>Number.EPSILON)s=!0}else if(U0<-Number.EPSILON){if(G0<-Number.EPSILON)s=!0}else if(Math.sign(l0)===Math.sign(y0))s=!0;if(s)L0=-l0,W0=U0,I0=Math.sqrt(v);else L0=U0,W0=l0,I0=Math.sqrt(v/2)}return new V0(L0/I0,W0/I0)}let l=[];for(let J0=0,E0=f.length,w=E0-1,L0=J0+1;J0<E0;J0++,w++,L0++){if(w===E0)w=0;if(L0===E0)L0=0;l[J0]=t(f[J0],f[w],f[L0])}let r=[],$0,Z0=l.concat();for(let J0=0,E0=k.length;J0<E0;J0++){let w=k[J0];$0=[];for(let L0=0,W0=w.length,I0=W0-1,U0=L0+1;L0<W0;L0++,I0++,U0++){if(I0===W0)I0=0;if(U0===W0)U0=0;$0[L0]=t(w[L0],w[I0],w[U0])}r.push($0),Z0=Z0.concat($0)}for(let J0=0;J0<R;J0++){let E0=J0/R,w=W*Math.cos(E0*Math.PI/2),L0=H*Math.sin(E0*Math.PI/2)+G;for(let W0=0,I0=f.length;W0<I0;W0++){let U0=p(f[W0],l[W0],L0);H0(U0.x,U0.y,-w)}for(let W0=0,I0=k.length;W0<I0;W0++){let U0=k[W0];$0=r[W0];for(let l0=0,G0=U0.length;l0<G0;l0++){let y0=p(U0[l0],$0[l0],L0);H0(y0.x,y0.y,-w)}}}let R0=H+G;for(let J0=0;J0<d;J0++){let E0=O?p(M[J0],Z0[J0],R0):M[J0];if(!V)H0(E0.x,E0.y,0);else L.copy(z.normals[0]).multiplyScalar(E0.x),P.copy(z.binormals[0]).multiplyScalar(E0.y),I.copy(_[0]).add(L).add(P),H0(I.x,I.y,I.z)}for(let J0=1;J0<=q;J0++)for(let E0=0;E0<d;E0++){let w=O?p(M[E0],Z0[E0],R0):M[E0];if(!V)H0(w.x,w.y,E/q*J0);else L.copy(z.normals[J0]).multiplyScalar(w.x),P.copy(z.binormals[J0]).multiplyScalar(w.y),I.copy(_[J0]).add(L).add(P),H0(I.x,I.y,I.z)}for(let J0=R-1;J0>=0;J0--){let E0=J0/R,w=W*Math.cos(E0*Math.PI/2),L0=H*Math.sin(E0*Math.PI/2)+G;for(let W0=0,I0=f.length;W0<I0;W0++){let U0=p(f[W0],l[W0],L0);H0(U0.x,U0.y,E+w)}for(let W0=0,I0=k.length;W0<I0;W0++){let U0=k[W0];$0=r[W0];for(let l0=0,G0=U0.length;l0<G0;l0++){let y0=p(U0[l0],$0[l0],L0);if(!V)H0(y0.x,y0.y,E+w);else H0(y0.x,y0.y+_[q-1].y,_[q-1].x+w)}}}o(),X0();function o(){let J0=Z.length/3;if(O){let E0=0,w=d*E0;for(let L0=0;L0<c;L0++){let W0=x[L0];N0(W0[2]+w,W0[1]+w,W0[0]+w)}E0=q+R*2,w=d*E0;for(let L0=0;L0<c;L0++){let W0=x[L0];N0(W0[0]+w,W0[1]+w,W0[2]+w)}}else{for(let E0=0;E0<c;E0++){let w=x[E0];N0(w[2],w[1],w[0])}for(let E0=0;E0<c;E0++){let w=x[E0];N0(w[0]+d*q,w[1]+d*q,w[2]+d*q)}}$.addGroup(J0,Z.length/3-J0,0)}function X0(){let J0=Z.length/3,E0=0;k0(f,E0),E0+=f.length;for(let w=0,L0=k.length;w<L0;w++){let W0=k[w];k0(W0,E0),E0+=W0.length}$.addGroup(J0,Z.length/3-J0,1)}function k0(J0,E0){let w=J0.length;while(--w>=0){let L0=w,W0=w-1;if(W0<0)W0=J0.length-1;for(let I0=0,U0=q+R*2;I0<U0;I0++){let l0=d*I0,G0=d*(I0+1),y0=E0+L0+l0,v=E0+W0+l0,B=E0+W0+G0,s=E0+L0+G0;z0(y0,v,B,s)}}}function H0(J0,E0,w){N.push(J0),N.push(E0),N.push(w)}function N0(J0,E0,w){c0(J0),c0(E0),c0(w);let L0=Z.length/3,W0=D.generateTopUV($,Z,L0-3,L0-2,L0-1);b0(W0[0]),b0(W0[1]),b0(W0[2])}function z0(J0,E0,w,L0){c0(J0),c0(E0),c0(L0),c0(E0),c0(w),c0(L0);let W0=Z.length/3,I0=D.generateSideWallUV($,Z,W0-6,W0-3,W0-2,W0-1);b0(I0[0]),b0(I0[1]),b0(I0[3]),b0(I0[1]),b0(I0[2]),b0(I0[3])}function c0(J0){Z.push(N[J0*3+0]),Z.push(N[J0*3+1]),Z.push(N[J0*3+2])}function b0(J0){K.push(J0.x),K.push(J0.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return jY(Q,$,J)}static fromJSON(J,Q){let $=[];for(let K=0,U=J.shapes.length;K<U;K++){let Y=Q[J.shapes[K]];$.push(Y)}let Z=J.options.extrudePath;if(Z!==void 0)J.options.extrudePath=new OQ[Z.type]().fromJSON(Z);return new s9($,J.options)}}var SY={generateTopUV:function(J,Q,$,Z,K){let U=Q[$*3],Y=Q[$*3+1],N=Q[Z*3],X=Q[Z*3+1],q=Q[K*3],E=Q[K*3+1];return[new V0(U,Y),new V0(N,X),new V0(q,E)]},generateSideWallUV:function(J,Q,$,Z,K,U){let Y=Q[$*3],N=Q[$*3+1],X=Q[$*3+2],q=Q[Z*3],E=Q[Z*3+1],O=Q[Z*3+2],W=Q[K*3],H=Q[K*3+1],G=Q[K*3+2],R=Q[U*3],F=Q[U*3+1],D=Q[U*3+2];if(Math.abs(N-E)<Math.abs(Y-q))return[new V0(Y,1-X),new V0(q,1-O),new V0(W,1-G),new V0(R,1-D)];else return[new V0(N,1-X),new V0(E,1-O),new V0(H,1-G),new V0(F,1-D)]}};function jY(J,Q,$){if($.shapes=[],Array.isArray(J))for(let Z=0,K=J.length;Z<K;Z++){let U=J[Z];$.shapes.push(U.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class R8 extends r8{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,U=Q/2,Y=Math.floor($),N=Math.floor(Z),X=Y+1,q=N+1,E=J/Y,O=Q/N,W=[],H=[],G=[],R=[];for(let F=0;F<q;F++){let D=F*O-U;for(let _=0;_<X;_++){let V=_*E-K;H.push(V,-D,0),G.push(0,0,1),R.push(_/Y),R.push(1-F/N)}}for(let F=0;F<N;F++)for(let D=0;D<Y;D++){let _=D+X*F,V=D+X*(F+1),z=D+1+X*(F+1),P=D+1+X*F;W.push(_,V,P),W.push(V,z,P)}this.setIndex(W),this.setAttribute("position",new H8(H,3)),this.setAttribute("normal",new H8(G,3)),this.setAttribute("uv",new H8(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new R8(J.width,J.height,J.widthSegments,J.heightSegments)}}class v9 extends r8{constructor(J=new n8([new V0(0,0.5),new V0(-0.5,-0.5),new V0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],Z=[],K=[],U=[],Y=0,N=0;if(Array.isArray(J)===!1)X(J);else for(let q=0;q<J.length;q++)X(J[q]),this.addGroup(Y,N,q),Y+=N,N=0;this.setIndex($),this.setAttribute("position",new H8(Z,3)),this.setAttribute("normal",new H8(K,3)),this.setAttribute("uv",new H8(U,2));function X(q){let E=Z.length/3,O=q.extractPoints(Q),W=O.shape,H=O.holes;if(S6.isClockWise(W)===!1)W=W.reverse();for(let R=0,F=H.length;R<F;R++){let D=H[R];if(S6.isClockWise(D)===!0)H[R]=D.reverse()}let G=S6.triangulateShape(W,H);for(let R=0,F=H.length;R<F;R++){let D=H[R];W=W.concat(D)}for(let R=0,F=W.length;R<F;R++){let D=W[R];Z.push(D.x,D.y,0),K.push(0,0,1),U.push(D.x,D.y)}for(let R=0,F=G.length;R<F;R++){let D=G[R],_=D[0]+E,V=D[1]+E,z=D[2]+E;$.push(_,V,z),N+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return yY(Q,J)}static fromJSON(J,Q){let $=[];for(let Z=0,K=J.shapes.length;Z<K;Z++){let U=Q[J.shapes[Z]];$.push(U)}return new v9($,J.curveSegments)}}function yY(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,Z=J.length;$<Z;$++){let K=J[$];Q.shapes.push(K.uuid)}else Q.shapes.push(J.uuid);return Q}class f7 extends r8{constructor(J=1,Q=32,$=16,Z=0,K=Math.PI*2,U=0,Y=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:K,thetaStart:U,thetaLength:Y},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let N=Math.min(U+Y,Math.PI),X=0,q=[],E=new A,O=new A,W=[],H=[],G=[],R=[];for(let F=0;F<=$;F++){let D=[],_=F/$,V=0;if(F===0&&U===0)V=0.5/Q;else if(F===$&&N===Math.PI)V=-0.5/Q;for(let z=0;z<=Q;z++){let P=z/Q;E.x=-J*Math.cos(Z+P*K)*Math.sin(U+_*Y),E.y=J*Math.cos(U+_*Y),E.z=J*Math.sin(Z+P*K)*Math.sin(U+_*Y),H.push(E.x,E.y,E.z),O.copy(E).normalize(),G.push(O.x,O.y,O.z),R.push(P+V,1-_),D.push(X++)}q.push(D)}for(let F=0;F<$;F++)for(let D=0;D<Q;D++){let _=q[F][D+1],V=q[F][D],z=q[F+1][D],P=q[F+1][D+1];if(F!==0||U>0)W.push(_,V,P);if(F!==$-1||N<Math.PI)W.push(V,z,P)}this.setIndex(W),this.setAttribute("position",new H8(H,3)),this.setAttribute("normal",new H8(G,3)),this.setAttribute("uv",new H8(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new f7(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class K6 extends r8{constructor(J=1,Q=0.4,$=12,Z=48,K=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:K},$=Math.floor($),Z=Math.floor(Z);let U=[],Y=[],N=[],X=[],q=new A,E=new A,O=new A;for(let W=0;W<=$;W++)for(let H=0;H<=Z;H++){let G=H/Z*K,R=W/$*Math.PI*2;E.x=(J+Q*Math.cos(R))*Math.cos(G),E.y=(J+Q*Math.cos(R))*Math.sin(G),E.z=Q*Math.sin(R),Y.push(E.x,E.y,E.z),q.x=J*Math.cos(G),q.y=J*Math.sin(G),O.subVectors(E,q).normalize(),N.push(O.x,O.y,O.z),X.push(H/Z),X.push(W/$)}for(let W=1;W<=$;W++)for(let H=1;H<=Z;H++){let G=(Z+1)*W+H-1,R=(Z+1)*(W-1)+H-1,F=(Z+1)*(W-1)+H,D=(Z+1)*W+H;U.push(G,R,D),U.push(R,F,D)}this.setIndex(U),this.setAttribute("position",new H8(Y,3)),this.setAttribute("normal",new H8(N,3)),this.setAttribute("uv",new H8(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new K6(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class tJ extends r8{constructor(J=new uQ(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),Q=64,$=1,Z=8,K=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:Z,closed:K};let U=J.computeFrenetFrames(Q,K);this.tangents=U.tangents,this.normals=U.normals,this.binormals=U.binormals;let Y=new A,N=new A,X=new V0,q=new A,E=[],O=[],W=[],H=[];G(),this.setIndex(H),this.setAttribute("position",new H8(E,3)),this.setAttribute("normal",new H8(O,3)),this.setAttribute("uv",new H8(W,2));function G(){for(let _=0;_<Q;_++)R(_);R(K===!1?Q:0),D(),F()}function R(_){q=J.getPointAt(_/Q,q);let V=U.normals[_],z=U.binormals[_];for(let P=0;P<=Z;P++){let L=P/Z*Math.PI*2,I=Math.sin(L),y=-Math.cos(L);N.x=y*V.x+I*z.x,N.y=y*V.y+I*z.y,N.z=y*V.z+I*z.z,N.normalize(),O.push(N.x,N.y,N.z),Y.x=q.x+$*N.x,Y.y=q.y+$*N.y,Y.z=q.z+$*N.z,E.push(Y.x,Y.y,Y.z)}}function F(){for(let _=1;_<=Q;_++)for(let V=1;V<=Z;V++){let z=(Z+1)*(_-1)+(V-1),P=(Z+1)*_+(V-1),L=(Z+1)*_+V,I=(Z+1)*(_-1)+V;H.push(z,P,I),H.push(P,L,I)}}function D(){for(let _=0;_<=Q;_++)for(let V=0;V<=Z;V++)X.x=_/Q,X.y=V/Z,W.push(X.x,X.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new tJ(new OQ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class cQ extends t6{constructor(J){super();this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new F8(0),this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.fog=J.fog,this}}class d0 extends t6{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new F8(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new F8(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Z6,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class xZ extends t6{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class bZ extends t6{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function WQ(J,Q,$){if(!J||!$&&J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function vY(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class eJ{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let U;Q:{Z:if(!(J<Z)){for(let Y=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===Y)break;if(K=Z,Z=Q[++$],J<Z)break J}U=Q.length;break Q}if(!(J>=K)){let Y=Q[1];if(J<Y)$=2,K=Y;for(let N=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===N)break;if(Z=K,K=Q[--$-1],J>=K)break J}U=$,$=0;break Q}break $}while($<U){let Y=$+U>>>1;if(J<Q[Y])U=Y;else $=Y+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let U=0;U!==Z;++U)Q[U]=$[K+U];return Q}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class hZ extends eJ{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,U=J+1,Y=Z[K],N=Z[U];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,Y=2*Q-$;break;case 2402:K=Z.length-2,Y=Q+Z[K]-Z[K+1];break;default:K=J,Y=$}if(N===void 0)switch(this.getSettings_().endingEnd){case 2401:U=J,N=2*$-Q;break;case 2402:U=1,N=$+Z[1]-Z[0];break;default:U=J-1,N=Q}let X=($-Q)*0.5,q=this.valueSize;this._weightPrev=X/(Q-Y),this._weightNext=X/(N-$),this._offsetPrev=K*q,this._offsetNext=U*q}interpolate_(J,Q,$,Z){let K=this.resultBuffer,U=this.sampleValues,Y=this.valueSize,N=J*Y,X=N-Y,q=this._offsetPrev,E=this._offsetNext,O=this._weightPrev,W=this._weightNext,H=($-Q)/(Z-Q),G=H*H,R=G*H,F=-O*R+2*O*G-O*H,D=(1+O)*R+(-1.5-2*O)*G+(-0.5+O)*H+1,_=(-1-W)*R+(1.5+W)*G+0.5*H,V=W*R-W*G;for(let z=0;z!==Y;++z)K[z]=F*U[q+z]+D*U[X+z]+_*U[N+z]+V*U[E+z];return K}}class gZ extends eJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,U=this.sampleValues,Y=this.valueSize,N=J*Y,X=N-Y,q=($-Q)/(Z-Q),E=1-q;for(let O=0;O!==Y;++O)K[O]=U[X+O]*E+U[N+O]*q;return K}}class pZ extends eJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class U6{constructor(J,Q,$,Z){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=WQ(Q,this.TimeBufferType),this.values=WQ($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:WQ(J.times,Array),values:WQ(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new pZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new gZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new hZ(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return console.warn("THREE.KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,U=Z-1;while(K!==Z&&$[K]<J)++K;while(U!==-1&&$[U]>Q)--U;if(++U,K!==0||U!==Z){if(K>=U)U=Math.max(U,1),K=U-1;let Y=this.getValueSize();this.times=$.slice(K,U),this.values=this.values.slice(K*Y,U*Y)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let U=null;for(let Y=0;Y!==K;Y++){let N=$[Y];if(typeof N==="number"&&isNaN(N)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,Y,N),J=!1;break}if(U!==null&&U>N){console.error("THREE.KeyframeTrack: Out of order keys.",this,Y,N,U),J=!1;break}U=N}if(Z!==void 0){if(vY(Z))for(let Y=0,N=Z.length;Y!==N;++Y){let X=Z[Y];if(isNaN(X)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,Y,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,U=1;for(let Y=1;Y<K;++Y){let N=!1,X=J[Y],q=J[Y+1];if(X!==q&&(Y!==1||X!==J[0]))if(!Z){let E=Y*$,O=E-$,W=E+$;for(let H=0;H!==$;++H){let G=Q[E+H];if(G!==Q[O+H]||G!==Q[W+H]){N=!0;break}}}else N=!0;if(N){if(Y!==U){J[U]=J[Y];let E=Y*$,O=U*$;for(let W=0;W!==$;++W)Q[O+W]=Q[E+W]}++U}}if(K>0){J[U]=J[K];for(let Y=K*$,N=U*$,X=0;X!==$;++X)Q[N+X]=Q[Y+X];++U}if(U!==J.length)this.times=J.slice(0,U),this.values=Q.slice(0,U*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);return Z.createInterpolant=this.createInterpolant,Z}}U6.prototype.TimeBufferType=Float32Array;U6.prototype.ValueBufferType=Float32Array;U6.prototype.DefaultInterpolation=2301;class RJ extends U6{constructor(J,Q,$){super(J,Q,$)}}RJ.prototype.ValueTypeName="bool";RJ.prototype.ValueBufferType=Array;RJ.prototype.DefaultInterpolation=2300;RJ.prototype.InterpolantFactoryMethodLinear=void 0;RJ.prototype.InterpolantFactoryMethodSmooth=void 0;class mZ extends U6{}mZ.prototype.ValueTypeName="color";class uZ extends U6{}uZ.prototype.ValueTypeName="number";class dZ extends eJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,U=this.sampleValues,Y=this.valueSize,N=($-Q)/(Z-Q),X=J*Y;for(let q=X+Y;X!==q;X+=4)u9.slerpFlat(K,0,U,X-Y,U,X,N);return K}}class nQ extends U6{InterpolantFactoryMethodLinear(J){return new dZ(this.times,this.values,this.getValueSize(),J)}}nQ.prototype.ValueTypeName="quaternion";nQ.prototype.InterpolantFactoryMethodSmooth=void 0;class zJ extends U6{constructor(J,Q,$){super(J,Q,$)}}zJ.prototype.ValueTypeName="string";zJ.prototype.ValueBufferType=Array;zJ.prototype.DefaultInterpolation=2300;zJ.prototype.InterpolantFactoryMethodLinear=void 0;zJ.prototype.InterpolantFactoryMethodSmooth=void 0;class lZ extends U6{}lZ.prototype.ValueTypeName="vector";var f$={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};class cZ{constructor(J,Q,$){let Z=this,K=!1,U=0,Y=0,N=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this.itemStart=function(q){if(Y++,K===!1){if(Z.onStart!==void 0)Z.onStart(q,U,Y)}K=!0},this.itemEnd=function(q){if(U++,Z.onProgress!==void 0)Z.onProgress(q,U,Y);if(U===Y){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(q){if(Z.onError!==void 0)Z.onError(q)},this.resolveURL=function(q){if(N)return N(q);return q},this.setURLModifier=function(q){return N=q,this},this.addHandler=function(q,E){return X.push(q,E),this},this.removeHandler=function(q){let E=X.indexOf(q);if(E!==-1)X.splice(E,2);return this},this.getHandler=function(q){for(let E=0,O=X.length;E<O;E+=2){let W=X[E],H=X[E+1];if(W.global)W.lastIndex=0;if(W.test(q))return H}return null}}}var tU=new cZ;class x7{constructor(J){this.manager=J!==void 0?J:tU,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}x7.DEFAULT_MATERIAL_NAME="__DEFAULT";var A6={};class eU extends Error{constructor(J,Q){super(J);this.response=Q}}class nZ extends x7{constructor(J){super(J)}load(J,Q,$,Z){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let K=f$.get(J);if(K!==void 0)return this.manager.itemStart(J),setTimeout(()=>{if(Q)Q(K);this.manager.itemEnd(J)},0),K;if(A6[J]!==void 0){A6[J].push({onLoad:Q,onProgress:$,onError:Z});return}A6[J]=[],A6[J].push({onLoad:Q,onProgress:$,onError:Z});let U=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),Y=this.mimeType,N=this.responseType;fetch(U).then((X)=>{if(X.status===200||X.status===0){if(X.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream==="undefined"||X.body===void 0||X.body.getReader===void 0)return X;let q=A6[J],E=X.body.getReader(),O=X.headers.get("X-File-Size")||X.headers.get("Content-Length"),W=O?parseInt(O):0,H=W!==0,G=0,R=new ReadableStream({start(F){D();function D(){E.read().then(({done:_,value:V})=>{if(_)F.close();else{G+=V.byteLength;let z=new ProgressEvent("progress",{lengthComputable:H,loaded:G,total:W});for(let P=0,L=q.length;P<L;P++){let I=q[P];if(I.onProgress)I.onProgress(z)}F.enqueue(V),D()}},(_)=>{F.error(_)})}}});return new Response(R)}else throw new eU(`fetch for "${X.url}" responded with ${X.status}: ${X.statusText}`,X)}).then((X)=>{switch(N){case"arraybuffer":return X.arrayBuffer();case"blob":return X.blob();case"document":return X.text().then((q)=>{return new DOMParser().parseFromString(q,Y)});case"json":return X.json();default:if(Y===void 0)return X.text();else{let E=/charset="?([^;"\s]*)"?/i.exec(Y),O=E&&E[1]?E[1].toLowerCase():void 0,W=new TextDecoder(O);return X.arrayBuffer().then((H)=>W.decode(H))}}}).then((X)=>{f$.add(J,X);let q=A6[J];delete A6[J];for(let E=0,O=q.length;E<O;E++){let W=q[E];if(W.onLoad)W.onLoad(X)}}).catch((X)=>{let q=A6[J];if(q===void 0)throw this.manager.itemError(J),X;delete A6[J];for(let E=0,O=q.length;E<O;E++){let W=q[E];if(W.onError)W.onError(X)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}}class sQ extends x7{constructor(J){super(J)}load(J,Q,$,Z){let K=this,U=new TZ,Y=new nZ(this.manager);return Y.setResponseType("arraybuffer"),Y.setRequestHeader(this.requestHeader),Y.setPath(this.path),Y.setWithCredentials(K.withCredentials),Y.load(J,function(N){let X;try{X=K.parse(N)}catch(q){if(Z!==void 0)Z(q);else{console.error(q);return}}if(X.image!==void 0)U.image=X.image;else if(X.data!==void 0)U.image.width=X.width,U.image.height=X.height,U.image.data=X.data;if(U.wrapS=X.wrapS!==void 0?X.wrapS:1001,U.wrapT=X.wrapT!==void 0?X.wrapT:1001,U.magFilter=X.magFilter!==void 0?X.magFilter:1006,U.minFilter=X.minFilter!==void 0?X.minFilter:1006,U.anisotropy=X.anisotropy!==void 0?X.anisotropy:1,X.colorSpace!==void 0)U.colorSpace=X.colorSpace;if(X.flipY!==void 0)U.flipY=X.flipY;if(X.format!==void 0)U.format=X.format;if(X.type!==void 0)U.type=X.type;if(X.mipmaps!==void 0)U.mipmaps=X.mipmaps,U.minFilter=1008;if(X.mipmapCount===1)U.minFilter=1006;if(X.generateMipmaps!==void 0)U.generateMipmaps=X.generateMipmaps;if(U.needsUpdate=!0,Q)Q(U,X)},$,Z),U}}class J7 extends l8{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new F8(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class Q7 extends J7{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(l8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new F8(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var S$=new I8,gK=new A,pK=new A;class iQ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V0(512,512),this.map=null,this.mapPass=null,this.matrix=new I8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new y7,this._frameExtents=new V0(1,1),this._viewportCount=1,this._viewports=[new B8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,$=this.matrix;gK.setFromMatrixPosition(J.matrixWorld),Q.position.copy(gK),pK.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(pK),Q.updateMatrixWorld(),S$.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(S$),$.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),$.multiply(S$)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class J1 extends iQ{constructor(){super(new Y9(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(J){let Q=this.camera,$=qJ*2*J.angle*this.focus,Z=this.mapSize.width/this.mapSize.height,K=J.distance||Q.far;if($!==Q.fov||Z!==Q.aspect||K!==Q.far)Q.fov=$,Q.aspect=Z,Q.far=K,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class V6 extends J7{constructor(J,Q,$=0,Z=Math.PI/3,K=0,U=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(l8.DEFAULT_UP),this.updateMatrix(),this.target=new l8,this.distance=$,this.angle=Z,this.penumbra=K,this.decay=U,this.map=null,this.shadow=new J1}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var mK=new I8,F7=new A,j$=new A;class Q1 extends iQ{constructor(){super(new Y9(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new V0(4,2),this._viewportCount=6,this._viewports=[new B8(2,1,1,1),new B8(0,1,1,1),new B8(3,1,1,1),new B8(1,1,1,1),new B8(3,0,1,1),new B8(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(J,Q=0){let $=this.camera,Z=this.matrix,K=J.distance||$.far;if(K!==$.far)$.far=K,$.updateProjectionMatrix();F7.setFromMatrixPosition(J.matrixWorld),$.position.copy(F7),j$.copy($.position),j$.add(this._cubeDirections[Q]),$.up.copy(this._cubeUps[Q]),$.lookAt(j$),$.updateMatrixWorld(),Z.makeTranslation(-F7.x,-F7.y,-F7.z),mK.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mK)}}class f6 extends J7{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new Q1}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class oQ extends fQ{constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,U=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=U,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,U){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,U=$+J,Y=Z+Q,N=Z-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=X*this.view.offsetX,U=K+X*this.view.width,Y-=q*this.view.offsetY,N=Y-q*this.view.height}this.projectionMatrix.makeOrthographic(K,U,Y,N,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class $1 extends iQ{constructor(){super(new oQ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class JJ extends J7{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(l8.DEFAULT_UP),this.updateMatrix(),this.target=new l8,this.shadow=new $1}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class sZ extends Y9{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}var iZ="\\[\\]\\.:\\/",fY=new RegExp("["+iZ+"]","g"),oZ="[^"+iZ+"]",xY="[^"+iZ.replace("\\.","")+"]",bY=/((?:WC+[\/:])*)/.source.replace("WC",oZ),hY=/(WCOD+)?/.source.replace("WCOD",xY),gY=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oZ),pY=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oZ),mY=new RegExp("^"+bY+hY+gY+pY+"$"),uY=["material","materials","bones","map"];class Z1{constructor(J,Q,$){let Z=$||L8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class L8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||L8.parseTrackName(Q),this.node=L8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new L8(J,Q,$);else return new L8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(fY,"")}static parseTrackName(J){let Q=mY.exec(J);if(Q===null)throw new Error("PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(uY.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let U=0;U<K.length;U++){let Y=K[U];if(Y.name===Q||Y.uuid===Q)return Y;let N=$(Y.children);if(N)return N}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=L8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if($){let X=Q.objectIndex;switch($){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let q=0;q<J.length;q++)if(J[q].name===X){X=q;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let U=J[Z];if(U===void 0){let X=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+X+"."+Z+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let N=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}N=this.BindingType.ArrayElement,this.resolvedProperty=U,this.propertyIndex=K}else if(U.fromArray!==void 0&&U.toArray!==void 0)N=this.BindingType.HasFromToArray,this.resolvedProperty=U;else if(Array.isArray(U))N=this.BindingType.EntireArray,this.resolvedProperty=U;else this.propertyName=Z;this.getValue=this.GetterByBindingType[N],this.setValue=this.SetterByBindingTypeAndVersioning[N][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}L8.Composite=Z1;L8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};L8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};L8.prototype.GetterByBindingType=[L8.prototype._getValue_direct,L8.prototype._getValue_array,L8.prototype._getValue_arrayElement,L8.prototype._getValue_toArray];L8.prototype.SetterByBindingTypeAndVersioning=[[L8.prototype._setValue_direct,L8.prototype._setValue_direct_setNeedsUpdate,L8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[L8.prototype._setValue_array,L8.prototype._setValue_array_setNeedsUpdate,L8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[L8.prototype._setValue_arrayElement,L8.prototype._setValue_arrayElement_setNeedsUpdate,L8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[L8.prototype._setValue_fromArray,L8.prototype._setValue_fromArray_setNeedsUpdate,L8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var GO=new Float32Array(1);class b7{constructor(J=1,Q=0,$=0){return this.radius=J,this.phi=Q,this.theta=$,this}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=N8(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(N8(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class aQ extends y6{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function aZ(J,Q,$,Z){let K=dY(Z);switch($){case 1021:return J*Q;case 1024:return J*Q;case 1025:return J*Q*2;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function dY(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));if(typeof window!=="undefined")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="172";function P1(){let J=null,Q=!1,$=null,Z=null;function K(U,Y){$(U,Y),Z=J.requestAnimationFrame(K)}return{start:function(){if(Q===!0)return;if($===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){J.cancelAnimationFrame(Z),Q=!1},setAnimationLoop:function(U){$=U},setContext:function(U){J=U}}}function aY(J){let Q=new WeakMap;function $(N,X){let{array:q,usage:E}=N,O=q.byteLength,W=J.createBuffer();J.bindBuffer(X,W),J.bufferData(X,q,E),N.onUploadCallback();let H;if(q instanceof Float32Array)H=J.FLOAT;else if(q instanceof Uint16Array)if(N.isFloat16BufferAttribute)H=J.HALF_FLOAT;else H=J.UNSIGNED_SHORT;else if(q instanceof Int16Array)H=J.SHORT;else if(q instanceof Uint32Array)H=J.UNSIGNED_INT;else if(q instanceof Int32Array)H=J.INT;else if(q instanceof Int8Array)H=J.BYTE;else if(q instanceof Uint8Array)H=J.UNSIGNED_BYTE;else if(q instanceof Uint8ClampedArray)H=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+q);return{buffer:W,type:H,bytesPerElement:q.BYTES_PER_ELEMENT,version:N.version,size:O}}function Z(N,X,q){let{array:E,updateRanges:O}=X;if(J.bindBuffer(q,N),O.length===0)J.bufferSubData(q,0,E);else{O.sort((H,G)=>H.start-G.start);let W=0;for(let H=1;H<O.length;H++){let G=O[W],R=O[H];if(R.start<=G.start+G.count+1)G.count=Math.max(G.count,R.start+R.count-G.start);else++W,O[W]=R}O.length=W+1;for(let H=0,G=O.length;H<G;H++){let R=O[H];J.bufferSubData(q,R.start*E.BYTES_PER_ELEMENT,E,R.start,R.count)}X.clearUpdateRanges()}X.onUploadCallback()}function K(N){if(N.isInterleavedBufferAttribute)N=N.data;return Q.get(N)}function U(N){if(N.isInterleavedBufferAttribute)N=N.data;let X=Q.get(N);if(X)J.deleteBuffer(X.buffer),Q.delete(N)}function Y(N,X){if(N.isInterleavedBufferAttribute)N=N.data;if(N.isGLBufferAttribute){let E=Q.get(N);if(!E||E.version<N.version)Q.set(N,{buffer:N.buffer,type:N.type,bytesPerElement:N.elementSize,version:N.version});return}let q=Q.get(N);if(q===void 0)Q.set(N,$(N,X));else if(q.version<N.version){if(q.size!==N.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(q.buffer,N,X),q.version=N.version}}return{get:K,remove:U,update:Y}}var rY=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tY=`#ifdef USE_ALPHAHASH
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
#endif`,eY=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,JN=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,QN=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$N=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ZN=`#ifdef USE_AOMAP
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
#endif`,KN=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,UN=`#ifdef USE_BATCHING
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
#endif`,YN=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,NN=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qN=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,XN=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,EN=`#ifdef USE_IRIDESCENCE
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
#endif`,WN=`#ifdef USE_BUMPMAP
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
#endif`,ON=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,FN=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,HN=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,DN=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,VN=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,GN=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,RN=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zN=`#if defined( USE_COLOR_ALPHA )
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
#endif`,MN=`#define PI 3.141592653589793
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
} // validated`,kN=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_N=`vec3 transformedNormal = objectNormal;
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
#endif`,IN=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,LN=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,BN=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,CN=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,PN="gl_FragColor = linearToOutputTexel( gl_FragColor );",AN=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wN=`#ifdef USE_ENVMAP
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
#endif`,TN=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,SN=`#ifdef USE_ENVMAP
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
#endif`,jN=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yN=`#ifdef USE_ENVMAP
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
#endif`,vN=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fN=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xN=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bN=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hN=`#ifdef USE_GRADIENTMAP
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
}`,gN=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pN=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uN=`uniform bool receiveShadow;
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
#endif`,dN=`#ifdef USE_ENVMAP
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
#endif`,lN=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nN=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iN=`PhysicalMaterial material;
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
#endif`,oN=`struct PhysicalMaterial {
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
}`,aN=`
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
#endif`,rN=`#if defined( RE_IndirectDiffuse )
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
#endif`,tN=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eN=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jq=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qq=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$q=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zq=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kq=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uq=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yq=`#if defined( USE_POINTS_UV )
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
#endif`,Nq=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qq=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xq=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eq=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wq=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Oq=`#ifdef USE_MORPHTARGETS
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
#endif`,Fq=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hq=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dq=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vq=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gq=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rq=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zq=`#ifdef USE_NORMALMAP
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
#endif`,Mq=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kq=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_q=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iq=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lq=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bq=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cq=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pq=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Aq=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wq=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tq=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sq=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jq=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yq=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vq=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fq=`float getShadowMask() {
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
}`,xq=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bq=`#ifdef USE_SKINNING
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
#endif`,hq=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gq=`#ifdef USE_SKINNING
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
#endif`,pq=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mq=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uq=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dq=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lq=`#ifdef USE_TRANSMISSION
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
#endif`,cq=`#ifdef USE_TRANSMISSION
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
#endif`,nq=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sq=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iq=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oq=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,aq=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rq=`uniform sampler2D t2D;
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
}`,tq=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eq=`#ifdef ENVMAP_TYPE_CUBE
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
}`,JX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QX=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$X=`#include <common>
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
}`,ZX=`#if DEPTH_PACKING == 3200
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
}`,KX=`#define DISTANCE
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
}`,UX=`#define DISTANCE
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
}`,YX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,NX=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qX=`uniform float scale;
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
}`,XX=`uniform vec3 diffuse;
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
}`,EX=`#include <common>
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
}`,WX=`uniform vec3 diffuse;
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
}`,OX=`#define LAMBERT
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
}`,FX=`#define LAMBERT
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
}`,HX=`#define MATCAP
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
}`,DX=`#define MATCAP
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
}`,VX=`#define NORMAL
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
}`,GX=`#define NORMAL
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
}`,RX=`#define PHONG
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
}`,zX=`#define PHONG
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
}`,MX=`#define STANDARD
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
}`,kX=`#define STANDARD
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
}`,_X=`#define TOON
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
}`,IX=`#define TOON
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
}`,LX=`uniform float size;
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
}`,BX=`uniform vec3 diffuse;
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
}`,CX=`#include <common>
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
}`,PX=`uniform vec3 color;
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
}`,AX=`uniform float rotation;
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
}`,wX=`uniform vec3 diffuse;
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
}`,X8={alphahash_fragment:rY,alphahash_pars_fragment:tY,alphamap_fragment:eY,alphamap_pars_fragment:JN,alphatest_fragment:QN,alphatest_pars_fragment:$N,aomap_fragment:ZN,aomap_pars_fragment:KN,batching_pars_vertex:UN,batching_vertex:YN,begin_vertex:NN,beginnormal_vertex:qN,bsdfs:XN,iridescence_fragment:EN,bumpmap_pars_fragment:WN,clipping_planes_fragment:ON,clipping_planes_pars_fragment:FN,clipping_planes_pars_vertex:HN,clipping_planes_vertex:DN,color_fragment:VN,color_pars_fragment:GN,color_pars_vertex:RN,color_vertex:zN,common:MN,cube_uv_reflection_fragment:kN,defaultnormal_vertex:_N,displacementmap_pars_vertex:IN,displacementmap_vertex:LN,emissivemap_fragment:BN,emissivemap_pars_fragment:CN,colorspace_fragment:PN,colorspace_pars_fragment:AN,envmap_fragment:wN,envmap_common_pars_fragment:TN,envmap_pars_fragment:SN,envmap_pars_vertex:jN,envmap_physical_pars_fragment:dN,envmap_vertex:yN,fog_vertex:vN,fog_pars_vertex:fN,fog_fragment:xN,fog_pars_fragment:bN,gradientmap_pars_fragment:hN,lightmap_pars_fragment:gN,lights_lambert_fragment:pN,lights_lambert_pars_fragment:mN,lights_pars_begin:uN,lights_toon_fragment:lN,lights_toon_pars_fragment:cN,lights_phong_fragment:nN,lights_phong_pars_fragment:sN,lights_physical_fragment:iN,lights_physical_pars_fragment:oN,lights_fragment_begin:aN,lights_fragment_maps:rN,lights_fragment_end:tN,logdepthbuf_fragment:eN,logdepthbuf_pars_fragment:Jq,logdepthbuf_pars_vertex:Qq,logdepthbuf_vertex:$q,map_fragment:Zq,map_pars_fragment:Kq,map_particle_fragment:Uq,map_particle_pars_fragment:Yq,metalnessmap_fragment:Nq,metalnessmap_pars_fragment:qq,morphinstance_vertex:Xq,morphcolor_vertex:Eq,morphnormal_vertex:Wq,morphtarget_pars_vertex:Oq,morphtarget_vertex:Fq,normal_fragment_begin:Hq,normal_fragment_maps:Dq,normal_pars_fragment:Vq,normal_pars_vertex:Gq,normal_vertex:Rq,normalmap_pars_fragment:zq,clearcoat_normal_fragment_begin:Mq,clearcoat_normal_fragment_maps:kq,clearcoat_pars_fragment:_q,iridescence_pars_fragment:Iq,opaque_fragment:Lq,packing:Bq,premultiplied_alpha_fragment:Cq,project_vertex:Pq,dithering_fragment:Aq,dithering_pars_fragment:wq,roughnessmap_fragment:Tq,roughnessmap_pars_fragment:Sq,shadowmap_pars_fragment:jq,shadowmap_pars_vertex:yq,shadowmap_vertex:vq,shadowmask_pars_fragment:fq,skinbase_vertex:xq,skinning_pars_vertex:bq,skinning_vertex:hq,skinnormal_vertex:gq,specularmap_fragment:pq,specularmap_pars_fragment:mq,tonemapping_fragment:uq,tonemapping_pars_fragment:dq,transmission_fragment:lq,transmission_pars_fragment:cq,uv_pars_fragment:nq,uv_pars_vertex:sq,uv_vertex:iq,worldpos_vertex:oq,background_vert:aq,background_frag:rq,backgroundCube_vert:tq,backgroundCube_frag:eq,cube_vert:JX,cube_frag:QX,depth_vert:$X,depth_frag:ZX,distanceRGBA_vert:KX,distanceRGBA_frag:UX,equirect_vert:YX,equirect_frag:NX,linedashed_vert:qX,linedashed_frag:XX,meshbasic_vert:EX,meshbasic_frag:WX,meshlambert_vert:OX,meshlambert_frag:FX,meshmatcap_vert:HX,meshmatcap_frag:DX,meshnormal_vert:VX,meshnormal_frag:GX,meshphong_vert:RX,meshphong_frag:zX,meshphysical_vert:MX,meshphysical_frag:kX,meshtoon_vert:_X,meshtoon_frag:IX,points_vert:LX,points_frag:BX,shadow_vert:CX,shadow_frag:PX,sprite_vert:AX,sprite_frag:wX},S0={common:{diffuse:{value:new F8(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y8},alphaMap:{value:null},alphaMapTransform:{value:new Y8},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y8}},envmap:{envMap:{value:null},envMapRotation:{value:new Y8},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y8}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y8}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y8},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y8},normalScale:{value:new V0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y8},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y8}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y8}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y8}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new F8(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new F8(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y8},alphaTest:{value:0},uvTransform:{value:new Y8}},sprite:{diffuse:{value:new F8(16777215)},opacity:{value:1},center:{value:new V0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y8},alphaMap:{value:null},alphaMapTransform:{value:new Y8},alphaTest:{value:0}}},G6={basic:{uniforms:L9([S0.common,S0.specularmap,S0.envmap,S0.aomap,S0.lightmap,S0.fog]),vertexShader:X8.meshbasic_vert,fragmentShader:X8.meshbasic_frag},lambert:{uniforms:L9([S0.common,S0.specularmap,S0.envmap,S0.aomap,S0.lightmap,S0.emissivemap,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.fog,S0.lights,{emissive:{value:new F8(0)}}]),vertexShader:X8.meshlambert_vert,fragmentShader:X8.meshlambert_frag},phong:{uniforms:L9([S0.common,S0.specularmap,S0.envmap,S0.aomap,S0.lightmap,S0.emissivemap,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.fog,S0.lights,{emissive:{value:new F8(0)},specular:{value:new F8(1118481)},shininess:{value:30}}]),vertexShader:X8.meshphong_vert,fragmentShader:X8.meshphong_frag},standard:{uniforms:L9([S0.common,S0.envmap,S0.aomap,S0.lightmap,S0.emissivemap,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.roughnessmap,S0.metalnessmap,S0.fog,S0.lights,{emissive:{value:new F8(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X8.meshphysical_vert,fragmentShader:X8.meshphysical_frag},toon:{uniforms:L9([S0.common,S0.aomap,S0.lightmap,S0.emissivemap,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.gradientmap,S0.fog,S0.lights,{emissive:{value:new F8(0)}}]),vertexShader:X8.meshtoon_vert,fragmentShader:X8.meshtoon_frag},matcap:{uniforms:L9([S0.common,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.fog,{matcap:{value:null}}]),vertexShader:X8.meshmatcap_vert,fragmentShader:X8.meshmatcap_frag},points:{uniforms:L9([S0.points,S0.fog]),vertexShader:X8.points_vert,fragmentShader:X8.points_frag},dashed:{uniforms:L9([S0.common,S0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X8.linedashed_vert,fragmentShader:X8.linedashed_frag},depth:{uniforms:L9([S0.common,S0.displacementmap]),vertexShader:X8.depth_vert,fragmentShader:X8.depth_frag},normal:{uniforms:L9([S0.common,S0.bumpmap,S0.normalmap,S0.displacementmap,{opacity:{value:1}}]),vertexShader:X8.meshnormal_vert,fragmentShader:X8.meshnormal_frag},sprite:{uniforms:L9([S0.sprite,S0.fog]),vertexShader:X8.sprite_vert,fragmentShader:X8.sprite_frag},background:{uniforms:{uvTransform:{value:new Y8},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X8.background_vert,fragmentShader:X8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y8}},vertexShader:X8.backgroundCube_vert,fragmentShader:X8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X8.cube_vert,fragmentShader:X8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X8.equirect_vert,fragmentShader:X8.equirect_frag},distanceRGBA:{uniforms:L9([S0.common,S0.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:X8.distanceRGBA_vert,fragmentShader:X8.distanceRGBA_frag},shadow:{uniforms:L9([S0.lights,S0.fog,{color:{value:new F8(0)},opacity:{value:1}}]),vertexShader:X8.shadow_vert,fragmentShader:X8.shadow_frag}};G6.physical={uniforms:L9([G6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y8},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y8},clearcoatNormalScale:{value:new V0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y8},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y8},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y8},sheen:{value:0},sheenColor:{value:new F8(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y8},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y8},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y8},transmissionSamplerSize:{value:new V0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y8},attenuationDistance:{value:0},attenuationColor:{value:new F8(0)},specularColor:{value:new F8(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y8},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y8},anisotropyVector:{value:new V0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y8}}]),vertexShader:X8.meshphysical_vert,fragmentShader:X8.meshphysical_frag};var rQ={r:0,b:0,g:0},MJ=new Z6,TX=new I8;function SX(J,Q,$,Z,K,U,Y){let N=new F8(0),X=U===!0?0:1,q,E,O=null,W=0,H=null;function G(V){let z=V.isScene===!0?V.background:null;if(z&&z.isTexture)z=(V.backgroundBlurriness>0?$:Q).get(z);return z}function R(V){let z=!1,P=G(V);if(P===null)D(N,X);else if(P&&P.isColor)D(P,1),z=!0;let L=J.xr.getEnvironmentBlendMode();if(L==="additive")Z.buffers.color.setClear(0,0,0,1,Y);else if(L==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,Y);if(J.autoClear||z)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function F(V,z){let P=G(z);if(P&&(P.isCubeTexture||P.mapping===L7)){if(E===void 0)E=new S(new i(1,1,1),new H6({name:"BackgroundCubeMaterial",uniforms:VJ(G6.backgroundCube.uniforms),vertexShader:G6.backgroundCube.vertexShader,fragmentShader:G6.backgroundCube.fragmentShader,side:T9,depthTest:!1,depthWrite:!1,fog:!1})),E.geometry.deleteAttribute("normal"),E.geometry.deleteAttribute("uv"),E.onBeforeRender=function(L,I,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(E.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(E);if(MJ.copy(z.backgroundRotation),MJ.x*=-1,MJ.y*=-1,MJ.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1)MJ.y*=-1,MJ.z*=-1;if(E.material.uniforms.envMap.value=P,E.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,E.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,E.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,E.material.uniforms.backgroundRotation.value.setFromMatrix4(TX.makeRotationFromEuler(MJ)),E.material.toneMapped=D8.getTransfer(P.colorSpace)!==y8,O!==P||W!==P.version||H!==J.toneMapping)E.material.needsUpdate=!0,O=P,W=P.version,H=J.toneMapping;E.layers.enableAll(),V.unshift(E,E.geometry,E.material,0,0,null)}else if(P&&P.isTexture){if(q===void 0)q=new S(new R8(2,2),new H6({name:"BackgroundMaterial",uniforms:VJ(G6.background.uniforms),vertexShader:G6.background.vertexShader,fragmentShader:G6.background.fragmentShader,side:a6,depthTest:!1,depthWrite:!1,fog:!1})),q.geometry.deleteAttribute("normal"),Object.defineProperty(q.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(q);if(q.material.uniforms.t2D.value=P,q.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,q.material.toneMapped=D8.getTransfer(P.colorSpace)!==y8,P.matrixAutoUpdate===!0)P.updateMatrix();if(q.material.uniforms.uvTransform.value.copy(P.matrix),O!==P||W!==P.version||H!==J.toneMapping)q.material.needsUpdate=!0,O=P,W=P.version,H=J.toneMapping;q.layers.enableAll(),V.unshift(q,q.geometry,q.material,0,0,null)}}function D(V,z){V.getRGB(rQ,PZ(J)),Z.buffers.color.setClear(rQ.r,rQ.g,rQ.b,z,Y)}function _(){if(E!==void 0)E.geometry.dispose(),E.material.dispose();if(q!==void 0)q.geometry.dispose(),q.material.dispose()}return{getClearColor:function(){return N},setClearColor:function(V,z=1){N.set(V),X=z,D(N,X)},getClearAlpha:function(){return X},setClearAlpha:function(V){X=V,D(N,X)},render:R,addToRenderList:F,dispose:_}}function jX(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=W(null),U=K,Y=!1;function N(k,T,x,f,p){let d=!1,c=O(f,x,T);if(U!==c)U=c,q(U.object);if(d=H(k,f,x,p),d)G(k,f,x,p);if(p!==null)Q.update(p,J.ELEMENT_ARRAY_BUFFER);if(d||Y){if(Y=!1,z(k,T,x,f),p!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(p).buffer)}}function X(){return J.createVertexArray()}function q(k){return J.bindVertexArray(k)}function E(k){return J.deleteVertexArray(k)}function O(k,T,x){let f=x.wireframe===!0,p=Z[k.id];if(p===void 0)p={},Z[k.id]=p;let d=p[T.id];if(d===void 0)d={},p[T.id]=d;let c=d[f];if(c===void 0)c=W(X()),d[f]=c;return c}function W(k){let T=[],x=[],f=[];for(let p=0;p<$;p++)T[p]=0,x[p]=0,f[p]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:x,attributeDivisors:f,object:k,attributes:{},index:null}}function H(k,T,x,f){let p=U.attributes,d=T.attributes,c=0,t=x.getAttributes();for(let l in t)if(t[l].location>=0){let $0=p[l],Z0=d[l];if(Z0===void 0){if(l==="instanceMatrix"&&k.instanceMatrix)Z0=k.instanceMatrix;if(l==="instanceColor"&&k.instanceColor)Z0=k.instanceColor}if($0===void 0)return!0;if($0.attribute!==Z0)return!0;if(Z0&&$0.data!==Z0.data)return!0;c++}if(U.attributesNum!==c)return!0;if(U.index!==f)return!0;return!1}function G(k,T,x,f){let p={},d=T.attributes,c=0,t=x.getAttributes();for(let l in t)if(t[l].location>=0){let $0=d[l];if($0===void 0){if(l==="instanceMatrix"&&k.instanceMatrix)$0=k.instanceMatrix;if(l==="instanceColor"&&k.instanceColor)$0=k.instanceColor}let Z0={};if(Z0.attribute=$0,$0&&$0.data)Z0.data=$0.data;p[l]=Z0,c++}U.attributes=p,U.attributesNum=c,U.index=f}function R(){let k=U.newAttributes;for(let T=0,x=k.length;T<x;T++)k[T]=0}function F(k){D(k,0)}function D(k,T){let{newAttributes:x,enabledAttributes:f,attributeDivisors:p}=U;if(x[k]=1,f[k]===0)J.enableVertexAttribArray(k),f[k]=1;if(p[k]!==T)J.vertexAttribDivisor(k,T),p[k]=T}function _(){let{newAttributes:k,enabledAttributes:T}=U;for(let x=0,f=T.length;x<f;x++)if(T[x]!==k[x])J.disableVertexAttribArray(x),T[x]=0}function V(k,T,x,f,p,d,c){if(c===!0)J.vertexAttribIPointer(k,T,x,p,d);else J.vertexAttribPointer(k,T,x,f,p,d)}function z(k,T,x,f){R();let p=f.attributes,d=x.getAttributes(),c=T.defaultAttributeValues;for(let t in d){let l=d[t];if(l.location>=0){let r=p[t];if(r===void 0){if(t==="instanceMatrix"&&k.instanceMatrix)r=k.instanceMatrix;if(t==="instanceColor"&&k.instanceColor)r=k.instanceColor}if(r!==void 0){let{normalized:$0,itemSize:Z0}=r,R0=Q.get(r);if(R0===void 0)continue;let{buffer:o,type:X0,bytesPerElement:k0}=R0,H0=X0===J.INT||X0===J.UNSIGNED_INT||r.gpuType===m$;if(r.isInterleavedBufferAttribute){let N0=r.data,z0=N0.stride,c0=r.offset;if(N0.isInstancedInterleavedBuffer){for(let b0=0;b0<l.locationSize;b0++)D(l.location+b0,N0.meshPerAttribute);if(k.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=N0.meshPerAttribute*N0.count}else for(let b0=0;b0<l.locationSize;b0++)F(l.location+b0);J.bindBuffer(J.ARRAY_BUFFER,o);for(let b0=0;b0<l.locationSize;b0++)V(l.location+b0,Z0/l.locationSize,X0,$0,z0*k0,(c0+Z0/l.locationSize*b0)*k0,H0)}else{if(r.isInstancedBufferAttribute){for(let N0=0;N0<l.locationSize;N0++)D(l.location+N0,r.meshPerAttribute);if(k.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=r.meshPerAttribute*r.count}else for(let N0=0;N0<l.locationSize;N0++)F(l.location+N0);J.bindBuffer(J.ARRAY_BUFFER,o);for(let N0=0;N0<l.locationSize;N0++)V(l.location+N0,Z0/l.locationSize,X0,$0,Z0*k0,Z0/l.locationSize*N0*k0,H0)}}else if(c!==void 0){let $0=c[t];if($0!==void 0)switch($0.length){case 2:J.vertexAttrib2fv(l.location,$0);break;case 3:J.vertexAttrib3fv(l.location,$0);break;case 4:J.vertexAttrib4fv(l.location,$0);break;default:J.vertexAttrib1fv(l.location,$0)}}}}_()}function P(){y();for(let k in Z){let T=Z[k];for(let x in T){let f=T[x];for(let p in f)E(f[p].object),delete f[p];delete T[x]}delete Z[k]}}function L(k){if(Z[k.id]===void 0)return;let T=Z[k.id];for(let x in T){let f=T[x];for(let p in f)E(f[p].object),delete f[p];delete T[x]}delete Z[k.id]}function I(k){for(let T in Z){let x=Z[T];if(x[k.id]===void 0)continue;let f=x[k.id];for(let p in f)E(f[p].object),delete f[p];delete x[k.id]}}function y(){if(M(),Y=!0,U===K)return;U=K,q(U.object)}function M(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:N,reset:y,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:L,releaseStatesOfProgram:I,initAttributes:R,enableAttribute:F,disableUnusedAttributes:_}}function yX(J,Q,$){let Z;function K(q){Z=q}function U(q,E){J.drawArrays(Z,q,E),$.update(E,Z,1)}function Y(q,E,O){if(O===0)return;J.drawArraysInstanced(Z,q,E,O),$.update(E,Z,O)}function N(q,E,O){if(O===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,q,0,E,0,O);let H=0;for(let G=0;G<O;G++)H+=E[G];$.update(H,Z,1)}function X(q,E,O,W){if(O===0)return;let H=Q.get("WEBGL_multi_draw");if(H===null)for(let G=0;G<q.length;G++)Y(q[G],E[G],W[G]);else{H.multiDrawArraysInstancedWEBGL(Z,q,0,E,0,W,0,O);let G=0;for(let R=0;R<O;R++)G+=E[R]*W[R];$.update(G,Z,1)}}this.setMode=K,this.render=U,this.renderInstances=Y,this.renderMultiDraw=N,this.renderMultiDrawInstances=X}function vX(J,Q,$,Z){let K;function U(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let I=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function Y(I){if(I!==O6&&Z.convert(I)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function N(I){let y=I===W6&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(I!==r6&&Z.convert(I)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==c9&&!y)return!1;return!0}function X(I){if(I==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";I="mediump"}if(I==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let q=$.precision!==void 0?$.precision:"highp",E=X(q);if(E!==q)console.warn("THREE.WebGLRenderer:",q,"not supported, using",E,"instead."),q=E;let O=$.logarithmicDepthBuffer===!0,W=$.reverseDepthBuffer===!0&&Q.has("EXT_clip_control"),H=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),G=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_TEXTURE_SIZE),F=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),D=J.getParameter(J.MAX_VERTEX_ATTRIBS),_=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),V=J.getParameter(J.MAX_VARYING_VECTORS),z=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),P=G>0,L=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:U,getMaxPrecision:X,textureFormatReadable:Y,textureTypeReadable:N,precision:q,logarithmicDepthBuffer:O,reverseDepthBuffer:W,maxTextures:H,maxVertexTextures:G,maxTextureSize:R,maxCubemapSize:F,maxAttributes:D,maxVertexUniforms:_,maxVaryings:V,maxFragmentUniforms:z,vertexTextures:P,maxSamples:L}}function fX(J){let Q=this,$=null,Z=0,K=!1,U=!1,Y=new $6,N=new Y8,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(O,W){let H=O.length!==0||W||Z!==0||K;return K=W,Z=O.length,H},this.beginShadows=function(){U=!0,E(null)},this.endShadows=function(){U=!1},this.setGlobalState=function(O,W){$=E(O,W,0)},this.setState=function(O,W,H){let{clippingPlanes:G,clipIntersection:R,clipShadows:F}=O,D=J.get(O);if(!K||G===null||G.length===0||U&&!F)if(U)E(null);else q();else{let _=U?0:Z,V=_*4,z=D.clippingState||null;X.value=z,z=E(G,W,V,H);for(let P=0;P!==V;++P)z[P]=$[P];D.clippingState=z,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=_}};function q(){if(X.value!==$)X.value=$,X.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function E(O,W,H,G){let R=O!==null?O.length:0,F=null;if(R!==0){if(F=X.value,G!==!0||F===null){let D=H+R*4,_=W.matrixWorldInverse;if(N.getNormalMatrix(_),F===null||F.length<D)F=new Float32Array(D);for(let V=0,z=H;V!==R;++V,z+=4)Y.copy(O[V]).applyMatrix4(_,N),Y.normal.toArray(F,z),F[z+3]=Y.constant}X.value=F,X.needsUpdate=!0}return Q.numPlanes=R,Q.numIntersection=0,F}}function xX(J){let Q=new WeakMap;function $(Y,N){if(N===cJ)Y.mapping=lJ;else if(N===_Q)Y.mapping=EJ;return Y}function Z(Y){if(Y&&Y.isTexture){let N=Y.mapping;if(N===cJ||N===_Q)if(Q.has(Y)){let X=Q.get(Y).texture;return $(X,Y.mapping)}else{let X=Y.image;if(X&&X.height>0){let q=new wZ(X.height);return q.fromEquirectangularTexture(J,Y),Q.set(Y,q),Y.addEventListener("dispose",K),$(q.texture,Y.mapping)}else return null}}return Y}function K(Y){let N=Y.target;N.removeEventListener("dispose",K);let X=Q.get(N);if(X!==void 0)Q.delete(N),X.dispose()}function U(){Q=new WeakMap}return{get:Z,dispose:U}}var Z7=4,K1=[0.125,0.215,0.35,0.446,0.526,0.582],IJ=20,rZ=new oQ,U1=new F8,tZ=null,eZ=0,JK=0,QK=!1,_J=(1+Math.sqrt(5))/2,$7=1/_J,Y1=[new A(-_J,$7,0),new A(_J,$7,0),new A(-$7,0,_J),new A($7,0,_J),new A(0,_J,-$7),new A(0,_J,$7),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class p7{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,$=0.1,Z=100){tZ=this._renderer.getRenderTarget(),eZ=this._renderer.getActiveCubeFace(),JK=this._renderer.getActiveMipmapLevel(),QK=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let K=this._allocateTargets();if(K.depthBuffer=!0,this._sceneToCubeUV(J,$,Z,K),Q>0)this._blur(K,0,0,Q);return this._applyPMREM(K),this._cleanup(K),K}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=X1(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=q1(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(tZ,eZ,JK),this._renderer.xr.enabled=QK,J.scissorTest=!1,tQ(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===lJ||J.mapping===EJ)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);tZ=this._renderer.getRenderTarget(),eZ=this._renderer.getActiveCubeFace(),JK=this._renderer.getActiveMipmapLevel(),QK=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:E6,minFilter:E6,generateMipmaps:!1,type:W6,format:O6,colorSpace:OJ,depthBuffer:!1},Z=N1(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=N1(J,Q,$);let{_lodMax:K}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bX(K)),this._blurMaterial=hX(K,J,Q)}return Z}_compileMaterial(J){let Q=new S(this._lodPlanes[0],J);this._renderer.compile(Q,rZ)}_sceneToCubeUV(J,Q,$,Z){let Y=new Y9(90,1,Q,$),N=[1,-1,1,1,1,1],X=[1,1,1,-1,-1,-1],q=this._renderer,E=q.autoClear,O=q.toneMapping;q.getClearColor(U1),q.toneMapping=j6,q.autoClear=!1;let W=new e6({name:"PMREM.Background",side:T9,depthWrite:!1,depthTest:!1}),H=new S(new i,W),G=!1,R=J.background;if(R){if(R.isColor)W.color.copy(R),J.background=null,G=!0}else W.color.copy(U1),G=!0;for(let F=0;F<6;F++){let D=F%3;if(D===0)Y.up.set(0,N[F],0),Y.lookAt(X[F],0,0);else if(D===1)Y.up.set(0,0,N[F]),Y.lookAt(0,X[F],0);else Y.up.set(0,N[F],0),Y.lookAt(0,0,X[F]);let _=this._cubeSize;if(tQ(Z,D*_,F>2?_:0,_,_),q.setRenderTarget(Z),G)q.render(H,Y);q.render(J,Y)}H.geometry.dispose(),H.material.dispose(),q.toneMapping=O,q.autoClear=E,J.background=R}_textureToCubeUV(J,Q){let $=this._renderer,Z=J.mapping===lJ||J.mapping===EJ;if(Z){if(this._cubemapMaterial===null)this._cubemapMaterial=X1();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=q1();let K=Z?this._cubemapMaterial:this._equirectMaterial,U=new S(this._lodPlanes[0],K),Y=K.uniforms;Y.envMap.value=J;let N=this._cubeSize;tQ(Q,0,0,3*N,2*N),$.setRenderTarget(Q),$.render(U,rZ)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let Z=this._lodPlanes.length;for(let K=1;K<Z;K++){let U=Math.sqrt(this._sigmas[K]*this._sigmas[K]-this._sigmas[K-1]*this._sigmas[K-1]),Y=Y1[(Z-K-1)%Y1.length];this._blur(J,K-1,K,U,Y)}Q.autoClear=$}_blur(J,Q,$,Z,K){let U=this._pingPongRenderTarget;this._halfBlur(J,U,Q,$,Z,"latitudinal",K),this._halfBlur(U,J,$,$,Z,"longitudinal",K)}_halfBlur(J,Q,$,Z,K,U,Y){let N=this._renderer,X=this._blurMaterial;if(U!=="latitudinal"&&U!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let q=3,E=new S(this._lodPlanes[Z],X),O=X.uniforms,W=this._sizeLods[$]-1,H=isFinite(K)?Math.PI/(2*W):2*Math.PI/(2*IJ-1),G=K/H,R=isFinite(K)?1+Math.floor(q*G):IJ;if(R>IJ)console.warn(`sigmaRadians, ${K}, is too large and will clip, as it requested ${R} samples when the maximum is set to ${IJ}`);let F=[],D=0;for(let L=0;L<IJ;++L){let I=L/G,y=Math.exp(-I*I/2);if(F.push(y),L===0)D+=y;else if(L<R)D+=2*y}for(let L=0;L<F.length;L++)F[L]=F[L]/D;if(O.envMap.value=J.texture,O.samples.value=R,O.weights.value=F,O.latitudinal.value=U==="latitudinal",Y)O.poleAxis.value=Y;let{_lodMax:_}=this;O.dTheta.value=H,O.mipInt.value=_-$;let V=this._sizeLods[Z],z=3*V*(Z>_-Z7?Z-_+Z7:0),P=4*(this._cubeSize-V);tQ(Q,z,P,3*V,2*V),N.setRenderTarget(Q),N.render(E,rZ)}}function bX(J){let Q=[],$=[],Z=[],K=J,U=J-Z7+1+K1.length;for(let Y=0;Y<U;Y++){let N=Math.pow(2,K);$.push(N);let X=1/N;if(Y>J-Z7)X=K1[Y-J+Z7-1];else if(Y===0)X=0;Z.push(X);let q=1/(N-2),E=-q,O=1+q,W=[E,E,O,E,O,O,E,E,O,O,E,O],H=6,G=6,R=3,F=2,D=1,_=new Float32Array(R*G*H),V=new Float32Array(F*G*H),z=new Float32Array(D*G*H);for(let L=0;L<H;L++){let I=L%3*2/3-1,y=L>2?0:-1,M=[I,y,0,I+0.6666666666666666,y,0,I+0.6666666666666666,y+1,0,I,y,0,I+0.6666666666666666,y+1,0,I,y+1,0];_.set(M,R*G*L),V.set(W,F*G*L);let k=[L,L,L,L,L,L];z.set(k,D*G*L)}let P=new r8;if(P.setAttribute("position",new y9(_,R)),P.setAttribute("uv",new y9(V,F)),P.setAttribute("faceIndex",new y9(z,D)),Q.push(P),K>Z7)K--}return{lodPlanes:Q,sizeLods:$,sigmas:Z}}function N1(J,Q,$){let Z=new v6(J,Q,$);return Z.texture.mapping=L7,Z.texture.name="PMREM.cubeUv",Z.scissorTest=!0,Z}function tQ(J,Q,$,Z,K){J.viewport.set(Q,$,Z,K),J.scissor.set(Q,$,Z,K)}function hX(J,Q,$){let Z=new Float32Array(IJ),K=new A(0,1,0);return new H6({name:"SphericalGaussianBlur",defines:{n:IJ,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Z},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:K}},vertexShader:KK(),fragmentShader:`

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
		`,blending:X6,depthTest:!1,depthWrite:!1})}function q1(){return new H6({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:KK(),fragmentShader:`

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
		`,blending:X6,depthTest:!1,depthWrite:!1})}function X1(){return new H6({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:KK(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:X6,depthTest:!1,depthWrite:!1})}function KK(){return`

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
	`}function gX(J){let Q=new WeakMap,$=null;function Z(N){if(N&&N.isTexture){let X=N.mapping,q=X===cJ||X===_Q,E=X===lJ||X===EJ;if(q||E){let O=Q.get(N),W=O!==void 0?O.texture.pmremVersion:0;if(N.isRenderTargetTexture&&N.pmremVersion!==W){if($===null)$=new p7(J);return O=q?$.fromEquirectangular(N,O):$.fromCubemap(N,O),O.texture.pmremVersion=N.pmremVersion,Q.set(N,O),O.texture}else if(O!==void 0)return O.texture;else{let H=N.image;if(q&&H&&H.height>0||E&&H&&K(H)){if($===null)$=new p7(J);return O=q?$.fromEquirectangular(N):$.fromCubemap(N),O.texture.pmremVersion=N.pmremVersion,Q.set(N,O),N.addEventListener("dispose",U),O.texture}else return null}}}return N}function K(N){let X=0,q=6;for(let E=0;E<q;E++)if(N[E]!==void 0)X++;return X===q}function U(N){let X=N.target;X.removeEventListener("dispose",U);let q=Q.get(X);if(q!==void 0)Q.delete(X),q.dispose()}function Y(){if(Q=new WeakMap,$!==null)$.dispose(),$=null}return{get:Z,dispose:Y}}function pX(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K;switch(Z){case"WEBGL_depth_texture":K=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":K=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":K=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":K=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:K=J.getExtension(Z)}return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)HJ("THREE.WebGLRenderer: "+Z+" extension not supported.");return K}}}function mX(J,Q,$,Z){let K={},U=new WeakMap;function Y(O){let W=O.target;if(W.index!==null)Q.remove(W.index);for(let G in W.attributes)Q.remove(W.attributes[G]);W.removeEventListener("dispose",Y),delete K[W.id];let H=U.get(W);if(H)Q.remove(H),U.delete(W);if(Z.releaseStatesOfGeometry(W),W.isInstancedBufferGeometry===!0)delete W._maxInstanceCount;$.memory.geometries--}function N(O,W){if(K[W.id]===!0)return W;return W.addEventListener("dispose",Y),K[W.id]=!0,$.memory.geometries++,W}function X(O){let W=O.attributes;for(let H in W)Q.update(W[H],J.ARRAY_BUFFER)}function q(O){let W=[],H=O.index,G=O.attributes.position,R=0;if(H!==null){let _=H.array;R=H.version;for(let V=0,z=_.length;V<z;V+=3){let P=_[V+0],L=_[V+1],I=_[V+2];W.push(P,L,L,I,I,P)}}else if(G!==void 0){let _=G.array;R=G.version;for(let V=0,z=_.length/3-1;V<z;V+=3){let P=V+0,L=V+1,I=V+2;W.push(P,L,L,I,I,P)}}else return;let F=new((IZ(W))?vQ:yQ)(W,1);F.version=R;let D=U.get(O);if(D)Q.remove(D);U.set(O,F)}function E(O){let W=U.get(O);if(W){let H=O.index;if(H!==null){if(W.version<H.version)q(O)}}else q(O);return U.get(O)}return{get:N,update:X,getWireframeAttribute:E}}function uX(J,Q,$){let Z;function K(W){Z=W}let U,Y;function N(W){U=W.type,Y=W.bytesPerElement}function X(W,H){J.drawElements(Z,H,U,W*Y),$.update(H,Z,1)}function q(W,H,G){if(G===0)return;J.drawElementsInstanced(Z,H,U,W*Y,G),$.update(H,Z,G)}function E(W,H,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,H,0,U,W,0,G);let F=0;for(let D=0;D<G;D++)F+=H[D];$.update(F,Z,1)}function O(W,H,G,R){if(G===0)return;let F=Q.get("WEBGL_multi_draw");if(F===null)for(let D=0;D<W.length;D++)q(W[D]/Y,H[D],R[D]);else{F.multiDrawElementsInstancedWEBGL(Z,H,0,U,W,0,R,0,G);let D=0;for(let _=0;_<G;_++)D+=H[_]*R[_];$.update(D,Z,1)}}this.setMode=K,this.setIndex=N,this.render=X,this.renderInstances=q,this.renderMultiDraw=E,this.renderMultiDrawInstances=O}function dX(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(U,Y,N){switch($.calls++,Y){case J.TRIANGLES:$.triangles+=N*(U/3);break;case J.LINES:$.lines+=N*(U/2);break;case J.LINE_STRIP:$.lines+=N*(U-1);break;case J.LINE_LOOP:$.lines+=N*U;break;case J.POINTS:$.points+=N*U;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",Y);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function lX(J,Q,$){let Z=new WeakMap,K=new B8;function U(Y,N,X){let q=Y.morphTargetInfluences,E=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,O=E!==void 0?E.length:0,W=Z.get(N);if(W===void 0||W.count!==O){let M=function(){I.dispose(),Z.delete(N),N.removeEventListener("dispose",M)};if(W!==void 0)W.texture.dispose();let H=N.morphAttributes.position!==void 0,G=N.morphAttributes.normal!==void 0,R=N.morphAttributes.color!==void 0,F=N.morphAttributes.position||[],D=N.morphAttributes.normal||[],_=N.morphAttributes.color||[],V=0;if(H===!0)V=1;if(G===!0)V=2;if(R===!0)V=3;let z=N.attributes.position.count*V,P=1;if(z>Q.maxTextureSize)P=Math.ceil(z/Q.maxTextureSize),z=Q.maxTextureSize;let L=new Float32Array(z*P*4*O),I=new SQ(L,z,P,O);I.type=c9,I.needsUpdate=!0;let y=V*4;for(let k=0;k<O;k++){let T=F[k],x=D[k],f=_[k],p=z*P*4*k;for(let d=0;d<T.count;d++){let c=d*y;if(H===!0)K.fromBufferAttribute(T,d),L[p+c+0]=K.x,L[p+c+1]=K.y,L[p+c+2]=K.z,L[p+c+3]=0;if(G===!0)K.fromBufferAttribute(x,d),L[p+c+4]=K.x,L[p+c+5]=K.y,L[p+c+6]=K.z,L[p+c+7]=0;if(R===!0)K.fromBufferAttribute(f,d),L[p+c+8]=K.x,L[p+c+9]=K.y,L[p+c+10]=K.z,L[p+c+11]=f.itemSize===4?K.w:1}}W={count:O,texture:I,size:new V0(z,P)},Z.set(N,W),N.addEventListener("dispose",M)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",Y.morphTexture,$);else{let H=0;for(let R=0;R<q.length;R++)H+=q[R];let G=N.morphTargetsRelative?1:1-H;X.getUniforms().setValue(J,"morphTargetBaseInfluence",G),X.getUniforms().setValue(J,"morphTargetInfluences",q)}X.getUniforms().setValue(J,"morphTargetsTexture",W.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",W.size)}return{update:U}}function cX(J,Q,$,Z){let K=new WeakMap;function U(X){let q=Z.render.frame,E=X.geometry,O=Q.get(X,E);if(K.get(O)!==q)Q.update(O),K.set(O,q);if(X.isInstancedMesh){if(X.hasEventListener("dispose",N)===!1)X.addEventListener("dispose",N);if(K.get(X)!==q){if($.update(X.instanceMatrix,J.ARRAY_BUFFER),X.instanceColor!==null)$.update(X.instanceColor,J.ARRAY_BUFFER);K.set(X,q)}}if(X.isSkinnedMesh){let W=X.skeleton;if(K.get(W)!==q)W.update(),K.set(W,q)}return O}function Y(){K=new WeakMap}function N(X){let q=X.target;if(q.removeEventListener("dispose",N),$.remove(q.instanceMatrix),q.instanceColor!==null)$.remove(q.instanceColor)}return{update:U,dispose:Y}}var A1=new H9,E1=new hQ(1,1),w1=new SQ,T1=new CZ,S1=new xQ,W1=[],O1=[],F1=new Float32Array(16),H1=new Float32Array(9),D1=new Float32Array(4);function K7(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,U=W1[K];if(U===void 0)U=new Float32Array(K),W1[K]=U;if(Q!==0){Z.toArray(U,0);for(let Y=1,N=0;Y!==Q;++Y)N+=$,J[Y].toArray(U,N)}return U}function t8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function e8(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function Q$(J,Q){let $=O1[Q];if($===void 0)$=new Int32Array(Q),O1[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function nX(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function sX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(t8($,Q))return;J.uniform2fv(this.addr,Q),e8($,Q)}}function iX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(t8($,Q))return;J.uniform3fv(this.addr,Q),e8($,Q)}}function oX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(t8($,Q))return;J.uniform4fv(this.addr,Q),e8($,Q)}}function aX(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(t8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),e8($,Q)}else{if(t8($,Z))return;D1.set(Z),J.uniformMatrix2fv(this.addr,!1,D1),e8($,Z)}}function rX(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(t8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),e8($,Q)}else{if(t8($,Z))return;H1.set(Z),J.uniformMatrix3fv(this.addr,!1,H1),e8($,Z)}}function tX(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(t8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),e8($,Q)}else{if(t8($,Z))return;F1.set(Z),J.uniformMatrix4fv(this.addr,!1,F1),e8($,Z)}}function eX(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function JE(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(t8($,Q))return;J.uniform2iv(this.addr,Q),e8($,Q)}}function QE(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(t8($,Q))return;J.uniform3iv(this.addr,Q),e8($,Q)}}function $E(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(t8($,Q))return;J.uniform4iv(this.addr,Q),e8($,Q)}}function ZE(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function KE(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(t8($,Q))return;J.uniform2uiv(this.addr,Q),e8($,Q)}}function UE(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(t8($,Q))return;J.uniform3uiv(this.addr,Q),e8($,Q)}}function YE(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(t8($,Q))return;J.uniform4uiv(this.addr,Q),e8($,Q)}}function NE(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let U;if(this.type===J.SAMPLER_2D_SHADOW)E1.compareFunction=MZ,U=E1;else U=A1;$.setTexture2D(Q||U,K)}function qE(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||T1,K)}function XE(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTextureCube(Q||S1,K)}function EE(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||w1,K)}function WE(J){switch(J){case 5126:return nX;case 35664:return sX;case 35665:return iX;case 35666:return oX;case 35674:return aX;case 35675:return rX;case 35676:return tX;case 5124:case 35670:return eX;case 35667:case 35671:return JE;case 35668:case 35672:return QE;case 35669:case 35673:return $E;case 5125:return ZE;case 36294:return KE;case 36295:return UE;case 36296:return YE;case 35678:case 36198:case 36298:case 36306:case 35682:return NE;case 35679:case 36299:case 36307:return qE;case 35680:case 36300:case 36308:case 36293:return XE;case 36289:case 36303:case 36311:case 36292:return EE}}function OE(J,Q){J.uniform1fv(this.addr,Q)}function FE(J,Q){let $=K7(Q,this.size,2);J.uniform2fv(this.addr,$)}function HE(J,Q){let $=K7(Q,this.size,3);J.uniform3fv(this.addr,$)}function DE(J,Q){let $=K7(Q,this.size,4);J.uniform4fv(this.addr,$)}function VE(J,Q){let $=K7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function GE(J,Q){let $=K7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function RE(J,Q){let $=K7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function zE(J,Q){J.uniform1iv(this.addr,Q)}function ME(J,Q){J.uniform2iv(this.addr,Q)}function kE(J,Q){J.uniform3iv(this.addr,Q)}function _E(J,Q){J.uniform4iv(this.addr,Q)}function IE(J,Q){J.uniform1uiv(this.addr,Q)}function LE(J,Q){J.uniform2uiv(this.addr,Q)}function BE(J,Q){J.uniform3uiv(this.addr,Q)}function CE(J,Q){J.uniform4uiv(this.addr,Q)}function PE(J,Q,$){let Z=this.cache,K=Q.length,U=Q$($,K);if(!t8(Z,U))J.uniform1iv(this.addr,U),e8(Z,U);for(let Y=0;Y!==K;++Y)$.setTexture2D(Q[Y]||A1,U[Y])}function AE(J,Q,$){let Z=this.cache,K=Q.length,U=Q$($,K);if(!t8(Z,U))J.uniform1iv(this.addr,U),e8(Z,U);for(let Y=0;Y!==K;++Y)$.setTexture3D(Q[Y]||T1,U[Y])}function wE(J,Q,$){let Z=this.cache,K=Q.length,U=Q$($,K);if(!t8(Z,U))J.uniform1iv(this.addr,U),e8(Z,U);for(let Y=0;Y!==K;++Y)$.setTextureCube(Q[Y]||S1,U[Y])}function TE(J,Q,$){let Z=this.cache,K=Q.length,U=Q$($,K);if(!t8(Z,U))J.uniform1iv(this.addr,U),e8(Z,U);for(let Y=0;Y!==K;++Y)$.setTexture2DArray(Q[Y]||w1,U[Y])}function SE(J){switch(J){case 5126:return OE;case 35664:return FE;case 35665:return HE;case 35666:return DE;case 35674:return VE;case 35675:return GE;case 35676:return RE;case 5124:case 35670:return zE;case 35667:case 35671:return ME;case 35668:case 35672:return kE;case 35669:case 35673:return _E;case 5125:return IE;case 36294:return LE;case 36295:return BE;case 36296:return CE;case 35678:case 36198:case 36298:case 36306:case 35682:return PE;case 35679:case 36299:case 36307:return AE;case 35680:case 36300:case 36308:case 36293:return wE;case 36289:case 36303:case 36311:case 36292:return TE}}class j1{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=WE(Q.type)}}class y1{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=SE(Q.type)}}class v1{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,U=Z.length;K!==U;++K){let Y=Z[K];Y.setValue(J,Q[Y.id],$)}}}var $K=/(\w+)(\])?(\[|\.)?/g;function V1(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function jE(J,Q,$){let Z=J.name,K=Z.length;$K.lastIndex=0;while(!0){let U=$K.exec(Z),Y=$K.lastIndex,N=U[1],X=U[2]==="]",q=U[3];if(X)N=N|0;if(q===void 0||q==="["&&Y+2===K){V1($,q===void 0?new j1(N,J,Q):new y1(N,J,Q));break}else{let O=$.map[N];if(O===void 0)O=new v1(N),V1($,O);$=O}}}class g7{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let Z=0;Z<$;++Z){let K=J.getActiveUniform(Q,Z),U=J.getUniformLocation(Q,K.name);jE(K,U,this)}}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,U=Q.length;K!==U;++K){let Y=Q[K],N=$[Y.id];if(N.needsUpdate!==!1)Y.setValue(J,N.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let U=J[Z];if(U.id in Q)$.push(U)}return $}}function G1(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var yE=37297,vE=0;function fE(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),U=Math.min(Q+6,$.length);for(let Y=K;Y<U;Y++){let N=Y+1;Z.push(`${N===Q?">":" "} ${N}: ${$[Y]}`)}return Z.join(`
`)}var R1=new Y8;function xE(J){D8._getMatrix(R1,D8.workingColorSpace,J);let Q=`mat3( ${R1.elements.map(($)=>$.toFixed(4))} )`;switch(D8.getTransfer(J)){case zZ:return[Q,"LinearTransferOETF"];case y8:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function z1(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),K=J.getShaderInfoLog(Q).trim();if(Z&&K==="")return"";let U=/ERROR: 0:(\d+)/.exec(K);if(U){let Y=parseInt(U[1]);return $.toUpperCase()+`

`+K+`

`+fE(J.getShaderSource(Q),Y)}else return K}function bE(J,Q){let $=xE(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}function hE(J,Q){let $;switch(Q){case HU:$="Linear";break;case DU:$="Reinhard";break;case VU:$="Cineon";break;case kQ:$="ACESFilmic";break;case RU:$="AgX";break;case zU:$="Neutral";break;case GU:$="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),$="Linear"}return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var eQ=new A;function gE(){D8.getLuminanceCoefficients(eQ);let J=eQ.x.toFixed(4),Q=eQ.y.toFixed(4),$=eQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function pE(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(h7).join(`
`)}function mE(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function uE(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let U=J.getActiveAttrib(Q,K),Y=U.name,N=1;if(U.type===J.FLOAT_MAT2)N=2;if(U.type===J.FLOAT_MAT3)N=3;if(U.type===J.FLOAT_MAT4)N=4;$[Y]={type:U.type,location:J.getAttribLocation(Q,Y),locationSize:N}}return $}function h7(J){return J!==""}function M1(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function k1(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var dE=/^[ \t]*#include +<([\w\d./]+)>/gm;function ZK(J){return J.replace(dE,cE)}var lE=new Map;function cE(J,Q){let $=X8[Q];if($===void 0){let Z=lE.get(Q);if(Z!==void 0)$=X8[Z],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,Z);else throw new Error("Can not resolve #include <"+Q+">")}return ZK($)}var nE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _1(J){return J.replace(nE,sE)}function sE(J,Q,$,Z){let K="";for(let U=parseInt(Q);U<parseInt($);U++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+U+" ]").replace(/UNROLLED_LOOP_INDEX/g,U);return K}function I1(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function iE(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===b$)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===FQ)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===q6)Q="SHADOWMAP_TYPE_VSM";return Q}function oE(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case lJ:case EJ:Q="ENVMAP_TYPE_CUBE";break;case L7:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function aE(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case EJ:Q="ENVMAP_MODE_REFRACTION";break}return Q}function rE(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case WU:Q="ENVMAP_BLENDING_MULTIPLY";break;case OU:Q="ENVMAP_BLENDING_MIX";break;case FU:Q="ENVMAP_BLENDING_ADD";break}return Q}function tE(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,Z=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:Z,maxMip:$}}function eE(J,Q,$,Z){let K=J.getContext(),U=$.defines,Y=$.vertexShader,N=$.fragmentShader,X=iE($),q=oE($),E=aE($),O=rE($),W=tE($),H=pE($),G=mE(U),R=K.createProgram(),F,D,_=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(F=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G].filter(h7).join(`
`),F.length>0)F+=`
`;if(D=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G].filter(h7).join(`
`),D.length>0)D+=`
`}else F=[I1($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+E:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(h7).join(`
`),D=[I1($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+q:"",$.envMap?"#define "+E:"",$.envMap?"#define "+O:"",W?"#define CUBEUV_TEXEL_WIDTH "+W.texelWidth:"",W?"#define CUBEUV_TEXEL_HEIGHT "+W.texelHeight:"",W?"#define CUBEUV_MAX_MIP "+W.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor||$.batchingColor?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==j6?"#define TONE_MAPPING":"",$.toneMapping!==j6?X8.tonemapping_pars_fragment:"",$.toneMapping!==j6?hE("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",X8.colorspace_pars_fragment,bE("linearToOutputTexel",$.outputColorSpace),gE(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(h7).join(`
`);if(Y=ZK(Y),Y=M1(Y,$),Y=k1(Y,$),N=ZK(N),N=M1(N,$),N=k1(N,$),Y=_1(Y),N=_1(N),$.isRawShaderMaterial!==!0)_=`#version 300 es
`,F=[H,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+F,D=["#define varying in",$.glslVersion===kZ?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===kZ?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let V=_+F+Y,z=_+D+N,P=G1(K,K.VERTEX_SHADER,V),L=G1(K,K.FRAGMENT_SHADER,z);if(K.attachShader(R,P),K.attachShader(R,L),$.index0AttributeName!==void 0)K.bindAttribLocation(R,0,$.index0AttributeName);else if($.morphTargets===!0)K.bindAttribLocation(R,0,"position");K.linkProgram(R);function I(T){if(J.debug.checkShaderErrors){let x=K.getProgramInfoLog(R).trim(),f=K.getShaderInfoLog(P).trim(),p=K.getShaderInfoLog(L).trim(),d=!0,c=!0;if(K.getProgramParameter(R,K.LINK_STATUS)===!1)if(d=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,R,P,L);else{let t=z1(K,P,"vertex"),l=z1(K,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(R,K.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+x+`
`+t+`
`+l)}else if(x!=="")console.warn("THREE.WebGLProgram: Program Info Log:",x);else if(f===""||p==="")c=!1;if(c)T.diagnostics={runnable:d,programLog:x,vertexShader:{log:f,prefix:F},fragmentShader:{log:p,prefix:D}}}K.deleteShader(P),K.deleteShader(L),y=new g7(K,R),M=uE(K,R)}let y;this.getUniforms=function(){if(y===void 0)I(this);return y};let M;this.getAttributes=function(){if(M===void 0)I(this);return M};let k=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(k===!1)k=K.getProgramParameter(R,yE);return k},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(R),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=vE++,this.cacheKey=Q,this.usedTimes=1,this.program=R,this.vertexShader=P,this.fragmentShader=L,this}var JW=0;class f1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:$}=J,Z=this._getShaderStage(Q),K=this._getShaderStage($),U=this._getShaderCacheForMaterial(J);if(U.has(Z)===!1)U.add(Z),Z.usedTimes++;if(U.has(K)===!1)U.add(K),K.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new x1(J),Q.set(J,$);return $}}class x1{constructor(J){this.id=JW++,this.code=J,this.usedTimes=0}}function QW(J,Q,$,Z,K,U,Y){let N=new jQ,X=new f1,q=new Set,E=[],O=K.logarithmicDepthBuffer,W=K.vertexTextures,H=K.precision,G={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(M){if(q.add(M),M===0)return"uv";return`uv${M}`}function F(M,k,T,x,f){let p=x.fog,d=f.geometry,c=M.isMeshStandardMaterial?x.environment:null,t=(M.isMeshStandardMaterial?$:Q).get(M.envMap||c),l=!!t&&t.mapping===L7?t.image.height:null,r=G[M.type];if(M.precision!==null){if(H=K.getMaxPrecision(M.precision),H!==M.precision)console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",H,"instead.")}let $0=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,Z0=$0!==void 0?$0.length:0,R0=0;if(d.morphAttributes.position!==void 0)R0=1;if(d.morphAttributes.normal!==void 0)R0=2;if(d.morphAttributes.color!==void 0)R0=3;let o,X0,k0,H0;if(r){let s0=G6[r];o=s0.vertexShader,X0=s0.fragmentShader}else o=M.vertexShader,X0=M.fragmentShader,X.update(M),k0=X.getVertexShaderID(M),H0=X.getFragmentShaderID(M);let N0=J.getRenderTarget(),z0=J.state.buffers.depth.getReversed(),c0=f.isInstancedMesh===!0,b0=f.isBatchedMesh===!0,J0=!!M.map,E0=!!M.matcap,w=!!t,L0=!!M.aoMap,W0=!!M.lightMap,I0=!!M.bumpMap,U0=!!M.normalMap,l0=!!M.displacementMap,G0=!!M.emissiveMap,y0=!!M.metalnessMap,v=!!M.roughnessMap,B=M.anisotropy>0,s=M.clearcoat>0,Y0=M.dispersion>0,q0=M.iridescence>0,e=M.sheen>0,n0=M.transmission>0,B0=B&&!!M.anisotropyMap,j0=s&&!!M.clearcoatMap,i0=s&&!!M.clearcoatNormalMap,F0=s&&!!M.clearcoatRoughnessMap,P0=q0&&!!M.iridescenceMap,Z8=q0&&!!M.iridescenceThicknessMap,m0=e&&!!M.sheenColorMap,v0=e&&!!M.sheenRoughnessMap,t0=!!M.specularMap,Q8=!!M.specularColorMap,z8=!!M.specularIntensityMap,g=n0&&!!M.transmissionMap,D0=n0&&!!M.thicknessMap,Q0=!!M.gradientMap,K0=!!M.alphaMap,A0=M.alphaTest>0,C0=!!M.alphaHash,e0=!!M.extensions,E8=j6;if(M.toneMapped){if(N0===null||N0.isXRRenderTarget===!0)E8=J.toneMapping}let T0={shaderID:r,shaderType:M.type,shaderName:M.name,vertexShader:o,fragmentShader:X0,defines:M.defines,customVertexShaderID:k0,customFragmentShaderID:H0,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:H,batching:b0,batchingColor:b0&&f._colorsTexture!==null,instancing:c0,instancingColor:c0&&f.instanceColor!==null,instancingMorph:c0&&f.morphTexture!==null,supportsVertexTextures:W,outputColorSpace:N0===null?J.outputColorSpace:N0.isXRRenderTarget===!0?N0.texture.colorSpace:OJ,alphaToCoverage:!!M.alphaToCoverage,map:J0,matcap:E0,envMap:w,envMapMode:w&&t.mapping,envMapCubeUVHeight:l,aoMap:L0,lightMap:W0,bumpMap:I0,normalMap:U0,displacementMap:W&&l0,emissiveMap:G0,normalMapObjectSpace:U0&&M.normalMapType===vU,normalMapTangentSpace:U0&&M.normalMapType===yU,metalnessMap:y0,roughnessMap:v,anisotropy:B,anisotropyMap:B0,clearcoat:s,clearcoatMap:j0,clearcoatNormalMap:i0,clearcoatRoughnessMap:F0,dispersion:Y0,iridescence:q0,iridescenceMap:P0,iridescenceThicknessMap:Z8,sheen:e,sheenColorMap:m0,sheenRoughnessMap:v0,specularMap:t0,specularColorMap:Q8,specularIntensityMap:z8,transmission:n0,transmissionMap:g,thicknessMap:D0,gradientMap:Q0,opaque:M.transparent===!1&&M.blending===_7&&M.alphaToCoverage===!1,alphaMap:K0,alphaTest:A0,alphaHash:C0,combine:M.combine,mapUv:J0&&R(M.map.channel),aoMapUv:L0&&R(M.aoMap.channel),lightMapUv:W0&&R(M.lightMap.channel),bumpMapUv:I0&&R(M.bumpMap.channel),normalMapUv:U0&&R(M.normalMap.channel),displacementMapUv:l0&&R(M.displacementMap.channel),emissiveMapUv:G0&&R(M.emissiveMap.channel),metalnessMapUv:y0&&R(M.metalnessMap.channel),roughnessMapUv:v&&R(M.roughnessMap.channel),anisotropyMapUv:B0&&R(M.anisotropyMap.channel),clearcoatMapUv:j0&&R(M.clearcoatMap.channel),clearcoatNormalMapUv:i0&&R(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F0&&R(M.clearcoatRoughnessMap.channel),iridescenceMapUv:P0&&R(M.iridescenceMap.channel),iridescenceThicknessMapUv:Z8&&R(M.iridescenceThicknessMap.channel),sheenColorMapUv:m0&&R(M.sheenColorMap.channel),sheenRoughnessMapUv:v0&&R(M.sheenRoughnessMap.channel),specularMapUv:t0&&R(M.specularMap.channel),specularColorMapUv:Q8&&R(M.specularColorMap.channel),specularIntensityMapUv:z8&&R(M.specularIntensityMap.channel),transmissionMapUv:g&&R(M.transmissionMap.channel),thicknessMapUv:D0&&R(M.thicknessMap.channel),alphaMapUv:K0&&R(M.alphaMap.channel),vertexTangents:!!d.attributes.tangent&&(U0||B),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!d.attributes.color&&d.attributes.color.itemSize===4,pointsUvs:f.isPoints===!0&&!!d.attributes.uv&&(J0||K0),fog:!!p,useFog:M.fog===!0,fogExp2:!!p&&p.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:O,reverseDepthBuffer:z0,skinning:f.isSkinnedMesh===!0,morphTargets:d.morphAttributes.position!==void 0,morphNormals:d.morphAttributes.normal!==void 0,morphColors:d.morphAttributes.color!==void 0,morphTargetsCount:Z0,morphTextureStride:R0,numDirLights:k.directional.length,numPointLights:k.point.length,numSpotLights:k.spot.length,numSpotLightMaps:k.spotLightMap.length,numRectAreaLights:k.rectArea.length,numHemiLights:k.hemi.length,numDirLightShadows:k.directionalShadowMap.length,numPointLightShadows:k.pointShadowMap.length,numSpotLightShadows:k.spotShadowMap.length,numSpotLightShadowsWithMaps:k.numSpotLightShadowsWithMaps,numLightProbes:k.numLightProbes,numClippingPlanes:Y.numPlanes,numClipIntersection:Y.numIntersection,dithering:M.dithering,shadowMapEnabled:J.shadowMap.enabled&&T.length>0,shadowMapType:J.shadowMap.type,toneMapping:E8,decodeVideoTexture:J0&&M.map.isVideoTexture===!0&&D8.getTransfer(M.map.colorSpace)===y8,decodeVideoTextureEmissive:G0&&M.emissiveMap.isVideoTexture===!0&&D8.getTransfer(M.emissiveMap.colorSpace)===y8,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===N9,flipSided:M.side===T9,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:e0&&M.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(e0&&M.extensions.multiDraw===!0||b0)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return T0.vertexUv1s=q.has(1),T0.vertexUv2s=q.has(2),T0.vertexUv3s=q.has(3),q.clear(),T0}function D(M){let k=[];if(M.shaderID)k.push(M.shaderID);else k.push(M.customVertexShaderID),k.push(M.customFragmentShaderID);if(M.defines!==void 0)for(let T in M.defines)k.push(T),k.push(M.defines[T]);if(M.isRawShaderMaterial===!1)_(k,M),V(k,M),k.push(J.outputColorSpace);return k.push(M.customProgramCacheKey),k.join()}function _(M,k){M.push(k.precision),M.push(k.outputColorSpace),M.push(k.envMapMode),M.push(k.envMapCubeUVHeight),M.push(k.mapUv),M.push(k.alphaMapUv),M.push(k.lightMapUv),M.push(k.aoMapUv),M.push(k.bumpMapUv),M.push(k.normalMapUv),M.push(k.displacementMapUv),M.push(k.emissiveMapUv),M.push(k.metalnessMapUv),M.push(k.roughnessMapUv),M.push(k.anisotropyMapUv),M.push(k.clearcoatMapUv),M.push(k.clearcoatNormalMapUv),M.push(k.clearcoatRoughnessMapUv),M.push(k.iridescenceMapUv),M.push(k.iridescenceThicknessMapUv),M.push(k.sheenColorMapUv),M.push(k.sheenRoughnessMapUv),M.push(k.specularMapUv),M.push(k.specularColorMapUv),M.push(k.specularIntensityMapUv),M.push(k.transmissionMapUv),M.push(k.thicknessMapUv),M.push(k.combine),M.push(k.fogExp2),M.push(k.sizeAttenuation),M.push(k.morphTargetsCount),M.push(k.morphAttributeCount),M.push(k.numDirLights),M.push(k.numPointLights),M.push(k.numSpotLights),M.push(k.numSpotLightMaps),M.push(k.numHemiLights),M.push(k.numRectAreaLights),M.push(k.numDirLightShadows),M.push(k.numPointLightShadows),M.push(k.numSpotLightShadows),M.push(k.numSpotLightShadowsWithMaps),M.push(k.numLightProbes),M.push(k.shadowMapType),M.push(k.toneMapping),M.push(k.numClippingPlanes),M.push(k.numClipIntersection),M.push(k.depthPacking)}function V(M,k){if(N.disableAll(),k.supportsVertexTextures)N.enable(0);if(k.instancing)N.enable(1);if(k.instancingColor)N.enable(2);if(k.instancingMorph)N.enable(3);if(k.matcap)N.enable(4);if(k.envMap)N.enable(5);if(k.normalMapObjectSpace)N.enable(6);if(k.normalMapTangentSpace)N.enable(7);if(k.clearcoat)N.enable(8);if(k.iridescence)N.enable(9);if(k.alphaTest)N.enable(10);if(k.vertexColors)N.enable(11);if(k.vertexAlphas)N.enable(12);if(k.vertexUv1s)N.enable(13);if(k.vertexUv2s)N.enable(14);if(k.vertexUv3s)N.enable(15);if(k.vertexTangents)N.enable(16);if(k.anisotropy)N.enable(17);if(k.alphaHash)N.enable(18);if(k.batching)N.enable(19);if(k.dispersion)N.enable(20);if(k.batchingColor)N.enable(21);if(M.push(N.mask),N.disableAll(),k.fog)N.enable(0);if(k.useFog)N.enable(1);if(k.flatShading)N.enable(2);if(k.logarithmicDepthBuffer)N.enable(3);if(k.reverseDepthBuffer)N.enable(4);if(k.skinning)N.enable(5);if(k.morphTargets)N.enable(6);if(k.morphNormals)N.enable(7);if(k.morphColors)N.enable(8);if(k.premultipliedAlpha)N.enable(9);if(k.shadowMapEnabled)N.enable(10);if(k.doubleSided)N.enable(11);if(k.flipSided)N.enable(12);if(k.useDepthPacking)N.enable(13);if(k.dithering)N.enable(14);if(k.transmission)N.enable(15);if(k.sheen)N.enable(16);if(k.opaque)N.enable(17);if(k.pointsUvs)N.enable(18);if(k.decodeVideoTexture)N.enable(19);if(k.decodeVideoTextureEmissive)N.enable(20);if(k.alphaToCoverage)N.enable(21);M.push(N.mask)}function z(M){let k=G[M.type],T;if(k){let x=G6[k];T=iU.clone(x.uniforms)}else T=M.uniforms;return T}function P(M,k){let T;for(let x=0,f=E.length;x<f;x++){let p=E[x];if(p.cacheKey===k){T=p,++T.usedTimes;break}}if(T===void 0)T=new eE(J,k,M,U),E.push(T);return T}function L(M){if(--M.usedTimes===0){let k=E.indexOf(M);E[k]=E[E.length-1],E.pop(),M.destroy()}}function I(M){X.remove(M)}function y(){X.dispose()}return{getParameters:F,getProgramCacheKey:D,getUniforms:z,acquireProgram:P,releaseProgram:L,releaseShaderCache:I,programs:E,dispose:y}}function $W(){let J=new WeakMap;function Q(Y){return J.has(Y)}function $(Y){let N=J.get(Y);if(N===void 0)N={},J.set(Y,N);return N}function Z(Y){J.delete(Y)}function K(Y,N,X){J.get(Y)[N]=X}function U(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:U}}function ZW(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function L1(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function B1(){let J=[],Q=0,$=[],Z=[],K=[];function U(){Q=0,$.length=0,Z.length=0,K.length=0}function Y(O,W,H,G,R,F){let D=J[Q];if(D===void 0)D={id:O.id,object:O,geometry:W,material:H,groupOrder:G,renderOrder:O.renderOrder,z:R,group:F},J[Q]=D;else D.id=O.id,D.object=O,D.geometry=W,D.material=H,D.groupOrder=G,D.renderOrder=O.renderOrder,D.z=R,D.group=F;return Q++,D}function N(O,W,H,G,R,F){let D=Y(O,W,H,G,R,F);if(H.transmission>0)Z.push(D);else if(H.transparent===!0)K.push(D);else $.push(D)}function X(O,W,H,G,R,F){let D=Y(O,W,H,G,R,F);if(H.transmission>0)Z.unshift(D);else if(H.transparent===!0)K.unshift(D);else $.unshift(D)}function q(O,W){if($.length>1)$.sort(O||ZW);if(Z.length>1)Z.sort(W||L1);if(K.length>1)K.sort(W||L1)}function E(){for(let O=Q,W=J.length;O<W;O++){let H=J[O];if(H.id===null)break;H.id=null,H.object=null,H.geometry=null,H.material=null,H.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:U,push:N,unshift:X,finish:E,sort:q}}function KW(){let J=new WeakMap;function Q(Z,K){let U=J.get(Z),Y;if(U===void 0)Y=new B1,J.set(Z,[Y]);else if(K>=U.length)Y=new B1,U.push(Y);else Y=U[K];return Y}function $(){J=new WeakMap}return{get:Q,dispose:$}}function UW(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={direction:new A,color:new F8};break;case"SpotLight":$={position:new A,direction:new A,color:new F8,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new A,color:new F8,distance:0,decay:0};break;case"HemisphereLight":$={direction:new A,skyColor:new F8,groundColor:new F8};break;case"RectAreaLight":$={color:new F8,position:new A,halfWidth:new A,halfHeight:new A};break}return J[Q.id]=$,$}}}function YW(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var NW=0;function qW(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function XW(J){let Q=new UW,$=YW(),Z={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let q=0;q<9;q++)Z.probe.push(new A);let K=new A,U=new I8,Y=new I8;function N(q){let E=0,O=0,W=0;for(let M=0;M<9;M++)Z.probe[M].set(0,0,0);let H=0,G=0,R=0,F=0,D=0,_=0,V=0,z=0,P=0,L=0,I=0;q.sort(qW);for(let M=0,k=q.length;M<k;M++){let T=q[M],x=T.color,f=T.intensity,p=T.distance,d=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)E+=x.r*f,O+=x.g*f,W+=x.b*f;else if(T.isLightProbe){for(let c=0;c<9;c++)Z.probe[c].addScaledVector(T.sh.coefficients[c],f);I++}else if(T.isDirectionalLight){let c=Q.get(T);if(c.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let t=T.shadow,l=$.get(T);l.shadowIntensity=t.intensity,l.shadowBias=t.bias,l.shadowNormalBias=t.normalBias,l.shadowRadius=t.radius,l.shadowMapSize=t.mapSize,Z.directionalShadow[H]=l,Z.directionalShadowMap[H]=d,Z.directionalShadowMatrix[H]=T.shadow.matrix,_++}Z.directional[H]=c,H++}else if(T.isSpotLight){let c=Q.get(T);c.position.setFromMatrixPosition(T.matrixWorld),c.color.copy(x).multiplyScalar(f),c.distance=p,c.coneCos=Math.cos(T.angle),c.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),c.decay=T.decay,Z.spot[R]=c;let t=T.shadow;if(T.map){if(Z.spotLightMap[P]=T.map,P++,t.updateMatrices(T),T.castShadow)L++}if(Z.spotLightMatrix[R]=t.matrix,T.castShadow){let l=$.get(T);l.shadowIntensity=t.intensity,l.shadowBias=t.bias,l.shadowNormalBias=t.normalBias,l.shadowRadius=t.radius,l.shadowMapSize=t.mapSize,Z.spotShadow[R]=l,Z.spotShadowMap[R]=d,z++}R++}else if(T.isRectAreaLight){let c=Q.get(T);c.color.copy(x).multiplyScalar(f),c.halfWidth.set(T.width*0.5,0,0),c.halfHeight.set(0,T.height*0.5,0),Z.rectArea[F]=c,F++}else if(T.isPointLight){let c=Q.get(T);if(c.color.copy(T.color).multiplyScalar(T.intensity),c.distance=T.distance,c.decay=T.decay,T.castShadow){let t=T.shadow,l=$.get(T);l.shadowIntensity=t.intensity,l.shadowBias=t.bias,l.shadowNormalBias=t.normalBias,l.shadowRadius=t.radius,l.shadowMapSize=t.mapSize,l.shadowCameraNear=t.camera.near,l.shadowCameraFar=t.camera.far,Z.pointShadow[G]=l,Z.pointShadowMap[G]=d,Z.pointShadowMatrix[G]=T.shadow.matrix,V++}Z.point[G]=c,G++}else if(T.isHemisphereLight){let c=Q.get(T);c.skyColor.copy(T.color).multiplyScalar(f),c.groundColor.copy(T.groundColor).multiplyScalar(f),Z.hemi[D]=c,D++}}if(F>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=S0.LTC_FLOAT_1,Z.rectAreaLTC2=S0.LTC_FLOAT_2;else Z.rectAreaLTC1=S0.LTC_HALF_1,Z.rectAreaLTC2=S0.LTC_HALF_2;Z.ambient[0]=E,Z.ambient[1]=O,Z.ambient[2]=W;let y=Z.hash;if(y.directionalLength!==H||y.pointLength!==G||y.spotLength!==R||y.rectAreaLength!==F||y.hemiLength!==D||y.numDirectionalShadows!==_||y.numPointShadows!==V||y.numSpotShadows!==z||y.numSpotMaps!==P||y.numLightProbes!==I)Z.directional.length=H,Z.spot.length=R,Z.rectArea.length=F,Z.point.length=G,Z.hemi.length=D,Z.directionalShadow.length=_,Z.directionalShadowMap.length=_,Z.pointShadow.length=V,Z.pointShadowMap.length=V,Z.spotShadow.length=z,Z.spotShadowMap.length=z,Z.directionalShadowMatrix.length=_,Z.pointShadowMatrix.length=V,Z.spotLightMatrix.length=z+P-L,Z.spotLightMap.length=P,Z.numSpotLightShadowsWithMaps=L,Z.numLightProbes=I,y.directionalLength=H,y.pointLength=G,y.spotLength=R,y.rectAreaLength=F,y.hemiLength=D,y.numDirectionalShadows=_,y.numPointShadows=V,y.numSpotShadows=z,y.numSpotMaps=P,y.numLightProbes=I,Z.version=NW++}function X(q,E){let O=0,W=0,H=0,G=0,R=0,F=E.matrixWorldInverse;for(let D=0,_=q.length;D<_;D++){let V=q[D];if(V.isDirectionalLight){let z=Z.directional[O];z.direction.setFromMatrixPosition(V.matrixWorld),K.setFromMatrixPosition(V.target.matrixWorld),z.direction.sub(K),z.direction.transformDirection(F),O++}else if(V.isSpotLight){let z=Z.spot[H];z.position.setFromMatrixPosition(V.matrixWorld),z.position.applyMatrix4(F),z.direction.setFromMatrixPosition(V.matrixWorld),K.setFromMatrixPosition(V.target.matrixWorld),z.direction.sub(K),z.direction.transformDirection(F),H++}else if(V.isRectAreaLight){let z=Z.rectArea[G];z.position.setFromMatrixPosition(V.matrixWorld),z.position.applyMatrix4(F),Y.identity(),U.copy(V.matrixWorld),U.premultiply(F),Y.extractRotation(U),z.halfWidth.set(V.width*0.5,0,0),z.halfHeight.set(0,V.height*0.5,0),z.halfWidth.applyMatrix4(Y),z.halfHeight.applyMatrix4(Y),G++}else if(V.isPointLight){let z=Z.point[W];z.position.setFromMatrixPosition(V.matrixWorld),z.position.applyMatrix4(F),W++}else if(V.isHemisphereLight){let z=Z.hemi[R];z.direction.setFromMatrixPosition(V.matrixWorld),z.direction.transformDirection(F),R++}}}return{setup:N,setupView:X,state:Z}}function C1(J){let Q=new XW(J),$=[],Z=[];function K(E){q.camera=E,$.length=0,Z.length=0}function U(E){$.push(E)}function Y(E){Z.push(E)}function N(){Q.setup($)}function X(E){Q.setupView($,E)}let q={lightsArray:$,shadowsArray:Z,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:K,state:q,setupLights:N,setupLightsView:X,pushLight:U,pushShadow:Y}}function EW(J){let Q=new WeakMap;function $(K,U=0){let Y=Q.get(K),N;if(Y===void 0)N=new C1(J),Q.set(K,[N]);else if(U>=Y.length)N=new C1(J),Y.push(N);else N=Y[U];return N}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var WW=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OW=`uniform sampler2D shadow_pass;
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
}`;function FW(J,Q,$){let Z=new y7,K=new V0,U=new V0,Y=new B8,N=new xZ({depthPacking:jU}),X=new bZ,q={},E=$.maxTextureSize,O={[a6]:T9,[T9]:a6,[N9]:N9},W=new H6({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V0},radius:{value:4}},vertexShader:WW,fragmentShader:OW}),H=W.clone();H.defines.HORIZONTAL_PASS=1;let G=new r8;G.setAttribute("position",new y9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new S(G,W),F=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=b$;let D=this.type;this.render=function(L,I,y){if(F.enabled===!1)return;if(F.autoUpdate===!1&&F.needsUpdate===!1)return;if(L.length===0)return;let M=J.getRenderTarget(),k=J.getActiveCubeFace(),T=J.getActiveMipmapLevel(),x=J.state;x.setBlending(X6),x.buffers.color.setClear(1,1,1,1),x.buffers.depth.setTest(!0),x.setScissorTest(!1);let f=D!==q6&&this.type===q6,p=D===q6&&this.type!==q6;for(let d=0,c=L.length;d<c;d++){let t=L[d],l=t.shadow;if(l===void 0){console.warn("THREE.WebGLShadowMap:",t,"has no shadow.");continue}if(l.autoUpdate===!1&&l.needsUpdate===!1)continue;K.copy(l.mapSize);let r=l.getFrameExtents();if(K.multiply(r),U.copy(l.mapSize),K.x>E||K.y>E){if(K.x>E)U.x=Math.floor(E/r.x),K.x=U.x*r.x,l.mapSize.x=U.x;if(K.y>E)U.y=Math.floor(E/r.y),K.y=U.y*r.y,l.mapSize.y=U.y}if(l.map===null||f===!0||p===!0){let Z0=this.type!==q6?{minFilter:nJ,magFilter:nJ}:{};if(l.map!==null)l.map.dispose();l.map=new v6(K.x,K.y,Z0),l.map.texture.name=t.name+".shadowMap",l.camera.updateProjectionMatrix()}J.setRenderTarget(l.map),J.clear();let $0=l.getViewportCount();for(let Z0=0;Z0<$0;Z0++){let R0=l.getViewport(Z0);Y.set(U.x*R0.x,U.y*R0.y,U.x*R0.z,U.y*R0.w),x.viewport(Y),l.updateMatrices(t,Z0),Z=l.getFrustum(),z(I,y,l.camera,t,this.type)}if(l.isPointLightShadow!==!0&&this.type===q6)_(l,y);l.needsUpdate=!1}D=this.type,F.needsUpdate=!1,J.setRenderTarget(M,k,T)};function _(L,I){let y=Q.update(R);if(W.defines.VSM_SAMPLES!==L.blurSamples)W.defines.VSM_SAMPLES=L.blurSamples,H.defines.VSM_SAMPLES=L.blurSamples,W.needsUpdate=!0,H.needsUpdate=!0;if(L.mapPass===null)L.mapPass=new v6(K.x,K.y);W.uniforms.shadow_pass.value=L.map.texture,W.uniforms.resolution.value=L.mapSize,W.uniforms.radius.value=L.radius,J.setRenderTarget(L.mapPass),J.clear(),J.renderBufferDirect(I,null,y,W,R,null),H.uniforms.shadow_pass.value=L.mapPass.texture,H.uniforms.resolution.value=L.mapSize,H.uniforms.radius.value=L.radius,J.setRenderTarget(L.map),J.clear(),J.renderBufferDirect(I,null,y,H,R,null)}function V(L,I,y,M){let k=null,T=y.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(T!==void 0)k=T;else if(k=y.isPointLight===!0?X:N,J.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let x=k.uuid,f=I.uuid,p=q[x];if(p===void 0)p={},q[x]=p;let d=p[f];if(d===void 0)d=k.clone(),p[f]=d,I.addEventListener("dispose",P);k=d}if(k.visible=I.visible,k.wireframe=I.wireframe,M===q6)k.side=I.shadowSide!==null?I.shadowSide:I.side;else k.side=I.shadowSide!==null?I.shadowSide:O[I.side];if(k.alphaMap=I.alphaMap,k.alphaTest=I.alphaTest,k.map=I.map,k.clipShadows=I.clipShadows,k.clippingPlanes=I.clippingPlanes,k.clipIntersection=I.clipIntersection,k.displacementMap=I.displacementMap,k.displacementScale=I.displacementScale,k.displacementBias=I.displacementBias,k.wireframeLinewidth=I.wireframeLinewidth,k.linewidth=I.linewidth,y.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let x=J.properties.get(k);x.light=y}return k}function z(L,I,y,M,k){if(L.visible===!1)return;if(L.layers.test(I.layers)&&(L.isMesh||L.isLine||L.isPoints)){if((L.castShadow||L.receiveShadow&&k===q6)&&(!L.frustumCulled||Z.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,L.matrixWorld);let f=Q.update(L),p=L.material;if(Array.isArray(p)){let d=f.groups;for(let c=0,t=d.length;c<t;c++){let l=d[c],r=p[l.materialIndex];if(r&&r.visible){let $0=V(L,r,M,k);L.onBeforeShadow(J,L,I,y,f,$0,l),J.renderBufferDirect(y,null,f,$0,L,l),L.onAfterShadow(J,L,I,y,f,$0,l)}}}else if(p.visible){let d=V(L,p,M,k);L.onBeforeShadow(J,L,I,y,f,d,null),J.renderBufferDirect(y,null,f,d,L,null),L.onAfterShadow(J,L,I,y,f,d,null)}}}let x=L.children;for(let f=0,p=x.length;f<p;f++)z(x[f],I,y,M,k)}function P(L){L.target.removeEventListener("dispose",P);for(let y in q){let M=q[y],k=L.target.uuid;if(k in M)M[k].dispose(),delete M[k]}}}var HW={[HQ]:DQ,[VQ]:zQ,[GQ]:MQ,[I7]:RQ,[DQ]:HQ,[zQ]:VQ,[MQ]:GQ,[RQ]:I7};function DW(J,Q){function $(){let g=!1,D0=new B8,Q0=null,K0=new B8(0,0,0,0);return{setMask:function(A0){if(Q0!==A0&&!g)J.colorMask(A0,A0,A0,A0),Q0=A0},setLocked:function(A0){g=A0},setClear:function(A0,C0,e0,E8,T0){if(T0===!0)A0*=E8,C0*=E8,e0*=E8;if(D0.set(A0,C0,e0,E8),K0.equals(D0)===!1)J.clearColor(A0,C0,e0,E8),K0.copy(D0)},reset:function(){g=!1,Q0=null,K0.set(-1,0,0,0)}}}function Z(){let g=!1,D0=!1,Q0=null,K0=null,A0=null;return{setReversed:function(C0){if(D0!==C0){let e0=Q.get("EXT_clip_control");if(D0)e0.clipControlEXT(e0.LOWER_LEFT_EXT,e0.ZERO_TO_ONE_EXT);else e0.clipControlEXT(e0.LOWER_LEFT_EXT,e0.NEGATIVE_ONE_TO_ONE_EXT);let E8=A0;A0=null,this.setClear(E8)}D0=C0},getReversed:function(){return D0},setTest:function(C0){if(C0)N0(J.DEPTH_TEST);else z0(J.DEPTH_TEST)},setMask:function(C0){if(Q0!==C0&&!g)J.depthMask(C0),Q0=C0},setFunc:function(C0){if(D0)C0=HW[C0];if(K0!==C0){switch(C0){case HQ:J.depthFunc(J.NEVER);break;case DQ:J.depthFunc(J.ALWAYS);break;case VQ:J.depthFunc(J.LESS);break;case I7:J.depthFunc(J.LEQUAL);break;case GQ:J.depthFunc(J.EQUAL);break;case RQ:J.depthFunc(J.GEQUAL);break;case zQ:J.depthFunc(J.GREATER);break;case MQ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}K0=C0}},setLocked:function(C0){g=C0},setClear:function(C0){if(A0!==C0){if(D0)C0=1-C0;J.clearDepth(C0),A0=C0}},reset:function(){g=!1,Q0=null,K0=null,A0=null,D0=!1}}}function K(){let g=!1,D0=null,Q0=null,K0=null,A0=null,C0=null,e0=null,E8=null,T0=null;return{setTest:function(s0){if(!g)if(s0)N0(J.STENCIL_TEST);else z0(J.STENCIL_TEST)},setMask:function(s0){if(D0!==s0&&!g)J.stencilMask(s0),D0=s0},setFunc:function(s0,p8,V8){if(Q0!==s0||K0!==p8||A0!==V8)J.stencilFunc(s0,p8,V8),Q0=s0,K0=p8,A0=V8},setOp:function(s0,p8,V8){if(C0!==s0||e0!==p8||E8!==V8)J.stencilOp(s0,p8,V8),C0=s0,e0=p8,E8=V8},setLocked:function(s0){g=s0},setClear:function(s0){if(T0!==s0)J.clearStencil(s0),T0=s0},reset:function(){g=!1,D0=null,Q0=null,K0=null,A0=null,C0=null,e0=null,E8=null,T0=null}}}let U=new $,Y=new Z,N=new K,X=new WeakMap,q=new WeakMap,E={},O={},W=new WeakMap,H=[],G=null,R=!1,F=null,D=null,_=null,V=null,z=null,P=null,L=null,I=new F8(0,0,0),y=0,M=!1,k=null,T=null,x=null,f=null,p=null,d=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),c=!1,t=0,l=J.getParameter(J.VERSION);if(l.indexOf("WebGL")!==-1)t=parseFloat(/^WebGL (\d)/.exec(l)[1]),c=t>=1;else if(l.indexOf("OpenGL ES")!==-1)t=parseFloat(/^OpenGL ES (\d)/.exec(l)[1]),c=t>=2;let r=null,$0={},Z0=J.getParameter(J.SCISSOR_BOX),R0=J.getParameter(J.VIEWPORT),o=new B8().fromArray(Z0),X0=new B8().fromArray(R0);function k0(g,D0,Q0,K0){let A0=new Uint8Array(4),C0=J.createTexture();J.bindTexture(g,C0),J.texParameteri(g,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(g,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let e0=0;e0<Q0;e0++)if(g===J.TEXTURE_3D||g===J.TEXTURE_2D_ARRAY)J.texImage3D(D0,0,J.RGBA,1,1,K0,0,J.RGBA,J.UNSIGNED_BYTE,A0);else J.texImage2D(D0+e0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,A0);return C0}let H0={};H0[J.TEXTURE_2D]=k0(J.TEXTURE_2D,J.TEXTURE_2D,1),H0[J.TEXTURE_CUBE_MAP]=k0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),H0[J.TEXTURE_2D_ARRAY]=k0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),H0[J.TEXTURE_3D]=k0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),U.setClear(0,0,0,1),Y.setClear(1),N.setClear(0),N0(J.DEPTH_TEST),Y.setFunc(I7),I0(!1),U0(x$),N0(J.CULL_FACE),L0(X6);function N0(g){if(E[g]!==!0)J.enable(g),E[g]=!0}function z0(g){if(E[g]!==!1)J.disable(g),E[g]=!1}function c0(g,D0){if(O[g]!==D0){if(J.bindFramebuffer(g,D0),O[g]=D0,g===J.DRAW_FRAMEBUFFER)O[J.FRAMEBUFFER]=D0;if(g===J.FRAMEBUFFER)O[J.DRAW_FRAMEBUFFER]=D0;return!0}return!1}function b0(g,D0){let Q0=H,K0=!1;if(g){if(Q0=W.get(D0),Q0===void 0)Q0=[],W.set(D0,Q0);let A0=g.textures;if(Q0.length!==A0.length||Q0[0]!==J.COLOR_ATTACHMENT0){for(let C0=0,e0=A0.length;C0<e0;C0++)Q0[C0]=J.COLOR_ATTACHMENT0+C0;Q0.length=A0.length,K0=!0}}else if(Q0[0]!==J.BACK)Q0[0]=J.BACK,K0=!0;if(K0)J.drawBuffers(Q0)}function J0(g){if(G!==g)return J.useProgram(g),G=g,!0;return!1}let E0={[dJ]:J.FUNC_ADD,[nK]:J.FUNC_SUBTRACT,[sK]:J.FUNC_REVERSE_SUBTRACT};E0[iK]=J.MIN,E0[oK]=J.MAX;let w={[aK]:J.ZERO,[rK]:J.ONE,[tK]:J.SRC_COLOR,[JU]:J.SRC_ALPHA,[YU]:J.SRC_ALPHA_SATURATE,[KU]:J.DST_COLOR,[$U]:J.DST_ALPHA,[eK]:J.ONE_MINUS_SRC_COLOR,[QU]:J.ONE_MINUS_SRC_ALPHA,[UU]:J.ONE_MINUS_DST_COLOR,[ZU]:J.ONE_MINUS_DST_ALPHA,[NU]:J.CONSTANT_COLOR,[qU]:J.ONE_MINUS_CONSTANT_COLOR,[XU]:J.CONSTANT_ALPHA,[EU]:J.ONE_MINUS_CONSTANT_ALPHA};function L0(g,D0,Q0,K0,A0,C0,e0,E8,T0,s0){if(g===X6){if(R===!0)z0(J.BLEND),R=!1;return}if(R===!1)N0(J.BLEND),R=!0;if(g!==cK){if(g!==F||s0!==M){if(D!==dJ||z!==dJ)J.blendEquation(J.FUNC_ADD),D=dJ,z=dJ;if(s0)switch(g){case _7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case h$:J.blendFunc(J.ONE,J.ONE);break;case g$:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case p$:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",g);break}else switch(g){case _7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case h$:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case g$:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case p$:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",g);break}_=null,V=null,P=null,L=null,I.set(0,0,0),y=0,F=g,M=s0}return}if(A0=A0||D0,C0=C0||Q0,e0=e0||K0,D0!==D||A0!==z)J.blendEquationSeparate(E0[D0],E0[A0]),D=D0,z=A0;if(Q0!==_||K0!==V||C0!==P||e0!==L)J.blendFuncSeparate(w[Q0],w[K0],w[C0],w[e0]),_=Q0,V=K0,P=C0,L=e0;if(E8.equals(I)===!1||T0!==y)J.blendColor(E8.r,E8.g,E8.b,T0),I.copy(E8),y=T0;F=g,M=!1}function W0(g,D0){g.side===N9?z0(J.CULL_FACE):N0(J.CULL_FACE);let Q0=g.side===T9;if(D0)Q0=!Q0;I0(Q0),g.blending===_7&&g.transparent===!1?L0(X6):L0(g.blending,g.blendEquation,g.blendSrc,g.blendDst,g.blendEquationAlpha,g.blendSrcAlpha,g.blendDstAlpha,g.blendColor,g.blendAlpha,g.premultipliedAlpha),Y.setFunc(g.depthFunc),Y.setTest(g.depthTest),Y.setMask(g.depthWrite),U.setMask(g.colorWrite);let K0=g.stencilWrite;if(N.setTest(K0),K0)N.setMask(g.stencilWriteMask),N.setFunc(g.stencilFunc,g.stencilRef,g.stencilFuncMask),N.setOp(g.stencilFail,g.stencilZFail,g.stencilZPass);G0(g.polygonOffset,g.polygonOffsetFactor,g.polygonOffsetUnits),g.alphaToCoverage===!0?N0(J.SAMPLE_ALPHA_TO_COVERAGE):z0(J.SAMPLE_ALPHA_TO_COVERAGE)}function I0(g){if(k!==g){if(g)J.frontFace(J.CW);else J.frontFace(J.CCW);k=g}}function U0(g){if(g!==dK){if(N0(J.CULL_FACE),g!==T)if(g===x$)J.cullFace(J.BACK);else if(g===lK)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else z0(J.CULL_FACE);T=g}function l0(g){if(g!==x){if(c)J.lineWidth(g);x=g}}function G0(g,D0,Q0){if(g){if(N0(J.POLYGON_OFFSET_FILL),f!==D0||p!==Q0)J.polygonOffset(D0,Q0),f=D0,p=Q0}else z0(J.POLYGON_OFFSET_FILL)}function y0(g){if(g)N0(J.SCISSOR_TEST);else z0(J.SCISSOR_TEST)}function v(g){if(g===void 0)g=J.TEXTURE0+d-1;if(r!==g)J.activeTexture(g),r=g}function B(g,D0,Q0){if(Q0===void 0)if(r===null)Q0=J.TEXTURE0+d-1;else Q0=r;let K0=$0[Q0];if(K0===void 0)K0={type:void 0,texture:void 0},$0[Q0]=K0;if(K0.type!==g||K0.texture!==D0){if(r!==Q0)J.activeTexture(Q0),r=Q0;J.bindTexture(g,D0||H0[g]),K0.type=g,K0.texture=D0}}function s(){let g=$0[r];if(g!==void 0&&g.type!==void 0)J.bindTexture(g.type,null),g.type=void 0,g.texture=void 0}function Y0(){try{J.compressedTexImage2D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function q0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function e(){try{J.texSubImage2D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function n0(){try{J.texSubImage3D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function B0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function j0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function i0(){try{J.texStorage2D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function F0(){try{J.texStorage3D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function P0(){try{J.texImage2D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function Z8(){try{J.texImage3D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function m0(g){if(o.equals(g)===!1)J.scissor(g.x,g.y,g.z,g.w),o.copy(g)}function v0(g){if(X0.equals(g)===!1)J.viewport(g.x,g.y,g.z,g.w),X0.copy(g)}function t0(g,D0){let Q0=q.get(D0);if(Q0===void 0)Q0=new WeakMap,q.set(D0,Q0);let K0=Q0.get(g);if(K0===void 0)K0=J.getUniformBlockIndex(D0,g.name),Q0.set(g,K0)}function Q8(g,D0){let K0=q.get(D0).get(g);if(X.get(D0)!==K0)J.uniformBlockBinding(D0,K0,g.__bindingPointIndex),X.set(D0,K0)}function z8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),Y.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),E={},r=null,$0={},O={},W=new WeakMap,H=[],G=null,R=!1,F=null,D=null,_=null,V=null,z=null,P=null,L=null,I=new F8(0,0,0),y=0,M=!1,k=null,T=null,x=null,f=null,p=null,o.set(0,0,J.canvas.width,J.canvas.height),X0.set(0,0,J.canvas.width,J.canvas.height),U.reset(),Y.reset(),N.reset()}return{buffers:{color:U,depth:Y,stencil:N},enable:N0,disable:z0,bindFramebuffer:c0,drawBuffers:b0,useProgram:J0,setBlending:L0,setMaterial:W0,setFlipSided:I0,setCullFace:U0,setLineWidth:l0,setPolygonOffset:G0,setScissorTest:y0,activeTexture:v,bindTexture:B,unbindTexture:s,compressedTexImage2D:Y0,compressedTexImage3D:q0,texImage2D:P0,texImage3D:Z8,updateUBOMapping:t0,uniformBlockBinding:Q8,texStorage2D:i0,texStorage3D:F0,texSubImage2D:e,texSubImage3D:n0,compressedTexSubImage2D:B0,compressedTexSubImage3D:j0,scissor:m0,viewport:v0,reset:z8}}function VW(J,Q,$,Z,K,U,Y){let N=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),q=new V0,E=new WeakMap,O,W=new WeakMap,H=!1;try{H=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(v){}function G(v,B){return H?new OffscreenCanvas(v,B):R7("canvas")}function R(v,B,s){let Y0=1,q0=y0(v);if(q0.width>s||q0.height>s)Y0=s/Math.max(q0.width,q0.height);if(Y0<1)if(typeof HTMLImageElement!=="undefined"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&v instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&v instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&v instanceof VideoFrame){let e=Math.floor(Y0*q0.width),n0=Math.floor(Y0*q0.height);if(O===void 0)O=G(e,n0);let B0=B?G(e,n0):O;return B0.width=e,B0.height=n0,B0.getContext("2d").drawImage(v,0,0,e,n0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q0.width+"x"+q0.height+") to ("+e+"x"+n0+")."),B0}else{if("data"in v)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q0.width+"x"+q0.height+").");return v}return v}function F(v){return v.generateMipmaps}function D(v){J.generateMipmap(v)}function _(v){if(v.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(v.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function V(v,B,s,Y0,q0=!1){if(v!==null){if(J[v]!==void 0)return J[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let e=B;if(B===J.RED){if(s===J.FLOAT)e=J.R32F;if(s===J.HALF_FLOAT)e=J.R16F;if(s===J.UNSIGNED_BYTE)e=J.R8}if(B===J.RED_INTEGER){if(s===J.UNSIGNED_BYTE)e=J.R8UI;if(s===J.UNSIGNED_SHORT)e=J.R16UI;if(s===J.UNSIGNED_INT)e=J.R32UI;if(s===J.BYTE)e=J.R8I;if(s===J.SHORT)e=J.R16I;if(s===J.INT)e=J.R32I}if(B===J.RG){if(s===J.FLOAT)e=J.RG32F;if(s===J.HALF_FLOAT)e=J.RG16F;if(s===J.UNSIGNED_BYTE)e=J.RG8}if(B===J.RG_INTEGER){if(s===J.UNSIGNED_BYTE)e=J.RG8UI;if(s===J.UNSIGNED_SHORT)e=J.RG16UI;if(s===J.UNSIGNED_INT)e=J.RG32UI;if(s===J.BYTE)e=J.RG8I;if(s===J.SHORT)e=J.RG16I;if(s===J.INT)e=J.RG32I}if(B===J.RGB_INTEGER){if(s===J.UNSIGNED_BYTE)e=J.RGB8UI;if(s===J.UNSIGNED_SHORT)e=J.RGB16UI;if(s===J.UNSIGNED_INT)e=J.RGB32UI;if(s===J.BYTE)e=J.RGB8I;if(s===J.SHORT)e=J.RGB16I;if(s===J.INT)e=J.RGB32I}if(B===J.RGBA_INTEGER){if(s===J.UNSIGNED_BYTE)e=J.RGBA8UI;if(s===J.UNSIGNED_SHORT)e=J.RGBA16UI;if(s===J.UNSIGNED_INT)e=J.RGBA32UI;if(s===J.BYTE)e=J.RGBA8I;if(s===J.SHORT)e=J.RGBA16I;if(s===J.INT)e=J.RGBA32I}if(B===J.RGB){if(s===J.UNSIGNED_INT_5_9_9_9_REV)e=J.RGB9_E5}if(B===J.RGBA){let n0=q0?zZ:D8.getTransfer(Y0);if(s===J.FLOAT)e=J.RGBA32F;if(s===J.HALF_FLOAT)e=J.RGBA16F;if(s===J.UNSIGNED_BYTE)e=n0===y8?J.SRGB8_ALPHA8:J.RGBA8;if(s===J.UNSIGNED_SHORT_4_4_4_4)e=J.RGBA4;if(s===J.UNSIGNED_SHORT_5_5_5_1)e=J.RGB5_A1}if(e===J.R16F||e===J.R32F||e===J.RG16F||e===J.RG32F||e===J.RGBA16F||e===J.RGBA32F)Q.get("EXT_color_buffer_float");return e}function z(v,B){let s;if(v){if(B===null||B===iJ||B===oJ)s=J.DEPTH24_STENCIL8;else if(B===c9)s=J.DEPTH32F_STENCIL8;else if(B===A7)s=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(B===null||B===iJ||B===oJ)s=J.DEPTH_COMPONENT24;else if(B===c9)s=J.DEPTH_COMPONENT32F;else if(B===A7)s=J.DEPTH_COMPONENT16;return s}function P(v,B){if(F(v)===!0||v.isFramebufferTexture&&v.minFilter!==nJ&&v.minFilter!==E6)return Math.log2(Math.max(B.width,B.height))+1;else if(v.mipmaps!==void 0&&v.mipmaps.length>0)return v.mipmaps.length;else if(v.isCompressedTexture&&Array.isArray(v.image))return B.mipmaps.length;else return 1}function L(v){let B=v.target;if(B.removeEventListener("dispose",L),y(B),B.isVideoTexture)E.delete(B)}function I(v){let B=v.target;B.removeEventListener("dispose",I),k(B)}function y(v){let B=Z.get(v);if(B.__webglInit===void 0)return;let s=v.source,Y0=W.get(s);if(Y0){let q0=Y0[B.__cacheKey];if(q0.usedTimes--,q0.usedTimes===0)M(v);if(Object.keys(Y0).length===0)W.delete(s)}Z.remove(v)}function M(v){let B=Z.get(v);J.deleteTexture(B.__webglTexture);let s=v.source,Y0=W.get(s);delete Y0[B.__cacheKey],Y.memory.textures--}function k(v){let B=Z.get(v);if(v.depthTexture)v.depthTexture.dispose(),Z.remove(v.depthTexture);if(v.isWebGLCubeRenderTarget)for(let Y0=0;Y0<6;Y0++){if(Array.isArray(B.__webglFramebuffer[Y0]))for(let q0=0;q0<B.__webglFramebuffer[Y0].length;q0++)J.deleteFramebuffer(B.__webglFramebuffer[Y0][q0]);else J.deleteFramebuffer(B.__webglFramebuffer[Y0]);if(B.__webglDepthbuffer)J.deleteRenderbuffer(B.__webglDepthbuffer[Y0])}else{if(Array.isArray(B.__webglFramebuffer))for(let Y0=0;Y0<B.__webglFramebuffer.length;Y0++)J.deleteFramebuffer(B.__webglFramebuffer[Y0]);else J.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer)J.deleteRenderbuffer(B.__webglDepthbuffer);if(B.__webglMultisampledFramebuffer)J.deleteFramebuffer(B.__webglMultisampledFramebuffer);if(B.__webglColorRenderbuffer){for(let Y0=0;Y0<B.__webglColorRenderbuffer.length;Y0++)if(B.__webglColorRenderbuffer[Y0])J.deleteRenderbuffer(B.__webglColorRenderbuffer[Y0])}if(B.__webglDepthRenderbuffer)J.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let s=v.textures;for(let Y0=0,q0=s.length;Y0<q0;Y0++){let e=Z.get(s[Y0]);if(e.__webglTexture)J.deleteTexture(e.__webglTexture),Y.memory.textures--;Z.remove(s[Y0])}Z.remove(v)}let T=0;function x(){T=0}function f(){let v=T;if(v>=K.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+K.maxTextures);return T+=1,v}function p(v){let B=[];return B.push(v.wrapS),B.push(v.wrapT),B.push(v.wrapR||0),B.push(v.magFilter),B.push(v.minFilter),B.push(v.anisotropy),B.push(v.internalFormat),B.push(v.format),B.push(v.type),B.push(v.generateMipmaps),B.push(v.premultiplyAlpha),B.push(v.flipY),B.push(v.unpackAlignment),B.push(v.colorSpace),B.join()}function d(v,B){let s=Z.get(v);if(v.isVideoTexture)l0(v);if(v.isRenderTargetTexture===!1&&v.version>0&&s.__version!==v.version){let Y0=v.image;if(Y0===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y0.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X0(s,v,B);return}}$.bindTexture(J.TEXTURE_2D,s.__webglTexture,J.TEXTURE0+B)}function c(v,B){let s=Z.get(v);if(v.version>0&&s.__version!==v.version){X0(s,v,B);return}$.bindTexture(J.TEXTURE_2D_ARRAY,s.__webglTexture,J.TEXTURE0+B)}function t(v,B){let s=Z.get(v);if(v.version>0&&s.__version!==v.version){X0(s,v,B);return}$.bindTexture(J.TEXTURE_3D,s.__webglTexture,J.TEXTURE0+B)}function l(v,B){let s=Z.get(v);if(v.version>0&&s.__version!==v.version){k0(s,v,B);return}$.bindTexture(J.TEXTURE_CUBE_MAP,s.__webglTexture,J.TEXTURE0+B)}let r={[B7]:J.REPEAT,[C7]:J.CLAMP_TO_EDGE,[MU]:J.MIRRORED_REPEAT},$0={[nJ]:J.NEAREST,[kU]:J.NEAREST_MIPMAP_NEAREST,[P7]:J.NEAREST_MIPMAP_LINEAR,[E6]:J.LINEAR,[IQ]:J.LINEAR_MIPMAP_NEAREST,[sJ]:J.LINEAR_MIPMAP_LINEAR},Z0={[fU]:J.NEVER,[mU]:J.ALWAYS,[xU]:J.LESS,[MZ]:J.LEQUAL,[bU]:J.EQUAL,[pU]:J.GEQUAL,[hU]:J.GREATER,[gU]:J.NOTEQUAL};function R0(v,B){if(B.type===c9&&Q.has("OES_texture_float_linear")===!1&&(B.magFilter===E6||B.magFilter===IQ||B.magFilter===P7||B.magFilter===sJ||B.minFilter===E6||B.minFilter===IQ||B.minFilter===P7||B.minFilter===sJ))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(v,J.TEXTURE_WRAP_S,r[B.wrapS]),J.texParameteri(v,J.TEXTURE_WRAP_T,r[B.wrapT]),v===J.TEXTURE_3D||v===J.TEXTURE_2D_ARRAY)J.texParameteri(v,J.TEXTURE_WRAP_R,r[B.wrapR]);if(J.texParameteri(v,J.TEXTURE_MAG_FILTER,$0[B.magFilter]),J.texParameteri(v,J.TEXTURE_MIN_FILTER,$0[B.minFilter]),B.compareFunction)J.texParameteri(v,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(v,J.TEXTURE_COMPARE_FUNC,Z0[B.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===nJ)return;if(B.minFilter!==P7&&B.minFilter!==sJ)return;if(B.type===c9&&Q.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||Z.get(B).__currentAnisotropy){let s=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(v,s.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,K.getMaxAnisotropy())),Z.get(B).__currentAnisotropy=B.anisotropy}}}function o(v,B){let s=!1;if(v.__webglInit===void 0)v.__webglInit=!0,B.addEventListener("dispose",L);let Y0=B.source,q0=W.get(Y0);if(q0===void 0)q0={},W.set(Y0,q0);let e=p(B);if(e!==v.__cacheKey){if(q0[e]===void 0)q0[e]={texture:J.createTexture(),usedTimes:0},Y.memory.textures++,s=!0;q0[e].usedTimes++;let n0=q0[v.__cacheKey];if(n0!==void 0){if(q0[v.__cacheKey].usedTimes--,n0.usedTimes===0)M(B)}v.__cacheKey=e,v.__webglTexture=q0[e].texture}return s}function X0(v,B,s){let Y0=J.TEXTURE_2D;if(B.isDataArrayTexture||B.isCompressedArrayTexture)Y0=J.TEXTURE_2D_ARRAY;if(B.isData3DTexture)Y0=J.TEXTURE_3D;let q0=o(v,B),e=B.source;$.bindTexture(Y0,v.__webglTexture,J.TEXTURE0+s);let n0=Z.get(e);if(e.version!==n0.__version||q0===!0){$.activeTexture(J.TEXTURE0+s);let B0=D8.getPrimaries(D8.workingColorSpace),j0=B.colorSpace===WJ?null:D8.getPrimaries(B.colorSpace),i0=B.colorSpace===WJ||B0===j0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,B.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,B.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,i0);let F0=R(B.image,!1,K.maxTextureSize);F0=G0(B,F0);let P0=U.convert(B.format,B.colorSpace),Z8=U.convert(B.type),m0=V(B.internalFormat,P0,Z8,B.colorSpace,B.isVideoTexture);R0(Y0,B);let v0,t0=B.mipmaps,Q8=B.isVideoTexture!==!0,z8=n0.__version===void 0||q0===!0,g=e.dataReady,D0=P(B,F0);if(B.isDepthTexture){if(m0=z(B.format===w7,B.type),z8)if(Q8)$.texStorage2D(J.TEXTURE_2D,1,m0,F0.width,F0.height);else $.texImage2D(J.TEXTURE_2D,0,m0,F0.width,F0.height,0,P0,Z8,null)}else if(B.isDataTexture)if(t0.length>0){if(Q8&&z8)$.texStorage2D(J.TEXTURE_2D,D0,m0,t0[0].width,t0[0].height);for(let Q0=0,K0=t0.length;Q0<K0;Q0++)if(v0=t0[Q0],Q8){if(g)$.texSubImage2D(J.TEXTURE_2D,Q0,0,0,v0.width,v0.height,P0,Z8,v0.data)}else $.texImage2D(J.TEXTURE_2D,Q0,m0,v0.width,v0.height,0,P0,Z8,v0.data);B.generateMipmaps=!1}else if(Q8){if(z8)$.texStorage2D(J.TEXTURE_2D,D0,m0,F0.width,F0.height);if(g)$.texSubImage2D(J.TEXTURE_2D,0,0,0,F0.width,F0.height,P0,Z8,F0.data)}else $.texImage2D(J.TEXTURE_2D,0,m0,F0.width,F0.height,0,P0,Z8,F0.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){if(Q8&&z8)$.texStorage3D(J.TEXTURE_2D_ARRAY,D0,m0,t0[0].width,t0[0].height,F0.depth);for(let Q0=0,K0=t0.length;Q0<K0;Q0++)if(v0=t0[Q0],B.format!==O6)if(P0!==null)if(Q8){if(g)if(B.layerUpdates.size>0){let A0=aZ(v0.width,v0.height,B.format,B.type);for(let C0 of B.layerUpdates){let e0=v0.data.subarray(C0*A0/v0.data.BYTES_PER_ELEMENT,(C0+1)*A0/v0.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Q0,0,0,C0,v0.width,v0.height,1,P0,e0)}B.clearLayerUpdates()}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Q0,0,0,0,v0.width,v0.height,F0.depth,P0,v0.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,Q0,m0,v0.width,v0.height,F0.depth,0,v0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Q8){if(g)$.texSubImage3D(J.TEXTURE_2D_ARRAY,Q0,0,0,0,v0.width,v0.height,F0.depth,P0,Z8,v0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,Q0,m0,v0.width,v0.height,F0.depth,0,P0,Z8,v0.data)}else{if(Q8&&z8)$.texStorage2D(J.TEXTURE_2D,D0,m0,t0[0].width,t0[0].height);for(let Q0=0,K0=t0.length;Q0<K0;Q0++)if(v0=t0[Q0],B.format!==O6)if(P0!==null)if(Q8){if(g)$.compressedTexSubImage2D(J.TEXTURE_2D,Q0,0,0,v0.width,v0.height,P0,v0.data)}else $.compressedTexImage2D(J.TEXTURE_2D,Q0,m0,v0.width,v0.height,0,v0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Q8){if(g)$.texSubImage2D(J.TEXTURE_2D,Q0,0,0,v0.width,v0.height,P0,Z8,v0.data)}else $.texImage2D(J.TEXTURE_2D,Q0,m0,v0.width,v0.height,0,P0,Z8,v0.data)}else if(B.isDataArrayTexture)if(Q8){if(z8)$.texStorage3D(J.TEXTURE_2D_ARRAY,D0,m0,F0.width,F0.height,F0.depth);if(g)if(B.layerUpdates.size>0){let Q0=aZ(F0.width,F0.height,B.format,B.type);for(let K0 of B.layerUpdates){let A0=F0.data.subarray(K0*Q0/F0.data.BYTES_PER_ELEMENT,(K0+1)*Q0/F0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,K0,F0.width,F0.height,1,P0,Z8,A0)}B.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,F0.width,F0.height,F0.depth,P0,Z8,F0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,m0,F0.width,F0.height,F0.depth,0,P0,Z8,F0.data);else if(B.isData3DTexture)if(Q8){if(z8)$.texStorage3D(J.TEXTURE_3D,D0,m0,F0.width,F0.height,F0.depth);if(g)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,F0.width,F0.height,F0.depth,P0,Z8,F0.data)}else $.texImage3D(J.TEXTURE_3D,0,m0,F0.width,F0.height,F0.depth,0,P0,Z8,F0.data);else if(B.isFramebufferTexture){if(z8)if(Q8)$.texStorage2D(J.TEXTURE_2D,D0,m0,F0.width,F0.height);else{let{width:Q0,height:K0}=F0;for(let A0=0;A0<D0;A0++)$.texImage2D(J.TEXTURE_2D,A0,m0,Q0,K0,0,P0,Z8,null),Q0>>=1,K0>>=1}}else if(t0.length>0){if(Q8&&z8){let Q0=y0(t0[0]);$.texStorage2D(J.TEXTURE_2D,D0,m0,Q0.width,Q0.height)}for(let Q0=0,K0=t0.length;Q0<K0;Q0++)if(v0=t0[Q0],Q8){if(g)$.texSubImage2D(J.TEXTURE_2D,Q0,0,0,P0,Z8,v0)}else $.texImage2D(J.TEXTURE_2D,Q0,m0,P0,Z8,v0);B.generateMipmaps=!1}else if(Q8){if(z8){let Q0=y0(F0);$.texStorage2D(J.TEXTURE_2D,D0,m0,Q0.width,Q0.height)}if(g)$.texSubImage2D(J.TEXTURE_2D,0,0,0,P0,Z8,F0)}else $.texImage2D(J.TEXTURE_2D,0,m0,P0,Z8,F0);if(F(B))D(Y0);if(n0.__version=e.version,B.onUpdate)B.onUpdate(B)}v.__version=B.version}function k0(v,B,s){if(B.image.length!==6)return;let Y0=o(v,B),q0=B.source;$.bindTexture(J.TEXTURE_CUBE_MAP,v.__webglTexture,J.TEXTURE0+s);let e=Z.get(q0);if(q0.version!==e.__version||Y0===!0){$.activeTexture(J.TEXTURE0+s);let n0=D8.getPrimaries(D8.workingColorSpace),B0=B.colorSpace===WJ?null:D8.getPrimaries(B.colorSpace),j0=B.colorSpace===WJ||n0===B0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,B.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,B.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,j0);let i0=B.isCompressedTexture||B.image[0].isCompressedTexture,F0=B.image[0]&&B.image[0].isDataTexture,P0=[];for(let K0=0;K0<6;K0++){if(!i0&&!F0)P0[K0]=R(B.image[K0],!0,K.maxCubemapSize);else P0[K0]=F0?B.image[K0].image:B.image[K0];P0[K0]=G0(B,P0[K0])}let Z8=P0[0],m0=U.convert(B.format,B.colorSpace),v0=U.convert(B.type),t0=V(B.internalFormat,m0,v0,B.colorSpace),Q8=B.isVideoTexture!==!0,z8=e.__version===void 0||Y0===!0,g=q0.dataReady,D0=P(B,Z8);R0(J.TEXTURE_CUBE_MAP,B);let Q0;if(i0){if(Q8&&z8)$.texStorage2D(J.TEXTURE_CUBE_MAP,D0,t0,Z8.width,Z8.height);for(let K0=0;K0<6;K0++){Q0=P0[K0].mipmaps;for(let A0=0;A0<Q0.length;A0++){let C0=Q0[A0];if(B.format!==O6)if(m0!==null)if(Q8){if(g)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,A0,0,0,C0.width,C0.height,m0,C0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,A0,t0,C0.width,C0.height,0,C0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Q8){if(g)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,A0,0,0,C0.width,C0.height,m0,v0,C0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,A0,t0,C0.width,C0.height,0,m0,v0,C0.data)}}}else{if(Q0=B.mipmaps,Q8&&z8){if(Q0.length>0)D0++;let K0=y0(P0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,D0,t0,K0.width,K0.height)}for(let K0=0;K0<6;K0++)if(F0){if(Q8){if(g)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,0,0,0,P0[K0].width,P0[K0].height,m0,v0,P0[K0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,0,t0,P0[K0].width,P0[K0].height,0,m0,v0,P0[K0].data);for(let A0=0;A0<Q0.length;A0++){let e0=Q0[A0].image[K0].image;if(Q8){if(g)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,A0+1,0,0,e0.width,e0.height,m0,v0,e0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,A0+1,t0,e0.width,e0.height,0,m0,v0,e0.data)}}else{if(Q8){if(g)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,0,0,0,m0,v0,P0[K0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,0,t0,m0,v0,P0[K0]);for(let A0=0;A0<Q0.length;A0++){let C0=Q0[A0];if(Q8){if(g)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,A0+1,0,0,m0,v0,C0.image[K0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,A0+1,t0,m0,v0,C0.image[K0])}}}if(F(B))D(J.TEXTURE_CUBE_MAP);if(e.__version=q0.version,B.onUpdate)B.onUpdate(B)}v.__version=B.version}function H0(v,B,s,Y0,q0,e){let n0=U.convert(s.format,s.colorSpace),B0=U.convert(s.type),j0=V(s.internalFormat,n0,B0,s.colorSpace),i0=Z.get(B),F0=Z.get(s);if(F0.__renderTarget=B,!i0.__hasExternalTextures){let P0=Math.max(1,B.width>>e),Z8=Math.max(1,B.height>>e);if(q0===J.TEXTURE_3D||q0===J.TEXTURE_2D_ARRAY)$.texImage3D(q0,e,j0,P0,Z8,B.depth,0,n0,B0,null);else $.texImage2D(q0,e,j0,P0,Z8,0,n0,B0,null)}if($.bindFramebuffer(J.FRAMEBUFFER,v),U0(B))N.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Y0,q0,F0.__webglTexture,0,I0(B));else if(q0===J.TEXTURE_2D||q0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&q0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Y0,q0,F0.__webglTexture,e);$.bindFramebuffer(J.FRAMEBUFFER,null)}function N0(v,B,s){if(J.bindRenderbuffer(J.RENDERBUFFER,v),B.depthBuffer){let Y0=B.depthTexture,q0=Y0&&Y0.isDepthTexture?Y0.type:null,e=z(B.stencilBuffer,q0),n0=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,B0=I0(B);if(U0(B))N.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,B0,e,B.width,B.height);else if(s)J.renderbufferStorageMultisample(J.RENDERBUFFER,B0,e,B.width,B.height);else J.renderbufferStorage(J.RENDERBUFFER,e,B.width,B.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,n0,J.RENDERBUFFER,v)}else{let Y0=B.textures;for(let q0=0;q0<Y0.length;q0++){let e=Y0[q0],n0=U.convert(e.format,e.colorSpace),B0=U.convert(e.type),j0=V(e.internalFormat,n0,B0,e.colorSpace),i0=I0(B);if(s&&U0(B)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,i0,j0,B.width,B.height);else if(U0(B))N.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,i0,j0,B.width,B.height);else J.renderbufferStorage(J.RENDERBUFFER,j0,B.width,B.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function z0(v,B){if(B&&B.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if($.bindFramebuffer(J.FRAMEBUFFER,v),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y0=Z.get(B.depthTexture);if(Y0.__renderTarget=B,!Y0.__webglTexture||B.depthTexture.image.width!==B.width||B.depthTexture.image.height!==B.height)B.depthTexture.image.width=B.width,B.depthTexture.image.height=B.height,B.depthTexture.needsUpdate=!0;d(B.depthTexture,0);let q0=Y0.__webglTexture,e=I0(B);if(B.depthTexture.format===LQ)if(U0(B))N.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,q0,0,e);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,q0,0);else if(B.depthTexture.format===w7)if(U0(B))N.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,q0,0,e);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,q0,0);else throw new Error("Unknown depthTexture format")}function c0(v){let B=Z.get(v),s=v.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==v.depthTexture){let Y0=v.depthTexture;if(B.__depthDisposeCallback)B.__depthDisposeCallback();if(Y0){let q0=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,Y0.removeEventListener("dispose",q0)};Y0.addEventListener("dispose",q0),B.__depthDisposeCallback=q0}B.__boundDepthTexture=Y0}if(v.depthTexture&&!B.__autoAllocateDepthBuffer){if(s)throw new Error("target.depthTexture not supported in Cube render targets");z0(B.__webglFramebuffer,v)}else if(s){B.__webglDepthbuffer=[];for(let Y0=0;Y0<6;Y0++)if($.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer[Y0]),B.__webglDepthbuffer[Y0]===void 0)B.__webglDepthbuffer[Y0]=J.createRenderbuffer(),N0(B.__webglDepthbuffer[Y0],v,!1);else{let q0=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,e=B.__webglDepthbuffer[Y0];J.bindRenderbuffer(J.RENDERBUFFER,e),J.framebufferRenderbuffer(J.FRAMEBUFFER,q0,J.RENDERBUFFER,e)}}else if($.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=J.createRenderbuffer(),N0(B.__webglDepthbuffer,v,!1);else{let Y0=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,q0=B.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,q0),J.framebufferRenderbuffer(J.FRAMEBUFFER,Y0,J.RENDERBUFFER,q0)}$.bindFramebuffer(J.FRAMEBUFFER,null)}function b0(v,B,s){let Y0=Z.get(v);if(B!==void 0)H0(Y0.__webglFramebuffer,v,v.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(s!==void 0)c0(v)}function J0(v){let B=v.texture,s=Z.get(v),Y0=Z.get(B);v.addEventListener("dispose",I);let q0=v.textures,e=v.isWebGLCubeRenderTarget===!0,n0=q0.length>1;if(!n0){if(Y0.__webglTexture===void 0)Y0.__webglTexture=J.createTexture();Y0.__version=B.version,Y.memory.textures++}if(e){s.__webglFramebuffer=[];for(let B0=0;B0<6;B0++)if(B.mipmaps&&B.mipmaps.length>0){s.__webglFramebuffer[B0]=[];for(let j0=0;j0<B.mipmaps.length;j0++)s.__webglFramebuffer[B0][j0]=J.createFramebuffer()}else s.__webglFramebuffer[B0]=J.createFramebuffer()}else{if(B.mipmaps&&B.mipmaps.length>0){s.__webglFramebuffer=[];for(let B0=0;B0<B.mipmaps.length;B0++)s.__webglFramebuffer[B0]=J.createFramebuffer()}else s.__webglFramebuffer=J.createFramebuffer();if(n0)for(let B0=0,j0=q0.length;B0<j0;B0++){let i0=Z.get(q0[B0]);if(i0.__webglTexture===void 0)i0.__webglTexture=J.createTexture(),Y.memory.textures++}if(v.samples>0&&U0(v)===!1){s.__webglMultisampledFramebuffer=J.createFramebuffer(),s.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let B0=0;B0<q0.length;B0++){let j0=q0[B0];s.__webglColorRenderbuffer[B0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,s.__webglColorRenderbuffer[B0]);let i0=U.convert(j0.format,j0.colorSpace),F0=U.convert(j0.type),P0=V(j0.internalFormat,i0,F0,j0.colorSpace,v.isXRRenderTarget===!0),Z8=I0(v);J.renderbufferStorageMultisample(J.RENDERBUFFER,Z8,P0,v.width,v.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+B0,J.RENDERBUFFER,s.__webglColorRenderbuffer[B0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),v.depthBuffer)s.__webglDepthRenderbuffer=J.createRenderbuffer(),N0(s.__webglDepthRenderbuffer,v,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(e){$.bindTexture(J.TEXTURE_CUBE_MAP,Y0.__webglTexture),R0(J.TEXTURE_CUBE_MAP,B);for(let B0=0;B0<6;B0++)if(B.mipmaps&&B.mipmaps.length>0)for(let j0=0;j0<B.mipmaps.length;j0++)H0(s.__webglFramebuffer[B0][j0],v,B,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,j0);else H0(s.__webglFramebuffer[B0],v,B,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,0);if(F(B))D(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(n0){for(let B0=0,j0=q0.length;B0<j0;B0++){let i0=q0[B0],F0=Z.get(i0);if($.bindTexture(J.TEXTURE_2D,F0.__webglTexture),R0(J.TEXTURE_2D,i0),H0(s.__webglFramebuffer,v,i0,J.COLOR_ATTACHMENT0+B0,J.TEXTURE_2D,0),F(i0))D(J.TEXTURE_2D)}$.unbindTexture()}else{let B0=J.TEXTURE_2D;if(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)B0=v.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(B0,Y0.__webglTexture),R0(B0,B),B.mipmaps&&B.mipmaps.length>0)for(let j0=0;j0<B.mipmaps.length;j0++)H0(s.__webglFramebuffer[j0],v,B,J.COLOR_ATTACHMENT0,B0,j0);else H0(s.__webglFramebuffer,v,B,J.COLOR_ATTACHMENT0,B0,0);if(F(B))D(B0);$.unbindTexture()}if(v.depthBuffer)c0(v)}function E0(v){let B=v.textures;for(let s=0,Y0=B.length;s<Y0;s++){let q0=B[s];if(F(q0)){let e=_(v),n0=Z.get(q0).__webglTexture;$.bindTexture(e,n0),D(e),$.unbindTexture()}}}let w=[],L0=[];function W0(v){if(v.samples>0){if(U0(v)===!1){let{textures:B,width:s,height:Y0}=v,q0=J.COLOR_BUFFER_BIT,e=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,n0=Z.get(v),B0=B.length>1;if(B0)for(let j0=0;j0<B.length;j0++)$.bindFramebuffer(J.FRAMEBUFFER,n0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+j0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,n0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+j0,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,n0.__webglMultisampledFramebuffer),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,n0.__webglFramebuffer);for(let j0=0;j0<B.length;j0++){if(v.resolveDepthBuffer){if(v.depthBuffer)q0|=J.DEPTH_BUFFER_BIT;if(v.stencilBuffer&&v.resolveStencilBuffer)q0|=J.STENCIL_BUFFER_BIT}if(B0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,n0.__webglColorRenderbuffer[j0]);let i0=Z.get(B[j0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,i0,0)}if(J.blitFramebuffer(0,0,s,Y0,0,0,s,Y0,q0,J.NEAREST),X===!0){if(w.length=0,L0.length=0,w.push(J.COLOR_ATTACHMENT0+j0),v.depthBuffer&&v.resolveDepthBuffer===!1)w.push(e),L0.push(e),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,L0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,w)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),B0)for(let j0=0;j0<B.length;j0++){$.bindFramebuffer(J.FRAMEBUFFER,n0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+j0,J.RENDERBUFFER,n0.__webglColorRenderbuffer[j0]);let i0=Z.get(B[j0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,n0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+j0,J.TEXTURE_2D,i0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,n0.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&X){let B=v.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[B])}}}function I0(v){return Math.min(K.maxSamples,v.samples)}function U0(v){let B=Z.get(v);return v.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function l0(v){let B=Y.render.frame;if(E.get(v)!==B)E.set(v,B),v.update()}function G0(v,B){let{colorSpace:s,format:Y0,type:q0}=v;if(v.isCompressedTexture===!0||v.isVideoTexture===!0)return B;if(s!==OJ&&s!==WJ)if(D8.getTransfer(s)===y8){if(Y0!==O6||q0!==r6)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",s);return B}function y0(v){if(typeof HTMLImageElement!=="undefined"&&v instanceof HTMLImageElement)q.width=v.naturalWidth||v.width,q.height=v.naturalHeight||v.height;else if(typeof VideoFrame!=="undefined"&&v instanceof VideoFrame)q.width=v.displayWidth,q.height=v.displayHeight;else q.width=v.width,q.height=v.height;return q}this.allocateTextureUnit=f,this.resetTextureUnits=x,this.setTexture2D=d,this.setTexture2DArray=c,this.setTexture3D=t,this.setTextureCube=l,this.rebindTextures=b0,this.setupRenderTarget=J0,this.updateRenderTargetMipmap=E0,this.updateMultisampleRenderTarget=W0,this.setupDepthRenderbuffer=c0,this.setupFrameBufferTexture=H0,this.useMultisampledRTT=U0}function GW(J,Q){function $(Z,K=WJ){let U,Y=D8.getTransfer(K);if(Z===r6)return J.UNSIGNED_BYTE;if(Z===u$)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===d$)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===LU)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===_U)return J.BYTE;if(Z===IU)return J.SHORT;if(Z===A7)return J.UNSIGNED_SHORT;if(Z===m$)return J.INT;if(Z===iJ)return J.UNSIGNED_INT;if(Z===c9)return J.FLOAT;if(Z===W6)return J.HALF_FLOAT;if(Z===BU)return J.ALPHA;if(Z===CU)return J.RGB;if(Z===O6)return J.RGBA;if(Z===PU)return J.LUMINANCE;if(Z===AU)return J.LUMINANCE_ALPHA;if(Z===LQ)return J.DEPTH_COMPONENT;if(Z===w7)return J.DEPTH_STENCIL;if(Z===wU)return J.RED;if(Z===l$)return J.RED_INTEGER;if(Z===TU)return J.RG;if(Z===c$)return J.RG_INTEGER;if(Z===n$)return J.RGBA_INTEGER;if(Z===BQ||Z===CQ||Z===PQ||Z===AQ)if(Y===y8)if(U=Q.get("WEBGL_compressed_texture_s3tc_srgb"),U!==null){if(Z===BQ)return U.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===CQ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===PQ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===AQ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(U=Q.get("WEBGL_compressed_texture_s3tc"),U!==null){if(Z===BQ)return U.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===CQ)return U.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===PQ)return U.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===AQ)return U.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===s$||Z===i$||Z===o$||Z===a$)if(U=Q.get("WEBGL_compressed_texture_pvrtc"),U!==null){if(Z===s$)return U.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===i$)return U.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===o$)return U.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===a$)return U.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===r$||Z===t$||Z===e$)if(U=Q.get("WEBGL_compressed_texture_etc"),U!==null){if(Z===r$||Z===t$)return Y===y8?U.COMPRESSED_SRGB8_ETC2:U.COMPRESSED_RGB8_ETC2;if(Z===e$)return Y===y8?U.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:U.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(Z===JZ||Z===QZ||Z===$Z||Z===ZZ||Z===KZ||Z===UZ||Z===YZ||Z===NZ||Z===qZ||Z===XZ||Z===EZ||Z===WZ||Z===OZ||Z===FZ)if(U=Q.get("WEBGL_compressed_texture_astc"),U!==null){if(Z===JZ)return Y===y8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:U.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===QZ)return Y===y8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:U.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===$Z)return Y===y8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:U.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===ZZ)return Y===y8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:U.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===KZ)return Y===y8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:U.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===UZ)return Y===y8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:U.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===YZ)return Y===y8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:U.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===NZ)return Y===y8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:U.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===qZ)return Y===y8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:U.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===XZ)return Y===y8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:U.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===EZ)return Y===y8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:U.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===WZ)return Y===y8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:U.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===OZ)return Y===y8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:U.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===FZ)return Y===y8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:U.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===wQ||Z===HZ||Z===DZ)if(U=Q.get("EXT_texture_compression_bptc"),U!==null){if(Z===wQ)return Y===y8?U.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:U.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===HZ)return U.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===DZ)return U.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===SU||Z===VZ||Z===GZ||Z===RZ)if(U=Q.get("EXT_texture_compression_rgtc"),U!==null){if(Z===wQ)return U.COMPRESSED_RED_RGTC1_EXT;if(Z===VZ)return U.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===GZ)return U.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===RZ)return U.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===oJ)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var RW={type:"move"};class J${constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new u0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new u0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new u0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,U=null,Y=this._targetRay,N=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){U=!0;for(let G of J.hand.values()){let R=Q.getJointPose(G,$),F=this._getHandJoint(X,G);if(R!==null)F.matrix.fromArray(R.transform.matrix),F.matrix.decompose(F.position,F.rotation,F.scale),F.matrixWorldNeedsUpdate=!0,F.jointRadius=R.radius;F.visible=R!==null}let q=X.joints["index-finger-tip"],E=X.joints["thumb-tip"],O=q.position.distanceTo(E.position),W=0.02,H=0.005;if(X.inputState.pinching&&O>W+H)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&O<=W-H)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(N!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(N.matrix.fromArray(K.transform.matrix),N.matrix.decompose(N.position,N.rotation,N.scale),N.matrixWorldNeedsUpdate=!0,K.linearVelocity)N.hasLinearVelocity=!0,N.linearVelocity.copy(K.linearVelocity);else N.hasLinearVelocity=!1;if(K.angularVelocity)N.hasAngularVelocity=!0,N.angularVelocity.copy(K.angularVelocity);else N.hasAngularVelocity=!1}}if(Y!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(RW)}}}if(Y!==null)Y.visible=Z!==null;if(N!==null)N.visible=K!==null;if(X!==null)X.visible=U!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new u0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var zW=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MW=`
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

}`;class b1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q,$){if(this.texture===null){let Z=new H9,K=J.properties.get(Z);if(K.__webglTexture=Q.texture,Q.depthNear!==$.depthNear||Q.depthFar!==$.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new H6({vertexShader:zW,fragmentShader:MW,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new S(new R8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class h1 extends y6{constructor(J,Q){super();let $=this,Z=null,K=1,U=null,Y="local-floor",N=1,X=null,q=null,E=null,O=null,W=null,H=null,G=new b1,R=Q.getContextAttributes(),F=null,D=null,_=[],V=[],z=new V0,P=null,L=new Y9;L.viewport=new B8;let I=new Y9;I.viewport=new B8;let y=[L,I],M=new sZ,k=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(o){let X0=_[o];if(X0===void 0)X0=new J$,_[o]=X0;return X0.getTargetRaySpace()},this.getControllerGrip=function(o){let X0=_[o];if(X0===void 0)X0=new J$,_[o]=X0;return X0.getGripSpace()},this.getHand=function(o){let X0=_[o];if(X0===void 0)X0=new J$,_[o]=X0;return X0.getHandSpace()};function x(o){let X0=V.indexOf(o.inputSource);if(X0===-1)return;let k0=_[X0];if(k0!==void 0)k0.update(o.inputSource,o.frame,X||U),k0.dispatchEvent({type:o.type,data:o.inputSource})}function f(){Z.removeEventListener("select",x),Z.removeEventListener("selectstart",x),Z.removeEventListener("selectend",x),Z.removeEventListener("squeeze",x),Z.removeEventListener("squeezestart",x),Z.removeEventListener("squeezeend",x),Z.removeEventListener("end",f),Z.removeEventListener("inputsourceschange",p);for(let o=0;o<_.length;o++){let X0=V[o];if(X0===null)continue;V[o]=null,_[o].disconnect(X0)}k=null,T=null,G.reset(),J.setRenderTarget(F),W=null,O=null,E=null,Z=null,D=null,R0.stop(),$.isPresenting=!1,J.setPixelRatio(P),J.setSize(z.width,z.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(o){if(K=o,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(o){if(Y=o,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||U},this.setReferenceSpace=function(o){X=o},this.getBaseLayer=function(){return O!==null?O:W},this.getBinding=function(){return E},this.getFrame=function(){return H},this.getSession=function(){return Z},this.setSession=async function(o){if(Z=o,Z!==null){if(F=J.getRenderTarget(),Z.addEventListener("select",x),Z.addEventListener("selectstart",x),Z.addEventListener("selectend",x),Z.addEventListener("squeeze",x),Z.addEventListener("squeezestart",x),Z.addEventListener("squeezeend",x),Z.addEventListener("end",f),Z.addEventListener("inputsourceschange",p),R.xrCompatible!==!0)await Q.makeXRCompatible();if(P=J.getPixelRatio(),J.getSize(z),!(Z.enabledFeatures!==void 0&&Z.enabledFeatures.includes("layers"))){let k0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:K};W=new XRWebGLLayer(Z,Q,k0),Z.updateRenderState({baseLayer:W}),J.setPixelRatio(1),J.setSize(W.framebufferWidth,W.framebufferHeight,!1),D=new v6(W.framebufferWidth,W.framebufferHeight,{format:O6,type:r6,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil})}else{let k0=null,H0=null,N0=null;if(R.depth)N0=R.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,k0=R.stencil?w7:LQ,H0=R.stencil?oJ:iJ;let z0={colorFormat:Q.RGBA8,depthFormat:N0,scaleFactor:K};E=new XRWebGLBinding(Z,Q),O=E.createProjectionLayer(z0),Z.updateRenderState({layers:[O]}),J.setPixelRatio(1),J.setSize(O.textureWidth,O.textureHeight,!1),D=new v6(O.textureWidth,O.textureHeight,{format:O6,type:r6,depthTexture:new hQ(O.textureWidth,O.textureHeight,H0,void 0,void 0,void 0,void 0,void 0,void 0,k0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:O.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(N),X=null,U=await Z.requestReferenceSpace(Y),R0.setContext(Z),R0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return G.getDepthTexture()};function p(o){for(let X0=0;X0<o.removed.length;X0++){let k0=o.removed[X0],H0=V.indexOf(k0);if(H0>=0)V[H0]=null,_[H0].disconnect(k0)}for(let X0=0;X0<o.added.length;X0++){let k0=o.added[X0],H0=V.indexOf(k0);if(H0===-1){for(let z0=0;z0<_.length;z0++)if(z0>=V.length){V.push(k0),H0=z0;break}else if(V[z0]===null){V[z0]=k0,H0=z0;break}if(H0===-1)break}let N0=_[H0];if(N0)N0.connect(k0)}}let d=new A,c=new A;function t(o,X0,k0){d.setFromMatrixPosition(X0.matrixWorld),c.setFromMatrixPosition(k0.matrixWorld);let H0=d.distanceTo(c),N0=X0.projectionMatrix.elements,z0=k0.projectionMatrix.elements,c0=N0[14]/(N0[10]-1),b0=N0[14]/(N0[10]+1),J0=(N0[9]+1)/N0[5],E0=(N0[9]-1)/N0[5],w=(N0[8]-1)/N0[0],L0=(z0[8]+1)/z0[0],W0=c0*w,I0=c0*L0,U0=H0/(-w+L0),l0=U0*-w;if(X0.matrixWorld.decompose(o.position,o.quaternion,o.scale),o.translateX(l0),o.translateZ(U0),o.matrixWorld.compose(o.position,o.quaternion,o.scale),o.matrixWorldInverse.copy(o.matrixWorld).invert(),N0[10]===-1)o.projectionMatrix.copy(X0.projectionMatrix),o.projectionMatrixInverse.copy(X0.projectionMatrixInverse);else{let G0=c0+U0,y0=b0+U0,v=W0-l0,B=I0+(H0-l0),s=J0*b0/y0*G0,Y0=E0*b0/y0*G0;o.projectionMatrix.makePerspective(v,B,s,Y0,G0,y0),o.projectionMatrixInverse.copy(o.projectionMatrix).invert()}}function l(o,X0){if(X0===null)o.matrixWorld.copy(o.matrix);else o.matrixWorld.multiplyMatrices(X0.matrixWorld,o.matrix);o.matrixWorldInverse.copy(o.matrixWorld).invert()}this.updateCamera=function(o){if(Z===null)return;let{near:X0,far:k0}=o;if(G.texture!==null){if(G.depthNear>0)X0=G.depthNear;if(G.depthFar>0)k0=G.depthFar}if(M.near=I.near=L.near=X0,M.far=I.far=L.far=k0,k!==M.near||T!==M.far)Z.updateRenderState({depthNear:M.near,depthFar:M.far}),k=M.near,T=M.far;L.layers.mask=o.layers.mask|2,I.layers.mask=o.layers.mask|4,M.layers.mask=L.layers.mask|I.layers.mask;let H0=o.parent,N0=M.cameras;l(M,H0);for(let z0=0;z0<N0.length;z0++)l(N0[z0],H0);if(N0.length===2)t(M,L,I);else M.projectionMatrix.copy(L.projectionMatrix);r(o,M,H0)};function r(o,X0,k0){if(k0===null)o.matrix.copy(X0.matrixWorld);else o.matrix.copy(k0.matrixWorld),o.matrix.invert(),o.matrix.multiply(X0.matrixWorld);if(o.matrix.decompose(o.position,o.quaternion,o.scale),o.updateMatrixWorld(!0),o.projectionMatrix.copy(X0.projectionMatrix),o.projectionMatrixInverse.copy(X0.projectionMatrixInverse),o.isPerspectiveCamera)o.fov=qJ*2*Math.atan(1/o.projectionMatrix.elements[5]),o.zoom=1}this.getCamera=function(){return M},this.getFoveation=function(){if(O===null&&W===null)return;return N},this.setFoveation=function(o){if(N=o,O!==null)O.fixedFoveation=o;if(W!==null&&W.fixedFoveation!==void 0)W.fixedFoveation=o},this.hasDepthSensing=function(){return G.texture!==null},this.getDepthSensingMesh=function(){return G.getMesh(M)};let $0=null;function Z0(o,X0){if(q=X0.getViewerPose(X||U),H=X0,q!==null){let k0=q.views;if(W!==null)J.setRenderTargetFramebuffer(D,W.framebuffer),J.setRenderTarget(D);let H0=!1;if(k0.length!==M.cameras.length)M.cameras.length=0,H0=!0;for(let z0=0;z0<k0.length;z0++){let c0=k0[z0],b0=null;if(W!==null)b0=W.getViewport(c0);else{let E0=E.getViewSubImage(O,c0);if(b0=E0.viewport,z0===0)J.setRenderTargetTextures(D,E0.colorTexture,O.ignoreDepthValues?void 0:E0.depthStencilTexture),J.setRenderTarget(D)}let J0=y[z0];if(J0===void 0)J0=new Y9,J0.layers.enable(z0),J0.viewport=new B8,y[z0]=J0;if(J0.matrix.fromArray(c0.transform.matrix),J0.matrix.decompose(J0.position,J0.quaternion,J0.scale),J0.projectionMatrix.fromArray(c0.projectionMatrix),J0.projectionMatrixInverse.copy(J0.projectionMatrix).invert(),J0.viewport.set(b0.x,b0.y,b0.width,b0.height),z0===0)M.matrix.copy(J0.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale);if(H0===!0)M.cameras.push(J0)}let N0=Z.enabledFeatures;if(N0&&N0.includes("depth-sensing")){let z0=E.getDepthInformation(k0[0]);if(z0&&z0.isValid&&z0.texture)G.init(J,z0,Z.renderState)}}for(let k0=0;k0<_.length;k0++){let H0=V[k0],N0=_[k0];if(H0!==null&&N0!==void 0)N0.update(H0,X0,X||U)}if($0)$0(o,X0);if(X0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:X0});H=null}let R0=new P1;R0.setAnimationLoop(Z0),this.setAnimationLoop=function(o){$0=o},this.dispose=function(){}}}var kJ=new Z6,kW=new I8;function _W(J,Q){function $(F,D){if(F.matrixAutoUpdate===!0)F.updateMatrix();D.value.copy(F.matrix)}function Z(F,D){if(D.color.getRGB(F.fogColor.value,PZ(J)),D.isFog)F.fogNear.value=D.near,F.fogFar.value=D.far;else if(D.isFogExp2)F.fogDensity.value=D.density}function K(F,D,_,V,z){if(D.isMeshBasicMaterial)U(F,D);else if(D.isMeshLambertMaterial)U(F,D);else if(D.isMeshToonMaterial)U(F,D),O(F,D);else if(D.isMeshPhongMaterial)U(F,D),E(F,D);else if(D.isMeshStandardMaterial){if(U(F,D),W(F,D),D.isMeshPhysicalMaterial)H(F,D,z)}else if(D.isMeshMatcapMaterial)U(F,D),G(F,D);else if(D.isMeshDepthMaterial)U(F,D);else if(D.isMeshDistanceMaterial)U(F,D),R(F,D);else if(D.isMeshNormalMaterial)U(F,D);else if(D.isLineBasicMaterial){if(Y(F,D),D.isLineDashedMaterial)N(F,D)}else if(D.isPointsMaterial)X(F,D,_,V);else if(D.isSpriteMaterial)q(F,D);else if(D.isShadowMaterial)F.color.value.copy(D.color),F.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function U(F,D){if(F.opacity.value=D.opacity,D.color)F.diffuse.value.copy(D.color);if(D.emissive)F.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)F.map.value=D.map,$(D.map,F.mapTransform);if(D.alphaMap)F.alphaMap.value=D.alphaMap,$(D.alphaMap,F.alphaMapTransform);if(D.bumpMap){if(F.bumpMap.value=D.bumpMap,$(D.bumpMap,F.bumpMapTransform),F.bumpScale.value=D.bumpScale,D.side===T9)F.bumpScale.value*=-1}if(D.normalMap){if(F.normalMap.value=D.normalMap,$(D.normalMap,F.normalMapTransform),F.normalScale.value.copy(D.normalScale),D.side===T9)F.normalScale.value.negate()}if(D.displacementMap)F.displacementMap.value=D.displacementMap,$(D.displacementMap,F.displacementMapTransform),F.displacementScale.value=D.displacementScale,F.displacementBias.value=D.displacementBias;if(D.emissiveMap)F.emissiveMap.value=D.emissiveMap,$(D.emissiveMap,F.emissiveMapTransform);if(D.specularMap)F.specularMap.value=D.specularMap,$(D.specularMap,F.specularMapTransform);if(D.alphaTest>0)F.alphaTest.value=D.alphaTest;let _=Q.get(D),V=_.envMap,z=_.envMapRotation;if(V){if(F.envMap.value=V,kJ.copy(z),kJ.x*=-1,kJ.y*=-1,kJ.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1)kJ.y*=-1,kJ.z*=-1;F.envMapRotation.value.setFromMatrix4(kW.makeRotationFromEuler(kJ)),F.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,F.reflectivity.value=D.reflectivity,F.ior.value=D.ior,F.refractionRatio.value=D.refractionRatio}if(D.lightMap)F.lightMap.value=D.lightMap,F.lightMapIntensity.value=D.lightMapIntensity,$(D.lightMap,F.lightMapTransform);if(D.aoMap)F.aoMap.value=D.aoMap,F.aoMapIntensity.value=D.aoMapIntensity,$(D.aoMap,F.aoMapTransform)}function Y(F,D){if(F.diffuse.value.copy(D.color),F.opacity.value=D.opacity,D.map)F.map.value=D.map,$(D.map,F.mapTransform)}function N(F,D){F.dashSize.value=D.dashSize,F.totalSize.value=D.dashSize+D.gapSize,F.scale.value=D.scale}function X(F,D,_,V){if(F.diffuse.value.copy(D.color),F.opacity.value=D.opacity,F.size.value=D.size*_,F.scale.value=V*0.5,D.map)F.map.value=D.map,$(D.map,F.uvTransform);if(D.alphaMap)F.alphaMap.value=D.alphaMap,$(D.alphaMap,F.alphaMapTransform);if(D.alphaTest>0)F.alphaTest.value=D.alphaTest}function q(F,D){if(F.diffuse.value.copy(D.color),F.opacity.value=D.opacity,F.rotation.value=D.rotation,D.map)F.map.value=D.map,$(D.map,F.mapTransform);if(D.alphaMap)F.alphaMap.value=D.alphaMap,$(D.alphaMap,F.alphaMapTransform);if(D.alphaTest>0)F.alphaTest.value=D.alphaTest}function E(F,D){F.specular.value.copy(D.specular),F.shininess.value=Math.max(D.shininess,0.0001)}function O(F,D){if(D.gradientMap)F.gradientMap.value=D.gradientMap}function W(F,D){if(F.metalness.value=D.metalness,D.metalnessMap)F.metalnessMap.value=D.metalnessMap,$(D.metalnessMap,F.metalnessMapTransform);if(F.roughness.value=D.roughness,D.roughnessMap)F.roughnessMap.value=D.roughnessMap,$(D.roughnessMap,F.roughnessMapTransform);if(D.envMap)F.envMapIntensity.value=D.envMapIntensity}function H(F,D,_){if(F.ior.value=D.ior,D.sheen>0){if(F.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),F.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)F.sheenColorMap.value=D.sheenColorMap,$(D.sheenColorMap,F.sheenColorMapTransform);if(D.sheenRoughnessMap)F.sheenRoughnessMap.value=D.sheenRoughnessMap,$(D.sheenRoughnessMap,F.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(F.clearcoat.value=D.clearcoat,F.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)F.clearcoatMap.value=D.clearcoatMap,$(D.clearcoatMap,F.clearcoatMapTransform);if(D.clearcoatRoughnessMap)F.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,$(D.clearcoatRoughnessMap,F.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(F.clearcoatNormalMap.value=D.clearcoatNormalMap,$(D.clearcoatNormalMap,F.clearcoatNormalMapTransform),F.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===T9)F.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)F.dispersion.value=D.dispersion;if(D.iridescence>0){if(F.iridescence.value=D.iridescence,F.iridescenceIOR.value=D.iridescenceIOR,F.iridescenceThicknessMinimum.value=D.iridescenceThicknessRange[0],F.iridescenceThicknessMaximum.value=D.iridescenceThicknessRange[1],D.iridescenceMap)F.iridescenceMap.value=D.iridescenceMap,$(D.iridescenceMap,F.iridescenceMapTransform);if(D.iridescenceThicknessMap)F.iridescenceThicknessMap.value=D.iridescenceThicknessMap,$(D.iridescenceThicknessMap,F.iridescenceThicknessMapTransform)}if(D.transmission>0){if(F.transmission.value=D.transmission,F.transmissionSamplerMap.value=_.texture,F.transmissionSamplerSize.value.set(_.width,_.height),D.transmissionMap)F.transmissionMap.value=D.transmissionMap,$(D.transmissionMap,F.transmissionMapTransform);if(F.thickness.value=D.thickness,D.thicknessMap)F.thicknessMap.value=D.thicknessMap,$(D.thicknessMap,F.thicknessMapTransform);F.attenuationDistance.value=D.attenuationDistance,F.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(F.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)F.anisotropyMap.value=D.anisotropyMap,$(D.anisotropyMap,F.anisotropyMapTransform)}if(F.specularIntensity.value=D.specularIntensity,F.specularColor.value.copy(D.specularColor),D.specularColorMap)F.specularColorMap.value=D.specularColorMap,$(D.specularColorMap,F.specularColorMapTransform);if(D.specularIntensityMap)F.specularIntensityMap.value=D.specularIntensityMap,$(D.specularIntensityMap,F.specularIntensityMapTransform)}function G(F,D){if(D.matcap)F.matcap.value=D.matcap}function R(F,D){let _=Q.get(D).light;F.referencePosition.value.setFromMatrixPosition(_.matrixWorld),F.nearDistance.value=_.shadow.camera.near,F.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function IW(J,Q,$,Z){let K={},U={},Y=[],N=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function X(_,V){let z=V.program;Z.uniformBlockBinding(_,z)}function q(_,V){let z=K[_.id];if(z===void 0)G(_),z=E(_),K[_.id]=z,_.addEventListener("dispose",F);let P=V.program;Z.updateUBOMapping(_,P);let L=Q.render.frame;if(U[_.id]!==L)W(_),U[_.id]=L}function E(_){let V=O();_.__bindingPointIndex=V;let z=J.createBuffer(),P=_.__size,L=_.usage;return J.bindBuffer(J.UNIFORM_BUFFER,z),J.bufferData(J.UNIFORM_BUFFER,P,L),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,V,z),z}function O(){for(let _=0;_<N;_++)if(Y.indexOf(_)===-1)return Y.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function W(_){let V=K[_.id],z=_.uniforms,P=_.__cache;J.bindBuffer(J.UNIFORM_BUFFER,V);for(let L=0,I=z.length;L<I;L++){let y=Array.isArray(z[L])?z[L]:[z[L]];for(let M=0,k=y.length;M<k;M++){let T=y[M];if(H(T,L,M,P)===!0){let x=T.__offset,f=Array.isArray(T.value)?T.value:[T.value],p=0;for(let d=0;d<f.length;d++){let c=f[d],t=R(c);if(typeof c==="number"||typeof c==="boolean")T.__data[0]=c,J.bufferSubData(J.UNIFORM_BUFFER,x+p,T.__data);else if(c.isMatrix3)T.__data[0]=c.elements[0],T.__data[1]=c.elements[1],T.__data[2]=c.elements[2],T.__data[3]=0,T.__data[4]=c.elements[3],T.__data[5]=c.elements[4],T.__data[6]=c.elements[5],T.__data[7]=0,T.__data[8]=c.elements[6],T.__data[9]=c.elements[7],T.__data[10]=c.elements[8],T.__data[11]=0;else c.toArray(T.__data,p),p+=t.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,x,T.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function H(_,V,z,P){let L=_.value,I=V+"_"+z;if(P[I]===void 0){if(typeof L==="number"||typeof L==="boolean")P[I]=L;else P[I]=L.clone();return!0}else{let y=P[I];if(typeof L==="number"||typeof L==="boolean"){if(y!==L)return P[I]=L,!0}else if(y.equals(L)===!1)return y.copy(L),!0}return!1}function G(_){let V=_.uniforms,z=0,P=16;for(let I=0,y=V.length;I<y;I++){let M=Array.isArray(V[I])?V[I]:[V[I]];for(let k=0,T=M.length;k<T;k++){let x=M[k],f=Array.isArray(x.value)?x.value:[x.value];for(let p=0,d=f.length;p<d;p++){let c=f[p],t=R(c),l=z%P,r=l%t.boundary,$0=l+r;if(z+=r,$0!==0&&P-$0<t.storage)z+=P-$0;x.__data=new Float32Array(t.storage/Float32Array.BYTES_PER_ELEMENT),x.__offset=z,z+=t.storage}}}let L=z%P;if(L>0)z+=P-L;return _.__size=z,_.__cache={},this}function R(_){let V={boundary:0,storage:0};if(typeof _==="number"||typeof _==="boolean")V.boundary=4,V.storage=4;else if(_.isVector2)V.boundary=8,V.storage=8;else if(_.isVector3||_.isColor)V.boundary=16,V.storage=12;else if(_.isVector4)V.boundary=16,V.storage=16;else if(_.isMatrix3)V.boundary=48,V.storage=48;else if(_.isMatrix4)V.boundary=64,V.storage=64;else if(_.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_);return V}function F(_){let V=_.target;V.removeEventListener("dispose",F);let z=Y.indexOf(V.__bindingPointIndex);Y.splice(z,1),J.deleteBuffer(K[V.id]),delete K[V.id],delete U[V.id]}function D(){for(let _ in K)J.deleteBuffer(K[_]);Y=[],K={},U={}}return{bind:X,update:q,dispose:D}}class UK{constructor(J={}){let{canvas:Q=dU(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:U=!1,antialias:Y=!1,premultipliedAlpha:N=!0,preserveDrawingBuffer:X=!1,powerPreference:q="default",failIfMajorPerformanceCaveat:E=!1,reverseDepthBuffer:O=!1}=J;this.isWebGLRenderer=!0;let W;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");W=$.getContextAttributes().alpha}else W=U;let H=new Uint32Array(4),G=new Int32Array(4),R=null,F=null,D=[],_=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=F6,this.toneMapping=j6,this.toneMappingExposure=1;let V=this,z=!1,P=0,L=0,I=null,y=-1,M=null,k=new B8,T=new B8,x=null,f=new F8(0),p=0,d=Q.width,c=Q.height,t=1,l=null,r=null,$0=new B8(0,0,d,c),Z0=new B8(0,0,d,c),R0=!1,o=new y7,X0=!1,k0=!1;this.transmissionResolutionScale=1;let H0=new I8,N0=new I8,z0=new A,c0=new B8,b0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J0=!1;function E0(){return I===null?t:1}let w=$;function L0(C,m){return Q.getContext(C,m)}try{let C={alpha:!0,depth:Z,stencil:K,antialias:Y,premultipliedAlpha:N,preserveDrawingBuffer:X,powerPreference:q,failIfMajorPerformanceCaveat:E};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${uK}`);if(Q.addEventListener("webglcontextlost",Q0,!1),Q.addEventListener("webglcontextrestored",K0,!1),Q.addEventListener("webglcontextcreationerror",A0,!1),w===null){if(w=L0("webgl2",C),w===null)if(L0("webgl2"))throw new Error("Error creating WebGL context with your selected attributes.");else throw new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let W0,I0,U0,l0,G0,y0,v,B,s,Y0,q0,e,n0,B0,j0,i0,F0,P0,Z8,m0,v0,t0,Q8,z8;function g(){if(W0=new pX(w),W0.init(),t0=new GW(w,W0),I0=new vX(w,W0,J,t0),U0=new DW(w,W0),I0.reverseDepthBuffer&&O)U0.buffers.depth.setReversed(!0);l0=new dX(w),G0=new $W,y0=new VW(w,W0,U0,G0,I0,t0,l0),v=new xX(V),B=new gX(V),s=new aY(w),Q8=new jX(w,s),Y0=new mX(w,s,l0,Q8),q0=new cX(w,Y0,s,l0),Z8=new lX(w,I0,y0),i0=new fX(G0),e=new QW(V,v,B,W0,I0,Q8,i0),n0=new _W(V,G0),B0=new KW,j0=new EW(W0),P0=new SX(V,v,B,U0,q0,W,N),F0=new FW(V,q0,I0),z8=new IW(w,l0,I0,U0),m0=new yX(w,W0,l0),v0=new uX(w,W0,l0),l0.programs=e.programs,V.capabilities=I0,V.extensions=W0,V.properties=G0,V.renderLists=B0,V.shadowMap=F0,V.state=U0,V.info=l0}g();let D0=new h1(V,w);this.xr=D0,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let C=W0.get("WEBGL_lose_context");if(C)C.loseContext()},this.forceContextRestore=function(){let C=W0.get("WEBGL_lose_context");if(C)C.restoreContext()},this.getPixelRatio=function(){return t},this.setPixelRatio=function(C){if(C===void 0)return;t=C,this.setSize(d,c,!1)},this.getSize=function(C){return C.set(d,c)},this.setSize=function(C,m,n=!0){if(D0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(d=C,c=m,Q.width=Math.floor(C*t),Q.height=Math.floor(m*t),n===!0)Q.style.width=C+"px",Q.style.height=m+"px";this.setViewport(0,0,C,m)},this.getDrawingBufferSize=function(C){return C.set(d*t,c*t).floor()},this.setDrawingBufferSize=function(C,m,n){d=C,c=m,t=n,Q.width=Math.floor(C*n),Q.height=Math.floor(m*n),this.setViewport(0,0,C,m)},this.getCurrentViewport=function(C){return C.copy(k)},this.getViewport=function(C){return C.copy($0)},this.setViewport=function(C,m,n,h){if(C.isVector4)$0.set(C.x,C.y,C.z,C.w);else $0.set(C,m,n,h);U0.viewport(k.copy($0).multiplyScalar(t).round())},this.getScissor=function(C){return C.copy(Z0)},this.setScissor=function(C,m,n,h){if(C.isVector4)Z0.set(C.x,C.y,C.z,C.w);else Z0.set(C,m,n,h);U0.scissor(T.copy(Z0).multiplyScalar(t).round())},this.getScissorTest=function(){return R0},this.setScissorTest=function(C){U0.setScissorTest(R0=C)},this.setOpaqueSort=function(C){l=C},this.setTransparentSort=function(C){r=C},this.getClearColor=function(C){return C.copy(P0.getClearColor())},this.setClearColor=function(){P0.setClearColor.apply(P0,arguments)},this.getClearAlpha=function(){return P0.getClearAlpha()},this.setClearAlpha=function(){P0.setClearAlpha.apply(P0,arguments)},this.clear=function(C=!0,m=!0,n=!0){let h=0;if(C){let u=!1;if(I!==null){let O0=I.texture.format;u=O0===n$||O0===c$||O0===l$}if(u){let O0=I.texture.type,_0=O0===r6||O0===iJ||O0===A7||O0===oJ||O0===u$||O0===d$,x0=P0.getClearColor(),M0=P0.getClearAlpha(),o0=x0.r,a0=x0.g,g0=x0.b;if(_0)H[0]=o0,H[1]=a0,H[2]=g0,H[3]=M0,w.clearBufferuiv(w.COLOR,0,H);else G[0]=o0,G[1]=a0,G[2]=g0,G[3]=M0,w.clearBufferiv(w.COLOR,0,G)}else h|=w.COLOR_BUFFER_BIT}if(m)h|=w.DEPTH_BUFFER_BIT;if(n)h|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);w.clear(h)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",Q0,!1),Q.removeEventListener("webglcontextrestored",K0,!1),Q.removeEventListener("webglcontextcreationerror",A0,!1),P0.dispose(),B0.dispose(),j0.dispose(),G0.dispose(),v.dispose(),B.dispose(),q0.dispose(),Q8.dispose(),z8.dispose(),e.dispose(),D0.dispose(),D0.removeEventListener("sessionstart",V8),D0.removeEventListener("sessionend",q9),i8.stop()};function Q0(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function K0(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let C=l0.autoReset,m=F0.enabled,n=F0.autoUpdate,h=F0.needsUpdate,u=F0.type;g(),l0.autoReset=C,F0.enabled=m,F0.autoUpdate=n,F0.needsUpdate=h,F0.type=u}function A0(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function C0(C){let m=C.target;m.removeEventListener("dispose",C0),e0(m)}function e0(C){E8(C),G0.remove(C)}function E8(C){let m=G0.get(C).programs;if(m!==void 0){if(m.forEach(function(n){e.releaseProgram(n)}),C.isShaderMaterial)e.releaseShaderCache(C)}}this.renderBufferDirect=function(C,m,n,h,u,O0){if(m===null)m=b0;let _0=u.isMesh&&u.matrixWorld.determinant()<0,x0=B9(C,m,n,h,u);U0.setMaterial(h,_0);let M0=n.index,o0=1;if(h.wireframe===!0){if(M0=Y0.getWireframeAttribute(n),M0===void 0)return;o0=2}let a0=n.drawRange,g0=n.attributes.position,$8=a0.start*o0,U8=(a0.start+a0.count)*o0;if(O0!==null)$8=Math.max($8,O0.start*o0),U8=Math.min(U8,(O0.start+O0.count)*o0);if(M0!==null)$8=Math.max($8,0),U8=Math.min(U8,M0.count);else if(g0!==void 0&&g0!==null)$8=Math.max($8,0),U8=Math.min(U8,g0.count);let O8=U8-$8;if(O8<0||O8===1/0)return;Q8.setup(u,h,x0,n,M0);let k8,W8=m0;if(M0!==null)k8=s.get(M0),W8=v0,W8.setIndex(k8);if(u.isMesh)if(h.wireframe===!0)U0.setLineWidth(h.wireframeLinewidth*E0()),W8.setMode(w.LINES);else W8.setMode(w.TRIANGLES);else if(u.isLine){let w0=h.linewidth;if(w0===void 0)w0=1;if(U0.setLineWidth(w0*E0()),u.isLineSegments)W8.setMode(w.LINES);else if(u.isLineLoop)W8.setMode(w.LINE_LOOP);else W8.setMode(w.LINE_STRIP)}else if(u.isPoints)W8.setMode(w.POINTS);else if(u.isSprite)W8.setMode(w.TRIANGLES);if(u.isBatchedMesh)if(u._multiDrawInstances!==null)W8.renderMultiDrawInstances(u._multiDrawStarts,u._multiDrawCounts,u._multiDrawCount,u._multiDrawInstances);else if(!W0.get("WEBGL_multi_draw")){let{_multiDrawStarts:w0,_multiDrawCounts:S8,_multiDrawCount:K8}=u,T8=M0?s.get(M0).bytesPerElement:1,o8=G0.get(h).currentProgram.getUniforms();for(let c8=0;c8<K8;c8++)o8.setValue(w,"_gl_DrawID",c8),W8.render(w0[c8]/T8,S8[c8])}else W8.renderMultiDraw(u._multiDrawStarts,u._multiDrawCounts,u._multiDrawCount);else if(u.isInstancedMesh)W8.renderInstances($8,O8,u.count);else if(n.isInstancedBufferGeometry){let w0=n._maxInstanceCount!==void 0?n._maxInstanceCount:1/0,S8=Math.min(n.instanceCount,w0);W8.renderInstances($8,O8,S8)}else W8.render($8,O8)};function T0(C,m,n){if(C.transparent===!0&&C.side===N9&&C.forceSinglePass===!1)C.side=T9,C.needsUpdate=!0,X9(C,m,n),C.side=a6,C.needsUpdate=!0,X9(C,m,n),C.side=N9;else X9(C,m,n)}this.compile=function(C,m,n=null){if(n===null)n=C;if(F=j0.get(n),F.init(m),_.push(F),n.traverseVisible(function(u){if(u.isLight&&u.layers.test(m.layers)){if(F.pushLight(u),u.castShadow)F.pushShadow(u)}}),C!==n)C.traverseVisible(function(u){if(u.isLight&&u.layers.test(m.layers)){if(F.pushLight(u),u.castShadow)F.pushShadow(u)}});F.setupLights();let h=new Set;return C.traverse(function(u){if(!(u.isMesh||u.isPoints||u.isLine||u.isSprite))return;let O0=u.material;if(O0)if(Array.isArray(O0))for(let _0=0;_0<O0.length;_0++){let x0=O0[_0];T0(x0,n,u),h.add(x0)}else T0(O0,n,u),h.add(O0)}),_.pop(),F=null,h},this.compileAsync=function(C,m,n=null){let h=this.compile(C,m,n);return new Promise((u)=>{function O0(){if(h.forEach(function(_0){if(G0.get(_0).currentProgram.isReady())h.delete(_0)}),h.size===0){u(C);return}setTimeout(O0,10)}if(W0.get("KHR_parallel_shader_compile")!==null)O0();else setTimeout(O0,10)})};let s0=null;function p8(C){if(s0)s0(C)}function V8(){i8.stop()}function q9(){i8.start()}let i8=new P1;if(i8.setAnimationLoop(p8),typeof self!=="undefined")i8.setContext(self);this.setAnimationLoop=function(C){s0=C,D0.setAnimationLoop(C),C===null?i8.stop():i8.start()},D0.addEventListener("sessionstart",V8),D0.addEventListener("sessionend",q9),this.render=function(C,m){if(m!==void 0&&m.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(C.matrixWorldAutoUpdate===!0)C.updateMatrixWorld();if(m.parent===null&&m.matrixWorldAutoUpdate===!0)m.updateMatrixWorld();if(D0.enabled===!0&&D0.isPresenting===!0){if(D0.cameraAutoUpdate===!0)D0.updateCamera(m);m=D0.getCamera()}if(C.isScene===!0)C.onBeforeRender(V,C,m,I);if(F=j0.get(C,_.length),F.init(m),_.push(F),N0.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),o.setFromProjectionMatrix(N0),k0=this.localClippingEnabled,X0=i0.init(this.clippingPlanes,k0),R=B0.get(C,D.length),R.init(),D.push(R),D0.enabled===!0&&D0.isPresenting===!0){let O0=V.xr.getDepthSensingMesh();if(O0!==null)f0(O0,m,-1/0,V.sortObjects)}if(f0(C,m,0,V.sortObjects),R.finish(),V.sortObjects===!0)R.sort(l,r);if(J0=D0.enabled===!1||D0.isPresenting===!1||D0.hasDepthSensing()===!1,J0)P0.addToRenderList(R,C);if(this.info.render.frame++,X0===!0)i0.beginShadows();let n=F.state.shadowsArray;if(F0.render(n,C,m),X0===!0)i0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:h,transmissive:u}=R;if(F.setupLights(),m.isArrayCamera){let O0=m.cameras;if(u.length>0)for(let _0=0,x0=O0.length;_0<x0;_0++){let M0=O0[_0];$9(h,u,C,M0)}if(J0)P0.render(C);for(let _0=0,x0=O0.length;_0<x0;_0++){let M0=O0[_0];m8(R,C,M0,M0.viewport)}}else{if(u.length>0)$9(h,u,C,m);if(J0)P0.render(C);m8(R,C,m)}if(I!==null&&L===0)y0.updateMultisampleRenderTarget(I),y0.updateRenderTargetMipmap(I);if(C.isScene===!0)C.onAfterRender(V,C,m);if(Q8.resetDefaultState(),y=-1,M=null,_.pop(),_.length>0){if(F=_[_.length-1],X0===!0)i0.setGlobalState(V.clippingPlanes,F.state.camera)}else F=null;if(D.pop(),D.length>0)R=D[D.length-1];else R=null};function f0(C,m,n,h){if(C.visible===!1)return;if(C.layers.test(m.layers)){if(C.isGroup)n=C.renderOrder;else if(C.isLOD){if(C.autoUpdate===!0)C.update(m)}else if(C.isLight){if(F.pushLight(C),C.castShadow)F.pushShadow(C)}else if(C.isSprite){if(!C.frustumCulled||o.intersectsSprite(C)){if(h)c0.setFromMatrixPosition(C.matrixWorld).applyMatrix4(N0);let _0=q0.update(C),x0=C.material;if(x0.visible)R.push(C,_0,x0,n,c0.z,null)}}else if(C.isMesh||C.isLine||C.isPoints){if(!C.frustumCulled||o.intersectsObject(C)){let _0=q0.update(C),x0=C.material;if(h){if(C.boundingSphere!==void 0){if(C.boundingSphere===null)C.computeBoundingSphere();c0.copy(C.boundingSphere.center)}else{if(_0.boundingSphere===null)_0.computeBoundingSphere();c0.copy(_0.boundingSphere.center)}c0.applyMatrix4(C.matrixWorld).applyMatrix4(N0)}if(Array.isArray(x0)){let M0=_0.groups;for(let o0=0,a0=M0.length;o0<a0;o0++){let g0=M0[o0],$8=x0[g0.materialIndex];if($8&&$8.visible)R.push(C,_0,$8,n,c0.z,g0)}}else if(x0.visible)R.push(C,_0,x0,n,c0.z,null)}}}let O0=C.children;for(let _0=0,x0=O0.length;_0<x0;_0++)f0(O0[_0],m,n,h)}function m8(C,m,n,h){let{opaque:u,transmissive:O0,transparent:_0}=C;if(F.setupLightsView(n),X0===!0)i0.setGlobalState(V.clippingPlanes,n);if(h)U0.viewport(k.copy(h));if(u.length>0)D9(u,m,n);if(O0.length>0)D9(O0,m,n);if(_0.length>0)D9(_0,m,n);U0.buffers.depth.setTest(!0),U0.buffers.depth.setMask(!0),U0.buffers.color.setMask(!0),U0.setPolygonOffset(!1)}function $9(C,m,n,h){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[h.id]===void 0)F.state.transmissionRenderTarget[h.id]=new v6(1,1,{generateMipmaps:!0,type:W0.has("EXT_color_buffer_half_float")||W0.has("EXT_color_buffer_float")?W6:r6,minFilter:sJ,samples:4,stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:D8.workingColorSpace});let O0=F.state.transmissionRenderTarget[h.id],_0=h.viewport||k;O0.setSize(_0.z*V.transmissionResolutionScale,_0.w*V.transmissionResolutionScale);let x0=V.getRenderTarget();if(V.setRenderTarget(O0),V.getClearColor(f),p=V.getClearAlpha(),p<1)V.setClearColor(16777215,0.5);if(V.clear(),J0)P0.render(n);let M0=V.toneMapping;V.toneMapping=j6;let o0=h.viewport;if(h.viewport!==void 0)h.viewport=void 0;if(F.setupLightsView(h),X0===!0)i0.setGlobalState(V.clippingPlanes,h);if(D9(C,n,h),y0.updateMultisampleRenderTarget(O0),y0.updateRenderTargetMipmap(O0),W0.has("WEBGL_multisampled_render_to_texture")===!1){let a0=!1;for(let g0=0,$8=m.length;g0<$8;g0++){let U8=m[g0],O8=U8.object,k8=U8.geometry,W8=U8.material,w0=U8.group;if(W8.side===N9&&O8.layers.test(h.layers)){let S8=W8.side;W8.side=T9,W8.needsUpdate=!0,x9(O8,n,h,k8,W8,w0),W8.side=S8,W8.needsUpdate=!0,a0=!0}}if(a0===!0)y0.updateMultisampleRenderTarget(O0),y0.updateRenderTargetMipmap(O0)}if(V.setRenderTarget(x0),V.setClearColor(f,p),o0!==void 0)h.viewport=o0;V.toneMapping=M0}function D9(C,m,n){let h=m.isScene===!0?m.overrideMaterial:null;for(let u=0,O0=C.length;u<O0;u++){let _0=C[u],x0=_0.object,M0=_0.geometry,o0=h===null?_0.material:h,a0=_0.group;if(x0.layers.test(n.layers))x9(x0,m,n,M0,o0,a0)}}function x9(C,m,n,h,u,O0){if(C.onBeforeRender(V,m,n,h,u,O0),C.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),u.onBeforeRender(V,m,n,h,C,O0),u.transparent===!0&&u.side===N9&&u.forceSinglePass===!1)u.side=T9,u.needsUpdate=!0,V.renderBufferDirect(n,m,h,u,C,O0),u.side=a6,u.needsUpdate=!0,V.renderBufferDirect(n,m,h,u,C,O0),u.side=N9;else V.renderBufferDirect(n,m,h,u,C,O0);C.onAfterRender(V,m,n,h,u,O0)}function X9(C,m,n){if(m.isScene!==!0)m=b0;let h=G0.get(C),u=F.state.lights,O0=F.state.shadowsArray,_0=u.state.version,x0=e.getParameters(C,u.state,O0,m,n),M0=e.getProgramCacheKey(x0),o0=h.programs;if(h.environment=C.isMeshStandardMaterial?m.environment:null,h.fog=m.fog,h.envMap=(C.isMeshStandardMaterial?B:v).get(C.envMap||h.environment),h.envMapRotation=h.environment!==null&&C.envMap===null?m.environmentRotation:C.envMapRotation,o0===void 0)C.addEventListener("dispose",C0),o0=new Map,h.programs=o0;let a0=o0.get(M0);if(a0!==void 0){if(h.currentProgram===a0&&h.lightsStateVersion===_0)return M8(C,x0),a0}else x0.uniforms=e.getUniforms(C),C.onBeforeCompile(x0,V),a0=e.acquireProgram(x0,M0),o0.set(M0,a0),h.uniforms=x0.uniforms;let g0=h.uniforms;if(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)g0.clippingPlanes=i0.uniform;if(M8(C,x0),h.needsLights=V9(C),h.lightsStateVersion=_0,h.needsLights)g0.ambientLightColor.value=u.state.ambient,g0.lightProbe.value=u.state.probe,g0.directionalLights.value=u.state.directional,g0.directionalLightShadows.value=u.state.directionalShadow,g0.spotLights.value=u.state.spot,g0.spotLightShadows.value=u.state.spotShadow,g0.rectAreaLights.value=u.state.rectArea,g0.ltc_1.value=u.state.rectAreaLTC1,g0.ltc_2.value=u.state.rectAreaLTC2,g0.pointLights.value=u.state.point,g0.pointLightShadows.value=u.state.pointShadow,g0.hemisphereLights.value=u.state.hemi,g0.directionalShadowMap.value=u.state.directionalShadowMap,g0.directionalShadowMatrix.value=u.state.directionalShadowMatrix,g0.spotShadowMap.value=u.state.spotShadowMap,g0.spotLightMatrix.value=u.state.spotLightMatrix,g0.spotLightMap.value=u.state.spotLightMap,g0.pointShadowMap.value=u.state.pointShadowMap,g0.pointShadowMatrix.value=u.state.pointShadowMatrix;return h.currentProgram=a0,h.uniformsList=null,a0}function E9(C){if(C.uniformsList===null){let m=C.currentProgram.getUniforms();C.uniformsList=g7.seqWithValue(m.seq,C.uniforms)}return C.uniformsList}function M8(C,m){let n=G0.get(C);n.outputColorSpace=m.outputColorSpace,n.batching=m.batching,n.batchingColor=m.batchingColor,n.instancing=m.instancing,n.instancingColor=m.instancingColor,n.instancingMorph=m.instancingMorph,n.skinning=m.skinning,n.morphTargets=m.morphTargets,n.morphNormals=m.morphNormals,n.morphColors=m.morphColors,n.morphTargetsCount=m.morphTargetsCount,n.numClippingPlanes=m.numClippingPlanes,n.numIntersection=m.numClipIntersection,n.vertexAlphas=m.vertexAlphas,n.vertexTangents=m.vertexTangents,n.toneMapping=m.toneMapping}function B9(C,m,n,h,u){if(m.isScene!==!0)m=b0;y0.resetTextureUnits();let O0=m.fog,_0=h.isMeshStandardMaterial?m.environment:null,x0=I===null?V.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:OJ,M0=(h.isMeshStandardMaterial?B:v).get(h.envMap||_0),o0=h.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,a0=!!n.attributes.tangent&&(!!h.normalMap||h.anisotropy>0),g0=!!n.morphAttributes.position,$8=!!n.morphAttributes.normal,U8=!!n.morphAttributes.color,O8=j6;if(h.toneMapped){if(I===null||I.isXRRenderTarget===!0)O8=V.toneMapping}let k8=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,W8=k8!==void 0?k8.length:0,w0=G0.get(h),S8=F.state.lights;if(X0===!0){if(k0===!0||C!==M){let d8=C===M&&h.id===y;i0.setState(h,C,d8)}}let K8=!1;if(h.version===w0.__version){if(w0.needsLights&&w0.lightsStateVersion!==S8.state.version)K8=!0;else if(w0.outputColorSpace!==x0)K8=!0;else if(u.isBatchedMesh&&w0.batching===!1)K8=!0;else if(!u.isBatchedMesh&&w0.batching===!0)K8=!0;else if(u.isBatchedMesh&&w0.batchingColor===!0&&u.colorTexture===null)K8=!0;else if(u.isBatchedMesh&&w0.batchingColor===!1&&u.colorTexture!==null)K8=!0;else if(u.isInstancedMesh&&w0.instancing===!1)K8=!0;else if(!u.isInstancedMesh&&w0.instancing===!0)K8=!0;else if(u.isSkinnedMesh&&w0.skinning===!1)K8=!0;else if(!u.isSkinnedMesh&&w0.skinning===!0)K8=!0;else if(u.isInstancedMesh&&w0.instancingColor===!0&&u.instanceColor===null)K8=!0;else if(u.isInstancedMesh&&w0.instancingColor===!1&&u.instanceColor!==null)K8=!0;else if(u.isInstancedMesh&&w0.instancingMorph===!0&&u.morphTexture===null)K8=!0;else if(u.isInstancedMesh&&w0.instancingMorph===!1&&u.morphTexture!==null)K8=!0;else if(w0.envMap!==M0)K8=!0;else if(h.fog===!0&&w0.fog!==O0)K8=!0;else if(w0.numClippingPlanes!==void 0&&(w0.numClippingPlanes!==i0.numPlanes||w0.numIntersection!==i0.numIntersection))K8=!0;else if(w0.vertexAlphas!==o0)K8=!0;else if(w0.vertexTangents!==a0)K8=!0;else if(w0.morphTargets!==g0)K8=!0;else if(w0.morphNormals!==$8)K8=!0;else if(w0.morphColors!==U8)K8=!0;else if(w0.toneMapping!==O8)K8=!0;else if(w0.morphTargetsCount!==W8)K8=!0}else K8=!0,w0.__version=h.version;let T8=w0.currentProgram;if(K8===!0)T8=X9(h,m,u);let o8=!1,c8=!1,C9=!1,G8=T8.getUniforms(),h8=w0.uniforms;if(U0.useProgram(T8.program))o8=!0,c8=!0,C9=!0;if(h.id!==y)y=h.id,c8=!0;if(o8||M!==C){if(U0.buffers.depth.getReversed())H0.copy(C.projectionMatrix),cU(H0),nU(H0),G8.setValue(w,"projectionMatrix",H0);else G8.setValue(w,"projectionMatrix",C.projectionMatrix);G8.setValue(w,"viewMatrix",C.matrixWorldInverse);let b8=G8.map.cameraPosition;if(b8!==void 0)b8.setValue(w,z0.setFromMatrixPosition(C.matrixWorld));if(I0.logarithmicDepthBuffer)G8.setValue(w,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2));if(h.isMeshPhongMaterial||h.isMeshToonMaterial||h.isMeshLambertMaterial||h.isMeshBasicMaterial||h.isMeshStandardMaterial||h.isShaderMaterial)G8.setValue(w,"isOrthographic",C.isOrthographicCamera===!0);if(M!==C)M=C,c8=!0,C9=!0}if(u.isSkinnedMesh){G8.setOptional(w,u,"bindMatrix"),G8.setOptional(w,u,"bindMatrixInverse");let d8=u.skeleton;if(d8){if(d8.boneTexture===null)d8.computeBoneTexture();G8.setValue(w,"boneTexture",d8.boneTexture,y0)}}if(u.isBatchedMesh){if(G8.setOptional(w,u,"batchingTexture"),G8.setValue(w,"batchingTexture",u._matricesTexture,y0),G8.setOptional(w,u,"batchingIdTexture"),G8.setValue(w,"batchingIdTexture",u._indirectTexture,y0),G8.setOptional(w,u,"batchingColorTexture"),u._colorsTexture!==null)G8.setValue(w,"batchingColorTexture",u._colorsTexture,y0)}let u8=n.morphAttributes;if(u8.position!==void 0||u8.normal!==void 0||u8.color!==void 0)Z8.update(u,n,T8);if(c8||w0.receiveShadow!==u.receiveShadow)w0.receiveShadow=u.receiveShadow,G8.setValue(w,"receiveShadow",u.receiveShadow);if(h.isMeshGouraudMaterial&&h.envMap!==null)h8.envMap.value=M0,h8.flipEnvMap.value=M0.isCubeTexture&&M0.isRenderTargetTexture===!1?-1:1;if(h.isMeshStandardMaterial&&h.envMap===null&&m.environment!==null)h8.envMapIntensity.value=m.environmentIntensity;if(c8){if(G8.setValue(w,"toneMappingExposure",V.toneMappingExposure),w0.needsLights)S9(h8,C9);if(O0&&h.fog===!0)n0.refreshFogUniforms(h8,O0);n0.refreshMaterialUniforms(h8,h,t,c,F.state.transmissionRenderTarget[C.id]),g7.upload(w,E9(w0),h8,y0)}if(h.isShaderMaterial&&h.uniformsNeedUpdate===!0)g7.upload(w,E9(w0),h8,y0),h.uniformsNeedUpdate=!1;if(h.isSpriteMaterial)G8.setValue(w,"center",u.center);if(G8.setValue(w,"modelViewMatrix",u.modelViewMatrix),G8.setValue(w,"normalMatrix",u.normalMatrix),G8.setValue(w,"modelMatrix",u.matrixWorld),h.isShaderMaterial||h.isRawShaderMaterial){let d8=h.uniformsGroups;for(let b8=0,p0=d8.length;b8<p0;b8++){let J8=d8[b8];z8.update(J8,T8),z8.bind(J8,T8)}}return T8}function S9(C,m){C.ambientLightColor.needsUpdate=m,C.lightProbe.needsUpdate=m,C.directionalLights.needsUpdate=m,C.directionalLightShadows.needsUpdate=m,C.pointLights.needsUpdate=m,C.pointLightShadows.needsUpdate=m,C.spotLights.needsUpdate=m,C.spotLightShadows.needsUpdate=m,C.rectAreaLights.needsUpdate=m,C.hemisphereLights.needsUpdate=m}function V9(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,m,n){G0.get(C.texture).__webglTexture=m,G0.get(C.depthTexture).__webglTexture=n;let h=G0.get(C);if(h.__hasExternalTextures=!0,h.__autoAllocateDepthBuffer=n===void 0,!h.__autoAllocateDepthBuffer){if(W0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),h.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(C,m){let n=G0.get(C);n.__webglFramebuffer=m,n.__useDefaultFramebuffer=m===void 0};let Z9=w.createFramebuffer();this.setRenderTarget=function(C,m=0,n=0){I=C,P=m,L=n;let h=!0,u=null,O0=!1,_0=!1;if(C){let M0=G0.get(C);if(M0.__useDefaultFramebuffer!==void 0)U0.bindFramebuffer(w.FRAMEBUFFER,null),h=!1;else if(M0.__webglFramebuffer===void 0)y0.setupRenderTarget(C);else if(M0.__hasExternalTextures)y0.rebindTextures(C,G0.get(C.texture).__webglTexture,G0.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let g0=C.depthTexture;if(M0.__boundDepthTexture!==g0){if(g0!==null&&G0.has(g0)&&(C.width!==g0.image.width||C.height!==g0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y0.setupDepthRenderbuffer(C)}}let o0=C.texture;if(o0.isData3DTexture||o0.isDataArrayTexture||o0.isCompressedArrayTexture)_0=!0;let a0=G0.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget){if(Array.isArray(a0[m]))u=a0[m][n];else u=a0[m];O0=!0}else if(C.samples>0&&y0.useMultisampledRTT(C)===!1)u=G0.get(C).__webglMultisampledFramebuffer;else if(Array.isArray(a0))u=a0[n];else u=a0;k.copy(C.viewport),T.copy(C.scissor),x=C.scissorTest}else k.copy($0).multiplyScalar(t).floor(),T.copy(Z0).multiplyScalar(t).floor(),x=R0;if(n!==0)u=Z9;if(U0.bindFramebuffer(w.FRAMEBUFFER,u)&&h)U0.drawBuffers(C,u);if(U0.viewport(k),U0.scissor(T),U0.setScissorTest(x),O0){let M0=G0.get(C.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+m,M0.__webglTexture,n)}else if(_0){let M0=G0.get(C.texture),o0=m;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,M0.__webglTexture,n,o0)}else if(C!==null&&n!==0){let M0=G0.get(C.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,M0.__webglTexture,n)}y=-1},this.readRenderTargetPixels=function(C,m,n,h,u,O0,_0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let x0=G0.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_0!==void 0)x0=x0[_0];if(x0){U0.bindFramebuffer(w.FRAMEBUFFER,x0);try{let M0=C.texture,o0=M0.format,a0=M0.type;if(!I0.textureFormatReadable(o0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!I0.textureTypeReadable(a0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(m>=0&&m<=C.width-h&&(n>=0&&n<=C.height-u))w.readPixels(m,n,h,u,t0.convert(o0),t0.convert(a0),O0)}finally{let M0=I!==null?G0.get(I).__webglFramebuffer:null;U0.bindFramebuffer(w.FRAMEBUFFER,M0)}}},this.readRenderTargetPixelsAsync=async function(C,m,n,h,u,O0,_0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let x0=G0.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_0!==void 0)x0=x0[_0];if(x0){let M0=C.texture,o0=M0.format,a0=M0.type;if(!I0.textureFormatReadable(o0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!I0.textureTypeReadable(a0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(m>=0&&m<=C.width-h&&(n>=0&&n<=C.height-u)){U0.bindFramebuffer(w.FRAMEBUFFER,x0);let g0=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,g0),w.bufferData(w.PIXEL_PACK_BUFFER,O0.byteLength,w.STREAM_READ),w.readPixels(m,n,h,u,t0.convert(o0),t0.convert(a0),0);let $8=I!==null?G0.get(I).__webglFramebuffer:null;U0.bindFramebuffer(w.FRAMEBUFFER,$8);let U8=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await lU(w,U8,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,g0),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,O0),w.deleteBuffer(g0),w.deleteSync(U8),O0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,m=null,n=0){if(C.isTexture!==!0)HJ("WebGLRenderer: copyFramebufferToTexture function signature has changed."),m=arguments[0]||null,C=arguments[1];let h=Math.pow(2,-n),u=Math.floor(C.image.width*h),O0=Math.floor(C.image.height*h),_0=m!==null?m.x:0,x0=m!==null?m.y:0;y0.setTexture2D(C,0),w.copyTexSubImage2D(w.TEXTURE_2D,n,0,0,_0,x0,u,O0),U0.unbindTexture()};let b9=w.createFramebuffer(),M6=w.createFramebuffer();if(this.copyTextureToTexture=function(C,m,n=null,h=null,u=0,O0=null){if(C.isTexture!==!0)HJ("WebGLRenderer: copyTextureToTexture function signature has changed."),h=arguments[0]||null,C=arguments[1],m=arguments[2],O0=arguments[3]||0,n=null;if(O0===null)if(u!==0)HJ("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),O0=u,u=0;else O0=0;let _0,x0,M0,o0,a0,g0,$8,U8,O8,k8=C.isCompressedTexture?C.mipmaps[O0]:C.image;if(n!==null)_0=n.max.x-n.min.x,x0=n.max.y-n.min.y,M0=n.isBox3?n.max.z-n.min.z:1,o0=n.min.x,a0=n.min.y,g0=n.isBox3?n.min.z:0;else{let u8=Math.pow(2,-u);if(_0=Math.floor(k8.width*u8),x0=Math.floor(k8.height*u8),C.isDataArrayTexture)M0=k8.depth;else if(C.isData3DTexture)M0=Math.floor(k8.depth*u8);else M0=1;o0=0,a0=0,g0=0}if(h!==null)$8=h.x,U8=h.y,O8=h.z;else $8=0,U8=0,O8=0;let W8=t0.convert(m.format),w0=t0.convert(m.type),S8;if(m.isData3DTexture)y0.setTexture3D(m,0),S8=w.TEXTURE_3D;else if(m.isDataArrayTexture||m.isCompressedArrayTexture)y0.setTexture2DArray(m,0),S8=w.TEXTURE_2D_ARRAY;else y0.setTexture2D(m,0),S8=w.TEXTURE_2D;w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,m.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,m.unpackAlignment);let K8=w.getParameter(w.UNPACK_ROW_LENGTH),T8=w.getParameter(w.UNPACK_IMAGE_HEIGHT),o8=w.getParameter(w.UNPACK_SKIP_PIXELS),c8=w.getParameter(w.UNPACK_SKIP_ROWS),C9=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,k8.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,k8.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,o0),w.pixelStorei(w.UNPACK_SKIP_ROWS,a0),w.pixelStorei(w.UNPACK_SKIP_IMAGES,g0);let G8=C.isDataArrayTexture||C.isData3DTexture,h8=m.isDataArrayTexture||m.isData3DTexture;if(C.isDepthTexture){let u8=G0.get(C),d8=G0.get(m),b8=G0.get(u8.__renderTarget),p0=G0.get(d8.__renderTarget);U0.bindFramebuffer(w.READ_FRAMEBUFFER,b8.__webglFramebuffer),U0.bindFramebuffer(w.DRAW_FRAMEBUFFER,p0.__webglFramebuffer);for(let J8=0;J8<M0;J8++){if(G8)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,G0.get(C).__webglTexture,u,g0+J8),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,G0.get(m).__webglTexture,O0,O8+J8);w.blitFramebuffer(o0,a0,_0,x0,$8,U8,_0,x0,w.DEPTH_BUFFER_BIT,w.NEAREST)}U0.bindFramebuffer(w.READ_FRAMEBUFFER,null),U0.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(u!==0||C.isRenderTargetTexture||G0.has(C)){let u8=G0.get(C),d8=G0.get(m);U0.bindFramebuffer(w.READ_FRAMEBUFFER,b9),U0.bindFramebuffer(w.DRAW_FRAMEBUFFER,M6);for(let b8=0;b8<M0;b8++){if(G8)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,u8.__webglTexture,u,g0+b8);else w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,u8.__webglTexture,u);if(h8)w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,d8.__webglTexture,O0,O8+b8);else w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,d8.__webglTexture,O0);if(u!==0)w.blitFramebuffer(o0,a0,_0,x0,$8,U8,_0,x0,w.COLOR_BUFFER_BIT,w.NEAREST);else if(h8)w.copyTexSubImage3D(S8,O0,$8,U8,O8+b8,o0,a0,_0,x0);else w.copyTexSubImage2D(S8,O0,$8,U8,o0,a0,_0,x0)}U0.bindFramebuffer(w.READ_FRAMEBUFFER,null),U0.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(h8)if(C.isDataTexture||C.isData3DTexture)w.texSubImage3D(S8,O0,$8,U8,O8,_0,x0,M0,W8,w0,k8.data);else if(m.isCompressedArrayTexture)w.compressedTexSubImage3D(S8,O0,$8,U8,O8,_0,x0,M0,W8,k8.data);else w.texSubImage3D(S8,O0,$8,U8,O8,_0,x0,M0,W8,w0,k8);else if(C.isDataTexture)w.texSubImage2D(w.TEXTURE_2D,O0,$8,U8,_0,x0,W8,w0,k8.data);else if(C.isCompressedTexture)w.compressedTexSubImage2D(w.TEXTURE_2D,O0,$8,U8,k8.width,k8.height,W8,k8.data);else w.texSubImage2D(w.TEXTURE_2D,O0,$8,U8,_0,x0,W8,w0,k8);if(w.pixelStorei(w.UNPACK_ROW_LENGTH,K8),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,T8),w.pixelStorei(w.UNPACK_SKIP_PIXELS,o8),w.pixelStorei(w.UNPACK_SKIP_ROWS,c8),w.pixelStorei(w.UNPACK_SKIP_IMAGES,C9),O0===0&&m.generateMipmaps)w.generateMipmap(S8);U0.unbindTexture()},this.copyTextureToTexture3D=function(C,m,n=null,h=null,u=0){if(C.isTexture!==!0)HJ("WebGLRenderer: copyTextureToTexture3D function signature has changed."),n=arguments[0]||null,h=arguments[1]||null,C=arguments[2],m=arguments[3],u=arguments[4]||0;return HJ('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,m,n,h,u)},this.initRenderTarget=function(C){if(G0.get(C).__webglFramebuffer===void 0)y0.setupRenderTarget(C)},this.initTexture=function(C){if(C.isCubeTexture)y0.setTextureCube(C,0);else if(C.isData3DTexture)y0.setTexture3D(C,0);else if(C.isDataArrayTexture||C.isCompressedArrayTexture)y0.setTexture2DArray(C,0);else y0.setTexture2D(C,0);U0.unbindTexture()},this.resetState=function(){P=0,L=0,I=null,U0.reset(),Q8.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return uU}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorspace=D8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=D8._getUnpackColorSpace()}}var g1={type:"change"},NK={type:"start"},m1={type:"end"},$$=new S7,p1=new $6,LW=Math.cos(70*v8.DEG2RAD),J9=new A,f9=2*Math.PI,w8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},YK=0.000001;class qK extends aQ{constructor(J,Q=null){super(J,Q);if(this.state=w8.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:i6.ROTATE,MIDDLE:i6.DOLLY,RIGHT:i6.PAN},this.touches={ONE:o6.ROTATE,TWO:o6.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new u9,this._lastTargetPosition=new A,this._quat=new u9().setFromUnitVectors(J.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new b7,this._sphericalDelta=new b7,this._scale=1,this._panOffset=new A,this._rotateStart=new V0,this._rotateEnd=new V0,this._rotateDelta=new V0,this._panStart=new V0,this._panEnd=new V0,this._panDelta=new V0,this._dollyStart=new V0,this._dollyEnd=new V0,this._dollyDelta=new V0,this._dollyDirection=new A,this._mouse=new V0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=CW.bind(this),this._onPointerDown=BW.bind(this),this._onPointerUp=PW.bind(this),this._onContextMenu=vW.bind(this),this._onMouseWheel=TW.bind(this),this._onKeyDown=SW.bind(this),this._onTouchStart=jW.bind(this),this._onTouchMove=yW.bind(this),this._onMouseDown=AW.bind(this),this._onMouseMove=wW.bind(this),this._interceptControlDown=fW.bind(this),this._interceptControlUp=xW.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(g1),this.update(),this.state=w8.NONE}update(J=null){let Q=this.object.position;if(J9.copy(Q).sub(this.target),J9.applyQuaternion(this._quat),this._spherical.setFromVector3(J9),this.autoRotate&&this.state===w8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite($)&&isFinite(Z)){if($<-Math.PI)$+=f9;else if($>Math.PI)$-=f9;if(Z<-Math.PI)Z+=f9;else if(Z>Math.PI)Z-=f9;if($<=Z)this._spherical.theta=Math.max($,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+Z)/2?Math.max($,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let K=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let U=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),K=U!=this._spherical.radius}if(J9.setFromSpherical(this._spherical),J9.applyQuaternion(this._quatInverse),Q.copy(this.target).add(J9),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let U=null;if(this.object.isPerspectiveCamera){let Y=J9.length();U=this._clampDistance(Y*this._scale);let N=Y-U;this.object.position.addScaledVector(this._dollyDirection,N),this.object.updateMatrixWorld(),K=!!N}else if(this.object.isOrthographicCamera){let Y=new A(this._mouse.x,this._mouse.y,0);Y.unproject(this.object);let N=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),K=N!==this.object.zoom;let X=new A(this._mouse.x,this._mouse.y,0);X.unproject(this.object),this.object.position.sub(X).add(Y),this.object.updateMatrixWorld(),U=J9.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(U!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(U).add(this.object.position);else if($$.origin.copy(this.object.position),$$.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($$.direction))<LW)this.object.lookAt(this.target);else p1.setFromNormalAndCoplanarPoint(this.object.up,this.target),$$.intersectPlane(p1,this.target)}else if(this.object.isOrthographicCamera){let U=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),U!==this.object.zoom)this.object.updateProjectionMatrix(),K=!0}if(this._scale=1,this._performCursorZoom=!1,K||this._lastPosition.distanceToSquared(this.object.position)>YK||8*(1-this._lastQuaternion.dot(this.object.quaternion))>YK||this._lastTargetPosition.distanceToSquared(this.target)>YK)return this.dispatchEvent(g1),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return f9/60*this.autoRotateSpeed*J;else return f9/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){J9.setFromMatrixColumn(Q,0),J9.multiplyScalar(-J),this._panOffset.add(J9)}_panUp(J,Q){if(this.screenSpacePanning===!0)J9.setFromMatrixColumn(Q,1);else J9.setFromMatrixColumn(Q,0),J9.crossVectors(this.object.up,J9);J9.multiplyScalar(J),this._panOffset.add(J9)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;J9.copy(Z).sub(this.target);let K=J9.length();K*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*K/$.clientHeight,this.object.matrix),this._panUp(2*Q*K/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),Z=J-$.left,K=Q-$.top,U=$.width,Y=$.height;this._mouse.x=Z/U*2-1,this._mouse.y=-(K/Y)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientX),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(f9*this._rotateDelta.x/Q.clientHeight),this._rotateUp(f9*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(f9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-f9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(f9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-f9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._rotateStart.set($,Z)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panStart.set($,Z)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyStart.set(0,K)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+$.x),K=0.5*(J.pageY+$.y);this._rotateEnd.set(Z,K)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(f9*this._rotateDelta.x/Q.clientHeight),this._rotateUp(f9*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panEnd.set($,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyEnd.set(0,K),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let U=(J.pageX+Q.x)*0.5,Y=(J.pageY+Q.y)*0.5;this._updateZoomParameters(U,Y)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new V0,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function BW(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J)}function CW(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function PW(J){switch(this._removePointer(J),this._pointers.length){case 0:this.domElement.releasePointerCapture(J.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(m1),this.state=w8.NONE;break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function AW(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case i6.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=w8.DOLLY;break;case i6.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=w8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=w8.ROTATE}break;case i6.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=w8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=w8.PAN}break;default:this.state=w8.NONE}if(this.state!==w8.NONE)this.dispatchEvent(NK)}function wW(J){switch(this.state){case w8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case w8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case w8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function TW(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==w8.NONE)return;J.preventDefault(),this.dispatchEvent(NK),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(m1)}function SW(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function jW(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case o6.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(J),this.state=w8.TOUCH_ROTATE;break;case o6.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(J),this.state=w8.TOUCH_PAN;break;default:this.state=w8.NONE}break;case 2:switch(this.touches.TWO){case o6.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=w8.TOUCH_DOLLY_PAN;break;case o6.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=w8.TOUCH_DOLLY_ROTATE;break;default:this.state=w8.NONE}break;default:this.state=w8.NONE}if(this.state!==w8.NONE)this.dispatchEvent(NK)}function yW(J){switch(this._trackPointer(J),this.state){case w8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case w8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case w8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case w8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=w8.NONE}}function vW(J){if(this.enabled===!1)return;J.preventDefault()}function fW(J){if(J.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function xW(J){if(J.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class XK extends GJ{constructor(){super();let J=new i;J.deleteAttribute("uv");let Q=new d0({side:T9}),$=new d0,Z=new f6(16777215,900,28,2);Z.position.set(0.418,16.199,0.3),this.add(Z);let K=new S(J,Q);K.position.set(-0.757,13.219,0.717),K.scale.set(31.713,28.305,28.591),this.add(K);let U=new S(J,$);U.position.set(-10.906,2.009,1.846),U.rotation.set(0,-0.195,0),U.scale.set(2.328,7.905,4.651),this.add(U);let Y=new S(J,$);Y.position.set(-5.607,-0.754,-0.758),Y.rotation.set(0,0.994,0),Y.scale.set(1.97,1.534,3.955),this.add(Y);let N=new S(J,$);N.position.set(6.167,0.857,7.803),N.rotation.set(0,0.561,0),N.scale.set(3.927,6.285,3.687),this.add(N);let X=new S(J,$);X.position.set(-2.017,0.018,6.124),X.rotation.set(0,0.333,0),X.scale.set(2.002,4.566,2.064),this.add(X);let q=new S(J,$);q.position.set(2.291,-0.756,-2.621),q.rotation.set(0,-0.286,0),q.scale.set(1.546,1.552,1.496),this.add(q);let E=new S(J,$);E.position.set(-2.193,-0.369,-5.547),E.rotation.set(0,0.516,0),E.scale.set(3.875,3.487,2.986),this.add(E);let O=new S(J,U7(50));O.position.set(-16.116,14.37,8.208),O.scale.set(0.1,2.428,2.739),this.add(O);let W=new S(J,U7(50));W.position.set(-16.109,18.021,-8.207),W.scale.set(0.1,2.425,2.751),this.add(W);let H=new S(J,U7(17));H.position.set(14.904,12.198,-1.832),H.scale.set(0.15,4.265,6.331),this.add(H);let G=new S(J,U7(43));G.position.set(-0.462,8.89,14.52),G.scale.set(4.38,5.441,0.088),this.add(G);let R=new S(J,U7(20));R.position.set(3.235,11.486,-12.541),R.scale.set(2.5,2,0.1),this.add(R);let F=new S(J,U7(100));F.position.set(0,20,0),F.scale.set(1,0.1,1),this.add(F)}dispose(){let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function U7(J){let Q=new e6;return Q.color.setScalar(J),Q}class EK extends sQ{constructor(J){super(J);this.type=W6}parse(J){let U=function(I,y){switch(I){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(y||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(y||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(y||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(y||""))}},E=function(I,y,M){y=!y?1024:y;let T=I.pos,x=-1,f=0,p="",d=String.fromCharCode.apply(null,new Uint16Array(I.subarray(T,T+128)));while(0>(x=d.indexOf(`
`))&&f<y&&T<I.byteLength)p+=d,f+=d.length,T+=128,d+=String.fromCharCode.apply(null,new Uint16Array(I.subarray(T,T+128)));if(-1<x){if(M!==!1)I.pos+=f+x+1;return p+d.slice(0,x)}return!1},O=function(I){let y=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,k=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,T=/^\s*FORMAT=(\S+)\s*$/,x=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,f={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},p,d;if(I.pos>=I.byteLength||!(p=E(I)))U(1,"no header found");if(!(d=p.match(y)))U(3,"bad initial token");f.valid|=1,f.programtype=d[1],f.string+=p+`
`;while(!0){if(p=E(I),p===!1)break;if(f.string+=p+`
`,p.charAt(0)==="#"){f.comments+=p+`
`;continue}if(d=p.match(M))f.gamma=parseFloat(d[1]);if(d=p.match(k))f.exposure=parseFloat(d[1]);if(d=p.match(T))f.valid|=2,f.format=d[1];if(d=p.match(x))f.valid|=4,f.height=parseInt(d[1],10),f.width=parseInt(d[2],10);if(f.valid&2&&f.valid&4)break}if(!(f.valid&2))U(3,"missing format specifier");if(!(f.valid&4))U(3,"missing image size specifier");return f},W=function(I,y,M){let k=y;if(k<8||k>32767||(I[0]!==2||I[1]!==2||I[2]&128))return new Uint8Array(I);if(k!==(I[2]<<8|I[3]))U(3,"wrong scanline width");let T=new Uint8Array(4*y*M);if(!T.length)U(4,"unable to allocate buffer space");let x=0,f=0,p=4*k,d=new Uint8Array(4),c=new Uint8Array(p),t=M;while(t>0&&f<I.byteLength){if(f+4>I.byteLength)U(1);if(d[0]=I[f++],d[1]=I[f++],d[2]=I[f++],d[3]=I[f++],d[0]!=2||d[1]!=2||(d[2]<<8|d[3])!=k)U(3,"bad rgbe scanline format");let l=0,r;while(l<p&&f<I.byteLength){r=I[f++];let Z0=r>128;if(Z0)r-=128;if(r===0||l+r>p)U(3,"bad scanline data");if(Z0){let R0=I[f++];for(let o=0;o<r;o++)c[l++]=R0}else c.set(I.subarray(f,f+r),l),l+=r,f+=r}let $0=k;for(let Z0=0;Z0<$0;Z0++){let R0=0;T[x]=c[Z0+R0],R0+=k,T[x+1]=c[Z0+R0],R0+=k,T[x+2]=c[Z0+R0],R0+=k,T[x+3]=c[Z0+R0],x+=4}t--}return T},H=function(I,y,M,k){let T=I[y+3],x=Math.pow(2,T-128)/255;M[k+0]=I[y+0]*x,M[k+1]=I[y+1]*x,M[k+2]=I[y+2]*x,M[k+3]=1},G=function(I,y,M,k){let T=I[y+3],x=Math.pow(2,T-128)/255;M[k+0]=aJ.toHalfFloat(Math.min(I[y+0]*x,65504)),M[k+1]=aJ.toHalfFloat(Math.min(I[y+1]*x,65504)),M[k+2]=aJ.toHalfFloat(Math.min(I[y+2]*x,65504)),M[k+3]=aJ.toHalfFloat(1)},R=new Uint8Array(J);R.pos=0;let F=O(R),D=F.width,_=F.height,V=W(R.subarray(R.pos),D,_),z,P,L;switch(this.type){case c9:L=V.length/4;let I=new Float32Array(L*4);for(let M=0;M<L;M++)H(V,M*4,I,M*4);z=I,P=c9;break;case W6:L=V.length/4;let y=new Uint16Array(L*4);for(let M=0;M<L;M++)G(V,M*4,y,M*4);z=y,P=W6;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:D,height:_,data:z,header:F.string,gamma:F.gamma,exposure:F.exposure,type:P}}setDataType(J){return this.type=J,this}load(J,Q,$,Z){function K(U,Y){switch(U.type){case c9:case W6:U.colorSpace=OJ,U.minFilter=E6,U.magFilter=E6,U.generateMipmaps=!1,U.flipY=!0;break}if(Q)Q(U,Y)}return super.load(J,K,$,Z)}}var u1=new A,bW=new u9,d1=new A;class WK extends l8{constructor(J=document.createElement("div")){super();this.isCSS3DObject=!0,this.element=J,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(Q){if(Q.element instanceof Q.element.ownerDocument.defaultView.Element&&Q.element.parentNode!==null)Q.element.remove()})})}copy(J,Q){return super.copy(J,Q),this.element=J.element.cloneNode(!0),this}}var R6=new I8,hW=new I8;class OK{constructor(J={}){let Q=this,$,Z,K,U,Y={camera:{style:""},objects:new WeakMap},N=J.element!==void 0?J.element:document.createElement("div");N.style.overflow="hidden",this.domElement=N;let X=document.createElement("div");X.style.transformOrigin="0 0",X.style.pointerEvents="none",N.appendChild(X);let q=document.createElement("div");q.style.transformStyle="preserve-3d",X.appendChild(q),this.getSize=function(){return{width:$,height:Z}},this.render=function(R,F){let D=F.projectionMatrix.elements[5]*U;if(F.view&&F.view.enabled)X.style.transform=`translate( ${-F.view.offsetX*($/F.view.width)}px, ${-F.view.offsetY*(Z/F.view.height)}px )`,X.style.transform+=`scale( ${F.view.fullWidth/F.view.width}, ${F.view.fullHeight/F.view.height} )`;else X.style.transform="";if(R.matrixWorldAutoUpdate===!0)R.updateMatrixWorld();if(F.parent===null&&F.matrixWorldAutoUpdate===!0)F.updateMatrixWorld();let _,V;if(F.isOrthographicCamera)_=-(F.right+F.left)/2,V=(F.top+F.bottom)/2;let z=F.view&&F.view.enabled?F.view.height/F.view.fullHeight:1,P=F.isOrthographicCamera?`scale( ${z} )scale(`+D+")translate("+E(_)+"px,"+E(V)+"px)"+O(F.matrixWorldInverse):`scale( ${z} )translateZ(`+D+"px)"+O(F.matrixWorldInverse),I=(F.isPerspectiveCamera?"perspective("+D+"px) ":"")+P+"translate("+K+"px,"+U+"px)";if(Y.camera.style!==I)q.style.transform=I,Y.camera.style=I;G(R,R,F,P)},this.setSize=function(R,F){$=R,Z=F,K=$/2,U=Z/2,N.style.width=R+"px",N.style.height=F+"px",X.style.width=R+"px",X.style.height=F+"px",q.style.width=R+"px",q.style.height=F+"px"};function E(R){return Math.abs(R)<0.0000000001?0:R}function O(R){let F=R.elements;return"matrix3d("+E(F[0])+","+E(-F[1])+","+E(F[2])+","+E(F[3])+","+E(F[4])+","+E(-F[5])+","+E(F[6])+","+E(F[7])+","+E(F[8])+","+E(-F[9])+","+E(F[10])+","+E(F[11])+","+E(F[12])+","+E(-F[13])+","+E(F[14])+","+E(F[15])+")"}function W(R){let F=R.elements;return"translate(-50%,-50%)"+("matrix3d("+E(F[0])+","+E(F[1])+","+E(F[2])+","+E(F[3])+","+E(-F[4])+","+E(-F[5])+","+E(-F[6])+","+E(-F[7])+","+E(F[8])+","+E(F[9])+","+E(F[10])+","+E(F[11])+","+E(F[12])+","+E(F[13])+","+E(F[14])+","+E(F[15])+")")}function H(R){if(R.isCSS3DObject)R.element.style.display="none";for(let F=0,D=R.children.length;F<D;F++)H(R.children[F])}function G(R,F,D,_){if(R.visible===!1){H(R);return}if(R.isCSS3DObject){let V=R.layers.test(D.layers)===!0,z=R.element;if(z.style.display=V===!0?"":"none",V===!0){R.onBeforeRender(Q,F,D);let P;if(R.isCSS3DSprite){if(R6.copy(D.matrixWorldInverse),R6.transpose(),R.rotation2D!==0)R6.multiply(hW.makeRotationZ(R.rotation2D));R.matrixWorld.decompose(u1,bW,d1),R6.setPosition(u1),R6.scale(d1),R6.elements[3]=0,R6.elements[7]=0,R6.elements[11]=0,R6.elements[15]=1,P=W(R6)}else P=W(R.matrixWorld);let L=Y.objects.get(R);if(L===void 0||L.style!==P){z.style.transform=P;let I={style:P};Y.objects.set(R,I)}if(z.parentNode!==q)q.appendChild(z);R.onAfterRender(Q,F,D)}}for(let V=0,z=R.children.length;V<z;V++)G(R.children[V],F,D,_)}}}function c1(J,Q=!1){let $=J[0].index!==null,Z=new Set(Object.keys(J[0].attributes)),K=new Set(Object.keys(J[0].morphAttributes)),U={},Y={},N=J[0].morphTargetsRelative,X=new r8,q=0;for(let E=0;E<J.length;++E){let O=J[E],W=0;if($!==(O.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let H in O.attributes){if(!Z.has(H))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+'. All geometries must have compatible attributes; make sure "'+H+'" attribute exists among all geometries, or in none of them.'),null;if(U[H]===void 0)U[H]=[];U[H].push(O.attributes[H]),W++}if(W!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". Make sure all geometries have the same number of attributes."),null;if(N!==O.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let H in O.morphAttributes){if(!K.has(H))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+".  .morphAttributes must be consistent throughout all geometries."),null;if(Y[H]===void 0)Y[H]=[];Y[H].push(O.morphAttributes[H])}if(Q){let H;if($)H=O.index.count;else if(O.attributes.position!==void 0)H=O.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". The geometry must have either an index or a position attribute"),null;X.addGroup(q,H,E),q+=H}}if($){let E=0,O=[];for(let W=0;W<J.length;++W){let H=J[W].index;for(let G=0;G<H.count;++G)O.push(H.getX(G)+E);E+=J[W].attributes.position.count}X.setIndex(O)}for(let E in U){let O=l1(U[E]);if(!O)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" attribute."),null;X.setAttribute(E,O)}for(let E in Y){let O=Y[E][0].length;if(O===0)break;X.morphAttributes=X.morphAttributes||{},X.morphAttributes[E]=[];for(let W=0;W<O;++W){let H=[];for(let R=0;R<Y[E].length;++R)H.push(Y[E][R][W]);let G=l1(H);if(!G)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" morphAttribute."),null;X.morphAttributes[E].push(G)}}return X}function l1(J){let Q,$,Z,K=-1,U=0;for(let q=0;q<J.length;++q){let E=J[q];if(Q===void 0)Q=E.array.constructor;if(Q!==E.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=E.itemSize;if($!==E.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(Z===void 0)Z=E.normalized;if(Z!==E.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(K===-1)K=E.gpuType;if(K!==E.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;U+=E.count*$}let Y=new Q(U),N=new y9(Y,$,Z),X=0;for(let q=0;q<J.length;++q){let E=J[q];if(E.isInterleavedBufferAttribute){let O=X/$;for(let W=0,H=E.count;W<H;W++)for(let G=0;G<$;G++){let R=E.getComponent(W,G);N.setComponent(W+O,G,R)}}else Y.set(E.array,X);X+=E.count*$}if(K!==void 0)N.gpuType=K;return N}function LJ(J,Q=[]){J.updateMatrixWorld(!0);let $=J.matrixWorld.clone().invert(),Z=new Set;for(let E of Q){if(!E)continue;E.traverse((O)=>Z.add(O))}let K=new Map;J.traverse((E)=>{if(!E.isMesh||Z.has(E))return;if(Array.isArray(E.material))return;if(E.matrixWorld.determinant()<0)return;let O=`${E.material.uuid}|${E.castShadow?1:0}|${E.receiveShadow?1:0}`,W=K.get(O);if(!W)W={material:E.material,castShadow:E.castShadow,receiveShadow:E.receiveShadow,meshes:[]},K.set(O,W);W.meshes.push(E)});let U=new u0;U.name="MergedStaticGeometry",J.add(U);let Y=new Set,N=new I8;for(let E of K.values()){if(E.meshes.length<2)continue;let O=[],W=!0;for(let R of E.meshes){if(!R.geometry||!R.geometry.attributes?.position){W=!1;break}let F=R.geometry.index?R.geometry.toNonIndexed():R.geometry.clone();if(!F.attributes.normal)F.computeVertexNormals();if(!F.attributes.uv)F.setAttribute("uv",new H8(new Float32Array(F.attributes.position.count*2),2));for(let D of Object.keys(F.attributes))if(D!=="position"&&D!=="normal"&&D!=="uv")F.deleteAttribute(D);F.morphAttributes={},N.multiplyMatrices($,R.matrixWorld),F.applyMatrix4(N),O.push(F)}if(!W||O.length<2){for(let R of O)R.dispose();continue}let H=c1(O,!1);for(let R of O)R.dispose();if(!H)continue;let G=new S(H,E.material);G.castShadow=E.castShadow,G.receiveShadow=E.receiveShadow,U.add(G);for(let R of E.meshes)R.parent?.remove(R),Y.add(R.geometry)}let X=new Set;J.traverse((E)=>{if(E.isMesh&&E.geometry)X.add(E.geometry)});for(let E of Y)if(!X.has(E))E.dispose();function q(E){if(!E.children||E.children.length===0)return;for(let O=E.children.length-1;O>=0;O--){let W=E.children[O];if(q(W),W.isGroup&&W!==U&&!Z.has(W)&&W.children.length===0)E.remove(W)}}q(J),J.updateMatrixWorld(!0),J.traverse((E)=>{if(E.isMesh||E.isGroup)E.matrixAutoUpdate=!1})}var gW=["map","bumpMap","roughnessMap","normalMap","emissiveMap","alphaMap"];function Z$(J){if(!J)return;let Q=new Set,$=new Set,Z=new Set;J.traverse((K)=>{if(K.geometry)Q.add(K.geometry);if(K.material){let U=Array.isArray(K.material)?K.material:[K.material];for(let Y of U){if(!Y)continue;$.add(Y);for(let N of gW)if(Y[N]&&typeof Y[N].dispose==="function")Z.add(Y[N])}}if(K.isLight&&K.shadow&&K.shadow.map)K.shadow.map.dispose(),K.shadow.map=null}),J.parent?.remove(J);for(let K of Z)K.dispose();for(let K of $)K.dispose();for(let K of Q)K.dispose()}function x6(J=1337){let Q=J>>>0;return()=>{return Q=1664525*Q+1013904223>>>0,Q/4294967296}}function Q9(J,Q=1,$=1,Z=!0){let K=new bQ(J);if(K.wrapS=B7,K.wrapT=B7,K.repeat.set(Q,$),K.anisotropy=8,Z)K.colorSpace=F6;return K.needsUpdate=!0,K}function n1(){let $=document.createElement("canvas");$.width=1024,$.height=512;let Z=$.getContext("2d"),K=document.createElement("canvas");K.width=1024,K.height=512;let U=K.getContext("2d"),Y=x6(4021),N=Z.createLinearGradient(0,0,1024,512);N.addColorStop(0,"#9c5227"),N.addColorStop(0.28,"#be6b35"),N.addColorStop(0.55,"#8e451e"),N.addColorStop(0.82,"#c57239"),N.addColorStop(1,"#984d23"),Z.fillStyle=N,Z.fillRect(0,0,1024,512),U.fillStyle="#4c4c4c",U.fillRect(0,0,1024,512);for(let X=0;X<4;X++){let q=X*512/4,E=128,O=(Y()-0.5)*26;Z.fillStyle=O>0?`rgba(255,180,105,${O/255})`:`rgba(38,14,4,${-O/255})`,Z.fillRect(0,q,1024,128)}for(let X=0;X<512;X+=2){let q=0.005+Y()*0.004,E=2+Y()*6,O=Y()*Math.PI*2,W=Y()>0.42,H=0.05+Y()*0.16;Z.strokeStyle=W?`rgba(42, 16, 6, ${H})`:`rgba(240, 158, 86, ${H*0.85})`,Z.lineWidth=1+Y()*2.2,Z.beginPath();for(let G=0;G<=1024;G+=24){let R=X+Math.sin(G*q+O)*E;if(G===0)Z.moveTo(G,R);else Z.lineTo(G,R)}Z.stroke(),U.strokeStyle=W?"rgba(95,95,95,0.22)":"rgba(55,55,55,0.18)",U.lineWidth=1.5,U.beginPath();for(let G=0;G<=1024;G+=32){let R=X+Math.sin(G*q+O)*E;if(G===0)U.moveTo(G,R);else U.lineTo(G,R)}U.stroke()}for(let X=0;X<7;X++){let q=80+Y()*864,E=40+Y()*432,O=18+Y()*34,W=7+Y()*13,H=Z.createRadialGradient(q,E,1,q,E,O);H.addColorStop(0,"rgba(34, 12, 4, 0.72)"),H.addColorStop(0.55,"rgba(66, 26, 9, 0.35)"),H.addColorStop(1,"rgba(66, 26, 9, 0)"),Z.save(),Z.translate(q,E),Z.scale(1,W/O),Z.fillStyle=H,Z.beginPath(),Z.arc(0,0,O,0,Math.PI*2),Z.fill(),Z.restore()}return{map:Q9($,1,1,!0),roughnessMap:Q9(K,1,1,!1)}}function K$(){let $=document.createElement("canvas");$.width=512,$.height=512;let Z=$.getContext("2d"),K=x6(8842),U=Z.createLinearGradient(0,0,512,512);U.addColorStop(0,"#c8b6a2"),U.addColorStop(0.5,"#d5c4b0"),U.addColorStop(1,"#bda893"),Z.fillStyle=U,Z.fillRect(0,0,512,512);for(let X=0;X<240;X++){let q=K()*512,E=0.04+K()*0.1;Z.strokeStyle=K()>0.45?`rgba(115, 92, 70, ${E})`:`rgba(248, 238, 224, ${E})`,Z.lineWidth=0.8+K()*2.5,Z.beginPath(),Z.moveTo(0,q),Z.bezierCurveTo(168.96,q+(K()-0.5)*14,337.92,q+(K()-0.5)*14,512,q+(K()-0.5)*6),Z.stroke()}let Y=Z.getImageData(0,0,512,512),N=Y.data;for(let X=0;X<2800;X++){let q=Math.floor(K()*511),E=Math.floor(K()*511),O=K()>0.5,W=O?255:95,H=O?248:78,G=O?238:62,R=O?0.05:0.06,F=1-R;for(let D=0;D<2;D++)for(let _=0;_<2;_++){let V=((E+D)*512+(q+_))*4;N[V]=N[V]*F+W*R,N[V+1]=N[V+1]*F+H*R,N[V+2]=N[V+2]*F+G*R}}return Z.putImageData(Y,0,0),{map:Q9($,2,2,!0)}}function s1(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=document.createElement("canvas");Z.width=512,Z.height=512;let K=Z.getContext("2d"),U=x6(5190);$.fillStyle="#365140",$.fillRect(0,0,512,512);for(let E=0;E<60;E++){let O=U()*512,W=U()*512,H=36+U()*90,G=$.createRadialGradient(O,W,2,O,W,H),R=U()>0.45;G.addColorStop(0,R?"rgba(94, 128, 104, 0.14)":"rgba(20, 34, 26, 0.16)"),G.addColorStop(1,"rgba(42, 64, 51, 0)"),$.fillStyle=G,$.beginPath(),$.arc(O,W,H,0,Math.PI*2),$.fill()}K.fillStyle="#808080",K.fillRect(0,0,512,512);let Y=$.getImageData(0,0,512,512),N=K.getImageData(0,0,512,512),X=Y.data,q=N.data;for(let E=0;E<24000;E++){let O=Math.floor(U()*511),W=Math.floor(U()*511),H=U(),G=H>0.52,R=G?116:16,F=G?148:28,D=G?126:20,_=G?0.12:0.16,V=1-_,z=Math.floor(95+H*75);for(let P=0;P<2;P++)for(let L=0;L<2;L++){let I=((W+P)*512+(O+L))*4;X[I]=X[I]*V+R*_,X[I+1]=X[I+1]*V+F*_,X[I+2]=X[I+2]*V+D*_,q[I]=z,q[I+1]=z,q[I+2]=z}}return $.putImageData(Y,0,0),K.putImageData(N,0,0),{map:Q9(Q,4,3,!0),bumpMap:Q9(Z,6,4,!1)}}function i1(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=x6(7712);$.fillStyle="#151916",$.fillRect(0,0,512,512);for(let Y=0;Y<90;Y++){let N=Z()*512,X=Z()*512,q=45+Z()*120,E=Z(),O=E<0.42?"rgba(38, 46, 36, 0.19)":E<0.72?"rgba(48, 36, 28, 0.16)":"rgba(8, 11, 9, 0.24)";for(let W of[-512,0,512])for(let H of[-512,0,512]){let G=N+W,R=X+H;if(G+q<0||G-q>512||R+q<0||R-q>512)continue;let F=$.createRadialGradient(G,R,4,G,R,q);F.addColorStop(0,O),F.addColorStop(1,"rgba(20, 24, 20, 0)"),$.fillStyle=F,$.beginPath(),$.arc(G,R,q,0,Math.PI*2),$.fill()}}let K=$.getImageData(0,0,512,512),U=K.data;for(let Y=0;Y<14000;Y++){let N=Math.floor(Z()*511),X=Math.floor(Z()*511),q=Z()>0.5,E=q?255:0,O=q?255:0,W=q?245:0,H=q?0.022:0.05,G=1-H;for(let R=0;R<2;R++)for(let F=0;F<2;F++){let D=((X+R)*512+(N+F))*4;U[D]=U[D]*G+E*H,U[D+1]=U[D+1]*G+O*H,U[D+2]=U[D+2]*G+W*H}}return $.putImageData(K,0,0),Q9(Q,1,1,!0)}function o1(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d");$.fillStyle="#1a1c1d",$.fillRect(0,0,256,256);let Z=8;for(let K=0;K<256;K+=Z){let U=K/Z%2===0?0:Z/2;for(let Y=0;Y<256;Y+=Z)$.fillStyle="#070809",$.beginPath(),$.arc(Y+U,K,2.3,0,Math.PI*2),$.fill()}return Q9(Q,3,2,!0)}function a1(){let Q=document.createElement("canvas");Q.width=1024,Q.height=1024;let $=Q.getContext("2d"),Z=x6(9921),K=$.createRadialGradient(512,512,40,512,512,512);K.addColorStop(0,"#222526"),K.addColorStop(0.45,"#151718"),K.addColorStop(0.85,"#0d0e10"),K.addColorStop(1,"#090a0b"),$.fillStyle=K,$.fillRect(0,0,1024,1024);for(let U=0;U<90;U++){let Y=Z()*1024,N=Z()*1024,X=40+Z()*140,q=$.createRadialGradient(Y,N,2,Y,N,X);q.addColorStop(0,Z()>0.5?"rgba(54, 58, 56, 0.08)":"rgba(6, 7, 8, 0.12)"),q.addColorStop(1,"rgba(18, 20, 21, 0)"),$.fillStyle=q,$.beginPath(),$.arc(Y,N,X,0,Math.PI*2),$.fill()}return Q9(Q,1,1,!0)}function r1(){let $=document.createElement("canvas");$.width=512,$.height=256;let Z=$.getContext("2d");Z.fillStyle="#141618",Z.fillRect(0,0,512,256),Z.strokeStyle="rgba(255,255,255,0.03)",Z.lineWidth=1;for(let K=0;K<512;K+=8)Z.beginPath(),Z.moveTo(K,0),Z.lineTo(K,256),Z.stroke();for(let K=0;K<256;K+=8)Z.beginPath(),Z.moveTo(0,K),Z.lineTo(512,K),Z.stroke();return Z.fillStyle="rgba(210, 214, 218, 0.55)",Z.font="bold 20px sans-serif",Z.textAlign="center",Z.fillText("STUDIO PRO",256,222),Z.fillStyle="rgba(180, 184, 188, 0.35)",Z.font="11px sans-serif",Z.fillText("SOFTBOX 90×60",256,238),Q9($,1,1,!0)}function t1(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),Z=128,K=128;$.fillStyle="#111315",$.fillRect(0,0,256,256);let U=$.createRadialGradient(Z,K,104.96,Z,K,125.44);U.addColorStop(0,"#181a1d"),U.addColorStop(0.7,"#262a2e"),U.addColorStop(1,"#0c0d0e"),$.fillStyle=U,$.beginPath(),$.arc(Z,K,125.44,0,Math.PI*2),$.fill(),$.fillStyle="#121417",$.beginPath(),$.arc(Z,K,112.64,0,Math.PI*2),$.fill();let Y=[{x:Z,y:K,tint:"rgba(255, 253, 247, 0.96)"}],N=["rgba(255, 252, 244, 0.95)","rgba(248, 250, 255, 0.95)","rgba(255, 253, 247, 0.96)"];for(let X=0;X<6;X++){let q=X*Math.PI*2/6;Y.push({x:Z+Math.cos(q)*44,y:K+Math.sin(q)*44,tint:N[X%N.length]})}for(let X=0;X<11;X++){let q=X*Math.PI*2/11+0.14;Y.push({x:Z+Math.cos(q)*84,y:K+Math.sin(q)*84,tint:X%3===0?"rgba(255, 252, 244, 0.95)":"rgba(248, 250, 255, 0.95)"})}for(let X of Y){$.fillStyle="#9aa0a6",$.beginPath(),$.arc(X.x,X.y,17,0,Math.PI*2),$.fill(),$.fillStyle="#242629",$.beginPath(),$.arc(X.x,X.y,15,0,Math.PI*2),$.fill();let q=$.createRadialGradient(X.x,X.y,1.5,X.x,X.y,14.5);q.addColorStop(0,"#ffffff"),q.addColorStop(0.32,X.tint),q.addColorStop(0.72,"rgba(148, 150, 154, 0.85)"),q.addColorStop(1,"#242629"),$.fillStyle=q,$.beginPath(),$.arc(X.x,X.y,14.2,0,Math.PI*2),$.fill(),$.strokeStyle="rgba(255, 255, 255, 0.52)",$.lineWidth=1,$.beginPath(),$.arc(X.x,X.y,8.5,0,Math.PI*2),$.stroke()}$.fillStyle="#4f5458";for(let X=0;X<4;X++){let q=Math.PI/4+X*Math.PI/2;$.beginPath(),$.arc(Z+Math.cos(q)*104,K+Math.sin(q)*104,3,0,Math.PI*2),$.fill()}return Q9(Q,1,1,!0)}function e1(){let $=document.createElement("canvas");$.width=128,$.height=64;let Z=$.getContext("2d");Z.fillStyle="#f2f4f7",Z.fillRect(0,0,128,64);let K=28,U=32;Z.fillStyle="#2563c9";for(let Y=0;Y<8;Y++){let N=Y*Math.PI/4;Z.save(),Z.translate(K+Math.cos(N)*11,U+Math.sin(N)*11),Z.rotate(N),Z.fillRect(-3,-2.5,6,5),Z.restore()}return Z.beginPath(),Z.arc(K,U,10,0,Math.PI*2),Z.fill(),Z.fillStyle="#f2f4f7",Z.beginPath(),Z.arc(K,U,5,0,Math.PI*2),Z.fill(),Z.fillStyle="#181a1d",Z.font="bold 15px sans-serif",Z.textBaseline="middle",Z.fillText("Free",48,22),Z.font="bold 18px sans-serif",Z.fillText("COLOR",48,42),Q9($,1,1,!0)}function J5(){let $=document.createElement("canvas");$.width=1024,$.height=576;let Z=$.getContext("2d"),K=Z.createLinearGradient(0,0,0,576);K.addColorStop(0,"#0a1526"),K.addColorStop(0.55,"#132844"),K.addColorStop(0.84,"#1f3b5c"),K.addColorStop(1,"#2b323b"),Z.fillStyle=K,Z.fillRect(0,0,1024,576);let U=Z.createRadialGradient(512,357.12,24,512,357.12,471.04);U.addColorStop(0,"rgba(130, 178, 224, 0.34)"),U.addColorStop(0.55,"rgba(72, 122, 176, 0.16)"),U.addColorStop(1,"rgba(10, 21, 38, 0)"),Z.fillStyle=U,Z.fillRect(0,0,1024,576);let Y=Z.createRadialGradient(512,552.96,12,512,552.96,389.12);Y.addColorStop(0,"rgba(232, 168, 108, 0.32)"),Y.addColorStop(0.5,"rgba(200, 130, 76, 0.1)"),Y.addColorStop(1,"rgba(200, 130, 76, 0)"),Z.fillStyle=Y,Z.fillRect(0,0,1024,576),Z.fillStyle="rgba(0, 0, 0, 0.14)";for(let O=0;O<576;O+=6)Z.fillRect(0,O,1024,1.5);Z.fillStyle="rgba(0, 0, 0, 0.08)";for(let O=0;O<1024;O+=6)Z.fillRect(O,0,1,576);let N=8,X=5;Z.strokeStyle="rgba(6, 10, 16, 0.42)",Z.lineWidth=2;for(let O=1;O<N;O++){let W=Math.round(O*1024/N);Z.beginPath(),Z.moveTo(W,0),Z.lineTo(W,576),Z.stroke()}for(let O=1;O<X;O++){let W=Math.round(O*576/X);Z.beginPath(),Z.moveTo(0,W),Z.lineTo(1024,W),Z.stroke()}let q=Z.createRadialGradient(512,288,184.32,512,288,634.88);q.addColorStop(0,"rgba(0, 0, 0, 0)"),q.addColorStop(1,"rgba(4, 8, 14, 0.45)"),Z.fillStyle=q,Z.fillRect(0,0,1024,576);let E=Q9($,1,1,!0);return E.wrapS=C7,E.wrapT=C7,E}function Q5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=document.createElement("canvas");Z.width=512,Z.height=512;let K=Z.getContext("2d"),U=x6(91427);$.fillStyle="#8b867e",$.fillRect(0,0,512,512),K.fillStyle="#808080",K.fillRect(0,0,512,512);for(let E=0;E<64;E++){let O=U()*512,W=U()*512,H=36+U()*96,G=U(),R=G<0.36?"rgba(156, 150, 141, 0.14)":G<0.72?"rgba(120, 115, 107, 0.14)":"rgba(163, 157, 147, 0.12)";for(let F of[-512,0,512])for(let D of[-512,0,512]){let _=O+F,V=W+D;if(_+H<0||_-H>512||V+H<0||V-H>512)continue;let z=$.createRadialGradient(_,V,4,_,V,H);z.addColorStop(0,R),z.addColorStop(1,"rgba(139, 134, 126, 0)"),$.fillStyle=z,$.beginPath(),$.arc(_,V,H,0,Math.PI*2),$.fill()}}let Y=$.getImageData(0,0,512,512),N=K.getImageData(0,0,512,512),X=Y.data,q=N.data;for(let E=0;E<512;E++){let O=E%4===0?-5:E%2===0?3:0;for(let W=0;W<512;W++){let H=(E*512+W)*4,G=W%3===0?-4:2,F=(U()-0.5)*18+O+G;X[H]=Math.max(85,Math.min(182,X[H]+F)),X[H+1]=Math.max(82,Math.min(176,X[H+1]+F*0.98)),X[H+2]=Math.max(76,Math.min(168,X[H+2]+F*0.94));let D=Math.max(60,Math.min(200,Math.round(128+F*2.2)));q[H]=D,q[H+1]=D,q[H+2]=D}}return $.putImageData(Y,0,0),K.putImageData(N,0,0),{map:Q9(Q,5,4,!0),bumpMap:Q9(Z,8,6,!1)}}function $5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=document.createElement("canvas");Z.width=512,Z.height=512;let K=Z.getContext("2d"),U=x6(73519);$.fillStyle="#67452a",$.fillRect(0,0,512,512),K.fillStyle="#888888",K.fillRect(0,0,512,512);let Y=12,N=512/Y;for(let X=0;X<Y;X++){let q=X*N,E=(U()-0.5)*34,O=Math.max(82,Math.min(128,Math.round(103+E))),W=Math.max(52,Math.min(90,Math.round(69+E*0.72))),H=Math.max(28,Math.min(60,Math.round(42+E*0.52)));$.fillStyle=`rgb(${O},${W},${H})`,$.fillRect(q,0,N-1.2,512);let G=Math.round(126+(U()-0.5)*20);K.fillStyle=`rgb(${G},${G},${G})`,K.fillRect(q,0,N-1.2,512);for(let F=0;F<16;F++){let D=q+2+U()*(N-5),_=U()>0.42,V=_?0.12+U()*0.16:0.08+U()*0.12;$.strokeStyle=_?`rgba(34, 19, 10, ${V})`:`rgba(164, 118, 72, ${V})`,$.lineWidth=0.7+U()*1.6;let z=(U()-0.5)*7,P=(U()-0.5)*7,L=D+(U()-0.5)*3;$.beginPath(),$.moveTo(D,0),$.bezierCurveTo(D+z,174.08,D+P,348.16,L,512),$.stroke(),K.strokeStyle=_?"rgba(92, 92, 92, 0.38)":"rgba(154, 154, 154, 0.25)",K.lineWidth=0.8+U()*1.1,K.beginPath(),K.moveTo(D,0),K.bezierCurveTo(D+z,174.08,D+P,348.16,L,512),K.stroke()}let R=Math.floor((X*0.37+U()*0.25)%1*512);$.fillStyle="rgba(24, 14, 8, 0.62)",$.fillRect(q,R,N,1.3),K.fillStyle="#383838",K.fillRect(q,R,N,1.5),$.fillStyle="rgba(24, 14, 8, 0.65)",$.fillRect(q+N-1.2,0,1.2,512),K.fillStyle="#303030",K.fillRect(q+N-1.2,0,1.4,512)}return{map:Q9(Q,3,3,!0),bumpMap:Q9(Z,3,3,!1)}}function Z5(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=x6(82163);$.fillStyle="#54361f",$.fillRect(0,0,512,512);let K=8,U=512/K;for(let Y=0;Y<K;Y++){let N=Y*U,X=(Z()-0.5)*20,q=Math.max(66,Math.min(104,Math.round(84+X))),E=Math.max(42,Math.min(72,Math.round(54+X*0.72))),O=Math.max(22,Math.min(44,Math.round(31+X*0.5)));$.fillStyle=`rgb(${q},${E},${O})`,$.fillRect(N,0,U,512);for(let W=0;W<18;W++){let H=N+Z()*U,G=Z()>0.44,R=0.08+Z()*0.14;$.strokeStyle=G?`rgba(26, 15, 8, ${R})`:`rgba(138, 96, 58, ${R*0.85})`,$.lineWidth=0.8+Z()*1.6,$.beginPath(),$.moveTo(H,0),$.bezierCurveTo(H+(Z()-0.5)*6,168.96,H+(Z()-0.5)*6,343.04,H+(Z()-0.5)*3,512),$.stroke()}$.fillStyle="rgba(22, 12, 6, 0.25)",$.fillRect(N+U-1,0,1,512)}return Q9(Q,2,1,!0)}function K5(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),Z=x6(92319);$.fillStyle="#2d3138",$.fillRect(0,0,256,256);for(let K=0;K<256;K+=2){let U=(Z()-0.5)*6,Y=K%4===0?5:-4,N=Math.round(45+Y+U),X=Math.round(49+Y+U),q=Math.round(56+Y+U);$.fillStyle=`rgb(${N},${X},${q})`,$.fillRect(0,K,256,1.5)}for(let K=0;K<256;K+=6){let U=0.04+Z()*0.05;$.fillStyle=Z()>0.5?`rgba(255,255,255,${U})`:`rgba(0,0,0,${U*1.3})`,$.fillRect(K,0,1,256)}return Q9(Q,2,4,!0)}function U5(){let $=document.createElement("canvas");$.width=1024,$.height=576;let Z=$.getContext("2d"),K=Z.createRadialGradient(512,288,40,512,288,634.88);K.addColorStop(0,"#181e28"),K.addColorStop(1,"#0f1319"),Z.fillStyle=K,Z.fillRect(0,0,1024,576);let U=8,Y=5;Z.strokeStyle="rgba(255, 255, 255, 0.055)",Z.lineWidth=1.5;for(let N=1;N<U;N++){let X=N*1024/U;Z.beginPath(),Z.moveTo(X,0),Z.lineTo(X,576),Z.stroke()}for(let N=1;N<Y;N++){let X=N*576/Y;Z.beginPath(),Z.moveTo(0,X),Z.lineTo(1024,X),Z.stroke()}return Z.strokeStyle="rgba(214, 152, 92, 0.55)",Z.lineWidth=2.5,Z.strokeRect(470,212,84,52),Z.fillStyle="rgba(232, 186, 138, 0.85)",Z.beginPath(),Z.moveTo(502,227),Z.lineTo(527,238),Z.lineTo(502,249),Z.closePath(),Z.fill(),Z.fillStyle="rgba(235, 232, 226, 0.88)",Z.font='600 28px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif',Z.textAlign="center",Z.textBaseline="middle",Z.fillText("LED 16:9 · Вставьте ссылку YouTube",512,306),Z.fillStyle="rgba(167, 161, 150, 0.65)",Z.font='400 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif',Z.fillText("Управление в панели справа",512,342),Q9($,1,1,!0)}var C8={length:10.8,width:6.5,height:3.6,eaveHeight:2.26,bevelStartZ:-1.72,wallThick:0.16,plinthHeight:0.24,plinthOverhang:0.22};function pW(J){let Q=new u0;Q.name="WorshipHallDiorama",J.add(Q);let $=n1(),Z=K$(),K=s1(),U=i1(),Y=o1(),N=a1(),X=r1(),q={birch:new d0({map:Z.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new d0({map:Z.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new d0({color:1447961,roughness:0.88,metalness:0.05}),interiorWall:new d0({map:U,color:16777215,roughness:0.92,metalness:0.02}),ceilingDark:new d0({map:U,color:13159878,roughness:0.95,metalness:0.02}),carpet:new d0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.014,color:12046272,roughness:0.93,metalness:0}),stageCarpet:new d0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.012,color:13164240,roughness:0.9,metalness:0}),stepTrim:new d0({color:1316630,roughness:0.65,metalness:0.12}),curtain:new d0({color:855822,roughness:0.96,metalness:0}),pewWood:new d0({map:$.map,roughnessMap:$.roughnessMap,color:16766904,roughness:0.3,metalness:0.06}),pewSeat:new d0({color:2106402,roughness:0.86,metalness:0.02}),pewMetal:new d0({color:1316375,roughness:0.45,metalness:0.65}),aluminum:new d0({color:13685976,roughness:0.28,metalness:0.88}),darkMetal:new d0({color:1974564,roughness:0.42,metalness:0.78}),speakerBox:new d0({color:1382168,roughness:0.72,metalness:0.14}),speakerGrille:new d0({map:Y,color:2040356,roughness:0.58,metalness:0.52}),paCabinet:new d0({color:1250582,roughness:0.68,metalness:0.16}),paGrille:new d0({map:Y,color:1777184,roughness:0.54,metalness:0.55}),softboxHood:new d0({map:X,color:16777215,roughness:0.82,metalness:0.05,side:N9}),softboxPlain:new d0({color:1316376,roughness:0.84,metalness:0.05,side:N9}),softboxDiffuser:new d0({color:16775406,emissive:16773336,emissiveIntensity:2.2,roughness:0.3,side:N9}),ledTube:new d0({color:16777215,emissive:16251903,emissiveIntensity:3.4,roughness:0.15}),crossMetal:new d0({color:2500906,roughness:0.34,metalness:0.78}),crossGlow:new d0({color:13621972,emissive:11058354,emissiveIntensity:0.65,roughness:0.4}),tvBezel:new d0({color:1184533,roughness:0.38,metalness:0.45}),tvScreen:new d0({color:1840145,roughness:0.12,metalness:0.28}),studioFloor:new d0({map:N,color:16777215,roughness:0.9,metalness:0.04})},E=new S(new D6(46,64),q.studioFloor);E.rotation.x=-Math.PI/2,E.position.y=-(C8.plinthHeight+0.08),E.receiveShadow=!0,Q.add(E);let O=mW(Q,q);uW(Q,q),dW(Q,q);let W=lW(Q,q),H=nW(Q,q);sW(Q,q,H),iW(Q,q);let G=oW(Q,q);rW(Q,q),LJ(Q,[O]);let R=tW(J,Q,H,G,W);return{root:Q,lights:R,materials:q,softboxParts:H,ceilingParts:G,crossGlowParts:W,leftWallGroup:O}}function mW(J,Q){let{length:$,width:Z,height:K,eaveHeight:U,bevelStartZ:Y,wallThick:N,plinthHeight:X,plinthOverhang:q}=C8,E=$/2,O=Z/2,W=new u0;W.name="DioramaShell",J.add(W);let H=new S(new i($+2*(N+q),X,Z+2*(N+q)),Q.birch);H.position.set(0,-X/2-0.08,0),H.castShadow=!0,H.receiveShadow=!0,W.add(H);let G=new S(new i($+2*N,0.1,Z+2*N),Q.birchDarker);G.position.set(0,-0.05,0),G.castShadow=!0,G.receiveShadow=!0,W.add(G);let R=new S(new R8($,Z),Q.carpet);R.rotation.x=-Math.PI/2,R.position.set(0,0.002,0),R.receiveShadow=!0,W.add(R);let F=new S(new i($+N,0.075,N),Q.birch);F.position.set(-N/2,0.0375,O+N/2),F.castShadow=!0,F.receiveShadow=!0,W.add(F);let D=new S(new i(N,0.075,Z+2*N),Q.birch);D.position.set(E+N/2,0.0375,0),D.castShadow=!0,D.receiveShadow=!0,W.add(D);let _=new n8;_.moveTo(-(O+N),0),_.lineTo(O+N,0),_.lineTo(O+N,U+0.06),_.lineTo(-(Y-0.05),K+N),_.lineTo(-(O+N),K+N),_.closePath();let V=new s9(_,{depth:N,bevelEnabled:!1});V.rotateY(Math.PI/2);let z=new S(V,Q.exteriorShell);z.position.set(-E-N,0,0),z.castShadow=!0,z.receiveShadow=!0,W.add(z);let P=new n8;P.moveTo(-O,0),P.lineTo(O,0),P.lineTo(O,U),P.lineTo(-Y,K),P.lineTo(-O,K),P.closePath();let L=new v9(P);L.rotateY(Math.PI/2);let I=L.attributes.position,y=L.attributes.uv;for(let I0=0;I0<I.count;I0++)y.setXY(I0,(I.getZ(I0)+O)/Z,I.getY(I0)/K);y.needsUpdate=!0;let M=new S(L,Q.interiorWall);M.position.set(-E+0.005,0,0),M.receiveShadow=!0,W.add(M);let k=new S(new i(N+0.008,K+N,0.03),Q.birch);k.position.set(-E-N/2,(K+N)/2,O+N-0.01),k.castShadow=!0,k.receiveShadow=!0,W.add(k);let T=new S(new i(0.03,K+N,N+0.008),Q.birch);T.position.set(-E-0.01,(K+N)/2,O+N/2),T.castShadow=!0,T.receiveShadow=!0,W.add(T);let x=new S(new i($+N,U+0.06,N),Q.exteriorShell);x.position.set(-N/2,(U+0.06)/2,-O-N/2),x.castShadow=!0,x.receiveShadow=!0,W.add(x);let f=new S(new R8($,U),Q.interiorWall);f.position.set(0,U/2,-O+0.004),f.receiveShadow=!0,W.add(f);let p=Y- -O,d=K-U,c=Math.hypot(p,d),t=Math.atan2(d,p),l=(-O+Y)/2,r=(U+K)/2,$0=new u0;$0.position.set(0,r,l),$0.rotation.x=-t;let Z0=new S(new i($+N,N,c+0.14),Q.exteriorShell);Z0.position.set(-N/2,N/2,0),Z0.castShadow=!0,Z0.receiveShadow=!0,$0.add(Z0);let R0=new S(new R8($,c+0.02),Q.ceilingDark);R0.rotation.x=Math.PI/2,R0.position.set(0,-0.003,0),R0.receiveShadow=!0,$0.add(R0),W.add($0);let o=O+N-Y,X0=(Y+O+N)/2,k0=new S(new i($+N,N,o),Q.exteriorShell);k0.position.set(-N/2,K+N/2,X0-0.028),k0.castShadow=!0,k0.receiveShadow=!0,W.add(k0);let H0=new S(new R8($,O-Y+0.02),Q.ceilingDark);H0.rotation.x=Math.PI/2,H0.position.set(0,K-0.003,(Y+O)/2),H0.receiveShadow=!0,W.add(H0);let N0=new S(new i($+N+0.012,N+0.006,0.036),Q.birch);N0.position.set(-N/2,K+N/2,O+N-0.008),N0.castShadow=!0,N0.receiveShadow=!0,W.add(N0);let z0=new n8;z0.moveTo(-(O+N),K),z0.lineTo(-Y,K),z0.lineTo(O,U),z0.lineTo(O,0),z0.lineTo(O+N,0),z0.lineTo(O+N,U+0.08),z0.lineTo(-(Y-0.06),K+N),z0.lineTo(-(O+N),K+N),z0.closePath();let c0=new s9(z0,{depth:0.032,bevelEnabled:!1});c0.rotateY(Math.PI/2);let b0=new S(c0,Q.birch);b0.position.set(E-0.004,0,0),b0.castShadow=!0,b0.receiveShadow=!0,W.add(b0);let J0=new S(new i($+N,0.025,N),Q.birchDarker);J0.position.set(-N/2,K+0.004,O+N/2),W.add(J0);let E0=new u0;E0.name="SymmetricLeftWall",E0.visible=!1,W.add(E0);let w=new S(new R8($+0.04,U),Q.interiorWall);w.rotation.y=Math.PI,w.position.set(0,U/2,O-0.008),w.castShadow=!1,w.receiveShadow=!0,E0.add(w);let L0=new u0;L0.position.set(0,r,-l),L0.rotation.x=t;let W0=new S(new R8($+0.04,c+0.04),Q.ceilingDark);return W0.rotation.x=Math.PI/2,W0.position.set(0,-0.003,0),W0.castShadow=!1,W0.receiveShadow=!0,L0.add(W0),E0.add(L0),E0}function uW(J,Q){let{length:$,width:Z}=C8,K=$/2,U=Z/2,Y=new u0;Y.name="CurvedStage",J.add(Y);function N(O,W,H,G,R){let F=new n8,D=40;F.moveTo(-K,-U),F.lineTo(-K,U);for(let L=0;L<=40;L++){let I=L/40,y=U-I*Z,M=y/U,k=O+W*Math.cos(M*(Math.PI/2));F.lineTo(k,y)}F.closePath();let _=new s9(F,{depth:H,bevelEnabled:!1,curveSegments:32});_.rotateX(-Math.PI/2);let V=_.attributes.position,z=_.attributes.uv;for(let L=0;L<V.count;L++)z.setXY(L,(V.getX(L)+K)*0.18,(V.getZ(L)+U)*0.18);z.needsUpdate=!0;let P=new S(_,[R,Q.stepTrim]);return P.position.y=G,P.castShadow=!0,P.receiveShadow=!0,P}let X=N(-2.42,0.42,0.2,0.001,Q.carpet);Y.add(X);let q=N(-2.82,0.4,0.21,0.201,Q.stageCarpet);Y.add(q);function E(O,W,H){let G=[],R=36;for(let _=0;_<=36;_++){let V=_/36,z=-U+V*Z,P=z/U,L=O+W*Math.cos(P*(Math.PI/2))+0.008;G.push(new A(L,H,z))}let F=new rJ(G),D=new S(new tJ(F,44,0.014,8,!1),Q.stepTrim);D.castShadow=!0,Y.add(D)}E(-2.42,0.42,0.198),E(-2.82,0.4,0.408)}function Y5(J){let Q=new u0,$=new n8;$.moveTo(0,0),$.lineTo(0.42,0),$.lineTo(0.42,0.11),$.lineTo(0.14,0.34),$.lineTo(0.02,0.32),$.lineTo(0,0.22),$.closePath();let Z=new s9($,{depth:0.62,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});Z.translate(-0.21,0,-0.31);let K=new S(Z,J.speakerBox);K.castShadow=!0,K.receiveShadow=!0,Q.add(K);let U=Math.atan2(0.23000000000000004,0.27999999999999997),Y=Math.hypot(0.27999999999999997,0.23000000000000004),N=new S(new i(Y*0.88,0.014,0.54),J.speakerGrille);N.position.set(0.075,0.228,0),N.rotation.z=-U,N.castShadow=!0,Q.add(N);let X=new i(0.12,0.06,0.018);for(let q of[-1,1]){let E=new S(X,J.darkMetal);E.position.set(-0.02,0.13,q*0.315),Q.add(E)}return Q}function dW(J,Q){let Z=Y5(Q);Z.position.set(-3.12,0.412,2.02),Z.rotation.y=Math.PI-0.32,J.add(Z);let K=Y5(Q);K.position.set(-3.08,0.412,-1.68),K.rotation.y=Math.PI+0.36,J.add(K)}function lW(J,Q){let $=-C8.length/2,Z=C8.width/2,K=0.41,U=new u0;U.name="StageCurtains";let Y=-Z+0.03,X=Z-0.03-Y,q=44,E=q*4,W=new R8(X,1,E,6),H=W.attributes.position;for(let Z0=0;Z0<H.count;Z0++){let R0=H.getX(Z0),o=H.getY(Z0)+0.5,X0=-R0,k0=C8.height-0.025;if(X0<C8.bevelStartZ){let c0=(C8.bevelStartZ-X0)/(C8.bevelStartZ- -Z);k0=C8.height-0.025-c0*(C8.height-C8.eaveHeight)}let H0=0.41+o*(k0-0.41),N0=0.048*(0.72+0.28*(1-o)),z0=Math.sin(R0/X*q*Math.PI*2)*N0+Math.sin(R0/X*(q*0.37)*Math.PI*2)*0.012;H.setY(Z0,H0),H.setZ(Z0,z0)}W.computeVertexNormals();let G=new S(W,Q.curtain);G.rotation.y=Math.PI/2,G.position.set($+0.09,0,0),G.castShadow=!0,G.receiveShadow=!0,U.add(G),J.add(U);let R=new u0;R.position.set($+0.21,2.02,0);let F=new S(new i(0.055,1.32,0.068),Q.crossMetal);F.castShadow=!0,R.add(F);let D=new S(new i(0.055,0.068,0.78),Q.crossMetal);D.position.set(0,0.24,0),D.castShadow=!0,R.add(D);let _=new S(new i(0.018,1.34,0.088),Q.crossGlow);_.position.set(-0.032,0,0),R.add(_);let V=new S(new i(0.018,0.088,0.8),Q.crossGlow);V.position.set(-0.032,0.24,0),R.add(V);for(let Z0 of[-0.42,0.24]){let R0=new S(new r0(0.012,0.012,0.16,8),Q.darkMetal);R0.rotation.z=Math.PI/2,R0.position.set(-0.1,Z0,0),R.add(R0)}J.add(R);let z=-2.45,P=0,L=3.08,I=new u0;I.name="CeilingSuspendedTV",I.position.set(z,L,P);let y=C8.height-L,M=new S(new i(0.24,0.024,0.24),Q.darkMetal);M.position.set(-0.08,y-0.014,0),I.add(M);let k=new r0(0.008,0.008,0.018,8);for(let Z0 of[-0.08,0.08])for(let R0 of[-0.08,0.08]){let o=new S(k,Q.aluminum);o.position.set(-0.08+Z0,y-0.026,R0),I.add(o)}let T=y*0.55,x=y-T+0.04,f=new S(new r0(0.026,0.026,T,14),Q.darkMetal);f.position.set(-0.08,y-T/2,0),f.castShadow=!0,I.add(f);let p=new S(new r0(0.034,0.034,0.05,14),Q.aluminum);p.position.set(-0.08,y-T,0),I.add(p);let d=new S(new r0(0.02,0.02,x,14),Q.darkMetal);d.position.set(-0.08,x/2-0.02,0),d.castShadow=!0,I.add(d);let c=new u0;c.rotation.z=-0.09,I.add(c);let t=new S(new i(0.07,0.16,0.14),Q.darkMetal);t.position.set(-0.055,0,0),c.add(t);let l=new S(new i(0.025,0.06,0.58),Q.darkMetal);l.position.set(-0.035,0,0),c.add(l);for(let Z0 of[-0.24,0.24]){let R0=new S(new i(0.022,0.42,0.035),Q.darkMetal);R0.position.set(-0.025,0,Z0),c.add(R0)}let r=new S(new i(0.048,0.78,1.36),Q.tvBezel);r.castShadow=!0,r.receiveShadow=!0,c.add(r);let $0=new S(new R8(1.31,0.73),Q.tvScreen);return $0.rotation.y=Math.PI/2,$0.position.set(0.026,0,0),c.add($0),J.add(I),{glowMeshes:[_,V],crossPosition:R.position.clone()}}function cW(J,Q=0.018){let $=new u0;$.name="HalfCouplerClamp";let Z=Q+0.017,K=0.046,U=new S(new K6(Q+0.009,0.011,10,22),J.aluminum);U.scale.set(1,1,1.85),U.castShadow=!0,$.add(U);let Y=new S(new i(0.026,0.024,K),J.aluminum);Y.position.set(-Z-0.004,0,0),$.add(Y);let N=new S(new r0(0.0055,0.0055,K+0.01,8),J.darkMetal);N.rotation.x=Math.PI/2,N.position.set(-Z-0.008,0,0),$.add(N);let X=new S(new i(0.032,0.028,K*0.85),J.aluminum);X.position.set(Z+0.006,0.004,0),$.add(X);let q=new S(new r0(0.0055,0.0055,0.075,8),J.aluminum);q.rotation.z=Math.PI/2,q.position.set(Z+0.026,0.006,0),$.add(q);let E=new S(new r0(0.013,0.013,0.02,12),J.darkMetal);E.rotation.z=Math.PI/2,E.position.set(Z+0.056,0.006,0),$.add(E);let O=new S(new i(0.014,0.068,0.018),J.darkMetal);O.position.set(Z+0.062,0.006,0),O.rotation.x=0.35,$.add(O);let W=new S(new i(0.034,0.026,0.042),J.aluminum);W.position.set(0,-Z-0.004,0),$.add(W);let H=0.11,G=new S(new r0(0.0095,0.0095,H,12),J.aluminum);G.position.set(0,-Z-0.014-H/2,0),G.castShadow=!0,$.add(G);let R=new S(new r0(0.013,0.013,0.012,12),J.darkMetal);return R.position.set(0,-Z-0.022,0),$.add(R),{group:$,pinTipY:-Z-0.014-H}}function N5(J,Q,$,Z,K){let U=J/2,Y=Q/2,N=$/2,X=Z/2,q=-K/2,E=K/2,O=[],W=[];function H(I,y,M,k,T=!1){if(O.push(...I,...y,...M,...I,...M,...k),T)W.push(1,0,0,0,0,1,1,0,0,1,1,1);else W.push(0,0,1,0,1,1,0,0,1,1,0,1)}let G=[-U,Y,q],R=[U,Y,q],F=[U,-Y,q],D=[-U,-Y,q],_=[-N,X,E],V=[N,X,E],z=[N,-X,E],P=[-N,-X,E];H(G,R,V,_),H(D,G,_,P),H(R,F,z,V),H(z,P,D,F,!1);let L=new r8;return L.setAttribute("position",new H8(O,3)),L.setAttribute("uv",new H8(W,2)),L.addGroup(0,18,0),L.addGroup(18,6,1),L.computeVertexNormals(),L}function nW(J,Q){let $=new u0;$.name="LightingTruss",J.add($);let Z=-0.42,K=3.36,U=-1.68,Y=1.68,N=Y-U,X=(U+Y)/2,q=0.125,E=0.018,O=new r0(E,E,N,10);O.rotateX(Math.PI/2);let W=[[-q,-q],[q,-q],[-q,q],[q,q]];for(let[y,M]of W){let k=new S(O,Q.aluminum);k.position.set(Z+y,K+M,X),k.castShadow=!0,$.add(k)}let H=new A(0,1,0);function G(y,M,k=0.009){let T=new A().subVectors(M,y),x=T.length(),f=new S(new r0(k,k,x,6),Q.aluminum);f.position.copy(y).add(M).multiplyScalar(0.5),f.quaternion.setFromUnitVectors(H,T.normalize()),$.add(f)}let R=15,F=N/R;for(let y=0;y<=R;y++){let M=U+y*F;if(y===0||y===R||y%2===0){let k=new A(Z-q,K-q,M),T=new A(Z+q,K-q,M),x=new A(Z+q,K+q,M),f=new A(Z-q,K+q,M);G(k,T,0.011),G(T,x,0.011),G(x,f,0.011),G(f,k,0.011)}if(y<R){let k=M+F,T=y%2===0;G(new A(Z+q,K+(T?-q:q),M),new A(Z+q,K+(T?q:-q),k)),G(new A(Z-q,K+(T?q:-q),M),new A(Z-q,K+(T?-q:q),k)),G(new A(Z+(T?-q:q),K+q,M),new A(Z+(T?q:-q),K+q,k)),G(new A(Z+(T?q:-q),K-q,M),new A(Z+(T?-q:q),K-q,k))}}let D=[-1.46,0,1.46];for(let y of D){let M=C8.height-(K+q),k=new S(new r0(0.014,0.014,M,8),Q.darkMetal);k.position.set(Z,K+q+M/2,y),$.add(k);let T=new S(new i(0.18,0.025,0.18),Q.darkMetal);T.position.set(Z,C8.height-0.014,y),$.add(T)}let _=N5(0.24,0.22,0.94,0.48,0.44),V=[Q.softboxPlain,Q.softboxHood],z=new A(-4.05,1.32,0),P=[],L=[];function I(y,M=1){let k=Z+M*q,T=K-q,x=new u0;x.position.set(k,T,y),$.add(x);let{group:f,pinTipY:p}=cW(Q,E);if(M<0)f.rotation.y=Math.PI;x.add(f);let d=T+p-0.16,c=new A(k,d,y),t=new A().subVectors(z,c),l=Math.hypot(t.x,t.z),r=Math.atan2(t.x,t.z),$0=Math.atan2(-t.y,l),Z0=new u0;Z0.position.set(0,p,0),Z0.rotation.y=r,x.add(Z0);let R0=new S(new r0(0.019,0.022,0.072,14),Q.darkMetal);R0.position.set(0,0.018,0),Z0.add(R0);let o=new S(new r0(0.005,0.005,0.045,8),Q.aluminum);o.rotation.z=Math.PI/2,o.position.set(0.024,0.022,0),Z0.add(o);let X0=new S(new i(0.012,0.036,0.014),Q.darkMetal);X0.position.set(0.046,0.022,0),Z0.add(X0);let k0=new S(new i(0.31,0.026,0.034),Q.darkMetal);k0.position.set(0,-0.022,0),k0.castShadow=!0,Z0.add(k0);for(let I0 of[-1,1]){let U0=new S(new i(0.024,0.165,0.034),Q.darkMetal);U0.position.set(I0*0.145,-0.095,0),U0.castShadow=!0,Z0.add(U0);let l0=new S(new r0(0.024,0.024,0.02,14),Q.aluminum);if(l0.rotation.z=Math.PI/2,l0.position.set(I0*0.164,-0.16,0),Z0.add(l0),I0===1){let G0=new S(new i(0.014,0.068,0.018),Q.darkMetal);G0.position.set(0.18,-0.175,-0.018),G0.rotation.x=0.5,Z0.add(G0)}}let H0=new u0;H0.position.set(0,-0.16,0),H0.rotation.x=$0,Z0.add(H0);let N0=new S(new r0(0.11,0.118,0.28,18),Q.darkMetal);N0.rotation.x=Math.PI/2,N0.position.set(0,0,-0.02),N0.castShadow=!0,H0.add(N0);let z0=new S(new r0(0.125,0.125,0.04,18),Q.aluminum);z0.rotation.x=Math.PI/2,z0.position.set(0,0,0.11),H0.add(z0);let c0=new S(new r0(0.082,0.102,0.055,16),Q.aluminum);c0.rotation.x=Math.PI/2,c0.position.set(0,0,-0.175),H0.add(c0);let b0=new S(new K6(0.052,0.008,8,16,Math.PI),Q.darkMetal);b0.position.set(0,0.095,-0.11),b0.rotation.y=Math.PI/2,H0.add(b0);let J0=new S(_,V);J0.position.set(0,0,0.34),J0.castShadow=!0,H0.add(J0);let E0=new S(new R8(0.88,0.43),Q.softboxDiffuser);E0.position.set(0,0,0.545),H0.add(E0),P.push(E0);let w=new rJ([new A(-M*q*0.2,2*q,0.08),new A(0.06*M,q,0.11),new A(0.08*M,-0.06,0.05),new A(0,p-0.03,0)]),L0=new S(new tJ(w,18,0.0038,6,!1),Q.aluminum);x.add(L0);let W0=t.clone().normalize();L.push(c.clone().addScaledVector(W0,0.56))}return I(1.32,1),I(-1.32,-1),{diffuserMeshes:P,lampPositions:L,stageAimCenter:z}}function sW(J,Q,$){let Z=new u0;Z.name="WallMountedSquareSoftbox",J.add(Z);let K=C8.width/2,U=C8.bevelStartZ- -K,Y=C8.height-C8.eaveHeight,N=Math.atan2(Y,U),X=0.78,q=2.45,E=-K+X*U,O=C8.eaveHeight+X*Y,W=-Math.cos(N),H=Math.sin(N),G=0.14,R=new u0;R.position.set(q,O,E),R.rotation.x=-N,Z.add(R);let F=new S(new i(0.16,0.016,0.26),Q.darkMetal);F.position.set(0,-0.01,0),F.castShadow=!0,F.receiveShadow=!0,R.add(F);let D=new r0(0.007,0.007,0.014,6);for(let U0 of[-0.055,0.055])for(let l0 of[-0.095,0.095]){let G0=new S(D,Q.aluminum);G0.position.set(U0,-0.02,l0),R.add(G0)}let _=new S(new i(0.036,G,0.036),Q.darkMetal);_.position.set(0,-0.01-G/2,0),_.castShadow=!0,R.add(_);let V=new A(0,-0.012,0.095),z=new A(0,-0.1,0),P=new A().subVectors(z,V),L=new S(new i(0.024,P.length(),0.024),Q.darkMetal);L.position.copy(V).add(z).multiplyScalar(0.5),L.quaternion.setFromUnitVectors(new A(0,1,0),P.clone().normalize()),L.castShadow=!0,R.add(L);let I=O+W*G,y=E+H*G,M=new S(new i(0.044,0.044,0.044),Q.darkMetal);M.position.set(q,I,y),Z.add(M);let k=0.065,T=I-0.022,x=T-k,f=new S(new r0(0.0095,0.0095,k,12),Q.aluminum);f.position.set(q,T-k/2,y),f.castShadow=!0,Z.add(f);let p=new S(new r0(0.013,0.013,0.012,12),Q.darkMetal);p.position.set(q,T-0.016,y),Z.add(p);let d=y,c=x-0.14,t=new A(q,c,d),l=new A(-1.05,1.1,0.15),r=new A().subVectors(l,t),$0=Math.hypot(r.x,r.z),Z0=Math.atan2(r.x,r.z),R0=Math.atan2(-r.y,$0),o=new u0;o.position.set(q,x,d),o.rotation.y=Z0,Z.add(o);let X0=new S(new r0(0.019,0.022,0.072,14),Q.darkMetal);X0.position.set(0,0.018,0),o.add(X0);let k0=new S(new r0(0.005,0.005,0.045,8),Q.aluminum);k0.rotation.z=Math.PI/2,k0.position.set(0.024,0.022,0),o.add(k0);let H0=new S(new i(0.012,0.036,0.014),Q.darkMetal);H0.position.set(0.046,0.022,0),o.add(H0);let N0=new S(new i(0.31,0.026,0.034),Q.darkMetal);N0.position.set(0,-0.022,0),N0.castShadow=!0,o.add(N0);for(let U0 of[-1,1]){let l0=new S(new i(0.024,0.145,0.034),Q.darkMetal);l0.position.set(U0*0.145,-0.088,0),l0.castShadow=!0,o.add(l0);let G0=new S(new r0(0.024,0.024,0.02,14),Q.aluminum);if(G0.rotation.z=Math.PI/2,G0.position.set(U0*0.164,-0.14,0),o.add(G0),U0===1){let y0=new S(new i(0.014,0.068,0.018),Q.darkMetal);y0.position.set(0.18,-0.155,-0.018),y0.rotation.x=0.5,o.add(y0)}}let z0=new u0;z0.position.set(0,-0.14,0),z0.rotation.x=R0,o.add(z0);let c0=new S(new r0(0.11,0.118,0.28,18),Q.darkMetal);c0.rotation.x=Math.PI/2,c0.position.set(0,0,-0.02),c0.castShadow=!0,z0.add(c0);let b0=new S(new r0(0.125,0.125,0.04,18),Q.aluminum);b0.rotation.x=Math.PI/2,b0.position.set(0,0,0.11),z0.add(b0);let J0=new S(new r0(0.082,0.102,0.055,16),Q.aluminum);J0.rotation.x=Math.PI/2,J0.position.set(0,0,-0.175),z0.add(J0);let E0=new S(new K6(0.052,0.008,8,16,Math.PI),Q.darkMetal);E0.position.set(0,0.095,-0.11),E0.rotation.y=Math.PI/2,z0.add(E0);let w=N5(0.22,0.22,0.62,0.62,0.42),L0=new S(w,[Q.softboxPlain,Q.softboxHood]);L0.position.set(0,0,0.33),L0.castShadow=!0,z0.add(L0);let W0=new S(new R8(0.57,0.57),Q.softboxDiffuser);W0.position.set(0,0,0.525),z0.add(W0),$.diffuserMeshes.push(W0);let I0=r.clone().normalize();$.wallSpotInfo={pos:t.clone().addScaledVector(I0,0.54),target:new A(-1.05,0.55,0.15)}}function iW(J,Q){let $=new u0;$.name="SuspendedPASpeakers",J.add($);let Z=new n8;Z.moveTo(-0.17,-0.13),Z.lineTo(0.17,-0.175),Z.lineTo(0.17,0.175),Z.lineTo(-0.17,0.13),Z.closePath();let K=0.56,U=new s9(Z,{depth:K,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});U.translate(0,0,-K/2);function Y(){let q=new u0,E=C8.height-3.28,O=0.23,W=Math.max(0.05,E-0.23-0.015),H=new S(new r0(0.017,0.017,W,10),Q.darkMetal);H.position.set(0,0.23+W/2,0),q.add(H);let G=new S(new i(0.16,0.022,0.16),Q.darkMetal);G.position.set(0,E-0.014,0),q.add(G);let R=new S(new i(0.032,0.022,K+0.09),Q.darkMetal);R.position.set(0,0.23,0),q.add(R);for(let V of[-1,1]){let z=new S(new i(0.032,0.25,0.02),Q.darkMetal);z.position.set(0,0.10500000000000001,V*(K/2+0.038)),q.add(z);let P=new S(new r0(0.015,0.015,0.028,10),Q.darkMetal);P.rotation.x=Math.PI/2,P.position.set(0,0,V*(K/2+0.032)),q.add(P)}let F=new u0;F.rotation.z=-0.22,q.add(F);let D=new S(U,Q.paCabinet);D.castShadow=!0,D.receiveShadow=!0,F.add(D);let _=new S(new i(0.014,0.325,K-0.025),Q.paGrille);return _.position.set(0.18,0,0),F.add(_),q}let N=Y();N.position.set(-2.45,3.28,1.38),N.rotation.y=-0.16,$.add(N);let X=Y();X.position.set(-2.45,3.28,-1.38),X.rotation.y=0.16,$.add(X)}function oW(J,Q){let $=new u0;$.name="CeilingLEDs",J.add($);let Z=[],K=[{x:-3.95,z:0,len:1.15},{x:-1.45,z:0,len:1.05},{x:1.45,z:0,len:1.18},{x:3.75,z:0,len:1.18}];for(let U of K){let Y=new u0;Y.position.set(U.x,C8.height-0.032,U.z);let N=new S(new i(U.len+0.08,0.028,0.09),Q.darkMetal);N.position.y=0.014,Y.add(N);let X=new S(new i(U.len,0.028,0.068),Q.ledTube);X.position.y=-0.008,Y.add(X),Z.push(X);for(let q of[-1,1]){let E=new S(new i(0.03,0.04,0.094),Q.aluminum);E.position.set(q*(U.len/2+0.02),0.004,0),Y.add(E)}$.add(Y)}return{tubeMeshes:Z,fixturePositions:K}}function aW(J,Q=0){let $=new u0,Z=2.28,K=0.45,U=0.42,Y=0.032,N=new S(new i(0.42,0.055,2.28),J.pewSeat);N.position.set(0,0.45,0),N.castShadow=!0,N.receiveShadow=!0,$.add(N);let X=new S(new i(0.39,0.016,2.25),J.pewSeat);X.position.set(0,0.481,0),$.add(X);let q=-0.17,E=new u0;E.position.set(0.245,0.72,0),E.rotation.z=q;let O=J.pewWood,W=new i(0.036,0.165,2.2399999999999998),H=new i(0.036,0.155,2.2399999999999998);for(let _ of[W,H]){let V=_.attributes.uv;for(let z=0;z<V.count;z++)V.setXY(z,V.getX(z)+Q*0.17,V.getY(z)+Q*0.23);V.needsUpdate=!0}let G=new S(W,O);G.position.set(0,0.095,0),G.castShadow=!0,G.receiveShadow=!0,E.add(G);let R=new S(H,O);R.position.set(0,-0.085,0),R.castShadow=!0,R.receiveShadow=!0,E.add(R);for(let _ of[-1.1219999999999999,1.1219999999999999]){let V=new S(new i(0.044,0.44,0.03),J.pewMetal);V.position.set(0.004,-0.02,_),V.castShadow=!0,E.add(V)}$.add(E);let F=[-1.0799999999999998,0,1.0799999999999998];for(let _ of F){let V=new S(new i(0.032,0.45,0.032),J.pewMetal);V.position.set(-0.16999999999999998,0.225,_),V.castShadow=!0,$.add(V);let z=new S(new i(0.032,0.47000000000000003,0.032),J.pewMetal);z.position.set(0.19,0.225,_),z.rotation.z=-0.08,z.castShadow=!0,$.add(z);let P=new S(new i(0.39999999999999997,0.032,0.032),J.pewMetal);P.position.set(0.01,0.41200000000000003,_),$.add(P);let L=new S(new i(0.39999999999999997,0.022,0.022),J.pewMetal);L.position.set(0.01,0.14,_),$.add(L)}let D=new S(new i(0.024,0.024,2.1599999999999997),J.pewMetal);return D.position.set(0.04,0.14,0),$.add(D),$}function rW(J,Q){let $=new u0;$.name="SeatingPews",J.add($);let Z=5,K=0.5,U=0.96,Y=[1.58,-1.58],N=0;for(let X=0;X<Z;X++){let q=K+X*U;for(let E=0;E<Y.length;E++){let O=aW(Q,N++);O.position.set(q,0.002,Y[E]),$.add(O)}}}function tW(J,Q,$,Z,K){let U=new Q7(14477024,1975840,0.42);Q.add(U);let Y=new JJ(16774374,1.35);Y.position.set(9.5,11.5,10.5),Y.castShadow=!0,Y.shadow.mapSize.set(2048,2048),Y.shadow.camera.near=2,Y.shadow.camera.far=34,Y.shadow.camera.left=-9.5,Y.shadow.camera.right=9.5,Y.shadow.camera.top=9.5,Y.shadow.camera.bottom=-9.5,Y.shadow.bias=-0.0004,Y.shadow.normalBias=0.025,Q.add(Y);let N=new JJ(13359332,0.36);N.position.set(-8,6.5,-9),Q.add(N);let X=[],q=$.stageAimCenter||new A(-4.05,1,0);if($.lampPositions.forEach((H)=>{let G=new V6(16773596,44,16,Math.PI/3.1,0.65,1.45);G.position.copy(H),G.target.position.set(q.x,0.72,q.z),G.castShadow=!0,G.shadow.mapSize.set(1024,1024),G.shadow.bias=-0.0006,G.shadow.normalBias=0.02,G.userData.baseIntensity=44,Q.add(G),Q.add(G.target),X.push(G)}),$.wallSpotInfo){let H=new V6(16773596,38,16,Math.PI/3.1,0.65,1.45);H.position.copy($.wallSpotInfo.pos),H.target.position.copy($.wallSpotInfo.target),H.castShadow=!0,H.shadow.mapSize.set(1024,1024),H.shadow.bias=-0.0006,H.shadow.normalBias=0.02,H.userData.baseIntensity=38,Q.add(H),Q.add(H.target),X.push(H)}let E=[],O=[{x:-3.95,y:C8.height-0.22,z:0,intensity:9},{x:-1.45,y:C8.height-0.22,z:0,intensity:11.5},{x:1.45,y:C8.height-0.22,z:0,intensity:12.5},{x:3.75,y:C8.height-0.22,z:0,intensity:11.5}];for(let H of O){let G=new f6(16185596,H.intensity,13.5,1.6);G.position.set(H.x,H.y,H.z),G.userData.baseIntensity=H.intensity,Q.add(G),E.push(G)}let W=new f6(14477536,2.8,3.6,1.8);return W.position.set(K.crossPosition.x+0.35,K.crossPosition.y+0.15,K.crossPosition.z),Q.add(W),{hemiLight:U,studioKey:Y,studioRim:N,softboxLights:X,ceilingLights:E,crossLight:W}}var q5={id:"hall-1",name:"Камерный зал",shortName:"Зал 1",subtitle:"Архитектурный разрез · масштаб 1:1",meta:"10.8×6.5×3.6 м · сцена, ферма, скамьи",badge:"01",iconType:"chamber",hasWindows:!1,hasLedScreen:!1,hasHdri:!1,hasDmxConsole:!1,fogDensity:0.022,cameraBounds:{xMin:-5,xMax:5,zMin:-2.9,zMax:2.9,yMin:0.65,yMaxAud:3.35,yMaxBs:3.35,prosceniumX:-5.4},controls:{minDistance:1.6,maxDistance:28},defaultPreset:"hero",cameraPresets:{hero:{label:"3D-модель",pos:new A(12.2,2.55,11.9),target:new A(-0.2,1.32,-0.25),fov:33},cam1:{label:"Камера 1",pos:new A(4.85,1.86,0),target:new A(-3.4,1.82,0),fov:38},cam2:{label:"Камера 2",pos:new A(2.45,1.98,-2.94),target:new A(-3.65,1.78,0.12),fov:45},cam3:{label:"Камера 3",pos:new A(2.8,1.88,2.55),target:new A(-4.1,1.65,0),fov:35},cam4:{label:"Камера 4",pos:new A(-0.65,3.02,0),target:new A(-4.3,1.45,0),fov:50}},animationShots:[{id:"crane_left",label:"Кран слева",duration:7,type:"crane",fromPos:[2.4,1.3,2.55],toPos:[0.8,2.75,2.05],arcOffset:[0.25,0.25,0.2],fromTarget:[-3.6,1.55,-0.25],toTarget:[-4.05,1.55,0.1],fromFov:40,toFov:38},{id:"truss_front",label:"Ферма",duration:4.5,type:"static",fromPos:[-0.65,3.02,0],toPos:[-0.65,3.02,0],fromTarget:[-4.3,1.45,0],toTarget:[-4.3,1.45,0],fromFov:50,toFov:50},{id:"dolly_rear",label:"Тележка сзади",duration:7,type:"dolly",fromPos:[4.85,1.86,-1.75],toPos:[4.85,1.86,1.75],fromTarget:[-3.5,1.65,0.25],toTarget:[-3.5,1.65,-0.25],fromFov:40,toFov:40},{id:"crane_right",label:"Кран справа (дальний)",duration:7.5,type:"crane",fromPos:[4.1,1.25,-2.75],toPos:[2.25,2.85,-1.75],arcOffset:[0.3,0.25,-0.25],fromTarget:[-3.6,1.5,0.25],toTarget:[-4.05,1.55,-0.15],fromFov:43,toFov:39}],build(J){let Q=pW(J),{root:$,lights:Z,materials:K,leftWallGroup:U}=Q;return{root:$,lights:Z,materials:K,applyState({lightMode:Y="stage"}){let N=Y==="both"||Y==="stage",X=Y==="both"||Y==="house",q=1.08,E=0.34,O=0.44,W=1.38,H=0.38,G=1,R=1,F=1;if(Y==="stage")q=0.98,E=0.18,O=0.18,W=0.52,H=0.24,G=1.45,R=0,F=1.8;else if(Y==="house")q=1.14,E=0.45,O=0.62,W=1.45,H=0.44,G=0,R=1.35,F=0;return Z.hemiLight.intensity=O,Z.studioKey.intensity=W,Z.studioRim.intensity=H,Z.softboxLights.forEach((D)=>{let _=D.userData.baseIntensity||44;D.visible=N,D.intensity=N?_*G:0}),K.softboxDiffuser.emissiveIntensity=N?2.2*G:0.04,Z.ceilingLights.forEach((D)=>{D.visible=X,D.intensity=X?D.userData.baseIntensity*R:0}),K.ledTube.emissiveIntensity=X?3.4*Math.max(0.45,R):0.06,Z.crossLight.visible=N,Z.crossLight.intensity=N?2.8*F:0,K.crossGlow.emissiveIntensity=N?0.9*F:0,{exposure:q,envIntensity:E}},updateVisibility(Y){if(U)U.visible=Y.z<C8.width/2-0.02&&Y.x<C8.length/2+0.15&&Y.y<C8.height+0.1},dispose(){Z$($)}}}};var i9={length:19.2,width:9,backstageEndX:-3.4,prosceniumFrontX:-2.85,stageApronEndX:-0.85,auditoriumHeight:5.2,backstageHeight:6.7,stageHeight:1.05,wallThick:0.36,plinthHeight:0.32,plinthOverhang:0.32};function u7(J,Q,$,Z){let K=Z/2,U=new uJ;return U.moveTo(J-K,Q),U.lineTo(J-K,$),U.lineTo(J+K,$),U.lineTo(J+K,Q),U.closePath(),U}function QJ(J,Q,$,Z,K){let U=J.attributes.position,Y=J.attributes.uv;for(let N=0;N<U.count;N++)Y.setXY(N,(U.getX(N)-Q)/$,(U.getY(N)-Z)/K);Y.needsUpdate=!0}function X5(J,Q,$,Z,K=28,U=!1){let Y=Z-$,N=(Q*Q+Y*Y)/(2*Y),X=Z-N;for(let q=0;q<=K;q++){let E=U?1-q/K:q/K,O=-Q+E*(2*Q),W=X+Math.sqrt(Math.max(0,N*N-O*O));J.lineTo(O,W)}}function eW(){let J=new u0;J.name="AuditoriumHallDiorama";let Q=K$(),$=Q5(),Z=$5(),K=Z5(),U=t1(),Y=e1(),N=J5(),X=U5(),q=K5(),E={birch:new d0({map:Q.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new d0({map:Q.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new d0({color:1447961,roughness:0.88,metalness:0.05}),interiorWhite:new d0({color:16053489,roughness:0.92,metalness:0,shadowSide:N9}),auditoriumCarpet:new d0({map:$.map,bumpMap:$.bumpMap,bumpScale:0.012,color:15921130,roughness:0.94,metalness:0}),stageWalnut:new d0({map:Z.map,bumpMap:Z.bumpMap,bumpScale:0.006,color:16777215,roughness:0.58,metalness:0.04}),stageFasciaWood:new d0({map:K,color:15919326,roughness:0.54,metalness:0.03}),stageEdgeTrim:new d0({color:4533016,roughness:0.42,metalness:0.06}),windowFrame:new d0({color:5979944,roughness:0.72,metalness:0.04}),creamDoor:new d0({map:Q.map,color:10912608,roughness:0.64,metalness:0.03}),doorRail:new d0({color:8019007,roughness:0.58,metalness:0.03}),doorFrameDark:new d0({color:2106408,roughness:0.36,metalness:0.68}),windowGlass:new d0({color:15135482,roughness:0.05,metalness:0.14,transparent:!0,opacity:0.2,depthWrite:!1,envMapIntensity:1.6,side:N9}),techDoor:new d0({color:15132386,roughness:0.66,metalness:0.04}),techDoorFrame:new d0({color:13619146,roughness:0.62,metalness:0.08}),foyerFloor:new d0({color:13157048,roughness:0.85,metalness:0}),foyerWall:new d0({color:15526887,emissive:16774628,emissiveIntensity:0.22,roughness:0.9}),blindCassette:new d0({color:15395558,roughness:0.45,metalness:0.18}),blindFabric:new d0({map:q,color:16777215,roughness:0.92,metalness:0,side:N9}),darkMetal:new d0({color:1777185,roughness:0.46,metalness:0.72}),aluminum:new d0({color:13685976,roughness:0.28,metalness:0.88}),freeColorBadge:new d0({map:Y,color:16777215,roughness:0.45,metalness:0.05}),ledScreenOffMat:new d0({map:N,color:1448222,emissive:0,emissiveIntensity:0,roughness:0.84,metalness:0.06}),ledScreenStandbyMat:new d0({map:X,emissiveMap:X,color:16777215,emissive:16777215,emissiveIntensity:0.85,roughness:0.7,metalness:0.02}),ledScreenHoleMat:new e6({color:0,opacity:0,transparent:!1,blending:X6,fog:!1,toneMapped:!1,side:a6}),downlightTrim:new d0({color:15790316,roughness:0.42,metalness:0.12}),houseLightLens:new d0({color:16775920,emissive:16773332,emissiveIntensity:2.1,roughness:0.2}),studioShadowFloor:new cQ({opacity:0.34,transparent:!0})},O=Array.from({length:4},()=>new d0({color:16774104,emissive:16768936,emissiveIntensity:2,roughness:0.18,metalness:0.1})),W=Array.from({length:6},()=>new d0({map:U,emissiveMap:U,color:16777215,emissive:16776696,emissiveIntensity:1.45,roughness:0.24,metalness:0.25})),H=new S(new D6(65,64),E.studioShadowFloor);H.rotation.x=-Math.PI/2,H.position.y=-(i9.plinthHeight+0.1),H.receiveShadow=!0,J.add(H);let{leftWallGroup:G,rearWallGroup:R,roofGroup:F,ceilingAttachments:D,rightDynamicWindows:_,leftDynamicWindows:V,blinds:z}=JO(J,E);QO(J,E);let P=$O(D,E),L=UO(D,E,O,W),I=YO(J,E,L);LJ(F,[]),LJ(G,[V]),LJ(R,[]),LJ(J,[G,R,F,_,I.displayMesh]);let y=EO(J,P,L,I);return{root:J,lights:y,materials:E,par64LensMats:O,freeColorFaceMats:W,leftWallGroup:G,rearWallGroup:R,roofGroup:F,blinds:z,ledMeta:I}}function JO(J,Q){let{length:$,width:Z,backstageEndX:K,prosceniumFrontX:U,auditoriumHeight:Y,backstageHeight:N,stageHeight:X,wallThick:q,plinthHeight:E,plinthOverhang:O}=i9,W=$/2,H=Z/2,G=new u0;G.name="Hall2Shell",J.add(G);let R=new S(new i($+2*(q+O),E,Z+2*(q+O)),Q.birch);R.position.set(0,-E/2-0.1,0),R.castShadow=!0,R.receiveShadow=!0,G.add(R);let F=new S(new i($+2*q,0.12,Z+2*q),Q.birchDarker);F.position.set(0,-0.06,0),F.castShadow=!0,F.receiveShadow=!0,G.add(F);let D=W-U,_=new S(new R8(D,Z),Q.auditoriumCarpet);_.rotation.x=-Math.PI/2,_.position.set((U+W)/2,0.003,0),_.receiveShadow=!0,G.add(_);let V=new S(new i($+q,0.09,q),Q.birch);V.position.set(-q/2,0.045,H+q/2),V.castShadow=!0,V.receiveShadow=!0,G.add(V);let z=new S(new i(q,0.09,Z+2*q),Q.birch);z.position.set(W+q/2,0.045,0),z.castShadow=!0,z.receiveShadow=!0,G.add(z);function P(p0=0.94,J8=2.1){let P8=new u0,G9=0.05,j9=0.085,R9=new S(new i(p0+0.05,0.05,0.085),Q.techDoorFrame);R9.position.set(0,J8-0.025,0),R9.castShadow=!0,P8.add(R9);for(let k6 of[-1,1]){let O9=new S(new i(0.05,J8,0.085),Q.techDoorFrame);O9.position.set(k6*(p0/2-0.025),J8/2,0),O9.castShadow=!0,P8.add(O9)}let h9=p0-0.1,Y6=J8-0.05-0.01,z9=new S(new i(h9,Y6,0.048),Q.techDoor);z9.position.set(0,Y6/2,0.004),z9.castShadow=!0,z9.receiveShadow=!0,P8.add(z9);let a8=new S(new i(h9-0.04,0.18,0.008),Q.aluminum);a8.position.set(0,0.095,0.03),P8.add(a8);let M9=-h9/2+0.11,W9=1.02,f8=new S(new i(0.036,0.16,0.012),Q.aluminum);f8.position.set(M9,W9,0.033),P8.add(f8);let j8=new S(new i(0.11,0.018,0.02),Q.aluminum);j8.position.set(M9+0.045,W9+0.022,0.055),P8.add(j8);let P9=new S(new r0(0.009,0.009,0.032,8),Q.aluminum);return P9.rotation.x=Math.PI/2,P9.position.set(M9,W9+0.022,0.042),P8.add(P9),P8}let L=new S(new i(q-0.08,N+q,Z+2*q),Q.exteriorShell);L.position.set(-W-0.08-(q-0.08)/2,(N+q)/2,0),L.castShadow=!0,L.receiveShadow=!0,G.add(L);let I=0.94,y=2.1,M=new n8;M.moveTo(-H,X),M.lineTo(-I/2,X),M.lineTo(-I/2,X+y),M.lineTo(I/2,X+y),M.lineTo(I/2,X),M.lineTo(H,X),M.lineTo(H,N),M.lineTo(-H,N),M.closePath();let k=new v9(M);QJ(k,-H,Z,X,N-X),k.rotateY(Math.PI/2);let T=new S(k,Q.interiorWhite);T.position.set(-W+0.006,0,0),T.receiveShadow=!0,G.add(T);for(let p0 of[-1,1]){let J8=new S(new i(0.09,y,0.03),Q.interiorWhite);J8.position.set(-W-0.038,X+y/2,p0*(I/2)),J8.receiveShadow=!0,G.add(J8)}let x=new S(new i(0.09,0.03,I+0.03),Q.interiorWhite);x.position.set(-W-0.038,X+y,0),G.add(x);let f=P(I,y);f.rotation.y=Math.PI/2,f.position.set(-W-0.04,X,0),G.add(f);let p=new S(new i(q+0.01,N+q,0.04),Q.birch);p.position.set(-W-q/2,(N+q)/2,H+q-0.015),p.castShadow=!0,p.receiveShadow=!0,G.add(p);let d=new S(new i(0.04,N+q,q+0.01),Q.birch);d.position.set(-W-0.015,(N+q)/2,H+q/2),d.castShadow=!0,d.receiveShadow=!0,G.add(d);let c=[-8.25,-6.5,-4.75],t=[-1.05,4.5,6.25,8],l=[...c,...t],r=0.98,$0=2.05,Z0=4.2,R0=0.8,o=2.9,X0=o-R0,k0=(R0+o)/2,H0=2.95,N0=new n8;N0.moveTo(-W-q,0),N0.lineTo(R0,0),N0.lineTo(R0,H0),N0.lineTo(o,H0),N0.lineTo(o,0),N0.lineTo(W,0),N0.lineTo(W,Y+q),N0.lineTo(U,Y+q),N0.lineTo(U,N+q),N0.lineTo(-W-q,N+q),N0.closePath();for(let p0 of l)N0.holes.push(u7(p0,$0,Z0,r));let z0=new s9(N0,{depth:q,bevelEnabled:!1}),c0=new S(z0,Q.exteriorShell);c0.position.set(0,0,-H-q),c0.castShadow=!0,c0.receiveShadow=!0,G.add(c0);let b0=new n8;b0.moveTo(-W,X),b0.lineTo(K,X),b0.lineTo(K,N),b0.lineTo(-W,N),b0.closePath();for(let p0 of c)b0.holes.push(u7(p0,$0,Z0,r));let J0=new v9(b0);QJ(J0,-W,K- -W,X,N-X);let E0=new S(J0,Q.interiorWhite);E0.position.set(0,0,-H+0.006),E0.receiveShadow=!0,G.add(E0);let w=new n8;w.moveTo(U,0),w.lineTo(R0,0),w.lineTo(R0,H0),w.lineTo(o,H0),w.lineTo(o,0),w.lineTo(W,0),w.lineTo(W,Y),w.lineTo(U,Y),w.closePath();for(let p0 of t)w.holes.push(u7(p0,$0,Z0,r));let L0=new v9(w);QJ(L0,U,D,0,Y);let W0=new S(L0,Q.interiorWhite);W0.position.set(0,0,-H+0.006),W0.receiveShadow=!0,G.add(W0);let I0=new u0;I0.name="Hall2RightDynamicWindows",G.add(I0);let U0=[];function l0(p0,J8,P8,G9,j9){let R9=Z0-$0,h9=($0+Z0)/2,Y6=q-0.02,z9=G9+j9*(Y6/2),a8=new S(new i(r+0.02,0.04,Y6),Q.interiorWhite);a8.position.set(P8,$0+0.015,z9),a8.receiveShadow=!0,p0.add(a8);let M9=new S(new i(r+0.02,0.04,Y6),Q.interiorWhite);M9.position.set(P8,Z0-0.015,z9),p0.add(M9);for(let N6 of[-1,1]){let k9=new S(new i(0.04,R9,Y6),Q.interiorWhite);k9.position.set(P8+N6*(r/2-0.015),h9,z9),k9.receiveShadow=!0,p0.add(k9)}let W9=G9+j9*(q-0.1),f8=0.055,j8=new S(new i(r,f8,0.07),Q.windowFrame);j8.position.set(P8,Z0-f8/2,W9),p0.add(j8);let P9=new S(new i(r,f8,0.07),Q.windowFrame);P9.position.set(P8,$0+f8/2,W9),p0.add(P9);for(let N6 of[-1,1]){let k9=new S(new i(f8,R9,0.07),Q.windowFrame);k9.position.set(P8+N6*(r/2-f8/2),h9,W9),p0.add(k9)}let k6=3.55,O9=new S(new i(r-0.08,0.05,0.06),Q.windowFrame);O9.position.set(P8,k6,W9),p0.add(O9);let o9=k6-$0,K9=new S(new i(0.045,o9,0.055),Q.windowFrame);K9.position.set(P8,$0+o9/2,W9),p0.add(K9);let a9=new S(new i(r-0.08,0.032,0.045),Q.windowFrame);a9.position.set(P8,2.8,W9),p0.add(a9);let r9=new S(new R8(r-0.02,R9-0.02),Q.windowGlass);if(r9.position.set(P8,h9,G9+j9*(q-0.095)),j9>0)r9.rotation.y=Math.PI;p0.add(r9);let A9=G9+j9*0.135,_6=new S(new i(r-0.04,0.075,0.072),Q.blindCassette);_6.position.set(P8,Z0-0.055,A9),p0.add(_6);let h6=R9-0.115,ZJ=$0+0.03+h6/2,g9=new S(new R8(r-0.055,h6),Q.blindFabric);g9.position.set(P8,ZJ,A9-j9*0.008),g9.castShadow=!0,g9.receiveShadow=!0,g9.visible=!1,J8.add(g9);let BJ=Z0-0.105,CJ=$0+0.042,g6=new S(new i(r-0.05,0.024,0.022),Q.aluminum);g6.position.set(P8,BJ,A9-j9*0.012),J8.add(g6),U0.push({fabricMesh:g9,bottomBar:g6,openBarY:BJ,closedBarY:CJ})}for(let p0 of l)l0(G,I0,p0,-H,-1);function G0(p0,J8,P8,{handleLen:G9=0.85,handleY:j9=1.25}={}){let R9=new u0,h9=0.055,Y6=0.09,z9=new S(new i(p0,0.055,0.09),Q.doorFrameDark);z9.position.set(0,J8-0.0275,0),z9.castShadow=!0,R9.add(z9);for(let O9 of[-1,1]){let o9=new S(new i(0.055,J8,0.09),Q.doorFrameDark);o9.position.set(O9*(p0/2-0.0275),J8/2,0),o9.castShadow=!0,R9.add(o9)}let a8=(p0-0.11-0.012)/2,M9=J8-0.055-0.01,W9=0.052,f8=0.042,j8=0.075,P9=0.14,k6=0.036;for(let O9 of[-1,1]){let o9=O9*(a8/2+0.004),K9=new u0;K9.position.set(o9,0,0.005),R9.add(K9);let a9=new S(new i(W9,M9,0.052),Q.doorFrameDark);a9.position.set(O9*(a8/2-W9/2),M9/2,0),a9.castShadow=!0,K9.add(a9);let r9=new S(new i(f8,M9,0.052),Q.doorFrameDark);r9.position.set(-O9*(a8/2-f8/2),M9/2,0),r9.castShadow=!0,K9.add(r9);let A9=new S(new i(a8,j8,0.052),Q.doorFrameDark);A9.position.set(0,M9-j8/2,0),K9.add(A9);let _6=new S(new i(a8,P9,0.052),Q.doorFrameDark);_6.position.set(0,P9/2,0),K9.add(_6);let h6=new S(new i(a8-0.04,k6,0.046),Q.doorFrameDark);h6.position.set(0,P8,0),K9.add(h6);let ZJ=a8-W9-f8+0.01,g9=M9-j8-P9+0.01,BJ=P9+(M9-j8-P9)/2,CJ=new S(new R8(ZJ,g9),Q.windowGlass);CJ.position.set(O9*(f8-W9)/2,BJ,0.004),K9.add(CJ);let g6=-O9*(a8/2-0.085),N6=new S(new r0(0.014,0.014,G9,12),Q.aluminum);N6.position.set(g6,j9,0.055),K9.add(N6);let k9=G9*0.36;for(let U$ of[j9-k9,j9+k9]){let Y7=new S(new r0(0.009,0.009,0.052,8),Q.aluminum);Y7.rotation.x=Math.PI/2,Y7.position.set(g6,U$,0.032),K9.add(Y7)}}return R9}let y0=q-0.02;for(let p0 of[R0+0.015,o-0.015]){let J8=new S(new i(0.03,H0,y0),Q.interiorWhite);J8.position.set(p0,H0/2,-H-y0/2),J8.receiveShadow=!0,G.add(J8)}let v=new S(new i(X0,0.03,y0),Q.interiorWhite);v.position.set(k0,H0-0.015,-H-y0/2),G.add(v);let B=G0(X0,H0,2.32,{handleLen:0.85,handleY:1.25});B.position.set(k0,0,-H-0.22),G.add(B);let s=-H-0.095,Y0=new S(new i(X0-0.04,0.08,0.075),Q.blindCassette);Y0.position.set(k0,H0-0.055,s),G.add(Y0);let q0=H0-0.11,e=new S(new R8(X0-0.05,q0),Q.blindFabric);e.position.set(k0,0.03+q0/2,s+0.008),e.castShadow=!0,e.receiveShadow=!0,e.visible=!1,I0.add(e);let n0=H0-0.1,B0=0.042,j0=new S(new i(X0-0.045,0.026,0.024),Q.aluminum);j0.position.set(k0,n0,s+0.012),I0.add(j0),U0.push({fabricMesh:e,bottomBar:j0,openBarY:n0,closedBarY:B0});let i0=U-K,F0=2.95,P0=4.02,Z8=4.58,m0=new n8;m0.moveTo(-H,X),m0.lineTo(-F0,X),m0.lineTo(-F0,P0),X5(m0,F0,P0,Z8,28,!1),m0.lineTo(F0,X),m0.lineTo(H,X),m0.lineTo(H,N),m0.lineTo(-H,N),m0.closePath();let v0=new s9(m0,{depth:i0,bevelEnabled:!1});v0.rotateY(Math.PI/2);let t0=v0.attributes.position,Q8=v0.attributes.uv;for(let p0=0;p0<t0.count;p0++)Q8.setXY(p0,(t0.getZ(p0)+H)/Z,(t0.getY(p0)-X)/(N-X));Q8.needsUpdate=!0;let z8=new S(v0,Q.interiorWhite);z8.position.set(K,0,0),z8.castShadow=!0,z8.receiveShadow=!0,G.add(z8);let g=new n8;g.moveTo(-H,X),g.lineTo(-F0,X),g.lineTo(-F0,P0),X5(g,F0,P0,Z8,28,!1),g.lineTo(F0,X),g.lineTo(H,X),g.lineTo(H,Y),g.lineTo(-H,Y),g.closePath();let D0=new v9(g);QJ(D0,-H,Z,X,Y-X),D0.rotateY(Math.PI/2);let Q0=new S(D0,Q.interiorWhite);Q0.position.set(U+0.006,0,0),Q0.receiveShadow=!0,G.add(Q0);let K0=new v9(m0);QJ(K0,-H,Z,X,N-X),K0.rotateY(-Math.PI/2);let A0=new S(K0,Q.interiorWhite);A0.position.set(K-0.006,0,0),A0.receiveShadow=!0,G.add(A0);let C0=new S(new i(0.04,N+q-Y,Z+2*q),Q.exteriorShell);C0.position.set(U-0.016,Y+(N+q-Y)/2,0),C0.castShadow=!0,C0.receiveShadow=!0,G.add(C0);let e0=new S(new i(i0,N-X+q,q),Q.birch);e0.position.set((K+U)/2,X+(N-X+q)/2,H+q/2),e0.castShadow=!0,e0.receiveShadow=!0,G.add(e0);let E8=new u0;E8.name="Hall2RoofCutaway",G.add(E8);let T0=new u0;T0.name="Hall2CeilingAttachments",E8.add(T0);let s0=U-(-W-q),p8=new S(new i(s0,q,Z+2*q),Q.exteriorShell);p8.position.set((-W-q+U)/2,N+q/2,0),p8.castShadow=!0,p8.receiveShadow=!0,E8.add(p8);let V8=K- -W,q9=new S(new R8(V8,Z),Q.interiorWhite);q9.rotation.x=Math.PI/2,q9.position.set((-W+K)/2,N-0.005,0),q9.receiveShadow=!0,E8.add(q9);let i8=new S(new i(D,q,Z+2*q),Q.exteriorShell);i8.position.set((U+W)/2,Y+q/2,0),i8.castShadow=!0,i8.receiveShadow=!0,E8.add(i8);let f0=new S(new R8(D,Z),Q.interiorWhite);f0.rotation.x=Math.PI/2,f0.position.set((U+W)/2,Y-0.005,0),f0.receiveShadow=!0,E8.add(f0);let m8=new S(new i(s0+0.012,q+0.008,0.04),Q.birch);m8.position.set((-W-q+U)/2,N+q/2,H+q-0.014),m8.castShadow=!0,m8.receiveShadow=!0,E8.add(m8);let $9=new S(new i(0.04,N-Y+q+0.008,0.04),Q.birch);$9.position.set(U-0.014,Y+(N-Y+q)/2,H+q-0.014),$9.castShadow=!0,$9.receiveShadow=!0,E8.add($9);let D9=new S(new i(D+0.012,q+0.008,0.04),Q.birch);D9.position.set((U+W)/2,Y+q/2,H+q-0.014),D9.castShadow=!0,D9.receiveShadow=!0,E8.add(D9);let x9=new S(new i(D,0.03,q),Q.birchDarker);x9.position.set((U+W)/2,Y+0.005,H+q/2),E8.add(x9);let X9=new S(new i(0.04,q+0.008,Z+2*q+0.012),Q.birch);X9.position.set(W-0.012,Y+q/2,0),X9.castShadow=!0,X9.receiveShadow=!0,E8.add(X9);let E9=new S(new i(0.04,Y+q,q+0.008),Q.birch);E9.position.set(W-0.012,(Y+q)/2,-H-q/2),E9.castShadow=!0,E9.receiveShadow=!0,G.add(E9);let M8=new u0;M8.name="Hall2SymmetricLeftWall",M8.visible=!1,G.add(M8);let B9=new n8;B9.moveTo(-K,X),B9.lineTo(W,X),B9.lineTo(W,N),B9.lineTo(-K,N),B9.closePath();for(let p0 of c)B9.holes.push(u7(-p0,$0,Z0,r));let S9=new v9(B9);QJ(S9,-K,W- -K,X,N-X),S9.rotateY(Math.PI);let V9=new S(S9,Q.interiorWhite);V9.position.set(0,0,H-0.008),V9.castShadow=!0,V9.receiveShadow=!0,M8.add(V9);let Z9=1.38,b9=2.32,M6=(Z9+b9)/2,C=2.1,m=new n8;m.moveTo(-W,0),m.lineTo(-b9,0),m.lineTo(-b9,C),m.lineTo(-Z9,C),m.lineTo(-Z9,0),m.lineTo(-U,0),m.lineTo(-U,Y),m.lineTo(-W,Y),m.closePath();for(let p0 of t)m.holes.push(u7(-p0,$0,Z0,r));let n=new v9(m);QJ(n,-W,D,0,Y),n.rotateY(Math.PI);let h=new S(n,Q.interiorWhite);h.position.set(0,0,H-0.008),h.castShadow=!0,h.receiveShadow=!0,M8.add(h);let u=new u0;u.name="Hall2LeftDynamicWindows",M8.add(u);for(let p0 of l)l0(M8,u,p0,H-0.008,1);for(let p0 of[Z9,b9]){let J8=new S(new i(0.04,C,0.2),Q.interiorWhite);J8.position.set(p0,C/2,H+0.08),J8.castShadow=!0,M8.add(J8)}let O0=new S(new i(b9-Z9+0.04,0.04,0.2),Q.interiorWhite);O0.position.set(M6,C,H+0.08),O0.castShadow=!0,M8.add(O0);let _0=new S(new i(b9-Z9+0.28,C+0.45,0.08),Q.exteriorShell);_0.position.set(M6,(C+0.4)/2,H+0.16),_0.castShadow=!0,M8.add(_0);let x0=P(b9-Z9,C);x0.rotation.y=Math.PI,x0.position.set(M6,0,H+0.08),M8.add(x0);let M0=new u0;M0.name="Hall2SymmetricRearWall",M0.visible=!1,G.add(M0);let o0=-0.8,a0=0.8,g0=(o0+a0)/2,$8=a0-o0,U8=2.25,O8=new n8;O8.moveTo(-H,0),O8.lineTo(o0,0),O8.lineTo(o0,U8),O8.lineTo(a0,U8),O8.lineTo(a0,0),O8.lineTo(H,0),O8.lineTo(H,Y),O8.lineTo(-H,Y),O8.closePath();let k8=new v9(O8);QJ(k8,-H,Z,0,Y),k8.rotateY(-Math.PI/2);let W8=new S(k8,Q.interiorWhite);W8.position.set(W-0.008,0,0),W8.castShadow=!0,W8.receiveShadow=!0,M0.add(W8);for(let p0 of[o0,a0]){let J8=new S(new i(0.18,U8,0.04),Q.interiorWhite);J8.position.set(W+0.08,U8/2,p0),J8.castShadow=!0,M0.add(J8)}let w0=new S(new i(0.18,0.04,$8+0.04),Q.interiorWhite);w0.position.set(W+0.08,U8,g0),w0.castShadow=!0,M0.add(w0);let S8=G0($8,U8,1.82,{handleLen:0.65,handleY:1.05});S8.rotation.y=-Math.PI/2,S8.position.set(W+0.115,0,g0),M0.add(S8);let K8=2,T8=2.6,o8=3.1,c8=W+0.12,C9=c8+K8/2,G8=new S(new R8(K8,T8),Q.foyerFloor);G8.rotation.x=-Math.PI/2,G8.position.set(C9,0.005,g0),G8.receiveShadow=!0,M0.add(G8);let h8=new S(new R8(K8,T8),Q.foyerWall);h8.rotation.x=Math.PI/2,h8.position.set(C9,o8-0.02,g0),M0.add(h8);let u8=new S(new R8(T8,o8),Q.foyerWall);u8.rotation.y=-Math.PI/2,u8.position.set(c8+K8-0.02,o8/2,g0),M0.add(u8);for(let p0 of[-1,1]){let J8=new S(new R8(K8,o8),Q.foyerWall);J8.rotation.y=p0<0?0:Math.PI,J8.position.set(C9,o8/2,g0+p0*(T8/2-0.02)),M0.add(J8)}let d8=new S(new i(0.12,o8+0.14,T8+0.24),Q.exteriorShell);d8.position.set(c8+K8+0.06,o8/2,g0),d8.castShadow=!0,M0.add(d8);let b8=new S(new i(K8+0.24,0.14,T8+0.24),Q.exteriorShell);b8.position.set(C9,o8+0.07,g0),b8.castShadow=!0,M0.add(b8);for(let p0 of[-1,1]){let J8=new S(new i(K8+0.24,o8+0.14,0.12),Q.exteriorShell);J8.position.set(C9,o8/2,g0+p0*(T8/2+0.06)),J8.castShadow=!0,M0.add(J8)}return{leftWallGroup:M8,rearWallGroup:M0,roofGroup:E8,ceilingAttachments:T0,rightDynamicWindows:I0,leftDynamicWindows:u,blinds:U0}}function QO(J,Q){let{length:$,width:Z,prosceniumFrontX:K,stageApronEndX:U,stageHeight:Y,wallThick:N}=i9,X=$/2,q=Z/2,E=new u0;E.name="Hall2Stage",J.add(E);let O=K- -X,W=new S(new i(O,Y,Z),Q.exteriorShell);W.position.set((-X+K)/2,Y/2,0),W.castShadow=!0,W.receiveShadow=!0,E.add(W);let H=new S(new R8(O,Z),Q.stageWalnut);H.rotation.x=-Math.PI/2,H.position.set((-X+K)/2,Y+0.003,0),H.receiveShadow=!0,E.add(H);function G(x,f,p,d,c){let t=new R8(x,f);t.rotateX(-Math.PI/2);let l=t.attributes.position,r=t.attributes.uv;for(let Z0=0;Z0<l.count;Z0++){let R0=p+l.getX(Z0),o=d+l.getZ(Z0);r.setXY(Z0,(R0+X)/O,(o+q)/Z)}r.needsUpdate=!0;let $0=new S(t,Q.stageWalnut);return $0.position.set(p,c+0.003,d),$0.receiveShadow=!0,$0}let R=new S(new i(O,Y,N),Q.birchDarker);R.position.set((-X+K)/2,Y/2,q+N/2),R.castShadow=!0,R.receiveShadow=!0,E.add(R);let F=U-K,D=6.04,_=(K+U)/2,V=new S(new i(F,Y,D),Q.stageFasciaWood);V.position.set(_,Y/2,0),V.castShadow=!0,V.receiveShadow=!0,E.add(V),E.add(G(F,D,_,0,Y));let z=new S(new i(0.055,0.042,D+0.05),Q.stageEdgeTrim);z.position.set(U+0.014,Y-0.016,0),z.castShadow=!0,z.receiveShadow=!0,E.add(z);for(let x of[-1,1]){let f=new S(new i(F+0.02,0.042,0.042),Q.stageEdgeTrim);f.position.set(_,Y-0.016,x*(D/2+0.008)),f.castShadow=!0,f.receiveShadow=!0,E.add(f)}let P=new S(new i(0.028,0.095,D+0.02),Q.stageEdgeTrim);P.position.set(U+0.014,0.0475,0),P.receiveShadow=!0,E.add(P);let L=new S(new i(0.02,0.065,D),Q.stageEdgeTrim);L.position.set(U+0.01,Y-0.072,0),L.receiveShadow=!0,E.add(L);let I=Y-0.18;for(let x of[-2.97,-1.5,0,1.5,2.97]){let f=new S(new i(0.022,I,0.075),Q.stageEdgeTrim);f.position.set(U+0.011,0.095+I/2,x),f.castShadow=!0,f.receiveShadow=!0,E.add(f)}let y=6,M=Y/y,k=0.28,T=q-3.02;for(let x of[-1,1]){let f=x*(3.02+T/2);for(let p=0;p<y;p++){let d=(p+1)*M,c=U-p*k,t=c-K,l=new S(new i(t,d,T),Q.stageFasciaWood);l.position.set(K+t/2,d/2,f),l.castShadow=!0,l.receiveShadow=!0,E.add(l),E.add(G(t,T,K+t/2,f,d));let r=new S(new i(0.036,0.028,T+0.012),Q.stageEdgeTrim);r.position.set(c+0.006,d-0.011,f),r.castShadow=!0,r.receiveShadow=!0,E.add(r)}}}function $O(J,Q){let{auditoriumHeight:$,backstageHeight:Z}=i9,K=new u0;K.name="Hall2CeilingFixtures",J.add(K);let U=new r0(0.135,0.142,0.014,18),Y=new r0(0.096,0.104,0.018,16),N=new D6(0.092,16);function X(R,F,D){let _=new S(U,Q.downlightTrim);_.position.set(R,F-0.009,D),K.add(_);let V=new S(Y,Q.darkMetal);V.position.set(R,F-0.012,D),K.add(V);let z=new S(N,Q.houseLightLens);z.rotation.x=Math.PI/2,z.position.set(R,F-0.022,D),K.add(z)}let q=[-0.65,3.65,7.85],E=[-2.85,0,2.85],O=[];for(let R of q)for(let F of E)X(R,$,F),O.push({x:R,y:$-0.04,z:F});let W=[-7.6,-4.6],H=[0],G=[];for(let R of W)for(let F of H)X(R,Z,F),G.push({x:R,y:Z-0.04,z:F});return{audDownlights:O,bsDownlights:G}}function E5(J,Q=0.018){let $=new u0,Z=Q+0.016,K=new S(new K6(Q+0.008,0.01,8,18),J.aluminum);K.scale.set(1,1,1.75),$.add(K);let U=new S(new i(0.026,0.024,0.036),J.aluminum);U.position.set(Z+0.004,0.004,0),$.add(U);let Y=new S(new i(0.014,0.056,0.016),J.darkMetal);Y.position.set(Z+0.028,0.004,0),Y.rotation.x=0.35,$.add(Y);let N=0.075,X=new S(new r0(0.009,0.009,N,10),J.aluminum);return X.position.set(0,-Z-N/2,0),$.add(X),{group:$,pinTipY:-Z-N}}function W5(J,Q,$,Z,K,U,Y=18){let N=new u0;J.add(N);let X=-Z/2,q=0.13,E=0.018,O=new r0(E,E,Z,10);O.rotateX(Math.PI/2);for(let[D,_]of[[-q,-q],[q,-q],[-q,q],[q,q]]){let V=new S(O,U.aluminum);V.position.set(Q+D,$+_,0),V.castShadow=!0,N.add(V)}let W=new A(0,1,0);function H(D,_,V=0.009){let z=new A().subVectors(_,D),P=z.length(),L=new S(new r0(V,V,P,6),U.aluminum);L.position.copy(D).add(_).multiplyScalar(0.5),L.quaternion.setFromUnitVectors(W,z.normalize()),N.add(L)}let G=Z/Y;for(let D=0;D<=Y;D++){let _=X+D*G;if(D===0||D===Y||D%2===0){let V=new A(Q-q,$-q,_),z=new A(Q+q,$-q,_),P=new A(Q+q,$+q,_),L=new A(Q-q,$+q,_);H(V,z,0.011),H(z,P,0.011),H(P,L,0.011),H(L,V,0.011)}if(D<Y){let V=_+G,z=D%2===0;H(new A(Q+q,$+(z?-q:q),_),new A(Q+q,$+(z?q:-q),V)),H(new A(Q-q,$+(z?q:-q),_),new A(Q-q,$+(z?-q:q),V)),H(new A(Q+(z?-q:q),$+q,_),new A(Q+(z?q:-q),$+q,V)),H(new A(Q+(z?q:-q),$-q,_),new A(Q+(z?-q:q),$-q,V))}}let R=Math.max(0.08,K-($+q)),F=Math.min(Z*0.42,Z/2-0.35);for(let D of[-F,0,F]){let _=new S(new r0(0.015,0.015,R,8),U.darkMetal);_.position.set(Q,$+q+R/2,D),N.add(_);let V=new S(new i(0.18,0.025,0.18),U.darkMetal);V.position.set(Q,K-0.014,D),N.add(V)}return{group:N,halfBox:q,chordRadius:E}}function ZO(J,Q){let $=new u0,Z=new S(new r0(0.082,0.082,0.32,18),J.darkMetal);Z.rotation.x=Math.PI/2,Z.position.set(0,0,0.035),Z.castShadow=!0,$.add(Z);let K=new S(new r0(0.088,0.088,0.04,18),J.darkMetal);K.rotation.x=Math.PI/2,K.position.set(0,0,-0.085),$.add(K);let U=new S(new f7(0.082,16,10,0,Math.PI*2,0,Math.PI/2),J.darkMetal);U.rotation.x=-Math.PI/2,U.position.set(0,0,-0.125),U.castShadow=!0,$.add(U);let Y=new S(new K6(0.081,0.007,8,20),J.darkMetal);Y.position.set(0,0,0.195),$.add(Y);let N=new S(new D6(0.073,16),Q);N.position.set(0,0,0.182),$.add(N);let X=0.202,q=0.195,E=0.018;for(let O of[-1,1]){let W=new S(new i(q,E,0.006),J.darkMetal);W.position.set(0,O*(q/2-E/2),X),$.add(W);let H=new S(new i(E,q,0.006),J.darkMetal);H.position.set(O*(q/2-E/2),0,X),$.add(H);let G=new S(new i(0.028,0.014,0.018),J.aluminum);G.position.set(0,O*(q/2+0.004),X-0.004),$.add(G)}return $}function KO(J,Q){let $=new u0,Z=new S(new r0(0.12,0.118,0.125,18),J.darkMetal);Z.rotation.x=Math.PI/2,Z.position.set(0,0,0),Z.castShadow=!0,$.add(Z);for(let X=0;X<12;X++){let q=X*Math.PI*2/12,E=new S(new i(0.012,0.016,0.11),J.darkMetal);E.position.set(Math.cos(q)*0.122,Math.sin(q)*0.122,-0.004),E.rotation.z=q,$.add(E)}let K=new S(new r0(0.116,0.095,0.04,16),J.darkMetal);K.rotation.x=Math.PI/2,K.position.set(0,0,-0.08),K.castShadow=!0,$.add(K);let U=new R8(0.078,0.04);for(let X of[-1,1]){let q=new S(U,J.freeColorBadge);q.position.set(X*0.128,0.018,0.004),q.rotation.y=X>0?Math.PI/2:-Math.PI/2,$.add(q)}let Y=new S(new K6(0.116,0.01,8,22),J.darkMetal);Y.position.set(0,0,0.062),$.add(Y);let N=new S(new D6(0.11,20),Q);return N.position.set(0,0,0.065),$.add(N),$}function UO(J,Q,$,Z){let K=new u0;K.name="Hall2TrussesAndLights",J.add(K);let U=2.35,Y=4.58,N=W5(K,U,Y,6.4,i9.auditoriumHeight,Q,18),X=[-2.4,-0.8,0.8,2.4],q=U-N.halfBox,E=Y-N.halfBox;X.forEach((_,V)=>{let z=new u0;z.position.set(q,E,_),K.add(z);let{group:P,pinTipY:L}=E5(Q,N.chordRadius);P.rotation.y=Math.PI,z.add(P);let I=-0.145,y=new A(q,E+L+I,_),M=new A(-2.4,2.15,_*0.72),k=new A().subVectors(M,y),T=Math.hypot(k.x,k.z),x=new u0;x.position.set(0,L,0),x.rotation.y=Math.atan2(k.x,k.z),z.add(x);let f=new S(new i(0.228,0.018,0.024),Q.darkMetal);f.position.set(0,-0.011,0),x.add(f);for(let d of[-1,1]){let c=new S(new i(0.018,0.145,0.024),Q.darkMetal);c.position.set(d*0.105,-0.078,0),x.add(c);let t=new S(new r0(0.021,0.021,0.022,10),Q.darkMetal);t.rotation.z=Math.PI/2,t.position.set(d*0.122,I,0),x.add(t)}let p=ZO(Q,$[V]);p.position.set(0,I,0),p.rotation.x=Math.atan2(-k.y,T),x.add(p)});let O=-6.1,W=4.62,H=W5(K,O,W,6,i9.backstageHeight,Q,18),G=[-2.5,-1.5,-0.5,0.5,1.5,2.5],R=O+H.halfBox,F=W-H.halfBox;G.forEach((_,V)=>{let z=new u0;z.position.set(R,F,_),K.add(z);let{group:P,pinTipY:L}=E5(Q,H.chordRadius);z.add(P);let I=-0.175,y=new A(R,F+L+I,_),M=new A(-2.2,1.85,_*0.85),k=new A().subVectors(M,y),T=Math.hypot(k.x,k.z),x=new u0;x.position.set(0,L,0),x.rotation.y=Math.atan2(k.x,k.z),z.add(x);let f=new S(new i(0.325,0.02,0.026),Q.darkMetal);f.position.set(0,-0.012,0),x.add(f);let p=new S(new i(0.3,0.018,0.024),Q.darkMetal);p.position.set(0,-0.036,-0.058),p.rotation.x=0.25,x.add(p);for(let c of[-1,1]){let t=new S(new i(0.018,0.175,0.026),Q.darkMetal);t.position.set(c*0.154,-0.095,0),x.add(t);let l=new S(new i(0.016,0.155,0.024),Q.darkMetal);l.position.set(c*0.142,-0.105,-0.028),l.rotation.x=-0.3,x.add(l);let r=new S(new r0(0.028,0.028,0.026,10),Q.darkMetal);r.rotation.z=Math.PI/2,r.position.set(c*0.172,I,0),x.add(r)}let d=KO(Q,Z[V]);d.position.set(0,I,0),d.rotation.x=Math.atan2(-k.y,T),x.add(d)});function D(_,V,z){let P=new u0;P.position.set(_,V,0);let L=new S(new i(0.06,0.08,0.06),Q.darkMetal);L.position.set(0,0.09,0),P.add(L);let I=new S(new i(0.11,0.085,0.09),Q.darkMetal);P.add(I);let y=new S(new r0(0.028,0.032,0.055,14),Q.darkMetal);y.rotation.z=Math.PI/2,y.position.set(z*0.075,0,0),P.add(y),K.add(P)}return D(U-0.11,Y-0.22,-1),D(O+0.11,W-0.22,1),{frontTrussX:U,frontTrussY:Y,backTrussX:O,backTrussY:W,frontParZs:X,backParZs:G}}function YO(J,Q,$){let Z=new u0;Z.name="Hall2LedScreen16x9",J.add(Z);let K=i9.stageHeight,U=$.backTrussX,Y=4.8,N=2.7,X=K+0.032,q=X+N/2,E=new S(new i(0.11,N+0.06,Y+0.06),Q.darkMetal);E.position.set(U,q,0),E.castShadow=!0,E.receiveShadow=!0,Z.add(E);let O=new S(new R8(Y,N),Q.ledScreenOffMat);O.name="Hall2LedDisplayFace",O.rotation.y=Math.PI/2,O.position.set(U+0.058,q,0),Z.add(O);let W=U-0.062;for(let D=0;D<=8;D++){let _=-Y/2+D*Y/8,V=new S(new i(0.025,N,0.024),Q.exteriorShell);V.position.set(W,q,_),Z.add(V)}for(let D=0;D<=5;D++){let _=X+D*N/5,V=new S(new i(0.025,0.024,Y),Q.exteriorShell);V.position.set(W,_,0),Z.add(V)}let H=new S(new i(0.09,0.42,0.64),Q.exteriorShell);H.position.set(U-0.1,X+0.55,0),Z.add(H);let G=U-0.17,F=X+N-0.22-K;for(let D of[-1.85,0,1.85]){let _=new S(new i(0.065,F,0.065),Q.darkMetal);_.position.set(G,K+F/2,D),_.castShadow=!0,Z.add(_);let V=new S(new i(0.62,0.045,0.12),Q.darkMetal);V.position.set(U-0.35,K+0.0225,D),V.castShadow=!0,Z.add(V);for(let y of[K+0.55,K+2.15]){let M=new S(new i(0.11,0.04,0.04),Q.darkMetal);M.position.set(U-0.115,y,D),M.castShadow=!0,Z.add(M)}let z=new A(G,K+1.05,D),P=new A(U-0.61,K+0.04,D),L=new A().subVectors(P,z),I=new S(new i(0.036,L.length(),0.036),Q.darkMetal);I.position.copy(z).add(P).multiplyScalar(0.5),I.quaternion.setFromUnitVectors(new A(0,1,0),L.clone().normalize()),I.castShadow=!0,Z.add(I)}return{screenX:U,screenCenterY:q,screenW:Y,screenH:N,displayMesh:O}}var NO=[{id:"warm",label:"Тёплый",r:1,g:0.945,b:0.863},{id:"neutral",label:"Белый",r:1,g:1,b:1},{id:"amber",label:"Янтарь",r:1,g:0.667,b:0.267},{id:"blue",label:"Синий",r:0.231,g:0.486,b:1},{id:"purple",label:"Пурпур",r:0.659,g:0.298,b:1},{id:"teal",label:"Бирюза",r:0.18,g:0.902,b:0.773}],FK=[{id:"standard",label:"Стандарт",frontPars:[0.85,0.85,0.85,0.85],backLeds:Array.from({length:6},()=>({dimmer:1,r:0,g:0,b:0,w:1}))},{id:"sermon",label:"Проповедь",frontPars:[0.5,1,1,0.5],backLeds:Array.from({length:6},()=>({dimmer:0.65,r:0.08,g:0.16,b:0.36,w:0.9}))},{id:"worship",label:"Поклонение",frontPars:[0.32,0.64,0.64,0.32],backLeds:[{dimmer:1,r:0.1,g:0.25,b:1,w:0.04},{dimmer:1,r:0.58,g:0.14,b:1,w:0.04},{dimmer:1,r:0.08,g:0.32,b:1,w:0.05},{dimmer:1,r:0.08,g:0.32,b:1,w:0.05},{dimmer:1,r:0.58,g:0.14,b:1,w:0.04},{dimmer:1,r:0.1,g:0.25,b:1,w:0.04}]},{id:"sunset",label:"Закат",frontPars:[0.82,0.92,0.92,0.82],backLeds:[{dimmer:1,r:0.95,g:0.18,b:0.12,w:0.04},{dimmer:1,r:1,g:0.42,b:0.06,w:0.08},{dimmer:1,r:1,g:0.68,b:0.14,w:0.12},{dimmer:1,r:1,g:0.68,b:0.14,w:0.12},{dimmer:1,r:1,g:0.36,b:0.14,w:0.06},{dimmer:1,r:0.86,g:0.12,b:0.28,w:0.04}]}],qO=[{id:"chase_wave",label:"Волна"},{id:"chase_runner",label:"Бегущий"},{id:"chase_spectrum",label:"Радуга"},{id:"chase_pulse",label:"Пульс"}],z6=new F8;function XO(J,Q,$,Z,K){let U=Math.max(0,Q)+Math.max(0,K),Y=Math.max(0,$)+Math.max(0,K)*0.985,N=Math.max(0,Z)+Math.max(0,K)*0.95,X=Math.max(U,Y,N);if(X<=0.0001)return J.setRGB(0,0,0,F6),0;let q=X>1?1/X:1;return J.setRGB(U*q,Y*q,N*q,F6),Math.min(1.45,Math.min(1,X)+Math.max(0,X-1)*0.22)}function EO(J,Q,$,Z){let K=new Q7(15659766,3682860,0.25);J.add(K);let U=new JJ(16774368,2.2);U.position.set(5,14.5,-19.5),U.target.position.set(0,1,0),U.castShadow=!0,U.shadow.mapSize.set(2048,2048),U.shadow.camera.near=2,U.shadow.camera.far=52,U.shadow.camera.left=-14,U.shadow.camera.right=14,U.shadow.camera.top=14,U.shadow.camera.bottom=-14,U.shadow.bias=-0.0006,U.shadow.normalBias=0.025,J.add(U),J.add(U.target);let Y=new JJ(16774890,0.55);Y.position.set(14,15,16),Y.castShadow=!1,J.add(Y);let N=[];for(let O of Q.audDownlights){let W=new V6(16773596,18,11.5,Math.PI/2.65,0.78,1.55);W.position.set(O.x,O.y,O.z),W.target.position.set(O.x,0,O.z),W.castShadow=!1,W.userData.baseIntensity=18,J.add(W),J.add(W.target),N.push(W)}for(let O of Q.bsDownlights){let W=new V6(16773596,24,12.5,Math.PI/2.65,0.78,1.55);W.position.set(O.x,O.y,O.z),W.target.position.set(O.x,i9.stageHeight,O.z),W.castShadow=!1,W.userData.baseIntensity=24,J.add(W),J.add(W.target),N.push(W)}let X=[];$.frontParZs.forEach((O)=>{let W=new V6(16770236,48,15,Math.PI/7.8,0.56,1.45);W.position.set(2.15,4.28,O),W.target.position.set(-2.5,1.45,O*0.72),W.castShadow=!0,W.shadow.mapSize.set(512,512),W.shadow.bias=-0.0006,W.shadow.normalBias=0.025,W.userData.baseIntensity=48,J.add(W),J.add(W.target),X.push(W)});let q=[];$.backParZs.forEach((O,W)=>{let H=new V6(16776952,32,8.4,Math.PI/5.4,0.78,1.5);if(H.position.set($.backTrussX+0.25,$.backTrussY-0.3,O),H.target.position.set(-3.6,1.05,O*0.62),H.castShadow=W===1||W===4,H.castShadow)H.shadow.mapSize.set(512,512),H.shadow.camera.near=1.2,H.shadow.camera.far=10,H.shadow.bias=-0.0005,H.shadow.normalBias=0.025;H.userData.baseIntensity=32,J.add(H),J.add(H.target),q.push(H)});let E=new f6(13687012,7.5,8.5,1.65);return E.position.set(Z.screenX+1.85,Z.screenCenterY-0.65,0),E.visible=!1,J.add(E),{hemiLight:K,outdoorSun:U,cutawayFill:Y,houseLights:N,frontParLights:X,backLedLights:q,ledScreenLight:E}}var O5={id:"hall-2",name:"Актовый зал",shortName:"Зал 2",subtitle:"Архитектурный разрез · по видеообзору",meta:"19.2×9.0×6.7 м · арка, фермы, LED-экран",badge:"02",iconType:"auditorium",hasWindows:!0,hasLedScreen:!0,hasHdri:!0,hasDmxConsole:!0,stageScenes:FK,stageChases:qO,houseColorPresets:NO,fogDensity:0,cameraBounds:{xMin:-9.15,xMax:9.15,zMin:-4.1,zMax:4.1,yMin:0.65,yMaxAud:4.9,yMaxBs:6.3,prosceniumX:-3.1},controls:{minDistance:2.2,maxDistance:52},defaultPreset:"hero",cameraPresets:{hero:{label:"3D-модель",pos:new A(22,5.1,21.5),target:new A(0.8,2.35,-0.35),fov:34},cam1:{label:"Камера 1",pos:new A(7.8,2.05,0),target:new A(-5.5,2.45,0),fov:45},cam2:{label:"Камера 2",pos:new A(3.4,2.05,0),target:new A(-5.6,2.45,0),fov:42},cam3:{label:"Камера 3",pos:new A(4.6,2.1,3.35),target:new A(-4.5,2.3,-0.45),fov:44},cam4:{label:"Камера 4",pos:new A(4.6,2.1,-3.35),target:new A(-4.5,2.3,0.45),fov:44},cam5:{label:"Камера 5",pos:new A(2.05,4.3,0),target:new A(-5.6,1.75,0),fov:50},cam6:{label:"Камера 6",pos:new A(-5.78,4.34,0),target:new A(-0.85,1.05,0),fov:58}},animationShots:[{id:"crane_left",label:"Кран слева",duration:7.5,type:"crane",fromPos:[2.6,1.55,3.45],toPos:[0.9,3.55,2.55],arcOffset:[0.35,0.35,0.35],fromTarget:[-4.2,2.25,-0.35],toTarget:[-4.8,2.35,0.15],fromFov:44,toFov:42},{id:"truss_front",label:"Передняя ферма",duration:4.5,type:"static",fromPos:[2.05,4.3,0],toPos:[2.05,4.3,0],fromTarget:[-5.6,1.75,0],toTarget:[-5.6,1.75,0],fromFov:50,toFov:50},{id:"dolly_rear",label:"Тележка сзади",duration:7.5,type:"dolly",fromPos:[7.95,1.95,-2.55],toPos:[7.95,1.95,2.55],fromTarget:[-4.8,2.35,0.35],toTarget:[-4.8,2.35,-0.35],fromFov:45,toFov:45},{id:"truss_back",label:"Задняя ферма",duration:4.5,type:"static",fromPos:[-5.78,4.34,0],toPos:[-5.78,4.34,0],fromTarget:[-0.85,1.05,0],toTarget:[-0.85,1.05,0],fromFov:58,toFov:58},{id:"crane_right",label:"Кран справа (дальний)",duration:8.5,type:"crane",fromPos:[6.45,1.35,-3.65],toPos:[3.65,4.2,-2.15],arcOffset:[0.45,0.45,-0.45],fromTarget:[-4.4,2.25,0.45],toTarget:[-5,2.35,-0.2],fromFov:46,toFov:42}],build(){let J=eW(),{root:Q,lights:$,materials:Z,par64LensMats:K,freeColorFaceMats:U,leftWallGroup:Y,rearWallGroup:N,roofGroup:X,blinds:q,ledMeta:E}=J,O=1.2,W=1.45;function H(F,D,_,V){let z=$.frontParLights[F],P=K[F],L=Math.max(0,Math.min(1,D)),I=_&&L>0.002;if(z)z.visible=I,z.intensity=I?z.userData.baseIntensity*V*L:0;if(P)P.emissiveIntensity=I?0.15+2.35*L*Math.max(0.65,V):0.04}function G(F,D,_,V){let z=$.backLedLights[F],P=U[F],L=Math.max(0,Math.min(1,D.dimmer??1)),I=XO(z6,D.r??0,D.g??0,D.b??0,D.w??0),y=_&&L>0.002&&I>0.002;if(z)if(z.visible=y,y)z.color.copy(z6),z.intensity=z.userData.baseIntensity*V*L*I;else z.intensity=0;if(P)if(y)P.emissive.copy(z6),P.emissiveIntensity=(0.35+1.9*L)*Math.max(0.65,V);else P.emissive.setHex(1118998),P.emissiveIntensity=0.04}function R(F,D,_){let V=Math.max(0,Math.min(1,F?.dimmer??0.85)),z=Math.max(0,Math.min(1,F?.r??1)),P=Math.max(0,Math.min(1,F?.g??0.945)),L=Math.max(0,Math.min(1,F?.b??0.863));z6.setRGB(z,P,L,F6);let I=D&&V>0.002&&z+P+L>0.003;if($.houseLights.forEach((y)=>{if(y.visible=I,I)y.color.copy(z6),y.intensity=y.userData.baseIntensity*_*V;else y.intensity=0}),I)Z.houseLightLens.emissive.copy(z6),Z.houseLightLens.emissiveIntensity=0.25+2.15*V;else Z.houseLightLens.emissive.setHex(1118740),Z.houseLightLens.emissiveIntensity=0.04}return{root:Q,lights:$,materials:Z,ledMeta:E,applyState({lightMode:F="stage",envMode:D="day_open",screenEnabled:_=!1,screenHasVideo:V=!1,dmxState:z=null}){let P=F==="both"||F==="stage",L=F==="both"||F==="house",I=D==="day_blackout",y=D==="night",M=1,k=0.24,T=1,x=0.24,f=0.55,p=1,d=1.25,c=1.5;if(F==="stage")if(p=0,D==="day_open")M=0.98,k=0.24,T=0.95,x=0.22,f=0.42,d=1.3,c=1.65;else if(I)M=0.95,k=0.07,T=0.34,x=0.07,f=0.2,d=1.4,c=1.85;else M=0.95,k=0.07,T=0.78,x=0.08,f=0.22,d=1.4,c=1.9;else if(F==="house")if(d=0,c=0,D==="day_open")M=1.02,k=0.42,T=1.05,x=0.48,f=0.65,p=1.2;else if(I)M=1,k=0.16,T=0.36,x=0.2,f=0.45,p=1.35;else M=1,k=0.18,T=0.85,x=0.2,f=0.45,p=1.35;else if(D==="day_open")M=1,k=0.38,T=1,x=0.36,f=0.58,p=0.95,d=0.85,c=1;else if(I)M=0.97,k=0.16,T=0.36,x=0.18,f=0.4,p=1.08,d=1.05,c=1.25;else M=0.97,k=0.16,T=0.85,x=0.18,f=0.4,p=1.08,d=1.05,c=1.3;if(O=d,W=c,$.hemiLight.intensity=x,$.cutawayFill.intensity=f,I)$.outdoorSun.visible=!1,$.outdoorSun.intensity=0;else if(y)$.outdoorSun.visible=!0,$.outdoorSun.color.setHex(8168668),$.outdoorSun.intensity=0.18;else $.outdoorSun.visible=!0,$.outdoorSun.color.setHex(16774368),$.outdoorSun.intensity=F==="stage"?1.8:2.2;for(let l of q)l.fabricMesh.visible=I,l.bottomBar.position.y=I?l.closedBarY:l.openBarY,l.bottomBar.updateMatrix();if(y)Z.foyerWall.color.setHex(13160152),Z.foyerWall.emissive.setHex(3818064),Z.foyerWall.emissiveIntensity=0.12;else if(I)Z.foyerWall.color.setHex(14474968),Z.foyerWall.emissive.setHex(16774368),Z.foyerWall.emissiveIntensity=0.18;else Z.foyerWall.color.setHex(15855593),Z.foyerWall.emissive.setHex(16775146),Z.foyerWall.emissiveIntensity=0.28;R(z?.house,L,p);let t=z?.frontPars||[0.85,0.85,0.85,0.85];for(let l=0;l<4;l++)H(l,t[l]??0.85,P,d);if(!z?.activeChase||!P){let l=z?.backLeds||FK[0].backLeds;for(let r=0;r<6;r++)G(r,l[r]||FK[0].backLeds[r],P,c)}if(!_)E.displayMesh.material=Z.ledScreenOffMat,$.ledScreenLight.visible=!1,$.ledScreenLight.intensity=0;else if(!V)E.displayMesh.material=Z.ledScreenStandbyMat,$.ledScreenLight.visible=!0,$.ledScreenLight.intensity=3.5;else E.displayMesh.material=Z.ledScreenHoleMat,$.ledScreenLight.visible=!0,$.ledScreenLight.intensity=7.5;return{exposure:M,envIntensity:k,backgroundIntensity:T,hdriKey:y?"night":"day",hdriRotationY:y?0.35:-0.65}},applyChase(F,D,_){if(!_)return;let V=W,z=O;if(F==="chase_wave"){for(let P=0;P<6;P++){let L=D*2.1-P*0.65,I=0.5+0.5*Math.sin(L);G(P,{dimmer:0.35+0.65*I,r:0.08+0.52*I,g:0.25+0.22*(1-I),b:1,w:0.05+0.12*I},!0,V)}for(let P=0;P<4;P++){let L=0.55+0.25*Math.sin(D*1.1+P*0.7);H(P,L,!0,z)}}else if(F==="chase_runner"){let P=(D*2.8%6+6)%6;for(let L=0;L<6;L++){let I=Math.min(Math.abs(L-P),6-Math.abs(L-P)),y=Math.max(0.08,1-I*0.65);G(L,{dimmer:y,r:1,g:0.48*y+0.12,b:0.08,w:0.45*y*y},!0,V)}for(let L=0;L<4;L++)H(L,0.55,!0,z)}else if(F==="chase_spectrum"){for(let P=0;P<6;P++){let L=((D*0.18+P/6)%1+1)%1;z6.setHSL(L,0.92,0.52),G(P,{dimmer:1,r:z6.r,g:z6.g,b:z6.b,w:0.04},!0,V)}for(let P=0;P<4;P++)H(P,0.5,!0,z)}else if(F==="chase_pulse"){let P=0.5+0.5*Math.sin(D*2.2),L=0.5+0.5*Math.sin(D*2.2+Math.PI);for(let I=0;I<6;I++){let y=I%2===0?P:L;G(I,{dimmer:0.35+0.65*y,r:0.92*y+0.08,g:0.25*(1-y),b:0.95*(1-y)+0.18,w:0.18*y},!0,V)}for(let I=0;I<4;I++)H(I,0.48+0.38*P,!0,z)}},updateVisibility(F){let D=i9.length/2,_=i9.width/2;if(Y){if(Y.visible=F.z<_-0.05&&F.x<D+0.25&&F.y<i9.backstageHeight+0.05,$.cutawayFill)$.cutawayFill.visible=!Y.visible}if(N)N.visible=F.x<D-0.15&&F.z<_-0.05&&F.z>-_+0.05&&F.y<i9.auditoriumHeight+0.05;if(X)X.visible=F.y<10.5},dispose(){Z$(Q)}}}};var $J=[q5,O5];function F5(J){return $J.find((Q)=>Q.id===J)||$J[0]}var b6=100,WO=380,H5="20261231-hall2-dmx-hdri",OO={day:`./assets/hdri/day.hdr?v=${H5}`,night:`./assets/hdri/night.hdr?v=${H5}`};function FO(J){if(J==="auditorium")return`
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
  `}function HK(J){let Q=document.getElementById("error-banner"),$=document.getElementById("loading-overlay");if($)$.classList.add("is-hidden");if(Q)Q.textContent=J,Q.classList.remove("hidden")}function HO(J){if(!J)return 0;if(/^\d+$/.test(J))return parseInt(J,10);let Q=0,$=J.match(/(\d+)h/i),Z=J.match(/(\d+)m/i),K=J.match(/(\d+)s/i);if($)Q+=parseInt($[1],10)*3600;if(Z)Q+=parseInt(Z[1],10)*60;if(K)Q+=parseInt(K[1],10);return Q}function D5(J){let Q=(J||"").trim();if(!Q)return null;if(/^[A-Za-z0-9_-]{11}$/.test(Q))return{videoId:Q,startSeconds:0};let $;try{$=new URL(Q.startsWith("http://")||Q.startsWith("https://")?Q:`https://${Q}`)}catch{return null}let Z=$.hostname.replace(/^www\./i,"").toLowerCase(),K=HO($.searchParams.get("t")||$.searchParams.get("start")),U="";if(Z==="youtu.be")U=$.pathname.split("/").filter(Boolean)[0]||"";else if(Z==="youtube.com"||Z==="m.youtube.com"||Z==="music.youtube.com"||Z==="youtube-nocookie.com")if($.pathname==="/watch")U=$.searchParams.get("v")||"";else{let Y=$.pathname.split("/").filter(Boolean);if(Y.length>=2&&["embed","live","shorts","v"].includes(Y[0]))U=Y[1]}if(!/^[A-Za-z0-9_-]{11}$/.test(U))return null;return{videoId:U,startSeconds:K}}function V5(J){return 1-Math.pow(1-J,3)}function DO(J){return-(Math.cos(Math.PI*J)-1)/2}function VO(J,Q,$){let Z=(K)=>Math.max(0,Math.min(255,Math.round(K*255)));return"#"+[Z(J),Z(Q),Z($)].map((K)=>K.toString(16).padStart(2,"0")).join("")}function G5(J){let Q=J?.stageScenes?.[0],$=J?.houseColorPresets?.[0]||{r:1,g:0.945,b:0.863};return{activeScene:Q?.id||"standard",activeChase:null,chaseStartTime:0,chaseFrozen:!1,chaseFrozenSec:0,frontTarget:"all",backTarget:"all",frontPars:Q?[...Q.frontPars]:[0.85,0.85,0.85,0.85],backLeds:Q?Q.backLeds.map((Z)=>({...Z})):Array.from({length:6},()=>({dimmer:1,r:0,g:0,b:0,w:1})),house:{dimmer:0.85,r:$.r,g:$.g,b:$.b}}}function R5(){let J=document.getElementById("scene-canvas"),Q=document.getElementById("css3d-layer"),$=document.getElementById("camera-cut-veil");if(!J){HK("Не удалось найти элемент canvas для отображения 3D-сцены.");return}let Z;try{Z=new UK({canvas:J,antialias:!0,powerPreference:"high-performance",alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!1})}catch(j){HK(`Ваш браузер не поддерживает WebGL: ${j?.message||j}`);return}Z.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Z.setSize(window.innerWidth,window.innerHeight),Z.setClearColor(723981,1),Z.outputColorSpace=F6,Z.toneMapping=kQ,Z.shadowMap.enabled=!0,Z.shadowMap.type=FQ,Z.shadowMap.autoUpdate=!1,Z.shadowMap.needsUpdate=!0;let K=new GJ,U=new j7(723981,0.022);K.background=null,K.fog=U;let Y=new GJ,N=new Y9(33,window.innerWidth/window.innerHeight,0.1*b6,180*b6),X=Q?new OK({element:Q}):null;if(X)X.setSize(window.innerWidth,window.innerHeight);let q=new p7(Z),E=q.fromScene(new XK,0.04).texture;K.environment=E,q.dispose();let O=new EK,W={day:null,night:null},H={day:null,night:null},G="day",R=-0.65,F=1;function D(){if(!T0)return;if(T0.hasHdri){K.fog=null;let j=W[G];if(j){if(K.environment=j,K.background=j,K.backgroundIntensity=F,K.backgroundRotation)K.backgroundRotation.y=R;if(K.environmentRotation)K.environmentRotation.y=R}else K.environment=E,K.background=null,_(G)}else{if(K.fog=U,K.fog.density=T0.fogDensity??0.022,K.environment=E,K.background=null,K.backgroundRotation)K.backgroundRotation.y=0;if(K.environmentRotation)K.environmentRotation.y=0}}function _(j){if(W[j])return Promise.resolve(W[j]);if(H[j])return H[j];let b=OO[j];if(!b)return Promise.resolve(null);return H[j]=new Promise((a)=>{O.load(b,(h0)=>{if(h0.mapping=cJ,W[j]=h0,T0?.hasHdri&&G===j)D(),Z.shadowMap.needsUpdate=!0,w0(3);a(h0)},void 0,(h0)=>{console.warn(`Failed to load HDRI "${j}"`,h0),H[j]=null,a(null)})}),H[j]}let V=new Y9(33,window.innerWidth/window.innerHeight,0.1,180);V.rotation.order="YXZ";let z=new qK(V,J);z.enableDamping=!0,z.dampingFactor=0.08,z.rotateSpeed=0.72,z.zoomSpeed=0.85,z.panSpeed=0.7,z.maxPolarAngle=Math.PI*0.495,z.autoRotate=!1;let P=document.getElementById("hall-title"),L=document.getElementById("hall-subtitle"),I=document.getElementById("hall-count-label"),y=document.getElementById("hall-menu-count"),M=document.getElementById("btn-hall-menu"),k=document.getElementById("hall-menu"),T=document.getElementById("hall-menu-list"),x=document.getElementById("hall-switcher"),f=document.getElementById("camera-preset-grid"),p=document.querySelectorAll("[data-light-mode]"),d=document.getElementById("section-windows"),c=document.querySelectorAll("[data-env-mode]"),t=document.getElementById("section-dmx"),l=document.querySelectorAll("[data-dmx-tab]"),r=document.querySelectorAll("[data-dmx-pane]"),$0=document.getElementById("stage-scenes-grid"),Z0=document.getElementById("stage-chases-grid"),R0=document.getElementById("front-par-selector"),o=document.getElementById("back-led-selector"),X0=document.getElementById("slider-front-dim"),k0=document.getElementById("val-front-dim"),H0=document.getElementById("slider-back-dim"),N0=document.getElementById("val-back-dim"),z0=document.getElementById("slider-back-r"),c0=document.getElementById("val-back-r"),b0=document.getElementById("slider-back-g"),J0=document.getElementById("val-back-g"),E0=document.getElementById("slider-back-b"),w=document.getElementById("val-back-b"),L0=document.getElementById("slider-back-w"),W0=document.getElementById("val-back-w"),I0=document.querySelectorAll("[data-house-dim]"),U0=document.getElementById("slider-house-dim"),l0=document.getElementById("val-house-dim"),G0=document.getElementById("house-color-presets"),y0=document.getElementById("slider-house-r"),v=document.getElementById("val-house-r"),B=document.getElementById("slider-house-g"),s=document.getElementById("val-house-g"),Y0=document.getElementById("slider-house-b"),q0=document.getElementById("val-house-b"),e=document.getElementById("section-led-screen"),n0=document.querySelectorAll("[data-screen-power]"),B0=document.getElementById("screen-controls"),j0=document.getElementById("led-url-form"),i0=document.getElementById("led-youtube-url"),F0=document.getElementById("led-playback-row"),P0=document.getElementById("btn-led-playpause"),Z8=document.getElementById("btn-led-mute"),m0=document.getElementById("led-url-status"),v0=document.getElementById("aspect-mask-overlay"),t0=document.getElementById("camera-rig-dock"),Q8=document.getElementById("rig-fov-slider"),z8=document.getElementById("rig-fov-val"),g=document.getElementById("btn-rig-reset"),D0=document.querySelectorAll("[data-rig-action]"),Q0=document.getElementById("controls-hint"),K0=document.getElementById("anim-status-pill"),A0=document.getElementById("anim-status-text"),C0=document.getElementById("btn-reset"),e0=document.getElementById("btn-toggle-panel"),E8=document.getElementById("control-panel"),T0=null,s0=null,p8="hero",V8="orbit",q9="stage",i8="day_open",f0=G5(null),m8=!1,$9=null,D9=0,x9=!0,X9=!0,E9=null,M8=null,B9=null,S9=0,V9=0,Z9=!1,b9=0,M6=0,C=null,m=0,n=null,h={active:!1,frozen:!1,shotIndex:0,shotStartTime:0,fadeStartTime:-1},u=null,O0=!1,_0=0,x0=0,M0=!1,o0=14,a0=new A,g0=new A,$8=new A,U8=new A,O8=new A,k8=new A,W8=new A(0,1,0);function w0(j=2){if(_0=Math.max(_0,j),u===null)u=requestAnimationFrame(Y$)}function S8(j){if(!k||!M)return;k.classList.toggle("is-closed",!j),M.setAttribute("aria-expanded",String(j))}function K8(j){if($)$.style.opacity=j>0.004?j.toFixed(3):"0"}function T8(j,b=""){if(!m0)return;m0.textContent=j,m0.classList.toggle("is-error",b==="error"),m0.classList.toggle("is-ok",b==="ok")}function o8(){let j=q9==="stage"||q9==="both";return Boolean(s0?.applyChase&&T0?.hasDmxConsole&&f0.activeChase&&!f0.chaseFrozen&&j)}let c8=14,C9=75,G8=document.getElementById("hud-footer");function h8(){let j=Math.round(V.fov);if(Q8)Q8.value=String((c8+C9-V.fov).toFixed(1));if(z8)z8.textContent=`${j}°`}function u8(){let j=V8==="camera"&&!h.active,b=V8==="camera"||h.active;if(z.enabled=!j&&!h.active,J.classList.toggle("is-camera-mode",j),v0)v0.classList.toggle("is-hidden",!b);if(t0)t0.classList.toggle("is-hidden",!j);if(G8)G8.classList.toggle("is-hidden",j||h.active);if(h8(),Q0)Q0.innerHTML="<span>ЛКМ — вращение</span>"+'<span class="dot" aria-hidden="true">·</span>'+"<span>ПКМ — сдвиг</span>"+'<span class="dot" aria-hidden="true">·</span>'+"<span>Колесо — приближение</span>"}function d8(j,b){if($8.subVectors(b,j),$8.lengthSq()<0.00000001)return;$8.normalize(),V9=v8.clamp(Math.asin(v8.clamp($8.y,-0.99,0.99)),-1.25,1.25),S9=Math.atan2(-$8.x,-$8.z)}function b8(){V.rotation.order="YXZ",V.rotation.set(V9,S9,0),O8.set(0,0,-1).applyEuler(V.rotation).normalize(),z.target.copy(V.position).addScaledVector(O8,5),V.updateMatrixWorld()}function p0(j){let b=T0?.cameraBounds;if(!b)return;j.x=v8.clamp(j.x,b.xMin,b.xMax),j.z=v8.clamp(j.z,b.zMin,b.zMax);let a=j.x<b.prosceniumX?b.yMaxBs:b.yMaxAud;j.y=v8.clamp(j.y,b.yMin,a)}function J8(j,b){if(!j||V8!=="camera"||h.active)return;let a=2.4,h0=1.65,q8=0.95,A8=0.72,x8=24;O8.set(-Math.sin(S9),0,-Math.cos(S9)).normalize(),k8.crossVectors(O8,W8).normalize();let _8=!1;if(j==="forward")V.position.addScaledVector(O8,a*b),p0(V.position),_8=!0;else if(j==="back")V.position.addScaledVector(O8,-a*b),p0(V.position),_8=!0;else if(j==="left")V.position.addScaledVector(k8,-a*b),p0(V.position),_8=!0;else if(j==="right")V.position.addScaledVector(k8,a*b),p0(V.position),_8=!0;else if(j==="up")V.position.y+=h0*b,p0(V.position),_8=!0;else if(j==="down")V.position.y-=h0*b,p0(V.position),_8=!0;else if(j==="pan_left")S9+=q8*b,_8=!0;else if(j==="pan_right")S9-=q8*b,_8=!0;else if(j==="tilt_up")V9=v8.clamp(V9+A8*b,-1.25,1.25),_8=!0;else if(j==="tilt_down")V9=v8.clamp(V9-A8*b,-1.25,1.25),_8=!0;else if(j==="zoom_in")V.fov=v8.clamp(V.fov-x8*b,14,75),V.updateProjectionMatrix(),h8(),_8=!0;else if(j==="zoom_out")V.fov=v8.clamp(V.fov+x8*b,14,75),V.updateProjectionMatrix(),h8(),_8=!0;if(_8){if(b8(),s0)s0.updateVisibility(V.position);G9(),w0(2)}}function P8(){if(M8){try{M8.src="about:blank"}catch{}M8=null}if(E9)Y.remove(E9),E9=null}function G9(){if(!E9)return;let j=s0?.ledMeta,b=Boolean(m8&&$9&&j)&&V.position.x>j.screenX+0.05;E9.visible=b}function j9(){let j=s0?.ledMeta;if(!X||!j||!m8||!$9){P8();return}let b=D9>0?`&start=${D9}`:"",a=`https://www.youtube.com/embed/${$9}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${$9}&enablejsapi=1${b}`;if(E9&&M8&&M8.dataset.embedUrl===a){G9();return}P8();let h0=document.createElement("div");h0.style.width="960px",h0.style.height="540px",h0.style.background="#05070a",h0.style.overflow="hidden",h0.style.pointerEvents="none";let q8=document.createElement("iframe");q8.style.width="960px",q8.style.height="540px",q8.style.border="0",q8.style.display="block",q8.style.pointerEvents="none",q8.dataset.embedUrl=a,q8.src=a,q8.setAttribute("title","LED Screen YouTube Video"),q8.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),q8.setAttribute("allow","accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"),q8.setAttribute("allowfullscreen",""),h0.appendChild(q8);let A8=new WK(h0);A8.position.set((j.screenX+0.058)*b6,j.screenCenterY*b6,0),A8.rotation.y=Math.PI/2;let x8=j.screenW*b6/960,_8=j.screenH*b6/540;A8.scale.set(x8,_8,1),Y.add(A8),E9=A8,M8=q8,x9=!0,X9=!0,h9(),G9()}function R9(j){if(!M8||!M8.contentWindow)return;try{M8.contentWindow.postMessage(JSON.stringify({event:"command",func:j,args:[]}),"*")}catch{}}function h9(){if(P0)P0.textContent=x9?"Пауза":"Пуск",P0.classList.toggle("active",!x9);if(Z8)Z8.textContent=X9?"Звук: Выкл":"Звук: Вкл",Z8.classList.toggle("active",!X9)}function Y6(){if(n0.forEach((j)=>{let b=j.getAttribute("data-screen-power")==="on";j.classList.toggle("active",b===m8)}),B0)B0.classList.toggle("is-hidden",!m8);if(F0)F0.classList.toggle("is-hidden",!(m8&&$9));h9()}function z9(){p.forEach((j)=>{j.classList.toggle("active",j.getAttribute("data-light-mode")===q9)})}function a8(){c.forEach((j)=>{j.classList.toggle("active",j.getAttribute("data-env-mode")===i8)})}function M9(j){l.forEach((b)=>{let a=b.getAttribute("data-dmx-tab")===j;b.classList.toggle("active",a),b.setAttribute("aria-selected",String(a))}),r.forEach((b)=>{b.classList.toggle("is-hidden",b.getAttribute("data-dmx-pane")!==j)})}function W9(){if(!t||!T0)return;let j=Boolean(T0.hasDmxConsole);if(t.classList.toggle("is-hidden",!j),!j)return;if($0)$0.innerHTML="",(T0.stageScenes||[]).forEach((b)=>{let a=document.createElement("button");a.type="button",a.className="chip",a.setAttribute("data-stage-scene",b.id),a.textContent=b.label,a.addEventListener("click",()=>P9(b.id)),$0.appendChild(a)});if(Z0)Z0.innerHTML="",(T0.stageChases||[]).forEach((b)=>{let a=document.createElement("button");a.type="button",a.className="chip chip-anim",a.setAttribute("data-stage-chase",b.id),a.textContent=b.label,a.addEventListener("click",()=>k6(b.id)),Z0.appendChild(a)});if(R0)R0.innerHTML="",["all",0,1,2,3].forEach((b)=>{let a=document.createElement("button");a.type="button",a.className="fixture-chip",a.setAttribute("data-front-target",String(b)),a.textContent=b==="all"?"Все":String(b+1),a.addEventListener("click",()=>{f0.frontTarget=b,f8()}),R0.appendChild(a)});if(o)o.innerHTML="",["all",0,1,2,3,4,5].forEach((b)=>{let a=document.createElement("button");a.type="button",a.className="fixture-chip",a.setAttribute("data-back-target",String(b)),a.textContent=b==="all"?"Все":String(b+1),a.addEventListener("click",()=>{f0.backTarget=b,f8()}),o.appendChild(a)});if(G0)G0.innerHTML="",(T0.houseColorPresets||[]).forEach((b)=>{let a=document.createElement("button");a.type="button",a.className="swatch-btn",a.setAttribute("data-house-color",b.id),a.innerHTML=`<span class="swatch-dot" style="background:${VO(b.r,b.g,b.b)}"></span><span>${b.label}</span>`,a.addEventListener("click",()=>{K9({r:b.r,g:b.g,b:b.b})}),G0.appendChild(a)});f8()}function f8(){if(!T0?.hasDmxConsole)return;$0?.querySelectorAll("[data-stage-scene]").forEach((F9)=>{F9.classList.toggle("active",!f0.activeChase&&F9.getAttribute("data-stage-scene")===f0.activeScene)}),Z0?.querySelectorAll("[data-stage-chase]").forEach((F9)=>{F9.classList.toggle("active",F9.getAttribute("data-stage-chase")===f0.activeChase)}),R0?.querySelectorAll("[data-front-target]").forEach((F9)=>{F9.classList.toggle("active",F9.getAttribute("data-front-target")===String(f0.frontTarget))});let j=f0.frontTarget==="all"?0:f0.frontTarget,b=Math.round((f0.frontPars[j]??0.85)*100);if(X0)X0.value=String(b);if(k0)k0.textContent=`${b}%`;o?.querySelectorAll("[data-back-target]").forEach((F9)=>{F9.classList.toggle("active",F9.getAttribute("data-back-target")===String(f0.backTarget))});let a=f0.backTarget==="all"?0:f0.backTarget,h0=f0.backLeds[a]||{dimmer:1,r:0,g:0,b:0,w:1},q8=Math.round((h0.dimmer??1)*100),A8=Math.round((h0.r??0)*255),x8=Math.round((h0.g??0)*255),_8=Math.round((h0.b??0)*255),p6=Math.round((h0.w??0)*255);if(H0)H0.value=String(q8);if(N0)N0.textContent=`${q8}%`;if(z0)z0.value=String(A8);if(c0)c0.textContent=String(A8);if(b0)b0.value=String(x8);if(J0)J0.textContent=String(x8);if(E0)E0.value=String(_8);if(w)w.textContent=String(_8);if(L0)L0.value=String(p6);if(W0)W0.textContent=String(p6);let m6=Math.round((f0.house.dimmer??0.85)*100),q7=Math.round((f0.house.r??1)*255),t9=Math.round((f0.house.g??0.945)*255),VK=Math.round((f0.house.b??0.863)*255);if(U0)U0.value=String(m6);if(l0)l0.textContent=`${m6}%`;if(y0)y0.value=String(q7);if(v)v.textContent=String(q7);if(B)B.value=String(t9);if(s)s.textContent=String(t9);if(Y0)Y0.value=String(VK);if(q0)q0.textContent=String(VK);I0.forEach((F9)=>{let N$=parseFloat(F9.getAttribute("data-house-dim")||"0");F9.classList.toggle("active",Math.abs(f0.house.dimmer-N$)<0.02)}),G0?.querySelectorAll("[data-house-color]").forEach((F9)=>{let N$=F9.getAttribute("data-house-color"),l7=(T0.houseColorPresets||[]).find((I5)=>I5.id===N$),_5=l7&&Math.abs(l7.r-f0.house.r)<0.015&&Math.abs(l7.g-f0.house.g)<0.015&&Math.abs(l7.b-f0.house.b)<0.015;F9.classList.toggle("active",Boolean(_5))})}function j8({rebuildShadows:j=!0}={}){if(!T0||!s0)return;let b=Boolean(m8&&$9&&T0.hasLedScreen),a=s0.applyState({lightMode:q9,envMode:i8,screenEnabled:Boolean(m8&&T0.hasLedScreen),screenHasVideo:b,dmxState:f0});if(a){if(Z.toneMappingExposure=a.exposure,K.environmentIntensity=a.envIntensity,T0.hasHdri)G=a.hdriKey||"day",R=a.hdriRotationY??0,F=a.backgroundIntensity??1;D()}if(f0.activeChase&&s0.applyChase&&(q9==="stage"||q9==="both")){let h0=f0.chaseFrozen?f0.chaseFrozenSec:(performance.now()-f0.chaseStartTime)/1000;s0.applyChase(f0.activeChase,h0,!0)}if(j9(),Y6(),j)Z.shadowMap.needsUpdate=!0;w0(3)}function P9(j){let b=(T0?.stageScenes||[]).find((a)=>a.id===j);if(!b)return;f0.activeScene=b.id,f0.activeChase=null,f0.chaseFrozen=!1,f0.frontPars=[...b.frontPars],f0.backLeds=b.backLeds.map((a)=>({...a})),f8(),j8({rebuildShadows:!1})}function k6(j,b=!1,a=null){if(!j){f0.activeChase=null,f0.chaseFrozen=!1,f8(),j8({rebuildShadows:!1});return}if(f0.activeChase===j&&!b&&a===null){f0.activeChase=null,f0.chaseFrozen=!1,f8(),j8({rebuildShadows:!1});return}f0.activeScene=null,f0.activeChase=j,f0.chaseFrozen=Boolean(b),f0.chaseFrozenSec=a!==null?a:0,f0.chaseStartTime=a!==null?performance.now()-a*1000:performance.now(),f8(),j8({rebuildShadows:!1})}function O9(j,b){let a=v8.clamp(b,0,1);if(f0.activeScene=null,f0.activeChase=null,f0.chaseFrozen=!1,j==="all")f0.frontPars=[a,a,a,a];else{let h0=Math.max(0,Math.min(3,Number(j)));f0.frontPars[h0]=a}f8(),j8({rebuildShadows:!1})}function o9(j,b){f0.activeScene=null,f0.activeChase=null,f0.chaseFrozen=!1;let a=(h0)=>{if(b.dimmer!==void 0)h0.dimmer=v8.clamp(b.dimmer,0,1);if(b.r!==void 0)h0.r=v8.clamp(b.r,0,1);if(b.g!==void 0)h0.g=v8.clamp(b.g,0,1);if(b.b!==void 0)h0.b=v8.clamp(b.b,0,1);if(b.w!==void 0)h0.w=v8.clamp(b.w,0,1)};if(j==="all")f0.backLeds.forEach(a);else{let h0=Math.max(0,Math.min(5,Number(j)));a(f0.backLeds[h0])}f8(),j8({rebuildShadows:!1})}function K9(j){if(j.dimmer!==void 0)f0.house.dimmer=v8.clamp(j.dimmer,0,1);if(j.r!==void 0)f0.house.r=v8.clamp(j.r,0,1);if(j.g!==void 0)f0.house.g=v8.clamp(j.g,0,1);if(j.b!==void 0)f0.house.b=v8.clamp(j.b,0,1);f8(),j8({rebuildShadows:!1})}function a9(){if(!f)return;if(f.querySelectorAll("[data-camera]").forEach((j)=>{let b=!h.active&&j.getAttribute("data-camera")===p8;j.classList.toggle("active",b)}),B9)B9.classList.toggle("active",h.active),B9.setAttribute("aria-pressed",String(h.active))}function r9(){if(!K0||!A0)return;let j=T0?.animationShots||[];if(!h.active||j.length===0){K0.classList.add("is-hidden");return}let b=j[h.shotIndex%j.length];A0.textContent=`${b.label} (${h.shotIndex%j.length+1}/${j.length})`,K0.classList.remove("is-hidden")}function A9({clearVeil:j=!0}={}){if(!h.active)return;if(h.active=!1,h.frozen=!1,h.fadeStartTime=-1,j)K8(0);r9(),a9(),u8()}function _6(j){let b=T0?.animationShots;if(!b||b.length===0){A9();return}let a=b[h.shotIndex%b.length],h0=Math.max(1000,(a.duration||6)*1000),q8=j-h.shotStartTime;if(q8>=h0)h.shotIndex=(h.shotIndex+1)%b.length,h.shotStartTime=j,h.fadeStartTime=j,a=b[h.shotIndex],q8=0,r9();let A8=Math.max(1000,(a.duration||6)*1000),x8=Math.min(1,Math.max(0,q8/A8)),_8=a.type==="static"?0:DO(x8);if($8.set(a.fromPos[0],a.fromPos[1],a.fromPos[2]),U8.set(a.toPos[0],a.toPos[1],a.toPos[2]),V.position.lerpVectors($8,U8,_8),a.arcOffset){let t9=Math.sin(Math.PI*x8);V.position.x+=a.arcOffset[0]*t9,V.position.y+=a.arcOffset[1]*t9,V.position.z+=a.arcOffset[2]*t9}$8.set(a.fromTarget[0],a.fromTarget[1],a.fromTarget[2]),U8.set(a.toTarget[0],a.toTarget[1],a.toTarget[2]),z.target.lerpVectors($8,U8,_8);let p6=a.fromFov+(a.toFov-a.fromFov)*_8;if(Math.abs(p6-V.fov)>0.0001)V.fov=p6,V.updateProjectionMatrix();let m6=0;if(h.fadeStartTime>=0){let t9=(j-h.fadeStartTime)/WO;if(t9<1)m6=Math.max(m6,(1-V5(Math.max(0,t9)))*0.85);else h.fadeStartTime=-1}let q7=A8-q8;if(q7<180){let t9=1-Math.max(0,q7)/180;m6=Math.max(m6,t9*0.85)}K8(m6)}function h6(j=0,b=null,a=!1){let h0=T0?.animationShots;if(!h0||h0.length===0)return;n=null,C=null,Z9=!1,h.active=!0,h.frozen=Boolean(a),h.shotIndex=(j%h0.length+h0.length)%h0.length;let q8=performance.now();if(b!==null&&Number.isFinite(b)){let A8=h0[h.shotIndex],x8=Math.min(0.95,Math.max(0,b));h.shotStartTime=q8-x8*A8.duration*1000,h.fadeStartTime=-1,_6(q8),K8(0)}else h.shotStartTime=q8,h.fadeStartTime=q8,_6(q8);r9(),a9(),u8(),w0(4)}function ZJ(j){if(!T0)return;let b=T0.cameraPresets[j]?j:T0.defaultPreset,a=T0.cameraPresets[b];if(!a)return;if(n=null,C=null,Z9=!1,p8=b,V8=b==="hero"?"orbit":"camera",V.position.copy(a.pos),z.target.copy(a.target),V.fov=a.fov??33,V.updateProjectionMatrix(),V8==="camera")d8(V.position,a.target),b8();else z.update();if(s0)s0.updateVisibility(V.position);G9(),a9(),u8(),w0(3)}function g9(j){if(!T0)return;let b=T0.cameraPresets[j];if(!b)return;A9(),C=null,Z9=!1,p8=j,V8=j==="hero"?"orbit":"camera",a9(),u8(),n={startTime:performance.now(),duration:750,fromPos:V.position.clone(),toPos:b.pos.clone(),fromTarget:z.target.clone(),toTarget:b.target.clone(),fromFov:V.fov,toFov:b.fov??33},w0(4)}function BJ(){if(I)I.textContent=`Залы · ${$J.length}`;if(y)y.textContent=String($J.length);if(!T)return;T.innerHTML="";for(let j of $J){let b=document.createElement("button");b.type="button",b.className="hall-option",b.setAttribute("role","menuitemradio"),b.setAttribute("data-hall-id",j.id),b.innerHTML=`
        <span class="hall-option-icon">${FO(j.iconType)}</span>
        <span class="hall-option-body">
          <span class="hall-option-title-row">
            <span class="hall-option-badge">${j.badge}</span>
            <span class="hall-option-name">${j.name}</span>
          </span>
          <span class="hall-option-meta">${j.meta}</span>
        </span>
        <span class="hall-option-check" aria-hidden="true">✓</span>
      `,b.addEventListener("click",()=>{if(S8(!1),!T0||T0.id!==j.id)N6(j.id,{updateUrl:!0})}),T.appendChild(b)}}function CJ(j){if(!f||!T0)return;f.innerHTML="",B9=null,Object.entries(T0.cameraPresets).forEach(([a,h0],q8)=>{let A8=document.createElement("button");if(A8.type="button",A8.className=!h.active&&a===j?"chip active":"chip",A8.setAttribute("data-camera",a),A8.textContent=h0.label,A8.addEventListener("click",()=>{g9(a)}),f.appendChild(A8),q8===0&&T0.animationShots?.length){let x8=document.createElement("button");x8.type="button",x8.id="btn-animation",x8.className=h.active?"chip chip-anim active":"chip chip-anim",x8.setAttribute("aria-pressed",String(h.active)),x8.textContent="Анимация",x8.addEventListener("click",()=>{if(h.active)if(A9(),V8==="camera")ZJ(p8);else w0(2);else h6(0)}),f.appendChild(x8),B9=x8}})}function g6(j){if(j==="worship")return"stage";if(j==="inspect")return"house";if(j==="studio")return"both";return null}function N6(j,{camKey:b=null,lightKey:a=null,envKey:h0=null,updateUrl:q8=!1}={}){let A8=F5(j);if(n=null,C=null,Z9=!1,A9(),P8(),s0)s0.dispose(),s0=null;if(T0=A8,s0=T0.build(K),K.add(s0.root),z.minDistance=T0.controls?.minDistance??1.6,z.maxDistance=T0.controls?.maxDistance??32,P)P.textContent=T0.name;if(L)L.textContent=T0.subtitle;if(document.title=`${T0.name} — 3D-макет`,T)T.querySelectorAll("[data-hall-id]").forEach((_8)=>{let p6=_8.getAttribute("data-hall-id")===T0.id;_8.classList.toggle("active",p6),_8.setAttribute("aria-checked",String(p6))});if(d)d.classList.toggle("is-hidden",!T0.hasWindows);if(e)e.classList.toggle("is-hidden",!T0.hasLedScreen);if(m8=!1,$9=null,D9=0,x9=!0,X9=!0,i0)i0.value="";T8(""),f0=G5(T0),W9();let x8=b&&T0.cameraPresets[b]?b:T0.defaultPreset;if(p8=x8,q9=a&&["stage","house","both"].includes(a)?a:"stage",i8=h0&&["day_open","day_blackout","night"].includes(h0)?h0:"day_open",G=i8==="night"?"night":"day",T0.hasHdri)_("day"),_("night");if(CJ(x8),z9(),a8(),j8({rebuildShadows:!0}),ZJ(x8),q8){let _8=new URL(window.location.href);_8.searchParams.set("hall",T0.id),_8.searchParams.delete("cam"),window.history.replaceState({},"",_8.toString())}}window.__HALL_STATS__=()=>({hallId:T0?T0.id:null,calls:Z.info.render.calls,triangles:Z.info.render.triangles,geometries:Z.info.memory.geometries,textures:Z.info.memory.textures,programs:Z.info.programs?Z.info.programs.length:0,pixelRatio:Z.getPixelRatio(),hasCss3dIframe:Boolean(M8),iframeSrc:M8?M8.src:null,iframeVisible:Boolean(E9?.visible)}),window.__LIST_HALLS__=()=>$J.map((j)=>({id:j.id,name:j.name,shortName:j.shortName})),window.__SWITCH_HALL__=(j,b={})=>N6(j,{updateUrl:!1,...b}),window.__SELECT_PRESET__=(j,b=!0)=>{if(A9(),b)ZJ(j);else g9(j)},window.__SET_CAMERA__=(j,b,a=35)=>{if(A9(),n=null,V8="orbit",V.position.set(j[0],j[1],j[2]),z.target.set(b[0],b[1],b[2]),V.fov=a,V.updateProjectionMatrix(),z.update(),s0)s0.updateVisibility(V.position);G9(),u8(),w0(3)},window.__SET_LIGHT_MODE__=(j)=>{if(!["stage","house","both"].includes(j))return;q9=j,z9(),j8({rebuildShadows:!0})},window.__SET_ENV_MODE__=(j)=>{if(!["day_open","day_blackout","night"].includes(j))return;i8=j,a8(),j8({rebuildShadows:!0})},window.__SET_STAGE_SCENE__=(j)=>P9(j),window.__SET_STAGE_CHASE__=(j,b=!1,a=0.8)=>k6(j,b,a),window.__SET_FRONT_PAR__=(j,b)=>O9(j,b),window.__SET_BACK_LED__=(j,b)=>o9(j,b),window.__SET_HOUSE_LIGHT__=(j)=>K9(j),window.__SET_SCREEN__=(j,b="")=>{if(m8=Boolean(j),!m8)$9=null,D9=0,T8("");else if(b){let a=D5(b);if(a){if($9=a.videoId,D9=a.startSeconds,i0)i0.value=b;T8(`Видео подключено: ${a.videoId}`,"ok")}else T8("Некорректная ссылка YouTube","error")}j8({rebuildShadows:!0})},window.__SET_ANIMATION__=(j,b=0,a=0.5,h0=!1)=>{if(!j){A9(),w0(2);return}h6(b,a,h0)},window.__RIG_STEP__=(j,b=0.35)=>J8(j,b),window.__GET_RIG_STATE__=()=>({viewportMode:V8,preset:p8,pos:V.position.toArray(),target:z.target.toArray(),fov:V.fov,yaw:S9,pitch:V9,maskVisible:v0?!v0.classList.contains("is-hidden"):!1,dockVisible:t0?!t0.classList.contains("is-hidden"):!1,hdriLoaded:Boolean(W[G]),hdriKey:G,backgroundSet:Boolean(K.background)}),window.__WAIT_HDRI__=()=>{if(!T0?.hasHdri)return Promise.resolve(!0);return _(G).then((j)=>Boolean(j))},window.__GET_CAM_POS__=()=>V.position.toArray(),BJ();let k9=new URLSearchParams(window.location.search),U$=k9.get("hall")||$J[0].id,Y7=k9.get("cam"),z5=k9.get("light")||g6(k9.get("mood")),M5=k9.get("env");if(N6(U$,{camKey:Y7,lightKey:z5,envKey:M5,updateUrl:!1}),k9.get("clean")==="1")for(let j of["hud-header","control-panel","hud-footer"]){let b=document.getElementById(j);if(b)b.style.display="none"}if(M)M.addEventListener("click",(j)=>{j.stopPropagation();let b=k?.classList.contains("is-closed");S8(Boolean(b))});document.addEventListener("click",(j)=>{if(!x||!k||k.classList.contains("is-closed"))return;if(!x.contains(j.target))S8(!1)}),document.addEventListener("keydown",(j)=>{if(j.key==="Escape")S8(!1)}),z.addEventListener("start",()=>{if(V8!=="orbit")return;n=null,A9(),O0=!0,w0(1)}),z.addEventListener("end",()=>{O0=!1,w0(1)}),z.addEventListener("change",()=>{if(V8==="orbit")w0(2)}),J.addEventListener("pointerdown",(j)=>{if(V8!=="camera"||h.active||j.button!==0)return;n=null,Z9=!0,b9=j.clientX,M6=j.clientY;try{J.setPointerCapture(j.pointerId)}catch{}}),J.addEventListener("pointermove",(j)=>{if(V8==="camera"&&Z9&&!h.active){let b=j.clientX-b9,a=j.clientY-M6;b9=j.clientX,M6=j.clientY;let h0=V.fov/45*0.0032;S9+=b*h0,V9=v8.clamp(V9+a*h0,-1.25,1.25),b8(),G9(),w0(2);return}if(O0)w0(1)},{passive:!0});function DK(j){if(!Z9)return;if(Z9=!1,j&&j.pointerId!==void 0)try{J.releasePointerCapture(j.pointerId)}catch{}}if(J.addEventListener("pointerup",DK),J.addEventListener("pointercancel",DK),J.addEventListener("wheel",(j)=>{if(V8==="camera"&&!h.active){j.preventDefault(),n=null,V.fov=v8.clamp(V.fov+j.deltaY*0.03,14,75),V.updateProjectionMatrix(),h8(),w0(2);return}w0(1)},{passive:!1}),D0.forEach((j)=>{let b=j.getAttribute("data-rig-action");if(!b)return;let a=(q8)=>{q8.preventDefault(),n=null,C=b,m=performance.now(),j.classList.add("is-pressed"),J8(b,0.12),w0(2)},h0=()=>{if(C===b)C=null;j.classList.remove("is-pressed")};j.addEventListener("pointerdown",a),j.addEventListener("pointerup",h0),j.addEventListener("pointerleave",h0),j.addEventListener("pointercancel",h0)}),Q8)Q8.addEventListener("input",()=>{if(V8!=="camera"||h.active)return;n=null;let j=parseFloat(Q8.value),b=Number.isFinite(j)?c8+C9-j:45;V.fov=v8.clamp(b,c8,C9),V.updateProjectionMatrix(),h8(),w0(2)});if(g)g.addEventListener("click",()=>{if(!T0)return;g9(p8)});if(p.forEach((j)=>{j.addEventListener("click",()=>{let b=j.getAttribute("data-light-mode");if(!b)return;q9=b,z9(),j8({rebuildShadows:!0})})}),c.forEach((j)=>{j.addEventListener("click",()=>{let b=j.getAttribute("data-env-mode");if(!b)return;i8=b,a8(),j8({rebuildShadows:!0})})}),l.forEach((j)=>{j.addEventListener("click",()=>{let b=j.getAttribute("data-dmx-tab");if(b)M9(b)})}),X0)X0.addEventListener("input",()=>{O9(f0.frontTarget,Number(X0.value)/100)});let N7=(j,b,a)=>{if(!j)return;j.addEventListener("input",()=>{o9(f0.backTarget,{[b]:Number(j.value)/a})})};N7(H0,"dimmer",100),N7(z0,"r",255),N7(b0,"g",255),N7(E0,"b",255),N7(L0,"w",255),I0.forEach((j)=>{j.addEventListener("click",()=>{K9({dimmer:parseFloat(j.getAttribute("data-house-dim")||"0.85")})})});let d7=(j,b,a)=>{if(!j)return;j.addEventListener("input",()=>{K9({[b]:Number(j.value)/a})})};if(d7(U0,"dimmer",100),d7(y0,"r",255),d7(B,"g",255),d7(Y0,"b",255),n0.forEach((j)=>{j.addEventListener("click",()=>{let b=j.getAttribute("data-screen-power")==="on";if(m8===b)return;if(m8=b,!m8)T8("");j8({rebuildShadows:!0})})}),j0)j0.addEventListener("submit",(j)=>{j.preventDefault();let b=i0?.value||"",a=D5(b);if(!a){T8("Вставьте корректную ссылку YouTube или 11-символьный ID.","error");return}m8=!0,$9=a.videoId,D9=a.startSeconds,T8(`Воспроизводится: ${a.videoId}`,"ok"),j8({rebuildShadows:!0})});if(P0)P0.addEventListener("click",()=>{if(!M8)return;x9=!x9,R9(x9?"playVideo":"pauseVideo"),h9()});if(Z8)Z8.addEventListener("click",()=>{if(!M8)return;X9=!X9,R9(X9?"mute":"unMute"),h9()});if(C0)C0.addEventListener("click",()=>{if(!T0)return;g9(T0.defaultPreset)});if(e0&&E8)e0.addEventListener("click",()=>{let j=E8.classList.toggle("is-collapsed");e0.setAttribute("aria-expanded",String(!j))});J.addEventListener("webglcontextlost",(j)=>{if(j.preventDefault(),u!==null)cancelAnimationFrame(u),u=null;HK("Контекст WebGL был потерян. Попробуйте обновить страницу.")});function k5(){let{innerWidth:j,innerHeight:b}=window;if(V.aspect=j/b,V.updateProjectionMatrix(),Z.setSize(j,b),X)X.setSize(j,b);w0(2)}window.addEventListener("resize",k5);function Y$(j){if(u=null,M0&&j-x0<o0){u=requestAnimationFrame(Y$);return}if(x0=j,C&&V8==="camera"&&!h.active){let h0=Math.min(0.08,Math.max(0.008,(j-m)/1000));m=j,J8(C,h0)}if(h.active){if(!h.frozen)_6(j)}else if(n){let h0=Math.min(1,(j-n.startTime)/n.duration),q8=V5(h0);V.position.lerpVectors(n.fromPos,n.toPos,q8),z.target.lerpVectors(n.fromTarget,n.toTarget,q8);let A8=n.fromFov+(n.toFov-n.fromFov)*q8;if(Math.abs(A8-V.fov)>0.0001)V.fov=A8,V.updateProjectionMatrix(),h8();if(V8==="camera")d8(V.position,z.target),b8();if(h0>=1)n=null}let b=o8();if(b)s0.applyChase(f0.activeChase,(j-f0.chaseStartTime)/1000,!0);if(a0.copy(V.position),g0.copy(z.target),h.active)V.lookAt(z.target),V.updateMatrixWorld();else if(V8==="camera"){if(!n)b8()}else z.update();if(s0)s0.updateVisibility(V.position);if(G9(),Z.render(K,V),X&&E9)N.position.copy(V.position).multiplyScalar(b6),N.quaternion.copy(V.quaternion),N.fov=V.fov,N.aspect=V.aspect,N.near=V.near*b6,N.far=V.far*b6,N.updateProjectionMatrix(),X.render(Y,N);if(!M0){M0=!0;let h0=document.getElementById("loading-overlay");if(h0)h0.classList.add("is-hidden")}let a=!h.active&&V8==="orbit"&&(a0.distanceToSquared(V.position)>0.0000001||g0.distanceToSquared(z.target)>0.0000001);if(_0>0)_0-=1;if(h.active&&!h.frozen||n||C||b||a||_0>0)u=requestAnimationFrame(Y$)}w0(2)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",R5);else R5();

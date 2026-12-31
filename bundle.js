var SZ="172",b9={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},h9={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jZ=0,AQ=1,yZ=2;var TQ=1,EJ=2,W9=3,p6=0,d8=1,b8=2,g9=0,z7=1,SQ=2,jQ=3,yQ=4,vZ=5,m6=100,fZ=101,xZ=102,bZ=103,hZ=104,gZ=200,pZ=201,mZ=202,dZ=203,uZ=204,lZ=205,cZ=206,sZ=207,nZ=208,iZ=209,oZ=210,aZ=211,rZ=212,tZ=213,eZ=214,WJ=0,OJ=1,HJ=2,B7=3,DJ=4,FJ=5,RJ=6,GJ=7,JK=0,QK=1,$K=2,I9=0,ZK=1,KK=2,UK=3,VJ=4,YK=5,XK=6,NK=7;var d6=301,Z6=302,MJ=303,kJ=304,_7=306,I7=1000,qK=1001,EK=1002,u6=1003,WK=1004;var L7=1005;var K6=1006,zJ=1007;var l6=1008;var p9=1009,OK=1010,HK=1011,C7=1012,vQ=1013,c6=1014,m9=1015,P7=1016,fQ=1017,xQ=1018,s6=1020,DK=35902,FK=1021,RK=1022,O9=1023,GK=1024,VK=1025,BJ=1026,w7=1027,MK=1028,bQ=1029,kK=1030,hQ=1031;var gQ=1033,_J=33776,IJ=33777,LJ=33778,CJ=33779,pQ=35840,mQ=35841,dQ=35842,uQ=35843,lQ=36196,cQ=37492,sQ=37496,nQ=37808,iQ=37809,oQ=37810,aQ=37811,rQ=37812,tQ=37813,eQ=37814,J$=37815,Q$=37816,$$=37817,Z$=37818,K$=37819,U$=37820,Y$=37821,PJ=36492,X$=36494,N$=36495,zK=36283,q$=36284,E$=36285,W$=36286;var BK=3201;var _K=0,IK=1,U6="",n6="srgb",A7="srgb-linear",O$="linear",F8="srgb";var LK=512,CK=513,PK=514,H$=515,wK=516,AK=517,TK=518,SK=519;var D$="300 es",jK=2000;class L9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){if(this._listeners===void 0)return!1;let $=this._listeners;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){if(this._listeners===void 0)return;let Z=this._listeners[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let $=this._listeners[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,U=Z.length;K<U;K++)Z[K].call(this,J);J.target=null}}}var v8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],YZ=1234567,H7=Math.PI/180,J6=180/Math.PI;function Y6(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(v8[J&255]+v8[J>>8&255]+v8[J>>16&255]+v8[J>>24&255]+"-"+v8[Q&255]+v8[Q>>8&255]+"-"+v8[Q>>16&15|64]+v8[Q>>24&255]+"-"+v8[$&63|128]+v8[$>>8&255]+"-"+v8[$>>16&255]+v8[$>>24&255]+v8[Z&255]+v8[Z>>8&255]+v8[Z>>16&255]+v8[Z>>24&255]).toLowerCase()}function o0(J,Q,$){return Math.max(Q,Math.min($,J))}function F$(J,Q){return(J%Q+Q)%Q}function oU(J,Q,$,Z,K){return Z+(J-Q)*(K-Z)/($-Q)}function aU(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function D7(J,Q,$){return(1-$)*J+$*Q}function rU(J,Q,$,Z){return D7(J,Q,1-Math.exp(-$*Z))}function tU(J,Q=1){return Q-Math.abs(F$(J,Q*2)-Q)}function eU(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function JY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function QY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function $Y(J,Q){return J+Math.random()*(Q-J)}function ZY(J){return J*(0.5-Math.random())}function KY(J){if(J!==void 0)YZ=J;let Q=YZ+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function UY(J){return J*H7}function YY(J){return J*J6}function XY(J){return(J&J-1)===0&&J!==0}function NY(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function qY(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function EY(J,Q,$,Z,K){let{cos:U,sin:Y}=Math,X=U($/2),q=Y($/2),N=U((Q+Z)/2),E=Y((Q+Z)/2),W=U((Q-Z)/2),O=Y((Q-Z)/2),H=U((Z-Q)/2),F=Y((Z-Q)/2);switch(K){case"XYX":J.set(X*E,q*W,q*O,X*N);break;case"YZY":J.set(q*O,X*E,q*W,X*N);break;case"ZXZ":J.set(q*W,q*O,X*E,X*N);break;case"XZX":J.set(X*E,q*F,q*H,X*N);break;case"YXY":J.set(q*H,X*E,q*F,X*N);break;case"ZYZ":J.set(q*F,q*H,X*E,X*N);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function b6(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw new Error("Invalid component type.")}}function m8(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw new Error("Invalid component type.")}}var R$={DEG2RAD:H7,RAD2DEG:J6,generateUUID:Y6,clamp:o0,euclideanModulo:F$,mapLinear:oU,inverseLerp:aU,lerp:D7,damp:rU,pingpong:tU,smoothstep:eU,smootherstep:JY,randInt:QY,randFloat:$Y,randFloatSpread:ZY,seededRandom:KY,degToRad:UY,radToDeg:YY,isPowerOfTwo:XY,ceilPowerOfTwo:NY,floorPowerOfTwo:qY,setQuaternionFromProperEuler:EY,normalize:m8,denormalize:b6};class R0{constructor(J=0,Q=0){R0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=o0(this.x,J.x,Q.x),this.y=o0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=o0(this.x,J,Q),this.y=o0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(o0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(o0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,U=this.y-J.y;return this.x=K*$-U*Z+J.x,this.y=K*Z+U*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class i0{constructor(J,Q,$,Z,K,U,Y,X,q){if(i0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,U,Y,X,q)}set(J,Q,$,Z,K,U,Y,X,q){let N=this.elements;return N[0]=J,N[1]=Z,N[2]=Y,N[3]=Q,N[4]=K,N[5]=X,N[6]=$,N[7]=U,N[8]=q,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,U=$[0],Y=$[3],X=$[6],q=$[1],N=$[4],E=$[7],W=$[2],O=$[5],H=$[8],F=Z[0],G=Z[3],D=Z[6],R=Z[1],I=Z[4],V=Z[7],L=Z[2],S=Z[5],_=Z[8];return K[0]=U*F+Y*R+X*L,K[3]=U*G+Y*I+X*S,K[6]=U*D+Y*V+X*_,K[1]=q*F+N*R+E*L,K[4]=q*G+N*I+E*S,K[7]=q*D+N*V+E*_,K[2]=W*F+O*R+H*L,K[5]=W*G+O*I+H*S,K[8]=W*D+O*V+H*_,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],U=J[4],Y=J[5],X=J[6],q=J[7],N=J[8];return Q*U*N-Q*Y*q-$*K*N+$*Y*X+Z*K*q-Z*U*X}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],U=J[4],Y=J[5],X=J[6],q=J[7],N=J[8],E=N*U-Y*q,W=Y*X-N*K,O=q*K-U*X,H=Q*E+$*W+Z*O;if(H===0)return this.set(0,0,0,0,0,0,0,0,0);let F=1/H;return J[0]=E*F,J[1]=(Z*q-N*$)*F,J[2]=(Y*$-Z*U)*F,J[3]=W*F,J[4]=(N*Q-Z*X)*F,J[5]=(Z*K-Y*Q)*F,J[6]=O*F,J[7]=($*X-q*Q)*F,J[8]=(U*Q-$*K)*F,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,U,Y){let X=Math.cos(K),q=Math.sin(K);return this.set($*X,$*q,-$*(X*U+q*Y)+U+J,-Z*q,Z*X,-Z*(-q*U+X*Y)+Y+Q,0,0,1),this}scale(J,Q){return this.premultiply($Q.makeScale(J,Q)),this}rotate(J){return this.premultiply($Q.makeRotation(-J)),this}translate(J,Q){return this.premultiply($Q.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var $Q=new i0;function G$(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function G7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function yK(){let J=G7("canvas");return J.style.display="block",J}var XZ={};function X6(J){if(J in XZ)return;XZ[J]=!0,console.warn(J)}function vK(J,Q,$){return new Promise(function(Z,K){function U(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(U,$);break;default:Z()}}setTimeout(U,$)})}function fK(J){let Q=J.elements;Q[2]=0.5*Q[2]+0.5*Q[3],Q[6]=0.5*Q[6]+0.5*Q[7],Q[10]=0.5*Q[10]+0.5*Q[11],Q[14]=0.5*Q[14]+0.5*Q[15]}function xK(J){let Q=J.elements;if(Q[11]===-1)Q[10]=-Q[10]-1,Q[14]=-Q[14];else Q[10]=-Q[10],Q[14]=-Q[14]+1}var NZ=new i0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),qZ=new i0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function WY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,U,Y){if(this.enabled===!1||U===Y||!U||!Y)return K;if(this.spaces[U].transfer==="srgb")K.r=B9(K.r),K.g=B9(K.g),K.b=B9(K.b);if(this.spaces[U].primaries!==this.spaces[Y].primaries)K.applyMatrix3(this.spaces[U].toXYZ),K.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")K.r=g6(K.r),K.g=g6(K.g),K.b=g6(K.b);return K},fromWorkingColorSpace:function(K,U){return this.convert(K,this.workingColorSpace,U)},toWorkingColorSpace:function(K,U){return this.convert(K,U,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getLuminanceCoefficients:function(K,U=this.workingColorSpace){return K.fromArray(this.spaces[U].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,U,Y){return K.copy(this.spaces[U].toXYZ).multiply(this.spaces[Y].fromXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:NZ,fromXYZ:qZ,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:NZ,fromXYZ:qZ,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var U8=WY();function B9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function g6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var L6;class V${static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let Q;if(J instanceof HTMLCanvasElement)Q=J;else{if(L6===void 0)L6=G7("canvas");L6.width=J.width,L6.height=J.height;let $=L6.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);Q=L6}if(Q.width>2048||Q.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Q.toDataURL("image/jpeg",0.6);else return Q.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=G7("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let U=0;U<K.length;U++)K[U]=B9(K[U]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(B9(Q[$]/255)*255);else Q[$]=B9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var OY=0;class wJ{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:OY++}),this.uuid=Y6(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let U=0,Y=Z.length;U<Y;U++)if(Z[U].isDataTexture)K.push(ZQ(Z[U].image));else K.push(ZQ(Z[U]))}else K=ZQ(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function ZQ(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return V$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var HY=0;class x8 extends L9{constructor(J=x8.DEFAULT_IMAGE,Q=x8.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,U=1008,Y=1023,X=1009,q=x8.DEFAULT_ANISOTROPY,N=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:HY++}),this.uuid=Y6(),this.name="",this.source=new wJ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=U,this.anisotropy=q,this.format=Y,this.internalFormat=null,this.type=X,this.offset=new R0(0,0),this.repeat=new R0(1,1),this.center=new R0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new i0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=N,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}x8.DEFAULT_IMAGE=null;x8.DEFAULT_MAPPING=300;x8.DEFAULT_ANISOTROPY=1;class X8{constructor(J=0,Q=0,$=0,Z=1){X8.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,U=J.elements;return this.x=U[0]*Q+U[4]*$+U[8]*Z+U[12]*K,this.y=U[1]*Q+U[5]*$+U[9]*Z+U[13]*K,this.z=U[2]*Q+U[6]*$+U[10]*Z+U[14]*K,this.w=U[3]*Q+U[7]*$+U[11]*Z+U[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,U=0.01,Y=0.1,X=J.elements,q=X[0],N=X[4],E=X[8],W=X[1],O=X[5],H=X[9],F=X[2],G=X[6],D=X[10];if(Math.abs(N-W)<0.01&&Math.abs(E-F)<0.01&&Math.abs(H-G)<0.01){if(Math.abs(N+W)<0.1&&Math.abs(E+F)<0.1&&Math.abs(H+G)<0.1&&Math.abs(q+O+D-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let I=(q+1)/2,V=(O+1)/2,L=(D+1)/2,S=(N+W)/4,_=(E+F)/4,w=(H+G)/4;if(I>V&&I>L)if(I<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(I),Z=S/$,K=_/$;else if(V>L)if(V<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(V),$=S/Z,K=w/Z;else if(L<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(L),$=_/K,Z=w/K;return this.set($,Z,K,Q),this}let R=Math.sqrt((G-H)*(G-H)+(E-F)*(E-F)+(W-N)*(W-N));if(Math.abs(R)<0.001)R=1;return this.x=(G-H)/R,this.y=(E-F)/R,this.z=(W-N)/R,this.w=Math.acos((q+O+D-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=o0(this.x,J.x,Q.x),this.y=o0(this.y,J.y,Q.y),this.z=o0(this.z,J.z,Q.z),this.w=o0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=o0(this.x,J,Q),this.y=o0(this.y,J,Q),this.z=o0(this.z,J,Q),this.w=o0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(o0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class M$ extends L9{constructor(J=1,Q=1,$={}){super();this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=1,this.scissor=new X8(0,0,J,Q),this.scissorTest=!1,this.viewport=new X8(0,0,J,Q);let Z={width:J,height:Q,depth:1};$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},$);let K=new x8(Z,$.mapping,$.wrapS,$.wrapT,$.magFilter,$.minFilter,$.format,$.type,$.anisotropy,$.colorSpace);K.flipY=!1,K.generateMipmaps=$.generateMipmaps,K.internalFormat=$.internalFormat,this.textures=[];let U=$.count;for(let Y=0;Y<U;Y++)this.textures[Y]=K.clone(),this.textures[Y].isRenderTargetTexture=!0,this.textures[Y].renderTarget=this;this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,K=this.textures.length;Z<K;Z++)this.textures[Z].image.width=J,this.textures[Z].image.height=Q,this.textures[Z].image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let $=0,Z=J.textures.length;$<Z;$++)this.textures[$]=J.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let Q=Object.assign({},J.texture.image);if(this.texture.source=new wJ(Q),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class C9 extends M${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class AJ extends x8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class k$ extends x8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class N9{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,U,Y){let X=$[Z+0],q=$[Z+1],N=$[Z+2],E=$[Z+3],W=K[U+0],O=K[U+1],H=K[U+2],F=K[U+3];if(Y===0){J[Q+0]=X,J[Q+1]=q,J[Q+2]=N,J[Q+3]=E;return}if(Y===1){J[Q+0]=W,J[Q+1]=O,J[Q+2]=H,J[Q+3]=F;return}if(E!==F||X!==W||q!==O||N!==H){let G=1-Y,D=X*W+q*O+N*H+E*F,R=D>=0?1:-1,I=1-D*D;if(I>Number.EPSILON){let L=Math.sqrt(I),S=Math.atan2(L,D*R);G=Math.sin(G*S)/L,Y=Math.sin(Y*S)/L}let V=Y*R;if(X=X*G+W*V,q=q*G+O*V,N=N*G+H*V,E=E*G+F*V,G===1-Y){let L=1/Math.sqrt(X*X+q*q+N*N+E*E);X*=L,q*=L,N*=L,E*=L}}J[Q]=X,J[Q+1]=q,J[Q+2]=N,J[Q+3]=E}static multiplyQuaternionsFlat(J,Q,$,Z,K,U){let Y=$[Z],X=$[Z+1],q=$[Z+2],N=$[Z+3],E=K[U],W=K[U+1],O=K[U+2],H=K[U+3];return J[Q]=Y*H+N*E+X*O-q*W,J[Q+1]=X*H+N*W+q*E-Y*O,J[Q+2]=q*H+N*O+Y*W-X*E,J[Q+3]=N*H-Y*E-X*W-q*O,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:U}=J,Y=Math.cos,X=Math.sin,q=Y($/2),N=Y(Z/2),E=Y(K/2),W=X($/2),O=X(Z/2),H=X(K/2);switch(U){case"XYZ":this._x=W*N*E+q*O*H,this._y=q*O*E-W*N*H,this._z=q*N*H+W*O*E,this._w=q*N*E-W*O*H;break;case"YXZ":this._x=W*N*E+q*O*H,this._y=q*O*E-W*N*H,this._z=q*N*H-W*O*E,this._w=q*N*E+W*O*H;break;case"ZXY":this._x=W*N*E-q*O*H,this._y=q*O*E+W*N*H,this._z=q*N*H+W*O*E,this._w=q*N*E-W*O*H;break;case"ZYX":this._x=W*N*E-q*O*H,this._y=q*O*E+W*N*H,this._z=q*N*H-W*O*E,this._w=q*N*E+W*O*H;break;case"YZX":this._x=W*N*E+q*O*H,this._y=q*O*E+W*N*H,this._z=q*N*H-W*O*E,this._w=q*N*E-W*O*H;break;case"XZY":this._x=W*N*E-q*O*H,this._y=q*O*E-W*N*H,this._z=q*N*H+W*O*E,this._w=q*N*E+W*O*H;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+U)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],U=Q[1],Y=Q[5],X=Q[9],q=Q[2],N=Q[6],E=Q[10],W=$+Y+E;if(W>0){let O=0.5/Math.sqrt(W+1);this._w=0.25/O,this._x=(N-X)*O,this._y=(K-q)*O,this._z=(U-Z)*O}else if($>Y&&$>E){let O=2*Math.sqrt(1+$-Y-E);this._w=(N-X)/O,this._x=0.25*O,this._y=(Z+U)/O,this._z=(K+q)/O}else if(Y>E){let O=2*Math.sqrt(1+Y-$-E);this._w=(K-q)/O,this._x=(Z+U)/O,this._y=0.25*O,this._z=(X+N)/O}else{let O=2*Math.sqrt(1+E-$-Y);this._w=(U-Z)/O,this._x=(K+q)/O,this._y=(X+N)/O,this._z=0.25*O}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<Number.EPSILON)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(o0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:U}=J,Y=Q._x,X=Q._y,q=Q._z,N=Q._w;return this._x=$*N+U*Y+Z*q-K*X,this._y=Z*N+U*X+K*Y-$*q,this._z=K*N+U*q+$*X-Z*Y,this._w=U*N-$*Y-Z*X-K*q,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let $=this._x,Z=this._y,K=this._z,U=this._w,Y=U*J._w+$*J._x+Z*J._y+K*J._z;if(Y<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,Y=-Y;else this.copy(J);if(Y>=1)return this._w=U,this._x=$,this._y=Z,this._z=K,this;let X=1-Y*Y;if(X<=Number.EPSILON){let O=1-Q;return this._w=O*U+Q*this._w,this._x=O*$+Q*this._x,this._y=O*Z+Q*this._y,this._z=O*K+Q*this._z,this.normalize(),this}let q=Math.sqrt(X),N=Math.atan2(q,Y),E=Math.sin((1-Q)*N)/q,W=Math.sin(Q*N)/q;return this._w=U*E+this._w*W,this._x=$*E+this._x*W,this._y=Z*E+this._y*W,this._z=K*E+this._z*W,this._onChangeCallback(),this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(J=0,Q=0,$=0){P.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(EZ.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(EZ.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,U=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*U,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*U,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*U,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,U=J.y,Y=J.z,X=J.w,q=2*(U*Z-Y*$),N=2*(Y*Q-K*Z),E=2*(K*$-U*Q);return this.x=Q+X*q+U*E-Y*N,this.y=$+X*N+Y*q-K*E,this.z=Z+X*E+K*N-U*q,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=o0(this.x,J.x,Q.x),this.y=o0(this.y,J.y,Q.y),this.z=o0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=o0(this.x,J,Q),this.y=o0(this.y,J,Q),this.z=o0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(o0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,U=Q.x,Y=Q.y,X=Q.z;return this.x=Z*X-K*Y,this.y=K*U-$*X,this.z=$*Y-Z*U,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return KQ.copy(this).projectOnVector(J),this.sub(KQ)}reflect(J){return this.sub(KQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(o0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var KQ=new P,EZ=new N9;class N6{constructor(J=new P(1/0,1/0,1/0),Q=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(Z9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(Z9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=Z9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0)for(let U=0,Y=K.count;U<Y;U++){if(J.isMesh===!0)J.getVertexPosition(U,Z9);else Z9.fromBufferAttribute(K,U);Z9.applyMatrix4(J.matrixWorld),this.expandByPoint(Z9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();d7.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();d7.copy($.boundingBox)}d7.applyMatrix4(J.matrixWorld),this.union(d7)}}let Z=J.children;for(let K=0,U=Z.length;K<U;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,Z9),Z9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(N7),u7.subVectors(this.max,N7),C6.subVectors(J.a,N7),P6.subVectors(J.b,N7),w6.subVectors(J.c,N7),S9.subVectors(P6,C6),j9.subVectors(w6,P6),a9.subVectors(C6,w6);let Q=[0,-S9.z,S9.y,0,-j9.z,j9.y,0,-a9.z,a9.y,S9.z,0,-S9.x,j9.z,0,-j9.x,a9.z,0,-a9.x,-S9.y,S9.x,0,-j9.y,j9.x,0,-a9.y,a9.x,0];if(!UQ(Q,C6,P6,w6,u7))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!UQ(Q,C6,P6,w6,u7))return!1;return l7.crossVectors(S9,j9),Q=[l7.x,l7.y,l7.z],UQ(Q,C6,P6,w6,u7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,Z9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(Z9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return G9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),G9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),G9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),G9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),G9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),G9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),G9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),G9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(G9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var G9=[new P,new P,new P,new P,new P,new P,new P,new P],Z9=new P,d7=new N6,C6=new P,P6=new P,w6=new P,S9=new P,j9=new P,a9=new P,N7=new P,u7=new P,l7=new P,r9=new P;function UQ(J,Q,$,Z,K){for(let U=0,Y=J.length-3;U<=Y;U+=3){r9.fromArray(J,U);let X=K.x*Math.abs(r9.x)+K.y*Math.abs(r9.y)+K.z*Math.abs(r9.z),q=Q.dot(r9),N=$.dot(r9),E=Z.dot(r9);if(Math.max(-Math.max(q,N,E),Math.min(q,N,E))>X)return!1}return!0}var DY=new N6,q7=new P,YQ=new P;class T7{constructor(J=new P,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else DY.setFromPoints(J).getCenter($);let Z=0;for(let K=0,U=J.length;K<U;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;q7.subVectors(J,this.center);let Q=q7.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(q7,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else YQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(q7.copy(J.center).add(YQ)),this.expandByPoint(q7.copy(J.center).sub(YQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var V9=new P,XQ=new P,c7=new P,y9=new P,NQ=new P,s7=new P,qQ=new P;class S7{constructor(J=new P,Q=new P(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,V9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=V9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return V9.copy(this.origin).addScaledVector(this.direction,Q),V9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){XQ.copy(J).add(Q).multiplyScalar(0.5),c7.copy(Q).sub(J).normalize(),y9.copy(this.origin).sub(XQ);let K=J.distanceTo(Q)*0.5,U=-this.direction.dot(c7),Y=y9.dot(this.direction),X=-y9.dot(c7),q=y9.lengthSq(),N=Math.abs(1-U*U),E,W,O,H;if(N>0)if(E=U*X-Y,W=U*Y-X,H=K*N,E>=0)if(W>=-H)if(W<=H){let F=1/N;E*=F,W*=F,O=E*(E+U*W+2*Y)+W*(U*E+W+2*X)+q}else W=K,E=Math.max(0,-(U*W+Y)),O=-E*E+W*(W+2*X)+q;else W=-K,E=Math.max(0,-(U*W+Y)),O=-E*E+W*(W+2*X)+q;else if(W<=-H)E=Math.max(0,-(-U*K+Y)),W=E>0?-K:Math.min(Math.max(-K,-X),K),O=-E*E+W*(W+2*X)+q;else if(W<=H)E=0,W=Math.min(Math.max(-K,-X),K),O=W*(W+2*X)+q;else E=Math.max(0,-(U*K+Y)),W=E>0?K:Math.min(Math.max(-K,-X),K),O=-E*E+W*(W+2*X)+q;else W=U>0?-K:K,E=Math.max(0,-(U*W+Y)),O=-E*E+W*(W+2*X)+q;if($)$.copy(this.origin).addScaledVector(this.direction,E);if(Z)Z.copy(XQ).addScaledVector(c7,W);return O}intersectSphere(J,Q){V9.subVectors(J.center,this.origin);let $=V9.dot(this.direction),Z=V9.dot(V9)-$*$,K=J.radius*J.radius;if(Z>K)return null;let U=Math.sqrt(K-Z),Y=$-U,X=$+U;if(X<0)return null;if(Y<0)return this.at(X,Q);return this.at(Y,Q)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,U,Y,X,q=1/this.direction.x,N=1/this.direction.y,E=1/this.direction.z,W=this.origin;if(q>=0)$=(J.min.x-W.x)*q,Z=(J.max.x-W.x)*q;else $=(J.max.x-W.x)*q,Z=(J.min.x-W.x)*q;if(N>=0)K=(J.min.y-W.y)*N,U=(J.max.y-W.y)*N;else K=(J.max.y-W.y)*N,U=(J.min.y-W.y)*N;if($>U||K>Z)return null;if(K>$||isNaN($))$=K;if(U<Z||isNaN(Z))Z=U;if(E>=0)Y=(J.min.z-W.z)*E,X=(J.max.z-W.z)*E;else Y=(J.max.z-W.z)*E,X=(J.min.z-W.z)*E;if($>X||Y>Z)return null;if(Y>$||$!==$)$=Y;if(X<Z||Z!==Z)Z=X;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,V9)!==null}intersectTriangle(J,Q,$,Z,K){NQ.subVectors(Q,J),s7.subVectors($,J),qQ.crossVectors(NQ,s7);let U=this.direction.dot(qQ),Y;if(U>0){if(Z)return null;Y=1}else if(U<0)Y=-1,U=-U;else return null;y9.subVectors(this.origin,J);let X=Y*this.direction.dot(s7.crossVectors(y9,s7));if(X<0)return null;let q=Y*this.direction.dot(NQ.cross(y9));if(q<0)return null;if(X+q>U)return null;let N=-Y*y9.dot(qQ);if(N<0)return null;return this.at(N/U,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class O8{constructor(J,Q,$,Z,K,U,Y,X,q,N,E,W,O,H,F,G){if(O8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,U,Y,X,q,N,E,W,O,H,F,G)}set(J,Q,$,Z,K,U,Y,X,q,N,E,W,O,H,F,G){let D=this.elements;return D[0]=J,D[4]=Q,D[8]=$,D[12]=Z,D[1]=K,D[5]=U,D[9]=Y,D[13]=X,D[2]=q,D[6]=N,D[10]=E,D[14]=W,D[3]=O,D[7]=H,D[11]=F,D[15]=G,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new O8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,$=J.elements,Z=1/A6.setFromMatrixColumn(J,0).length(),K=1/A6.setFromMatrixColumn(J,1).length(),U=1/A6.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*U,Q[9]=$[9]*U,Q[10]=$[10]*U,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,U=Math.cos($),Y=Math.sin($),X=Math.cos(Z),q=Math.sin(Z),N=Math.cos(K),E=Math.sin(K);if(J.order==="XYZ"){let W=U*N,O=U*E,H=Y*N,F=Y*E;Q[0]=X*N,Q[4]=-X*E,Q[8]=q,Q[1]=O+H*q,Q[5]=W-F*q,Q[9]=-Y*X,Q[2]=F-W*q,Q[6]=H+O*q,Q[10]=U*X}else if(J.order==="YXZ"){let W=X*N,O=X*E,H=q*N,F=q*E;Q[0]=W+F*Y,Q[4]=H*Y-O,Q[8]=U*q,Q[1]=U*E,Q[5]=U*N,Q[9]=-Y,Q[2]=O*Y-H,Q[6]=F+W*Y,Q[10]=U*X}else if(J.order==="ZXY"){let W=X*N,O=X*E,H=q*N,F=q*E;Q[0]=W-F*Y,Q[4]=-U*E,Q[8]=H+O*Y,Q[1]=O+H*Y,Q[5]=U*N,Q[9]=F-W*Y,Q[2]=-U*q,Q[6]=Y,Q[10]=U*X}else if(J.order==="ZYX"){let W=U*N,O=U*E,H=Y*N,F=Y*E;Q[0]=X*N,Q[4]=H*q-O,Q[8]=W*q+F,Q[1]=X*E,Q[5]=F*q+W,Q[9]=O*q-H,Q[2]=-q,Q[6]=Y*X,Q[10]=U*X}else if(J.order==="YZX"){let W=U*X,O=U*q,H=Y*X,F=Y*q;Q[0]=X*N,Q[4]=F-W*E,Q[8]=H*E+O,Q[1]=E,Q[5]=U*N,Q[9]=-Y*N,Q[2]=-q*N,Q[6]=O*E+H,Q[10]=W-F*E}else if(J.order==="XZY"){let W=U*X,O=U*q,H=Y*X,F=Y*q;Q[0]=X*N,Q[4]=-E,Q[8]=q*N,Q[1]=W*E+F,Q[5]=U*N,Q[9]=O*E-H,Q[2]=H*E-O,Q[6]=Y*N,Q[10]=F*E+W}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(FY,J,RY)}lookAt(J,Q,$){let Z=this.elements;if(i8.subVectors(J,Q),i8.lengthSq()===0)i8.z=1;if(i8.normalize(),v9.crossVectors($,i8),v9.lengthSq()===0){if(Math.abs($.z)===1)i8.x+=0.0001;else i8.z+=0.0001;i8.normalize(),v9.crossVectors($,i8)}return v9.normalize(),n7.crossVectors(i8,v9),Z[0]=v9.x,Z[4]=n7.x,Z[8]=i8.x,Z[1]=v9.y,Z[5]=n7.y,Z[9]=i8.y,Z[2]=v9.z,Z[6]=n7.z,Z[10]=i8.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,U=$[0],Y=$[4],X=$[8],q=$[12],N=$[1],E=$[5],W=$[9],O=$[13],H=$[2],F=$[6],G=$[10],D=$[14],R=$[3],I=$[7],V=$[11],L=$[15],S=Z[0],_=Z[4],w=Z[8],y=Z[12],z=Z[1],M=Z[5],A=Z[9],f=Z[13],b=Z[2],d=Z[6],i=Z[10],m=Z[14],e=Z[3],u=Z[7],$0=Z[11],E0=Z[15];return K[0]=U*S+Y*z+X*b+q*e,K[4]=U*_+Y*M+X*d+q*u,K[8]=U*w+Y*A+X*i+q*$0,K[12]=U*y+Y*f+X*m+q*E0,K[1]=N*S+E*z+W*b+O*e,K[5]=N*_+E*M+W*d+O*u,K[9]=N*w+E*A+W*i+O*$0,K[13]=N*y+E*f+W*m+O*E0,K[2]=H*S+F*z+G*b+D*e,K[6]=H*_+F*M+G*d+D*u,K[10]=H*w+F*A+G*i+D*$0,K[14]=H*y+F*f+G*m+D*E0,K[3]=R*S+I*z+V*b+L*e,K[7]=R*_+I*M+V*d+L*u,K[11]=R*w+I*A+V*i+L*$0,K[15]=R*y+I*f+V*m+L*E0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],U=J[1],Y=J[5],X=J[9],q=J[13],N=J[2],E=J[6],W=J[10],O=J[14],H=J[3],F=J[7],G=J[11],D=J[15];return H*(+K*X*E-Z*q*E-K*Y*W+$*q*W+Z*Y*O-$*X*O)+F*(+Q*X*O-Q*q*W+K*U*W-Z*U*O+Z*q*N-K*X*N)+G*(+Q*q*E-Q*Y*O-K*U*E+$*U*O+K*Y*N-$*q*N)+D*(-Z*Y*N-Q*X*E+Q*Y*W+Z*U*E-$*U*W+$*X*N)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],U=J[4],Y=J[5],X=J[6],q=J[7],N=J[8],E=J[9],W=J[10],O=J[11],H=J[12],F=J[13],G=J[14],D=J[15],R=E*G*q-F*W*q+F*X*O-Y*G*O-E*X*D+Y*W*D,I=H*W*q-N*G*q-H*X*O+U*G*O+N*X*D-U*W*D,V=N*F*q-H*E*q+H*Y*O-U*F*O-N*Y*D+U*E*D,L=H*E*X-N*F*X-H*Y*W+U*F*W+N*Y*G-U*E*G,S=Q*R+$*I+Z*V+K*L;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/S;return J[0]=R*_,J[1]=(F*W*K-E*G*K-F*Z*O+$*G*O+E*Z*D-$*W*D)*_,J[2]=(Y*G*K-F*X*K+F*Z*q-$*G*q-Y*Z*D+$*X*D)*_,J[3]=(E*X*K-Y*W*K-E*Z*q+$*W*q+Y*Z*O-$*X*O)*_,J[4]=I*_,J[5]=(N*G*K-H*W*K+H*Z*O-Q*G*O-N*Z*D+Q*W*D)*_,J[6]=(H*X*K-U*G*K-H*Z*q+Q*G*q+U*Z*D-Q*X*D)*_,J[7]=(U*W*K-N*X*K+N*Z*q-Q*W*q-U*Z*O+Q*X*O)*_,J[8]=V*_,J[9]=(H*E*K-N*F*K-H*$*O+Q*F*O+N*$*D-Q*E*D)*_,J[10]=(U*F*K-H*Y*K+H*$*q-Q*F*q-U*$*D+Q*Y*D)*_,J[11]=(N*Y*K-U*E*K-N*$*q+Q*E*q+U*$*O-Q*Y*O)*_,J[12]=L*_,J[13]=(N*F*Z-H*E*Z+H*$*W-Q*F*W-N*$*G+Q*E*G)*_,J[14]=(H*Y*Z-U*F*Z-H*$*X+Q*F*X+U*$*G-Q*Y*G)*_,J[15]=(U*E*Z-N*Y*Z+N*$*X-Q*E*X-U*$*W+Q*Y*W)*_,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,U=J.x,Y=J.y,X=J.z,q=K*U,N=K*Y;return this.set(q*U+$,q*Y-Z*X,q*X+Z*Y,0,q*Y+Z*X,N*Y+$,N*X-Z*U,0,q*X-Z*Y,N*X+Z*U,K*X*X+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,U){return this.set(1,$,K,0,J,1,U,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,U=Q._y,Y=Q._z,X=Q._w,q=K+K,N=U+U,E=Y+Y,W=K*q,O=K*N,H=K*E,F=U*N,G=U*E,D=Y*E,R=X*q,I=X*N,V=X*E,L=$.x,S=$.y,_=$.z;return Z[0]=(1-(F+D))*L,Z[1]=(O+V)*L,Z[2]=(H-I)*L,Z[3]=0,Z[4]=(O-V)*S,Z[5]=(1-(W+D))*S,Z[6]=(G+R)*S,Z[7]=0,Z[8]=(H+I)*_,Z[9]=(G-R)*_,Z[10]=(1-(W+F))*_,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements,K=A6.set(Z[0],Z[1],Z[2]).length(),U=A6.set(Z[4],Z[5],Z[6]).length(),Y=A6.set(Z[8],Z[9],Z[10]).length();if(this.determinant()<0)K=-K;J.x=Z[12],J.y=Z[13],J.z=Z[14],K9.copy(this);let q=1/K,N=1/U,E=1/Y;return K9.elements[0]*=q,K9.elements[1]*=q,K9.elements[2]*=q,K9.elements[4]*=N,K9.elements[5]*=N,K9.elements[6]*=N,K9.elements[8]*=E,K9.elements[9]*=E,K9.elements[10]*=E,Q.setFromRotationMatrix(K9),$.x=K,$.y=U,$.z=Y,this}makePerspective(J,Q,$,Z,K,U,Y=2000){let X=this.elements,q=2*K/(Q-J),N=2*K/($-Z),E=(Q+J)/(Q-J),W=($+Z)/($-Z),O,H;if(Y===2000)O=-(U+K)/(U-K),H=-2*U*K/(U-K);else if(Y===2001)O=-U/(U-K),H=-U*K/(U-K);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return X[0]=q,X[4]=0,X[8]=E,X[12]=0,X[1]=0,X[5]=N,X[9]=W,X[13]=0,X[2]=0,X[6]=0,X[10]=O,X[14]=H,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,$,Z,K,U,Y=2000){let X=this.elements,q=1/(Q-J),N=1/($-Z),E=1/(U-K),W=(Q+J)*q,O=($+Z)*N,H,F;if(Y===2000)H=(U+K)*E,F=-2*E;else if(Y===2001)H=K*E,F=-1*E;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return X[0]=2*q,X[4]=0,X[8]=0,X[12]=-W,X[1]=0,X[5]=2*N,X[9]=0,X[13]=-O,X[2]=0,X[6]=0,X[10]=F,X[14]=-H,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var A6=new P,K9=new O8,FY=new P(0,0,0),RY=new P(1,1,1),v9=new P,n7=new P,i8=new P,WZ=new O8,OZ=new N9;class X9{constructor(J=0,Q=0,$=0,Z=X9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],U=Z[4],Y=Z[8],X=Z[1],q=Z[5],N=Z[9],E=Z[2],W=Z[6],O=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(o0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-N,O),this._z=Math.atan2(-U,K);else this._x=Math.atan2(W,q),this._z=0;break;case"YXZ":if(this._x=Math.asin(-o0(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(Y,O),this._z=Math.atan2(X,q);else this._y=Math.atan2(-E,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(o0(W,-1,1)),Math.abs(W)<0.9999999)this._y=Math.atan2(-E,O),this._z=Math.atan2(-U,q);else this._y=0,this._z=Math.atan2(X,K);break;case"ZYX":if(this._y=Math.asin(-o0(E,-1,1)),Math.abs(E)<0.9999999)this._x=Math.atan2(W,O),this._z=Math.atan2(X,K);else this._x=0,this._z=Math.atan2(-U,q);break;case"YZX":if(this._z=Math.asin(o0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-N,q),this._y=Math.atan2(-E,K);else this._x=0,this._y=Math.atan2(Y,O);break;case"XZY":if(this._z=Math.asin(-o0(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(W,q),this._y=Math.atan2(Y,K);else this._x=Math.atan2(-N,O),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return WZ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(WZ,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return OZ.setFromEuler(this),this.setFromQuaternion(OZ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}X9.DEFAULT_ORDER="XYZ";class TJ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var GY=0,HZ=new P,T6=new N9,M9=new O8,i7=new P,E7=new P,VY=new P,MY=new N9,DZ=new P(1,0,0),FZ=new P(0,1,0),RZ=new P(0,0,1),GZ={type:"added"},kY={type:"removed"},S6={type:"childadded",child:null},EQ={type:"childremoved",child:null};class _8 extends L9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:GY++}),this.uuid=Y6(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_8.DEFAULT_UP.clone();let J=new P,Q=new X9,$=new N9,Z=new P(1,1,1);function K(){$.setFromEuler(Q,!1)}function U(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(U),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new O8},normalMatrix:{value:new i0}}),this.matrix=new O8,this.matrixWorld=new O8,this.matrixAutoUpdate=_8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new TJ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return T6.setFromAxisAngle(J,Q),this.quaternion.multiply(T6),this}rotateOnWorldAxis(J,Q){return T6.setFromAxisAngle(J,Q),this.quaternion.premultiply(T6),this}rotateX(J){return this.rotateOnAxis(DZ,J)}rotateY(J){return this.rotateOnAxis(FZ,J)}rotateZ(J){return this.rotateOnAxis(RZ,J)}translateOnAxis(J,Q){return HZ.copy(J).applyQuaternion(this.quaternion),this.position.add(HZ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(DZ,J)}translateY(J){return this.translateOnAxis(FZ,J)}translateZ(J){return this.translateOnAxis(RZ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(M9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)i7.copy(J);else i7.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),E7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)M9.lookAt(E7,i7,this.up);else M9.lookAt(i7,E7,this.up);if(this.quaternion.setFromRotationMatrix(M9),Z)M9.extractRotation(Z.matrixWorld),T6.setFromRotationMatrix(M9),this.quaternion.premultiply(T6.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(GZ),S6.child=J,this.dispatchEvent(S6),S6.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(kY),EQ.child=J,this.dispatchEvent(EQ),EQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),M9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),M9.multiply(J.parent.matrixWorld);return J.applyMatrix4(M9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(GZ),S6.child=J,this.dispatchEvent(S6),S6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let U=this.children[$].getObjectByProperty(J,Q);if(U!==void 0)return U}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,U=Z.length;K<U;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(E7,J,VY),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(E7,MY,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let Z=this.children;for(let K=0,U=Z.length;K<U;K++)Z[K].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.castShadow===!0)Z.castShadow=!0;if(this.receiveShadow===!0)Z.receiveShadow=!0;if(this.visible===!1)Z.visible=!1;if(this.frustumCulled===!1)Z.frustumCulled=!1;if(this.renderOrder!==0)Z.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.matrixAutoUpdate===!1)Z.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.visibility=this._visibility,Z.active=this._active,Z.bounds=this._bounds.map((Y)=>({boxInitialized:Y.boxInitialized,boxMin:Y.box.min.toArray(),boxMax:Y.box.max.toArray(),sphereInitialized:Y.sphereInitialized,sphereRadius:Y.sphere.radius,sphereCenter:Y.sphere.center.toArray()})),Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.geometryCount=this._geometryCount,Z.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere={center:Z.boundingSphere.center.toArray(),radius:Z.boundingSphere.radius};if(this.boundingBox!==null)Z.boundingBox={min:Z.boundingBox.min.toArray(),max:Z.boundingBox.max.toArray()}}function K(Y,X){if(Y[X.uuid]===void 0)Y[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let X=Y.shapes;if(Array.isArray(X))for(let q=0,N=X.length;q<N;q++){let E=X[q];K(J.shapes,E)}else K(J.shapes,X)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let X=0,q=this.material.length;X<q;X++)Y.push(K(J.materials,this.material[X]));Z.material=Y}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let Y=0;Y<this.children.length;Y++)Z.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let Y=0;Y<this.animations.length;Y++){let X=this.animations[Y];Z.animations.push(K(J.animations,X))}}if(Q){let Y=U(J.geometries),X=U(J.materials),q=U(J.textures),N=U(J.images),E=U(J.shapes),W=U(J.skeletons),O=U(J.animations),H=U(J.nodes);if(Y.length>0)$.geometries=Y;if(X.length>0)$.materials=X;if(q.length>0)$.textures=q;if(N.length>0)$.images=N;if(E.length>0)$.shapes=E;if(W.length>0)$.skeletons=W;if(O.length>0)$.animations=O;if(H.length>0)$.nodes=H}return $.object=Z,$;function U(Y){let X=[];for(let q in Y){let N=Y[q];delete N.metadata,X.push(N)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}}_8.DEFAULT_UP=new P(0,1,0);_8.DEFAULT_MATRIX_AUTO_UPDATE=!0;_8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var U9=new P,k9=new P,WQ=new P,z9=new P,j6=new P,y6=new P,VZ=new P,OQ=new P,HQ=new P,DQ=new P,FQ=new X8,RQ=new X8,GQ=new X8;class e8{constructor(J=new P,Q=new P,$=new P){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),U9.subVectors(J,Q),Z.cross(U9);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){U9.subVectors(Z,Q),k9.subVectors($,Q),WQ.subVectors(J,Q);let U=U9.dot(U9),Y=U9.dot(k9),X=U9.dot(WQ),q=k9.dot(k9),N=k9.dot(WQ),E=U*q-Y*Y;if(E===0)return K.set(0,0,0),null;let W=1/E,O=(q*X-Y*N)*W,H=(U*N-Y*X)*W;return K.set(1-O-H,H,O)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,z9)===null)return!1;return z9.x>=0&&z9.y>=0&&z9.x+z9.y<=1}static getInterpolation(J,Q,$,Z,K,U,Y,X){if(this.getBarycoord(J,Q,$,Z,z9)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(K,z9.x),X.addScaledVector(U,z9.y),X.addScaledVector(Y,z9.z),X}static getInterpolatedAttribute(J,Q,$,Z,K,U){return FQ.setScalar(0),RQ.setScalar(0),GQ.setScalar(0),FQ.fromBufferAttribute(J,Q),RQ.fromBufferAttribute(J,$),GQ.fromBufferAttribute(J,Z),U.setScalar(0),U.addScaledVector(FQ,K.x),U.addScaledVector(RQ,K.y),U.addScaledVector(GQ,K.z),U}static isFrontFacing(J,Q,$,Z){return U9.subVectors($,Q),k9.subVectors(J,Q),U9.cross(k9).dot(Z)<0?!0:!1}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return U9.subVectors(this.c,this.b),k9.subVectors(this.a,this.b),U9.cross(k9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return e8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return e8.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return e8.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return e8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return e8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,U,Y;j6.subVectors(Z,$),y6.subVectors(K,$),OQ.subVectors(J,$);let X=j6.dot(OQ),q=y6.dot(OQ);if(X<=0&&q<=0)return Q.copy($);HQ.subVectors(J,Z);let N=j6.dot(HQ),E=y6.dot(HQ);if(N>=0&&E<=N)return Q.copy(Z);let W=X*E-N*q;if(W<=0&&X>=0&&N<=0)return U=X/(X-N),Q.copy($).addScaledVector(j6,U);DQ.subVectors(J,K);let O=j6.dot(DQ),H=y6.dot(DQ);if(H>=0&&O<=H)return Q.copy(K);let F=O*q-X*H;if(F<=0&&q>=0&&H<=0)return Y=q/(q-H),Q.copy($).addScaledVector(y6,Y);let G=N*H-O*E;if(G<=0&&E-N>=0&&O-H>=0)return VZ.subVectors(K,Z),Y=(E-N)/(E-N+(O-H)),Q.copy(Z).addScaledVector(VZ,Y);let D=1/(G+F+W);return U=F*D,Y=W*D,Q.copy($).addScaledVector(j6,U).addScaledVector(y6,Y)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var bK={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},f9={h:0,s:0,l:0},o7={h:0,s:0,l:0};function VQ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class Q8{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,U8.toWorkingColorSpace(this,Q),this}setRGB(J,Q,$,Z=U8.workingColorSpace){return this.r=J,this.g=Q,this.b=$,U8.toWorkingColorSpace(this,Z),this}setHSL(J,Q,$,Z=U8.workingColorSpace){if(J=F$(J,1),Q=o0(Q,0,1),$=o0($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,U=2*$-K;this.r=VQ(U,K,J+0.3333333333333333),this.g=VQ(U,K,J),this.b=VQ(U,K,J-0.3333333333333333)}return U8.toWorkingColorSpace(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,U=Z[1],Y=Z[2];switch(U){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(K[4]),this.setRGB(Math.min(100,parseInt(K[1],10))/100,Math.min(100,parseInt(K[2],10))/100,Math.min(100,parseInt(K[3],10))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],U=K.length;if(U===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(U===6)return this.setHex(parseInt(K,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=bK[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=B9(J.r),this.g=B9(J.g),this.b=B9(J.b),this}copyLinearToSRGB(J){return this.r=g6(J.r),this.g=g6(J.g),this.b=g6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return U8.fromWorkingColorSpace(f8.copy(this),J),Math.round(o0(f8.r*255,0,255))*65536+Math.round(o0(f8.g*255,0,255))*256+Math.round(o0(f8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=U8.workingColorSpace){U8.fromWorkingColorSpace(f8.copy(this),Q);let{r:$,g:Z,b:K}=f8,U=Math.max($,Z,K),Y=Math.min($,Z,K),X,q,N=(Y+U)/2;if(Y===U)X=0,q=0;else{let E=U-Y;switch(q=N<=0.5?E/(U+Y):E/(2-U-Y),U){case $:X=(Z-K)/E+(Z<K?6:0);break;case Z:X=(K-$)/E+2;break;case K:X=($-Z)/E+4;break}X/=6}return J.h=X,J.s=q,J.l=N,J}getRGB(J,Q=U8.workingColorSpace){return U8.fromWorkingColorSpace(f8.copy(this),Q),J.r=f8.r,J.g=f8.g,J.b=f8.b,J}getStyle(J="srgb"){U8.fromWorkingColorSpace(f8.copy(this),J);let{r:Q,g:$,b:Z}=f8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(f9),this.setHSL(f9.h+J,f9.s+Q,f9.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(f9),J.getHSL(o7);let $=D7(f9.h,o7.h,Q),Z=D7(f9.s,o7.s,Q),K=D7(f9.l,o7.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var f8=new Q8;Q8.NAMES=bK;var zY=0;class q6 extends L9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:zY++}),this.uuid=Y6(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q8(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.shadowSide!==null)$.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)$.blending=this.blending;if(this.side!==0)$.side=this.side;if(this.vertexColors===!0)$.vertexColors=!0;if(this.opacity<1)$.opacity=this.opacity;if(this.transparent===!0)$.transparent=!0;if(this.blendSrc!==204)$.blendSrc=this.blendSrc;if(this.blendDst!==205)$.blendDst=this.blendDst;if(this.blendEquation!==100)$.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)$.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)$.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)$.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)$.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)$.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)$.depthFunc=this.depthFunc;if(this.depthTest===!1)$.depthTest=this.depthTest;if(this.depthWrite===!1)$.depthWrite=this.depthWrite;if(this.colorWrite===!1)$.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)$.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)$.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)$.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)$.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)$.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)$.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)$.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)$.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)$.rotation=this.rotation;if(this.polygonOffset===!0)$.polygonOffset=!0;if(this.polygonOffsetFactor!==0)$.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)$.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)$.linewidth=this.linewidth;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.dithering===!0)$.dithering=!0;if(this.alphaTest>0)$.alphaTest=this.alphaTest;if(this.alphaHash===!0)$.alphaHash=!0;if(this.alphaToCoverage===!0)$.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)$.premultipliedAlpha=!0;if(this.forceSinglePass===!0)$.forceSinglePass=!0;if(this.wireframe===!0)$.wireframe=!0;if(this.wireframeLinewidth>1)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)$.flatShading=!0;if(this.visible===!1)$.visible=!1;if(this.toneMapped===!1)$.toneMapped=!1;if(this.fog===!1)$.fog=!1;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let U=[];for(let Y in K){let X=K[Y];delete X.metadata,U.push(X)}return U}if(Q){let K=Z(J.textures),U=Z(J.images);if(K.length>0)$.textures=K;if(U.length>0)$.images=U}return $}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=new Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class i6 extends q6{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Q8(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new X9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var B8=new P,a7=new R0;class l8{constructor(J,Q,$=!1){if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)a7.fromBufferAttribute(this,Q),a7.applyMatrix3(J),this.setXY(Q,a7.x,a7.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)B8.fromBufferAttribute(this,Q),B8.applyMatrix3(J),this.setXYZ(Q,B8.x,B8.y,B8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)B8.fromBufferAttribute(this,Q),B8.applyMatrix4(J),this.setXYZ(Q,B8.x,B8.y,B8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)B8.fromBufferAttribute(this,Q),B8.applyNormalMatrix(J),this.setXYZ(Q,B8.x,B8.y,B8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)B8.fromBufferAttribute(this,Q),B8.transformDirection(J),this.setXYZ(Q,B8.x,B8.y,B8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=b6($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=m8($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=b6(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=m8(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=b6(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=m8(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=b6(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=m8(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=b6(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=m8(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=m8(Q,this.array),$=m8($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=m8(Q,this.array),$=m8($,this.array),Z=m8(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=m8(Q,this.array),$=m8($,this.array),Z=m8(Z,this.array),K=m8(K,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class SJ extends l8{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class jJ extends l8{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class Z8 extends l8{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var BY=0,t8=new O8,MQ=new _8,v6=new P,o8=new N6,W7=new N6,T8=new P;class L8 extends L9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:BY++}),this.uuid=Y6(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((G$(J))?jJ:SJ)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new i0().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return t8.makeRotationFromQuaternion(J),this.applyMatrix4(t8),this}rotateX(J){return t8.makeRotationX(J),this.applyMatrix4(t8),this}rotateY(J){return t8.makeRotationY(J),this.applyMatrix4(t8),this}rotateZ(J){return t8.makeRotationZ(J),this.applyMatrix4(t8),this}translate(J,Q,$){return t8.makeTranslation(J,Q,$),this.applyMatrix4(t8),this}scale(J,Q,$){return t8.makeScale(J,Q,$),this.applyMatrix4(t8),this}lookAt(J){return MQ.lookAt(J),MQ.updateMatrix(),this.applyMatrix4(MQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(v6).negate(),this.translate(v6.x,v6.y,v6.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let U=J[Z];$.push(U.x,U.y,U.z||0)}this.setAttribute("position",new Z8($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new N6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if(o8.setFromBufferAttribute(K),this.morphTargetsRelative)T8.addVectors(this.boundingBox.min,o8.min),this.boundingBox.expandByPoint(T8),T8.addVectors(this.boundingBox.max,o8.max),this.boundingBox.expandByPoint(T8);else this.boundingBox.expandByPoint(o8.min),this.boundingBox.expandByPoint(o8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new T7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(J){let $=this.boundingSphere.center;if(o8.setFromBufferAttribute(J),Q)for(let K=0,U=Q.length;K<U;K++){let Y=Q[K];if(W7.setFromBufferAttribute(Y),this.morphTargetsRelative)T8.addVectors(o8.min,W7.min),o8.expandByPoint(T8),T8.addVectors(o8.max,W7.max),o8.expandByPoint(T8);else o8.expandByPoint(W7.min),o8.expandByPoint(W7.max)}o8.getCenter($);let Z=0;for(let K=0,U=J.count;K<U;K++)T8.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared(T8));if(Q)for(let K=0,U=Q.length;K<U;K++){let Y=Q[K],X=this.morphTargetsRelative;for(let q=0,N=Y.count;q<N;q++){if(T8.fromBufferAttribute(Y,q),X)v6.fromBufferAttribute(J,q),T8.add(v6);Z=Math.max(Z,$.distanceToSquared(T8))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new l8(new Float32Array(4*$.count),4));let U=this.getAttribute("tangent"),Y=[],X=[];for(let w=0;w<$.count;w++)Y[w]=new P,X[w]=new P;let q=new P,N=new P,E=new P,W=new R0,O=new R0,H=new R0,F=new P,G=new P;function D(w,y,z){q.fromBufferAttribute($,w),N.fromBufferAttribute($,y),E.fromBufferAttribute($,z),W.fromBufferAttribute(K,w),O.fromBufferAttribute(K,y),H.fromBufferAttribute(K,z),N.sub(q),E.sub(q),O.sub(W),H.sub(W);let M=1/(O.x*H.y-H.x*O.y);if(!isFinite(M))return;F.copy(N).multiplyScalar(H.y).addScaledVector(E,-O.y).multiplyScalar(M),G.copy(E).multiplyScalar(O.x).addScaledVector(N,-H.x).multiplyScalar(M),Y[w].add(F),Y[y].add(F),Y[z].add(F),X[w].add(G),X[y].add(G),X[z].add(G)}let R=this.groups;if(R.length===0)R=[{start:0,count:J.count}];for(let w=0,y=R.length;w<y;++w){let z=R[w],M=z.start,A=z.count;for(let f=M,b=M+A;f<b;f+=3)D(J.getX(f+0),J.getX(f+1),J.getX(f+2))}let I=new P,V=new P,L=new P,S=new P;function _(w){L.fromBufferAttribute(Z,w),S.copy(L);let y=Y[w];I.copy(y),I.sub(L.multiplyScalar(L.dot(y))).normalize(),V.crossVectors(S,y);let M=V.dot(X[w])<0?-1:1;U.setXYZW(w,I.x,I.y,I.z,M)}for(let w=0,y=R.length;w<y;++w){let z=R[w],M=z.start,A=z.count;for(let f=M,b=M+A;f<b;f+=3)_(J.getX(f+0)),_(J.getX(f+1)),_(J.getX(f+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new l8(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let W=0,O=$.count;W<O;W++)$.setXYZ(W,0,0,0);let Z=new P,K=new P,U=new P,Y=new P,X=new P,q=new P,N=new P,E=new P;if(J)for(let W=0,O=J.count;W<O;W+=3){let H=J.getX(W+0),F=J.getX(W+1),G=J.getX(W+2);Z.fromBufferAttribute(Q,H),K.fromBufferAttribute(Q,F),U.fromBufferAttribute(Q,G),N.subVectors(U,K),E.subVectors(Z,K),N.cross(E),Y.fromBufferAttribute($,H),X.fromBufferAttribute($,F),q.fromBufferAttribute($,G),Y.add(N),X.add(N),q.add(N),$.setXYZ(H,Y.x,Y.y,Y.z),$.setXYZ(F,X.x,X.y,X.z),$.setXYZ(G,q.x,q.y,q.z)}else for(let W=0,O=Q.count;W<O;W+=3)Z.fromBufferAttribute(Q,W+0),K.fromBufferAttribute(Q,W+1),U.fromBufferAttribute(Q,W+2),N.subVectors(U,K),E.subVectors(Z,K),N.cross(E),$.setXYZ(W+0,N.x,N.y,N.z),$.setXYZ(W+1,N.x,N.y,N.z),$.setXYZ(W+2,N.x,N.y,N.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)T8.fromBufferAttribute(J,Q),T8.normalize(),J.setXYZ(Q,T8.x,T8.y,T8.z)}toNonIndexed(){function J(Y,X){let{array:q,itemSize:N,normalized:E}=Y,W=new q.constructor(X.length*N),O=0,H=0;for(let F=0,G=X.length;F<G;F++){if(Y.isInterleavedBufferAttribute)O=X[F]*Y.data.stride+Y.offset;else O=X[F]*N;for(let D=0;D<N;D++)W[H++]=q[O++]}return new l8(W,N,E)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new L8,$=this.index.array,Z=this.attributes;for(let Y in Z){let X=Z[Y],q=J(X,$);Q.setAttribute(Y,q)}let K=this.morphAttributes;for(let Y in K){let X=[],q=K[Y];for(let N=0,E=q.length;N<E;N++){let W=q[N],O=J(W,$);X.push(O)}Q.morphAttributes[Y]=X}Q.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;for(let Y=0,X=U.length;Y<X;Y++){let q=U[Y];Q.addGroup(q.start,q.count,q.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let X=this.parameters;for(let q in X)if(X[q]!==void 0)J[q]=X[q];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let X in $){let q=$[X];J.data.attributes[X]=q.toJSON(J.data)}let Z={},K=!1;for(let X in this.morphAttributes){let q=this.morphAttributes[X],N=[];for(let E=0,W=q.length;E<W;E++){let O=q[E];N.push(O.toJSON(J.data))}if(N.length>0)Z[X]=N,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;if(U.length>0)J.data.groups=JSON.parse(JSON.stringify(U));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere={center:Y.center.toArray(),radius:Y.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone(Q));let Z=J.attributes;for(let q in Z){let N=Z[q];this.setAttribute(q,N.clone(Q))}let K=J.morphAttributes;for(let q in K){let N=[],E=K[q];for(let W=0,O=E.length;W<O;W++)N.push(E[W].clone(Q));this.morphAttributes[q]=N}this.morphTargetsRelative=J.morphTargetsRelative;let U=J.groups;for(let q=0,N=U.length;q<N;q++){let E=U[q];this.addGroup(E.start,E.count,E.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var MZ=new O8,t9=new S7,r7=new T7,kZ=new P,t7=new P,e7=new P,JJ=new P,kQ=new P,QJ=new P,zZ=new P,$J=new P;class j extends _8{constructor(J=new L8,Q=new i6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,U=Z.length;K<U;K++){let Y=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=K}}}}getVertexPosition(J,Q){let $=this.geometry,Z=$.attributes.position,K=$.morphAttributes.position,U=$.morphTargetsRelative;Q.fromBufferAttribute(Z,J);let Y=this.morphTargetInfluences;if(K&&Y){QJ.set(0,0,0);for(let X=0,q=K.length;X<q;X++){let N=Y[X],E=K[X];if(N===0)continue;if(kQ.fromBufferAttribute(E,J),U)QJ.addScaledVector(kQ,N);else QJ.addScaledVector(kQ.sub(Q),N)}Q.add(QJ)}return Q}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(r7.copy($.boundingSphere),r7.applyMatrix4(K),t9.copy(J.ray).recast(J.near),r7.containsPoint(t9.origin)===!1){if(t9.intersectSphere(r7,kZ)===null)return;if(t9.origin.distanceToSquared(kZ)>(J.far-J.near)**2)return}if(MZ.copy(K).invert(),t9.copy(J.ray).applyMatrix4(MZ),$.boundingBox!==null){if(t9.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,t9)}_computeIntersections(J,Q,$){let Z,K=this.geometry,U=this.material,Y=K.index,X=K.attributes.position,q=K.attributes.uv,N=K.attributes.uv1,E=K.attributes.normal,W=K.groups,O=K.drawRange;if(Y!==null)if(Array.isArray(U))for(let H=0,F=W.length;H<F;H++){let G=W[H],D=U[G.materialIndex],R=Math.max(G.start,O.start),I=Math.min(Y.count,Math.min(G.start+G.count,O.start+O.count));for(let V=R,L=I;V<L;V+=3){let S=Y.getX(V),_=Y.getX(V+1),w=Y.getX(V+2);if(Z=ZJ(this,D,J,$,q,N,E,S,_,w),Z)Z.faceIndex=Math.floor(V/3),Z.face.materialIndex=G.materialIndex,Q.push(Z)}}else{let H=Math.max(0,O.start),F=Math.min(Y.count,O.start+O.count);for(let G=H,D=F;G<D;G+=3){let R=Y.getX(G),I=Y.getX(G+1),V=Y.getX(G+2);if(Z=ZJ(this,U,J,$,q,N,E,R,I,V),Z)Z.faceIndex=Math.floor(G/3),Q.push(Z)}}else if(X!==void 0)if(Array.isArray(U))for(let H=0,F=W.length;H<F;H++){let G=W[H],D=U[G.materialIndex],R=Math.max(G.start,O.start),I=Math.min(X.count,Math.min(G.start+G.count,O.start+O.count));for(let V=R,L=I;V<L;V+=3){let S=V,_=V+1,w=V+2;if(Z=ZJ(this,D,J,$,q,N,E,S,_,w),Z)Z.faceIndex=Math.floor(V/3),Z.face.materialIndex=G.materialIndex,Q.push(Z)}}else{let H=Math.max(0,O.start),F=Math.min(X.count,O.start+O.count);for(let G=H,D=F;G<D;G+=3){let R=G,I=G+1,V=G+2;if(Z=ZJ(this,U,J,$,q,N,E,R,I,V),Z)Z.faceIndex=Math.floor(G/3),Q.push(Z)}}}}function _Y(J,Q,$,Z,K,U,Y,X){let q;if(Q.side===1)q=Z.intersectTriangle(Y,U,K,!0,X);else q=Z.intersectTriangle(K,U,Y,Q.side===0,X);if(q===null)return null;$J.copy(X),$J.applyMatrix4(J.matrixWorld);let N=$.ray.origin.distanceTo($J);if(N<$.near||N>$.far)return null;return{distance:N,point:$J.clone(),object:J}}function ZJ(J,Q,$,Z,K,U,Y,X,q,N){J.getVertexPosition(X,t7),J.getVertexPosition(q,e7),J.getVertexPosition(N,JJ);let E=_Y(J,Q,$,Z,t7,e7,JJ,zZ);if(E){let W=new P;if(e8.getBarycoord(zZ,t7,e7,JJ,W),K)E.uv=e8.getInterpolatedAttribute(K,X,q,N,W,new R0);if(U)E.uv1=e8.getInterpolatedAttribute(U,X,q,N,W,new R0);if(Y){if(E.normal=e8.getInterpolatedAttribute(Y,X,q,N,W,new P),E.normal.dot(Z.direction)>0)E.normal.multiplyScalar(-1)}let O={a:X,b:q,c:N,normal:new P,materialIndex:0};e8.getNormal(t7,e7,JJ,O.normal),E.face=O,E.barycoord=W}return E}class o extends L8{constructor(J=1,Q=1,$=1,Z=1,K=1,U=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:U};let Y=this;Z=Math.floor(Z),K=Math.floor(K),U=Math.floor(U);let X=[],q=[],N=[],E=[],W=0,O=0;H("z","y","x",-1,-1,$,Q,J,U,K,0),H("z","y","x",1,-1,$,Q,-J,U,K,1),H("x","z","y",1,1,J,$,Q,Z,U,2),H("x","z","y",1,-1,J,$,-Q,Z,U,3),H("x","y","z",1,-1,J,Q,$,Z,K,4),H("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(X),this.setAttribute("position",new Z8(q,3)),this.setAttribute("normal",new Z8(N,3)),this.setAttribute("uv",new Z8(E,2));function H(F,G,D,R,I,V,L,S,_,w,y){let z=V/_,M=L/w,A=V/2,f=L/2,b=S/2,d=_+1,i=w+1,m=0,e=0,u=new P;for(let $0=0;$0<i;$0++){let E0=$0*M-f;for(let V0=0;V0<d;V0++){let T0=V0*z-A;u[F]=T0*R,u[G]=E0*I,u[D]=b,q.push(u.x,u.y,u.z),u[F]=0,u[G]=0,u[D]=S>0?1:-1,N.push(u.x,u.y,u.z),E.push(V0/_),E.push(1-$0/w),m+=1}}for(let $0=0;$0<w;$0++)for(let E0=0;E0<_;E0++){let V0=W+E0+d*$0,T0=W+E0+d*($0+1),n=W+(E0+1)+d*($0+1),X0=W+(E0+1)+d*$0;X.push(V0,T0,X0),X.push(T0,n,X0),e+=6}Y.addGroup(O,e,y),O+=e,W+=m}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new o(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function E6(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(K&&(K.isColor||K.isMatrix3||K.isMatrix4||K.isVector2||K.isVector3||K.isVector4||K.isTexture||K.isQuaternion))if(K.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function h8(J){let Q={};for(let $=0;$<J.length;$++){let Z=E6(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function IY(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function z$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return U8.workingColorSpace}var hK={clone:E6,merge:h8},LY=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,CY=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class H9 extends q6{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=LY,this.fragmentShader=CY,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=E6(J.uniforms),this.uniformsGroups=IY(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let U=this.uniforms[Z].value;if(U&&U.isTexture)Q.uniforms[Z]={type:"t",value:U.toJSON(J).uuid};else if(U&&U.isColor)Q.uniforms[Z]={type:"c",value:U.getHex()};else if(U&&U.isVector2)Q.uniforms[Z]={type:"v2",value:U.toArray()};else if(U&&U.isVector3)Q.uniforms[Z]={type:"v3",value:U.toArray()};else if(U&&U.isVector4)Q.uniforms[Z]={type:"v4",value:U.toArray()};else if(U&&U.isMatrix3)Q.uniforms[Z]={type:"m3",value:U.toArray()};else if(U&&U.isMatrix4)Q.uniforms[Z]={type:"m4",value:U.toArray()};else Q.uniforms[Z]={value:U}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}}class yJ extends _8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new O8,this.projectionMatrix=new O8,this.projectionMatrixInverse=new O8,this.coordinateSystem=2000}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var x9=new P,BZ=new R0,_Z=new R0;class S8 extends yJ{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=J6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(H7*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return J6*2*Math.atan(Math.tan(H7*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){x9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(x9.x,x9.y).multiplyScalar(-J/x9.z),x9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(x9.x,x9.y).multiplyScalar(-J/x9.z)}getViewSize(J,Q){return this.getViewBounds(J,BZ,_Z),Q.subVectors(_Z,BZ)}setViewOffset(J,Q,$,Z,K,U){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(H7*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,U=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:q}=U;K+=U.offsetX*Z/X,Q-=U.offsetY*$/q,Z*=U.width/X,$*=U.height/q}let Y=this.filmOffset;if(Y!==0)K+=J*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var f6=-90,x6=1;class B$ extends _8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new S8(f6,x6,J,Q);Z.layers=this.layers,this.add(Z);let K=new S8(f6,x6,J,Q);K.layers=this.layers,this.add(K);let U=new S8(f6,x6,J,Q);U.layers=this.layers,this.add(U);let Y=new S8(f6,x6,J,Q);Y.layers=this.layers,this.add(Y);let X=new S8(f6,x6,J,Q);X.layers=this.layers,this.add(X);let q=new S8(f6,x6,J,Q);q.layers=this.layers,this.add(q)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,U,Y,X]=Q;for(let q of Q)this.remove(q);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),U.up.set(0,0,1),U.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),U.up.set(0,0,-1),U.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let q of Q)this.add(q),q.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,U,Y,X,q,N]=this.children,E=J.getRenderTarget(),W=J.getActiveCubeFace(),O=J.getActiveMipmapLevel(),H=J.xr.enabled;J.xr.enabled=!1;let F=$.texture.generateMipmaps;$.texture.generateMipmaps=!1,J.setRenderTarget($,0,Z),J.render(Q,K),J.setRenderTarget($,1,Z),J.render(Q,U),J.setRenderTarget($,2,Z),J.render(Q,Y),J.setRenderTarget($,3,Z),J.render(Q,X),J.setRenderTarget($,4,Z),J.render(Q,q),$.texture.generateMipmaps=F,J.setRenderTarget($,5,Z),J.render(Q,N),J.setRenderTarget(E,W,O),J.xr.enabled=H,$.texture.needsPMREMUpdate=!0}}class vJ extends x8{constructor(J,Q,$,Z,K,U,Y,X,q,N){J=J!==void 0?J:[],Q=Q!==void 0?Q:301;super(J,Q,$,Z,K,U,Y,X,q,N);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class _$ extends C9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new vJ(Z,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Q.generateMipmaps!==void 0?Q.generateMipmaps:!1,this.texture.minFilter=Q.minFilter!==void 0?Q.minFilter:1006}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new o(5,5,5),K=new H9({name:"CubemapFromEquirect",uniforms:E6($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:1,blending:0});K.uniforms.tEquirect.value=Q;let U=new j(Z,K),Y=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new B$(1,10,this).update(J,U),Q.minFilter=Y,U.geometry.dispose(),U.material.dispose(),this}clear(J,Q,$,Z){let K=J.getRenderTarget();for(let U=0;U<6;U++)J.setRenderTarget(this,U),J.clear(Q,$,Z);J.setRenderTarget(K)}}class j7{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new Q8(J),this.density=Q}clone(){return new j7(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class o6 extends _8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new X9,this.environmentIntensity=1,this.environmentRotation=new X9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var zQ=new P,PY=new P,wY=new i0;class Y9{constructor(J=new P(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=zQ.subVectors($,Q).cross(PY.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let $=J.delta(zQ),Z=this.normal.dot($);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/Z;if(K<0||K>1)return null;return Q.copy(J.start).addScaledVector($,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||wY.getNormalMatrix(J),Z=this.coplanarPoint(zQ).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var e9=new T7,KJ=new P;class y7{constructor(J=new Y9,Q=new Y9,$=new Y9,Z=new Y9,K=new Y9,U=new Y9){this.planes=[J,Q,$,Z,K,U]}set(J,Q,$,Z,K,U){let Y=this.planes;return Y[0].copy(J),Y[1].copy(Q),Y[2].copy($),Y[3].copy(Z),Y[4].copy(K),Y[5].copy(U),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000){let $=this.planes,Z=J.elements,K=Z[0],U=Z[1],Y=Z[2],X=Z[3],q=Z[4],N=Z[5],E=Z[6],W=Z[7],O=Z[8],H=Z[9],F=Z[10],G=Z[11],D=Z[12],R=Z[13],I=Z[14],V=Z[15];if($[0].setComponents(X-K,W-q,G-O,V-D).normalize(),$[1].setComponents(X+K,W+q,G+O,V+D).normalize(),$[2].setComponents(X+U,W+N,G+H,V+R).normalize(),$[3].setComponents(X-U,W-N,G-H,V-R).normalize(),$[4].setComponents(X-Y,W-E,G-F,V-I).normalize(),Q===2000)$[5].setComponents(X+Y,W+E,G+F,V+I).normalize();else if(Q===2001)$[5].setComponents(Y,E,F,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();e9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();e9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(e9)}intersectsSprite(J){return e9.center.set(0,0,0),e9.radius=0.7071067811865476,e9.applyMatrix4(J.matrixWorld),this.intersectsSphere(e9)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(KJ.x=Z.normal.x>0?J.max.x:J.min.x,KJ.y=Z.normal.y>0?J.max.y:J.min.y,KJ.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(KJ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class c0 extends _8{constructor(){super();this.isGroup=!0,this.type="Group"}}class fJ extends x8{constructor(J,Q,$,Z,K,U,Y,X,q){super(J,Q,$,Z,K,U,Y,X,q);this.isCanvasTexture=!0,this.needsUpdate=!0}}class xJ extends x8{constructor(J,Q,$,Z,K,U,Y,X,q,N=1026){if(N!==1026&&N!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if($===void 0&&N===1026)$=1014;if($===void 0&&N===1027)$=1020;super(null,Z,K,U,Y,X,N,$,q);this.isDepthTexture=!0,this.image={width:J,height:Q},this.magFilter=Y!==void 0?Y:1003,this.minFilter=X!==void 0?X:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class J9{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,Z=this.getPoint(0),K=0;Q.push(0);for(let U=1;U<=J;U++)$=this.getPoint(U/J),K+=$.distanceTo(Z),Q.push(K),Z=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q){let $=this.getLengths(),Z=0,K=$.length,U;if(Q)U=Q;else U=J*$[K-1];let Y=0,X=K-1,q;while(Y<=X)if(Z=Math.floor(Y+(X-Y)/2),q=$[Z]-U,q<0)Y=Z+1;else if(q>0)X=Z-1;else{X=Z;break}if(Z=X,$[Z]===U)return Z/(K-1);let N=$[Z],W=$[Z+1]-N,O=(U-N)/W;return(Z+O)/(K-1)}getTangent(J,Q){let Z=J-0.0001,K=J+0.0001;if(Z<0)Z=0;if(K>1)K=1;let U=this.getPoint(Z),Y=this.getPoint(K),X=Q||(U.isVector2?new R0:new P);return X.copy(Y).sub(U).normalize(),X}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q){let $=new P,Z=[],K=[],U=[],Y=new P,X=new O8;for(let O=0;O<=J;O++){let H=O/J;Z[O]=this.getTangentAt(H,new P)}K[0]=new P,U[0]=new P;let q=Number.MAX_VALUE,N=Math.abs(Z[0].x),E=Math.abs(Z[0].y),W=Math.abs(Z[0].z);if(N<=q)q=N,$.set(1,0,0);if(E<=q)q=E,$.set(0,1,0);if(W<=q)$.set(0,0,1);Y.crossVectors(Z[0],$).normalize(),K[0].crossVectors(Z[0],Y),U[0].crossVectors(Z[0],K[0]);for(let O=1;O<=J;O++){if(K[O]=K[O-1].clone(),U[O]=U[O-1].clone(),Y.crossVectors(Z[O-1],Z[O]),Y.length()>Number.EPSILON){Y.normalize();let H=Math.acos(o0(Z[O-1].dot(Z[O]),-1,1));K[O].applyMatrix4(X.makeRotationAxis(Y,H))}U[O].crossVectors(Z[O],K[O])}if(Q===!0){let O=Math.acos(o0(K[0].dot(K[J]),-1,1));if(O/=J,Z[0].dot(Y.crossVectors(K[0],K[J]))>0)O=-O;for(let H=1;H<=J;H++)K[H].applyMatrix4(X.makeRotationAxis(Z[H],O*H)),U[H].crossVectors(Z[H],K[H])}return{tangents:Z,normals:K,binormals:U}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class v7 extends J9{constructor(J=0,Q=0,$=1,Z=1,K=0,U=Math.PI*2,Y=!1,X=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=Z,this.aStartAngle=K,this.aEndAngle=U,this.aClockwise=Y,this.aRotation=X}getPoint(J,Q=new R0){let $=Q,Z=Math.PI*2,K=this.aEndAngle-this.aStartAngle,U=Math.abs(K)<Number.EPSILON;while(K<0)K+=Z;while(K>Z)K-=Z;if(K<Number.EPSILON)if(U)K=0;else K=Z;if(this.aClockwise===!0&&!U)if(K===Z)K=-Z;else K=K-Z;let Y=this.aStartAngle+J*K,X=this.aX+this.xRadius*Math.cos(Y),q=this.aY+this.yRadius*Math.sin(Y);if(this.aRotation!==0){let N=Math.cos(this.aRotation),E=Math.sin(this.aRotation),W=X-this.aX,O=q-this.aY;X=W*N-O*E+this.aX,q=W*E+O*N+this.aY}return $.set(X,q)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class I$ extends v7{constructor(J,Q,$,Z,K,U){super(J,Q,$,$,Z,K,U);this.isArcCurve=!0,this.type="ArcCurve"}}function L$(){let J=0,Q=0,$=0,Z=0;function K(U,Y,X,q){J=U,Q=X,$=-3*U+3*Y-2*X-q,Z=2*U-2*Y+X+q}return{initCatmullRom:function(U,Y,X,q,N){K(Y,X,N*(X-U),N*(q-Y))},initNonuniformCatmullRom:function(U,Y,X,q,N,E,W){let O=(Y-U)/N-(X-U)/(N+E)+(X-Y)/E,H=(X-Y)/E-(q-Y)/(E+W)+(q-X)/W;O*=E,H*=E,K(Y,X,O,H)},calc:function(U){let Y=U*U,X=Y*U;return J+Q*U+$*Y+Z*X}}}var UJ=new P,BQ=new L$,_Q=new L$,IQ=new L$;class d9 extends J9{constructor(J=[],Q=!1,$="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=Z}getPoint(J,Q=new P){let $=Q,Z=this.points,K=Z.length,U=(K-(this.closed?0:1))*J,Y=Math.floor(U),X=U-Y;if(this.closed)Y+=Y>0?0:(Math.floor(Math.abs(Y)/K)+1)*K;else if(X===0&&Y===K-1)Y=K-2,X=1;let q,N;if(this.closed||Y>0)q=Z[(Y-1)%K];else UJ.subVectors(Z[0],Z[1]).add(Z[0]),q=UJ;let E=Z[Y%K],W=Z[(Y+1)%K];if(this.closed||Y+2<K)N=Z[(Y+2)%K];else UJ.subVectors(Z[K-1],Z[K-2]).add(Z[K-1]),N=UJ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let O=this.curveType==="chordal"?0.5:0.25,H=Math.pow(q.distanceToSquared(E),O),F=Math.pow(E.distanceToSquared(W),O),G=Math.pow(W.distanceToSquared(N),O);if(F<0.0001)F=1;if(H<0.0001)H=F;if(G<0.0001)G=F;BQ.initNonuniformCatmullRom(q.x,E.x,W.x,N.x,H,F,G),_Q.initNonuniformCatmullRom(q.y,E.y,W.y,N.y,H,F,G),IQ.initNonuniformCatmullRom(q.z,E.z,W.z,N.z,H,F,G)}else if(this.curveType==="catmullrom")BQ.initCatmullRom(q.x,E.x,W.x,N.x,this.tension),_Q.initCatmullRom(q.y,E.y,W.y,N.y,this.tension),IQ.initCatmullRom(q.z,E.z,W.z,N.z,this.tension);return $.set(BQ.calc(X),_Q.calc(X),IQ.calc(X)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new P().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function IZ(J,Q,$,Z,K){let U=(Z-Q)*0.5,Y=(K-$)*0.5,X=J*J,q=J*X;return(2*$-2*Z+U+Y)*q+(-3*$+3*Z-2*U-Y)*X+U*J+$}function AY(J,Q){let $=1-J;return $*$*Q}function TY(J,Q){return 2*(1-J)*J*Q}function SY(J,Q){return J*J*Q}function F7(J,Q,$,Z){return AY(J,Q)+TY(J,$)+SY(J,Z)}function jY(J,Q){let $=1-J;return $*$*$*Q}function yY(J,Q){let $=1-J;return 3*$*$*J*Q}function vY(J,Q){return 3*(1-J)*J*J*Q}function fY(J,Q){return J*J*J*Q}function R7(J,Q,$,Z,K){return jY(J,Q)+yY(J,$)+vY(J,Z)+fY(J,K)}class bJ extends J9{constructor(J=new R0,Q=new R0,$=new R0,Z=new R0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new R0){let $=Q,Z=this.v0,K=this.v1,U=this.v2,Y=this.v3;return $.set(R7(J,Z.x,K.x,U.x,Y.x),R7(J,Z.y,K.y,U.y,Y.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class C$ extends J9{constructor(J=new P,Q=new P,$=new P,Z=new P){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new P){let $=Q,Z=this.v0,K=this.v1,U=this.v2,Y=this.v3;return $.set(R7(J,Z.x,K.x,U.x,Y.x),R7(J,Z.y,K.y,U.y,Y.y),R7(J,Z.z,K.z,U.z,Y.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class hJ extends J9{constructor(J=new R0,Q=new R0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new R0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new R0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class P$ extends J9{constructor(J=new P,Q=new P){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new P){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new P){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class gJ extends J9{constructor(J=new R0,Q=new R0,$=new R0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new R0){let $=Q,Z=this.v0,K=this.v1,U=this.v2;return $.set(F7(J,Z.x,K.x,U.x),F7(J,Z.y,K.y,U.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class pJ extends J9{constructor(J=new P,Q=new P,$=new P){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new P){let $=Q,Z=this.v0,K=this.v1,U=this.v2;return $.set(F7(J,Z.x,K.x,U.x),F7(J,Z.y,K.y,U.y),F7(J,Z.z,K.z,U.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class mJ extends J9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new R0){let $=Q,Z=this.points,K=(Z.length-1)*J,U=Math.floor(K),Y=K-U,X=Z[U===0?U:U-1],q=Z[U],N=Z[U>Z.length-2?Z.length-1:U+1],E=Z[U>Z.length-3?Z.length-1:U+2];return $.set(IZ(Y,X.x,q.x,N.x,E.x),IZ(Y,X.y,q.y,N.y,E.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new R0().fromArray(Z))}return this}}var qJ=Object.freeze({__proto__:null,ArcCurve:I$,CatmullRomCurve3:d9,CubicBezierCurve:bJ,CubicBezierCurve3:C$,EllipseCurve:v7,LineCurve:hJ,LineCurve3:P$,QuadraticBezierCurve:gJ,QuadraticBezierCurve3:pJ,SplineCurve:mJ});class w$ extends J9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qJ[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),Z=this.getCurveLengths(),K=0;while(K<Z.length){if(Z[K]>=$){let U=Z[K]-$,Y=this.curves[K],X=Y.getLength(),q=X===0?0:1-U/X;return Y.getPointAt(q,Q)}K++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,Z=this.curves.length;$<Z;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let Z=0,K=this.curves;Z<K.length;Z++){let U=K[Z],Y=U.isEllipseCurve?J*2:U.isLineCurve||U.isLineCurve3?1:U.isSplineCurve?J*U.points.length:J,X=U.getPoints(Y);for(let q=0;q<X.length;q++){let N=X[q];if($&&$.equals(N))continue;Q.push(N),$=N}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(new qJ[Z.type]().fromJSON(Z))}return this}}class Q6 extends w${constructor(J){super();if(this.type="Path",this.currentPoint=new R0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new hJ(this.currentPoint.clone(),new R0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,Z){let K=new gJ(this.currentPoint.clone(),new R0(J,Q),new R0($,Z));return this.curves.push(K),this.currentPoint.set($,Z),this}bezierCurveTo(J,Q,$,Z,K,U){let Y=new bJ(this.currentPoint.clone(),new R0(J,Q),new R0($,Z),new R0(K,U));return this.curves.push(Y),this.currentPoint.set(K,U),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new mJ(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,Z,K,U){let Y=this.currentPoint.x,X=this.currentPoint.y;return this.absarc(J+Y,Q+X,$,Z,K,U),this}absarc(J,Q,$,Z,K,U){return this.absellipse(J,Q,$,$,Z,K,U),this}ellipse(J,Q,$,Z,K,U,Y,X){let q=this.currentPoint.x,N=this.currentPoint.y;return this.absellipse(J+q,Q+N,$,Z,K,U,Y,X),this}absellipse(J,Q,$,Z,K,U,Y,X){let q=new v7(J,Q,$,Z,K,U,Y,X);if(this.curves.length>0){let E=q.getPoint(0);if(!E.equals(this.currentPoint))this.lineTo(E.x,E.y)}this.curves.push(q);let N=q.getPoint(1);return this.currentPoint.copy(N),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class W6 extends L8{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let K=[],U=[],Y=[],X=[],q=new P,N=new R0;U.push(0,0,0),Y.push(0,0,1),X.push(0.5,0.5);for(let E=0,W=3;E<=Q;E++,W+=3){let O=$+E/Q*Z;q.x=J*Math.cos(O),q.y=J*Math.sin(O),U.push(q.x,q.y,q.z),Y.push(0,0,1),N.x=(U[W]/J+1)/2,N.y=(U[W+1]/J+1)/2,X.push(N.x,N.y)}for(let E=1;E<=Q;E++)K.push(E,E+1,0);this.setIndex(K),this.setAttribute("position",new Z8(U,3)),this.setAttribute("normal",new Z8(Y,3)),this.setAttribute("uv",new Z8(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new W6(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class r0 extends L8{constructor(J=1,Q=1,$=1,Z=32,K=1,U=!1,Y=0,X=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:K,openEnded:U,thetaStart:Y,thetaLength:X};let q=this;Z=Math.floor(Z),K=Math.floor(K);let N=[],E=[],W=[],O=[],H=0,F=[],G=$/2,D=0;if(R(),U===!1){if(J>0)I(!0);if(Q>0)I(!1)}this.setIndex(N),this.setAttribute("position",new Z8(E,3)),this.setAttribute("normal",new Z8(W,3)),this.setAttribute("uv",new Z8(O,2));function R(){let V=new P,L=new P,S=0,_=(Q-J)/$;for(let w=0;w<=K;w++){let y=[],z=w/K,M=z*(Q-J)+J;for(let A=0;A<=Z;A++){let f=A/Z,b=f*X+Y,d=Math.sin(b),i=Math.cos(b);L.x=M*d,L.y=-z*$+G,L.z=M*i,E.push(L.x,L.y,L.z),V.set(d,_,i).normalize(),W.push(V.x,V.y,V.z),O.push(f,1-z),y.push(H++)}F.push(y)}for(let w=0;w<Z;w++)for(let y=0;y<K;y++){let z=F[y][w],M=F[y+1][w],A=F[y+1][w+1],f=F[y][w+1];if(J>0||y!==0)N.push(z,M,f),S+=3;if(Q>0||y!==K-1)N.push(M,A,f),S+=3}q.addGroup(D,S,0),D+=S}function I(V){let L=H,S=new R0,_=new P,w=0,y=V===!0?J:Q,z=V===!0?1:-1;for(let A=1;A<=Z;A++)E.push(0,G*z,0),W.push(0,z,0),O.push(0.5,0.5),H++;let M=H;for(let A=0;A<=Z;A++){let b=A/Z*X+Y,d=Math.cos(b),i=Math.sin(b);_.x=y*i,_.y=G*z,_.z=y*d,E.push(_.x,_.y,_.z),W.push(0,z,0),S.x=d*0.5+0.5,S.y=i*0.5*z+0.5,O.push(S.x,S.y),H++}for(let A=0;A<Z;A++){let f=L+A,b=M+A;if(V===!0)N.push(b,b+1,f);else N.push(b+1,b,f);w+=3}q.addGroup(D,w,V===!0?1:2),D+=w}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new r0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class z8 extends Q6{constructor(J){super(J);this.uuid=Y6(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,Z=this.holes.length;$<Z;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let Z=this.holes[Q];J.holes.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(new Q6().fromJSON(Z))}return this}}var xY={triangulate:function(J,Q,$=2){let Z=Q&&Q.length,K=Z?Q[0]*$:J.length,U=gK(J,0,K,$,!0),Y=[];if(!U||U.next===U.prev)return Y;let X,q,N,E,W,O,H;if(Z)U=mY(J,Q,U,$);if(J.length>80*$){X=N=J[0],q=E=J[1];for(let F=$;F<K;F+=$){if(W=J[F],O=J[F+1],W<X)X=W;if(O<q)q=O;if(W>N)N=W;if(O>E)E=O}H=Math.max(N-X,E-q),H=H!==0?32767/H:0}return V7(U,Y,$,X,q,H,0),Y}};function gK(J,Q,$,Z,K){let U,Y;if(K===tY(J,Q,$,Z)>0)for(U=Q;U<$;U+=Z)Y=LZ(U,J[U],J[U+1],Y);else for(U=$-Z;U>=Q;U-=Z)Y=LZ(U,J[U],J[U+1],Y);if(Y&&dJ(Y,Y.next))k7(Y),Y=Y.next;return Y}function $6(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,Z;do if(Z=!1,!$.steiner&&(dJ($,$.next)||M8($.prev,$,$.next)===0)){if(k7($),$=Q=$.prev,$===$.next)break;Z=!0}else $=$.next;while(Z||$!==Q);return Q}function V7(J,Q,$,Z,K,U,Y){if(!J)return;if(!Y&&U)sY(J,Z,K,U);let X=J,q,N;while(J.prev!==J.next){if(q=J.prev,N=J.next,U?hY(J,Z,K,U):bY(J)){Q.push(q.i/$|0),Q.push(J.i/$|0),Q.push(N.i/$|0),k7(J),J=N.next,X=N.next;continue}if(J=N,J===X){if(!Y)V7($6(J),Q,$,Z,K,U,1);else if(Y===1)J=gY($6(J),Q,$),V7(J,Q,$,Z,K,U,2);else if(Y===2)pY(J,Q,$,Z,K,U);break}}}function bY(J){let Q=J.prev,$=J,Z=J.next;if(M8(Q,$,Z)>=0)return!1;let K=Q.x,U=$.x,Y=Z.x,X=Q.y,q=$.y,N=Z.y,E=K<U?K<Y?K:Y:U<Y?U:Y,W=X<q?X<N?X:N:q<N?q:N,O=K>U?K>Y?K:Y:U>Y?U:Y,H=X>q?X>N?X:N:q>N?q:N,F=Z.next;while(F!==Q){if(F.x>=E&&F.x<=O&&F.y>=W&&F.y<=H&&h6(K,X,U,q,Y,N,F.x,F.y)&&M8(F.prev,F,F.next)>=0)return!1;F=F.next}return!0}function hY(J,Q,$,Z){let K=J.prev,U=J,Y=J.next;if(M8(K,U,Y)>=0)return!1;let X=K.x,q=U.x,N=Y.x,E=K.y,W=U.y,O=Y.y,H=X<q?X<N?X:N:q<N?q:N,F=E<W?E<O?E:O:W<O?W:O,G=X>q?X>N?X:N:q>N?q:N,D=E>W?E>O?E:O:W>O?W:O,R=PQ(H,F,Q,$,Z),I=PQ(G,D,Q,$,Z),V=J.prevZ,L=J.nextZ;while(V&&V.z>=R&&L&&L.z<=I){if(V.x>=H&&V.x<=G&&V.y>=F&&V.y<=D&&V!==K&&V!==Y&&h6(X,E,q,W,N,O,V.x,V.y)&&M8(V.prev,V,V.next)>=0)return!1;if(V=V.prevZ,L.x>=H&&L.x<=G&&L.y>=F&&L.y<=D&&L!==K&&L!==Y&&h6(X,E,q,W,N,O,L.x,L.y)&&M8(L.prev,L,L.next)>=0)return!1;L=L.nextZ}while(V&&V.z>=R){if(V.x>=H&&V.x<=G&&V.y>=F&&V.y<=D&&V!==K&&V!==Y&&h6(X,E,q,W,N,O,V.x,V.y)&&M8(V.prev,V,V.next)>=0)return!1;V=V.prevZ}while(L&&L.z<=I){if(L.x>=H&&L.x<=G&&L.y>=F&&L.y<=D&&L!==K&&L!==Y&&h6(X,E,q,W,N,O,L.x,L.y)&&M8(L.prev,L,L.next)>=0)return!1;L=L.nextZ}return!0}function gY(J,Q,$){let Z=J;do{let K=Z.prev,U=Z.next.next;if(!dJ(K,U)&&pK(K,Z,Z.next,U)&&M7(K,U)&&M7(U,K))Q.push(K.i/$|0),Q.push(Z.i/$|0),Q.push(U.i/$|0),k7(Z),k7(Z.next),Z=J=U;Z=Z.next}while(Z!==J);return $6(Z)}function pY(J,Q,$,Z,K,U){let Y=J;do{let X=Y.next.next;while(X!==Y.prev){if(Y.i!==X.i&&oY(Y,X)){let q=mK(Y,X);Y=$6(Y,Y.next),q=$6(q,q.next),V7(Y,Q,$,Z,K,U,0),V7(q,Q,$,Z,K,U,0);return}X=X.next}Y=Y.next}while(Y!==J)}function mY(J,Q,$,Z){let K=[],U,Y,X,q,N;for(U=0,Y=Q.length;U<Y;U++){if(X=Q[U]*Z,q=U<Y-1?Q[U+1]*Z:J.length,N=gK(J,X,q,Z,!1),N===N.next)N.steiner=!0;K.push(iY(N))}K.sort(dY);for(U=0;U<K.length;U++)$=uY(K[U],$);return $}function dY(J,Q){return J.x-Q.x}function uY(J,Q){let $=lY(J,Q);if(!$)return Q;let Z=mK($,J);return $6(Z,Z.next),$6($,$.next)}function lY(J,Q){let $=Q,Z=-1/0,K,U=J.x,Y=J.y;do{if(Y<=$.y&&Y>=$.next.y&&$.next.y!==$.y){let O=$.x+(Y-$.y)*($.next.x-$.x)/($.next.y-$.y);if(O<=U&&O>Z){if(Z=O,K=$.x<$.next.x?$:$.next,O===U)return K}}$=$.next}while($!==Q);if(!K)return null;let X=K,q=K.x,N=K.y,E=1/0,W;$=K;do{if(U>=$.x&&$.x>=q&&U!==$.x&&h6(Y<N?U:Z,Y,q,N,Y<N?Z:U,Y,$.x,$.y)){if(W=Math.abs(Y-$.y)/(U-$.x),M7($,J)&&(W<E||W===E&&($.x>K.x||$.x===K.x&&cY(K,$))))K=$,E=W}$=$.next}while($!==X);return K}function cY(J,Q){return M8(J.prev,J,Q.prev)<0&&M8(Q.next,J,J.next)<0}function sY(J,Q,$,Z){let K=J;do{if(K.z===0)K.z=PQ(K.x,K.y,Q,$,Z);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==J);K.prevZ.nextZ=null,K.prevZ=null,nY(K)}function nY(J){let Q,$,Z,K,U,Y,X,q,N=1;do{$=J,J=null,U=null,Y=0;while($){Y++,Z=$,X=0;for(Q=0;Q<N;Q++)if(X++,Z=Z.nextZ,!Z)break;q=N;while(X>0||q>0&&Z){if(X!==0&&(q===0||!Z||$.z<=Z.z))K=$,$=$.nextZ,X--;else K=Z,Z=Z.nextZ,q--;if(U)U.nextZ=K;else J=K;K.prevZ=U,U=K}$=Z}U.nextZ=null,N*=2}while(Y>1);return J}function PQ(J,Q,$,Z,K){return J=(J-$)*K|0,Q=(Q-Z)*K|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function iY(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function h6(J,Q,$,Z,K,U,Y,X){return(K-Y)*(Q-X)>=(J-Y)*(U-X)&&(J-Y)*(Z-X)>=($-Y)*(Q-X)&&($-Y)*(U-X)>=(K-Y)*(Z-X)}function oY(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!aY(J,Q)&&(M7(J,Q)&&M7(Q,J)&&rY(J,Q)&&(M8(J.prev,J,Q.prev)||M8(J,Q.prev,Q))||dJ(J,Q)&&M8(J.prev,J,J.next)>0&&M8(Q.prev,Q,Q.next)>0)}function M8(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function dJ(J,Q){return J.x===Q.x&&J.y===Q.y}function pK(J,Q,$,Z){let K=XJ(M8(J,Q,$)),U=XJ(M8(J,Q,Z)),Y=XJ(M8($,Z,J)),X=XJ(M8($,Z,Q));if(K!==U&&Y!==X)return!0;if(K===0&&YJ(J,$,Q))return!0;if(U===0&&YJ(J,Z,Q))return!0;if(Y===0&&YJ($,J,Z))return!0;if(X===0&&YJ($,Q,Z))return!0;return!1}function YJ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function XJ(J){return J>0?1:J<0?-1:0}function aY(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&pK($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function M7(J,Q){return M8(J.prev,J,J.next)<0?M8(J,Q,J.next)>=0&&M8(J,J.prev,Q)>=0:M8(J,Q,J.prev)<0||M8(J,J.next,Q)<0}function rY(J,Q){let $=J,Z=!1,K=(J.x+Q.x)/2,U=(J.y+Q.y)/2;do{if($.y>U!==$.next.y>U&&$.next.y!==$.y&&K<($.next.x-$.x)*(U-$.y)/($.next.y-$.y)+$.x)Z=!Z;$=$.next}while($!==J);return Z}function mK(J,Q){let $=new wQ(J.i,J.x,J.y),Z=new wQ(Q.i,Q.x,Q.y),K=J.next,U=Q.prev;return J.next=Q,Q.prev=J,$.next=K,K.prev=$,Z.next=$,$.prev=Z,U.next=Z,Z.prev=U,Z}function LZ(J,Q,$,Z){let K=new wQ(J,Q,$);if(!Z)K.prev=K,K.next=K;else K.next=Z.next,K.prev=Z,Z.next.prev=K,Z.next=K;return K}function k7(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function wQ(J,Q,$){this.i=J,this.x=Q,this.y=$,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function tY(J,Q,$,Z){let K=0;for(let U=Q,Y=$-Z;U<$;U+=Z)K+=(J[Y]-J[U])*(J[U+1]+J[Y+1]),Y=U;return K}class _9{static area(J){let Q=J.length,$=0;for(let Z=Q-1,K=0;K<Q;Z=K++)$+=J[Z].x*J[K].y-J[K].x*J[Z].y;return $*0.5}static isClockWise(J){return _9.area(J)<0}static triangulateShape(J,Q){let $=[],Z=[],K=[];CZ(J),PZ($,J);let U=J.length;Q.forEach(CZ);for(let X=0;X<Q.length;X++)Z.push(U),U+=Q[X].length,PZ($,Q[X]);let Y=xY.triangulate($,Z);for(let X=0;X<Y.length;X+=3)K.push(Y.slice(X,X+3));return K}}function CZ(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function PZ(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class Q9 extends L8{constructor(J=new z8([new R0(0.5,0.5),new R0(-0.5,0.5),new R0(-0.5,-0.5),new R0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,Z=[],K=[];for(let Y=0,X=J.length;Y<X;Y++){let q=J[Y];U(q)}this.setAttribute("position",new Z8(Z,3)),this.setAttribute("uv",new Z8(K,2)),this.computeVertexNormals();function U(Y){let X=[],q=Q.curveSegments!==void 0?Q.curveSegments:12,N=Q.steps!==void 0?Q.steps:1,E=Q.depth!==void 0?Q.depth:1,W=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,O=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,H=Q.bevelSize!==void 0?Q.bevelSize:O-0.1,F=Q.bevelOffset!==void 0?Q.bevelOffset:0,G=Q.bevelSegments!==void 0?Q.bevelSegments:3,D=Q.extrudePath,R=Q.UVGenerator!==void 0?Q.UVGenerator:eY,I,V=!1,L,S,_,w;if(D)I=D.getSpacedPoints(N),V=!0,W=!1,L=D.computeFrenetFrames(N,!1),S=new P,_=new P,w=new P;if(!W)G=0,O=0,H=0,F=0;let y=Y.extractPoints(q),z=y.shape,M=y.holes;if(!_9.isClockWise(z)){z=z.reverse();for(let a=0,q0=M.length;a<q0;a++){let C=M[a];if(_9.isClockWise(C))M[a]=C.reverse()}}let f=_9.triangulateShape(z,M),b=z;for(let a=0,q0=M.length;a<q0;a++){let C=M[a];z=z.concat(C)}function d(a,q0,C){if(!q0)console.error("THREE.ExtrudeGeometry: vec does not exist");return a.clone().addScaledVector(q0,C)}let i=z.length,m=f.length;function e(a,q0,C){let B0,Z0,l,p=a.x-q0.x,C0=a.y-q0.y,J0=C.x-a.x,M0=C.y-a.y,T=p*p+C0*C0,k=p*M0-C0*J0;if(Math.abs(k)>Number.EPSILON){let g=Math.sqrt(T),K0=Math.sqrt(J0*J0+M0*M0),Y0=q0.x-C0/g,r=q0.y+p/g,b0=C.x-M0/K0,z0=C.y+J0/K0,w0=((b0-Y0)*M0-(z0-r)*J0)/(p*M0-C0*J0);B0=Y0+p*w0-a.x,Z0=r+C0*w0-a.y;let m0=B0*B0+Z0*Z0;if(m0<=2)return new R0(B0,Z0);else l=Math.sqrt(m0/2)}else{let g=!1;if(p>Number.EPSILON){if(J0>Number.EPSILON)g=!0}else if(p<-Number.EPSILON){if(J0<-Number.EPSILON)g=!0}else if(Math.sign(C0)===Math.sign(M0))g=!0;if(g)B0=-C0,Z0=p,l=Math.sqrt(T);else B0=p,Z0=C0,l=Math.sqrt(T/2)}return new R0(B0/l,Z0/l)}let u=[];for(let a=0,q0=b.length,C=q0-1,B0=a+1;a<q0;a++,C++,B0++){if(C===q0)C=0;if(B0===q0)B0=0;u[a]=e(b[a],b[C],b[B0])}let $0=[],E0,V0=u.concat();for(let a=0,q0=M.length;a<q0;a++){let C=M[a];E0=[];for(let B0=0,Z0=C.length,l=Z0-1,p=B0+1;B0<Z0;B0++,l++,p++){if(l===Z0)l=0;if(p===Z0)p=0;E0[B0]=e(C[B0],C[l],C[p])}$0.push(E0),V0=V0.concat(E0)}for(let a=0;a<G;a++){let q0=a/G,C=O*Math.cos(q0*Math.PI/2),B0=H*Math.sin(q0*Math.PI/2)+F;for(let Z0=0,l=b.length;Z0<l;Z0++){let p=d(b[Z0],u[Z0],B0);G0(p.x,p.y,-C)}for(let Z0=0,l=M.length;Z0<l;Z0++){let p=M[Z0];E0=$0[Z0];for(let C0=0,J0=p.length;C0<J0;C0++){let M0=d(p[C0],E0[C0],B0);G0(M0.x,M0.y,-C)}}}let T0=H+F;for(let a=0;a<i;a++){let q0=W?d(z[a],V0[a],T0):z[a];if(!V)G0(q0.x,q0.y,0);else _.copy(L.normals[0]).multiplyScalar(q0.x),S.copy(L.binormals[0]).multiplyScalar(q0.y),w.copy(I[0]).add(_).add(S),G0(w.x,w.y,w.z)}for(let a=1;a<=N;a++)for(let q0=0;q0<i;q0++){let C=W?d(z[q0],V0[q0],T0):z[q0];if(!V)G0(C.x,C.y,E/N*a);else _.copy(L.normals[a]).multiplyScalar(C.x),S.copy(L.binormals[a]).multiplyScalar(C.y),w.copy(I[a]).add(_).add(S),G0(w.x,w.y,w.z)}for(let a=G-1;a>=0;a--){let q0=a/G,C=O*Math.cos(q0*Math.PI/2),B0=H*Math.sin(q0*Math.PI/2)+F;for(let Z0=0,l=b.length;Z0<l;Z0++){let p=d(b[Z0],u[Z0],B0);G0(p.x,p.y,E+C)}for(let Z0=0,l=M.length;Z0<l;Z0++){let p=M[Z0];E0=$0[Z0];for(let C0=0,J0=p.length;C0<J0;C0++){let M0=d(p[C0],E0[C0],B0);if(!V)G0(M0.x,M0.y,E+C);else G0(M0.x,M0.y+I[N-1].y,I[N-1].x+C)}}}n(),X0();function n(){let a=Z.length/3;if(W){let q0=0,C=i*q0;for(let B0=0;B0<m;B0++){let Z0=f[B0];N0(Z0[2]+C,Z0[1]+C,Z0[0]+C)}q0=N+G*2,C=i*q0;for(let B0=0;B0<m;B0++){let Z0=f[B0];N0(Z0[0]+C,Z0[1]+C,Z0[2]+C)}}else{for(let q0=0;q0<m;q0++){let C=f[q0];N0(C[2],C[1],C[0])}for(let q0=0;q0<m;q0++){let C=f[q0];N0(C[0]+i*N,C[1]+i*N,C[2]+i*N)}}$.addGroup(a,Z.length/3-a,0)}function X0(){let a=Z.length/3,q0=0;k0(b,q0),q0+=b.length;for(let C=0,B0=M.length;C<B0;C++){let Z0=M[C];k0(Z0,q0),q0+=Z0.length}$.addGroup(a,Z.length/3-a,1)}function k0(a,q0){let C=a.length;while(--C>=0){let B0=C,Z0=C-1;if(Z0<0)Z0=a.length-1;for(let l=0,p=N+G*2;l<p;l++){let C0=i*l,J0=i*(l+1),M0=q0+B0+C0,T=q0+Z0+C0,k=q0+Z0+J0,g=q0+B0+J0;H0(M0,T,k,g)}}}function G0(a,q0,C){X.push(a),X.push(q0),X.push(C)}function N0(a,q0,C){x0(a),x0(q0),x0(C);let B0=Z.length/3,Z0=R.generateTopUV($,Z,B0-3,B0-2,B0-1);f0(Z0[0]),f0(Z0[1]),f0(Z0[2])}function H0(a,q0,C,B0){x0(a),x0(q0),x0(B0),x0(q0),x0(C),x0(B0);let Z0=Z.length/3,l=R.generateSideWallUV($,Z,Z0-6,Z0-3,Z0-2,Z0-1);f0(l[0]),f0(l[1]),f0(l[3]),f0(l[1]),f0(l[2]),f0(l[3])}function x0(a){Z.push(X[a*3+0]),Z.push(X[a*3+1]),Z.push(X[a*3+2])}function f0(a){K.push(a.x),K.push(a.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return JX(Q,$,J)}static fromJSON(J,Q){let $=[];for(let K=0,U=J.shapes.length;K<U;K++){let Y=Q[J.shapes[K]];$.push(Y)}let Z=J.options.extrudePath;if(Z!==void 0)J.options.extrudePath=new qJ[Z.type]().fromJSON(Z);return new Q9($,J.options)}}var eY={generateTopUV:function(J,Q,$,Z,K){let U=Q[$*3],Y=Q[$*3+1],X=Q[Z*3],q=Q[Z*3+1],N=Q[K*3],E=Q[K*3+1];return[new R0(U,Y),new R0(X,q),new R0(N,E)]},generateSideWallUV:function(J,Q,$,Z,K,U){let Y=Q[$*3],X=Q[$*3+1],q=Q[$*3+2],N=Q[Z*3],E=Q[Z*3+1],W=Q[Z*3+2],O=Q[K*3],H=Q[K*3+1],F=Q[K*3+2],G=Q[U*3],D=Q[U*3+1],R=Q[U*3+2];if(Math.abs(X-E)<Math.abs(Y-N))return[new R0(Y,1-q),new R0(N,1-W),new R0(O,1-F),new R0(G,1-R)];else return[new R0(X,1-q),new R0(E,1-W),new R0(H,1-F),new R0(D,1-R)]}};function JX(J,Q,$){if($.shapes=[],Array.isArray(J))for(let Z=0,K=J.length;Z<K;Z++){let U=J[Z];$.shapes.push(U.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class H8 extends L8{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,U=Q/2,Y=Math.floor($),X=Math.floor(Z),q=Y+1,N=X+1,E=J/Y,W=Q/X,O=[],H=[],F=[],G=[];for(let D=0;D<N;D++){let R=D*W-U;for(let I=0;I<q;I++){let V=I*E-K;H.push(V,-R,0),F.push(0,0,1),G.push(I/Y),G.push(1-D/X)}}for(let D=0;D<X;D++)for(let R=0;R<Y;R++){let I=R+q*D,V=R+q*(D+1),L=R+1+q*(D+1),S=R+1+q*D;O.push(I,V,S),O.push(V,L,S)}this.setIndex(O),this.setAttribute("position",new Z8(H,3)),this.setAttribute("normal",new Z8(F,3)),this.setAttribute("uv",new Z8(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new H8(J.width,J.height,J.widthSegments,J.heightSegments)}}class a8 extends L8{constructor(J=new z8([new R0(0,0.5),new R0(-0.5,-0.5),new R0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],Z=[],K=[],U=[],Y=0,X=0;if(Array.isArray(J)===!1)q(J);else for(let N=0;N<J.length;N++)q(J[N]),this.addGroup(Y,X,N),Y+=X,X=0;this.setIndex($),this.setAttribute("position",new Z8(Z,3)),this.setAttribute("normal",new Z8(K,3)),this.setAttribute("uv",new Z8(U,2));function q(N){let E=Z.length/3,W=N.extractPoints(Q),O=W.shape,H=W.holes;if(_9.isClockWise(O)===!1)O=O.reverse();for(let G=0,D=H.length;G<D;G++){let R=H[G];if(_9.isClockWise(R)===!0)H[G]=R.reverse()}let F=_9.triangulateShape(O,H);for(let G=0,D=H.length;G<D;G++){let R=H[G];O=O.concat(R)}for(let G=0,D=O.length;G<D;G++){let R=O[G];Z.push(R.x,R.y,0),K.push(0,0,1),U.push(R.x,R.y)}for(let G=0,D=F.length;G<D;G++){let R=F[G],I=R[0]+E,V=R[1]+E,L=R[2]+E;$.push(I,V,L),X+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return QX(Q,J)}static fromJSON(J,Q){let $=[];for(let Z=0,K=J.shapes.length;Z<K;Z++){let U=Q[J.shapes[Z]];$.push(U)}return new a8($,J.curveSegments)}}function QX(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,Z=J.length;$<Z;$++){let K=J[$];Q.shapes.push(K.uuid)}else Q.shapes.push(J.uuid);return Q}class f7 extends L8{constructor(J=1,Q=32,$=16,Z=0,K=Math.PI*2,U=0,Y=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:K,thetaStart:U,thetaLength:Y},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let X=Math.min(U+Y,Math.PI),q=0,N=[],E=new P,W=new P,O=[],H=[],F=[],G=[];for(let D=0;D<=$;D++){let R=[],I=D/$,V=0;if(D===0&&U===0)V=0.5/Q;else if(D===$&&X===Math.PI)V=-0.5/Q;for(let L=0;L<=Q;L++){let S=L/Q;E.x=-J*Math.cos(Z+S*K)*Math.sin(U+I*Y),E.y=J*Math.cos(U+I*Y),E.z=J*Math.sin(Z+S*K)*Math.sin(U+I*Y),H.push(E.x,E.y,E.z),W.copy(E).normalize(),F.push(W.x,W.y,W.z),G.push(S+V,1-I),R.push(q++)}N.push(R)}for(let D=0;D<$;D++)for(let R=0;R<Q;R++){let I=N[D][R+1],V=N[D][R],L=N[D+1][R],S=N[D+1][R+1];if(D!==0||U>0)O.push(I,V,S);if(D!==$-1||X<Math.PI)O.push(V,L,S)}this.setIndex(O),this.setAttribute("position",new Z8(H,3)),this.setAttribute("normal",new Z8(F,3)),this.setAttribute("uv",new Z8(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new f7(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class O6 extends L8{constructor(J=1,Q=0.4,$=12,Z=48,K=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:K},$=Math.floor($),Z=Math.floor(Z);let U=[],Y=[],X=[],q=[],N=new P,E=new P,W=new P;for(let O=0;O<=$;O++)for(let H=0;H<=Z;H++){let F=H/Z*K,G=O/$*Math.PI*2;E.x=(J+Q*Math.cos(G))*Math.cos(F),E.y=(J+Q*Math.cos(G))*Math.sin(F),E.z=Q*Math.sin(G),Y.push(E.x,E.y,E.z),N.x=J*Math.cos(F),N.y=J*Math.sin(F),W.subVectors(E,N).normalize(),X.push(W.x,W.y,W.z),q.push(H/Z),q.push(O/$)}for(let O=1;O<=$;O++)for(let H=1;H<=Z;H++){let F=(Z+1)*O+H-1,G=(Z+1)*(O-1)+H-1,D=(Z+1)*(O-1)+H,R=(Z+1)*O+H;U.push(F,G,R),U.push(G,D,R)}this.setIndex(U),this.setAttribute("position",new Z8(Y,3)),this.setAttribute("normal",new Z8(X,3)),this.setAttribute("uv",new Z8(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new O6(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class u9 extends L8{constructor(J=new pJ(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),Q=64,$=1,Z=8,K=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:Z,closed:K};let U=J.computeFrenetFrames(Q,K);this.tangents=U.tangents,this.normals=U.normals,this.binormals=U.binormals;let Y=new P,X=new P,q=new R0,N=new P,E=[],W=[],O=[],H=[];F(),this.setIndex(H),this.setAttribute("position",new Z8(E,3)),this.setAttribute("normal",new Z8(W,3)),this.setAttribute("uv",new Z8(O,2));function F(){for(let I=0;I<Q;I++)G(I);G(K===!1?Q:0),R(),D()}function G(I){N=J.getPointAt(I/Q,N);let V=U.normals[I],L=U.binormals[I];for(let S=0;S<=Z;S++){let _=S/Z*Math.PI*2,w=Math.sin(_),y=-Math.cos(_);X.x=y*V.x+w*L.x,X.y=y*V.y+w*L.y,X.z=y*V.z+w*L.z,X.normalize(),W.push(X.x,X.y,X.z),Y.x=N.x+$*X.x,Y.y=N.y+$*X.y,Y.z=N.z+$*X.z,E.push(Y.x,Y.y,Y.z)}}function D(){for(let I=1;I<=Q;I++)for(let V=1;V<=Z;V++){let L=(Z+1)*(I-1)+(V-1),S=(Z+1)*I+(V-1),_=(Z+1)*I+V,w=(Z+1)*(I-1)+V;H.push(L,S,w),H.push(S,_,w)}}function R(){for(let I=0;I<=Q;I++)for(let V=0;V<=Z;V++)q.x=I/Q,q.y=V/Z,O.push(q.x,q.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new u9(new qJ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class g0 extends q6{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Q8(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q8(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new X9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class A$ extends q6{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class T$ extends q6{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function NJ(J,Q,$){if(!J||!$&&J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function $X(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class a6{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let U;Q:{Z:if(!(J<Z)){for(let Y=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===Y)break;if(K=Z,Z=Q[++$],J<Z)break J}U=Q.length;break Q}if(!(J>=K)){let Y=Q[1];if(J<Y)$=2,K=Y;for(let X=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===X)break;if(Z=K,K=Q[--$-1],J>=K)break J}U=$,$=0;break Q}break $}while($<U){let Y=$+U>>>1;if(J<Q[Y])U=Y;else $=Y+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let U=0;U!==Z;++U)Q[U]=$[K+U];return Q}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class S$ extends a6{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,U=J+1,Y=Z[K],X=Z[U];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,Y=2*Q-$;break;case 2402:K=Z.length-2,Y=Q+Z[K]-Z[K+1];break;default:K=J,Y=$}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:U=J,X=2*$-Q;break;case 2402:U=1,X=$+Z[1]-Z[0];break;default:U=J-1,X=Q}let q=($-Q)*0.5,N=this.valueSize;this._weightPrev=q/(Q-Y),this._weightNext=q/(X-$),this._offsetPrev=K*N,this._offsetNext=U*N}interpolate_(J,Q,$,Z){let K=this.resultBuffer,U=this.sampleValues,Y=this.valueSize,X=J*Y,q=X-Y,N=this._offsetPrev,E=this._offsetNext,W=this._weightPrev,O=this._weightNext,H=($-Q)/(Z-Q),F=H*H,G=F*H,D=-W*G+2*W*F-W*H,R=(1+W)*G+(-1.5-2*W)*F+(-0.5+W)*H+1,I=(-1-O)*G+(1.5+O)*F+0.5*H,V=O*G-O*F;for(let L=0;L!==Y;++L)K[L]=D*U[N+L]+R*U[q+L]+I*U[X+L]+V*U[E+L];return K}}class j$ extends a6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,U=this.sampleValues,Y=this.valueSize,X=J*Y,q=X-Y,N=($-Q)/(Z-Q),E=1-N;for(let W=0;W!==Y;++W)K[W]=U[q+W]*E+U[X+W]*N;return K}}class y$ extends a6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class q9{constructor(J,Q,$,Z){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=NJ(Q,this.TimeBufferType),this.values=NJ($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:NJ(J.times,Array),values:NJ(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new y$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new j$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new S$(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return console.warn("THREE.KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,U=Z-1;while(K!==Z&&$[K]<J)++K;while(U!==-1&&$[U]>Q)--U;if(++U,K!==0||U!==Z){if(K>=U)U=Math.max(U,1),K=U-1;let Y=this.getValueSize();this.times=$.slice(K,U),this.values=this.values.slice(K*Y,U*Y)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let U=null;for(let Y=0;Y!==K;Y++){let X=$[Y];if(typeof X==="number"&&isNaN(X)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,Y,X),J=!1;break}if(U!==null&&U>X){console.error("THREE.KeyframeTrack: Out of order keys.",this,Y,X,U),J=!1;break}U=X}if(Z!==void 0){if($X(Z))for(let Y=0,X=Z.length;Y!==X;++Y){let q=Z[Y];if(isNaN(q)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,Y,q),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,U=1;for(let Y=1;Y<K;++Y){let X=!1,q=J[Y],N=J[Y+1];if(q!==N&&(Y!==1||q!==J[0]))if(!Z){let E=Y*$,W=E-$,O=E+$;for(let H=0;H!==$;++H){let F=Q[E+H];if(F!==Q[W+H]||F!==Q[O+H]){X=!0;break}}}else X=!0;if(X){if(Y!==U){J[U]=J[Y];let E=Y*$,W=U*$;for(let O=0;O!==$;++O)Q[W+O]=Q[E+O]}++U}}if(K>0){J[U]=J[K];for(let Y=K*$,X=U*$,q=0;q!==$;++q)Q[X+q]=Q[Y+q];++U}if(U!==J.length)this.times=J.slice(0,U),this.values=Q.slice(0,U*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);return Z.createInterpolant=this.createInterpolant,Z}}q9.prototype.TimeBufferType=Float32Array;q9.prototype.ValueBufferType=Float32Array;q9.prototype.DefaultInterpolation=2301;class H6 extends q9{constructor(J,Q,$){super(J,Q,$)}}H6.prototype.ValueTypeName="bool";H6.prototype.ValueBufferType=Array;H6.prototype.DefaultInterpolation=2300;H6.prototype.InterpolantFactoryMethodLinear=void 0;H6.prototype.InterpolantFactoryMethodSmooth=void 0;class v$ extends q9{}v$.prototype.ValueTypeName="color";class f$ extends q9{}f$.prototype.ValueTypeName="number";class x$ extends a6{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,U=this.sampleValues,Y=this.valueSize,X=($-Q)/(Z-Q),q=J*Y;for(let N=q+Y;q!==N;q+=4)N9.slerpFlat(K,0,U,q-Y,U,q,X);return K}}class uJ extends q9{InterpolantFactoryMethodLinear(J){return new x$(this.times,this.values,this.getValueSize(),J)}}uJ.prototype.ValueTypeName="quaternion";uJ.prototype.InterpolantFactoryMethodSmooth=void 0;class D6 extends q9{constructor(J,Q,$){super(J,Q,$)}}D6.prototype.ValueTypeName="string";D6.prototype.ValueBufferType=Array;D6.prototype.DefaultInterpolation=2300;D6.prototype.InterpolantFactoryMethodLinear=void 0;D6.prototype.InterpolantFactoryMethodSmooth=void 0;class b$ extends q9{}b$.prototype.ValueTypeName="vector";class h${constructor(J,Q,$){let Z=this,K=!1,U=0,Y=0,X=void 0,q=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this.itemStart=function(N){if(Y++,K===!1){if(Z.onStart!==void 0)Z.onStart(N,U,Y)}K=!0},this.itemEnd=function(N){if(U++,Z.onProgress!==void 0)Z.onProgress(N,U,Y);if(U===Y){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(N){if(Z.onError!==void 0)Z.onError(N)},this.resolveURL=function(N){if(X)return X(N);return N},this.setURLModifier=function(N){return X=N,this},this.addHandler=function(N,E){return q.push(N,E),this},this.removeHandler=function(N){let E=q.indexOf(N);if(E!==-1)q.splice(E,2);return this},this.getHandler=function(N){for(let E=0,W=q.length;E<W;E+=2){let O=q[E],H=q[E+1];if(O.global)O.lastIndex=0;if(O.test(N))return H}return null}}}var dK=new h$;class g${constructor(J){this.manager=J!==void 0?J:dK,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}g$.DEFAULT_MATERIAL_NAME="__DEFAULT";class r6 extends _8{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new Q8(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class t6 extends r6{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q8(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var LQ=new O8,wZ=new P,AZ=new P;class lJ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R0(512,512),this.map=null,this.mapPass=null,this.matrix=new O8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new y7,this._frameExtents=new R0(1,1),this._viewportCount=1,this._viewports=[new X8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,$=this.matrix;wZ.setFromMatrixPosition(J.matrixWorld),Q.position.copy(wZ),AZ.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(AZ),Q.updateMatrixWorld(),LQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(LQ),$.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),$.multiply(LQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class uK extends lJ{constructor(){super(new S8(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(J){let Q=this.camera,$=J6*2*J.angle*this.focus,Z=this.mapSize.width/this.mapSize.height,K=J.distance||Q.far;if($!==Q.fov||Z!==Q.aspect||K!==Q.far)Q.fov=$,Q.aspect=Z,Q.far=K,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class l9 extends r6{constructor(J,Q,$=0,Z=Math.PI/3,K=0,U=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_8.DEFAULT_UP),this.updateMatrix(),this.target=new _8,this.distance=$,this.angle=Z,this.penumbra=K,this.decay=U,this.map=null,this.shadow=new uK}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var TZ=new O8,O7=new P,CQ=new P;class lK extends lJ{constructor(){super(new S8(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new R0(4,2),this._viewportCount=6,this._viewports=[new X8(2,1,1,1),new X8(0,1,1,1),new X8(3,1,1,1),new X8(1,1,1,1),new X8(3,0,1,1),new X8(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(J,Q=0){let $=this.camera,Z=this.matrix,K=J.distance||$.far;if(K!==$.far)$.far=K,$.updateProjectionMatrix();O7.setFromMatrixPosition(J.matrixWorld),$.position.copy(O7),CQ.copy($.position),CQ.add(this._cubeDirections[Q]),$.up.copy(this._cubeUps[Q]),$.lookAt(CQ),$.updateMatrixWorld(),Z.makeTranslation(-O7.x,-O7.y,-O7.z),TZ.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(TZ)}}class P9 extends r6{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new lK}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class cJ extends yJ{constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,U=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=U,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,U){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,U=$+J,Y=Z+Q,X=Z-Q;if(this.view!==null&&this.view.enabled){let q=(this.right-this.left)/this.view.fullWidth/this.zoom,N=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=q*this.view.offsetX,U=K+q*this.view.width,Y-=N*this.view.offsetY,X=Y-N*this.view.height}this.projectionMatrix.makeOrthographic(K,U,Y,X,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class cK extends lJ{constructor(){super(new cJ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class c9 extends r6{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_8.DEFAULT_UP),this.updateMatrix(),this.target=new _8,this.shadow=new cK}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class p$ extends S8{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}var m$="\\[\\]\\.:\\/",ZX=new RegExp("["+m$+"]","g"),d$="[^"+m$+"]",KX="[^"+m$.replace("\\.","")+"]",UX=/((?:WC+[\/:])*)/.source.replace("WC",d$),YX=/(WCOD+)?/.source.replace("WCOD",KX),XX=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",d$),NX=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",d$),qX=new RegExp("^"+UX+YX+XX+NX+"$"),EX=["material","materials","bones","map"];class sK{constructor(J,Q,$){let Z=$||Y8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class Y8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||Y8.parseTrackName(Q),this.node=Y8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new Y8(J,Q,$);else return new Y8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(ZX,"")}static parseTrackName(J){let Q=qX.exec(J);if(Q===null)throw new Error("PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(EX.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let U=0;U<K.length;U++){let Y=K[U];if(Y.name===Q||Y.uuid===Q)return Y;let X=$(Y.children);if(X)return X}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=Y8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if($){let q=Q.objectIndex;switch($){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let N=0;N<J.length;N++)if(J[N].name===q){q=N;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(q!==void 0){if(J[q]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[q]}}let U=J[Z];if(U===void 0){let q=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+q+"."+Z+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}X=this.BindingType.ArrayElement,this.resolvedProperty=U,this.propertyIndex=K}else if(U.fromArray!==void 0&&U.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=U;else if(Array.isArray(U))X=this.BindingType.EntireArray,this.resolvedProperty=U;else this.propertyName=Z;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Y8.Composite=sK;Y8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Y8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Y8.prototype.GetterByBindingType=[Y8.prototype._getValue_direct,Y8.prototype._getValue_array,Y8.prototype._getValue_arrayElement,Y8.prototype._getValue_toArray];Y8.prototype.SetterByBindingTypeAndVersioning=[[Y8.prototype._setValue_direct,Y8.prototype._setValue_direct_setNeedsUpdate,Y8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Y8.prototype._setValue_array,Y8.prototype._setValue_array_setNeedsUpdate,Y8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Y8.prototype._setValue_arrayElement,Y8.prototype._setValue_arrayElement_setNeedsUpdate,Y8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Y8.prototype._setValue_fromArray,Y8.prototype._setValue_fromArray_setNeedsUpdate,Y8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LE=new Float32Array(1);class x7{constructor(J=1,Q=0,$=0){return this.radius=J,this.phi=Q,this.theta=$,this}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=o0(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(o0(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class sJ extends L9{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function u$(J,Q,$,Z){let K=WX(Z);switch($){case 1021:return J*Q;case 1024:return J*Q;case 1025:return J*Q*2;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function WX(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));if(typeof window!=="undefined")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="172";function RU(){let J=null,Q=!1,$=null,Z=null;function K(U,Y){$(U,Y),Z=J.requestAnimationFrame(K)}return{start:function(){if(Q===!0)return;if($===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){J.cancelAnimationFrame(Z),Q=!1},setAnimationLoop:function(U){$=U},setContext:function(U){J=U}}}function VX(J){let Q=new WeakMap;function $(X,q){let{array:N,usage:E}=X,W=N.byteLength,O=J.createBuffer();J.bindBuffer(q,O),J.bufferData(q,N,E),X.onUploadCallback();let H;if(N instanceof Float32Array)H=J.FLOAT;else if(N instanceof Uint16Array)if(X.isFloat16BufferAttribute)H=J.HALF_FLOAT;else H=J.UNSIGNED_SHORT;else if(N instanceof Int16Array)H=J.SHORT;else if(N instanceof Uint32Array)H=J.UNSIGNED_INT;else if(N instanceof Int32Array)H=J.INT;else if(N instanceof Int8Array)H=J.BYTE;else if(N instanceof Uint8Array)H=J.UNSIGNED_BYTE;else if(N instanceof Uint8ClampedArray)H=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+N);return{buffer:O,type:H,bytesPerElement:N.BYTES_PER_ELEMENT,version:X.version,size:W}}function Z(X,q,N){let{array:E,updateRanges:W}=q;if(J.bindBuffer(N,X),W.length===0)J.bufferSubData(N,0,E);else{W.sort((H,F)=>H.start-F.start);let O=0;for(let H=1;H<W.length;H++){let F=W[O],G=W[H];if(G.start<=F.start+F.count+1)F.count=Math.max(F.count,G.start+G.count-F.start);else++O,W[O]=G}W.length=O+1;for(let H=0,F=W.length;H<F;H++){let G=W[H];J.bufferSubData(N,G.start*E.BYTES_PER_ELEMENT,E,G.start,G.count)}q.clearUpdateRanges()}q.onUploadCallback()}function K(X){if(X.isInterleavedBufferAttribute)X=X.data;return Q.get(X)}function U(X){if(X.isInterleavedBufferAttribute)X=X.data;let q=Q.get(X);if(q)J.deleteBuffer(q.buffer),Q.delete(X)}function Y(X,q){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let E=Q.get(X);if(!E||E.version<X.version)Q.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let N=Q.get(X);if(N===void 0)Q.set(X,$(X,q));else if(N.version<X.version){if(N.size!==X.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(N.buffer,X,q),N.version=X.version}}return{get:K,remove:U,update:Y}}var MX=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kX=`#ifdef USE_ALPHAHASH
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
#endif`,zX=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,BX=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_X=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,IX=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,LX=`#ifdef USE_AOMAP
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
#endif`,CX=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,PX=`#ifdef USE_BATCHING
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
#endif`,wX=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,AX=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,TX=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,SX=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jX=`#ifdef USE_IRIDESCENCE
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
#endif`,yX=`#ifdef USE_BUMPMAP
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
#endif`,vX=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bX=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hX=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mX=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dX=`#define PI 3.141592653589793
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
} // validated`,uX=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lX=`vec3 transformedNormal = objectNormal;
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
#endif`,cX=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sX=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nX=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iX=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oX="gl_FragColor = linearToOutputTexel( gl_FragColor );",aX=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rX=`#ifdef USE_ENVMAP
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
#endif`,tX=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,eX=`#ifdef USE_ENVMAP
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
#endif`,J1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q1=`#ifdef USE_ENVMAP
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
#endif`,$1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y1=`#ifdef USE_GRADIENTMAP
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
}`,X1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E1=`uniform bool receiveShadow;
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
#endif`,W1=`#ifdef USE_ENVMAP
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
#endif`,O1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R1=`PhysicalMaterial material;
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
#endif`,G1=`struct PhysicalMaterial {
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
}`,V1=`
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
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
#endif`,k1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w1=`#if defined( USE_POINTS_UV )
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
#endif`,A1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,y1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v1=`#ifdef USE_MORPHTARGETS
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
#endif`,f1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,m1=`#ifdef USE_NORMALMAP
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
#endif`,d1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,JN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,QN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$N=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ZN=`float getShadowMask() {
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
}`,KN=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,UN=`#ifdef USE_SKINNING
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
#endif`,YN=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,XN=`#ifdef USE_SKINNING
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
#endif`,NN=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qN=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,EN=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,WN=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ON=`#ifdef USE_TRANSMISSION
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
#endif`,HN=`#ifdef USE_TRANSMISSION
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
#endif`,DN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,VN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,MN=`uniform sampler2D t2D;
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
}`,kN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zN=`#ifdef ENVMAP_TYPE_CUBE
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
}`,BN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_N=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IN=`#include <common>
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
}`,LN=`#if DEPTH_PACKING == 3200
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
}`,CN=`#define DISTANCE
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
}`,PN=`#define DISTANCE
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
}`,wN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TN=`uniform float scale;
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
}`,SN=`uniform vec3 diffuse;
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
}`,jN=`#include <common>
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
}`,yN=`uniform vec3 diffuse;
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
}`,vN=`#define LAMBERT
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
}`,fN=`#define LAMBERT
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
}`,xN=`#define MATCAP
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
}`,bN=`#define MATCAP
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
}`,hN=`#define NORMAL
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
}`,gN=`#define NORMAL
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
}`,pN=`#define PHONG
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
}`,mN=`#define PHONG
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
}`,dN=`#define STANDARD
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
}`,uN=`#define STANDARD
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
}`,lN=`#define TOON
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
}`,cN=`#define TOON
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
}`,sN=`uniform float size;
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
}`,nN=`uniform vec3 diffuse;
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
}`,iN=`#include <common>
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
}`,oN=`uniform vec3 color;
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
}`,aN=`uniform float rotation;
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
}`,rN=`uniform vec3 diffuse;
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
}`,a0={alphahash_fragment:MX,alphahash_pars_fragment:kX,alphamap_fragment:zX,alphamap_pars_fragment:BX,alphatest_fragment:_X,alphatest_pars_fragment:IX,aomap_fragment:LX,aomap_pars_fragment:CX,batching_pars_vertex:PX,batching_vertex:wX,begin_vertex:AX,beginnormal_vertex:TX,bsdfs:SX,iridescence_fragment:jX,bumpmap_pars_fragment:yX,clipping_planes_fragment:vX,clipping_planes_pars_fragment:fX,clipping_planes_pars_vertex:xX,clipping_planes_vertex:bX,color_fragment:hX,color_pars_fragment:gX,color_pars_vertex:pX,color_vertex:mX,common:dX,cube_uv_reflection_fragment:uX,defaultnormal_vertex:lX,displacementmap_pars_vertex:cX,displacementmap_vertex:sX,emissivemap_fragment:nX,emissivemap_pars_fragment:iX,colorspace_fragment:oX,colorspace_pars_fragment:aX,envmap_fragment:rX,envmap_common_pars_fragment:tX,envmap_pars_fragment:eX,envmap_pars_vertex:J1,envmap_physical_pars_fragment:W1,envmap_vertex:Q1,fog_vertex:$1,fog_pars_vertex:Z1,fog_fragment:K1,fog_pars_fragment:U1,gradientmap_pars_fragment:Y1,lightmap_pars_fragment:X1,lights_lambert_fragment:N1,lights_lambert_pars_fragment:q1,lights_pars_begin:E1,lights_toon_fragment:O1,lights_toon_pars_fragment:H1,lights_phong_fragment:D1,lights_phong_pars_fragment:F1,lights_physical_fragment:R1,lights_physical_pars_fragment:G1,lights_fragment_begin:V1,lights_fragment_maps:M1,lights_fragment_end:k1,logdepthbuf_fragment:z1,logdepthbuf_pars_fragment:B1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:I1,map_fragment:L1,map_pars_fragment:C1,map_particle_fragment:P1,map_particle_pars_fragment:w1,metalnessmap_fragment:A1,metalnessmap_pars_fragment:T1,morphinstance_vertex:S1,morphcolor_vertex:j1,morphnormal_vertex:y1,morphtarget_pars_vertex:v1,morphtarget_vertex:f1,normal_fragment_begin:x1,normal_fragment_maps:b1,normal_pars_fragment:h1,normal_pars_vertex:g1,normal_vertex:p1,normalmap_pars_fragment:m1,clearcoat_normal_fragment_begin:d1,clearcoat_normal_fragment_maps:u1,clearcoat_pars_fragment:l1,iridescence_pars_fragment:c1,opaque_fragment:s1,packing:n1,premultiplied_alpha_fragment:i1,project_vertex:o1,dithering_fragment:a1,dithering_pars_fragment:r1,roughnessmap_fragment:t1,roughnessmap_pars_fragment:e1,shadowmap_pars_fragment:JN,shadowmap_pars_vertex:QN,shadowmap_vertex:$N,shadowmask_pars_fragment:ZN,skinbase_vertex:KN,skinning_pars_vertex:UN,skinning_vertex:YN,skinnormal_vertex:XN,specularmap_fragment:NN,specularmap_pars_fragment:qN,tonemapping_fragment:EN,tonemapping_pars_fragment:WN,transmission_fragment:ON,transmission_pars_fragment:HN,uv_pars_fragment:DN,uv_pars_vertex:FN,uv_vertex:RN,worldpos_vertex:GN,background_vert:VN,background_frag:MN,backgroundCube_vert:kN,backgroundCube_frag:zN,cube_vert:BN,cube_frag:_N,depth_vert:IN,depth_frag:LN,distanceRGBA_vert:CN,distanceRGBA_frag:PN,equirect_vert:wN,equirect_frag:AN,linedashed_vert:TN,linedashed_frag:SN,meshbasic_vert:jN,meshbasic_frag:yN,meshlambert_vert:vN,meshlambert_frag:fN,meshmatcap_vert:xN,meshmatcap_frag:bN,meshnormal_vert:hN,meshnormal_frag:gN,meshphong_vert:pN,meshphong_frag:mN,meshphysical_vert:dN,meshphysical_frag:uN,meshtoon_vert:lN,meshtoon_frag:cN,points_vert:sN,points_frag:nN,shadow_vert:iN,shadow_frag:oN,sprite_vert:aN,sprite_frag:rN},L0={common:{diffuse:{value:new Q8(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new i0},alphaMap:{value:null},alphaMapTransform:{value:new i0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new i0}},envmap:{envMap:{value:null},envMapRotation:{value:new i0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new i0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new i0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new i0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new i0},normalScale:{value:new R0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new i0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new i0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new i0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new i0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Q8(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Q8(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new i0},alphaTest:{value:0},uvTransform:{value:new i0}},sprite:{diffuse:{value:new Q8(16777215)},opacity:{value:1},center:{value:new R0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new i0},alphaMap:{value:null},alphaMapTransform:{value:new i0},alphaTest:{value:0}}},D9={basic:{uniforms:h8([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.fog]),vertexShader:a0.meshbasic_vert,fragmentShader:a0.meshbasic_frag},lambert:{uniforms:h8([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,L0.lights,{emissive:{value:new Q8(0)}}]),vertexShader:a0.meshlambert_vert,fragmentShader:a0.meshlambert_frag},phong:{uniforms:h8([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,L0.lights,{emissive:{value:new Q8(0)},specular:{value:new Q8(1118481)},shininess:{value:30}}]),vertexShader:a0.meshphong_vert,fragmentShader:a0.meshphong_frag},standard:{uniforms:h8([L0.common,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.roughnessmap,L0.metalnessmap,L0.fog,L0.lights,{emissive:{value:new Q8(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:a0.meshphysical_vert,fragmentShader:a0.meshphysical_frag},toon:{uniforms:h8([L0.common,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.gradientmap,L0.fog,L0.lights,{emissive:{value:new Q8(0)}}]),vertexShader:a0.meshtoon_vert,fragmentShader:a0.meshtoon_frag},matcap:{uniforms:h8([L0.common,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,{matcap:{value:null}}]),vertexShader:a0.meshmatcap_vert,fragmentShader:a0.meshmatcap_frag},points:{uniforms:h8([L0.points,L0.fog]),vertexShader:a0.points_vert,fragmentShader:a0.points_frag},dashed:{uniforms:h8([L0.common,L0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:a0.linedashed_vert,fragmentShader:a0.linedashed_frag},depth:{uniforms:h8([L0.common,L0.displacementmap]),vertexShader:a0.depth_vert,fragmentShader:a0.depth_frag},normal:{uniforms:h8([L0.common,L0.bumpmap,L0.normalmap,L0.displacementmap,{opacity:{value:1}}]),vertexShader:a0.meshnormal_vert,fragmentShader:a0.meshnormal_frag},sprite:{uniforms:h8([L0.sprite,L0.fog]),vertexShader:a0.sprite_vert,fragmentShader:a0.sprite_frag},background:{uniforms:{uvTransform:{value:new i0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:a0.background_vert,fragmentShader:a0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new i0}},vertexShader:a0.backgroundCube_vert,fragmentShader:a0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:a0.cube_vert,fragmentShader:a0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:a0.equirect_vert,fragmentShader:a0.equirect_frag},distanceRGBA:{uniforms:h8([L0.common,L0.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:a0.distanceRGBA_vert,fragmentShader:a0.distanceRGBA_frag},shadow:{uniforms:h8([L0.lights,L0.fog,{color:{value:new Q8(0)},opacity:{value:1}}]),vertexShader:a0.shadow_vert,fragmentShader:a0.shadow_frag}};D9.physical={uniforms:h8([D9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new i0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new i0},clearcoatNormalScale:{value:new R0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new i0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new i0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new i0},sheen:{value:0},sheenColor:{value:new Q8(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new i0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new i0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new i0},transmissionSamplerSize:{value:new R0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new i0},attenuationDistance:{value:0},attenuationColor:{value:new Q8(0)},specularColor:{value:new Q8(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new i0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new i0},anisotropyVector:{value:new R0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new i0}}]),vertexShader:a0.meshphysical_vert,fragmentShader:a0.meshphysical_frag};var nJ={r:0,b:0,g:0},F6=new X9,tN=new O8;function eN(J,Q,$,Z,K,U,Y){let X=new Q8(0),q=U===!0?0:1,N,E,W=null,O=0,H=null;function F(V){let L=V.isScene===!0?V.background:null;if(L&&L.isTexture)L=(V.backgroundBlurriness>0?$:Q).get(L);return L}function G(V){let L=!1,S=F(V);if(S===null)R(X,q);else if(S&&S.isColor)R(S,1),L=!0;let _=J.xr.getEnvironmentBlendMode();if(_==="additive")Z.buffers.color.setClear(0,0,0,1,Y);else if(_==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,Y);if(J.autoClear||L)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function D(V,L){let S=F(L);if(S&&(S.isCubeTexture||S.mapping===_7)){if(E===void 0)E=new j(new o(1,1,1),new H9({name:"BackgroundCubeMaterial",uniforms:E6(D9.backgroundCube.uniforms),vertexShader:D9.backgroundCube.vertexShader,fragmentShader:D9.backgroundCube.fragmentShader,side:d8,depthTest:!1,depthWrite:!1,fog:!1})),E.geometry.deleteAttribute("normal"),E.geometry.deleteAttribute("uv"),E.onBeforeRender=function(_,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(E.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(E);if(F6.copy(L.backgroundRotation),F6.x*=-1,F6.y*=-1,F6.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1)F6.y*=-1,F6.z*=-1;if(E.material.uniforms.envMap.value=S,E.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,E.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,E.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,E.material.uniforms.backgroundRotation.value.setFromMatrix4(tN.makeRotationFromEuler(F6)),E.material.toneMapped=U8.getTransfer(S.colorSpace)!==F8,W!==S||O!==S.version||H!==J.toneMapping)E.material.needsUpdate=!0,W=S,O=S.version,H=J.toneMapping;E.layers.enableAll(),V.unshift(E,E.geometry,E.material,0,0,null)}else if(S&&S.isTexture){if(N===void 0)N=new j(new H8(2,2),new H9({name:"BackgroundMaterial",uniforms:E6(D9.background.uniforms),vertexShader:D9.background.vertexShader,fragmentShader:D9.background.fragmentShader,side:p6,depthTest:!1,depthWrite:!1,fog:!1})),N.geometry.deleteAttribute("normal"),Object.defineProperty(N.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(N);if(N.material.uniforms.t2D.value=S,N.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,N.material.toneMapped=U8.getTransfer(S.colorSpace)!==F8,S.matrixAutoUpdate===!0)S.updateMatrix();if(N.material.uniforms.uvTransform.value.copy(S.matrix),W!==S||O!==S.version||H!==J.toneMapping)N.material.needsUpdate=!0,W=S,O=S.version,H=J.toneMapping;N.layers.enableAll(),V.unshift(N,N.geometry,N.material,0,0,null)}}function R(V,L){V.getRGB(nJ,z$(J)),Z.buffers.color.setClear(nJ.r,nJ.g,nJ.b,L,Y)}function I(){if(E!==void 0)E.geometry.dispose(),E.material.dispose();if(N!==void 0)N.geometry.dispose(),N.material.dispose()}return{getClearColor:function(){return X},setClearColor:function(V,L=1){X.set(V),q=L,R(X,q)},getClearAlpha:function(){return q},setClearAlpha:function(V){q=V,R(X,q)},render:G,addToRenderList:D,dispose:I}}function J5(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=O(null),U=K,Y=!1;function X(M,A,f,b,d){let i=!1,m=W(b,f,A);if(U!==m)U=m,N(U.object);if(i=H(M,b,f,d),i)F(M,b,f,d);if(d!==null)Q.update(d,J.ELEMENT_ARRAY_BUFFER);if(i||Y){if(Y=!1,L(M,A,f,b),d!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(d).buffer)}}function q(){return J.createVertexArray()}function N(M){return J.bindVertexArray(M)}function E(M){return J.deleteVertexArray(M)}function W(M,A,f){let b=f.wireframe===!0,d=Z[M.id];if(d===void 0)d={},Z[M.id]=d;let i=d[A.id];if(i===void 0)i={},d[A.id]=i;let m=i[b];if(m===void 0)m=O(q()),i[b]=m;return m}function O(M){let A=[],f=[],b=[];for(let d=0;d<$;d++)A[d]=0,f[d]=0,b[d]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:f,attributeDivisors:b,object:M,attributes:{},index:null}}function H(M,A,f,b){let d=U.attributes,i=A.attributes,m=0,e=f.getAttributes();for(let u in e)if(e[u].location>=0){let E0=d[u],V0=i[u];if(V0===void 0){if(u==="instanceMatrix"&&M.instanceMatrix)V0=M.instanceMatrix;if(u==="instanceColor"&&M.instanceColor)V0=M.instanceColor}if(E0===void 0)return!0;if(E0.attribute!==V0)return!0;if(V0&&E0.data!==V0.data)return!0;m++}if(U.attributesNum!==m)return!0;if(U.index!==b)return!0;return!1}function F(M,A,f,b){let d={},i=A.attributes,m=0,e=f.getAttributes();for(let u in e)if(e[u].location>=0){let E0=i[u];if(E0===void 0){if(u==="instanceMatrix"&&M.instanceMatrix)E0=M.instanceMatrix;if(u==="instanceColor"&&M.instanceColor)E0=M.instanceColor}let V0={};if(V0.attribute=E0,E0&&E0.data)V0.data=E0.data;d[u]=V0,m++}U.attributes=d,U.attributesNum=m,U.index=b}function G(){let M=U.newAttributes;for(let A=0,f=M.length;A<f;A++)M[A]=0}function D(M){R(M,0)}function R(M,A){let{newAttributes:f,enabledAttributes:b,attributeDivisors:d}=U;if(f[M]=1,b[M]===0)J.enableVertexAttribArray(M),b[M]=1;if(d[M]!==A)J.vertexAttribDivisor(M,A),d[M]=A}function I(){let{newAttributes:M,enabledAttributes:A}=U;for(let f=0,b=A.length;f<b;f++)if(A[f]!==M[f])J.disableVertexAttribArray(f),A[f]=0}function V(M,A,f,b,d,i,m){if(m===!0)J.vertexAttribIPointer(M,A,f,d,i);else J.vertexAttribPointer(M,A,f,b,d,i)}function L(M,A,f,b){G();let d=b.attributes,i=f.getAttributes(),m=A.defaultAttributeValues;for(let e in i){let u=i[e];if(u.location>=0){let $0=d[e];if($0===void 0){if(e==="instanceMatrix"&&M.instanceMatrix)$0=M.instanceMatrix;if(e==="instanceColor"&&M.instanceColor)$0=M.instanceColor}if($0!==void 0){let{normalized:E0,itemSize:V0}=$0,T0=Q.get($0);if(T0===void 0)continue;let{buffer:n,type:X0,bytesPerElement:k0}=T0,G0=X0===J.INT||X0===J.UNSIGNED_INT||$0.gpuType===vQ;if($0.isInterleavedBufferAttribute){let N0=$0.data,H0=N0.stride,x0=$0.offset;if(N0.isInstancedInterleavedBuffer){for(let f0=0;f0<u.locationSize;f0++)R(u.location+f0,N0.meshPerAttribute);if(M.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=N0.meshPerAttribute*N0.count}else for(let f0=0;f0<u.locationSize;f0++)D(u.location+f0);J.bindBuffer(J.ARRAY_BUFFER,n);for(let f0=0;f0<u.locationSize;f0++)V(u.location+f0,V0/u.locationSize,X0,E0,H0*k0,(x0+V0/u.locationSize*f0)*k0,G0)}else{if($0.isInstancedBufferAttribute){for(let N0=0;N0<u.locationSize;N0++)R(u.location+N0,$0.meshPerAttribute);if(M.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=$0.meshPerAttribute*$0.count}else for(let N0=0;N0<u.locationSize;N0++)D(u.location+N0);J.bindBuffer(J.ARRAY_BUFFER,n);for(let N0=0;N0<u.locationSize;N0++)V(u.location+N0,V0/u.locationSize,X0,E0,V0*k0,V0/u.locationSize*N0*k0,G0)}}else if(m!==void 0){let E0=m[e];if(E0!==void 0)switch(E0.length){case 2:J.vertexAttrib2fv(u.location,E0);break;case 3:J.vertexAttrib3fv(u.location,E0);break;case 4:J.vertexAttrib4fv(u.location,E0);break;default:J.vertexAttrib1fv(u.location,E0)}}}}I()}function S(){y();for(let M in Z){let A=Z[M];for(let f in A){let b=A[f];for(let d in b)E(b[d].object),delete b[d];delete A[f]}delete Z[M]}}function _(M){if(Z[M.id]===void 0)return;let A=Z[M.id];for(let f in A){let b=A[f];for(let d in b)E(b[d].object),delete b[d];delete A[f]}delete Z[M.id]}function w(M){for(let A in Z){let f=Z[A];if(f[M.id]===void 0)continue;let b=f[M.id];for(let d in b)E(b[d].object),delete b[d];delete f[M.id]}}function y(){if(z(),Y=!0,U===K)return;U=K,N(U.object)}function z(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:X,reset:y,resetDefaultState:z,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfProgram:w,initAttributes:G,enableAttribute:D,disableUnusedAttributes:I}}function Q5(J,Q,$){let Z;function K(N){Z=N}function U(N,E){J.drawArrays(Z,N,E),$.update(E,Z,1)}function Y(N,E,W){if(W===0)return;J.drawArraysInstanced(Z,N,E,W),$.update(E,Z,W)}function X(N,E,W){if(W===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,N,0,E,0,W);let H=0;for(let F=0;F<W;F++)H+=E[F];$.update(H,Z,1)}function q(N,E,W,O){if(W===0)return;let H=Q.get("WEBGL_multi_draw");if(H===null)for(let F=0;F<N.length;F++)Y(N[F],E[F],O[F]);else{H.multiDrawArraysInstancedWEBGL(Z,N,0,E,0,O,0,W);let F=0;for(let G=0;G<W;G++)F+=E[G]*O[G];$.update(F,Z,1)}}this.setMode=K,this.render=U,this.renderInstances=Y,this.renderMultiDraw=X,this.renderMultiDrawInstances=q}function $5(J,Q,$,Z){let K;function U(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let w=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function Y(w){if(w!==O9&&Z.convert(w)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(w){let y=w===P7&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(w!==p9&&Z.convert(w)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==m9&&!y)return!1;return!0}function q(w){if(w==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";w="mediump"}if(w==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let N=$.precision!==void 0?$.precision:"highp",E=q(N);if(E!==N)console.warn("THREE.WebGLRenderer:",N,"not supported, using",E,"instead."),N=E;let W=$.logarithmicDepthBuffer===!0,O=$.reverseDepthBuffer===!0&&Q.has("EXT_clip_control"),H=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),F=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),G=J.getParameter(J.MAX_TEXTURE_SIZE),D=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),R=J.getParameter(J.MAX_VERTEX_ATTRIBS),I=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),V=J.getParameter(J.MAX_VARYING_VECTORS),L=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),S=F>0,_=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:U,getMaxPrecision:q,textureFormatReadable:Y,textureTypeReadable:X,precision:N,logarithmicDepthBuffer:W,reverseDepthBuffer:O,maxTextures:H,maxVertexTextures:F,maxTextureSize:G,maxCubemapSize:D,maxAttributes:R,maxVertexUniforms:I,maxVaryings:V,maxFragmentUniforms:L,vertexTextures:S,maxSamples:_}}function Z5(J){let Q=this,$=null,Z=0,K=!1,U=!1,Y=new Y9,X=new i0,q={value:null,needsUpdate:!1};this.uniform=q,this.numPlanes=0,this.numIntersection=0,this.init=function(W,O){let H=W.length!==0||O||Z!==0||K;return K=O,Z=W.length,H},this.beginShadows=function(){U=!0,E(null)},this.endShadows=function(){U=!1},this.setGlobalState=function(W,O){$=E(W,O,0)},this.setState=function(W,O,H){let{clippingPlanes:F,clipIntersection:G,clipShadows:D}=W,R=J.get(W);if(!K||F===null||F.length===0||U&&!D)if(U)E(null);else N();else{let I=U?0:Z,V=I*4,L=R.clippingState||null;q.value=L,L=E(F,O,V,H);for(let S=0;S!==V;++S)L[S]=$[S];R.clippingState=L,this.numIntersection=G?this.numPlanes:0,this.numPlanes+=I}};function N(){if(q.value!==$)q.value=$,q.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function E(W,O,H,F){let G=W!==null?W.length:0,D=null;if(G!==0){if(D=q.value,F!==!0||D===null){let R=H+G*4,I=O.matrixWorldInverse;if(X.getNormalMatrix(I),D===null||D.length<R)D=new Float32Array(R);for(let V=0,L=H;V!==G;++V,L+=4)Y.copy(W[V]).applyMatrix4(I,X),Y.normal.toArray(D,L),D[L+3]=Y.constant}q.value=D,q.needsUpdate=!0}return Q.numPlanes=G,Q.numIntersection=0,D}}function K5(J){let Q=new WeakMap;function $(Y,X){if(X===MJ)Y.mapping=d6;else if(X===kJ)Y.mapping=Z6;return Y}function Z(Y){if(Y&&Y.isTexture){let X=Y.mapping;if(X===MJ||X===kJ)if(Q.has(Y)){let q=Q.get(Y).texture;return $(q,Y.mapping)}else{let q=Y.image;if(q&&q.height>0){let N=new _$(q.height);return N.fromEquirectangularTexture(J,Y),Q.set(Y,N),Y.addEventListener("dispose",K),$(N.texture,Y.mapping)}else return null}}return Y}function K(Y){let X=Y.target;X.removeEventListener("dispose",K);let q=Q.get(X);if(q!==void 0)Q.delete(X),q.dispose()}function U(){Q=new WeakMap}return{get:Z,dispose:U}}var J7=4,nK=[0.125,0.215,0.35,0.446,0.526,0.582],V6=20,l$=new cJ,iK=new Q8,c$=null,s$=0,n$=0,i$=!1,G6=(1+Math.sqrt(5))/2,e6=1/G6,oK=[new P(-G6,e6,0),new P(G6,e6,0),new P(-e6,0,G6),new P(e6,0,G6),new P(0,G6,-e6),new P(0,G6,e6),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class g7{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,$=0.1,Z=100){c$=this._renderer.getRenderTarget(),s$=this._renderer.getActiveCubeFace(),n$=this._renderer.getActiveMipmapLevel(),i$=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let K=this._allocateTargets();if(K.depthBuffer=!0,this._sceneToCubeUV(J,$,Z,K),Q>0)this._blur(K,0,0,Q);return this._applyPMREM(K),this._cleanup(K),K}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=tK(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=rK(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(c$,s$,n$),this._renderer.xr.enabled=i$,J.scissorTest=!1,iJ(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===d6||J.mapping===Z6)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);c$=this._renderer.getRenderTarget(),s$=this._renderer.getActiveCubeFace(),n$=this._renderer.getActiveMipmapLevel(),i$=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:K6,minFilter:K6,generateMipmaps:!1,type:P7,format:O9,colorSpace:A7,depthBuffer:!1},Z=aK(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=aK(J,Q,$);let{_lodMax:K}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U5(K)),this._blurMaterial=Y5(K,J,Q)}return Z}_compileMaterial(J){let Q=new j(this._lodPlanes[0],J);this._renderer.compile(Q,l$)}_sceneToCubeUV(J,Q,$,Z){let Y=new S8(90,1,Q,$),X=[1,-1,1,1,1,1],q=[1,1,1,-1,-1,-1],N=this._renderer,E=N.autoClear,W=N.toneMapping;N.getClearColor(iK),N.toneMapping=I9,N.autoClear=!1;let O=new i6({name:"PMREM.Background",side:d8,depthWrite:!1,depthTest:!1}),H=new j(new o,O),F=!1,G=J.background;if(G){if(G.isColor)O.color.copy(G),J.background=null,F=!0}else O.color.copy(iK),F=!0;for(let D=0;D<6;D++){let R=D%3;if(R===0)Y.up.set(0,X[D],0),Y.lookAt(q[D],0,0);else if(R===1)Y.up.set(0,0,X[D]),Y.lookAt(0,q[D],0);else Y.up.set(0,X[D],0),Y.lookAt(0,0,q[D]);let I=this._cubeSize;if(iJ(Z,R*I,D>2?I:0,I,I),N.setRenderTarget(Z),F)N.render(H,Y);N.render(J,Y)}H.geometry.dispose(),H.material.dispose(),N.toneMapping=W,N.autoClear=E,J.background=G}_textureToCubeUV(J,Q){let $=this._renderer,Z=J.mapping===d6||J.mapping===Z6;if(Z){if(this._cubemapMaterial===null)this._cubemapMaterial=tK();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=rK();let K=Z?this._cubemapMaterial:this._equirectMaterial,U=new j(this._lodPlanes[0],K),Y=K.uniforms;Y.envMap.value=J;let X=this._cubeSize;iJ(Q,0,0,3*X,2*X),$.setRenderTarget(Q),$.render(U,l$)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let Z=this._lodPlanes.length;for(let K=1;K<Z;K++){let U=Math.sqrt(this._sigmas[K]*this._sigmas[K]-this._sigmas[K-1]*this._sigmas[K-1]),Y=oK[(Z-K-1)%oK.length];this._blur(J,K-1,K,U,Y)}Q.autoClear=$}_blur(J,Q,$,Z,K){let U=this._pingPongRenderTarget;this._halfBlur(J,U,Q,$,Z,"latitudinal",K),this._halfBlur(U,J,$,$,Z,"longitudinal",K)}_halfBlur(J,Q,$,Z,K,U,Y){let X=this._renderer,q=this._blurMaterial;if(U!=="latitudinal"&&U!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let N=3,E=new j(this._lodPlanes[Z],q),W=q.uniforms,O=this._sizeLods[$]-1,H=isFinite(K)?Math.PI/(2*O):2*Math.PI/(2*V6-1),F=K/H,G=isFinite(K)?1+Math.floor(N*F):V6;if(G>V6)console.warn(`sigmaRadians, ${K}, is too large and will clip, as it requested ${G} samples when the maximum is set to ${V6}`);let D=[],R=0;for(let _=0;_<V6;++_){let w=_/F,y=Math.exp(-w*w/2);if(D.push(y),_===0)R+=y;else if(_<G)R+=2*y}for(let _=0;_<D.length;_++)D[_]=D[_]/R;if(W.envMap.value=J.texture,W.samples.value=G,W.weights.value=D,W.latitudinal.value=U==="latitudinal",Y)W.poleAxis.value=Y;let{_lodMax:I}=this;W.dTheta.value=H,W.mipInt.value=I-$;let V=this._sizeLods[Z],L=3*V*(Z>I-J7?Z-I+J7:0),S=4*(this._cubeSize-V);iJ(Q,L,S,3*V,2*V),X.setRenderTarget(Q),X.render(E,l$)}}function U5(J){let Q=[],$=[],Z=[],K=J,U=J-J7+1+nK.length;for(let Y=0;Y<U;Y++){let X=Math.pow(2,K);$.push(X);let q=1/X;if(Y>J-J7)q=nK[Y-J+J7-1];else if(Y===0)q=0;Z.push(q);let N=1/(X-2),E=-N,W=1+N,O=[E,E,W,E,W,W,E,E,W,W,E,W],H=6,F=6,G=3,D=2,R=1,I=new Float32Array(G*F*H),V=new Float32Array(D*F*H),L=new Float32Array(R*F*H);for(let _=0;_<H;_++){let w=_%3*2/3-1,y=_>2?0:-1,z=[w,y,0,w+0.6666666666666666,y,0,w+0.6666666666666666,y+1,0,w,y,0,w+0.6666666666666666,y+1,0,w,y+1,0];I.set(z,G*F*_),V.set(O,D*F*_);let M=[_,_,_,_,_,_];L.set(M,R*F*_)}let S=new L8;if(S.setAttribute("position",new l8(I,G)),S.setAttribute("uv",new l8(V,D)),S.setAttribute("faceIndex",new l8(L,R)),Q.push(S),K>J7)K--}return{lodPlanes:Q,sizeLods:$,sigmas:Z}}function aK(J,Q,$){let Z=new C9(J,Q,$);return Z.texture.mapping=_7,Z.texture.name="PMREM.cubeUv",Z.scissorTest=!0,Z}function iJ(J,Q,$,Z,K){J.viewport.set(Q,$,Z,K),J.scissor.set(Q,$,Z,K)}function Y5(J,Q,$){let Z=new Float32Array(V6),K=new P(0,1,0);return new H9({name:"SphericalGaussianBlur",defines:{n:V6,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Z},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:K}},vertexShader:r$(),fragmentShader:`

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
		`,blending:g9,depthTest:!1,depthWrite:!1})}function rK(){return new H9({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:r$(),fragmentShader:`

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
		`,blending:g9,depthTest:!1,depthWrite:!1})}function tK(){return new H9({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:r$(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:g9,depthTest:!1,depthWrite:!1})}function r$(){return`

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
	`}function X5(J){let Q=new WeakMap,$=null;function Z(X){if(X&&X.isTexture){let q=X.mapping,N=q===MJ||q===kJ,E=q===d6||q===Z6;if(N||E){let W=Q.get(X),O=W!==void 0?W.texture.pmremVersion:0;if(X.isRenderTargetTexture&&X.pmremVersion!==O){if($===null)$=new g7(J);return W=N?$.fromEquirectangular(X,W):$.fromCubemap(X,W),W.texture.pmremVersion=X.pmremVersion,Q.set(X,W),W.texture}else if(W!==void 0)return W.texture;else{let H=X.image;if(N&&H&&H.height>0||E&&H&&K(H)){if($===null)$=new g7(J);return W=N?$.fromEquirectangular(X):$.fromCubemap(X),W.texture.pmremVersion=X.pmremVersion,Q.set(X,W),X.addEventListener("dispose",U),W.texture}else return null}}}return X}function K(X){let q=0,N=6;for(let E=0;E<N;E++)if(X[E]!==void 0)q++;return q===N}function U(X){let q=X.target;q.removeEventListener("dispose",U);let N=Q.get(q);if(N!==void 0)Q.delete(q),N.dispose()}function Y(){if(Q=new WeakMap,$!==null)$.dispose(),$=null}return{get:Z,dispose:Y}}function N5(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K;switch(Z){case"WEBGL_depth_texture":K=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":K=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":K=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":K=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:K=J.getExtension(Z)}return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)X6("THREE.WebGLRenderer: "+Z+" extension not supported.");return K}}}function q5(J,Q,$,Z){let K={},U=new WeakMap;function Y(W){let O=W.target;if(O.index!==null)Q.remove(O.index);for(let F in O.attributes)Q.remove(O.attributes[F]);O.removeEventListener("dispose",Y),delete K[O.id];let H=U.get(O);if(H)Q.remove(H),U.delete(O);if(Z.releaseStatesOfGeometry(O),O.isInstancedBufferGeometry===!0)delete O._maxInstanceCount;$.memory.geometries--}function X(W,O){if(K[O.id]===!0)return O;return O.addEventListener("dispose",Y),K[O.id]=!0,$.memory.geometries++,O}function q(W){let O=W.attributes;for(let H in O)Q.update(O[H],J.ARRAY_BUFFER)}function N(W){let O=[],H=W.index,F=W.attributes.position,G=0;if(H!==null){let I=H.array;G=H.version;for(let V=0,L=I.length;V<L;V+=3){let S=I[V+0],_=I[V+1],w=I[V+2];O.push(S,_,_,w,w,S)}}else if(F!==void 0){let I=F.array;G=F.version;for(let V=0,L=I.length/3-1;V<L;V+=3){let S=V+0,_=V+1,w=V+2;O.push(S,_,_,w,w,S)}}else return;let D=new((G$(O))?jJ:SJ)(O,1);D.version=G;let R=U.get(W);if(R)Q.remove(R);U.set(W,D)}function E(W){let O=U.get(W);if(O){let H=W.index;if(H!==null){if(O.version<H.version)N(W)}}else N(W);return U.get(W)}return{get:X,update:q,getWireframeAttribute:E}}function E5(J,Q,$){let Z;function K(O){Z=O}let U,Y;function X(O){U=O.type,Y=O.bytesPerElement}function q(O,H){J.drawElements(Z,H,U,O*Y),$.update(H,Z,1)}function N(O,H,F){if(F===0)return;J.drawElementsInstanced(Z,H,U,O*Y,F),$.update(H,Z,F)}function E(O,H,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,H,0,U,O,0,F);let D=0;for(let R=0;R<F;R++)D+=H[R];$.update(D,Z,1)}function W(O,H,F,G){if(F===0)return;let D=Q.get("WEBGL_multi_draw");if(D===null)for(let R=0;R<O.length;R++)N(O[R]/Y,H[R],G[R]);else{D.multiDrawElementsInstancedWEBGL(Z,H,0,U,O,0,G,0,F);let R=0;for(let I=0;I<F;I++)R+=H[I]*G[I];$.update(R,Z,1)}}this.setMode=K,this.setIndex=X,this.render=q,this.renderInstances=N,this.renderMultiDraw=E,this.renderMultiDrawInstances=W}function W5(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(U,Y,X){switch($.calls++,Y){case J.TRIANGLES:$.triangles+=X*(U/3);break;case J.LINES:$.lines+=X*(U/2);break;case J.LINE_STRIP:$.lines+=X*(U-1);break;case J.LINE_LOOP:$.lines+=X*U;break;case J.POINTS:$.points+=X*U;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",Y);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function O5(J,Q,$){let Z=new WeakMap,K=new X8;function U(Y,X,q){let N=Y.morphTargetInfluences,E=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,W=E!==void 0?E.length:0,O=Z.get(X);if(O===void 0||O.count!==W){let z=function(){w.dispose(),Z.delete(X),X.removeEventListener("dispose",z)};if(O!==void 0)O.texture.dispose();let H=X.morphAttributes.position!==void 0,F=X.morphAttributes.normal!==void 0,G=X.morphAttributes.color!==void 0,D=X.morphAttributes.position||[],R=X.morphAttributes.normal||[],I=X.morphAttributes.color||[],V=0;if(H===!0)V=1;if(F===!0)V=2;if(G===!0)V=3;let L=X.attributes.position.count*V,S=1;if(L>Q.maxTextureSize)S=Math.ceil(L/Q.maxTextureSize),L=Q.maxTextureSize;let _=new Float32Array(L*S*4*W),w=new AJ(_,L,S,W);w.type=m9,w.needsUpdate=!0;let y=V*4;for(let M=0;M<W;M++){let A=D[M],f=R[M],b=I[M],d=L*S*4*M;for(let i=0;i<A.count;i++){let m=i*y;if(H===!0)K.fromBufferAttribute(A,i),_[d+m+0]=K.x,_[d+m+1]=K.y,_[d+m+2]=K.z,_[d+m+3]=0;if(F===!0)K.fromBufferAttribute(f,i),_[d+m+4]=K.x,_[d+m+5]=K.y,_[d+m+6]=K.z,_[d+m+7]=0;if(G===!0)K.fromBufferAttribute(b,i),_[d+m+8]=K.x,_[d+m+9]=K.y,_[d+m+10]=K.z,_[d+m+11]=b.itemSize===4?K.w:1}}O={count:W,texture:w,size:new R0(L,S)},Z.set(X,O),X.addEventListener("dispose",z)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)q.getUniforms().setValue(J,"morphTexture",Y.morphTexture,$);else{let H=0;for(let G=0;G<N.length;G++)H+=N[G];let F=X.morphTargetsRelative?1:1-H;q.getUniforms().setValue(J,"morphTargetBaseInfluence",F),q.getUniforms().setValue(J,"morphTargetInfluences",N)}q.getUniforms().setValue(J,"morphTargetsTexture",O.texture,$),q.getUniforms().setValue(J,"morphTargetsTextureSize",O.size)}return{update:U}}function H5(J,Q,$,Z){let K=new WeakMap;function U(q){let N=Z.render.frame,E=q.geometry,W=Q.get(q,E);if(K.get(W)!==N)Q.update(W),K.set(W,N);if(q.isInstancedMesh){if(q.hasEventListener("dispose",X)===!1)q.addEventListener("dispose",X);if(K.get(q)!==N){if($.update(q.instanceMatrix,J.ARRAY_BUFFER),q.instanceColor!==null)$.update(q.instanceColor,J.ARRAY_BUFFER);K.set(q,N)}}if(q.isSkinnedMesh){let O=q.skeleton;if(K.get(O)!==N)O.update(),K.set(O,N)}return W}function Y(){K=new WeakMap}function X(q){let N=q.target;if(N.removeEventListener("dispose",X),$.remove(N.instanceMatrix),N.instanceColor!==null)$.remove(N.instanceColor)}return{update:U,dispose:Y}}var GU=new x8,eK=new xJ(1,1),VU=new AJ,MU=new k$,kU=new vJ,JU=[],QU=[],$U=new Float32Array(16),ZU=new Float32Array(9),KU=new Float32Array(4);function Q7(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,U=JU[K];if(U===void 0)U=new Float32Array(K),JU[K]=U;if(Q!==0){Z.toArray(U,0);for(let Y=1,X=0;Y!==Q;++Y)X+=$,J[Y].toArray(U,X)}return U}function C8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function P8(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function rJ(J,Q){let $=QU[Q];if($===void 0)$=new Int32Array(Q),QU[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function D5(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function F5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(C8($,Q))return;J.uniform2fv(this.addr,Q),P8($,Q)}}function R5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(C8($,Q))return;J.uniform3fv(this.addr,Q),P8($,Q)}}function G5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(C8($,Q))return;J.uniform4fv(this.addr,Q),P8($,Q)}}function V5(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(C8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),P8($,Q)}else{if(C8($,Z))return;KU.set(Z),J.uniformMatrix2fv(this.addr,!1,KU),P8($,Z)}}function M5(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(C8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),P8($,Q)}else{if(C8($,Z))return;ZU.set(Z),J.uniformMatrix3fv(this.addr,!1,ZU),P8($,Z)}}function k5(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(C8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),P8($,Q)}else{if(C8($,Z))return;$U.set(Z),J.uniformMatrix4fv(this.addr,!1,$U),P8($,Z)}}function z5(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function B5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(C8($,Q))return;J.uniform2iv(this.addr,Q),P8($,Q)}}function _5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(C8($,Q))return;J.uniform3iv(this.addr,Q),P8($,Q)}}function I5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(C8($,Q))return;J.uniform4iv(this.addr,Q),P8($,Q)}}function L5(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function C5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(C8($,Q))return;J.uniform2uiv(this.addr,Q),P8($,Q)}}function P5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(C8($,Q))return;J.uniform3uiv(this.addr,Q),P8($,Q)}}function w5(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(C8($,Q))return;J.uniform4uiv(this.addr,Q),P8($,Q)}}function A5(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let U;if(this.type===J.SAMPLER_2D_SHADOW)eK.compareFunction=H$,U=eK;else U=GU;$.setTexture2D(Q||U,K)}function T5(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||MU,K)}function S5(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTextureCube(Q||kU,K)}function j5(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||VU,K)}function y5(J){switch(J){case 5126:return D5;case 35664:return F5;case 35665:return R5;case 35666:return G5;case 35674:return V5;case 35675:return M5;case 35676:return k5;case 5124:case 35670:return z5;case 35667:case 35671:return B5;case 35668:case 35672:return _5;case 35669:case 35673:return I5;case 5125:return L5;case 36294:return C5;case 36295:return P5;case 36296:return w5;case 35678:case 36198:case 36298:case 36306:case 35682:return A5;case 35679:case 36299:case 36307:return T5;case 35680:case 36300:case 36308:case 36293:return S5;case 36289:case 36303:case 36311:case 36292:return j5}}function v5(J,Q){J.uniform1fv(this.addr,Q)}function f5(J,Q){let $=Q7(Q,this.size,2);J.uniform2fv(this.addr,$)}function x5(J,Q){let $=Q7(Q,this.size,3);J.uniform3fv(this.addr,$)}function b5(J,Q){let $=Q7(Q,this.size,4);J.uniform4fv(this.addr,$)}function h5(J,Q){let $=Q7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function g5(J,Q){let $=Q7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function p5(J,Q){let $=Q7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function m5(J,Q){J.uniform1iv(this.addr,Q)}function d5(J,Q){J.uniform2iv(this.addr,Q)}function u5(J,Q){J.uniform3iv(this.addr,Q)}function l5(J,Q){J.uniform4iv(this.addr,Q)}function c5(J,Q){J.uniform1uiv(this.addr,Q)}function s5(J,Q){J.uniform2uiv(this.addr,Q)}function n5(J,Q){J.uniform3uiv(this.addr,Q)}function i5(J,Q){J.uniform4uiv(this.addr,Q)}function o5(J,Q,$){let Z=this.cache,K=Q.length,U=rJ($,K);if(!C8(Z,U))J.uniform1iv(this.addr,U),P8(Z,U);for(let Y=0;Y!==K;++Y)$.setTexture2D(Q[Y]||GU,U[Y])}function a5(J,Q,$){let Z=this.cache,K=Q.length,U=rJ($,K);if(!C8(Z,U))J.uniform1iv(this.addr,U),P8(Z,U);for(let Y=0;Y!==K;++Y)$.setTexture3D(Q[Y]||MU,U[Y])}function r5(J,Q,$){let Z=this.cache,K=Q.length,U=rJ($,K);if(!C8(Z,U))J.uniform1iv(this.addr,U),P8(Z,U);for(let Y=0;Y!==K;++Y)$.setTextureCube(Q[Y]||kU,U[Y])}function t5(J,Q,$){let Z=this.cache,K=Q.length,U=rJ($,K);if(!C8(Z,U))J.uniform1iv(this.addr,U),P8(Z,U);for(let Y=0;Y!==K;++Y)$.setTexture2DArray(Q[Y]||VU,U[Y])}function e5(J){switch(J){case 5126:return v5;case 35664:return f5;case 35665:return x5;case 35666:return b5;case 35674:return h5;case 35675:return g5;case 35676:return p5;case 5124:case 35670:return m5;case 35667:case 35671:return d5;case 35668:case 35672:return u5;case 35669:case 35673:return l5;case 5125:return c5;case 36294:return s5;case 36295:return n5;case 36296:return i5;case 35678:case 36198:case 36298:case 36306:case 35682:return o5;case 35679:case 36299:case 36307:return a5;case 35680:case 36300:case 36308:case 36293:return r5;case 36289:case 36303:case 36311:case 36292:return t5}}class zU{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=y5(Q.type)}}class BU{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=e5(Q.type)}}class _U{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,U=Z.length;K!==U;++K){let Y=Z[K];Y.setValue(J,Q[Y.id],$)}}}var o$=/(\w+)(\])?(\[|\.)?/g;function UU(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function Jq(J,Q,$){let Z=J.name,K=Z.length;o$.lastIndex=0;while(!0){let U=o$.exec(Z),Y=o$.lastIndex,X=U[1],q=U[2]==="]",N=U[3];if(q)X=X|0;if(N===void 0||N==="["&&Y+2===K){UU($,N===void 0?new zU(X,J,Q):new BU(X,J,Q));break}else{let W=$.map[X];if(W===void 0)W=new _U(X),UU($,W);$=W}}}class h7{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let Z=0;Z<$;++Z){let K=J.getActiveUniform(Q,Z),U=J.getUniformLocation(Q,K.name);Jq(K,U,this)}}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,U=Q.length;K!==U;++K){let Y=Q[K],X=$[Y.id];if(X.needsUpdate!==!1)Y.setValue(J,X.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let U=J[Z];if(U.id in Q)$.push(U)}return $}}function YU(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var Qq=37297,$q=0;function Zq(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),U=Math.min(Q+6,$.length);for(let Y=K;Y<U;Y++){let X=Y+1;Z.push(`${X===Q?">":" "} ${X}: ${$[Y]}`)}return Z.join(`
`)}var XU=new i0;function Kq(J){U8._getMatrix(XU,U8.workingColorSpace,J);let Q=`mat3( ${XU.elements.map(($)=>$.toFixed(4))} )`;switch(U8.getTransfer(J)){case O$:return[Q,"LinearTransferOETF"];case F8:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function NU(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),K=J.getShaderInfoLog(Q).trim();if(Z&&K==="")return"";let U=/ERROR: 0:(\d+)/.exec(K);if(U){let Y=parseInt(U[1]);return $.toUpperCase()+`

`+K+`

`+Zq(J.getShaderSource(Q),Y)}else return K}function Uq(J,Q){let $=Kq(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}function Yq(J,Q){let $;switch(Q){case ZK:$="Linear";break;case KK:$="Reinhard";break;case UK:$="Cineon";break;case VJ:$="ACESFilmic";break;case XK:$="AgX";break;case NK:$="Neutral";break;case YK:$="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),$="Linear"}return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var oJ=new P;function Xq(){U8.getLuminanceCoefficients(oJ);let J=oJ.x.toFixed(4),Q=oJ.y.toFixed(4),$=oJ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Nq(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(b7).join(`
`)}function qq(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function Eq(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let U=J.getActiveAttrib(Q,K),Y=U.name,X=1;if(U.type===J.FLOAT_MAT2)X=2;if(U.type===J.FLOAT_MAT3)X=3;if(U.type===J.FLOAT_MAT4)X=4;$[Y]={type:U.type,location:J.getAttribLocation(Q,Y),locationSize:X}}return $}function b7(J){return J!==""}function qU(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function EU(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var Wq=/^[ \t]*#include +<([\w\d./]+)>/gm;function a$(J){return J.replace(Wq,Hq)}var Oq=new Map;function Hq(J,Q){let $=a0[Q];if($===void 0){let Z=Oq.get(Q);if(Z!==void 0)$=a0[Z],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,Z);else throw new Error("Can not resolve #include <"+Q+">")}return a$($)}var Dq=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function WU(J){return J.replace(Dq,Fq)}function Fq(J,Q,$,Z){let K="";for(let U=parseInt(Q);U<parseInt($);U++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+U+" ]").replace(/UNROLLED_LOOP_INDEX/g,U);return K}function OU(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function Rq(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===TQ)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===EJ)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===W9)Q="SHADOWMAP_TYPE_VSM";return Q}function Gq(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case d6:case Z6:Q="ENVMAP_TYPE_CUBE";break;case _7:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function Vq(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case Z6:Q="ENVMAP_MODE_REFRACTION";break}return Q}function Mq(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case JK:Q="ENVMAP_BLENDING_MULTIPLY";break;case QK:Q="ENVMAP_BLENDING_MIX";break;case $K:Q="ENVMAP_BLENDING_ADD";break}return Q}function kq(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,Z=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:Z,maxMip:$}}function zq(J,Q,$,Z){let K=J.getContext(),U=$.defines,Y=$.vertexShader,X=$.fragmentShader,q=Rq($),N=Gq($),E=Vq($),W=Mq($),O=kq($),H=Nq($),F=qq(U),G=K.createProgram(),D,R,I=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(D=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(b7).join(`
`),D.length>0)D+=`
`;if(R=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(b7).join(`
`),R.length>0)R+=`
`}else D=[OU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+E:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+q:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(b7).join(`
`),R=[OU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.envMap?"#define "+E:"",$.envMap?"#define "+W:"",O?"#define CUBEUV_TEXEL_WIDTH "+O.texelWidth:"",O?"#define CUBEUV_TEXEL_HEIGHT "+O.texelHeight:"",O?"#define CUBEUV_MAX_MIP "+O.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor||$.batchingColor?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+q:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==I9?"#define TONE_MAPPING":"",$.toneMapping!==I9?a0.tonemapping_pars_fragment:"",$.toneMapping!==I9?Yq("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",a0.colorspace_pars_fragment,Uq("linearToOutputTexel",$.outputColorSpace),Xq(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(b7).join(`
`);if(Y=a$(Y),Y=qU(Y,$),Y=EU(Y,$),X=a$(X),X=qU(X,$),X=EU(X,$),Y=WU(Y),X=WU(X),$.isRawShaderMaterial!==!0)I=`#version 300 es
`,D=[H,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,R=["#define varying in",$.glslVersion===D$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===D$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+R;let V=I+D+Y,L=I+R+X,S=YU(K,K.VERTEX_SHADER,V),_=YU(K,K.FRAGMENT_SHADER,L);if(K.attachShader(G,S),K.attachShader(G,_),$.index0AttributeName!==void 0)K.bindAttribLocation(G,0,$.index0AttributeName);else if($.morphTargets===!0)K.bindAttribLocation(G,0,"position");K.linkProgram(G);function w(A){if(J.debug.checkShaderErrors){let f=K.getProgramInfoLog(G).trim(),b=K.getShaderInfoLog(S).trim(),d=K.getShaderInfoLog(_).trim(),i=!0,m=!0;if(K.getProgramParameter(G,K.LINK_STATUS)===!1)if(i=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,G,S,_);else{let e=NU(K,S,"vertex"),u=NU(K,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(G,K.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+f+`
`+e+`
`+u)}else if(f!=="")console.warn("THREE.WebGLProgram: Program Info Log:",f);else if(b===""||d==="")m=!1;if(m)A.diagnostics={runnable:i,programLog:f,vertexShader:{log:b,prefix:D},fragmentShader:{log:d,prefix:R}}}K.deleteShader(S),K.deleteShader(_),y=new h7(K,G),z=Eq(K,G)}let y;this.getUniforms=function(){if(y===void 0)w(this);return y};let z;this.getAttributes=function(){if(z===void 0)w(this);return z};let M=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(M===!1)M=K.getProgramParameter(G,Qq);return M},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(G),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=$q++,this.cacheKey=Q,this.usedTimes=1,this.program=G,this.vertexShader=S,this.fragmentShader=_,this}var Bq=0;class IU{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:$}=J,Z=this._getShaderStage(Q),K=this._getShaderStage($),U=this._getShaderCacheForMaterial(J);if(U.has(Z)===!1)U.add(Z),Z.usedTimes++;if(U.has(K)===!1)U.add(K),K.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new LU(J),Q.set(J,$);return $}}class LU{constructor(J){this.id=Bq++,this.code=J,this.usedTimes=0}}function _q(J,Q,$,Z,K,U,Y){let X=new TJ,q=new IU,N=new Set,E=[],W=K.logarithmicDepthBuffer,O=K.vertexTextures,H=K.precision,F={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function G(z){if(N.add(z),z===0)return"uv";return`uv${z}`}function D(z,M,A,f,b){let d=f.fog,i=b.geometry,m=z.isMeshStandardMaterial?f.environment:null,e=(z.isMeshStandardMaterial?$:Q).get(z.envMap||m),u=!!e&&e.mapping===_7?e.image.height:null,$0=F[z.type];if(z.precision!==null){if(H=K.getMaxPrecision(z.precision),H!==z.precision)console.warn("THREE.WebGLProgram.getParameters:",z.precision,"not supported, using",H,"instead.")}let E0=i.morphAttributes.position||i.morphAttributes.normal||i.morphAttributes.color,V0=E0!==void 0?E0.length:0,T0=0;if(i.morphAttributes.position!==void 0)T0=1;if(i.morphAttributes.normal!==void 0)T0=2;if(i.morphAttributes.color!==void 0)T0=3;let n,X0,k0,G0;if($0){let K8=D9[$0];n=K8.vertexShader,X0=K8.fragmentShader}else n=z.vertexShader,X0=z.fragmentShader,q.update(z),k0=q.getVertexShaderID(z),G0=q.getFragmentShaderID(z);let N0=J.getRenderTarget(),H0=J.state.buffers.depth.getReversed(),x0=b.isInstancedMesh===!0,f0=b.isBatchedMesh===!0,a=!!z.map,q0=!!z.matcap,C=!!e,B0=!!z.aoMap,Z0=!!z.lightMap,l=!!z.bumpMap,p=!!z.normalMap,C0=!!z.displacementMap,J0=!!z.emissiveMap,M0=!!z.metalnessMap,T=!!z.roughnessMap,k=z.anisotropy>0,g=z.clearcoat>0,K0=z.dispersion>0,Y0=z.iridescence>0,r=z.sheen>0,b0=z.transmission>0,z0=k&&!!z.anisotropyMap,w0=g&&!!z.clearcoatMap,m0=g&&!!z.clearcoatNormalMap,F0=g&&!!z.clearcoatRoughnessMap,A0=Y0&&!!z.iridescenceMap,p0=Y0&&!!z.iridescenceThicknessMap,d0=r&&!!z.sheenColorMap,S0=r&&!!z.sheenRoughnessMap,s0=!!z.specularMap,n0=!!z.specularColorMap,q8=!!z.specularIntensityMap,v=b0&&!!z.transmissionMap,D0=b0&&!!z.thicknessMap,Q0=!!z.gradientMap,U0=!!z.alphaMap,P0=z.alphaTest>0,_0=!!z.alphaHash,l0=!!z.extensions,t0=I9;if(z.toneMapped){if(N0===null||N0.isXRRenderTarget===!0)t0=J.toneMapping}let R8={shaderID:$0,shaderType:z.type,shaderName:z.name,vertexShader:n,fragmentShader:X0,defines:z.defines,customVertexShaderID:k0,customFragmentShaderID:G0,isRawShaderMaterial:z.isRawShaderMaterial===!0,glslVersion:z.glslVersion,precision:H,batching:f0,batchingColor:f0&&b._colorsTexture!==null,instancing:x0,instancingColor:x0&&b.instanceColor!==null,instancingMorph:x0&&b.morphTexture!==null,supportsVertexTextures:O,outputColorSpace:N0===null?J.outputColorSpace:N0.isXRRenderTarget===!0?N0.texture.colorSpace:A7,alphaToCoverage:!!z.alphaToCoverage,map:a,matcap:q0,envMap:C,envMapMode:C&&e.mapping,envMapCubeUVHeight:u,aoMap:B0,lightMap:Z0,bumpMap:l,normalMap:p,displacementMap:O&&C0,emissiveMap:J0,normalMapObjectSpace:p&&z.normalMapType===IK,normalMapTangentSpace:p&&z.normalMapType===_K,metalnessMap:M0,roughnessMap:T,anisotropy:k,anisotropyMap:z0,clearcoat:g,clearcoatMap:w0,clearcoatNormalMap:m0,clearcoatRoughnessMap:F0,dispersion:K0,iridescence:Y0,iridescenceMap:A0,iridescenceThicknessMap:p0,sheen:r,sheenColorMap:d0,sheenRoughnessMap:S0,specularMap:s0,specularColorMap:n0,specularIntensityMap:q8,transmission:b0,transmissionMap:v,thicknessMap:D0,gradientMap:Q0,opaque:z.transparent===!1&&z.blending===z7&&z.alphaToCoverage===!1,alphaMap:U0,alphaTest:P0,alphaHash:_0,combine:z.combine,mapUv:a&&G(z.map.channel),aoMapUv:B0&&G(z.aoMap.channel),lightMapUv:Z0&&G(z.lightMap.channel),bumpMapUv:l&&G(z.bumpMap.channel),normalMapUv:p&&G(z.normalMap.channel),displacementMapUv:C0&&G(z.displacementMap.channel),emissiveMapUv:J0&&G(z.emissiveMap.channel),metalnessMapUv:M0&&G(z.metalnessMap.channel),roughnessMapUv:T&&G(z.roughnessMap.channel),anisotropyMapUv:z0&&G(z.anisotropyMap.channel),clearcoatMapUv:w0&&G(z.clearcoatMap.channel),clearcoatNormalMapUv:m0&&G(z.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F0&&G(z.clearcoatRoughnessMap.channel),iridescenceMapUv:A0&&G(z.iridescenceMap.channel),iridescenceThicknessMapUv:p0&&G(z.iridescenceThicknessMap.channel),sheenColorMapUv:d0&&G(z.sheenColorMap.channel),sheenRoughnessMapUv:S0&&G(z.sheenRoughnessMap.channel),specularMapUv:s0&&G(z.specularMap.channel),specularColorMapUv:n0&&G(z.specularColorMap.channel),specularIntensityMapUv:q8&&G(z.specularIntensityMap.channel),transmissionMapUv:v&&G(z.transmissionMap.channel),thicknessMapUv:D0&&G(z.thicknessMap.channel),alphaMapUv:U0&&G(z.alphaMap.channel),vertexTangents:!!i.attributes.tangent&&(p||k),vertexColors:z.vertexColors,vertexAlphas:z.vertexColors===!0&&!!i.attributes.color&&i.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!i.attributes.uv&&(a||U0),fog:!!d,useFog:z.fog===!0,fogExp2:!!d&&d.isFogExp2,flatShading:z.flatShading===!0,sizeAttenuation:z.sizeAttenuation===!0,logarithmicDepthBuffer:W,reverseDepthBuffer:H0,skinning:b.isSkinnedMesh===!0,morphTargets:i.morphAttributes.position!==void 0,morphNormals:i.morphAttributes.normal!==void 0,morphColors:i.morphAttributes.color!==void 0,morphTargetsCount:V0,morphTextureStride:T0,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:Y.numPlanes,numClipIntersection:Y.numIntersection,dithering:z.dithering,shadowMapEnabled:J.shadowMap.enabled&&A.length>0,shadowMapType:J.shadowMap.type,toneMapping:t0,decodeVideoTexture:a&&z.map.isVideoTexture===!0&&U8.getTransfer(z.map.colorSpace)===F8,decodeVideoTextureEmissive:J0&&z.emissiveMap.isVideoTexture===!0&&U8.getTransfer(z.emissiveMap.colorSpace)===F8,premultipliedAlpha:z.premultipliedAlpha,doubleSided:z.side===b8,flipSided:z.side===d8,useDepthPacking:z.depthPacking>=0,depthPacking:z.depthPacking||0,index0AttributeName:z.index0AttributeName,extensionClipCullDistance:l0&&z.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(l0&&z.extensions.multiDraw===!0||f0)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:z.customProgramCacheKey()};return R8.vertexUv1s=N.has(1),R8.vertexUv2s=N.has(2),R8.vertexUv3s=N.has(3),N.clear(),R8}function R(z){let M=[];if(z.shaderID)M.push(z.shaderID);else M.push(z.customVertexShaderID),M.push(z.customFragmentShaderID);if(z.defines!==void 0)for(let A in z.defines)M.push(A),M.push(z.defines[A]);if(z.isRawShaderMaterial===!1)I(M,z),V(M,z),M.push(J.outputColorSpace);return M.push(z.customProgramCacheKey),M.join()}function I(z,M){z.push(M.precision),z.push(M.outputColorSpace),z.push(M.envMapMode),z.push(M.envMapCubeUVHeight),z.push(M.mapUv),z.push(M.alphaMapUv),z.push(M.lightMapUv),z.push(M.aoMapUv),z.push(M.bumpMapUv),z.push(M.normalMapUv),z.push(M.displacementMapUv),z.push(M.emissiveMapUv),z.push(M.metalnessMapUv),z.push(M.roughnessMapUv),z.push(M.anisotropyMapUv),z.push(M.clearcoatMapUv),z.push(M.clearcoatNormalMapUv),z.push(M.clearcoatRoughnessMapUv),z.push(M.iridescenceMapUv),z.push(M.iridescenceThicknessMapUv),z.push(M.sheenColorMapUv),z.push(M.sheenRoughnessMapUv),z.push(M.specularMapUv),z.push(M.specularColorMapUv),z.push(M.specularIntensityMapUv),z.push(M.transmissionMapUv),z.push(M.thicknessMapUv),z.push(M.combine),z.push(M.fogExp2),z.push(M.sizeAttenuation),z.push(M.morphTargetsCount),z.push(M.morphAttributeCount),z.push(M.numDirLights),z.push(M.numPointLights),z.push(M.numSpotLights),z.push(M.numSpotLightMaps),z.push(M.numHemiLights),z.push(M.numRectAreaLights),z.push(M.numDirLightShadows),z.push(M.numPointLightShadows),z.push(M.numSpotLightShadows),z.push(M.numSpotLightShadowsWithMaps),z.push(M.numLightProbes),z.push(M.shadowMapType),z.push(M.toneMapping),z.push(M.numClippingPlanes),z.push(M.numClipIntersection),z.push(M.depthPacking)}function V(z,M){if(X.disableAll(),M.supportsVertexTextures)X.enable(0);if(M.instancing)X.enable(1);if(M.instancingColor)X.enable(2);if(M.instancingMorph)X.enable(3);if(M.matcap)X.enable(4);if(M.envMap)X.enable(5);if(M.normalMapObjectSpace)X.enable(6);if(M.normalMapTangentSpace)X.enable(7);if(M.clearcoat)X.enable(8);if(M.iridescence)X.enable(9);if(M.alphaTest)X.enable(10);if(M.vertexColors)X.enable(11);if(M.vertexAlphas)X.enable(12);if(M.vertexUv1s)X.enable(13);if(M.vertexUv2s)X.enable(14);if(M.vertexUv3s)X.enable(15);if(M.vertexTangents)X.enable(16);if(M.anisotropy)X.enable(17);if(M.alphaHash)X.enable(18);if(M.batching)X.enable(19);if(M.dispersion)X.enable(20);if(M.batchingColor)X.enable(21);if(z.push(X.mask),X.disableAll(),M.fog)X.enable(0);if(M.useFog)X.enable(1);if(M.flatShading)X.enable(2);if(M.logarithmicDepthBuffer)X.enable(3);if(M.reverseDepthBuffer)X.enable(4);if(M.skinning)X.enable(5);if(M.morphTargets)X.enable(6);if(M.morphNormals)X.enable(7);if(M.morphColors)X.enable(8);if(M.premultipliedAlpha)X.enable(9);if(M.shadowMapEnabled)X.enable(10);if(M.doubleSided)X.enable(11);if(M.flipSided)X.enable(12);if(M.useDepthPacking)X.enable(13);if(M.dithering)X.enable(14);if(M.transmission)X.enable(15);if(M.sheen)X.enable(16);if(M.opaque)X.enable(17);if(M.pointsUvs)X.enable(18);if(M.decodeVideoTexture)X.enable(19);if(M.decodeVideoTextureEmissive)X.enable(20);if(M.alphaToCoverage)X.enable(21);z.push(X.mask)}function L(z){let M=F[z.type],A;if(M){let f=D9[M];A=hK.clone(f.uniforms)}else A=z.uniforms;return A}function S(z,M){let A;for(let f=0,b=E.length;f<b;f++){let d=E[f];if(d.cacheKey===M){A=d,++A.usedTimes;break}}if(A===void 0)A=new zq(J,M,z,U),E.push(A);return A}function _(z){if(--z.usedTimes===0){let M=E.indexOf(z);E[M]=E[E.length-1],E.pop(),z.destroy()}}function w(z){q.remove(z)}function y(){q.dispose()}return{getParameters:D,getProgramCacheKey:R,getUniforms:L,acquireProgram:S,releaseProgram:_,releaseShaderCache:w,programs:E,dispose:y}}function Iq(){let J=new WeakMap;function Q(Y){return J.has(Y)}function $(Y){let X=J.get(Y);if(X===void 0)X={},J.set(Y,X);return X}function Z(Y){J.delete(Y)}function K(Y,X,q){J.get(Y)[X]=q}function U(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:U}}function Lq(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function HU(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function DU(){let J=[],Q=0,$=[],Z=[],K=[];function U(){Q=0,$.length=0,Z.length=0,K.length=0}function Y(W,O,H,F,G,D){let R=J[Q];if(R===void 0)R={id:W.id,object:W,geometry:O,material:H,groupOrder:F,renderOrder:W.renderOrder,z:G,group:D},J[Q]=R;else R.id=W.id,R.object=W,R.geometry=O,R.material=H,R.groupOrder=F,R.renderOrder=W.renderOrder,R.z=G,R.group=D;return Q++,R}function X(W,O,H,F,G,D){let R=Y(W,O,H,F,G,D);if(H.transmission>0)Z.push(R);else if(H.transparent===!0)K.push(R);else $.push(R)}function q(W,O,H,F,G,D){let R=Y(W,O,H,F,G,D);if(H.transmission>0)Z.unshift(R);else if(H.transparent===!0)K.unshift(R);else $.unshift(R)}function N(W,O){if($.length>1)$.sort(W||Lq);if(Z.length>1)Z.sort(O||HU);if(K.length>1)K.sort(O||HU)}function E(){for(let W=Q,O=J.length;W<O;W++){let H=J[W];if(H.id===null)break;H.id=null,H.object=null,H.geometry=null,H.material=null,H.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:U,push:X,unshift:q,finish:E,sort:N}}function Cq(){let J=new WeakMap;function Q(Z,K){let U=J.get(Z),Y;if(U===void 0)Y=new DU,J.set(Z,[Y]);else if(K>=U.length)Y=new DU,U.push(Y);else Y=U[K];return Y}function $(){J=new WeakMap}return{get:Q,dispose:$}}function Pq(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={direction:new P,color:new Q8};break;case"SpotLight":$={position:new P,direction:new P,color:new Q8,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new P,color:new Q8,distance:0,decay:0};break;case"HemisphereLight":$={direction:new P,skyColor:new Q8,groundColor:new Q8};break;case"RectAreaLight":$={color:new Q8,position:new P,halfWidth:new P,halfHeight:new P};break}return J[Q.id]=$,$}}}function wq(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var Aq=0;function Tq(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function Sq(J){let Q=new Pq,$=wq(),Z={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let N=0;N<9;N++)Z.probe.push(new P);let K=new P,U=new O8,Y=new O8;function X(N){let E=0,W=0,O=0;for(let z=0;z<9;z++)Z.probe[z].set(0,0,0);let H=0,F=0,G=0,D=0,R=0,I=0,V=0,L=0,S=0,_=0,w=0;N.sort(Tq);for(let z=0,M=N.length;z<M;z++){let A=N[z],f=A.color,b=A.intensity,d=A.distance,i=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)E+=f.r*b,W+=f.g*b,O+=f.b*b;else if(A.isLightProbe){for(let m=0;m<9;m++)Z.probe[m].addScaledVector(A.sh.coefficients[m],b);w++}else if(A.isDirectionalLight){let m=Q.get(A);if(m.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let e=A.shadow,u=$.get(A);u.shadowIntensity=e.intensity,u.shadowBias=e.bias,u.shadowNormalBias=e.normalBias,u.shadowRadius=e.radius,u.shadowMapSize=e.mapSize,Z.directionalShadow[H]=u,Z.directionalShadowMap[H]=i,Z.directionalShadowMatrix[H]=A.shadow.matrix,I++}Z.directional[H]=m,H++}else if(A.isSpotLight){let m=Q.get(A);m.position.setFromMatrixPosition(A.matrixWorld),m.color.copy(f).multiplyScalar(b),m.distance=d,m.coneCos=Math.cos(A.angle),m.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),m.decay=A.decay,Z.spot[G]=m;let e=A.shadow;if(A.map){if(Z.spotLightMap[S]=A.map,S++,e.updateMatrices(A),A.castShadow)_++}if(Z.spotLightMatrix[G]=e.matrix,A.castShadow){let u=$.get(A);u.shadowIntensity=e.intensity,u.shadowBias=e.bias,u.shadowNormalBias=e.normalBias,u.shadowRadius=e.radius,u.shadowMapSize=e.mapSize,Z.spotShadow[G]=u,Z.spotShadowMap[G]=i,L++}G++}else if(A.isRectAreaLight){let m=Q.get(A);m.color.copy(f).multiplyScalar(b),m.halfWidth.set(A.width*0.5,0,0),m.halfHeight.set(0,A.height*0.5,0),Z.rectArea[D]=m,D++}else if(A.isPointLight){let m=Q.get(A);if(m.color.copy(A.color).multiplyScalar(A.intensity),m.distance=A.distance,m.decay=A.decay,A.castShadow){let e=A.shadow,u=$.get(A);u.shadowIntensity=e.intensity,u.shadowBias=e.bias,u.shadowNormalBias=e.normalBias,u.shadowRadius=e.radius,u.shadowMapSize=e.mapSize,u.shadowCameraNear=e.camera.near,u.shadowCameraFar=e.camera.far,Z.pointShadow[F]=u,Z.pointShadowMap[F]=i,Z.pointShadowMatrix[F]=A.shadow.matrix,V++}Z.point[F]=m,F++}else if(A.isHemisphereLight){let m=Q.get(A);m.skyColor.copy(A.color).multiplyScalar(b),m.groundColor.copy(A.groundColor).multiplyScalar(b),Z.hemi[R]=m,R++}}if(D>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=L0.LTC_FLOAT_1,Z.rectAreaLTC2=L0.LTC_FLOAT_2;else Z.rectAreaLTC1=L0.LTC_HALF_1,Z.rectAreaLTC2=L0.LTC_HALF_2;Z.ambient[0]=E,Z.ambient[1]=W,Z.ambient[2]=O;let y=Z.hash;if(y.directionalLength!==H||y.pointLength!==F||y.spotLength!==G||y.rectAreaLength!==D||y.hemiLength!==R||y.numDirectionalShadows!==I||y.numPointShadows!==V||y.numSpotShadows!==L||y.numSpotMaps!==S||y.numLightProbes!==w)Z.directional.length=H,Z.spot.length=G,Z.rectArea.length=D,Z.point.length=F,Z.hemi.length=R,Z.directionalShadow.length=I,Z.directionalShadowMap.length=I,Z.pointShadow.length=V,Z.pointShadowMap.length=V,Z.spotShadow.length=L,Z.spotShadowMap.length=L,Z.directionalShadowMatrix.length=I,Z.pointShadowMatrix.length=V,Z.spotLightMatrix.length=L+S-_,Z.spotLightMap.length=S,Z.numSpotLightShadowsWithMaps=_,Z.numLightProbes=w,y.directionalLength=H,y.pointLength=F,y.spotLength=G,y.rectAreaLength=D,y.hemiLength=R,y.numDirectionalShadows=I,y.numPointShadows=V,y.numSpotShadows=L,y.numSpotMaps=S,y.numLightProbes=w,Z.version=Aq++}function q(N,E){let W=0,O=0,H=0,F=0,G=0,D=E.matrixWorldInverse;for(let R=0,I=N.length;R<I;R++){let V=N[R];if(V.isDirectionalLight){let L=Z.directional[W];L.direction.setFromMatrixPosition(V.matrixWorld),K.setFromMatrixPosition(V.target.matrixWorld),L.direction.sub(K),L.direction.transformDirection(D),W++}else if(V.isSpotLight){let L=Z.spot[H];L.position.setFromMatrixPosition(V.matrixWorld),L.position.applyMatrix4(D),L.direction.setFromMatrixPosition(V.matrixWorld),K.setFromMatrixPosition(V.target.matrixWorld),L.direction.sub(K),L.direction.transformDirection(D),H++}else if(V.isRectAreaLight){let L=Z.rectArea[F];L.position.setFromMatrixPosition(V.matrixWorld),L.position.applyMatrix4(D),Y.identity(),U.copy(V.matrixWorld),U.premultiply(D),Y.extractRotation(U),L.halfWidth.set(V.width*0.5,0,0),L.halfHeight.set(0,V.height*0.5,0),L.halfWidth.applyMatrix4(Y),L.halfHeight.applyMatrix4(Y),F++}else if(V.isPointLight){let L=Z.point[O];L.position.setFromMatrixPosition(V.matrixWorld),L.position.applyMatrix4(D),O++}else if(V.isHemisphereLight){let L=Z.hemi[G];L.direction.setFromMatrixPosition(V.matrixWorld),L.direction.transformDirection(D),G++}}}return{setup:X,setupView:q,state:Z}}function FU(J){let Q=new Sq(J),$=[],Z=[];function K(E){N.camera=E,$.length=0,Z.length=0}function U(E){$.push(E)}function Y(E){Z.push(E)}function X(){Q.setup($)}function q(E){Q.setupView($,E)}let N={lightsArray:$,shadowsArray:Z,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:K,state:N,setupLights:X,setupLightsView:q,pushLight:U,pushShadow:Y}}function jq(J){let Q=new WeakMap;function $(K,U=0){let Y=Q.get(K),X;if(Y===void 0)X=new FU(J),Q.set(K,[X]);else if(U>=Y.length)X=new FU(J),Y.push(X);else X=Y[U];return X}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var yq=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vq=`uniform sampler2D shadow_pass;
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
}`;function fq(J,Q,$){let Z=new y7,K=new R0,U=new R0,Y=new X8,X=new A$({depthPacking:BK}),q=new T$,N={},E=$.maxTextureSize,W={[p6]:d8,[d8]:p6,[b8]:b8},O=new H9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R0},radius:{value:4}},vertexShader:yq,fragmentShader:vq}),H=O.clone();H.defines.HORIZONTAL_PASS=1;let F=new L8;F.setAttribute("position",new l8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let G=new j(F,O),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=TQ;let R=this.type;this.render=function(_,w,y){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(_.length===0)return;let z=J.getRenderTarget(),M=J.getActiveCubeFace(),A=J.getActiveMipmapLevel(),f=J.state;f.setBlending(g9),f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let b=R!==W9&&this.type===W9,d=R===W9&&this.type!==W9;for(let i=0,m=_.length;i<m;i++){let e=_[i],u=e.shadow;if(u===void 0){console.warn("THREE.WebGLShadowMap:",e,"has no shadow.");continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;K.copy(u.mapSize);let $0=u.getFrameExtents();if(K.multiply($0),U.copy(u.mapSize),K.x>E||K.y>E){if(K.x>E)U.x=Math.floor(E/$0.x),K.x=U.x*$0.x,u.mapSize.x=U.x;if(K.y>E)U.y=Math.floor(E/$0.y),K.y=U.y*$0.y,u.mapSize.y=U.y}if(u.map===null||b===!0||d===!0){let V0=this.type!==W9?{minFilter:u6,magFilter:u6}:{};if(u.map!==null)u.map.dispose();u.map=new C9(K.x,K.y,V0),u.map.texture.name=e.name+".shadowMap",u.camera.updateProjectionMatrix()}J.setRenderTarget(u.map),J.clear();let E0=u.getViewportCount();for(let V0=0;V0<E0;V0++){let T0=u.getViewport(V0);Y.set(U.x*T0.x,U.y*T0.y,U.x*T0.z,U.y*T0.w),f.viewport(Y),u.updateMatrices(e,V0),Z=u.getFrustum(),L(w,y,u.camera,e,this.type)}if(u.isPointLightShadow!==!0&&this.type===W9)I(u,y);u.needsUpdate=!1}R=this.type,D.needsUpdate=!1,J.setRenderTarget(z,M,A)};function I(_,w){let y=Q.update(G);if(O.defines.VSM_SAMPLES!==_.blurSamples)O.defines.VSM_SAMPLES=_.blurSamples,H.defines.VSM_SAMPLES=_.blurSamples,O.needsUpdate=!0,H.needsUpdate=!0;if(_.mapPass===null)_.mapPass=new C9(K.x,K.y);O.uniforms.shadow_pass.value=_.map.texture,O.uniforms.resolution.value=_.mapSize,O.uniforms.radius.value=_.radius,J.setRenderTarget(_.mapPass),J.clear(),J.renderBufferDirect(w,null,y,O,G,null),H.uniforms.shadow_pass.value=_.mapPass.texture,H.uniforms.resolution.value=_.mapSize,H.uniforms.radius.value=_.radius,J.setRenderTarget(_.map),J.clear(),J.renderBufferDirect(w,null,y,H,G,null)}function V(_,w,y,z){let M=null,A=y.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(A!==void 0)M=A;else if(M=y.isPointLight===!0?q:X,J.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let f=M.uuid,b=w.uuid,d=N[f];if(d===void 0)d={},N[f]=d;let i=d[b];if(i===void 0)i=M.clone(),d[b]=i,w.addEventListener("dispose",S);M=i}if(M.visible=w.visible,M.wireframe=w.wireframe,z===W9)M.side=w.shadowSide!==null?w.shadowSide:w.side;else M.side=w.shadowSide!==null?w.shadowSide:W[w.side];if(M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,y.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let f=J.properties.get(M);f.light=y}return M}function L(_,w,y,z,M){if(_.visible===!1)return;if(_.layers.test(w.layers)&&(_.isMesh||_.isLine||_.isPoints)){if((_.castShadow||_.receiveShadow&&M===W9)&&(!_.frustumCulled||Z.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,_.matrixWorld);let b=Q.update(_),d=_.material;if(Array.isArray(d)){let i=b.groups;for(let m=0,e=i.length;m<e;m++){let u=i[m],$0=d[u.materialIndex];if($0&&$0.visible){let E0=V(_,$0,z,M);_.onBeforeShadow(J,_,w,y,b,E0,u),J.renderBufferDirect(y,null,b,E0,_,u),_.onAfterShadow(J,_,w,y,b,E0,u)}}}else if(d.visible){let i=V(_,d,z,M);_.onBeforeShadow(J,_,w,y,b,i,null),J.renderBufferDirect(y,null,b,i,_,null),_.onAfterShadow(J,_,w,y,b,i,null)}}}let f=_.children;for(let b=0,d=f.length;b<d;b++)L(f[b],w,y,z,M)}function S(_){_.target.removeEventListener("dispose",S);for(let y in N){let z=N[y],M=_.target.uuid;if(M in z)z[M].dispose(),delete z[M]}}}var xq={[WJ]:OJ,[HJ]:RJ,[DJ]:GJ,[B7]:FJ,[OJ]:WJ,[RJ]:HJ,[GJ]:DJ,[FJ]:B7};function bq(J,Q){function $(){let v=!1,D0=new X8,Q0=null,U0=new X8(0,0,0,0);return{setMask:function(P0){if(Q0!==P0&&!v)J.colorMask(P0,P0,P0,P0),Q0=P0},setLocked:function(P0){v=P0},setClear:function(P0,_0,l0,t0,R8){if(R8===!0)P0*=t0,_0*=t0,l0*=t0;if(D0.set(P0,_0,l0,t0),U0.equals(D0)===!1)J.clearColor(P0,_0,l0,t0),U0.copy(D0)},reset:function(){v=!1,Q0=null,U0.set(-1,0,0,0)}}}function Z(){let v=!1,D0=!1,Q0=null,U0=null,P0=null;return{setReversed:function(_0){if(D0!==_0){let l0=Q.get("EXT_clip_control");if(D0)l0.clipControlEXT(l0.LOWER_LEFT_EXT,l0.ZERO_TO_ONE_EXT);else l0.clipControlEXT(l0.LOWER_LEFT_EXT,l0.NEGATIVE_ONE_TO_ONE_EXT);let t0=P0;P0=null,this.setClear(t0)}D0=_0},getReversed:function(){return D0},setTest:function(_0){if(_0)N0(J.DEPTH_TEST);else H0(J.DEPTH_TEST)},setMask:function(_0){if(Q0!==_0&&!v)J.depthMask(_0),Q0=_0},setFunc:function(_0){if(D0)_0=xq[_0];if(U0!==_0){switch(_0){case WJ:J.depthFunc(J.NEVER);break;case OJ:J.depthFunc(J.ALWAYS);break;case HJ:J.depthFunc(J.LESS);break;case B7:J.depthFunc(J.LEQUAL);break;case DJ:J.depthFunc(J.EQUAL);break;case FJ:J.depthFunc(J.GEQUAL);break;case RJ:J.depthFunc(J.GREATER);break;case GJ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}U0=_0}},setLocked:function(_0){v=_0},setClear:function(_0){if(P0!==_0){if(D0)_0=1-_0;J.clearDepth(_0),P0=_0}},reset:function(){v=!1,Q0=null,U0=null,P0=null,D0=!1}}}function K(){let v=!1,D0=null,Q0=null,U0=null,P0=null,_0=null,l0=null,t0=null,R8=null;return{setTest:function(K8){if(!v)if(K8)N0(J.STENCIL_TEST);else H0(J.STENCIL_TEST)},setMask:function(K8){if(D0!==K8&&!v)J.stencilMask(K8),D0=K8},setFunc:function(K8,n8,k8){if(Q0!==K8||U0!==n8||P0!==k8)J.stencilFunc(K8,n8,k8),Q0=K8,U0=n8,P0=k8},setOp:function(K8,n8,k8){if(_0!==K8||l0!==n8||t0!==k8)J.stencilOp(K8,n8,k8),_0=K8,l0=n8,t0=k8},setLocked:function(K8){v=K8},setClear:function(K8){if(R8!==K8)J.clearStencil(K8),R8=K8},reset:function(){v=!1,D0=null,Q0=null,U0=null,P0=null,_0=null,l0=null,t0=null,R8=null}}}let U=new $,Y=new Z,X=new K,q=new WeakMap,N=new WeakMap,E={},W={},O=new WeakMap,H=[],F=null,G=!1,D=null,R=null,I=null,V=null,L=null,S=null,_=null,w=new Q8(0,0,0),y=0,z=!1,M=null,A=null,f=null,b=null,d=null,i=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),m=!1,e=0,u=J.getParameter(J.VERSION);if(u.indexOf("WebGL")!==-1)e=parseFloat(/^WebGL (\d)/.exec(u)[1]),m=e>=1;else if(u.indexOf("OpenGL ES")!==-1)e=parseFloat(/^OpenGL ES (\d)/.exec(u)[1]),m=e>=2;let $0=null,E0={},V0=J.getParameter(J.SCISSOR_BOX),T0=J.getParameter(J.VIEWPORT),n=new X8().fromArray(V0),X0=new X8().fromArray(T0);function k0(v,D0,Q0,U0){let P0=new Uint8Array(4),_0=J.createTexture();J.bindTexture(v,_0),J.texParameteri(v,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(v,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let l0=0;l0<Q0;l0++)if(v===J.TEXTURE_3D||v===J.TEXTURE_2D_ARRAY)J.texImage3D(D0,0,J.RGBA,1,1,U0,0,J.RGBA,J.UNSIGNED_BYTE,P0);else J.texImage2D(D0+l0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,P0);return _0}let G0={};G0[J.TEXTURE_2D]=k0(J.TEXTURE_2D,J.TEXTURE_2D,1),G0[J.TEXTURE_CUBE_MAP]=k0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),G0[J.TEXTURE_2D_ARRAY]=k0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),G0[J.TEXTURE_3D]=k0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),U.setClear(0,0,0,1),Y.setClear(1),X.setClear(0),N0(J.DEPTH_TEST),Y.setFunc(B7),l(!1),p(AQ),N0(J.CULL_FACE),B0(g9);function N0(v){if(E[v]!==!0)J.enable(v),E[v]=!0}function H0(v){if(E[v]!==!1)J.disable(v),E[v]=!1}function x0(v,D0){if(W[v]!==D0){if(J.bindFramebuffer(v,D0),W[v]=D0,v===J.DRAW_FRAMEBUFFER)W[J.FRAMEBUFFER]=D0;if(v===J.FRAMEBUFFER)W[J.DRAW_FRAMEBUFFER]=D0;return!0}return!1}function f0(v,D0){let Q0=H,U0=!1;if(v){if(Q0=O.get(D0),Q0===void 0)Q0=[],O.set(D0,Q0);let P0=v.textures;if(Q0.length!==P0.length||Q0[0]!==J.COLOR_ATTACHMENT0){for(let _0=0,l0=P0.length;_0<l0;_0++)Q0[_0]=J.COLOR_ATTACHMENT0+_0;Q0.length=P0.length,U0=!0}}else if(Q0[0]!==J.BACK)Q0[0]=J.BACK,U0=!0;if(U0)J.drawBuffers(Q0)}function a(v){if(F!==v)return J.useProgram(v),F=v,!0;return!1}let q0={[m6]:J.FUNC_ADD,[fZ]:J.FUNC_SUBTRACT,[xZ]:J.FUNC_REVERSE_SUBTRACT};q0[bZ]=J.MIN,q0[hZ]=J.MAX;let C={[gZ]:J.ZERO,[pZ]:J.ONE,[mZ]:J.SRC_COLOR,[uZ]:J.SRC_ALPHA,[oZ]:J.SRC_ALPHA_SATURATE,[nZ]:J.DST_COLOR,[cZ]:J.DST_ALPHA,[dZ]:J.ONE_MINUS_SRC_COLOR,[lZ]:J.ONE_MINUS_SRC_ALPHA,[iZ]:J.ONE_MINUS_DST_COLOR,[sZ]:J.ONE_MINUS_DST_ALPHA,[aZ]:J.CONSTANT_COLOR,[rZ]:J.ONE_MINUS_CONSTANT_COLOR,[tZ]:J.CONSTANT_ALPHA,[eZ]:J.ONE_MINUS_CONSTANT_ALPHA};function B0(v,D0,Q0,U0,P0,_0,l0,t0,R8,K8){if(v===g9){if(G===!0)H0(J.BLEND),G=!1;return}if(G===!1)N0(J.BLEND),G=!0;if(v!==vZ){if(v!==D||K8!==z){if(R!==m6||L!==m6)J.blendEquation(J.FUNC_ADD),R=m6,L=m6;if(K8)switch(v){case z7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case SQ:J.blendFunc(J.ONE,J.ONE);break;case jQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case yQ:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}else switch(v){case z7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case SQ:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case jQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case yQ:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}I=null,V=null,S=null,_=null,w.set(0,0,0),y=0,D=v,z=K8}return}if(P0=P0||D0,_0=_0||Q0,l0=l0||U0,D0!==R||P0!==L)J.blendEquationSeparate(q0[D0],q0[P0]),R=D0,L=P0;if(Q0!==I||U0!==V||_0!==S||l0!==_)J.blendFuncSeparate(C[Q0],C[U0],C[_0],C[l0]),I=Q0,V=U0,S=_0,_=l0;if(t0.equals(w)===!1||R8!==y)J.blendColor(t0.r,t0.g,t0.b,R8),w.copy(t0),y=R8;D=v,z=!1}function Z0(v,D0){v.side===b8?H0(J.CULL_FACE):N0(J.CULL_FACE);let Q0=v.side===d8;if(D0)Q0=!Q0;l(Q0),v.blending===z7&&v.transparent===!1?B0(g9):B0(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),Y.setFunc(v.depthFunc),Y.setTest(v.depthTest),Y.setMask(v.depthWrite),U.setMask(v.colorWrite);let U0=v.stencilWrite;if(X.setTest(U0),U0)X.setMask(v.stencilWriteMask),X.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),X.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass);J0(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?N0(J.SAMPLE_ALPHA_TO_COVERAGE):H0(J.SAMPLE_ALPHA_TO_COVERAGE)}function l(v){if(M!==v){if(v)J.frontFace(J.CW);else J.frontFace(J.CCW);M=v}}function p(v){if(v!==jZ){if(N0(J.CULL_FACE),v!==A)if(v===AQ)J.cullFace(J.BACK);else if(v===yZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else H0(J.CULL_FACE);A=v}function C0(v){if(v!==f){if(m)J.lineWidth(v);f=v}}function J0(v,D0,Q0){if(v){if(N0(J.POLYGON_OFFSET_FILL),b!==D0||d!==Q0)J.polygonOffset(D0,Q0),b=D0,d=Q0}else H0(J.POLYGON_OFFSET_FILL)}function M0(v){if(v)N0(J.SCISSOR_TEST);else H0(J.SCISSOR_TEST)}function T(v){if(v===void 0)v=J.TEXTURE0+i-1;if($0!==v)J.activeTexture(v),$0=v}function k(v,D0,Q0){if(Q0===void 0)if($0===null)Q0=J.TEXTURE0+i-1;else Q0=$0;let U0=E0[Q0];if(U0===void 0)U0={type:void 0,texture:void 0},E0[Q0]=U0;if(U0.type!==v||U0.texture!==D0){if($0!==Q0)J.activeTexture(Q0),$0=Q0;J.bindTexture(v,D0||G0[v]),U0.type=v,U0.texture=D0}}function g(){let v=E0[$0];if(v!==void 0&&v.type!==void 0)J.bindTexture(v.type,null),v.type=void 0,v.texture=void 0}function K0(){try{J.compressedTexImage2D.apply(J,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function Y0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function r(){try{J.texSubImage2D.apply(J,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function b0(){try{J.texSubImage3D.apply(J,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function z0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function w0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function m0(){try{J.texStorage2D.apply(J,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function F0(){try{J.texStorage3D.apply(J,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function A0(){try{J.texImage2D.apply(J,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function p0(){try{J.texImage3D.apply(J,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function d0(v){if(n.equals(v)===!1)J.scissor(v.x,v.y,v.z,v.w),n.copy(v)}function S0(v){if(X0.equals(v)===!1)J.viewport(v.x,v.y,v.z,v.w),X0.copy(v)}function s0(v,D0){let Q0=N.get(D0);if(Q0===void 0)Q0=new WeakMap,N.set(D0,Q0);let U0=Q0.get(v);if(U0===void 0)U0=J.getUniformBlockIndex(D0,v.name),Q0.set(v,U0)}function n0(v,D0){let U0=N.get(D0).get(v);if(q.get(D0)!==U0)J.uniformBlockBinding(D0,U0,v.__bindingPointIndex),q.set(D0,U0)}function q8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),Y.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),E={},$0=null,E0={},W={},O=new WeakMap,H=[],F=null,G=!1,D=null,R=null,I=null,V=null,L=null,S=null,_=null,w=new Q8(0,0,0),y=0,z=!1,M=null,A=null,f=null,b=null,d=null,n.set(0,0,J.canvas.width,J.canvas.height),X0.set(0,0,J.canvas.width,J.canvas.height),U.reset(),Y.reset(),X.reset()}return{buffers:{color:U,depth:Y,stencil:X},enable:N0,disable:H0,bindFramebuffer:x0,drawBuffers:f0,useProgram:a,setBlending:B0,setMaterial:Z0,setFlipSided:l,setCullFace:p,setLineWidth:C0,setPolygonOffset:J0,setScissorTest:M0,activeTexture:T,bindTexture:k,unbindTexture:g,compressedTexImage2D:K0,compressedTexImage3D:Y0,texImage2D:A0,texImage3D:p0,updateUBOMapping:s0,uniformBlockBinding:n0,texStorage2D:m0,texStorage3D:F0,texSubImage2D:r,texSubImage3D:b0,compressedTexSubImage2D:z0,compressedTexSubImage3D:w0,scissor:d0,viewport:S0,reset:q8}}function hq(J,Q,$,Z,K,U,Y){let X=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,q=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),N=new R0,E=new WeakMap,W,O=new WeakMap,H=!1;try{H=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function F(T,k){return H?new OffscreenCanvas(T,k):G7("canvas")}function G(T,k,g){let K0=1,Y0=M0(T);if(Y0.width>g||Y0.height>g)K0=g/Math.max(Y0.width,Y0.height);if(K0<1)if(typeof HTMLImageElement!=="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&T instanceof VideoFrame){let r=Math.floor(K0*Y0.width),b0=Math.floor(K0*Y0.height);if(W===void 0)W=F(r,b0);let z0=k?F(r,b0):W;return z0.width=r,z0.height=b0,z0.getContext("2d").drawImage(T,0,0,r,b0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y0.width+"x"+Y0.height+") to ("+r+"x"+b0+")."),z0}else{if("data"in T)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y0.width+"x"+Y0.height+").");return T}return T}function D(T){return T.generateMipmaps}function R(T){J.generateMipmap(T)}function I(T){if(T.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function V(T,k,g,K0,Y0=!1){if(T!==null){if(J[T]!==void 0)return J[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let r=k;if(k===J.RED){if(g===J.FLOAT)r=J.R32F;if(g===J.HALF_FLOAT)r=J.R16F;if(g===J.UNSIGNED_BYTE)r=J.R8}if(k===J.RED_INTEGER){if(g===J.UNSIGNED_BYTE)r=J.R8UI;if(g===J.UNSIGNED_SHORT)r=J.R16UI;if(g===J.UNSIGNED_INT)r=J.R32UI;if(g===J.BYTE)r=J.R8I;if(g===J.SHORT)r=J.R16I;if(g===J.INT)r=J.R32I}if(k===J.RG){if(g===J.FLOAT)r=J.RG32F;if(g===J.HALF_FLOAT)r=J.RG16F;if(g===J.UNSIGNED_BYTE)r=J.RG8}if(k===J.RG_INTEGER){if(g===J.UNSIGNED_BYTE)r=J.RG8UI;if(g===J.UNSIGNED_SHORT)r=J.RG16UI;if(g===J.UNSIGNED_INT)r=J.RG32UI;if(g===J.BYTE)r=J.RG8I;if(g===J.SHORT)r=J.RG16I;if(g===J.INT)r=J.RG32I}if(k===J.RGB_INTEGER){if(g===J.UNSIGNED_BYTE)r=J.RGB8UI;if(g===J.UNSIGNED_SHORT)r=J.RGB16UI;if(g===J.UNSIGNED_INT)r=J.RGB32UI;if(g===J.BYTE)r=J.RGB8I;if(g===J.SHORT)r=J.RGB16I;if(g===J.INT)r=J.RGB32I}if(k===J.RGBA_INTEGER){if(g===J.UNSIGNED_BYTE)r=J.RGBA8UI;if(g===J.UNSIGNED_SHORT)r=J.RGBA16UI;if(g===J.UNSIGNED_INT)r=J.RGBA32UI;if(g===J.BYTE)r=J.RGBA8I;if(g===J.SHORT)r=J.RGBA16I;if(g===J.INT)r=J.RGBA32I}if(k===J.RGB){if(g===J.UNSIGNED_INT_5_9_9_9_REV)r=J.RGB9_E5}if(k===J.RGBA){let b0=Y0?O$:U8.getTransfer(K0);if(g===J.FLOAT)r=J.RGBA32F;if(g===J.HALF_FLOAT)r=J.RGBA16F;if(g===J.UNSIGNED_BYTE)r=b0===F8?J.SRGB8_ALPHA8:J.RGBA8;if(g===J.UNSIGNED_SHORT_4_4_4_4)r=J.RGBA4;if(g===J.UNSIGNED_SHORT_5_5_5_1)r=J.RGB5_A1}if(r===J.R16F||r===J.R32F||r===J.RG16F||r===J.RG32F||r===J.RGBA16F||r===J.RGBA32F)Q.get("EXT_color_buffer_float");return r}function L(T,k){let g;if(T){if(k===null||k===c6||k===s6)g=J.DEPTH24_STENCIL8;else if(k===m9)g=J.DEPTH32F_STENCIL8;else if(k===C7)g=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(k===null||k===c6||k===s6)g=J.DEPTH_COMPONENT24;else if(k===m9)g=J.DEPTH_COMPONENT32F;else if(k===C7)g=J.DEPTH_COMPONENT16;return g}function S(T,k){if(D(T)===!0||T.isFramebufferTexture&&T.minFilter!==u6&&T.minFilter!==K6)return Math.log2(Math.max(k.width,k.height))+1;else if(T.mipmaps!==void 0&&T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return k.mipmaps.length;else return 1}function _(T){let k=T.target;if(k.removeEventListener("dispose",_),y(k),k.isVideoTexture)E.delete(k)}function w(T){let k=T.target;k.removeEventListener("dispose",w),M(k)}function y(T){let k=Z.get(T);if(k.__webglInit===void 0)return;let g=T.source,K0=O.get(g);if(K0){let Y0=K0[k.__cacheKey];if(Y0.usedTimes--,Y0.usedTimes===0)z(T);if(Object.keys(K0).length===0)O.delete(g)}Z.remove(T)}function z(T){let k=Z.get(T);J.deleteTexture(k.__webglTexture);let g=T.source,K0=O.get(g);delete K0[k.__cacheKey],Y.memory.textures--}function M(T){let k=Z.get(T);if(T.depthTexture)T.depthTexture.dispose(),Z.remove(T.depthTexture);if(T.isWebGLCubeRenderTarget)for(let K0=0;K0<6;K0++){if(Array.isArray(k.__webglFramebuffer[K0]))for(let Y0=0;Y0<k.__webglFramebuffer[K0].length;Y0++)J.deleteFramebuffer(k.__webglFramebuffer[K0][Y0]);else J.deleteFramebuffer(k.__webglFramebuffer[K0]);if(k.__webglDepthbuffer)J.deleteRenderbuffer(k.__webglDepthbuffer[K0])}else{if(Array.isArray(k.__webglFramebuffer))for(let K0=0;K0<k.__webglFramebuffer.length;K0++)J.deleteFramebuffer(k.__webglFramebuffer[K0]);else J.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer)J.deleteRenderbuffer(k.__webglDepthbuffer);if(k.__webglMultisampledFramebuffer)J.deleteFramebuffer(k.__webglMultisampledFramebuffer);if(k.__webglColorRenderbuffer){for(let K0=0;K0<k.__webglColorRenderbuffer.length;K0++)if(k.__webglColorRenderbuffer[K0])J.deleteRenderbuffer(k.__webglColorRenderbuffer[K0])}if(k.__webglDepthRenderbuffer)J.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let g=T.textures;for(let K0=0,Y0=g.length;K0<Y0;K0++){let r=Z.get(g[K0]);if(r.__webglTexture)J.deleteTexture(r.__webglTexture),Y.memory.textures--;Z.remove(g[K0])}Z.remove(T)}let A=0;function f(){A=0}function b(){let T=A;if(T>=K.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+K.maxTextures);return A+=1,T}function d(T){let k=[];return k.push(T.wrapS),k.push(T.wrapT),k.push(T.wrapR||0),k.push(T.magFilter),k.push(T.minFilter),k.push(T.anisotropy),k.push(T.internalFormat),k.push(T.format),k.push(T.type),k.push(T.generateMipmaps),k.push(T.premultiplyAlpha),k.push(T.flipY),k.push(T.unpackAlignment),k.push(T.colorSpace),k.join()}function i(T,k){let g=Z.get(T);if(T.isVideoTexture)C0(T);if(T.isRenderTargetTexture===!1&&T.version>0&&g.__version!==T.version){let K0=T.image;if(K0===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K0.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X0(g,T,k);return}}$.bindTexture(J.TEXTURE_2D,g.__webglTexture,J.TEXTURE0+k)}function m(T,k){let g=Z.get(T);if(T.version>0&&g.__version!==T.version){X0(g,T,k);return}$.bindTexture(J.TEXTURE_2D_ARRAY,g.__webglTexture,J.TEXTURE0+k)}function e(T,k){let g=Z.get(T);if(T.version>0&&g.__version!==T.version){X0(g,T,k);return}$.bindTexture(J.TEXTURE_3D,g.__webglTexture,J.TEXTURE0+k)}function u(T,k){let g=Z.get(T);if(T.version>0&&g.__version!==T.version){k0(g,T,k);return}$.bindTexture(J.TEXTURE_CUBE_MAP,g.__webglTexture,J.TEXTURE0+k)}let $0={[I7]:J.REPEAT,[qK]:J.CLAMP_TO_EDGE,[EK]:J.MIRRORED_REPEAT},E0={[u6]:J.NEAREST,[WK]:J.NEAREST_MIPMAP_NEAREST,[L7]:J.NEAREST_MIPMAP_LINEAR,[K6]:J.LINEAR,[zJ]:J.LINEAR_MIPMAP_NEAREST,[l6]:J.LINEAR_MIPMAP_LINEAR},V0={[LK]:J.NEVER,[SK]:J.ALWAYS,[CK]:J.LESS,[H$]:J.LEQUAL,[PK]:J.EQUAL,[TK]:J.GEQUAL,[wK]:J.GREATER,[AK]:J.NOTEQUAL};function T0(T,k){if(k.type===m9&&Q.has("OES_texture_float_linear")===!1&&(k.magFilter===K6||k.magFilter===zJ||k.magFilter===L7||k.magFilter===l6||k.minFilter===K6||k.minFilter===zJ||k.minFilter===L7||k.minFilter===l6))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(T,J.TEXTURE_WRAP_S,$0[k.wrapS]),J.texParameteri(T,J.TEXTURE_WRAP_T,$0[k.wrapT]),T===J.TEXTURE_3D||T===J.TEXTURE_2D_ARRAY)J.texParameteri(T,J.TEXTURE_WRAP_R,$0[k.wrapR]);if(J.texParameteri(T,J.TEXTURE_MAG_FILTER,E0[k.magFilter]),J.texParameteri(T,J.TEXTURE_MIN_FILTER,E0[k.minFilter]),k.compareFunction)J.texParameteri(T,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(T,J.TEXTURE_COMPARE_FUNC,V0[k.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===u6)return;if(k.minFilter!==L7&&k.minFilter!==l6)return;if(k.type===m9&&Q.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||Z.get(k).__currentAnisotropy){let g=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(T,g.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,K.getMaxAnisotropy())),Z.get(k).__currentAnisotropy=k.anisotropy}}}function n(T,k){let g=!1;if(T.__webglInit===void 0)T.__webglInit=!0,k.addEventListener("dispose",_);let K0=k.source,Y0=O.get(K0);if(Y0===void 0)Y0={},O.set(K0,Y0);let r=d(k);if(r!==T.__cacheKey){if(Y0[r]===void 0)Y0[r]={texture:J.createTexture(),usedTimes:0},Y.memory.textures++,g=!0;Y0[r].usedTimes++;let b0=Y0[T.__cacheKey];if(b0!==void 0){if(Y0[T.__cacheKey].usedTimes--,b0.usedTimes===0)z(k)}T.__cacheKey=r,T.__webglTexture=Y0[r].texture}return g}function X0(T,k,g){let K0=J.TEXTURE_2D;if(k.isDataArrayTexture||k.isCompressedArrayTexture)K0=J.TEXTURE_2D_ARRAY;if(k.isData3DTexture)K0=J.TEXTURE_3D;let Y0=n(T,k),r=k.source;$.bindTexture(K0,T.__webglTexture,J.TEXTURE0+g);let b0=Z.get(r);if(r.version!==b0.__version||Y0===!0){$.activeTexture(J.TEXTURE0+g);let z0=U8.getPrimaries(U8.workingColorSpace),w0=k.colorSpace===U6?null:U8.getPrimaries(k.colorSpace),m0=k.colorSpace===U6||z0===w0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,k.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,k.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,m0);let F0=G(k.image,!1,K.maxTextureSize);F0=J0(k,F0);let A0=U.convert(k.format,k.colorSpace),p0=U.convert(k.type),d0=V(k.internalFormat,A0,p0,k.colorSpace,k.isVideoTexture);T0(K0,k);let S0,s0=k.mipmaps,n0=k.isVideoTexture!==!0,q8=b0.__version===void 0||Y0===!0,v=r.dataReady,D0=S(k,F0);if(k.isDepthTexture){if(d0=L(k.format===w7,k.type),q8)if(n0)$.texStorage2D(J.TEXTURE_2D,1,d0,F0.width,F0.height);else $.texImage2D(J.TEXTURE_2D,0,d0,F0.width,F0.height,0,A0,p0,null)}else if(k.isDataTexture)if(s0.length>0){if(n0&&q8)$.texStorage2D(J.TEXTURE_2D,D0,d0,s0[0].width,s0[0].height);for(let Q0=0,U0=s0.length;Q0<U0;Q0++)if(S0=s0[Q0],n0){if(v)$.texSubImage2D(J.TEXTURE_2D,Q0,0,0,S0.width,S0.height,A0,p0,S0.data)}else $.texImage2D(J.TEXTURE_2D,Q0,d0,S0.width,S0.height,0,A0,p0,S0.data);k.generateMipmaps=!1}else if(n0){if(q8)$.texStorage2D(J.TEXTURE_2D,D0,d0,F0.width,F0.height);if(v)$.texSubImage2D(J.TEXTURE_2D,0,0,0,F0.width,F0.height,A0,p0,F0.data)}else $.texImage2D(J.TEXTURE_2D,0,d0,F0.width,F0.height,0,A0,p0,F0.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){if(n0&&q8)$.texStorage3D(J.TEXTURE_2D_ARRAY,D0,d0,s0[0].width,s0[0].height,F0.depth);for(let Q0=0,U0=s0.length;Q0<U0;Q0++)if(S0=s0[Q0],k.format!==O9)if(A0!==null)if(n0){if(v)if(k.layerUpdates.size>0){let P0=u$(S0.width,S0.height,k.format,k.type);for(let _0 of k.layerUpdates){let l0=S0.data.subarray(_0*P0/S0.data.BYTES_PER_ELEMENT,(_0+1)*P0/S0.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Q0,0,0,_0,S0.width,S0.height,1,A0,l0)}k.clearLayerUpdates()}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Q0,0,0,0,S0.width,S0.height,F0.depth,A0,S0.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,Q0,d0,S0.width,S0.height,F0.depth,0,S0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(n0){if(v)$.texSubImage3D(J.TEXTURE_2D_ARRAY,Q0,0,0,0,S0.width,S0.height,F0.depth,A0,p0,S0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,Q0,d0,S0.width,S0.height,F0.depth,0,A0,p0,S0.data)}else{if(n0&&q8)$.texStorage2D(J.TEXTURE_2D,D0,d0,s0[0].width,s0[0].height);for(let Q0=0,U0=s0.length;Q0<U0;Q0++)if(S0=s0[Q0],k.format!==O9)if(A0!==null)if(n0){if(v)$.compressedTexSubImage2D(J.TEXTURE_2D,Q0,0,0,S0.width,S0.height,A0,S0.data)}else $.compressedTexImage2D(J.TEXTURE_2D,Q0,d0,S0.width,S0.height,0,S0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(n0){if(v)$.texSubImage2D(J.TEXTURE_2D,Q0,0,0,S0.width,S0.height,A0,p0,S0.data)}else $.texImage2D(J.TEXTURE_2D,Q0,d0,S0.width,S0.height,0,A0,p0,S0.data)}else if(k.isDataArrayTexture)if(n0){if(q8)$.texStorage3D(J.TEXTURE_2D_ARRAY,D0,d0,F0.width,F0.height,F0.depth);if(v)if(k.layerUpdates.size>0){let Q0=u$(F0.width,F0.height,k.format,k.type);for(let U0 of k.layerUpdates){let P0=F0.data.subarray(U0*Q0/F0.data.BYTES_PER_ELEMENT,(U0+1)*Q0/F0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,U0,F0.width,F0.height,1,A0,p0,P0)}k.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,F0.width,F0.height,F0.depth,A0,p0,F0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,d0,F0.width,F0.height,F0.depth,0,A0,p0,F0.data);else if(k.isData3DTexture)if(n0){if(q8)$.texStorage3D(J.TEXTURE_3D,D0,d0,F0.width,F0.height,F0.depth);if(v)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,F0.width,F0.height,F0.depth,A0,p0,F0.data)}else $.texImage3D(J.TEXTURE_3D,0,d0,F0.width,F0.height,F0.depth,0,A0,p0,F0.data);else if(k.isFramebufferTexture){if(q8)if(n0)$.texStorage2D(J.TEXTURE_2D,D0,d0,F0.width,F0.height);else{let{width:Q0,height:U0}=F0;for(let P0=0;P0<D0;P0++)$.texImage2D(J.TEXTURE_2D,P0,d0,Q0,U0,0,A0,p0,null),Q0>>=1,U0>>=1}}else if(s0.length>0){if(n0&&q8){let Q0=M0(s0[0]);$.texStorage2D(J.TEXTURE_2D,D0,d0,Q0.width,Q0.height)}for(let Q0=0,U0=s0.length;Q0<U0;Q0++)if(S0=s0[Q0],n0){if(v)$.texSubImage2D(J.TEXTURE_2D,Q0,0,0,A0,p0,S0)}else $.texImage2D(J.TEXTURE_2D,Q0,d0,A0,p0,S0);k.generateMipmaps=!1}else if(n0){if(q8){let Q0=M0(F0);$.texStorage2D(J.TEXTURE_2D,D0,d0,Q0.width,Q0.height)}if(v)$.texSubImage2D(J.TEXTURE_2D,0,0,0,A0,p0,F0)}else $.texImage2D(J.TEXTURE_2D,0,d0,A0,p0,F0);if(D(k))R(K0);if(b0.__version=r.version,k.onUpdate)k.onUpdate(k)}T.__version=k.version}function k0(T,k,g){if(k.image.length!==6)return;let K0=n(T,k),Y0=k.source;$.bindTexture(J.TEXTURE_CUBE_MAP,T.__webglTexture,J.TEXTURE0+g);let r=Z.get(Y0);if(Y0.version!==r.__version||K0===!0){$.activeTexture(J.TEXTURE0+g);let b0=U8.getPrimaries(U8.workingColorSpace),z0=k.colorSpace===U6?null:U8.getPrimaries(k.colorSpace),w0=k.colorSpace===U6||b0===z0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,k.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,k.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,w0);let m0=k.isCompressedTexture||k.image[0].isCompressedTexture,F0=k.image[0]&&k.image[0].isDataTexture,A0=[];for(let U0=0;U0<6;U0++){if(!m0&&!F0)A0[U0]=G(k.image[U0],!0,K.maxCubemapSize);else A0[U0]=F0?k.image[U0].image:k.image[U0];A0[U0]=J0(k,A0[U0])}let p0=A0[0],d0=U.convert(k.format,k.colorSpace),S0=U.convert(k.type),s0=V(k.internalFormat,d0,S0,k.colorSpace),n0=k.isVideoTexture!==!0,q8=r.__version===void 0||K0===!0,v=Y0.dataReady,D0=S(k,p0);T0(J.TEXTURE_CUBE_MAP,k);let Q0;if(m0){if(n0&&q8)$.texStorage2D(J.TEXTURE_CUBE_MAP,D0,s0,p0.width,p0.height);for(let U0=0;U0<6;U0++){Q0=A0[U0].mipmaps;for(let P0=0;P0<Q0.length;P0++){let _0=Q0[P0];if(k.format!==O9)if(d0!==null)if(n0){if(v)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+U0,P0,0,0,_0.width,_0.height,d0,_0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+U0,P0,s0,_0.width,_0.height,0,_0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(n0){if(v)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+U0,P0,0,0,_0.width,_0.height,d0,S0,_0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+U0,P0,s0,_0.width,_0.height,0,d0,S0,_0.data)}}}else{if(Q0=k.mipmaps,n0&&q8){if(Q0.length>0)D0++;let U0=M0(A0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,D0,s0,U0.width,U0.height)}for(let U0=0;U0<6;U0++)if(F0){if(n0){if(v)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+U0,0,0,0,A0[U0].width,A0[U0].height,d0,S0,A0[U0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+U0,0,s0,A0[U0].width,A0[U0].height,0,d0,S0,A0[U0].data);for(let P0=0;P0<Q0.length;P0++){let l0=Q0[P0].image[U0].image;if(n0){if(v)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+U0,P0+1,0,0,l0.width,l0.height,d0,S0,l0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+U0,P0+1,s0,l0.width,l0.height,0,d0,S0,l0.data)}}else{if(n0){if(v)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+U0,0,0,0,d0,S0,A0[U0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+U0,0,s0,d0,S0,A0[U0]);for(let P0=0;P0<Q0.length;P0++){let _0=Q0[P0];if(n0){if(v)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+U0,P0+1,0,0,d0,S0,_0.image[U0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+U0,P0+1,s0,d0,S0,_0.image[U0])}}}if(D(k))R(J.TEXTURE_CUBE_MAP);if(r.__version=Y0.version,k.onUpdate)k.onUpdate(k)}T.__version=k.version}function G0(T,k,g,K0,Y0,r){let b0=U.convert(g.format,g.colorSpace),z0=U.convert(g.type),w0=V(g.internalFormat,b0,z0,g.colorSpace),m0=Z.get(k),F0=Z.get(g);if(F0.__renderTarget=k,!m0.__hasExternalTextures){let A0=Math.max(1,k.width>>r),p0=Math.max(1,k.height>>r);if(Y0===J.TEXTURE_3D||Y0===J.TEXTURE_2D_ARRAY)$.texImage3D(Y0,r,w0,A0,p0,k.depth,0,b0,z0,null);else $.texImage2D(Y0,r,w0,A0,p0,0,b0,z0,null)}if($.bindFramebuffer(J.FRAMEBUFFER,T),p(k))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,K0,Y0,F0.__webglTexture,0,l(k));else if(Y0===J.TEXTURE_2D||Y0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&Y0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,K0,Y0,F0.__webglTexture,r);$.bindFramebuffer(J.FRAMEBUFFER,null)}function N0(T,k,g){if(J.bindRenderbuffer(J.RENDERBUFFER,T),k.depthBuffer){let K0=k.depthTexture,Y0=K0&&K0.isDepthTexture?K0.type:null,r=L(k.stencilBuffer,Y0),b0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,z0=l(k);if(p(k))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,z0,r,k.width,k.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,z0,r,k.width,k.height);else J.renderbufferStorage(J.RENDERBUFFER,r,k.width,k.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,b0,J.RENDERBUFFER,T)}else{let K0=k.textures;for(let Y0=0;Y0<K0.length;Y0++){let r=K0[Y0],b0=U.convert(r.format,r.colorSpace),z0=U.convert(r.type),w0=V(r.internalFormat,b0,z0,r.colorSpace),m0=l(k);if(g&&p(k)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,m0,w0,k.width,k.height);else if(p(k))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,m0,w0,k.width,k.height);else J.renderbufferStorage(J.RENDERBUFFER,w0,k.width,k.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function H0(T,k){if(k&&k.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if($.bindFramebuffer(J.FRAMEBUFFER,T),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K0=Z.get(k.depthTexture);if(K0.__renderTarget=k,!K0.__webglTexture||k.depthTexture.image.width!==k.width||k.depthTexture.image.height!==k.height)k.depthTexture.image.width=k.width,k.depthTexture.image.height=k.height,k.depthTexture.needsUpdate=!0;i(k.depthTexture,0);let Y0=K0.__webglTexture,r=l(k);if(k.depthTexture.format===BJ)if(p(k))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,Y0,0,r);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,Y0,0);else if(k.depthTexture.format===w7)if(p(k))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,Y0,0,r);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,Y0,0);else throw new Error("Unknown depthTexture format")}function x0(T){let k=Z.get(T),g=T.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==T.depthTexture){let K0=T.depthTexture;if(k.__depthDisposeCallback)k.__depthDisposeCallback();if(K0){let Y0=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,K0.removeEventListener("dispose",Y0)};K0.addEventListener("dispose",Y0),k.__depthDisposeCallback=Y0}k.__boundDepthTexture=K0}if(T.depthTexture&&!k.__autoAllocateDepthBuffer){if(g)throw new Error("target.depthTexture not supported in Cube render targets");H0(k.__webglFramebuffer,T)}else if(g){k.__webglDepthbuffer=[];for(let K0=0;K0<6;K0++)if($.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer[K0]),k.__webglDepthbuffer[K0]===void 0)k.__webglDepthbuffer[K0]=J.createRenderbuffer(),N0(k.__webglDepthbuffer[K0],T,!1);else{let Y0=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,r=k.__webglDepthbuffer[K0];J.bindRenderbuffer(J.RENDERBUFFER,r),J.framebufferRenderbuffer(J.FRAMEBUFFER,Y0,J.RENDERBUFFER,r)}}else if($.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=J.createRenderbuffer(),N0(k.__webglDepthbuffer,T,!1);else{let K0=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Y0=k.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,Y0),J.framebufferRenderbuffer(J.FRAMEBUFFER,K0,J.RENDERBUFFER,Y0)}$.bindFramebuffer(J.FRAMEBUFFER,null)}function f0(T,k,g){let K0=Z.get(T);if(k!==void 0)G0(K0.__webglFramebuffer,T,T.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(g!==void 0)x0(T)}function a(T){let k=T.texture,g=Z.get(T),K0=Z.get(k);T.addEventListener("dispose",w);let Y0=T.textures,r=T.isWebGLCubeRenderTarget===!0,b0=Y0.length>1;if(!b0){if(K0.__webglTexture===void 0)K0.__webglTexture=J.createTexture();K0.__version=k.version,Y.memory.textures++}if(r){g.__webglFramebuffer=[];for(let z0=0;z0<6;z0++)if(k.mipmaps&&k.mipmaps.length>0){g.__webglFramebuffer[z0]=[];for(let w0=0;w0<k.mipmaps.length;w0++)g.__webglFramebuffer[z0][w0]=J.createFramebuffer()}else g.__webglFramebuffer[z0]=J.createFramebuffer()}else{if(k.mipmaps&&k.mipmaps.length>0){g.__webglFramebuffer=[];for(let z0=0;z0<k.mipmaps.length;z0++)g.__webglFramebuffer[z0]=J.createFramebuffer()}else g.__webglFramebuffer=J.createFramebuffer();if(b0)for(let z0=0,w0=Y0.length;z0<w0;z0++){let m0=Z.get(Y0[z0]);if(m0.__webglTexture===void 0)m0.__webglTexture=J.createTexture(),Y.memory.textures++}if(T.samples>0&&p(T)===!1){g.__webglMultisampledFramebuffer=J.createFramebuffer(),g.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,g.__webglMultisampledFramebuffer);for(let z0=0;z0<Y0.length;z0++){let w0=Y0[z0];g.__webglColorRenderbuffer[z0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,g.__webglColorRenderbuffer[z0]);let m0=U.convert(w0.format,w0.colorSpace),F0=U.convert(w0.type),A0=V(w0.internalFormat,m0,F0,w0.colorSpace,T.isXRRenderTarget===!0),p0=l(T);J.renderbufferStorageMultisample(J.RENDERBUFFER,p0,A0,T.width,T.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+z0,J.RENDERBUFFER,g.__webglColorRenderbuffer[z0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),T.depthBuffer)g.__webglDepthRenderbuffer=J.createRenderbuffer(),N0(g.__webglDepthRenderbuffer,T,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(r){$.bindTexture(J.TEXTURE_CUBE_MAP,K0.__webglTexture),T0(J.TEXTURE_CUBE_MAP,k);for(let z0=0;z0<6;z0++)if(k.mipmaps&&k.mipmaps.length>0)for(let w0=0;w0<k.mipmaps.length;w0++)G0(g.__webglFramebuffer[z0][w0],T,k,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+z0,w0);else G0(g.__webglFramebuffer[z0],T,k,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+z0,0);if(D(k))R(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(b0){for(let z0=0,w0=Y0.length;z0<w0;z0++){let m0=Y0[z0],F0=Z.get(m0);if($.bindTexture(J.TEXTURE_2D,F0.__webglTexture),T0(J.TEXTURE_2D,m0),G0(g.__webglFramebuffer,T,m0,J.COLOR_ATTACHMENT0+z0,J.TEXTURE_2D,0),D(m0))R(J.TEXTURE_2D)}$.unbindTexture()}else{let z0=J.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)z0=T.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(z0,K0.__webglTexture),T0(z0,k),k.mipmaps&&k.mipmaps.length>0)for(let w0=0;w0<k.mipmaps.length;w0++)G0(g.__webglFramebuffer[w0],T,k,J.COLOR_ATTACHMENT0,z0,w0);else G0(g.__webglFramebuffer,T,k,J.COLOR_ATTACHMENT0,z0,0);if(D(k))R(z0);$.unbindTexture()}if(T.depthBuffer)x0(T)}function q0(T){let k=T.textures;for(let g=0,K0=k.length;g<K0;g++){let Y0=k[g];if(D(Y0)){let r=I(T),b0=Z.get(Y0).__webglTexture;$.bindTexture(r,b0),R(r),$.unbindTexture()}}}let C=[],B0=[];function Z0(T){if(T.samples>0){if(p(T)===!1){let{textures:k,width:g,height:K0}=T,Y0=J.COLOR_BUFFER_BIT,r=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,b0=Z.get(T),z0=k.length>1;if(z0)for(let w0=0;w0<k.length;w0++)$.bindFramebuffer(J.FRAMEBUFFER,b0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+w0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,b0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+w0,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,b0.__webglMultisampledFramebuffer),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,b0.__webglFramebuffer);for(let w0=0;w0<k.length;w0++){if(T.resolveDepthBuffer){if(T.depthBuffer)Y0|=J.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)Y0|=J.STENCIL_BUFFER_BIT}if(z0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,b0.__webglColorRenderbuffer[w0]);let m0=Z.get(k[w0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,m0,0)}if(J.blitFramebuffer(0,0,g,K0,0,0,g,K0,Y0,J.NEAREST),q===!0){if(C.length=0,B0.length=0,C.push(J.COLOR_ATTACHMENT0+w0),T.depthBuffer&&T.resolveDepthBuffer===!1)C.push(r),B0.push(r),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,B0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,C)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),z0)for(let w0=0;w0<k.length;w0++){$.bindFramebuffer(J.FRAMEBUFFER,b0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+w0,J.RENDERBUFFER,b0.__webglColorRenderbuffer[w0]);let m0=Z.get(k[w0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,b0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+w0,J.TEXTURE_2D,m0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,b0.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&q){let k=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[k])}}}function l(T){return Math.min(K.maxSamples,T.samples)}function p(T){let k=Z.get(T);return T.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function C0(T){let k=Y.render.frame;if(E.get(T)!==k)E.set(T,k),T.update()}function J0(T,k){let{colorSpace:g,format:K0,type:Y0}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return k;if(g!==A7&&g!==U6)if(U8.getTransfer(g)===F8){if(K0!==O9||Y0!==p9)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",g);return k}function M0(T){if(typeof HTMLImageElement!=="undefined"&&T instanceof HTMLImageElement)N.width=T.naturalWidth||T.width,N.height=T.naturalHeight||T.height;else if(typeof VideoFrame!=="undefined"&&T instanceof VideoFrame)N.width=T.displayWidth,N.height=T.displayHeight;else N.width=T.width,N.height=T.height;return N}this.allocateTextureUnit=b,this.resetTextureUnits=f,this.setTexture2D=i,this.setTexture2DArray=m,this.setTexture3D=e,this.setTextureCube=u,this.rebindTextures=f0,this.setupRenderTarget=a,this.updateRenderTargetMipmap=q0,this.updateMultisampleRenderTarget=Z0,this.setupDepthRenderbuffer=x0,this.setupFrameBufferTexture=G0,this.useMultisampledRTT=p}function gq(J,Q){function $(Z,K=U6){let U,Y=U8.getTransfer(K);if(Z===p9)return J.UNSIGNED_BYTE;if(Z===fQ)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===xQ)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===DK)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===OK)return J.BYTE;if(Z===HK)return J.SHORT;if(Z===C7)return J.UNSIGNED_SHORT;if(Z===vQ)return J.INT;if(Z===c6)return J.UNSIGNED_INT;if(Z===m9)return J.FLOAT;if(Z===P7)return J.HALF_FLOAT;if(Z===FK)return J.ALPHA;if(Z===RK)return J.RGB;if(Z===O9)return J.RGBA;if(Z===GK)return J.LUMINANCE;if(Z===VK)return J.LUMINANCE_ALPHA;if(Z===BJ)return J.DEPTH_COMPONENT;if(Z===w7)return J.DEPTH_STENCIL;if(Z===MK)return J.RED;if(Z===bQ)return J.RED_INTEGER;if(Z===kK)return J.RG;if(Z===hQ)return J.RG_INTEGER;if(Z===gQ)return J.RGBA_INTEGER;if(Z===_J||Z===IJ||Z===LJ||Z===CJ)if(Y===F8)if(U=Q.get("WEBGL_compressed_texture_s3tc_srgb"),U!==null){if(Z===_J)return U.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===IJ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===LJ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===CJ)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(U=Q.get("WEBGL_compressed_texture_s3tc"),U!==null){if(Z===_J)return U.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===IJ)return U.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===LJ)return U.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===CJ)return U.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===pQ||Z===mQ||Z===dQ||Z===uQ)if(U=Q.get("WEBGL_compressed_texture_pvrtc"),U!==null){if(Z===pQ)return U.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===mQ)return U.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===dQ)return U.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===uQ)return U.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===lQ||Z===cQ||Z===sQ)if(U=Q.get("WEBGL_compressed_texture_etc"),U!==null){if(Z===lQ||Z===cQ)return Y===F8?U.COMPRESSED_SRGB8_ETC2:U.COMPRESSED_RGB8_ETC2;if(Z===sQ)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:U.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(Z===nQ||Z===iQ||Z===oQ||Z===aQ||Z===rQ||Z===tQ||Z===eQ||Z===J$||Z===Q$||Z===$$||Z===Z$||Z===K$||Z===U$||Z===Y$)if(U=Q.get("WEBGL_compressed_texture_astc"),U!==null){if(Z===nQ)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:U.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===iQ)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:U.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===oQ)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:U.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===aQ)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:U.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===rQ)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:U.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===tQ)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:U.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===eQ)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:U.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===J$)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:U.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===Q$)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:U.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===$$)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:U.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===Z$)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:U.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===K$)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:U.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===U$)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:U.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===Y$)return Y===F8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:U.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===PJ||Z===X$||Z===N$)if(U=Q.get("EXT_texture_compression_bptc"),U!==null){if(Z===PJ)return Y===F8?U.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:U.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===X$)return U.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===N$)return U.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===zK||Z===q$||Z===E$||Z===W$)if(U=Q.get("EXT_texture_compression_rgtc"),U!==null){if(Z===PJ)return U.COMPRESSED_RED_RGTC1_EXT;if(Z===q$)return U.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===E$)return U.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===W$)return U.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===s6)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var pq={type:"move"};class aJ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new c0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new c0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new c0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,U=null,Y=this._targetRay,X=this._grip,q=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(q&&J.hand){U=!0;for(let F of J.hand.values()){let G=Q.getJointPose(F,$),D=this._getHandJoint(q,F);if(G!==null)D.matrix.fromArray(G.transform.matrix),D.matrix.decompose(D.position,D.rotation,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=G.radius;D.visible=G!==null}let N=q.joints["index-finger-tip"],E=q.joints["thumb-tip"],W=N.position.distanceTo(E.position),O=0.02,H=0.005;if(q.inputState.pinching&&W>O+H)q.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!q.inputState.pinching&&W<=O-H)q.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(X.matrix.fromArray(K.transform.matrix),X.matrix.decompose(X.position,X.rotation,X.scale),X.matrixWorldNeedsUpdate=!0,K.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(K.linearVelocity);else X.hasLinearVelocity=!1;if(K.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(K.angularVelocity);else X.hasAngularVelocity=!1}}if(Y!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(pq)}}}if(Y!==null)Y.visible=Z!==null;if(X!==null)X.visible=K!==null;if(q!==null)q.visible=U!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new c0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var mq=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dq=`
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

}`;class CU{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q,$){if(this.texture===null){let Z=new x8,K=J.properties.get(Z);if(K.__webglTexture=Q.texture,Q.depthNear!==$.depthNear||Q.depthFar!==$.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new H9({vertexShader:mq,fragmentShader:dq,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new j(new H8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class PU extends L9{constructor(J,Q){super();let $=this,Z=null,K=1,U=null,Y="local-floor",X=1,q=null,N=null,E=null,W=null,O=null,H=null,F=new CU,G=Q.getContextAttributes(),D=null,R=null,I=[],V=[],L=new R0,S=null,_=new S8;_.viewport=new X8;let w=new S8;w.viewport=new X8;let y=[_,w],z=new p$,M=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(n){let X0=I[n];if(X0===void 0)X0=new aJ,I[n]=X0;return X0.getTargetRaySpace()},this.getControllerGrip=function(n){let X0=I[n];if(X0===void 0)X0=new aJ,I[n]=X0;return X0.getGripSpace()},this.getHand=function(n){let X0=I[n];if(X0===void 0)X0=new aJ,I[n]=X0;return X0.getHandSpace()};function f(n){let X0=V.indexOf(n.inputSource);if(X0===-1)return;let k0=I[X0];if(k0!==void 0)k0.update(n.inputSource,n.frame,q||U),k0.dispatchEvent({type:n.type,data:n.inputSource})}function b(){Z.removeEventListener("select",f),Z.removeEventListener("selectstart",f),Z.removeEventListener("selectend",f),Z.removeEventListener("squeeze",f),Z.removeEventListener("squeezestart",f),Z.removeEventListener("squeezeend",f),Z.removeEventListener("end",b),Z.removeEventListener("inputsourceschange",d);for(let n=0;n<I.length;n++){let X0=V[n];if(X0===null)continue;V[n]=null,I[n].disconnect(X0)}M=null,A=null,F.reset(),J.setRenderTarget(D),O=null,W=null,E=null,Z=null,R=null,T0.stop(),$.isPresenting=!1,J.setPixelRatio(S),J.setSize(L.width,L.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(n){if(K=n,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(n){if(Y=n,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return q||U},this.setReferenceSpace=function(n){q=n},this.getBaseLayer=function(){return W!==null?W:O},this.getBinding=function(){return E},this.getFrame=function(){return H},this.getSession=function(){return Z},this.setSession=async function(n){if(Z=n,Z!==null){if(D=J.getRenderTarget(),Z.addEventListener("select",f),Z.addEventListener("selectstart",f),Z.addEventListener("selectend",f),Z.addEventListener("squeeze",f),Z.addEventListener("squeezestart",f),Z.addEventListener("squeezeend",f),Z.addEventListener("end",b),Z.addEventListener("inputsourceschange",d),G.xrCompatible!==!0)await Q.makeXRCompatible();if(S=J.getPixelRatio(),J.getSize(L),!(Z.enabledFeatures!==void 0&&Z.enabledFeatures.includes("layers"))){let k0={antialias:G.antialias,alpha:!0,depth:G.depth,stencil:G.stencil,framebufferScaleFactor:K};O=new XRWebGLLayer(Z,Q,k0),Z.updateRenderState({baseLayer:O}),J.setPixelRatio(1),J.setSize(O.framebufferWidth,O.framebufferHeight,!1),R=new C9(O.framebufferWidth,O.framebufferHeight,{format:O9,type:p9,colorSpace:J.outputColorSpace,stencilBuffer:G.stencil})}else{let k0=null,G0=null,N0=null;if(G.depth)N0=G.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,k0=G.stencil?w7:BJ,G0=G.stencil?s6:c6;let H0={colorFormat:Q.RGBA8,depthFormat:N0,scaleFactor:K};E=new XRWebGLBinding(Z,Q),W=E.createProjectionLayer(H0),Z.updateRenderState({layers:[W]}),J.setPixelRatio(1),J.setSize(W.textureWidth,W.textureHeight,!1),R=new C9(W.textureWidth,W.textureHeight,{format:O9,type:p9,depthTexture:new xJ(W.textureWidth,W.textureHeight,G0,void 0,void 0,void 0,void 0,void 0,void 0,k0),stencilBuffer:G.stencil,colorSpace:J.outputColorSpace,samples:G.antialias?4:0,resolveDepthBuffer:W.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(X),q=null,U=await Z.requestReferenceSpace(Y),T0.setContext(Z),T0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return F.getDepthTexture()};function d(n){for(let X0=0;X0<n.removed.length;X0++){let k0=n.removed[X0],G0=V.indexOf(k0);if(G0>=0)V[G0]=null,I[G0].disconnect(k0)}for(let X0=0;X0<n.added.length;X0++){let k0=n.added[X0],G0=V.indexOf(k0);if(G0===-1){for(let H0=0;H0<I.length;H0++)if(H0>=V.length){V.push(k0),G0=H0;break}else if(V[H0]===null){V[H0]=k0,G0=H0;break}if(G0===-1)break}let N0=I[G0];if(N0)N0.connect(k0)}}let i=new P,m=new P;function e(n,X0,k0){i.setFromMatrixPosition(X0.matrixWorld),m.setFromMatrixPosition(k0.matrixWorld);let G0=i.distanceTo(m),N0=X0.projectionMatrix.elements,H0=k0.projectionMatrix.elements,x0=N0[14]/(N0[10]-1),f0=N0[14]/(N0[10]+1),a=(N0[9]+1)/N0[5],q0=(N0[9]-1)/N0[5],C=(N0[8]-1)/N0[0],B0=(H0[8]+1)/H0[0],Z0=x0*C,l=x0*B0,p=G0/(-C+B0),C0=p*-C;if(X0.matrixWorld.decompose(n.position,n.quaternion,n.scale),n.translateX(C0),n.translateZ(p),n.matrixWorld.compose(n.position,n.quaternion,n.scale),n.matrixWorldInverse.copy(n.matrixWorld).invert(),N0[10]===-1)n.projectionMatrix.copy(X0.projectionMatrix),n.projectionMatrixInverse.copy(X0.projectionMatrixInverse);else{let J0=x0+p,M0=f0+p,T=Z0-C0,k=l+(G0-C0),g=a*f0/M0*J0,K0=q0*f0/M0*J0;n.projectionMatrix.makePerspective(T,k,g,K0,J0,M0),n.projectionMatrixInverse.copy(n.projectionMatrix).invert()}}function u(n,X0){if(X0===null)n.matrixWorld.copy(n.matrix);else n.matrixWorld.multiplyMatrices(X0.matrixWorld,n.matrix);n.matrixWorldInverse.copy(n.matrixWorld).invert()}this.updateCamera=function(n){if(Z===null)return;let{near:X0,far:k0}=n;if(F.texture!==null){if(F.depthNear>0)X0=F.depthNear;if(F.depthFar>0)k0=F.depthFar}if(z.near=w.near=_.near=X0,z.far=w.far=_.far=k0,M!==z.near||A!==z.far)Z.updateRenderState({depthNear:z.near,depthFar:z.far}),M=z.near,A=z.far;_.layers.mask=n.layers.mask|2,w.layers.mask=n.layers.mask|4,z.layers.mask=_.layers.mask|w.layers.mask;let G0=n.parent,N0=z.cameras;u(z,G0);for(let H0=0;H0<N0.length;H0++)u(N0[H0],G0);if(N0.length===2)e(z,_,w);else z.projectionMatrix.copy(_.projectionMatrix);$0(n,z,G0)};function $0(n,X0,k0){if(k0===null)n.matrix.copy(X0.matrixWorld);else n.matrix.copy(k0.matrixWorld),n.matrix.invert(),n.matrix.multiply(X0.matrixWorld);if(n.matrix.decompose(n.position,n.quaternion,n.scale),n.updateMatrixWorld(!0),n.projectionMatrix.copy(X0.projectionMatrix),n.projectionMatrixInverse.copy(X0.projectionMatrixInverse),n.isPerspectiveCamera)n.fov=J6*2*Math.atan(1/n.projectionMatrix.elements[5]),n.zoom=1}this.getCamera=function(){return z},this.getFoveation=function(){if(W===null&&O===null)return;return X},this.setFoveation=function(n){if(X=n,W!==null)W.fixedFoveation=n;if(O!==null&&O.fixedFoveation!==void 0)O.fixedFoveation=n},this.hasDepthSensing=function(){return F.texture!==null},this.getDepthSensingMesh=function(){return F.getMesh(z)};let E0=null;function V0(n,X0){if(N=X0.getViewerPose(q||U),H=X0,N!==null){let k0=N.views;if(O!==null)J.setRenderTargetFramebuffer(R,O.framebuffer),J.setRenderTarget(R);let G0=!1;if(k0.length!==z.cameras.length)z.cameras.length=0,G0=!0;for(let H0=0;H0<k0.length;H0++){let x0=k0[H0],f0=null;if(O!==null)f0=O.getViewport(x0);else{let q0=E.getViewSubImage(W,x0);if(f0=q0.viewport,H0===0)J.setRenderTargetTextures(R,q0.colorTexture,W.ignoreDepthValues?void 0:q0.depthStencilTexture),J.setRenderTarget(R)}let a=y[H0];if(a===void 0)a=new S8,a.layers.enable(H0),a.viewport=new X8,y[H0]=a;if(a.matrix.fromArray(x0.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.projectionMatrix.fromArray(x0.projectionMatrix),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.viewport.set(f0.x,f0.y,f0.width,f0.height),H0===0)z.matrix.copy(a.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale);if(G0===!0)z.cameras.push(a)}let N0=Z.enabledFeatures;if(N0&&N0.includes("depth-sensing")){let H0=E.getDepthInformation(k0[0]);if(H0&&H0.isValid&&H0.texture)F.init(J,H0,Z.renderState)}}for(let k0=0;k0<I.length;k0++){let G0=V[k0],N0=I[k0];if(G0!==null&&N0!==void 0)N0.update(G0,X0,q||U)}if(E0)E0(n,X0);if(X0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:X0});H=null}let T0=new RU;T0.setAnimationLoop(V0),this.setAnimationLoop=function(n){E0=n},this.dispose=function(){}}}var R6=new X9,uq=new O8;function lq(J,Q){function $(D,R){if(D.matrixAutoUpdate===!0)D.updateMatrix();R.value.copy(D.matrix)}function Z(D,R){if(R.color.getRGB(D.fogColor.value,z$(J)),R.isFog)D.fogNear.value=R.near,D.fogFar.value=R.far;else if(R.isFogExp2)D.fogDensity.value=R.density}function K(D,R,I,V,L){if(R.isMeshBasicMaterial)U(D,R);else if(R.isMeshLambertMaterial)U(D,R);else if(R.isMeshToonMaterial)U(D,R),W(D,R);else if(R.isMeshPhongMaterial)U(D,R),E(D,R);else if(R.isMeshStandardMaterial){if(U(D,R),O(D,R),R.isMeshPhysicalMaterial)H(D,R,L)}else if(R.isMeshMatcapMaterial)U(D,R),F(D,R);else if(R.isMeshDepthMaterial)U(D,R);else if(R.isMeshDistanceMaterial)U(D,R),G(D,R);else if(R.isMeshNormalMaterial)U(D,R);else if(R.isLineBasicMaterial){if(Y(D,R),R.isLineDashedMaterial)X(D,R)}else if(R.isPointsMaterial)q(D,R,I,V);else if(R.isSpriteMaterial)N(D,R);else if(R.isShadowMaterial)D.color.value.copy(R.color),D.opacity.value=R.opacity;else if(R.isShaderMaterial)R.uniformsNeedUpdate=!1}function U(D,R){if(D.opacity.value=R.opacity,R.color)D.diffuse.value.copy(R.color);if(R.emissive)D.emissive.value.copy(R.emissive).multiplyScalar(R.emissiveIntensity);if(R.map)D.map.value=R.map,$(R.map,D.mapTransform);if(R.alphaMap)D.alphaMap.value=R.alphaMap,$(R.alphaMap,D.alphaMapTransform);if(R.bumpMap){if(D.bumpMap.value=R.bumpMap,$(R.bumpMap,D.bumpMapTransform),D.bumpScale.value=R.bumpScale,R.side===d8)D.bumpScale.value*=-1}if(R.normalMap){if(D.normalMap.value=R.normalMap,$(R.normalMap,D.normalMapTransform),D.normalScale.value.copy(R.normalScale),R.side===d8)D.normalScale.value.negate()}if(R.displacementMap)D.displacementMap.value=R.displacementMap,$(R.displacementMap,D.displacementMapTransform),D.displacementScale.value=R.displacementScale,D.displacementBias.value=R.displacementBias;if(R.emissiveMap)D.emissiveMap.value=R.emissiveMap,$(R.emissiveMap,D.emissiveMapTransform);if(R.specularMap)D.specularMap.value=R.specularMap,$(R.specularMap,D.specularMapTransform);if(R.alphaTest>0)D.alphaTest.value=R.alphaTest;let I=Q.get(R),V=I.envMap,L=I.envMapRotation;if(V){if(D.envMap.value=V,R6.copy(L),R6.x*=-1,R6.y*=-1,R6.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1)R6.y*=-1,R6.z*=-1;D.envMapRotation.value.setFromMatrix4(uq.makeRotationFromEuler(R6)),D.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,D.reflectivity.value=R.reflectivity,D.ior.value=R.ior,D.refractionRatio.value=R.refractionRatio}if(R.lightMap)D.lightMap.value=R.lightMap,D.lightMapIntensity.value=R.lightMapIntensity,$(R.lightMap,D.lightMapTransform);if(R.aoMap)D.aoMap.value=R.aoMap,D.aoMapIntensity.value=R.aoMapIntensity,$(R.aoMap,D.aoMapTransform)}function Y(D,R){if(D.diffuse.value.copy(R.color),D.opacity.value=R.opacity,R.map)D.map.value=R.map,$(R.map,D.mapTransform)}function X(D,R){D.dashSize.value=R.dashSize,D.totalSize.value=R.dashSize+R.gapSize,D.scale.value=R.scale}function q(D,R,I,V){if(D.diffuse.value.copy(R.color),D.opacity.value=R.opacity,D.size.value=R.size*I,D.scale.value=V*0.5,R.map)D.map.value=R.map,$(R.map,D.uvTransform);if(R.alphaMap)D.alphaMap.value=R.alphaMap,$(R.alphaMap,D.alphaMapTransform);if(R.alphaTest>0)D.alphaTest.value=R.alphaTest}function N(D,R){if(D.diffuse.value.copy(R.color),D.opacity.value=R.opacity,D.rotation.value=R.rotation,R.map)D.map.value=R.map,$(R.map,D.mapTransform);if(R.alphaMap)D.alphaMap.value=R.alphaMap,$(R.alphaMap,D.alphaMapTransform);if(R.alphaTest>0)D.alphaTest.value=R.alphaTest}function E(D,R){D.specular.value.copy(R.specular),D.shininess.value=Math.max(R.shininess,0.0001)}function W(D,R){if(R.gradientMap)D.gradientMap.value=R.gradientMap}function O(D,R){if(D.metalness.value=R.metalness,R.metalnessMap)D.metalnessMap.value=R.metalnessMap,$(R.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=R.roughness,R.roughnessMap)D.roughnessMap.value=R.roughnessMap,$(R.roughnessMap,D.roughnessMapTransform);if(R.envMap)D.envMapIntensity.value=R.envMapIntensity}function H(D,R,I){if(D.ior.value=R.ior,R.sheen>0){if(D.sheenColor.value.copy(R.sheenColor).multiplyScalar(R.sheen),D.sheenRoughness.value=R.sheenRoughness,R.sheenColorMap)D.sheenColorMap.value=R.sheenColorMap,$(R.sheenColorMap,D.sheenColorMapTransform);if(R.sheenRoughnessMap)D.sheenRoughnessMap.value=R.sheenRoughnessMap,$(R.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(R.clearcoat>0){if(D.clearcoat.value=R.clearcoat,D.clearcoatRoughness.value=R.clearcoatRoughness,R.clearcoatMap)D.clearcoatMap.value=R.clearcoatMap,$(R.clearcoatMap,D.clearcoatMapTransform);if(R.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=R.clearcoatRoughnessMap,$(R.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(R.clearcoatNormalMap){if(D.clearcoatNormalMap.value=R.clearcoatNormalMap,$(R.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(R.clearcoatNormalScale),R.side===d8)D.clearcoatNormalScale.value.negate()}}if(R.dispersion>0)D.dispersion.value=R.dispersion;if(R.iridescence>0){if(D.iridescence.value=R.iridescence,D.iridescenceIOR.value=R.iridescenceIOR,D.iridescenceThicknessMinimum.value=R.iridescenceThicknessRange[0],D.iridescenceThicknessMaximum.value=R.iridescenceThicknessRange[1],R.iridescenceMap)D.iridescenceMap.value=R.iridescenceMap,$(R.iridescenceMap,D.iridescenceMapTransform);if(R.iridescenceThicknessMap)D.iridescenceThicknessMap.value=R.iridescenceThicknessMap,$(R.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(R.transmission>0){if(D.transmission.value=R.transmission,D.transmissionSamplerMap.value=I.texture,D.transmissionSamplerSize.value.set(I.width,I.height),R.transmissionMap)D.transmissionMap.value=R.transmissionMap,$(R.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=R.thickness,R.thicknessMap)D.thicknessMap.value=R.thicknessMap,$(R.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=R.attenuationDistance,D.attenuationColor.value.copy(R.attenuationColor)}if(R.anisotropy>0){if(D.anisotropyVector.value.set(R.anisotropy*Math.cos(R.anisotropyRotation),R.anisotropy*Math.sin(R.anisotropyRotation)),R.anisotropyMap)D.anisotropyMap.value=R.anisotropyMap,$(R.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=R.specularIntensity,D.specularColor.value.copy(R.specularColor),R.specularColorMap)D.specularColorMap.value=R.specularColorMap,$(R.specularColorMap,D.specularColorMapTransform);if(R.specularIntensityMap)D.specularIntensityMap.value=R.specularIntensityMap,$(R.specularIntensityMap,D.specularIntensityMapTransform)}function F(D,R){if(R.matcap)D.matcap.value=R.matcap}function G(D,R){let I=Q.get(R).light;D.referencePosition.value.setFromMatrixPosition(I.matrixWorld),D.nearDistance.value=I.shadow.camera.near,D.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function cq(J,Q,$,Z){let K={},U={},Y=[],X=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function q(I,V){let L=V.program;Z.uniformBlockBinding(I,L)}function N(I,V){let L=K[I.id];if(L===void 0)F(I),L=E(I),K[I.id]=L,I.addEventListener("dispose",D);let S=V.program;Z.updateUBOMapping(I,S);let _=Q.render.frame;if(U[I.id]!==_)O(I),U[I.id]=_}function E(I){let V=W();I.__bindingPointIndex=V;let L=J.createBuffer(),S=I.__size,_=I.usage;return J.bindBuffer(J.UNIFORM_BUFFER,L),J.bufferData(J.UNIFORM_BUFFER,S,_),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,V,L),L}function W(){for(let I=0;I<X;I++)if(Y.indexOf(I)===-1)return Y.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function O(I){let V=K[I.id],L=I.uniforms,S=I.__cache;J.bindBuffer(J.UNIFORM_BUFFER,V);for(let _=0,w=L.length;_<w;_++){let y=Array.isArray(L[_])?L[_]:[L[_]];for(let z=0,M=y.length;z<M;z++){let A=y[z];if(H(A,_,z,S)===!0){let f=A.__offset,b=Array.isArray(A.value)?A.value:[A.value],d=0;for(let i=0;i<b.length;i++){let m=b[i],e=G(m);if(typeof m==="number"||typeof m==="boolean")A.__data[0]=m,J.bufferSubData(J.UNIFORM_BUFFER,f+d,A.__data);else if(m.isMatrix3)A.__data[0]=m.elements[0],A.__data[1]=m.elements[1],A.__data[2]=m.elements[2],A.__data[3]=0,A.__data[4]=m.elements[3],A.__data[5]=m.elements[4],A.__data[6]=m.elements[5],A.__data[7]=0,A.__data[8]=m.elements[6],A.__data[9]=m.elements[7],A.__data[10]=m.elements[8],A.__data[11]=0;else m.toArray(A.__data,d),d+=e.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,f,A.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function H(I,V,L,S){let _=I.value,w=V+"_"+L;if(S[w]===void 0){if(typeof _==="number"||typeof _==="boolean")S[w]=_;else S[w]=_.clone();return!0}else{let y=S[w];if(typeof _==="number"||typeof _==="boolean"){if(y!==_)return S[w]=_,!0}else if(y.equals(_)===!1)return y.copy(_),!0}return!1}function F(I){let V=I.uniforms,L=0,S=16;for(let w=0,y=V.length;w<y;w++){let z=Array.isArray(V[w])?V[w]:[V[w]];for(let M=0,A=z.length;M<A;M++){let f=z[M],b=Array.isArray(f.value)?f.value:[f.value];for(let d=0,i=b.length;d<i;d++){let m=b[d],e=G(m),u=L%S,$0=u%e.boundary,E0=u+$0;if(L+=$0,E0!==0&&S-E0<e.storage)L+=S-E0;f.__data=new Float32Array(e.storage/Float32Array.BYTES_PER_ELEMENT),f.__offset=L,L+=e.storage}}}let _=L%S;if(_>0)L+=S-_;return I.__size=L,I.__cache={},this}function G(I){let V={boundary:0,storage:0};if(typeof I==="number"||typeof I==="boolean")V.boundary=4,V.storage=4;else if(I.isVector2)V.boundary=8,V.storage=8;else if(I.isVector3||I.isColor)V.boundary=16,V.storage=12;else if(I.isVector4)V.boundary=16,V.storage=16;else if(I.isMatrix3)V.boundary=48,V.storage=48;else if(I.isMatrix4)V.boundary=64,V.storage=64;else if(I.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I);return V}function D(I){let V=I.target;V.removeEventListener("dispose",D);let L=Y.indexOf(V.__bindingPointIndex);Y.splice(L,1),J.deleteBuffer(K[V.id]),delete K[V.id],delete U[V.id]}function R(){for(let I in K)J.deleteBuffer(K[I]);Y=[],K={},U={}}return{bind:q,update:N,dispose:R}}class t${constructor(J={}){let{canvas:Q=yK(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:U=!1,antialias:Y=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:q=!1,powerPreference:N="default",failIfMajorPerformanceCaveat:E=!1,reverseDepthBuffer:W=!1}=J;this.isWebGLRenderer=!0;let O;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");O=$.getContextAttributes().alpha}else O=U;let H=new Uint32Array(4),F=new Int32Array(4),G=null,D=null,R=[],I=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=n6,this.toneMapping=I9,this.toneMappingExposure=1;let V=this,L=!1,S=0,_=0,w=null,y=-1,z=null,M=new X8,A=new X8,f=null,b=new Q8(0),d=0,i=Q.width,m=Q.height,e=1,u=null,$0=null,E0=new X8(0,0,i,m),V0=new X8(0,0,i,m),T0=!1,n=new y7,X0=!1,k0=!1;this.transmissionResolutionScale=1;let G0=new O8,N0=new O8,H0=new P,x0=new X8,f0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},a=!1;function q0(){return w===null?e:1}let C=$;function B0(B,x){return Q.getContext(B,x)}try{let B={alpha:!0,depth:Z,stencil:K,antialias:Y,premultipliedAlpha:X,preserveDrawingBuffer:q,powerPreference:N,failIfMajorPerformanceCaveat:E};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${SZ}`);if(Q.addEventListener("webglcontextlost",Q0,!1),Q.addEventListener("webglcontextrestored",U0,!1),Q.addEventListener("webglcontextcreationerror",P0,!1),C===null){if(C=B0("webgl2",B),C===null)if(B0("webgl2"))throw new Error("Error creating WebGL context with your selected attributes.");else throw new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let Z0,l,p,C0,J0,M0,T,k,g,K0,Y0,r,b0,z0,w0,m0,F0,A0,p0,d0,S0,s0,n0,q8;function v(){if(Z0=new N5(C),Z0.init(),s0=new gq(C,Z0),l=new $5(C,Z0,J,s0),p=new bq(C,Z0),l.reverseDepthBuffer&&W)p.buffers.depth.setReversed(!0);C0=new W5(C),J0=new Iq,M0=new hq(C,Z0,p,J0,l,s0,C0),T=new K5(V),k=new X5(V),g=new VX(C),n0=new J5(C,g),K0=new q5(C,g,C0,n0),Y0=new H5(C,K0,g,C0),p0=new O5(C,l,M0),m0=new Z5(J0),r=new _q(V,T,k,Z0,l,n0,m0),b0=new lq(V,J0),z0=new Cq,w0=new jq(Z0),A0=new eN(V,T,k,p,Y0,O,X),F0=new fq(V,Y0,l),q8=new cq(C,C0,l,p),d0=new Q5(C,Z0,C0),S0=new E5(C,Z0,C0),C0.programs=r.programs,V.capabilities=l,V.extensions=Z0,V.properties=J0,V.renderLists=z0,V.shadowMap=F0,V.state=p,V.info=C0}v();let D0=new PU(V,C);this.xr=D0,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let B=Z0.get("WEBGL_lose_context");if(B)B.loseContext()},this.forceContextRestore=function(){let B=Z0.get("WEBGL_lose_context");if(B)B.restoreContext()},this.getPixelRatio=function(){return e},this.setPixelRatio=function(B){if(B===void 0)return;e=B,this.setSize(i,m,!1)},this.getSize=function(B){return B.set(i,m)},this.setSize=function(B,x,c=!0){if(D0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(i=B,m=x,Q.width=Math.floor(B*e),Q.height=Math.floor(x*e),c===!0)Q.style.width=B+"px",Q.style.height=x+"px";this.setViewport(0,0,B,x)},this.getDrawingBufferSize=function(B){return B.set(i*e,m*e).floor()},this.setDrawingBufferSize=function(B,x,c){i=B,m=x,e=c,Q.width=Math.floor(B*c),Q.height=Math.floor(x*c),this.setViewport(0,0,B,x)},this.getCurrentViewport=function(B){return B.copy(M)},this.getViewport=function(B){return B.copy(E0)},this.setViewport=function(B,x,c,s){if(B.isVector4)E0.set(B.x,B.y,B.z,B.w);else E0.set(B,x,c,s);p.viewport(M.copy(E0).multiplyScalar(e).round())},this.getScissor=function(B){return B.copy(V0)},this.setScissor=function(B,x,c,s){if(B.isVector4)V0.set(B.x,B.y,B.z,B.w);else V0.set(B,x,c,s);p.scissor(A.copy(V0).multiplyScalar(e).round())},this.getScissorTest=function(){return T0},this.setScissorTest=function(B){p.setScissorTest(T0=B)},this.setOpaqueSort=function(B){u=B},this.setTransparentSort=function(B){$0=B},this.getClearColor=function(B){return B.copy(A0.getClearColor())},this.setClearColor=function(){A0.setClearColor.apply(A0,arguments)},this.getClearAlpha=function(){return A0.getClearAlpha()},this.setClearAlpha=function(){A0.setClearAlpha.apply(A0,arguments)},this.clear=function(B=!0,x=!0,c=!0){let s=0;if(B){let h=!1;if(w!==null){let W0=w.texture.format;h=W0===gQ||W0===hQ||W0===bQ}if(h){let W0=w.texture.type,I0=W0===p9||W0===c6||W0===C7||W0===s6||W0===fQ||W0===xQ,j0=A0.getClearColor(),t=A0.getClearAlpha(),O0=j0.r,v0=j0.g,y0=j0.b;if(I0)H[0]=O0,H[1]=v0,H[2]=y0,H[3]=t,C.clearBufferuiv(C.COLOR,0,H);else F[0]=O0,F[1]=v0,F[2]=y0,F[3]=t,C.clearBufferiv(C.COLOR,0,F)}else s|=C.COLOR_BUFFER_BIT}if(x)s|=C.DEPTH_BUFFER_BIT;if(c)s|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);C.clear(s)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",Q0,!1),Q.removeEventListener("webglcontextrestored",U0,!1),Q.removeEventListener("webglcontextcreationerror",P0,!1),A0.dispose(),z0.dispose(),w0.dispose(),J0.dispose(),T.dispose(),k.dispose(),Y0.dispose(),n0.dispose(),q8.dispose(),r.dispose(),D0.dispose(),D0.removeEventListener("sessionstart",k8),D0.removeEventListener("sessionend",k6),$9.stop()};function Q0(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function U0(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let B=C0.autoReset,x=F0.enabled,c=F0.autoUpdate,s=F0.needsUpdate,h=F0.type;v(),C0.autoReset=B,F0.enabled=x,F0.autoUpdate=c,F0.needsUpdate=s,F0.type=h}function P0(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function _0(B){let x=B.target;x.removeEventListener("dispose",_0),l0(x)}function l0(B){t0(B),J0.remove(B)}function t0(B){let x=J0.get(B).programs;if(x!==void 0){if(x.forEach(function(c){r.releaseProgram(c)}),B.isShaderMaterial)r.releaseShaderCache(B)}}this.renderBufferDirect=function(B,x,c,s,h,W0){if(x===null)x=f0;let I0=h.isMesh&&h.matrixWorld.determinant()<0,j0=r8(B,x,c,s,h);p.setMaterial(s,I0);let t=c.index,O0=1;if(s.wireframe===!0){if(t=K0.getWireframeAttribute(c),t===void 0)return;O0=2}let v0=c.drawRange,y0=c.attributes.position,u0=v0.start*O0,e0=(v0.start+v0.count)*O0;if(W0!==null)u0=Math.max(u0,W0.start*O0),e0=Math.min(e0,(W0.start+W0.count)*O0);if(t!==null)u0=Math.max(u0,0),e0=Math.min(e0,t.count);else if(y0!==void 0&&y0!==null)u0=Math.max(u0,0),e0=Math.min(e0,y0.count);let G8=e0-u0;if(G8<0||G8===1/0)return;n0.setup(h,s,j0,c,t);let D8,$8=d0;if(t!==null)D8=g.get(t),$8=S0,$8.setIndex(D8);if(h.isMesh)if(s.wireframe===!0)p.setLineWidth(s.wireframeLinewidth*q0()),$8.setMode(C.LINES);else $8.setMode(C.TRIANGLES);else if(h.isLine){let h0=s.linewidth;if(h0===void 0)h0=1;if(p.setLineWidth(h0*q0()),h.isLineSegments)$8.setMode(C.LINES);else if(h.isLineLoop)$8.setMode(C.LINE_LOOP);else $8.setMode(C.LINE_STRIP)}else if(h.isPoints)$8.setMode(C.POINTS);else if(h.isSprite)$8.setMode(C.TRIANGLES);if(h.isBatchedMesh)if(h._multiDrawInstances!==null)$8.renderMultiDrawInstances(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount,h._multiDrawInstances);else if(!Z0.get("WEBGL_multi_draw")){let{_multiDrawStarts:h0,_multiDrawCounts:V8,_multiDrawCount:J8}=h,u8=t?g.get(t).bytesPerElement:1,R9=J0.get(s).currentProgram.getUniforms();for(let y8=0;y8<J8;y8++)R9.setValue(C,"_gl_DrawID",y8),$8.render(h0[y8]/u8,V8[y8])}else $8.renderMultiDraw(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount);else if(h.isInstancedMesh)$8.renderInstances(u0,G8,h.count);else if(c.isInstancedBufferGeometry){let h0=c._maxInstanceCount!==void 0?c._maxInstanceCount:1/0,V8=Math.min(c.instanceCount,h0);$8.renderInstances(u0,G8,V8)}else $8.render(u0,G8)};function R8(B,x,c){if(B.transparent===!0&&B.side===b8&&B.forceSinglePass===!1)B.side=d8,B.needsUpdate=!0,A9(B,x,c),B.side=p6,B.needsUpdate=!0,A9(B,x,c),B.side=b8;else A9(B,x,c)}this.compile=function(B,x,c=null){if(c===null)c=B;if(D=w0.get(c),D.init(x),I.push(D),c.traverseVisible(function(h){if(h.isLight&&h.layers.test(x.layers)){if(D.pushLight(h),h.castShadow)D.pushShadow(h)}}),B!==c)B.traverseVisible(function(h){if(h.isLight&&h.layers.test(x.layers)){if(D.pushLight(h),h.castShadow)D.pushShadow(h)}});D.setupLights();let s=new Set;return B.traverse(function(h){if(!(h.isMesh||h.isPoints||h.isLine||h.isSprite))return;let W0=h.material;if(W0)if(Array.isArray(W0))for(let I0=0;I0<W0.length;I0++){let j0=W0[I0];R8(j0,c,h),s.add(j0)}else R8(W0,c,h),s.add(W0)}),I.pop(),D=null,s},this.compileAsync=function(B,x,c=null){let s=this.compile(B,x,c);return new Promise((h)=>{function W0(){if(s.forEach(function(I0){if(J0.get(I0).currentProgram.isReady())s.delete(I0)}),s.size===0){h(B);return}setTimeout(W0,10)}if(Z0.get("KHR_parallel_shader_compile")!==null)W0();else setTimeout(W0,10)})};let K8=null;function n8(B){if(K8)K8(B)}function k8(){$9.stop()}function k6(){$9.start()}let $9=new RU;if($9.setAnimationLoop(n8),typeof self!=="undefined")$9.setContext(self);this.setAnimationLoop=function(B){K8=B,D0.setAnimationLoop(B),B===null?$9.stop():$9.start()},D0.addEventListener("sessionstart",k8),D0.addEventListener("sessionend",k6),this.render=function(B,x){if(x!==void 0&&x.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(B.matrixWorldAutoUpdate===!0)B.updateMatrixWorld();if(x.parent===null&&x.matrixWorldAutoUpdate===!0)x.updateMatrixWorld();if(D0.enabled===!0&&D0.isPresenting===!0){if(D0.cameraAutoUpdate===!0)D0.updateCamera(x);x=D0.getCamera()}if(B.isScene===!0)B.onBeforeRender(V,B,x,w);if(D=w0.get(B,I.length),D.init(x),I.push(D),N0.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),n.setFromProjectionMatrix(N0),k0=this.localClippingEnabled,X0=m0.init(this.clippingPlanes,k0),G=z0.get(B,R.length),G.init(),R.push(G),D0.enabled===!0&&D0.isPresenting===!0){let W0=V.xr.getDepthSensingMesh();if(W0!==null)z6(W0,x,-1/0,V.sortObjects)}if(z6(B,x,0,V.sortObjects),G.finish(),V.sortObjects===!0)G.sort(u,$0);if(a=D0.enabled===!1||D0.isPresenting===!1||D0.hasDepthSensing()===!1,a)A0.addToRenderList(G,B);if(this.info.render.frame++,X0===!0)m0.beginShadows();let c=D.state.shadowsArray;if(F0.render(c,B,x),X0===!0)m0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:s,transmissive:h}=G;if(D.setupLights(),x.isArrayCamera){let W0=x.cameras;if(h.length>0)for(let I0=0,j0=W0.length;I0<j0;I0++){let t=W0[I0];Z7(s,h,B,t)}if(a)A0.render(B);for(let I0=0,j0=W0.length;I0<j0;I0++){let t=W0[I0];w9(G,B,t,t.viewport)}}else{if(h.length>0)Z7(s,h,B,x);if(a)A0.render(B);w9(G,B,x)}if(w!==null&&_===0)M0.updateMultisampleRenderTarget(w),M0.updateRenderTargetMipmap(w);if(B.isScene===!0)B.onAfterRender(V,B,x);if(n0.resetDefaultState(),y=-1,z=null,I.pop(),I.length>0){if(D=I[I.length-1],X0===!0)m0.setGlobalState(V.clippingPlanes,D.state.camera)}else D=null;if(R.pop(),R.length>0)G=R[R.length-1];else G=null};function z6(B,x,c,s){if(B.visible===!1)return;if(B.layers.test(x.layers)){if(B.isGroup)c=B.renderOrder;else if(B.isLOD){if(B.autoUpdate===!0)B.update(x)}else if(B.isLight){if(D.pushLight(B),B.castShadow)D.pushShadow(B)}else if(B.isSprite){if(!B.frustumCulled||n.intersectsSprite(B)){if(s)x0.setFromMatrixPosition(B.matrixWorld).applyMatrix4(N0);let I0=Y0.update(B),j0=B.material;if(j0.visible)G.push(B,I0,j0,c,x0.z,null)}}else if(B.isMesh||B.isLine||B.isPoints){if(!B.frustumCulled||n.intersectsObject(B)){let I0=Y0.update(B),j0=B.material;if(s){if(B.boundingSphere!==void 0){if(B.boundingSphere===null)B.computeBoundingSphere();x0.copy(B.boundingSphere.center)}else{if(I0.boundingSphere===null)I0.computeBoundingSphere();x0.copy(I0.boundingSphere.center)}x0.applyMatrix4(B.matrixWorld).applyMatrix4(N0)}if(Array.isArray(j0)){let t=I0.groups;for(let O0=0,v0=t.length;O0<v0;O0++){let y0=t[O0],u0=j0[y0.materialIndex];if(u0&&u0.visible)G.push(B,I0,u0,c,x0.z,y0)}}else if(j0.visible)G.push(B,I0,j0,c,x0.z,null)}}}let W0=B.children;for(let I0=0,j0=W0.length;I0<j0;I0++)z6(W0[I0],x,c,s)}function w9(B,x,c,s){let{opaque:h,transmissive:W0,transparent:I0}=B;if(D.setupLightsView(c),X0===!0)m0.setGlobalState(V.clippingPlanes,c);if(s)p.viewport(M.copy(s));if(h.length>0)i9(h,x,c);if(W0.length>0)i9(W0,x,c);if(I0.length>0)i9(I0,x,c);p.buffers.depth.setTest(!0),p.buffers.depth.setMask(!0),p.buffers.color.setMask(!0),p.setPolygonOffset(!1)}function Z7(B,x,c,s){if((c.isScene===!0?c.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[s.id]===void 0)D.state.transmissionRenderTarget[s.id]=new C9(1,1,{generateMipmaps:!0,type:Z0.has("EXT_color_buffer_half_float")||Z0.has("EXT_color_buffer_float")?P7:p9,minFilter:l6,samples:4,stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:U8.workingColorSpace});let W0=D.state.transmissionRenderTarget[s.id],I0=s.viewport||M;W0.setSize(I0.z*V.transmissionResolutionScale,I0.w*V.transmissionResolutionScale);let j0=V.getRenderTarget();if(V.setRenderTarget(W0),V.getClearColor(b),d=V.getClearAlpha(),d<1)V.setClearColor(16777215,0.5);if(V.clear(),a)A0.render(c);let t=V.toneMapping;V.toneMapping=I9;let O0=s.viewport;if(s.viewport!==void 0)s.viewport=void 0;if(D.setupLightsView(s),X0===!0)m0.setGlobalState(V.clippingPlanes,s);if(i9(B,c,s),M0.updateMultisampleRenderTarget(W0),M0.updateRenderTargetMipmap(W0),Z0.has("WEBGL_multisampled_render_to_texture")===!1){let v0=!1;for(let y0=0,u0=x.length;y0<u0;y0++){let e0=x[y0],G8=e0.object,D8=e0.geometry,$8=e0.material,h0=e0.group;if($8.side===b8&&G8.layers.test(s.layers)){let V8=$8.side;$8.side=d8,$8.needsUpdate=!0,K7(G8,c,s,D8,$8,h0),$8.side=V8,$8.needsUpdate=!0,v0=!0}}if(v0===!0)M0.updateMultisampleRenderTarget(W0),M0.updateRenderTargetMipmap(W0)}if(V.setRenderTarget(j0),V.setClearColor(b,d),O0!==void 0)s.viewport=O0;V.toneMapping=t}function i9(B,x,c){let s=x.isScene===!0?x.overrideMaterial:null;for(let h=0,W0=B.length;h<W0;h++){let I0=B[h],j0=I0.object,t=I0.geometry,O0=s===null?I0.material:s,v0=I0.group;if(j0.layers.test(c.layers))K7(j0,x,c,t,O0,v0)}}function K7(B,x,c,s,h,W0){if(B.onBeforeRender(V,x,c,s,h,W0),B.modelViewMatrix.multiplyMatrices(c.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),h.onBeforeRender(V,x,c,s,B,W0),h.transparent===!0&&h.side===b8&&h.forceSinglePass===!1)h.side=d8,h.needsUpdate=!0,V.renderBufferDirect(c,x,s,h,B,W0),h.side=p6,h.needsUpdate=!0,V.renderBufferDirect(c,x,s,h,B,W0),h.side=b8;else V.renderBufferDirect(c,x,s,h,B,W0);B.onAfterRender(V,x,c,s,h,W0)}function A9(B,x,c){if(x.isScene!==!0)x=f0;let s=J0.get(B),h=D.state.lights,W0=D.state.shadowsArray,I0=h.state.version,j0=r.getParameters(B,h.state,W0,x,c),t=r.getProgramCacheKey(j0),O0=s.programs;if(s.environment=B.isMeshStandardMaterial?x.environment:null,s.fog=x.fog,s.envMap=(B.isMeshStandardMaterial?k:T).get(B.envMap||s.environment),s.envMapRotation=s.environment!==null&&B.envMap===null?x.environmentRotation:B.envMapRotation,O0===void 0)B.addEventListener("dispose",_0),O0=new Map,s.programs=O0;let v0=O0.get(t);if(v0!==void 0){if(s.currentProgram===v0&&s.lightsStateVersion===I0)return j8(B,j0),v0}else j0.uniforms=r.getUniforms(B),B.onBeforeCompile(j0,V),v0=r.acquireProgram(j0,t),O0.set(t,v0),s.uniforms=j0.uniforms;let y0=s.uniforms;if(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)y0.clippingPlanes=m0.uniform;if(j8(B,j0),s.needsLights=X7(B),s.lightsStateVersion=I0,s.needsLights)y0.ambientLightColor.value=h.state.ambient,y0.lightProbe.value=h.state.probe,y0.directionalLights.value=h.state.directional,y0.directionalLightShadows.value=h.state.directionalShadow,y0.spotLights.value=h.state.spot,y0.spotLightShadows.value=h.state.spotShadow,y0.rectAreaLights.value=h.state.rectArea,y0.ltc_1.value=h.state.rectAreaLTC1,y0.ltc_2.value=h.state.rectAreaLTC2,y0.pointLights.value=h.state.point,y0.pointLightShadows.value=h.state.pointShadow,y0.hemisphereLights.value=h.state.hemi,y0.directionalShadowMap.value=h.state.directionalShadowMap,y0.directionalShadowMatrix.value=h.state.directionalShadowMatrix,y0.spotShadowMap.value=h.state.spotShadowMap,y0.spotLightMatrix.value=h.state.spotLightMatrix,y0.spotLightMap.value=h.state.spotLightMap,y0.pointShadowMap.value=h.state.pointShadowMap,y0.pointShadowMatrix.value=h.state.pointShadowMatrix;return s.currentProgram=v0,s.uniformsList=null,v0}function U7(B){if(B.uniformsList===null){let x=B.currentProgram.getUniforms();B.uniformsList=h7.seqWithValue(x.seq,B.uniforms)}return B.uniformsList}function j8(B,x){let c=J0.get(B);c.outputColorSpace=x.outputColorSpace,c.batching=x.batching,c.batchingColor=x.batchingColor,c.instancing=x.instancing,c.instancingColor=x.instancingColor,c.instancingMorph=x.instancingMorph,c.skinning=x.skinning,c.morphTargets=x.morphTargets,c.morphNormals=x.morphNormals,c.morphColors=x.morphColors,c.morphTargetsCount=x.morphTargetsCount,c.numClippingPlanes=x.numClippingPlanes,c.numIntersection=x.numClipIntersection,c.vertexAlphas=x.vertexAlphas,c.vertexTangents=x.vertexTangents,c.toneMapping=x.toneMapping}function r8(B,x,c,s,h){if(x.isScene!==!0)x=f0;M0.resetTextureUnits();let W0=x.fog,I0=s.isMeshStandardMaterial?x.environment:null,j0=w===null?V.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:A7,t=(s.isMeshStandardMaterial?k:T).get(s.envMap||I0),O0=s.vertexColors===!0&&!!c.attributes.color&&c.attributes.color.itemSize===4,v0=!!c.attributes.tangent&&(!!s.normalMap||s.anisotropy>0),y0=!!c.morphAttributes.position,u0=!!c.morphAttributes.normal,e0=!!c.morphAttributes.color,G8=I9;if(s.toneMapped){if(w===null||w.isXRRenderTarget===!0)G8=V.toneMapping}let D8=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,$8=D8!==void 0?D8.length:0,h0=J0.get(s),V8=D.state.lights;if(X0===!0){if(k0===!0||B!==z){let I8=B===z&&s.id===y;m0.setState(s,B,I8)}}let J8=!1;if(s.version===h0.__version){if(h0.needsLights&&h0.lightsStateVersion!==V8.state.version)J8=!0;else if(h0.outputColorSpace!==j0)J8=!0;else if(h.isBatchedMesh&&h0.batching===!1)J8=!0;else if(!h.isBatchedMesh&&h0.batching===!0)J8=!0;else if(h.isBatchedMesh&&h0.batchingColor===!0&&h.colorTexture===null)J8=!0;else if(h.isBatchedMesh&&h0.batchingColor===!1&&h.colorTexture!==null)J8=!0;else if(h.isInstancedMesh&&h0.instancing===!1)J8=!0;else if(!h.isInstancedMesh&&h0.instancing===!0)J8=!0;else if(h.isSkinnedMesh&&h0.skinning===!1)J8=!0;else if(!h.isSkinnedMesh&&h0.skinning===!0)J8=!0;else if(h.isInstancedMesh&&h0.instancingColor===!0&&h.instanceColor===null)J8=!0;else if(h.isInstancedMesh&&h0.instancingColor===!1&&h.instanceColor!==null)J8=!0;else if(h.isInstancedMesh&&h0.instancingMorph===!0&&h.morphTexture===null)J8=!0;else if(h.isInstancedMesh&&h0.instancingMorph===!1&&h.morphTexture!==null)J8=!0;else if(h0.envMap!==t)J8=!0;else if(s.fog===!0&&h0.fog!==W0)J8=!0;else if(h0.numClippingPlanes!==void 0&&(h0.numClippingPlanes!==m0.numPlanes||h0.numIntersection!==m0.numIntersection))J8=!0;else if(h0.vertexAlphas!==O0)J8=!0;else if(h0.vertexTangents!==v0)J8=!0;else if(h0.morphTargets!==y0)J8=!0;else if(h0.morphNormals!==u0)J8=!0;else if(h0.morphColors!==e0)J8=!0;else if(h0.toneMapping!==G8)J8=!0;else if(h0.morphTargetsCount!==$8)J8=!0}else J8=!0,h0.__version=s.version;let u8=h0.currentProgram;if(J8===!0)u8=A9(s,x,h);let R9=!1,y8=!1,T9=!1,W8=u8.getUniforms(),g8=h0.uniforms;if(p.useProgram(u8.program))R9=!0,y8=!0,T9=!0;if(s.id!==y)y=s.id,y8=!0;if(R9||z!==B){if(p.buffers.depth.getReversed())G0.copy(B.projectionMatrix),fK(G0),xK(G0),W8.setValue(C,"projectionMatrix",G0);else W8.setValue(C,"projectionMatrix",B.projectionMatrix);W8.setValue(C,"viewMatrix",B.matrixWorldInverse);let A8=W8.map.cameraPosition;if(A8!==void 0)A8.setValue(C,H0.setFromMatrixPosition(B.matrixWorld));if(l.logarithmicDepthBuffer)W8.setValue(C,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2));if(s.isMeshPhongMaterial||s.isMeshToonMaterial||s.isMeshLambertMaterial||s.isMeshBasicMaterial||s.isMeshStandardMaterial||s.isShaderMaterial)W8.setValue(C,"isOrthographic",B.isOrthographicCamera===!0);if(z!==B)z=B,y8=!0,T9=!0}if(h.isSkinnedMesh){W8.setOptional(C,h,"bindMatrix"),W8.setOptional(C,h,"bindMatrixInverse");let I8=h.skeleton;if(I8){if(I8.boneTexture===null)I8.computeBoneTexture();W8.setValue(C,"boneTexture",I8.boneTexture,M0)}}if(h.isBatchedMesh){if(W8.setOptional(C,h,"batchingTexture"),W8.setValue(C,"batchingTexture",h._matricesTexture,M0),W8.setOptional(C,h,"batchingIdTexture"),W8.setValue(C,"batchingIdTexture",h._indirectTexture,M0),W8.setOptional(C,h,"batchingColorTexture"),h._colorsTexture!==null)W8.setValue(C,"batchingColorTexture",h._colorsTexture,M0)}let p8=c.morphAttributes;if(p8.position!==void 0||p8.normal!==void 0||p8.color!==void 0)p0.update(h,c,u8);if(y8||h0.receiveShadow!==h.receiveShadow)h0.receiveShadow=h.receiveShadow,W8.setValue(C,"receiveShadow",h.receiveShadow);if(s.isMeshGouraudMaterial&&s.envMap!==null)g8.envMap.value=t,g8.flipEnvMap.value=t.isCubeTexture&&t.isRenderTargetTexture===!1?-1:1;if(s.isMeshStandardMaterial&&s.envMap===null&&x.environment!==null)g8.envMapIntensity.value=x.environmentIntensity;if(y8){if(W8.setValue(C,"toneMappingExposure",V.toneMappingExposure),h0.needsLights)Y7(g8,T9);if(W0&&s.fog===!0)b0.refreshFogUniforms(g8,W0);b0.refreshMaterialUniforms(g8,s,e,m,D.state.transmissionRenderTarget[B.id]),h7.upload(C,U7(h0),g8,M0)}if(s.isShaderMaterial&&s.uniformsNeedUpdate===!0)h7.upload(C,U7(h0),g8,M0),s.uniformsNeedUpdate=!1;if(s.isSpriteMaterial)W8.setValue(C,"center",h.center);if(W8.setValue(C,"modelViewMatrix",h.modelViewMatrix),W8.setValue(C,"normalMatrix",h.normalMatrix),W8.setValue(C,"modelMatrix",h.matrixWorld),s.isShaderMaterial||s.isRawShaderMaterial){let I8=s.uniformsGroups;for(let A8=0,E9=I8.length;A8<E9;A8++){let o9=I8[A8];q8.update(o9,u8),q8.bind(o9,u8)}}return u8}function Y7(B,x){B.ambientLightColor.needsUpdate=x,B.lightProbe.needsUpdate=x,B.directionalLights.needsUpdate=x,B.directionalLightShadows.needsUpdate=x,B.pointLights.needsUpdate=x,B.pointLightShadows.needsUpdate=x,B.spotLights.needsUpdate=x,B.spotLightShadows.needsUpdate=x,B.rectAreaLights.needsUpdate=x,B.hemisphereLights.needsUpdate=x}function X7(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(B,x,c){J0.get(B.texture).__webglTexture=x,J0.get(B.depthTexture).__webglTexture=c;let s=J0.get(B);if(s.__hasExternalTextures=!0,s.__autoAllocateDepthBuffer=c===void 0,!s.__autoAllocateDepthBuffer){if(Z0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),s.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(B,x){let c=J0.get(B);c.__webglFramebuffer=x,c.__useDefaultFramebuffer=x===void 0};let B6=C.createFramebuffer();this.setRenderTarget=function(B,x=0,c=0){w=B,S=x,_=c;let s=!0,h=null,W0=!1,I0=!1;if(B){let t=J0.get(B);if(t.__useDefaultFramebuffer!==void 0)p.bindFramebuffer(C.FRAMEBUFFER,null),s=!1;else if(t.__webglFramebuffer===void 0)M0.setupRenderTarget(B);else if(t.__hasExternalTextures)M0.rebindTextures(B,J0.get(B.texture).__webglTexture,J0.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let y0=B.depthTexture;if(t.__boundDepthTexture!==y0){if(y0!==null&&J0.has(y0)&&(B.width!==y0.image.width||B.height!==y0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M0.setupDepthRenderbuffer(B)}}let O0=B.texture;if(O0.isData3DTexture||O0.isDataArrayTexture||O0.isCompressedArrayTexture)I0=!0;let v0=J0.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget){if(Array.isArray(v0[x]))h=v0[x][c];else h=v0[x];W0=!0}else if(B.samples>0&&M0.useMultisampledRTT(B)===!1)h=J0.get(B).__webglMultisampledFramebuffer;else if(Array.isArray(v0))h=v0[c];else h=v0;M.copy(B.viewport),A.copy(B.scissor),f=B.scissorTest}else M.copy(E0).multiplyScalar(e).floor(),A.copy(V0).multiplyScalar(e).floor(),f=T0;if(c!==0)h=B6;if(p.bindFramebuffer(C.FRAMEBUFFER,h)&&s)p.drawBuffers(B,h);if(p.viewport(M),p.scissor(A),p.setScissorTest(f),W0){let t=J0.get(B.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+x,t.__webglTexture,c)}else if(I0){let t=J0.get(B.texture),O0=x;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,t.__webglTexture,c,O0)}else if(B!==null&&c!==0){let t=J0.get(B.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,t.__webglTexture,c)}y=-1},this.readRenderTargetPixels=function(B,x,c,s,h,W0,I0){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let j0=J0.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&I0!==void 0)j0=j0[I0];if(j0){p.bindFramebuffer(C.FRAMEBUFFER,j0);try{let t=B.texture,O0=t.format,v0=t.type;if(!l.textureFormatReadable(O0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!l.textureTypeReadable(v0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(x>=0&&x<=B.width-s&&(c>=0&&c<=B.height-h))C.readPixels(x,c,s,h,s0.convert(O0),s0.convert(v0),W0)}finally{let t=w!==null?J0.get(w).__webglFramebuffer:null;p.bindFramebuffer(C.FRAMEBUFFER,t)}}},this.readRenderTargetPixelsAsync=async function(B,x,c,s,h,W0,I0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let j0=J0.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&I0!==void 0)j0=j0[I0];if(j0){let t=B.texture,O0=t.format,v0=t.type;if(!l.textureFormatReadable(O0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!l.textureTypeReadable(v0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(x>=0&&x<=B.width-s&&(c>=0&&c<=B.height-h)){p.bindFramebuffer(C.FRAMEBUFFER,j0);let y0=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,y0),C.bufferData(C.PIXEL_PACK_BUFFER,W0.byteLength,C.STREAM_READ),C.readPixels(x,c,s,h,s0.convert(O0),s0.convert(v0),0);let u0=w!==null?J0.get(w).__webglFramebuffer:null;p.bindFramebuffer(C.FRAMEBUFFER,u0);let e0=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await vK(C,e0,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,y0),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,W0),C.deleteBuffer(y0),C.deleteSync(e0),W0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(B,x=null,c=0){if(B.isTexture!==!0)X6("WebGLRenderer: copyFramebufferToTexture function signature has changed."),x=arguments[0]||null,B=arguments[1];let s=Math.pow(2,-c),h=Math.floor(B.image.width*s),W0=Math.floor(B.image.height*s),I0=x!==null?x.x:0,j0=x!==null?x.y:0;M0.setTexture2D(B,0),C.copyTexSubImage2D(C.TEXTURE_2D,c,0,0,I0,j0,h,W0),p.unbindTexture()};let _6=C.createFramebuffer(),I6=C.createFramebuffer();if(this.copyTextureToTexture=function(B,x,c=null,s=null,h=0,W0=null){if(B.isTexture!==!0)X6("WebGLRenderer: copyTextureToTexture function signature has changed."),s=arguments[0]||null,B=arguments[1],x=arguments[2],W0=arguments[3]||0,c=null;if(W0===null)if(h!==0)X6("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),W0=h,h=0;else W0=0;let I0,j0,t,O0,v0,y0,u0,e0,G8,D8=B.isCompressedTexture?B.mipmaps[W0]:B.image;if(c!==null)I0=c.max.x-c.min.x,j0=c.max.y-c.min.y,t=c.isBox3?c.max.z-c.min.z:1,O0=c.min.x,v0=c.min.y,y0=c.isBox3?c.min.z:0;else{let p8=Math.pow(2,-h);if(I0=Math.floor(D8.width*p8),j0=Math.floor(D8.height*p8),B.isDataArrayTexture)t=D8.depth;else if(B.isData3DTexture)t=Math.floor(D8.depth*p8);else t=1;O0=0,v0=0,y0=0}if(s!==null)u0=s.x,e0=s.y,G8=s.z;else u0=0,e0=0,G8=0;let $8=s0.convert(x.format),h0=s0.convert(x.type),V8;if(x.isData3DTexture)M0.setTexture3D(x,0),V8=C.TEXTURE_3D;else if(x.isDataArrayTexture||x.isCompressedArrayTexture)M0.setTexture2DArray(x,0),V8=C.TEXTURE_2D_ARRAY;else M0.setTexture2D(x,0),V8=C.TEXTURE_2D;C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,x.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,x.unpackAlignment);let J8=C.getParameter(C.UNPACK_ROW_LENGTH),u8=C.getParameter(C.UNPACK_IMAGE_HEIGHT),R9=C.getParameter(C.UNPACK_SKIP_PIXELS),y8=C.getParameter(C.UNPACK_SKIP_ROWS),T9=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,D8.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,D8.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,O0),C.pixelStorei(C.UNPACK_SKIP_ROWS,v0),C.pixelStorei(C.UNPACK_SKIP_IMAGES,y0);let W8=B.isDataArrayTexture||B.isData3DTexture,g8=x.isDataArrayTexture||x.isData3DTexture;if(B.isDepthTexture){let p8=J0.get(B),I8=J0.get(x),A8=J0.get(p8.__renderTarget),E9=J0.get(I8.__renderTarget);p.bindFramebuffer(C.READ_FRAMEBUFFER,A8.__webglFramebuffer),p.bindFramebuffer(C.DRAW_FRAMEBUFFER,E9.__webglFramebuffer);for(let o9=0;o9<t;o9++){if(W8)C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,J0.get(B).__webglTexture,h,y0+o9),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,J0.get(x).__webglTexture,W0,G8+o9);C.blitFramebuffer(O0,v0,I0,j0,u0,e0,I0,j0,C.DEPTH_BUFFER_BIT,C.NEAREST)}p.bindFramebuffer(C.READ_FRAMEBUFFER,null),p.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(h!==0||B.isRenderTargetTexture||J0.has(B)){let p8=J0.get(B),I8=J0.get(x);p.bindFramebuffer(C.READ_FRAMEBUFFER,_6),p.bindFramebuffer(C.DRAW_FRAMEBUFFER,I6);for(let A8=0;A8<t;A8++){if(W8)C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,p8.__webglTexture,h,y0+A8);else C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,p8.__webglTexture,h);if(g8)C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,I8.__webglTexture,W0,G8+A8);else C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,I8.__webglTexture,W0);if(h!==0)C.blitFramebuffer(O0,v0,I0,j0,u0,e0,I0,j0,C.COLOR_BUFFER_BIT,C.NEAREST);else if(g8)C.copyTexSubImage3D(V8,W0,u0,e0,G8+A8,O0,v0,I0,j0);else C.copyTexSubImage2D(V8,W0,u0,e0,O0,v0,I0,j0)}p.bindFramebuffer(C.READ_FRAMEBUFFER,null),p.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(g8)if(B.isDataTexture||B.isData3DTexture)C.texSubImage3D(V8,W0,u0,e0,G8,I0,j0,t,$8,h0,D8.data);else if(x.isCompressedArrayTexture)C.compressedTexSubImage3D(V8,W0,u0,e0,G8,I0,j0,t,$8,D8.data);else C.texSubImage3D(V8,W0,u0,e0,G8,I0,j0,t,$8,h0,D8);else if(B.isDataTexture)C.texSubImage2D(C.TEXTURE_2D,W0,u0,e0,I0,j0,$8,h0,D8.data);else if(B.isCompressedTexture)C.compressedTexSubImage2D(C.TEXTURE_2D,W0,u0,e0,D8.width,D8.height,$8,D8.data);else C.texSubImage2D(C.TEXTURE_2D,W0,u0,e0,I0,j0,$8,h0,D8);if(C.pixelStorei(C.UNPACK_ROW_LENGTH,J8),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,u8),C.pixelStorei(C.UNPACK_SKIP_PIXELS,R9),C.pixelStorei(C.UNPACK_SKIP_ROWS,y8),C.pixelStorei(C.UNPACK_SKIP_IMAGES,T9),W0===0&&x.generateMipmaps)C.generateMipmap(V8);p.unbindTexture()},this.copyTextureToTexture3D=function(B,x,c=null,s=null,h=0){if(B.isTexture!==!0)X6("WebGLRenderer: copyTextureToTexture3D function signature has changed."),c=arguments[0]||null,s=arguments[1]||null,B=arguments[2],x=arguments[3],h=arguments[4]||0;return X6('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(B,x,c,s,h)},this.initRenderTarget=function(B){if(J0.get(B).__webglFramebuffer===void 0)M0.setupRenderTarget(B)},this.initTexture=function(B){if(B.isCubeTexture)M0.setTextureCube(B,0);else if(B.isData3DTexture)M0.setTexture3D(B,0);else if(B.isDataArrayTexture||B.isCompressedArrayTexture)M0.setTexture2DArray(B,0);else M0.setTexture2D(B,0);p.unbindTexture()},this.resetState=function(){S=0,_=0,w=null,p.reset(),n0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorspace=U8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=U8._getUnpackColorSpace()}}var wU={type:"change"},JZ={type:"start"},TU={type:"end"},tJ=new S7,AU=new Y9,sq=Math.cos(70*R$.DEG2RAD),w8=new P,c8=2*Math.PI,E8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},e$=0.000001;class QZ extends sJ{constructor(J,Q=null){super(J,Q);if(this.state=E8.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:b9.ROTATE,MIDDLE:b9.DOLLY,RIGHT:b9.PAN},this.touches={ONE:h9.ROTATE,TWO:h9.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new N9,this._lastTargetPosition=new P,this._quat=new N9().setFromUnitVectors(J.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new x7,this._sphericalDelta=new x7,this._scale=1,this._panOffset=new P,this._rotateStart=new R0,this._rotateEnd=new R0,this._rotateDelta=new R0,this._panStart=new R0,this._panEnd=new R0,this._panDelta=new R0,this._dollyStart=new R0,this._dollyEnd=new R0,this._dollyDelta=new R0,this._dollyDirection=new P,this._mouse=new R0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=iq.bind(this),this._onPointerDown=nq.bind(this),this._onPointerUp=oq.bind(this),this._onContextMenu=$E.bind(this),this._onMouseWheel=tq.bind(this),this._onKeyDown=eq.bind(this),this._onTouchStart=JE.bind(this),this._onTouchMove=QE.bind(this),this._onMouseDown=aq.bind(this),this._onMouseMove=rq.bind(this),this._interceptControlDown=ZE.bind(this),this._interceptControlUp=KE.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(wU),this.update(),this.state=E8.NONE}update(J=null){let Q=this.object.position;if(w8.copy(Q).sub(this.target),w8.applyQuaternion(this._quat),this._spherical.setFromVector3(w8),this.autoRotate&&this.state===E8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite($)&&isFinite(Z)){if($<-Math.PI)$+=c8;else if($>Math.PI)$-=c8;if(Z<-Math.PI)Z+=c8;else if(Z>Math.PI)Z-=c8;if($<=Z)this._spherical.theta=Math.max($,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+Z)/2?Math.max($,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let K=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let U=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),K=U!=this._spherical.radius}if(w8.setFromSpherical(this._spherical),w8.applyQuaternion(this._quatInverse),Q.copy(this.target).add(w8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let U=null;if(this.object.isPerspectiveCamera){let Y=w8.length();U=this._clampDistance(Y*this._scale);let X=Y-U;this.object.position.addScaledVector(this._dollyDirection,X),this.object.updateMatrixWorld(),K=!!X}else if(this.object.isOrthographicCamera){let Y=new P(this._mouse.x,this._mouse.y,0);Y.unproject(this.object);let X=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),K=X!==this.object.zoom;let q=new P(this._mouse.x,this._mouse.y,0);q.unproject(this.object),this.object.position.sub(q).add(Y),this.object.updateMatrixWorld(),U=w8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(U!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(U).add(this.object.position);else if(tJ.origin.copy(this.object.position),tJ.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(tJ.direction))<sq)this.object.lookAt(this.target);else AU.setFromNormalAndCoplanarPoint(this.object.up,this.target),tJ.intersectPlane(AU,this.target)}else if(this.object.isOrthographicCamera){let U=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),U!==this.object.zoom)this.object.updateProjectionMatrix(),K=!0}if(this._scale=1,this._performCursorZoom=!1,K||this._lastPosition.distanceToSquared(this.object.position)>e$||8*(1-this._lastQuaternion.dot(this.object.quaternion))>e$||this._lastTargetPosition.distanceToSquared(this.target)>e$)return this.dispatchEvent(wU),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return c8/60*this.autoRotateSpeed*J;else return c8/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){w8.setFromMatrixColumn(Q,0),w8.multiplyScalar(-J),this._panOffset.add(w8)}_panUp(J,Q){if(this.screenSpacePanning===!0)w8.setFromMatrixColumn(Q,1);else w8.setFromMatrixColumn(Q,0),w8.crossVectors(this.object.up,w8);w8.multiplyScalar(J),this._panOffset.add(w8)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;w8.copy(Z).sub(this.target);let K=w8.length();K*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*K/$.clientHeight,this.object.matrix),this._panUp(2*Q*K/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),Z=J-$.left,K=Q-$.top,U=$.width,Y=$.height;this._mouse.x=Z/U*2-1,this._mouse.y=-(K/Y)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientX),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(c8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(c8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(c8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-c8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(c8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-c8*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._rotateStart.set($,Z)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panStart.set($,Z)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyStart.set(0,K)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+$.x),K=0.5*(J.pageY+$.y);this._rotateEnd.set(Z,K)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(c8*this._rotateDelta.x/Q.clientHeight),this._rotateUp(c8*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panEnd.set($,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyEnd.set(0,K),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let U=(J.pageX+Q.x)*0.5,Y=(J.pageY+Q.y)*0.5;this._updateZoomParameters(U,Y)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new R0,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function nq(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J)}function iq(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function oq(J){switch(this._removePointer(J),this._pointers.length){case 0:this.domElement.releasePointerCapture(J.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(TU),this.state=E8.NONE;break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function aq(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case b9.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=E8.DOLLY;break;case b9.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=E8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=E8.ROTATE}break;case b9.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=E8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=E8.PAN}break;default:this.state=E8.NONE}if(this.state!==E8.NONE)this.dispatchEvent(JZ)}function rq(J){switch(this.state){case E8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case E8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case E8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function tq(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==E8.NONE)return;J.preventDefault(),this.dispatchEvent(JZ),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(TU)}function eq(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function JE(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case h9.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(J),this.state=E8.TOUCH_ROTATE;break;case h9.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(J),this.state=E8.TOUCH_PAN;break;default:this.state=E8.NONE}break;case 2:switch(this.touches.TWO){case h9.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=E8.TOUCH_DOLLY_PAN;break;case h9.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=E8.TOUCH_DOLLY_ROTATE;break;default:this.state=E8.NONE}break;default:this.state=E8.NONE}if(this.state!==E8.NONE)this.dispatchEvent(JZ)}function QE(J){switch(this._trackPointer(J),this.state){case E8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case E8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case E8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case E8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=E8.NONE}}function $E(J){if(this.enabled===!1)return;J.preventDefault()}function ZE(J){if(J.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function KE(J){if(J.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class $Z extends o6{constructor(){super();let J=new o;J.deleteAttribute("uv");let Q=new g0({side:d8}),$=new g0,Z=new P9(16777215,900,28,2);Z.position.set(0.418,16.199,0.3),this.add(Z);let K=new j(J,Q);K.position.set(-0.757,13.219,0.717),K.scale.set(31.713,28.305,28.591),this.add(K);let U=new j(J,$);U.position.set(-10.906,2.009,1.846),U.rotation.set(0,-0.195,0),U.scale.set(2.328,7.905,4.651),this.add(U);let Y=new j(J,$);Y.position.set(-5.607,-0.754,-0.758),Y.rotation.set(0,0.994,0),Y.scale.set(1.97,1.534,3.955),this.add(Y);let X=new j(J,$);X.position.set(6.167,0.857,7.803),X.rotation.set(0,0.561,0),X.scale.set(3.927,6.285,3.687),this.add(X);let q=new j(J,$);q.position.set(-2.017,0.018,6.124),q.rotation.set(0,0.333,0),q.scale.set(2.002,4.566,2.064),this.add(q);let N=new j(J,$);N.position.set(2.291,-0.756,-2.621),N.rotation.set(0,-0.286,0),N.scale.set(1.546,1.552,1.496),this.add(N);let E=new j(J,$);E.position.set(-2.193,-0.369,-5.547),E.rotation.set(0,0.516,0),E.scale.set(3.875,3.487,2.986),this.add(E);let W=new j(J,$7(50));W.position.set(-16.116,14.37,8.208),W.scale.set(0.1,2.428,2.739),this.add(W);let O=new j(J,$7(50));O.position.set(-16.109,18.021,-8.207),O.scale.set(0.1,2.425,2.751),this.add(O);let H=new j(J,$7(17));H.position.set(14.904,12.198,-1.832),H.scale.set(0.15,4.265,6.331),this.add(H);let F=new j(J,$7(43));F.position.set(-0.462,8.89,14.52),F.scale.set(4.38,5.441,0.088),this.add(F);let G=new j(J,$7(20));G.position.set(3.235,11.486,-12.541),G.scale.set(2.5,2,0.1),this.add(G);let D=new j(J,$7(100));D.position.set(0,20,0),D.scale.set(1,0.1,1),this.add(D)}dispose(){let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function $7(J){let Q=new i6;return Q.color.setScalar(J),Q}function jU(J,Q=!1){let $=J[0].index!==null,Z=new Set(Object.keys(J[0].attributes)),K=new Set(Object.keys(J[0].morphAttributes)),U={},Y={},X=J[0].morphTargetsRelative,q=new L8,N=0;for(let E=0;E<J.length;++E){let W=J[E],O=0;if($!==(W.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let H in W.attributes){if(!Z.has(H))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+'. All geometries must have compatible attributes; make sure "'+H+'" attribute exists among all geometries, or in none of them.'),null;if(U[H]===void 0)U[H]=[];U[H].push(W.attributes[H]),O++}if(O!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". Make sure all geometries have the same number of attributes."),null;if(X!==W.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let H in W.morphAttributes){if(!K.has(H))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+".  .morphAttributes must be consistent throughout all geometries."),null;if(Y[H]===void 0)Y[H]=[];Y[H].push(W.morphAttributes[H])}if(Q){let H;if($)H=W.index.count;else if(W.attributes.position!==void 0)H=W.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". The geometry must have either an index or a position attribute"),null;q.addGroup(N,H,E),N+=H}}if($){let E=0,W=[];for(let O=0;O<J.length;++O){let H=J[O].index;for(let F=0;F<H.count;++F)W.push(H.getX(F)+E);E+=J[O].attributes.position.count}q.setIndex(W)}for(let E in U){let W=SU(U[E]);if(!W)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" attribute."),null;q.setAttribute(E,W)}for(let E in Y){let W=Y[E][0].length;if(W===0)break;q.morphAttributes=q.morphAttributes||{},q.morphAttributes[E]=[];for(let O=0;O<W;++O){let H=[];for(let G=0;G<Y[E].length;++G)H.push(Y[E][G][O]);let F=SU(H);if(!F)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" morphAttribute."),null;q.morphAttributes[E].push(F)}}return q}function SU(J){let Q,$,Z,K=-1,U=0;for(let N=0;N<J.length;++N){let E=J[N];if(Q===void 0)Q=E.array.constructor;if(Q!==E.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=E.itemSize;if($!==E.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(Z===void 0)Z=E.normalized;if(Z!==E.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(K===-1)K=E.gpuType;if(K!==E.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;U+=E.count*$}let Y=new Q(U),X=new l8(Y,$,Z),q=0;for(let N=0;N<J.length;++N){let E=J[N];if(E.isInterleavedBufferAttribute){let W=q/$;for(let O=0,H=E.count;O<H;O++)for(let F=0;F<$;F++){let G=E.getComponent(O,F);X.setComponent(O+W,F,G)}}else Y.set(E.array,q);q+=E.count*$}if(K!==void 0)X.gpuType=K;return X}function m7(J,Q=[]){J.updateMatrixWorld(!0);let $=J.matrixWorld.clone().invert(),Z=new Set;for(let E of Q){if(!E)continue;E.traverse((W)=>Z.add(W))}let K=new Map;J.traverse((E)=>{if(!E.isMesh||Z.has(E))return;if(Array.isArray(E.material))return;if(E.matrixWorld.determinant()<0)return;let W=`${E.material.uuid}|${E.castShadow?1:0}|${E.receiveShadow?1:0}`,O=K.get(W);if(!O)O={material:E.material,castShadow:E.castShadow,receiveShadow:E.receiveShadow,meshes:[]},K.set(W,O);O.meshes.push(E)});let U=new c0;U.name="MergedStaticGeometry",J.add(U);let Y=new Set,X=new O8;for(let E of K.values()){if(E.meshes.length<2)continue;let W=[],O=!0;for(let G of E.meshes){if(!G.geometry||!G.geometry.attributes?.position){O=!1;break}let D=G.geometry.index?G.geometry.toNonIndexed():G.geometry.clone();if(!D.attributes.normal)D.computeVertexNormals();if(!D.attributes.uv)D.setAttribute("uv",new Z8(new Float32Array(D.attributes.position.count*2),2));for(let R of Object.keys(D.attributes))if(R!=="position"&&R!=="normal"&&R!=="uv")D.deleteAttribute(R);D.morphAttributes={},X.multiplyMatrices($,G.matrixWorld),D.applyMatrix4(X),W.push(D)}if(!O||W.length<2){for(let G of W)G.dispose();continue}let H=jU(W,!1);for(let G of W)G.dispose();if(!H)continue;let F=new j(H,E.material);F.castShadow=E.castShadow,F.receiveShadow=E.receiveShadow,U.add(F);for(let G of E.meshes)G.parent?.remove(G),Y.add(G.geometry)}let q=new Set;J.traverse((E)=>{if(E.isMesh&&E.geometry)q.add(E.geometry)});for(let E of Y)if(!q.has(E))E.dispose();function N(E){if(!E.children||E.children.length===0)return;for(let W=E.children.length-1;W>=0;W--){let O=E.children[W];if(N(O),O.isGroup&&O!==U&&!Z.has(O)&&O.children.length===0)E.remove(O)}}N(J),J.updateMatrixWorld(!0),J.traverse((E)=>{if(E.isMesh||E.isGroup)E.matrixAutoUpdate=!1})}var UE=["map","bumpMap","roughnessMap","normalMap","emissiveMap","alphaMap"];function eJ(J){if(!J)return;let Q=new Set,$=new Set,Z=new Set;J.traverse((K)=>{if(K.geometry)Q.add(K.geometry);if(K.material){let U=Array.isArray(K.material)?K.material:[K.material];for(let Y of U){if(!Y)continue;$.add(Y);for(let X of UE)if(Y[X]&&typeof Y[X].dispose==="function")Z.add(Y[X])}}if(K.isLight&&K.shadow&&K.shadow.map)K.shadow.map.dispose(),K.shadow.map=null}),J.parent?.remove(J);for(let K of Z)K.dispose();for(let K of $)K.dispose();for(let K of Q)K.dispose()}function F9(J=1337){let Q=J>>>0;return()=>{return Q=1664525*Q+1013904223>>>0,Q/4294967296}}function s8(J,Q=1,$=1,Z=!0){let K=new fJ(J);if(K.wrapS=I7,K.wrapT=I7,K.repeat.set(Q,$),K.anisotropy=8,Z)K.colorSpace=n6;return K.needsUpdate=!0,K}function yU(){let $=document.createElement("canvas");$.width=1024,$.height=512;let Z=$.getContext("2d"),K=document.createElement("canvas");K.width=1024,K.height=512;let U=K.getContext("2d"),Y=F9(4021),X=Z.createLinearGradient(0,0,1024,512);X.addColorStop(0,"#9c5227"),X.addColorStop(0.28,"#be6b35"),X.addColorStop(0.55,"#8e451e"),X.addColorStop(0.82,"#c57239"),X.addColorStop(1,"#984d23"),Z.fillStyle=X,Z.fillRect(0,0,1024,512),U.fillStyle="#4c4c4c",U.fillRect(0,0,1024,512);for(let q=0;q<4;q++){let N=q*512/4,E=128,W=(Y()-0.5)*26;Z.fillStyle=W>0?`rgba(255,180,105,${W/255})`:`rgba(38,14,4,${-W/255})`,Z.fillRect(0,N,1024,128)}for(let q=0;q<512;q+=2){let N=0.005+Y()*0.004,E=2+Y()*6,W=Y()*Math.PI*2,O=Y()>0.42,H=0.05+Y()*0.16;Z.strokeStyle=O?`rgba(42, 16, 6, ${H})`:`rgba(240, 158, 86, ${H*0.85})`,Z.lineWidth=1+Y()*2.2,Z.beginPath();for(let F=0;F<=1024;F+=24){let G=q+Math.sin(F*N+W)*E;if(F===0)Z.moveTo(F,G);else Z.lineTo(F,G)}Z.stroke(),U.strokeStyle=O?"rgba(95,95,95,0.22)":"rgba(55,55,55,0.18)",U.lineWidth=1.5,U.beginPath();for(let F=0;F<=1024;F+=32){let G=q+Math.sin(F*N+W)*E;if(F===0)U.moveTo(F,G);else U.lineTo(F,G)}U.stroke()}for(let q=0;q<7;q++){let N=80+Y()*864,E=40+Y()*432,W=18+Y()*34,O=7+Y()*13,H=Z.createRadialGradient(N,E,1,N,E,W);H.addColorStop(0,"rgba(34, 12, 4, 0.72)"),H.addColorStop(0.55,"rgba(66, 26, 9, 0.35)"),H.addColorStop(1,"rgba(66, 26, 9, 0)"),Z.save(),Z.translate(N,E),Z.scale(1,O/W),Z.fillStyle=H,Z.beginPath(),Z.arc(0,0,W,0,Math.PI*2),Z.fill(),Z.restore()}return{map:s8($,1,1,!0),roughnessMap:s8(K,1,1,!1)}}function JQ(){let $=document.createElement("canvas");$.width=512,$.height=512;let Z=$.getContext("2d"),K=F9(8842),U=Z.createLinearGradient(0,0,512,512);U.addColorStop(0,"#c8b6a2"),U.addColorStop(0.5,"#d5c4b0"),U.addColorStop(1,"#bda893"),Z.fillStyle=U,Z.fillRect(0,0,512,512);for(let q=0;q<240;q++){let N=K()*512,E=0.04+K()*0.1;Z.strokeStyle=K()>0.45?`rgba(115, 92, 70, ${E})`:`rgba(248, 238, 224, ${E})`,Z.lineWidth=0.8+K()*2.5,Z.beginPath(),Z.moveTo(0,N),Z.bezierCurveTo(168.96,N+(K()-0.5)*14,337.92,N+(K()-0.5)*14,512,N+(K()-0.5)*6),Z.stroke()}let Y=Z.getImageData(0,0,512,512),X=Y.data;for(let q=0;q<2800;q++){let N=Math.floor(K()*511),E=Math.floor(K()*511),W=K()>0.5,O=W?255:95,H=W?248:78,F=W?238:62,G=W?0.05:0.06,D=1-G;for(let R=0;R<2;R++)for(let I=0;I<2;I++){let V=((E+R)*512+(N+I))*4;X[V]=X[V]*D+O*G,X[V+1]=X[V+1]*D+H*G,X[V+2]=X[V+2]*D+F*G}}return Z.putImageData(Y,0,0),{map:s8($,2,2,!0)}}function vU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=document.createElement("canvas");Z.width=512,Z.height=512;let K=Z.getContext("2d"),U=F9(5190);$.fillStyle="#365140",$.fillRect(0,0,512,512);for(let E=0;E<60;E++){let W=U()*512,O=U()*512,H=36+U()*90,F=$.createRadialGradient(W,O,2,W,O,H),G=U()>0.45;F.addColorStop(0,G?"rgba(94, 128, 104, 0.14)":"rgba(20, 34, 26, 0.16)"),F.addColorStop(1,"rgba(42, 64, 51, 0)"),$.fillStyle=F,$.beginPath(),$.arc(W,O,H,0,Math.PI*2),$.fill()}K.fillStyle="#808080",K.fillRect(0,0,512,512);let Y=$.getImageData(0,0,512,512),X=K.getImageData(0,0,512,512),q=Y.data,N=X.data;for(let E=0;E<24000;E++){let W=Math.floor(U()*511),O=Math.floor(U()*511),H=U(),F=H>0.52,G=F?116:16,D=F?148:28,R=F?126:20,I=F?0.12:0.16,V=1-I,L=Math.floor(95+H*75);for(let S=0;S<2;S++)for(let _=0;_<2;_++){let w=((O+S)*512+(W+_))*4;q[w]=q[w]*V+G*I,q[w+1]=q[w+1]*V+D*I,q[w+2]=q[w+2]*V+R*I,N[w]=L,N[w+1]=L,N[w+2]=L}}return $.putImageData(Y,0,0),K.putImageData(X,0,0),{map:s8(Q,4,3,!0),bumpMap:s8(Z,6,4,!1)}}function fU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=F9(7712);$.fillStyle="#151916",$.fillRect(0,0,512,512);for(let Y=0;Y<90;Y++){let X=Z()*512,q=Z()*512,N=45+Z()*120,E=Z(),W=E<0.42?"rgba(38, 46, 36, 0.19)":E<0.72?"rgba(48, 36, 28, 0.16)":"rgba(8, 11, 9, 0.24)";for(let O of[-512,0,512])for(let H of[-512,0,512]){let F=X+O,G=q+H;if(F+N<0||F-N>512||G+N<0||G-N>512)continue;let D=$.createRadialGradient(F,G,4,F,G,N);D.addColorStop(0,W),D.addColorStop(1,"rgba(20, 24, 20, 0)"),$.fillStyle=D,$.beginPath(),$.arc(F,G,N,0,Math.PI*2),$.fill()}}let K=$.getImageData(0,0,512,512),U=K.data;for(let Y=0;Y<14000;Y++){let X=Math.floor(Z()*511),q=Math.floor(Z()*511),N=Z()>0.5,E=N?255:0,W=N?255:0,O=N?245:0,H=N?0.022:0.05,F=1-H;for(let G=0;G<2;G++)for(let D=0;D<2;D++){let R=((q+G)*512+(X+D))*4;U[R]=U[R]*F+E*H,U[R+1]=U[R+1]*F+W*H,U[R+2]=U[R+2]*F+O*H}}return $.putImageData(K,0,0),s8(Q,1,1,!0)}function xU(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d");$.fillStyle="#1a1c1d",$.fillRect(0,0,256,256);let Z=8;for(let K=0;K<256;K+=Z){let U=K/Z%2===0?0:Z/2;for(let Y=0;Y<256;Y+=Z)$.fillStyle="#070809",$.beginPath(),$.arc(Y+U,K,2.3,0,Math.PI*2),$.fill()}return s8(Q,3,2,!0)}function QQ(){let Q=document.createElement("canvas");Q.width=1024,Q.height=1024;let $=Q.getContext("2d"),Z=F9(9921),K=$.createRadialGradient(512,512,40,512,512,512);K.addColorStop(0,"#222526"),K.addColorStop(0.45,"#151718"),K.addColorStop(0.85,"#0d0e10"),K.addColorStop(1,"#090a0b"),$.fillStyle=K,$.fillRect(0,0,1024,1024);for(let U=0;U<90;U++){let Y=Z()*1024,X=Z()*1024,q=40+Z()*140,N=$.createRadialGradient(Y,X,2,Y,X,q);N.addColorStop(0,Z()>0.5?"rgba(54, 58, 56, 0.08)":"rgba(6, 7, 8, 0.12)"),N.addColorStop(1,"rgba(18, 20, 21, 0)"),$.fillStyle=N,$.beginPath(),$.arc(Y,X,q,0,Math.PI*2),$.fill()}return s8(Q,1,1,!0)}function bU(){let $=document.createElement("canvas");$.width=512,$.height=256;let Z=$.getContext("2d");Z.fillStyle="#141618",Z.fillRect(0,0,512,256),Z.strokeStyle="rgba(255,255,255,0.03)",Z.lineWidth=1;for(let K=0;K<512;K+=8)Z.beginPath(),Z.moveTo(K,0),Z.lineTo(K,256),Z.stroke();for(let K=0;K<256;K+=8)Z.beginPath(),Z.moveTo(0,K),Z.lineTo(512,K),Z.stroke();return Z.fillStyle="rgba(210, 214, 218, 0.55)",Z.font="bold 20px sans-serif",Z.textAlign="center",Z.fillText("STUDIO PRO",256,222),Z.fillStyle="rgba(180, 184, 188, 0.35)",Z.font="11px sans-serif",Z.fillText("SOFTBOX 90×60",256,238),s8($,1,1,!0)}function hU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=F9(12041);$.fillStyle="#8ec3a6",$.fillRect(0,0,512,512);for(let Y=0;Y<110;Y++){let X=Z()*512,q=Z()*512,N=34+Z()*110,E=Z(),W=E<0.36?"rgba(164, 206, 180, 0.22)":E<0.68?"rgba(104, 152, 128, 0.20)":E<0.88?"rgba(196, 198, 176, 0.16)":"rgba(128, 124, 108, 0.14)";for(let O of[-512,0,512])for(let H of[-512,0,512]){let F=X+O,G=q+H;if(F+N<0||F-N>512||G+N<0||G-N>512)continue;let D=$.createRadialGradient(F,G,4,F,G,N);D.addColorStop(0,W),D.addColorStop(1,"rgba(142, 195, 166, 0)"),$.fillStyle=D,$.beginPath(),$.arc(F,G,N,0,Math.PI*2),$.fill()}}for(let Y=128;Y<512;Y+=128)$.fillStyle="rgba(72, 106, 86, 0.08)",$.fillRect(0,Y,512,2);let K=$.getImageData(0,0,512,512),U=K.data;for(let Y=0;Y<16000;Y++){let X=Math.floor(Z()*511),q=Math.floor(Z()*511),N=Z()>0.48,E=N?236:58,W=N?242:76,O=N?228:64,H=N?0.045:0.055,F=1-H;for(let G=0;G<2;G++)for(let D=0;D<2;D++){let R=((q+G)*512+(X+D))*4;U[R]=U[R]*F+E*H,U[R+1]=U[R+1]*F+W*H,U[R+2]=U[R+2]*F+O*H}}return $.putImageData(K,0,0),s8(Q,1,1,!0)}function gU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=F9(22317);$.fillStyle="#8c8982",$.fillRect(0,0,512,512);for(let Y=0;Y<120;Y++){let X=Z()*512,q=Z()*512,N=30+Z()*120,E=Z(),W=E<0.35?"rgba(176, 170, 158, 0.22)":E<0.68?"rgba(84, 80, 72, 0.24)":E<0.88?"rgba(136, 122, 102, 0.18)":"rgba(54, 52, 48, 0.22)";for(let O of[-512,0,512])for(let H of[-512,0,512]){let F=X+O,G=q+H;if(F+N<0||F-N>512||G+N<0||G-N>512)continue;let D=$.createRadialGradient(F,G,4,F,G,N);D.addColorStop(0,W),D.addColorStop(1,"rgba(140, 137, 130, 0)"),$.fillStyle=D,$.beginPath(),$.arc(F,G,N,0,Math.PI*2),$.fill()}}{let Y=185+Z()*140,X=Z()*70;$.strokeStyle="rgba(54, 50, 46, 0.24)",$.lineWidth=0.9,$.beginPath(),$.moveTo(Y,X);while(X<452)X+=16+Z()*22,Y+=(Z()-0.5)*14,$.lineTo(Y,X);$.stroke()}for(let Y=0;Y<18;Y++){let X=Z()*512,q=Z()*512,N=1.2+Z()*2.6;$.fillStyle=Z()>0.35?"rgba(58, 54, 48, 0.28)":"rgba(168, 160, 144, 0.22)",$.beginPath(),$.arc(X,q,N,0,Math.PI*2),$.fill()}let K=$.getImageData(0,0,512,512),U=K.data;for(let Y=0;Y<20000;Y++){let X=Math.floor(Z()*511),q=Math.floor(Z()*511),N=Z()>0.5,E=N?218:42,W=N?214:40,O=N?204:36,H=N?0.055:0.075,F=1-H;for(let G=0;G<2;G++)for(let D=0;D<2;D++){let R=((q+G)*512+(X+D))*4;U[R]=U[R]*F+E*H,U[R+1]=U[R+1]*F+W*H,U[R+2]=U[R+2]*F+O*H}}return $.putImageData(K,0,0),s8(Q,1,1,!0)}function pU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=F9(33109);$.fillStyle="#dcdad2",$.fillRect(0,0,512,512),$.strokeStyle="rgba(130, 124, 112, 0.22)",$.lineWidth=1.5;for(let Y=1;Y<4;Y++){let X=Y*512/4;$.beginPath(),$.moveTo(X,0),$.lineTo(X,512),$.stroke(),$.beginPath(),$.moveTo(0,X),$.lineTo(512,X),$.stroke()}for(let Y=0;Y<42;Y++){let X=Z()*512,q=Z()*512,N=24+Z()*88,E=Z(),W=E<0.45?"rgba(176, 154, 122, 0.16)":E<0.78?"rgba(154, 146, 134, 0.12)":"rgba(242, 240, 232, 0.18)",O=$.createRadialGradient(X,q,4,X,q,N);O.addColorStop(0,W),O.addColorStop(1,"rgba(220, 218, 210, 0)"),$.fillStyle=O,$.beginPath(),$.arc(X,q,N,0,Math.PI*2),$.fill()}let K=$.getImageData(0,0,512,512),U=K.data;for(let Y=0;Y<12000;Y++){let X=Math.floor(Z()*511),q=Math.floor(Z()*511),N=Z()>0.5,E=N?250:140,W=N?248:134,O=N?240:124,H=N?0.04:0.05,F=1-H;for(let G=0;G<2;G++)for(let D=0;D<2;D++){let R=((q+G)*512+(X+D))*4;U[R]=U[R]*F+E*H,U[R+1]=U[R+1]*F+W*H,U[R+2]=U[R+2]*F+O*H}}return $.putImageData(K,0,0),s8(Q,2,2,!0)}function mU(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=F9(44921);$.fillStyle="#1d453b",$.fillRect(0,0,512,512);let K=24;for(let U=0;U<512;U+=K){let Y=(Z()-0.5)*18,X=Math.max(12,Math.min(48,Math.round(29+Y*0.6))),q=Math.max(38,Math.min(92,Math.round(69+Y))),N=Math.max(32,Math.min(82,Math.round(59+Y*0.85)));$.fillStyle=`rgb(${X},${q},${N})`,$.fillRect(0,U,512,K-2);for(let E=0;E<5;E++){let W=U+2+Z()*(K-6);$.strokeStyle=Z()>0.5?"rgba(10, 26, 22, 0.28)":"rgba(64, 118, 102, 0.16)",$.lineWidth=0.8+Z()*1.1,$.beginPath(),$.moveTo(0,W),$.lineTo(512,W+(Z()-0.5)*2),$.stroke()}$.fillStyle="rgba(8, 18, 15, 0.78)",$.fillRect(0,U+K-2,512,2),$.fillStyle="rgba(82, 134, 118, 0.16)",$.fillRect(0,U,512,1)}return s8(Q,3,2,!0)}function ZZ(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=F9(55081);$.fillStyle="#7b6a56",$.fillRect(0,0,512,512);let K=16,U=512/K;for(let Y=0;Y<K;Y++){let X=Y*U,q=(Z()-0.5)*28,N=Math.max(76,Math.min(162,Math.round(123+q))),E=Math.max(66,Math.min(144,Math.round(106+q*0.88))),W=Math.max(52,Math.min(122,Math.round(86+q*0.72)));$.fillStyle=`rgb(${N},${E},${W})`,$.fillRect(X,0,U-1.5,512);let O=Math.floor(Z()*512);$.fillStyle="rgba(34, 26, 20, 0.5)",$.fillRect(X,O,U,1.5);for(let H=0;H<10;H++){let F=X+2+Z()*(U-5);$.strokeStyle=Z()>0.45?"rgba(48, 38, 28, 0.2)":"rgba(182, 162, 134, 0.14)",$.lineWidth=0.8+Z()*1.4,$.beginPath(),$.moveTo(F,0),$.bezierCurveTo(F+(Z()-0.5)*4,168.96,F+(Z()-0.5)*4,337.92,F+(Z()-0.5)*3,512),$.stroke()}$.fillStyle="rgba(30, 24, 18, 0.65)",$.fillRect(X+U-1.5,0,1.5,512)}return s8(Q,4,3,!0)}var N8={length:10.8,width:6.5,height:3.6,eaveHeight:2.26,bevelStartZ:-1.72,wallThick:0.16,plinthHeight:0.24,plinthOverhang:0.22};function YE(J){let Q=new c0;Q.name="WorshipHallDiorama",J.add(Q);let $=yU(),Z=JQ(),K=vU(),U=fU(),Y=xU(),X=QQ(),q=bU(),N={birch:new g0({map:Z.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new g0({map:Z.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new g0({color:1447961,roughness:0.88,metalness:0.05}),interiorWall:new g0({map:U,color:16777215,roughness:0.92,metalness:0.02}),ceilingDark:new g0({map:U,color:13159878,roughness:0.95,metalness:0.02}),carpet:new g0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.014,color:12046272,roughness:0.93,metalness:0}),stageCarpet:new g0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.012,color:13164240,roughness:0.9,metalness:0}),stepTrim:new g0({color:1316630,roughness:0.65,metalness:0.12}),curtain:new g0({color:855822,roughness:0.96,metalness:0}),pewWood:new g0({map:$.map,roughnessMap:$.roughnessMap,color:16766904,roughness:0.3,metalness:0.06}),pewSeat:new g0({color:2106402,roughness:0.86,metalness:0.02}),pewMetal:new g0({color:1316375,roughness:0.45,metalness:0.65}),aluminum:new g0({color:13685976,roughness:0.28,metalness:0.88}),darkMetal:new g0({color:1974564,roughness:0.42,metalness:0.78}),speakerBox:new g0({color:1382168,roughness:0.72,metalness:0.14}),speakerGrille:new g0({map:Y,color:2040356,roughness:0.58,metalness:0.52}),paCabinet:new g0({color:1250582,roughness:0.68,metalness:0.16}),paGrille:new g0({map:Y,color:1777184,roughness:0.54,metalness:0.55}),softboxHood:new g0({map:q,color:16777215,roughness:0.82,metalness:0.05,side:b8}),softboxPlain:new g0({color:1316376,roughness:0.84,metalness:0.05,side:b8}),softboxDiffuser:new g0({color:16775406,emissive:16773336,emissiveIntensity:2.2,roughness:0.3,side:b8}),ledTube:new g0({color:16777215,emissive:16251903,emissiveIntensity:3.4,roughness:0.15}),crossMetal:new g0({color:2500906,roughness:0.34,metalness:0.78}),crossGlow:new g0({color:13621972,emissive:11058354,emissiveIntensity:0.65,roughness:0.4}),tvBezel:new g0({color:1184533,roughness:0.38,metalness:0.45}),tvScreen:new g0({color:1840145,roughness:0.12,metalness:0.28}),studioFloor:new g0({map:X,color:16777215,roughness:0.9,metalness:0.04})},E=new j(new W6(46,64),N.studioFloor);E.rotation.x=-Math.PI/2,E.position.y=-(N8.plinthHeight+0.08),E.receiveShadow=!0,Q.add(E);let W=XE(Q,N);NE(Q,N),qE(Q,N);let O=EE(Q,N),H=OE(Q,N);HE(Q,N,H),DE(Q,N);let F=FE(Q,N);GE(Q,N),m7(Q,[W]);let G=VE(J,Q,H,F,O);return{root:Q,lights:G,materials:N,softboxParts:H,ceilingParts:F,crossGlowParts:O,leftWallGroup:W}}function XE(J,Q){let{length:$,width:Z,height:K,eaveHeight:U,bevelStartZ:Y,wallThick:X,plinthHeight:q,plinthOverhang:N}=N8,E=$/2,W=Z/2,O=new c0;O.name="DioramaShell",J.add(O);let H=new j(new o($+2*(X+N),q,Z+2*(X+N)),Q.birch);H.position.set(0,-q/2-0.08,0),H.castShadow=!0,H.receiveShadow=!0,O.add(H);let F=new j(new o($+2*X,0.1,Z+2*X),Q.birchDarker);F.position.set(0,-0.05,0),F.castShadow=!0,F.receiveShadow=!0,O.add(F);let G=new j(new H8($,Z),Q.carpet);G.rotation.x=-Math.PI/2,G.position.set(0,0.002,0),G.receiveShadow=!0,O.add(G);let D=new j(new o($+X,0.075,X),Q.birch);D.position.set(-X/2,0.0375,W+X/2),D.castShadow=!0,D.receiveShadow=!0,O.add(D);let R=new j(new o(X,0.075,Z+2*X),Q.birch);R.position.set(E+X/2,0.0375,0),R.castShadow=!0,R.receiveShadow=!0,O.add(R);let I=new z8;I.moveTo(-(W+X),0),I.lineTo(W+X,0),I.lineTo(W+X,U+0.06),I.lineTo(-(Y-0.05),K+X),I.lineTo(-(W+X),K+X),I.closePath();let V=new Q9(I,{depth:X,bevelEnabled:!1});V.rotateY(Math.PI/2);let L=new j(V,Q.exteriorShell);L.position.set(-E-X,0,0),L.castShadow=!0,L.receiveShadow=!0,O.add(L);let S=new z8;S.moveTo(-W,0),S.lineTo(W,0),S.lineTo(W,U),S.lineTo(-Y,K),S.lineTo(-W,K),S.closePath();let _=new a8(S);_.rotateY(Math.PI/2);let w=_.attributes.position,y=_.attributes.uv;for(let l=0;l<w.count;l++)y.setXY(l,(w.getZ(l)+W)/Z,w.getY(l)/K);y.needsUpdate=!0;let z=new j(_,Q.interiorWall);z.position.set(-E+0.005,0,0),z.receiveShadow=!0,O.add(z);let M=new j(new o(X+0.008,K+X,0.03),Q.birch);M.position.set(-E-X/2,(K+X)/2,W+X-0.01),M.castShadow=!0,M.receiveShadow=!0,O.add(M);let A=new j(new o(0.03,K+X,X+0.008),Q.birch);A.position.set(-E-0.01,(K+X)/2,W+X/2),A.castShadow=!0,A.receiveShadow=!0,O.add(A);let f=new j(new o($+X,U+0.06,X),Q.exteriorShell);f.position.set(-X/2,(U+0.06)/2,-W-X/2),f.castShadow=!0,f.receiveShadow=!0,O.add(f);let b=new j(new H8($,U),Q.interiorWall);b.position.set(0,U/2,-W+0.004),b.receiveShadow=!0,O.add(b);let d=Y- -W,i=K-U,m=Math.hypot(d,i),e=Math.atan2(i,d),u=(-W+Y)/2,$0=(U+K)/2,E0=new c0;E0.position.set(0,$0,u),E0.rotation.x=-e;let V0=new j(new o($+X,X,m+0.14),Q.exteriorShell);V0.position.set(-X/2,X/2,0),V0.castShadow=!0,V0.receiveShadow=!0,E0.add(V0);let T0=new j(new H8($,m+0.02),Q.ceilingDark);T0.rotation.x=Math.PI/2,T0.position.set(0,-0.003,0),T0.receiveShadow=!0,E0.add(T0),O.add(E0);let n=W+X-Y,X0=(Y+W+X)/2,k0=new j(new o($+X,X,n),Q.exteriorShell);k0.position.set(-X/2,K+X/2,X0-0.028),k0.castShadow=!0,k0.receiveShadow=!0,O.add(k0);let G0=new j(new H8($,W-Y+0.02),Q.ceilingDark);G0.rotation.x=Math.PI/2,G0.position.set(0,K-0.003,(Y+W)/2),G0.receiveShadow=!0,O.add(G0);let N0=new j(new o($+X+0.012,X+0.006,0.036),Q.birch);N0.position.set(-X/2,K+X/2,W+X-0.008),N0.castShadow=!0,N0.receiveShadow=!0,O.add(N0);let H0=new z8;H0.moveTo(-(W+X),K),H0.lineTo(-Y,K),H0.lineTo(W,U),H0.lineTo(W,0),H0.lineTo(W+X,0),H0.lineTo(W+X,U+0.08),H0.lineTo(-(Y-0.06),K+X),H0.lineTo(-(W+X),K+X),H0.closePath();let x0=new Q9(H0,{depth:0.032,bevelEnabled:!1});x0.rotateY(Math.PI/2);let f0=new j(x0,Q.birch);f0.position.set(E-0.004,0,0),f0.castShadow=!0,f0.receiveShadow=!0,O.add(f0);let a=new j(new o($+X,0.025,X),Q.birchDarker);a.position.set(-X/2,K+0.004,W+X/2),O.add(a);let q0=new c0;q0.name="SymmetricLeftWall",q0.visible=!1,O.add(q0);let C=new j(new H8($+0.04,U),Q.interiorWall);C.rotation.y=Math.PI,C.position.set(0,U/2,W-0.008),C.castShadow=!1,C.receiveShadow=!0,q0.add(C);let B0=new c0;B0.position.set(0,$0,-u),B0.rotation.x=e;let Z0=new j(new H8($+0.04,m+0.04),Q.ceilingDark);return Z0.rotation.x=Math.PI/2,Z0.position.set(0,-0.003,0),Z0.castShadow=!1,Z0.receiveShadow=!0,B0.add(Z0),q0.add(B0),q0}function NE(J,Q){let{length:$,width:Z}=N8,K=$/2,U=Z/2,Y=new c0;Y.name="CurvedStage",J.add(Y);function X(W,O,H,F,G){let D=new z8,R=40;D.moveTo(-K,-U),D.lineTo(-K,U);for(let _=0;_<=40;_++){let w=_/40,y=U-w*Z,z=y/U,M=W+O*Math.cos(z*(Math.PI/2));D.lineTo(M,y)}D.closePath();let I=new Q9(D,{depth:H,bevelEnabled:!1,curveSegments:32});I.rotateX(-Math.PI/2);let V=I.attributes.position,L=I.attributes.uv;for(let _=0;_<V.count;_++)L.setXY(_,(V.getX(_)+K)*0.18,(V.getZ(_)+U)*0.18);L.needsUpdate=!0;let S=new j(I,[G,Q.stepTrim]);return S.position.y=F,S.castShadow=!0,S.receiveShadow=!0,S}let q=X(-2.42,0.42,0.2,0.001,Q.carpet);Y.add(q);let N=X(-2.82,0.4,0.21,0.201,Q.stageCarpet);Y.add(N);function E(W,O,H){let F=[],G=36;for(let I=0;I<=36;I++){let V=I/36,L=-U+V*Z,S=L/U,_=W+O*Math.cos(S*(Math.PI/2))+0.008;F.push(new P(_,H,L))}let D=new d9(F),R=new j(new u9(D,44,0.014,8,!1),Q.stepTrim);R.castShadow=!0,Y.add(R)}E(-2.42,0.42,0.198),E(-2.82,0.4,0.408)}function dU(J){let Q=new c0,$=new z8;$.moveTo(0,0),$.lineTo(0.42,0),$.lineTo(0.42,0.11),$.lineTo(0.14,0.34),$.lineTo(0.02,0.32),$.lineTo(0,0.22),$.closePath();let Z=new Q9($,{depth:0.62,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});Z.translate(-0.21,0,-0.31);let K=new j(Z,J.speakerBox);K.castShadow=!0,K.receiveShadow=!0,Q.add(K);let U=Math.atan2(0.23000000000000004,0.27999999999999997),Y=Math.hypot(0.27999999999999997,0.23000000000000004),X=new j(new o(Y*0.88,0.014,0.54),J.speakerGrille);X.position.set(0.075,0.228,0),X.rotation.z=-U,X.castShadow=!0,Q.add(X);let q=new o(0.12,0.06,0.018);for(let N of[-1,1]){let E=new j(q,J.darkMetal);E.position.set(-0.02,0.13,N*0.315),Q.add(E)}return Q}function qE(J,Q){let Z=dU(Q);Z.position.set(-3.12,0.412,2.02),Z.rotation.y=Math.PI-0.32,J.add(Z);let K=dU(Q);K.position.set(-3.08,0.412,-1.68),K.rotation.y=Math.PI+0.36,J.add(K)}function EE(J,Q){let $=-N8.length/2,Z=N8.width/2,K=0.41,U=new c0;U.name="StageCurtains";let Y=-Z+0.03,q=Z-0.03-Y,N=44,E=N*4,O=new H8(q,1,E,6),H=O.attributes.position;for(let V0=0;V0<H.count;V0++){let T0=H.getX(V0),n=H.getY(V0)+0.5,X0=-T0,k0=N8.height-0.025;if(X0<N8.bevelStartZ){let x0=(N8.bevelStartZ-X0)/(N8.bevelStartZ- -Z);k0=N8.height-0.025-x0*(N8.height-N8.eaveHeight)}let G0=0.41+n*(k0-0.41),N0=0.048*(0.72+0.28*(1-n)),H0=Math.sin(T0/q*N*Math.PI*2)*N0+Math.sin(T0/q*(N*0.37)*Math.PI*2)*0.012;H.setY(V0,G0),H.setZ(V0,H0)}O.computeVertexNormals();let F=new j(O,Q.curtain);F.rotation.y=Math.PI/2,F.position.set($+0.09,0,0),F.castShadow=!0,F.receiveShadow=!0,U.add(F),J.add(U);let G=new c0;G.position.set($+0.21,2.02,0);let D=new j(new o(0.055,1.32,0.068),Q.crossMetal);D.castShadow=!0,G.add(D);let R=new j(new o(0.055,0.068,0.78),Q.crossMetal);R.position.set(0,0.24,0),R.castShadow=!0,G.add(R);let I=new j(new o(0.018,1.34,0.088),Q.crossGlow);I.position.set(-0.032,0,0),G.add(I);let V=new j(new o(0.018,0.088,0.8),Q.crossGlow);V.position.set(-0.032,0.24,0),G.add(V);for(let V0 of[-0.42,0.24]){let T0=new j(new r0(0.012,0.012,0.16,8),Q.darkMetal);T0.rotation.z=Math.PI/2,T0.position.set(-0.1,V0,0),G.add(T0)}J.add(G);let L=-2.45,S=0,_=3.08,w=new c0;w.name="CeilingSuspendedTV",w.position.set(L,_,S);let y=N8.height-_,z=new j(new o(0.24,0.024,0.24),Q.darkMetal);z.position.set(-0.08,y-0.014,0),w.add(z);let M=new r0(0.008,0.008,0.018,8);for(let V0 of[-0.08,0.08])for(let T0 of[-0.08,0.08]){let n=new j(M,Q.aluminum);n.position.set(-0.08+V0,y-0.026,T0),w.add(n)}let A=y*0.55,f=y-A+0.04,b=new j(new r0(0.026,0.026,A,14),Q.darkMetal);b.position.set(-0.08,y-A/2,0),b.castShadow=!0,w.add(b);let d=new j(new r0(0.034,0.034,0.05,14),Q.aluminum);d.position.set(-0.08,y-A,0),w.add(d);let i=new j(new r0(0.02,0.02,f,14),Q.darkMetal);i.position.set(-0.08,f/2-0.02,0),i.castShadow=!0,w.add(i);let m=new c0;m.rotation.z=-0.09,w.add(m);let e=new j(new o(0.07,0.16,0.14),Q.darkMetal);e.position.set(-0.055,0,0),m.add(e);let u=new j(new o(0.025,0.06,0.58),Q.darkMetal);u.position.set(-0.035,0,0),m.add(u);for(let V0 of[-0.24,0.24]){let T0=new j(new o(0.022,0.42,0.035),Q.darkMetal);T0.position.set(-0.025,0,V0),m.add(T0)}let $0=new j(new o(0.048,0.78,1.36),Q.tvBezel);$0.castShadow=!0,$0.receiveShadow=!0,m.add($0);let E0=new j(new H8(1.31,0.73),Q.tvScreen);return E0.rotation.y=Math.PI/2,E0.position.set(0.026,0,0),m.add(E0),J.add(w),{glowMeshes:[I,V],crossPosition:G.position.clone()}}function WE(J,Q=0.018){let $=new c0;$.name="HalfCouplerClamp";let Z=Q+0.017,K=0.046,U=new j(new O6(Q+0.009,0.011,10,22),J.aluminum);U.scale.set(1,1,1.85),U.castShadow=!0,$.add(U);let Y=new j(new o(0.026,0.024,K),J.aluminum);Y.position.set(-Z-0.004,0,0),$.add(Y);let X=new j(new r0(0.0055,0.0055,K+0.01,8),J.darkMetal);X.rotation.x=Math.PI/2,X.position.set(-Z-0.008,0,0),$.add(X);let q=new j(new o(0.032,0.028,K*0.85),J.aluminum);q.position.set(Z+0.006,0.004,0),$.add(q);let N=new j(new r0(0.0055,0.0055,0.075,8),J.aluminum);N.rotation.z=Math.PI/2,N.position.set(Z+0.026,0.006,0),$.add(N);let E=new j(new r0(0.013,0.013,0.02,12),J.darkMetal);E.rotation.z=Math.PI/2,E.position.set(Z+0.056,0.006,0),$.add(E);let W=new j(new o(0.014,0.068,0.018),J.darkMetal);W.position.set(Z+0.062,0.006,0),W.rotation.x=0.35,$.add(W);let O=new j(new o(0.034,0.026,0.042),J.aluminum);O.position.set(0,-Z-0.004,0),$.add(O);let H=0.11,F=new j(new r0(0.0095,0.0095,H,12),J.aluminum);F.position.set(0,-Z-0.014-H/2,0),F.castShadow=!0,$.add(F);let G=new j(new r0(0.013,0.013,0.012,12),J.darkMetal);return G.position.set(0,-Z-0.022,0),$.add(G),{group:$,pinTipY:-Z-0.014-H}}function uU(J,Q,$,Z,K){let U=J/2,Y=Q/2,X=$/2,q=Z/2,N=-K/2,E=K/2,W=[],O=[];function H(w,y,z,M,A=!1){if(W.push(...w,...y,...z,...w,...z,...M),A)O.push(1,0,0,0,0,1,1,0,0,1,1,1);else O.push(0,0,1,0,1,1,0,0,1,1,0,1)}let F=[-U,Y,N],G=[U,Y,N],D=[U,-Y,N],R=[-U,-Y,N],I=[-X,q,E],V=[X,q,E],L=[X,-q,E],S=[-X,-q,E];H(F,G,V,I),H(R,F,I,S),H(G,D,L,V),H(L,S,R,D,!1);let _=new L8;return _.setAttribute("position",new Z8(W,3)),_.setAttribute("uv",new Z8(O,2)),_.addGroup(0,18,0),_.addGroup(18,6,1),_.computeVertexNormals(),_}function OE(J,Q){let $=new c0;$.name="LightingTruss",J.add($);let Z=-0.42,K=3.36,U=-1.68,Y=1.68,X=Y-U,q=(U+Y)/2,N=0.125,E=0.018,W=new r0(E,E,X,10);W.rotateX(Math.PI/2);let O=[[-N,-N],[N,-N],[-N,N],[N,N]];for(let[y,z]of O){let M=new j(W,Q.aluminum);M.position.set(Z+y,K+z,q),M.castShadow=!0,$.add(M)}let H=new P(0,1,0);function F(y,z,M=0.009){let A=new P().subVectors(z,y),f=A.length(),b=new j(new r0(M,M,f,6),Q.aluminum);b.position.copy(y).add(z).multiplyScalar(0.5),b.quaternion.setFromUnitVectors(H,A.normalize()),$.add(b)}let G=15,D=X/G;for(let y=0;y<=G;y++){let z=U+y*D;if(y===0||y===G||y%2===0){let M=new P(Z-N,K-N,z),A=new P(Z+N,K-N,z),f=new P(Z+N,K+N,z),b=new P(Z-N,K+N,z);F(M,A,0.011),F(A,f,0.011),F(f,b,0.011),F(b,M,0.011)}if(y<G){let M=z+D,A=y%2===0;F(new P(Z+N,K+(A?-N:N),z),new P(Z+N,K+(A?N:-N),M)),F(new P(Z-N,K+(A?N:-N),z),new P(Z-N,K+(A?-N:N),M)),F(new P(Z+(A?-N:N),K+N,z),new P(Z+(A?N:-N),K+N,M)),F(new P(Z+(A?N:-N),K-N,z),new P(Z+(A?-N:N),K-N,M))}}let R=[-1.46,0,1.46];for(let y of R){let z=N8.height-(K+N),M=new j(new r0(0.014,0.014,z,8),Q.darkMetal);M.position.set(Z,K+N+z/2,y),$.add(M);let A=new j(new o(0.18,0.025,0.18),Q.darkMetal);A.position.set(Z,N8.height-0.014,y),$.add(A)}let I=uU(0.24,0.22,0.94,0.48,0.44),V=[Q.softboxPlain,Q.softboxHood],L=new P(-4.05,1.32,0),S=[],_=[];function w(y,z=1){let M=Z+z*N,A=K-N,f=new c0;f.position.set(M,A,y),$.add(f);let{group:b,pinTipY:d}=WE(Q,E);if(z<0)b.rotation.y=Math.PI;f.add(b);let i=A+d-0.16,m=new P(M,i,y),e=new P().subVectors(L,m),u=Math.hypot(e.x,e.z),$0=Math.atan2(e.x,e.z),E0=Math.atan2(-e.y,u),V0=new c0;V0.position.set(0,d,0),V0.rotation.y=$0,f.add(V0);let T0=new j(new r0(0.019,0.022,0.072,14),Q.darkMetal);T0.position.set(0,0.018,0),V0.add(T0);let n=new j(new r0(0.005,0.005,0.045,8),Q.aluminum);n.rotation.z=Math.PI/2,n.position.set(0.024,0.022,0),V0.add(n);let X0=new j(new o(0.012,0.036,0.014),Q.darkMetal);X0.position.set(0.046,0.022,0),V0.add(X0);let k0=new j(new o(0.31,0.026,0.034),Q.darkMetal);k0.position.set(0,-0.022,0),k0.castShadow=!0,V0.add(k0);for(let l of[-1,1]){let p=new j(new o(0.024,0.165,0.034),Q.darkMetal);p.position.set(l*0.145,-0.095,0),p.castShadow=!0,V0.add(p);let C0=new j(new r0(0.024,0.024,0.02,14),Q.aluminum);if(C0.rotation.z=Math.PI/2,C0.position.set(l*0.164,-0.16,0),V0.add(C0),l===1){let J0=new j(new o(0.014,0.068,0.018),Q.darkMetal);J0.position.set(0.18,-0.175,-0.018),J0.rotation.x=0.5,V0.add(J0)}}let G0=new c0;G0.position.set(0,-0.16,0),G0.rotation.x=E0,V0.add(G0);let N0=new j(new r0(0.11,0.118,0.28,18),Q.darkMetal);N0.rotation.x=Math.PI/2,N0.position.set(0,0,-0.02),N0.castShadow=!0,G0.add(N0);let H0=new j(new r0(0.125,0.125,0.04,18),Q.aluminum);H0.rotation.x=Math.PI/2,H0.position.set(0,0,0.11),G0.add(H0);let x0=new j(new r0(0.082,0.102,0.055,16),Q.aluminum);x0.rotation.x=Math.PI/2,x0.position.set(0,0,-0.175),G0.add(x0);let f0=new j(new O6(0.052,0.008,8,16,Math.PI),Q.darkMetal);f0.position.set(0,0.095,-0.11),f0.rotation.y=Math.PI/2,G0.add(f0);let a=new j(I,V);a.position.set(0,0,0.34),a.castShadow=!0,G0.add(a);let q0=new j(new H8(0.88,0.43),Q.softboxDiffuser);q0.position.set(0,0,0.545),G0.add(q0),S.push(q0);let C=new d9([new P(-z*N*0.2,2*N,0.08),new P(0.06*z,N,0.11),new P(0.08*z,-0.06,0.05),new P(0,d-0.03,0)]),B0=new j(new u9(C,18,0.0038,6,!1),Q.aluminum);f.add(B0);let Z0=e.clone().normalize();_.push(m.clone().addScaledVector(Z0,0.56))}return w(1.32,1),w(-1.32,-1),{diffuserMeshes:S,lampPositions:_,stageAimCenter:L}}function HE(J,Q,$){let Z=new c0;Z.name="WallMountedSquareSoftbox",J.add(Z);let K=N8.width/2,U=N8.bevelStartZ- -K,Y=N8.height-N8.eaveHeight,X=Math.atan2(Y,U),q=0.78,N=2.45,E=-K+q*U,W=N8.eaveHeight+q*Y,O=-Math.cos(X),H=Math.sin(X),F=0.14,G=new c0;G.position.set(N,W,E),G.rotation.x=-X,Z.add(G);let D=new j(new o(0.16,0.016,0.26),Q.darkMetal);D.position.set(0,-0.01,0),D.castShadow=!0,D.receiveShadow=!0,G.add(D);let R=new r0(0.007,0.007,0.014,6);for(let p of[-0.055,0.055])for(let C0 of[-0.095,0.095]){let J0=new j(R,Q.aluminum);J0.position.set(p,-0.02,C0),G.add(J0)}let I=new j(new o(0.036,F,0.036),Q.darkMetal);I.position.set(0,-0.01-F/2,0),I.castShadow=!0,G.add(I);let V=new P(0,-0.012,0.095),L=new P(0,-0.1,0),S=new P().subVectors(L,V),_=new j(new o(0.024,S.length(),0.024),Q.darkMetal);_.position.copy(V).add(L).multiplyScalar(0.5),_.quaternion.setFromUnitVectors(new P(0,1,0),S.clone().normalize()),_.castShadow=!0,G.add(_);let w=W+O*F,y=E+H*F,z=new j(new o(0.044,0.044,0.044),Q.darkMetal);z.position.set(N,w,y),Z.add(z);let M=0.065,A=w-0.022,f=A-M,b=new j(new r0(0.0095,0.0095,M,12),Q.aluminum);b.position.set(N,A-M/2,y),b.castShadow=!0,Z.add(b);let d=new j(new r0(0.013,0.013,0.012,12),Q.darkMetal);d.position.set(N,A-0.016,y),Z.add(d);let i=y,m=f-0.14,e=new P(N,m,i),u=new P(-1.05,1.1,0.15),$0=new P().subVectors(u,e),E0=Math.hypot($0.x,$0.z),V0=Math.atan2($0.x,$0.z),T0=Math.atan2(-$0.y,E0),n=new c0;n.position.set(N,f,i),n.rotation.y=V0,Z.add(n);let X0=new j(new r0(0.019,0.022,0.072,14),Q.darkMetal);X0.position.set(0,0.018,0),n.add(X0);let k0=new j(new r0(0.005,0.005,0.045,8),Q.aluminum);k0.rotation.z=Math.PI/2,k0.position.set(0.024,0.022,0),n.add(k0);let G0=new j(new o(0.012,0.036,0.014),Q.darkMetal);G0.position.set(0.046,0.022,0),n.add(G0);let N0=new j(new o(0.31,0.026,0.034),Q.darkMetal);N0.position.set(0,-0.022,0),N0.castShadow=!0,n.add(N0);for(let p of[-1,1]){let C0=new j(new o(0.024,0.145,0.034),Q.darkMetal);C0.position.set(p*0.145,-0.088,0),C0.castShadow=!0,n.add(C0);let J0=new j(new r0(0.024,0.024,0.02,14),Q.aluminum);if(J0.rotation.z=Math.PI/2,J0.position.set(p*0.164,-0.14,0),n.add(J0),p===1){let M0=new j(new o(0.014,0.068,0.018),Q.darkMetal);M0.position.set(0.18,-0.155,-0.018),M0.rotation.x=0.5,n.add(M0)}}let H0=new c0;H0.position.set(0,-0.14,0),H0.rotation.x=T0,n.add(H0);let x0=new j(new r0(0.11,0.118,0.28,18),Q.darkMetal);x0.rotation.x=Math.PI/2,x0.position.set(0,0,-0.02),x0.castShadow=!0,H0.add(x0);let f0=new j(new r0(0.125,0.125,0.04,18),Q.aluminum);f0.rotation.x=Math.PI/2,f0.position.set(0,0,0.11),H0.add(f0);let a=new j(new r0(0.082,0.102,0.055,16),Q.aluminum);a.rotation.x=Math.PI/2,a.position.set(0,0,-0.175),H0.add(a);let q0=new j(new O6(0.052,0.008,8,16,Math.PI),Q.darkMetal);q0.position.set(0,0.095,-0.11),q0.rotation.y=Math.PI/2,H0.add(q0);let C=uU(0.22,0.22,0.62,0.62,0.42),B0=new j(C,[Q.softboxPlain,Q.softboxHood]);B0.position.set(0,0,0.33),B0.castShadow=!0,H0.add(B0);let Z0=new j(new H8(0.57,0.57),Q.softboxDiffuser);Z0.position.set(0,0,0.525),H0.add(Z0),$.diffuserMeshes.push(Z0);let l=$0.clone().normalize();$.wallSpotInfo={pos:e.clone().addScaledVector(l,0.54),target:new P(-1.05,0.55,0.15)}}function DE(J,Q){let $=new c0;$.name="SuspendedPASpeakers",J.add($);let Z=new z8;Z.moveTo(-0.17,-0.13),Z.lineTo(0.17,-0.175),Z.lineTo(0.17,0.175),Z.lineTo(-0.17,0.13),Z.closePath();let K=0.56,U=new Q9(Z,{depth:K,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});U.translate(0,0,-K/2);function Y(){let N=new c0,E=N8.height-3.28,W=0.23,O=Math.max(0.05,E-0.23-0.015),H=new j(new r0(0.017,0.017,O,10),Q.darkMetal);H.position.set(0,0.23+O/2,0),N.add(H);let F=new j(new o(0.16,0.022,0.16),Q.darkMetal);F.position.set(0,E-0.014,0),N.add(F);let G=new j(new o(0.032,0.022,K+0.09),Q.darkMetal);G.position.set(0,0.23,0),N.add(G);for(let V of[-1,1]){let L=new j(new o(0.032,0.25,0.02),Q.darkMetal);L.position.set(0,0.10500000000000001,V*(K/2+0.038)),N.add(L);let S=new j(new r0(0.015,0.015,0.028,10),Q.darkMetal);S.rotation.x=Math.PI/2,S.position.set(0,0,V*(K/2+0.032)),N.add(S)}let D=new c0;D.rotation.z=-0.22,N.add(D);let R=new j(U,Q.paCabinet);R.castShadow=!0,R.receiveShadow=!0,D.add(R);let I=new j(new o(0.014,0.325,K-0.025),Q.paGrille);return I.position.set(0.18,0,0),D.add(I),N}let X=Y();X.position.set(-2.45,3.28,1.38),X.rotation.y=-0.16,$.add(X);let q=Y();q.position.set(-2.45,3.28,-1.38),q.rotation.y=0.16,$.add(q)}function FE(J,Q){let $=new c0;$.name="CeilingLEDs",J.add($);let Z=[],K=[{x:-3.95,z:0,len:1.15},{x:-1.45,z:0,len:1.05},{x:1.45,z:0,len:1.18},{x:3.75,z:0,len:1.18}];for(let U of K){let Y=new c0;Y.position.set(U.x,N8.height-0.032,U.z);let X=new j(new o(U.len+0.08,0.028,0.09),Q.darkMetal);X.position.y=0.014,Y.add(X);let q=new j(new o(U.len,0.028,0.068),Q.ledTube);q.position.y=-0.008,Y.add(q),Z.push(q);for(let N of[-1,1]){let E=new j(new o(0.03,0.04,0.094),Q.aluminum);E.position.set(N*(U.len/2+0.02),0.004,0),Y.add(E)}$.add(Y)}return{tubeMeshes:Z,fixturePositions:K}}function RE(J,Q=0){let $=new c0,Z=2.28,K=0.45,U=0.42,Y=0.032,X=new j(new o(0.42,0.055,2.28),J.pewSeat);X.position.set(0,0.45,0),X.castShadow=!0,X.receiveShadow=!0,$.add(X);let q=new j(new o(0.39,0.016,2.25),J.pewSeat);q.position.set(0,0.481,0),$.add(q);let N=-0.17,E=new c0;E.position.set(0.245,0.72,0),E.rotation.z=N;let W=J.pewWood,O=new o(0.036,0.165,2.2399999999999998),H=new o(0.036,0.155,2.2399999999999998);for(let I of[O,H]){let V=I.attributes.uv;for(let L=0;L<V.count;L++)V.setXY(L,V.getX(L)+Q*0.17,V.getY(L)+Q*0.23);V.needsUpdate=!0}let F=new j(O,W);F.position.set(0,0.095,0),F.castShadow=!0,F.receiveShadow=!0,E.add(F);let G=new j(H,W);G.position.set(0,-0.085,0),G.castShadow=!0,G.receiveShadow=!0,E.add(G);for(let I of[-1.1219999999999999,1.1219999999999999]){let V=new j(new o(0.044,0.44,0.03),J.pewMetal);V.position.set(0.004,-0.02,I),V.castShadow=!0,E.add(V)}$.add(E);let D=[-1.0799999999999998,0,1.0799999999999998];for(let I of D){let V=new j(new o(0.032,0.45,0.032),J.pewMetal);V.position.set(-0.16999999999999998,0.225,I),V.castShadow=!0,$.add(V);let L=new j(new o(0.032,0.47000000000000003,0.032),J.pewMetal);L.position.set(0.19,0.225,I),L.rotation.z=-0.08,L.castShadow=!0,$.add(L);let S=new j(new o(0.39999999999999997,0.032,0.032),J.pewMetal);S.position.set(0.01,0.41200000000000003,I),$.add(S);let _=new j(new o(0.39999999999999997,0.022,0.022),J.pewMetal);_.position.set(0.01,0.14,I),$.add(_)}let R=new j(new o(0.024,0.024,2.1599999999999997),J.pewMetal);return R.position.set(0.04,0.14,0),$.add(R),$}function GE(J,Q){let $=new c0;$.name="SeatingPews",J.add($);let Z=5,K=0.5,U=0.96,Y=[1.58,-1.58],X=0;for(let q=0;q<Z;q++){let N=K+q*U;for(let E=0;E<Y.length;E++){let W=RE(Q,X++);W.position.set(N,0.002,Y[E]),$.add(W)}}}function VE(J,Q,$,Z,K){let U=new t6(14477024,1975840,0.42);Q.add(U);let Y=new c9(16774374,1.35);Y.position.set(9.5,11.5,10.5),Y.castShadow=!0,Y.shadow.mapSize.set(2048,2048),Y.shadow.camera.near=2,Y.shadow.camera.far=34,Y.shadow.camera.left=-9.5,Y.shadow.camera.right=9.5,Y.shadow.camera.top=9.5,Y.shadow.camera.bottom=-9.5,Y.shadow.bias=-0.0004,Y.shadow.normalBias=0.025,Q.add(Y);let X=new c9(13359332,0.36);X.position.set(-8,6.5,-9),Q.add(X);let q=[],N=$.stageAimCenter||new P(-4.05,1,0);if($.lampPositions.forEach((H)=>{let F=new l9(16773596,44,16,Math.PI/3.1,0.65,1.45);F.position.copy(H),F.target.position.set(N.x,0.72,N.z),F.castShadow=!0,F.shadow.mapSize.set(1024,1024),F.shadow.bias=-0.0006,F.shadow.normalBias=0.02,F.userData.baseIntensity=44,Q.add(F),Q.add(F.target),q.push(F)}),$.wallSpotInfo){let H=new l9(16773596,38,16,Math.PI/3.1,0.65,1.45);H.position.copy($.wallSpotInfo.pos),H.target.position.copy($.wallSpotInfo.target),H.castShadow=!0,H.shadow.mapSize.set(1024,1024),H.shadow.bias=-0.0006,H.shadow.normalBias=0.02,H.userData.baseIntensity=38,Q.add(H),Q.add(H.target),q.push(H)}let E=[],W=[{x:-3.95,y:N8.height-0.22,z:0,intensity:9},{x:-1.45,y:N8.height-0.22,z:0,intensity:11.5},{x:1.45,y:N8.height-0.22,z:0,intensity:12.5},{x:3.75,y:N8.height-0.22,z:0,intensity:11.5}];for(let H of W){let F=new P9(16185596,H.intensity,13.5,1.6);F.position.set(H.x,H.y,H.z),F.userData.baseIntensity=H.intensity,Q.add(F),E.push(F)}let O=new P9(14477536,2.8,3.6,1.8);return O.position.set(K.crossPosition.x+0.35,K.crossPosition.y+0.15,K.crossPosition.z),Q.add(O),{hemiLight:U,studioKey:Y,studioRim:X,softboxLights:q,ceilingLights:E,crossLight:O}}var lU={id:"hall-1",name:"Камерный зал",shortName:"Зал 1",subtitle:"Архитектурный разрез · масштаб 1:1",meta:"10.8×6.5×3.6 м · сцена, ферма, скамьи",badge:"01",iconType:"chamber",fogDensity:0.022,controls:{minDistance:1.6,maxDistance:28},defaultPreset:"hero",cameraPresets:{hero:{label:"Как на фото",pos:new P(12.2,3.05,11.9),target:new P(-0.2,1.38,-0.25),fov:33},wide_rear:{label:"Камера сзади",pos:new P(4.85,1.86,0),target:new P(-3.4,1.82,0),fov:38},right_wall:{label:"Правая стена",pos:new P(2.45,1.98,-2.94),target:new P(-3.65,1.78,0.12),fov:45},stage:{label:"Сцена",pos:new P(2.8,1.88,2.55),target:new P(-4.1,1.65,0),fov:35},truss:{label:"Ферма и свет",pos:new P(2.65,2.88,1.55),target:new P(-1.15,3.08,0),fov:38},top:{label:"Вид сверху",pos:new P(1.5,13,5.4),target:new P(-0.3,0.5,0),fov:33},side_cutaway:{label:"Разрез сбоку",fullWidth:!0,pos:new P(0,1.82,18),target:new P(0,1.66,0),fov:28}},moods:{studio:{exposure:1.08,envIntensity:0.34,hemi:0.44,studioKey:1.38,studioRim:0.38,softboxMult:1,ceilingMult:1,crossMult:1},worship:{exposure:0.98,envIntensity:0.18,hemi:0.2,studioKey:0.58,studioRim:0.24,softboxMult:1.45,ceilingMult:0.28,crossMult:1.8},inspect:{exposure:1.28,envIntensity:0.62,hemi:0.82,studioKey:1.95,studioRim:0.72,softboxMult:1.15,ceilingMult:1.35,crossMult:1.1}},toggles:[{key:"ceiling",label:"Потолочные LED-лампы",defaultValue:!1},{key:"softboxes",label:"Софтбоксы сцены",defaultValue:!0},{key:"crossGlow",label:"Подсветка креста",defaultValue:!0}],build(J){let Q=YE(J),{root:$,lights:Z,materials:K,leftWallGroup:U}=Q;return{root:$,lights:Z,materials:K,applyLighting(Y,X){let q=Boolean(X.ceiling),N=Boolean(X.softboxes),E=Boolean(X.crossGlow);Z.hemiLight.intensity=Y.hemi,Z.studioKey.intensity=Y.studioKey,Z.studioRim.intensity=Y.studioRim,Z.softboxLights.forEach((W)=>{let O=W.userData.baseIntensity||44;W.visible=N,W.intensity=N?O*Y.softboxMult:0}),K.softboxDiffuser.emissiveIntensity=N?2.2*Y.softboxMult:0.04,Z.ceilingLights.forEach((W)=>{W.visible=q,W.intensity=q?W.userData.baseIntensity*Y.ceilingMult:0}),K.ledTube.emissiveIntensity=q?3.4*Math.max(0.45,Y.ceilingMult):0.06,Z.crossLight.visible=E,Z.crossLight.intensity=E?2.8*Y.crossMult:0,K.crossGlow.emissiveIntensity=E?0.9*Y.crossMult:0},updateVisibility(Y){if(U)U.visible=Y.z<N8.width/2-0.02&&Y.x<N8.length/2+0.15&&Y.y<N8.height+0.1},dispose(){eJ($)}}}};var s9={length:19.2,width:9,backstageEndX:-3.4,prosceniumFrontX:-2.85,stageApronEndX:-0.85,auditoriumHeight:5.2,backstageHeight:6.7,stageHeight:1.05,wallThick:0.36,plinthHeight:0.32,plinthOverhang:0.32};function KZ(J,Q,$,Z){let K=Z/2,U=new Q6;return U.moveTo(J-K,Q),U.lineTo(J-K,$),U.lineTo(J+K,$),U.lineTo(J+K,Q),U.closePath(),U}function M6(J,Q,$,Z,K){let U=J.attributes.position,Y=J.attributes.uv;for(let X=0;X<U.count;X++)Y.setXY(X,(U.getX(X)-Q)/$,(U.getY(X)-Z)/K);Y.needsUpdate=!0}function cU(J,Q,$,Z,K=28,U=!1){let Y=Z-$,X=(Q*Q+Y*Y)/(2*Y),q=Z-X;for(let N=0;N<=K;N++){let E=U?1-N/K:N/K,W=-Q+E*(2*Q),O=q+Math.sqrt(Math.max(0,X*X-W*W));J.lineTo(W,O)}}function ME(){let J=new c0;J.name="AuditoriumHallDiorama";let Q=JQ(),$=QQ(),Z=hU(),K=gU(),U=pU(),Y=mU(),X=ZZ(),q=ZZ();q.repeat.set(3,2);let N={birch:new g0({map:Q.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new g0({map:Q.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new g0({color:1447961,roughness:0.88,metalness:0.05}),mintWall:new g0({map:Z,color:15398124,roughness:0.92,metalness:0.02}),creamPlaster:new g0({map:U,color:15460054,roughness:0.94,metalness:0.01}),rawConcrete:new g0({map:K,color:14670802,roughness:0.95,metalness:0.02}),agedCeiling:new g0({map:U,color:16777215,roughness:0.95,metalness:0.01}),greenTimberCeiling:new g0({map:Y,color:16777215,roughness:0.82,metalness:0.04}),floorboards:new g0({map:X,color:16051941,roughness:0.78,metalness:0.03}),stageWood:new g0({map:q,color:14077890,roughness:0.86,metalness:0.02}),stageFrontWood:new g0({map:q,color:12761256,roughness:0.88,metalness:0.02}),stageEdgeTrim:new g0({color:7496786,roughness:0.72,metalness:0.05}),windowFrame:new g0({color:6443070,roughness:0.82,metalness:0.04}),creamDoor:new g0({map:Q.map,color:14208440,roughness:0.74,metalness:0.03}),windowLight:new g0({color:16775402,emissive:16773076,emissiveIntensity:2.35,roughness:0.2,side:b8}),darkMetal:new g0({color:1777185,roughness:0.46,metalness:0.72}),whitePlastic:new g0({color:15461094,roughness:0.55,metalness:0.05}),festoonBulb:new g0({color:16776694,emissive:16771266,emissiveIntensity:2.6,roughness:0.2}),studioFloor:new g0({map:$,color:16777215,roughness:0.9,metalness:0.04})},E=new j(new W6(65,64),N.studioFloor);E.rotation.x=-Math.PI/2,E.position.y=-(s9.plinthHeight+0.1),E.receiveShadow=!0,J.add(E);let{leftWallGroup:W,rearWallGroup:O,roofGroup:H}=kE(J,N);zE(J,N);let F=BE(J,N);m7(H,[]),m7(J,[W,O,H]);let G=_E(J,F);return{root:J,lights:G,materials:N,leftWallGroup:W,rearWallGroup:O,roofGroup:H}}function kE(J,Q){let{length:$,width:Z,backstageEndX:K,prosceniumFrontX:U,auditoriumHeight:Y,backstageHeight:X,stageHeight:q,wallThick:N,plinthHeight:E,plinthOverhang:W}=s9,O=$/2,H=Z/2,F=new c0;F.name="Hall2Shell",J.add(F);let G=new j(new o($+2*(N+W),E,Z+2*(N+W)),Q.birch);G.position.set(0,-E/2-0.1,0),G.castShadow=!0,G.receiveShadow=!0,F.add(G);let D=new j(new o($+2*N,0.12,Z+2*N),Q.birchDarker);D.position.set(0,-0.06,0),D.castShadow=!0,D.receiveShadow=!0,F.add(D);let R=O-U,I=new j(new H8(R,Z),Q.floorboards);I.rotation.x=-Math.PI/2,I.position.set((U+O)/2,0.003,0),I.receiveShadow=!0,F.add(I);let V=new j(new o($+N,0.09,N),Q.birch);V.position.set(-N/2,0.045,H+N/2),V.castShadow=!0,V.receiveShadow=!0,F.add(V);let L=new j(new o(N,0.09,Z+2*N),Q.birch);L.position.set(O+N/2,0.045,0),L.castShadow=!0,L.receiveShadow=!0,F.add(L);let S=new j(new o(N,X+N,Z+2*N),Q.exteriorShell);S.position.set(-O-N/2,(X+N)/2,0),S.castShadow=!0,S.receiveShadow=!0,F.add(S);let _=new j(new H8(Z,X-q),Q.rawConcrete);_.rotation.y=Math.PI/2,_.position.set(-O+0.006,q+(X-q)/2,0),_.receiveShadow=!0,F.add(_);let w=new j(new o(N+0.01,X+N,0.04),Q.birch);w.position.set(-O-N/2,(X+N)/2,H+N-0.015),w.castShadow=!0,w.receiveShadow=!0,F.add(w);let y=new j(new o(0.04,X+N,N+0.01),Q.birch);y.position.set(-O-0.015,(X+N)/2,H+N/2),y.castShadow=!0,y.receiveShadow=!0,F.add(y);let z=[-8.25,-6.5,-4.75],M=0.98,A=2.05,f=4.2,b=new z8;b.moveTo(-O-N,0),b.lineTo(0.8,0),b.lineTo(0.8,3.95),b.lineTo(2.9,3.95),b.lineTo(2.9,0),b.lineTo(O,0),b.lineTo(O,Y+N),b.lineTo(U,Y+N),b.lineTo(U,X+N),b.lineTo(-O-N,X+N),b.closePath();for(let t of z)b.holes.push(KZ(t,A,f,M));let d=new Q9(b,{depth:N,bevelEnabled:!1}),i=new j(d,Q.exteriorShell);i.position.set(0,0,-H-N),i.castShadow=!0,i.receiveShadow=!0,F.add(i);let m=new z8;m.moveTo(-O,q),m.lineTo(K,q),m.lineTo(K,X),m.lineTo(-O,X),m.closePath();for(let t of z)m.holes.push(KZ(t,A,f,M));let e=new a8(m);M6(e,-O,K- -O,q,X-q);let u=new j(e,Q.rawConcrete);u.position.set(0,0,-H+0.006),u.receiveShadow=!0,F.add(u);let $0=new z8;$0.moveTo(U,0),$0.lineTo(0.8,0),$0.lineTo(0.8,3.95),$0.lineTo(2.9,3.95),$0.lineTo(2.9,0),$0.lineTo(O,0),$0.lineTo(O,Y),$0.lineTo(U,Y),$0.closePath();let E0=new a8($0);M6(E0,U,R,0,Y);let V0=new j(E0,Q.mintWall);V0.position.set(0,0,-H+0.006),V0.receiveShadow=!0,F.add(V0);function T0(t,O0,v0,y0){let u0=f-A,e0=(A+f)/2,G8=N-0.02,D8=v0+y0*(G8/2),$8=new j(new o(M+0.02,0.04,G8),Q.rawConcrete);$8.position.set(O0,A+0.015,D8),$8.receiveShadow=!0,t.add($8);let h0=new j(new o(M+0.02,0.04,G8),Q.rawConcrete);h0.position.set(O0,f-0.015,D8),t.add(h0);for(let A8 of[-1,1]){let E9=new j(new o(0.04,u0,G8),Q.rawConcrete);E9.position.set(O0+A8*(M/2-0.015),e0,D8),E9.receiveShadow=!0,t.add(E9)}let V8=v0+y0*(N-0.1),J8=0.055,u8=new j(new o(M,J8,0.07),Q.windowFrame);u8.position.set(O0,f-J8/2,V8),t.add(u8);let R9=new j(new o(M,J8,0.07),Q.windowFrame);R9.position.set(O0,A+J8/2,V8),t.add(R9);for(let A8 of[-1,1]){let E9=new j(new o(J8,u0,0.07),Q.windowFrame);E9.position.set(O0+A8*(M/2-J8/2),e0,V8),t.add(E9)}let y8=3.55,T9=new j(new o(M-0.08,0.05,0.06),Q.windowFrame);T9.position.set(O0,y8,V8),t.add(T9);let W8=y8-A,g8=new j(new o(0.045,W8,0.055),Q.windowFrame);g8.position.set(O0,A+W8/2,V8),t.add(g8);let p8=new j(new o(M-0.08,0.032,0.045),Q.windowFrame);p8.position.set(O0,2.8,V8),t.add(p8);let I8=new j(new H8(M-0.02,u0-0.02),Q.windowLight);if(I8.position.set(O0,e0,v0+y0*(N-0.03)),y0>0)I8.rotation.y=Math.PI;t.add(I8)}for(let t of z)T0(F,t,-H,-1);let n=0.8,X0=2.9,k0=X0-n,G0=(n+X0)/2,N0=3.95,H0=2.45,x0=N;for(let t of[n+0.015,X0-0.015]){let O0=new j(new o(0.03,N0,x0),Q.mintWall);O0.position.set(t,N0/2,-H-x0/2),O0.receiveShadow=!0,F.add(O0)}let f0=new j(new o(k0,0.03,x0),Q.mintWall);f0.position.set(G0,N0-0.015,-H-x0/2),F.add(f0);let a=new j(new H8(k0,N0-H0),Q.mintWall);a.position.set(G0,H0+(N0-H0)/2,-H-0.28),a.receiveShadow=!0,F.add(a);let q0=new j(new H8(k0-0.04,H0-0.02),Q.exteriorShell);q0.position.set(G0,H0/2,-H-N+0.01),F.add(q0);let C=-H-0.28,B0=new j(new o(k0,0.07,0.09),Q.windowFrame);B0.position.set(G0,H0,C),F.add(B0);for(let t of[n+0.04,X0-0.04]){let O0=new j(new o(0.06,H0,0.09),Q.windowFrame);O0.position.set(t,H0/2,C),F.add(O0)}let Z0=(k0-0.14)/2,l=new j(new o(Z0,H0-0.05,0.05),Q.creamDoor);l.position.set(n+0.07+Z0/2,(H0-0.05)/2,C+0.01),l.castShadow=!0,l.receiveShadow=!0,F.add(l);for(let t of[0.55,1.35,2.05]){let O0=new j(new o(Z0-0.14,0.09,0.025),Q.birchDarker);O0.position.set(n+0.07+Z0/2,t,C+0.036),F.add(O0)}let p=new j(new o(Z0,H0-0.05,0.05),Q.creamDoor);p.position.set(X0-0.07-Z0/2,(H0-0.05)/2,C+0.01),p.castShadow=!0,p.receiveShadow=!0,F.add(p);for(let t of[0.55,1.35,2.05]){let O0=new j(new o(Z0-0.14,0.09,0.025),Q.birchDarker);O0.position.set(X0-0.07-Z0/2,t,C+0.036),F.add(O0)}for(let t of[G0-0.07,G0+0.07]){let O0=new j(new o(0.022,0.22,0.04),Q.darkMetal);O0.position.set(t,1.08,C+0.05),F.add(O0)}let C0=U-K,J0=2.95,M0=4.02,T=4.58,k=new z8;k.moveTo(-H,q),k.lineTo(H,q),k.lineTo(H,X),k.lineTo(-H,X),k.closePath();let g=new Q6;g.moveTo(-J0,q),g.lineTo(-J0,M0),cU(g,J0,M0,T,28,!1),g.lineTo(J0,q),g.closePath(),k.holes.push(g);let K0=new Q9(k,{depth:C0,bevelEnabled:!1});K0.rotateY(Math.PI/2);let Y0=K0.attributes.position,r=K0.attributes.uv;for(let t=0;t<Y0.count;t++)r.setXY(t,(Y0.getZ(t)+H)/Z,(Y0.getY(t)-q)/(X-q));r.needsUpdate=!0;let b0=new j(K0,Q.rawConcrete);b0.position.set(K,0,0),b0.castShadow=!0,b0.receiveShadow=!0,F.add(b0);for(let t of[-H,J0]){let O0=H-J0,v0=new z8;v0.moveTo(t,q),v0.lineTo(t+O0,q),v0.lineTo(t+O0,Y),v0.lineTo(t,Y),v0.closePath();let y0=new a8(v0);M6(y0,-H,Z,q,Y-q),y0.rotateY(Math.PI/2);let u0=new j(y0,Q.mintWall);u0.position.set(U+0.006,0,0),u0.receiveShadow=!0,F.add(u0)}let z0=new z8;z0.moveTo(-J0,M0),cU(z0,J0,M0,T,28,!1),z0.lineTo(J0,Y),z0.lineTo(-J0,Y),z0.closePath();let w0=new a8(z0);M6(w0,-J0,J0*2,M0,Y-M0),w0.rotateY(Math.PI/2);let m0=new j(w0,Q.creamPlaster);m0.position.set(U+0.006,0,0),m0.receiveShadow=!0,F.add(m0);let F0=new j(new H8(Z+2*N,X+N-Y),Q.exteriorShell);F0.rotation.y=Math.PI/2,F0.position.set(U+0.004,Y+(X+N-Y)/2,0),F0.castShadow=!0,F0.receiveShadow=!0,F.add(F0);let A0=new j(new o(C0,X-q+N,N),Q.birch);A0.position.set((K+U)/2,q+(X-q+N)/2,H+N/2),A0.castShadow=!0,A0.receiveShadow=!0,F.add(A0);let p0=new c0;p0.name="Hall2RoofCutaway",F.add(p0);let d0=U-(-O-N),S0=new j(new o(d0,N,Z+2*N),Q.exteriorShell);S0.position.set((-O-N+U)/2,X+N/2,0),S0.castShadow=!0,S0.receiveShadow=!0,p0.add(S0);let s0=K- -O,n0=new j(new H8(s0,Z),Q.greenTimberCeiling);n0.rotation.x=Math.PI/2,n0.position.set((-O+K)/2,X-0.005,0),n0.receiveShadow=!0,p0.add(n0);for(let t of[-1,1]){let O0=K- -O-0.25,v0=new j(new r0(0.036,0.036,O0,12),Q.darkMetal);v0.rotation.z=Math.PI/2,v0.position.set((-O+K)/2,5.75,t*4.28),v0.castShadow=!0,F.add(v0);for(let y0 of[-8.8,-6.5,-4.1]){let u0=new j(new o(0.04,0.08,0.24),Q.darkMetal);u0.position.set(y0,5.75,t*4.38),F.add(u0)}}let q8=new j(new o(R,N,Z+2*N),Q.exteriorShell);q8.position.set((U+O)/2,Y+N/2,0),q8.castShadow=!0,q8.receiveShadow=!0,p0.add(q8);let v=new j(new H8(R,Z),Q.agedCeiling);v.rotation.x=Math.PI/2,v.position.set((U+O)/2,Y-0.005,0),v.receiveShadow=!0,p0.add(v);let D0=new j(new o(d0+0.012,N+0.008,0.04),Q.birch);D0.position.set((-O-N+U)/2,X+N/2,H+N-0.014),D0.castShadow=!0,D0.receiveShadow=!0,p0.add(D0);let Q0=new j(new o(0.04,X-Y+N+0.008,0.04),Q.birch);Q0.position.set(U-0.014,Y+(X-Y+N)/2,H+N-0.014),Q0.castShadow=!0,Q0.receiveShadow=!0,p0.add(Q0);let U0=new j(new o(R+0.012,N+0.008,0.04),Q.birch);U0.position.set((U+O)/2,Y+N/2,H+N-0.014),U0.castShadow=!0,U0.receiveShadow=!0,p0.add(U0);let P0=new j(new o(R,0.03,N),Q.birchDarker);P0.position.set((U+O)/2,Y+0.005,H+N/2),p0.add(P0);let _0=new j(new o(0.04,N+0.008,Z+2*N+0.012),Q.birch);_0.position.set(O-0.012,Y+N/2,0),_0.castShadow=!0,_0.receiveShadow=!0,p0.add(_0);let l0=new j(new o(0.04,Y+N,N+0.008),Q.birch);l0.position.set(O-0.012,(Y+N)/2,-H-N/2),l0.castShadow=!0,l0.receiveShadow=!0,F.add(l0);let t0=new c0;t0.name="Hall2SymmetricLeftWall",t0.visible=!1,F.add(t0);let R8=new z8;R8.moveTo(-K,q),R8.lineTo(O,q),R8.lineTo(O,X),R8.lineTo(-K,X),R8.closePath();for(let t of z)R8.holes.push(KZ(-t,A,f,M));let K8=new a8(R8);M6(K8,-K,O- -K,q,X-q),K8.rotateY(Math.PI);let n8=new j(K8,Q.rawConcrete);n8.position.set(0,0,H-0.008),n8.receiveShadow=!0,t0.add(n8);for(let t of z)T0(t0,t,H-0.008,1);let k8=new z8;k8.moveTo(-O,0),k8.lineTo(-4.75,0),k8.lineTo(-4.75,2.15),k8.lineTo(-3.65,2.15),k8.lineTo(-3.65,0),k8.lineTo(-U,0),k8.lineTo(-U,Y),k8.lineTo(-O,Y),k8.closePath();let k6=new a8(k8);M6(k6,-O,R,0,Y),k6.rotateY(Math.PI);let $9=new j(k6,Q.mintWall);$9.position.set(0,0,H-0.008),$9.receiveShadow=!0,t0.add($9);for(let t of[3.65,4.75]){let O0=new j(new o(0.04,2.15,0.2),Q.creamPlaster);O0.position.set(t,1.075,H+0.08),t0.add(O0)}let z6=new j(new o(1.14,0.04,0.2),Q.creamPlaster);z6.position.set(4.2,2.15,H+0.08),t0.add(z6);let w9=H+0.1,Z7=new j(new o(1.1,0.06,0.08),Q.windowFrame);Z7.position.set(4.2,2.12,w9),t0.add(Z7);for(let t of[3.69,4.71]){let O0=new j(new o(0.06,2.12,0.08),Q.windowFrame);O0.position.set(t,1.06,w9),t0.add(O0)}let i9=0.96,K7=2.09,A9=new j(new o(i9,K7,0.05),Q.creamDoor);A9.position.set(4.2,K7/2,w9),A9.receiveShadow=!0,t0.add(A9);for(let t of[0.48,1.18,1.78]){let O0=new j(new o(i9-0.14,0.08,0.024),Q.birchDarker);O0.position.set(4.2,t,w9-0.028),t0.add(O0)}let U7=new j(new o(0.022,0.2,0.04),Q.darkMetal);U7.position.set(3.84,1.02,w9-0.04),t0.add(U7);let j8=new c0;j8.name="Hall2SymmetricRearWall",j8.visible=!1,F.add(j8);let r8=new z8;r8.moveTo(-H,0),r8.lineTo(-0.85,0),r8.lineTo(-0.85,2.25),r8.lineTo(0.65,2.25),r8.lineTo(0.65,0),r8.lineTo(H,0),r8.lineTo(H,Y),r8.lineTo(-H,Y),r8.closePath();let Y7=new a8(r8);M6(Y7,-H,Z,0,Y),Y7.rotateY(-Math.PI/2);let X7=new j(Y7,Q.mintWall);X7.position.set(O-0.008,0,0),X7.receiveShadow=!0,j8.add(X7);let B6=-0.85,_6=0.65,I6=(B6+_6)/2,B=_6-B6,x=2.25;for(let t of[B6,_6]){let O0=new j(new o(0.15,x,0.04),Q.creamPlaster);O0.position.set(O+0.065,x/2,t),j8.add(O0)}let c=new j(new o(0.15,0.04,B+0.04),Q.creamPlaster);c.position.set(O+0.065,x,I6),j8.add(c);let s=O+0.08,h=new j(new o(0.08,0.06,B),Q.windowFrame);h.position.set(s,x-0.03,I6),j8.add(h);for(let t of[B6+0.04,_6-0.04]){let O0=new j(new o(0.08,x,0.06),Q.windowFrame);O0.position.set(s,x/2,t),j8.add(O0)}let W0=(B-0.14)/2,I0=x-0.06;for(let t of[-1,1]){let O0=I6+t*(W0/2+0.005),v0=new j(new o(0.05,I0,W0),Q.creamDoor);v0.position.set(s,I0/2,O0),v0.receiveShadow=!0,j8.add(v0);for(let u0 of[0.5,1.24,1.88]){let e0=new j(new o(0.024,0.08,W0-0.12),Q.birchDarker);e0.position.set(s-0.028,u0,O0),j8.add(e0)}let y0=new j(new o(0.04,0.2,0.022),Q.darkMetal);y0.position.set(s-0.042,1.04,I6+t*0.065),j8.add(y0)}let j0=new j(new o(0.03,0.035,Z-0.3),Q.darkMetal);return j0.position.set(O-0.03,2.65,0),j8.add(j0),{leftWallGroup:t0,rearWallGroup:j8,roofGroup:p0}}function zE(J,Q){let{length:$,width:Z,prosceniumFrontX:K,stageApronEndX:U,stageHeight:Y,wallThick:X}=s9,q=$/2,N=Z/2,E=new c0;E.name="Hall2Stage",J.add(E);let W=K- -q,O=new j(new o(W,Y,Z),Q.exteriorShell);O.position.set((-q+K)/2,Y/2,0),O.castShadow=!0,O.receiveShadow=!0,E.add(O);let H=new j(new H8(W,Z),Q.stageWood);H.rotation.x=-Math.PI/2,H.position.set((-q+K)/2,Y+0.003,0),H.receiveShadow=!0,E.add(H);function F(z,M,A,f,b){let d=new H8(z,M);d.rotateX(-Math.PI/2);let i=d.attributes.position,m=d.attributes.uv;for(let u=0;u<i.count;u++){let $0=A+i.getX(u),E0=f+i.getZ(u);m.setXY(u,($0+q)/W,(E0+N)/Z)}m.needsUpdate=!0;let e=new j(d,Q.stageWood);return e.position.set(A,b+0.003,f),e.receiveShadow=!0,e}let G=new j(new o(W,Y,X),Q.birchDarker);G.position.set((-q+K)/2,Y/2,N+X/2),G.castShadow=!0,G.receiveShadow=!0,E.add(G);let D=U-K,R=6.04,I=(K+U)/2,V=new j(new o(D,Y,R),Q.stageFrontWood);V.position.set(I,Y/2,0),V.castShadow=!0,V.receiveShadow=!0,E.add(V),E.add(F(D,R,I,0,Y));let L=new j(new o(0.032,0.032,R+0.01),Q.stageEdgeTrim);L.position.set(U-0.005,Y-0.012,0),E.add(L);let S=6,_=Y/S,w=0.28,y=N-3.02;for(let z of[-1,1]){let M=z*(3.02+y/2);for(let A=0;A<S;A++){let f=(A+1)*_,b=U-A*w,d=b-K,i=new j(new o(d,f,y),Q.stageFrontWood);i.position.set(K+d/2,f/2,M),i.castShadow=!0,i.receiveShadow=!0,E.add(i),E.add(F(d,y,K+d/2,M,f));let m=new j(new o(0.024,0.02,y),Q.stageEdgeTrim);m.position.set(b-0.008,f-0.008,M),E.add(m)}}}function BE(J,Q){let{width:$,auditoriumHeight:Z}=s9,K=$/2,U=new c0;U.name="Hall2CeilingFixtures",J.add(U);let Y=[-2.1,1.2,4.5,7.8],X=[-3.4,-1.7,0,1.7,3.4],q=Z-0.28,N=0.08,E=new f7(0.055,10,8),W=new r0(0.028,0.032,0.075,10),O=new r0(0.004,0.004,0.14,6);for(let H of Y){let F=[];for(let R=0;R<=16;R++){let I=R/16,V=-K+I*$,L=q-N*Math.sin(I*Math.PI);F.push(new P(H,L,V))}let G=new d9(F),D=new j(new u9(G,24,0.008,6,!1),Q.darkMetal);U.add(D);for(let R of X){let I=(R+K)/$,V=q-N*Math.sin(I*Math.PI),L=new j(O,Q.darkMetal);L.position.set(H,V-0.07,R),U.add(L);let S=new j(W,Q.whitePlastic);S.position.set(H,V-0.155,R),U.add(S);let _=new j(E,Q.festoonBulb);_.position.set(H,V-0.23,R),_.scale.set(0.92,1.15,0.92),U.add(_)}}return{wireXs:Y,bulbY:q-0.34}}function _E(J,Q){let $=new t6(15002856,2499616,0.52);J.add($);let Z=new c9(16774632,1.38);Z.position.set(16,19,17.5),Z.castShadow=!0,Z.shadow.mapSize.set(2048,2048),Z.shadow.camera.near=2,Z.shadow.camera.far=56,Z.shadow.camera.left=-14,Z.shadow.camera.right=14,Z.shadow.camera.top=14,Z.shadow.camera.bottom=-14,Z.shadow.bias=-0.0005,Z.shadow.normalBias=0.03,J.add(Z);let K=new c9(13162726,0.42);K.position.set(-14,11,-15),J.add(K);let U=[],Y=new l9(16773332,145,22,Math.PI/2.6,0.55,1.3);Y.position.set(-6.5,4.1,-4.35),Y.target.position.set(-6.6,1.05,0.6),Y.castShadow=!0,Y.shadow.mapSize.set(1024,1024),Y.shadow.bias=-0.0006,Y.shadow.normalBias=0.025,Y.userData.baseIntensity=145,J.add(Y),J.add(Y.target),U.push(Y);let X=[];for(let N of Q.wireXs){let E=new P9(16772040,22,16,1.55);E.position.set(N,Q.bulbY-0.15,0),E.userData.baseIntensity=22,J.add(E),X.push(E)}let q=new l9(16771010,65,16,Math.PI/3,0.62,1.4);return q.position.set(-3.9,5.1,0.3),q.target.position.set(-7.8,1.6,-0.5),q.userData.baseIntensity=65,J.add(q),J.add(q.target),{hemiLight:$,studioKey:Z,studioRim:K,daylightLights:U,festoonLights:X,stageSpot:q}}var sU={id:"hall-2",name:"Актовый зал",shortName:"Зал 2",subtitle:"Архитектурный разрез · по видеообзору",meta:"19.2×9.0×6.7 м · арка, сцена, окна",badge:"02",iconType:"auditorium",fogDensity:0.012,controls:{minDistance:2.2,maxDistance:52},defaultPreset:"hero",cameraPresets:{hero:{label:"Общий разрез",pos:new P(22.5,7.8,21.8),target:new P(1.1,2.35,-0.4),fov:35},entrance:{label:"Вход в зал",pos:new P(7.6,2.05,0.35),target:new P(-5.5,2.45,-0.1),fov:46},from_stage:{label:"Вид со сцены",pos:new P(-2.2,2.75,0),target:new P(8.8,2.25,-0.4),fov:48},stage_front:{label:"Сцена и арка",pos:new P(3.6,2.15,0),target:new P(-5.6,2.45,0),fov:44},backstage:{label:"Закулисье",pos:new P(-2.5,2.55,2.15),target:new P(-7.8,2.55,-2.2),fov:48},top:{label:"Вид сверху",pos:new P(2.2,27.5,9.2),target:new P(1.4,0.8,0),fov:35},side_cutaway:{label:"Разрез сбоку",fullWidth:!0,pos:new P(2.1,3.1,32.5),target:new P(2.1,2.85,0),fov:30}},moods:{studio:{exposure:1.06,envIntensity:0.36,hemi:0.52,studioKey:1.38,studioRim:0.42,festoonMult:1,daylightMult:1,stageSpotMult:0.55},worship:{exposure:0.92,envIntensity:0.1,hemi:0.12,studioKey:0.24,studioRim:0.14,festoonMult:0.16,daylightMult:0.08,stageSpotMult:2.9},inspect:{exposure:1.24,envIntensity:0.62,hemi:0.88,studioKey:1.85,studioRim:0.72,festoonMult:1.3,daylightMult:1.25,stageSpotMult:0.95}},toggles:[{key:"festoon",label:"Гирлянды ламп",defaultValue:!0},{key:"daylight",label:"Дневной свет (окна)",defaultValue:!0}],build(){let J=ME(),{root:Q,lights:$,materials:Z,leftWallGroup:K,rearWallGroup:U,roofGroup:Y}=J;return{root:Q,lights:$,materials:Z,applyLighting(X,q){let N=Boolean(q.festoon),E=Boolean(q.daylight);$.hemiLight.intensity=X.hemi,$.studioKey.intensity=X.studioKey,$.studioRim.intensity=X.studioRim,$.festoonLights.forEach((W)=>{W.visible=N,W.intensity=N?W.userData.baseIntensity*X.festoonMult:0}),Z.festoonBulb.emissiveIntensity=N?2.6*Math.max(0.28,X.festoonMult):0.05,$.daylightLights.forEach((W)=>{W.visible=E,W.intensity=E?W.userData.baseIntensity*X.daylightMult:0}),Z.windowLight.emissiveIntensity=E?2.35*Math.max(0.18,X.daylightMult):0.08,$.stageSpot.visible=X.stageSpotMult>0,$.stageSpot.intensity=$.stageSpot.userData.baseIntensity*X.stageSpotMult},updateVisibility(X){let q=s9.length/2,N=s9.width/2;if(K)K.visible=X.z<N-0.05&&X.x<q+0.25&&X.y<s9.backstageHeight+0.05;if(U)U.visible=X.x<q-0.15&&X.z<N-0.05&&X.z>-N+0.05&&X.y<s9.auditoriumHeight+0.05;if(Y)Y.visible=X.y<10.5},dispose(){eJ(Q)}}}};var n9=[lU,sU];function nU(J){return n9.find((Q)=>Q.id===J)||n9[0]}function IE(J){if(J==="auditorium")return`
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
  `}function UZ(J){let Q=document.getElementById("error-banner"),$=document.getElementById("loading-overlay");if($)$.classList.add("is-hidden");if(Q)Q.textContent=J,Q.classList.remove("hidden")}function iU(){let J=document.getElementById("scene-canvas");if(!J){UZ("Не удалось найти элемент canvas для отображения 3D-сцены.");return}let Q;try{Q=new t$({canvas:J,antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!1})}catch(l){UZ(`Ваш браузер не поддерживает WebGL: ${l?.message||l}`);return}Q.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Q.setSize(window.innerWidth,window.innerHeight),Q.outputColorSpace=n6,Q.toneMapping=VJ,Q.shadowMap.enabled=!0,Q.shadowMap.type=EJ,Q.shadowMap.autoUpdate=!1,Q.shadowMap.needsUpdate=!0;let $=new o6;$.background=new Q8(723981),$.fog=new j7(723981,0.022);let Z=new g7(Q),K=Z.fromScene(new $Z,0.04).texture;$.environment=K,Z.dispose();let U=new S8(33,window.innerWidth/window.innerHeight,0.1,180),Y=new QZ(U,J);Y.enableDamping=!0,Y.dampingFactor=0.08,Y.rotateSpeed=0.72,Y.zoomSpeed=0.85,Y.panSpeed=0.7,Y.maxPolarAngle=Math.PI*0.495,Y.autoRotate=!1,Y.autoRotateSpeed=0.55;let X=document.getElementById("hall-title"),q=document.getElementById("hall-subtitle"),N=document.getElementById("hall-count-label"),E=document.getElementById("hall-menu-count"),W=document.getElementById("btn-hall-menu"),O=document.getElementById("hall-menu"),H=document.getElementById("hall-menu-list"),F=document.getElementById("hall-switcher"),G=document.getElementById("camera-preset-grid"),D=document.getElementById("hall-toggle-list"),R=document.querySelectorAll("[data-mood]"),I=document.getElementById("toggle-autorotate"),V=document.getElementById("btn-reset"),L=document.getElementById("btn-toggle-panel"),S=document.getElementById("control-panel"),_=null,w=null,y="studio",z={},M=null,A=null,f=!1,b=0,d=0,i=!1,m=14,e=new P,u=new P;function $0(l=2){if(b=Math.max(b,l),A===null)A=requestAnimationFrame(Z0)}function E0(l){if(!O||!W)return;O.classList.toggle("is-closed",!l),W.setAttribute("aria-expanded",String(l))}function V0(l){if(!_)return;let p=_.cameraPresets[l]||_.cameraPresets[_.defaultPreset];if(!p)return;if(M=null,U.position.copy(p.pos),Y.target.copy(p.target),U.fov=p.fov??33,U.updateProjectionMatrix(),Y.update(),w)w.updateVisibility(U.position);$0(3)}function T0(l){if(!_)return;let p=_.cameraPresets[l];if(!p)return;M={startTime:performance.now(),duration:750,fromPos:U.position.clone(),toPos:p.pos.clone(),fromTarget:Y.target.clone(),toTarget:p.target.clone(),fromFov:U.fov,toFov:p.fov??33},$0(4)}function n(){if(!_||!w)return;let l=_.moods[y]||_.moods.studio;Q.toneMappingExposure=l.exposure,$.environmentIntensity=l.envIntensity,w.applyLighting(l,z),Q.shadowMap.needsUpdate=!0,$0(2)}function X0(){R.forEach((l)=>{l.classList.toggle("active",l.getAttribute("data-mood")===y)})}function k0(){if(N)N.textContent=`Залы · ${n9.length}`;if(E)E.textContent=String(n9.length);if(!H)return;H.innerHTML="";for(let l of n9){let p=document.createElement("button");p.type="button",p.className="hall-option",p.setAttribute("role","menuitemradio"),p.setAttribute("data-hall-id",l.id),p.innerHTML=`
        <span class="hall-option-icon">${IE(l.iconType)}</span>
        <span class="hall-option-body">
          <span class="hall-option-title-row">
            <span class="hall-option-badge">${l.badge}</span>
            <span class="hall-option-name">${l.name}</span>
          </span>
          <span class="hall-option-meta">${l.meta}</span>
        </span>
        <span class="hall-option-check" aria-hidden="true">✓</span>
      `,p.addEventListener("click",()=>{if(E0(!1),!_||_.id!==l.id)H0(l.id,{updateUrl:!0})}),H.appendChild(p)}}function G0(l){if(!G||!_)return;G.innerHTML="";for(let[p,C0]of Object.entries(_.cameraPresets)){let J0=document.createElement("button");if(J0.type="button",J0.className=p===l?"chip active":"chip",J0.setAttribute("data-camera",p),C0.fullWidth)J0.style.gridColumn="1 / -1";J0.textContent=C0.label,J0.addEventListener("click",()=>{G.querySelectorAll("[data-camera]").forEach((M0)=>{M0.classList.toggle("active",M0===J0)}),T0(p)}),G.appendChild(J0)}}function N0(){if(!D||!_)return;D.innerHTML="",z={};for(let l of _.toggles){z[l.key]=Boolean(l.defaultValue);let p=document.createElement("label");p.className="toggle-row";let C0=document.createElement("span");C0.textContent=l.label;let J0=document.createElement("input");J0.type="checkbox",J0.id=`toggle-${l.key}`,J0.checked=z[l.key],J0.addEventListener("change",(T)=>{z[l.key]=T.target.checked,n()});let M0=document.createElement("span");M0.className="switch",M0.setAttribute("aria-hidden","true"),p.appendChild(C0),p.appendChild(J0),p.appendChild(M0),D.appendChild(p)}}function H0(l,{camKey:p=null,moodKey:C0=null,updateUrl:J0=!1}={}){let M0=nU(l);if(M=null,w)w.dispose(),w=null;if(_=M0,w=_.build($),$.add(w.root),$.fog.density=_.fogDensity??0.02,Y.minDistance=_.controls?.minDistance??1.6,Y.maxDistance=_.controls?.maxDistance??32,X)X.textContent=_.name;if(q)q.textContent=_.subtitle;if(document.title=`${_.name} — 3D-макет`,H)H.querySelectorAll("[data-hall-id]").forEach((k)=>{let g=k.getAttribute("data-hall-id")===_.id;k.classList.toggle("active",g),k.setAttribute("aria-checked",String(g))});let T=p&&_.cameraPresets[p]?p:_.defaultPreset;if(y=C0&&_.moods[C0]?C0:"studio",G0(T),N0(),X0(),n(),V0(T),J0){let k=new URL(window.location.href);k.searchParams.set("hall",_.id),k.searchParams.delete("cam"),window.history.replaceState({},"",k.toString())}}window.__HALL_STATS__=()=>({hallId:_?_.id:null,calls:Q.info.render.calls,triangles:Q.info.render.triangles,geometries:Q.info.memory.geometries,textures:Q.info.memory.textures,programs:Q.info.programs?Q.info.programs.length:0,pixelRatio:Q.getPixelRatio()}),window.__LIST_HALLS__=()=>n9.map((l)=>({id:l.id,name:l.name,shortName:l.shortName})),window.__SWITCH_HALL__=(l,p={})=>H0(l,{updateUrl:!1,...p}),k0();let x0=new URLSearchParams(window.location.search),f0=x0.get("hall")||n9[0].id,a=x0.get("cam"),q0=x0.get("mood");if(H0(f0,{camKey:a,moodKey:q0,updateUrl:!1}),x0.get("clean")==="1")for(let l of["hud-header","control-panel","hud-footer"]){let p=document.getElementById(l);if(p)p.style.display="none"}if(W)W.addEventListener("click",(l)=>{l.stopPropagation();let p=O?.classList.contains("is-closed");E0(Boolean(p))});if(document.addEventListener("click",(l)=>{if(!F||!O||O.classList.contains("is-closed"))return;if(!F.contains(l.target))E0(!1)}),document.addEventListener("keydown",(l)=>{if(l.key==="Escape")E0(!1)}),Y.addEventListener("start",()=>{M=null,f=!0,$0(1)}),Y.addEventListener("end",()=>{f=!1,$0(1)}),Y.addEventListener("change",()=>{$0(2)}),J.addEventListener("pointermove",()=>{if(f)$0(1)},{passive:!0}),J.addEventListener("wheel",()=>$0(1),{passive:!0}),R.forEach((l)=>{l.addEventListener("click",()=>{y=l.getAttribute("data-mood")||"studio",X0(),n()})}),I)I.addEventListener("change",(l)=>{if(Y.autoRotate=l.target.checked,Y.autoRotate)$0(2)});if(V)V.addEventListener("click",()=>{if(!_)return;let l=_.defaultPreset;if(G)G.querySelectorAll("[data-camera]").forEach((p)=>{p.classList.toggle("active",p.getAttribute("data-camera")===l)});T0(l)});if(L&&S)L.addEventListener("click",()=>{let l=S.classList.toggle("is-collapsed");L.setAttribute("aria-expanded",String(!l))});J.addEventListener("webglcontextlost",(l)=>{if(l.preventDefault(),A!==null)cancelAnimationFrame(A),A=null;UZ("Контекст WebGL был потерян. Попробуйте обновить страницу.")});function C(){let{innerWidth:l,innerHeight:p}=window;U.aspect=l/p,U.updateProjectionMatrix(),Q.setSize(l,p),$0(2)}window.addEventListener("resize",C);function B0(l){return 1-Math.pow(1-l,3)}function Z0(l){if(A=null,i&&l-d<m){A=requestAnimationFrame(Z0);return}if(d=l,M){let C0=Math.min(1,(l-M.startTime)/M.duration),J0=B0(C0);U.position.lerpVectors(M.fromPos,M.toPos,J0),Y.target.lerpVectors(M.fromTarget,M.toTarget,J0);let M0=M.fromFov+(M.toFov-M.fromFov)*J0;if(Math.abs(M0-U.fov)>0.0001)U.fov=M0,U.updateProjectionMatrix();if(C0>=1)M=null}if(e.copy(U.position),u.copy(Y.target),Y.update(),w)w.updateVisibility(U.position);if(Q.render($,U),!i){i=!0;let C0=document.getElementById("loading-overlay");if(C0)C0.classList.add("is-hidden")}let p=e.distanceToSquared(U.position)>0.0000001||u.distanceToSquared(Y.target)>0.0000001;if(b>0)b-=1;if(M||Y.autoRotate||p||b>0)A=requestAnimationFrame(Z0)}$0(2)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",iU);else iU();

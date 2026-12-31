var rZ="172",U6={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Y6={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},tZ=0,oQ=1,eZ=2;var aQ=1,P7=2,S9=3,N6=0,$9=1,h8=2,j9=0,fJ=1,rQ=2,tQ=3,eQ=4,JK=5,KJ=100,QK=101,$K=102,ZK=103,KK=104,UK=200,YK=201,NK=202,qK=203,XK=204,EK=205,WK=206,OK=207,HK=208,DK=209,FK=210,RK=211,GK=212,VK=213,kK=214,w7=0,A7=1,T7=2,bJ=3,S7=4,j7=5,y7=6,v7=7,MK=0,zK=1,_K=2,s9=0,IK=1,LK=2,BK=3,f7=4,CK=5,PK=6,wK=7;var UJ=301,z6=302,b7=303,x7=304,xJ=306,hJ=1000,gJ=1001,AK=1002,YJ=1003,TK=1004;var pJ=1005;var _6=1006,h7=1007;var NJ=1008;var q6=1009,SK=1010,jK=1011,mJ=1012,J$=1013,qJ=1014,X6=1015,dJ=1016,Q$=1017,$$=1018,XJ=1020,yK=35902,vK=1021,fK=1022,y9=1023,bK=1024,xK=1025,g7=1026,uJ=1027,hK=1028,Z$=1029,gK=1030,K$=1031;var U$=1033,p7=33776,m7=33777,d7=33778,u7=33779,Y$=35840,N$=35841,q$=35842,X$=35843,E$=36196,W$=37492,O$=37496,H$=37808,D$=37809,F$=37810,R$=37811,G$=37812,V$=37813,k$=37814,M$=37815,z$=37816,_$=37817,I$=37818,L$=37819,B$=37820,C$=37821,l7=36492,P$=36494,w$=36495,pK=36283,A$=36284,T$=36285,S$=36286;var mK=3201;var dK=0,uK=1,I6="",EJ="srgb",lJ="srgb-linear",j$="linear",L8="srgb";var lK=512,cK=513,nK=514,y$=515,sK=516,iK=517,oK=518,aK=519;var v$="300 es",rK=2000;class i9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){if(this._listeners===void 0)return!1;let $=this._listeners;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){if(this._listeners===void 0)return;let Z=this._listeners[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let $=this._listeners[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,U=Z.length;K<U;K++)Z[K].call(this,J);J.target=null}}}var r8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],CZ=1234567,PJ=Math.PI/180,k6=180/Math.PI;function L6(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(r8[J&255]+r8[J>>8&255]+r8[J>>16&255]+r8[J>>24&255]+"-"+r8[Q&255]+r8[Q>>8&255]+"-"+r8[Q>>16&15|64]+r8[Q>>24&255]+"-"+r8[$&63|128]+r8[$>>8&255]+"-"+r8[$>>16&255]+r8[$>>24&255]+r8[Z&255]+r8[Z>>8&255]+r8[Z>>16&255]+r8[Z>>24&255]).toLowerCase()}function J8(J,Q,$){return Math.max(Q,Math.min($,J))}function f$(J,Q){return(J%Q+Q)%Q}function CY(J,Q,$,Z,K){return Z+(J-Q)*(K-Z)/($-Q)}function PY(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function wJ(J,Q,$){return(1-$)*J+$*Q}function wY(J,Q,$,Z){return wJ(J,Q,1-Math.exp(-$*Z))}function AY(J,Q=1){return Q-Math.abs(f$(J,Q*2)-Q)}function TY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function SY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function jY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function yY(J,Q){return J+Math.random()*(Q-J)}function vY(J){return J*(0.5-Math.random())}function fY(J){if(J!==void 0)CZ=J;let Q=CZ+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function bY(J){return J*PJ}function xY(J){return J*k6}function hY(J){return(J&J-1)===0&&J!==0}function gY(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function pY(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function mY(J,Q,$,Z,K){let{cos:U,sin:Y}=Math,N=U($/2),X=Y($/2),q=U((Q+Z)/2),E=Y((Q+Z)/2),W=U((Q-Z)/2),O=Y((Q-Z)/2),H=U((Z-Q)/2),G=Y((Z-Q)/2);switch(K){case"XYX":J.set(N*E,X*W,X*O,N*q);break;case"YZY":J.set(X*O,N*E,X*W,N*q);break;case"ZXZ":J.set(X*W,X*O,N*E,N*q);break;case"XZX":J.set(N*E,X*G,X*H,N*q);break;case"YXY":J.set(X*H,N*E,X*G,N*q);break;case"ZYZ":J.set(X*G,X*H,N*E,N*q);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function JJ(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw new Error("Invalid component type.")}}function Q9(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw new Error("Invalid component type.")}}var b$={DEG2RAD:PJ,RAD2DEG:k6,generateUUID:L6,clamp:J8,euclideanModulo:f$,mapLinear:CY,inverseLerp:PY,lerp:wJ,damp:wY,pingpong:AY,smoothstep:TY,smootherstep:SY,randInt:jY,randFloat:yY,randFloatSpread:vY,seededRandom:fY,degToRad:bY,radToDeg:xY,isPowerOfTwo:hY,ceilPowerOfTwo:gY,floorPowerOfTwo:pY,setQuaternionFromProperEuler:mY,normalize:Q9,denormalize:JJ};class V0{constructor(J=0,Q=0){V0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=J8(this.x,J.x,Q.x),this.y=J8(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=J8(this.x,J,Q),this.y=J8(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(J8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(J8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,U=this.y-J.y;return this.x=K*$-U*Z+J.x,this.y=K*Z+U*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class e0{constructor(J,Q,$,Z,K,U,Y,N,X){if(e0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,U,Y,N,X)}set(J,Q,$,Z,K,U,Y,N,X){let q=this.elements;return q[0]=J,q[1]=Z,q[2]=Y,q[3]=Q,q[4]=K,q[5]=N,q[6]=$,q[7]=U,q[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,U=$[0],Y=$[3],N=$[6],X=$[1],q=$[4],E=$[7],W=$[2],O=$[5],H=$[8],G=Z[0],R=Z[3],D=Z[6],F=Z[1],M=Z[4],V=Z[7],z=Z[2],S=Z[5],B=Z[8];return K[0]=U*G+Y*F+N*z,K[3]=U*R+Y*M+N*S,K[6]=U*D+Y*V+N*B,K[1]=X*G+q*F+E*z,K[4]=X*R+q*M+E*S,K[7]=X*D+q*V+E*B,K[2]=W*G+O*F+H*z,K[5]=W*R+O*M+H*S,K[8]=W*D+O*V+H*B,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],U=J[4],Y=J[5],N=J[6],X=J[7],q=J[8];return Q*U*q-Q*Y*X-$*K*q+$*Y*N+Z*K*X-Z*U*N}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],U=J[4],Y=J[5],N=J[6],X=J[7],q=J[8],E=q*U-Y*X,W=Y*N-q*K,O=X*K-U*N,H=Q*E+$*W+Z*O;if(H===0)return this.set(0,0,0,0,0,0,0,0,0);let G=1/H;return J[0]=E*G,J[1]=(Z*X-q*$)*G,J[2]=(Y*$-Z*U)*G,J[3]=W*G,J[4]=(q*Q-Z*N)*G,J[5]=(Z*K-Y*Q)*G,J[6]=O*G,J[7]=($*N-X*Q)*G,J[8]=(U*Q-$*K)*G,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,U,Y){let N=Math.cos(K),X=Math.sin(K);return this.set($*N,$*X,-$*(N*U+X*Y)+U+J,-Z*X,Z*N,-Z*(-X*U+N*Y)+Y+Q,0,0,1),this}scale(J,Q){return this.premultiply(_Q.makeScale(J,Q)),this}rotate(J){return this.premultiply(_Q.makeRotation(-J)),this}translate(J,Q){return this.premultiply(_Q.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var _Q=new e0;function x$(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function SJ(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function tK(){let J=SJ("canvas");return J.style.display="block",J}var PZ={};function B6(J){if(J in PZ)return;PZ[J]=!0,console.warn(J)}function eK(J,Q,$){return new Promise(function(Z,K){function U(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(U,$);break;default:Z()}}setTimeout(U,$)})}function JU(J){let Q=J.elements;Q[2]=0.5*Q[2]+0.5*Q[3],Q[6]=0.5*Q[6]+0.5*Q[7],Q[10]=0.5*Q[10]+0.5*Q[11],Q[14]=0.5*Q[14]+0.5*Q[15]}function QU(J){let Q=J.elements;if(Q[11]===-1)Q[10]=-Q[10]-1,Q[14]=-Q[14];else Q[10]=-Q[10],Q[14]=-Q[14]+1}var wZ=new e0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),AZ=new e0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function dY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,U,Y){if(this.enabled===!1||U===Y||!U||!Y)return K;if(this.spaces[U].transfer==="srgb")K.r=c9(K.r),K.g=c9(K.g),K.b=c9(K.b);if(this.spaces[U].primaries!==this.spaces[Y].primaries)K.applyMatrix3(this.spaces[U].toXYZ),K.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")K.r=$J(K.r),K.g=$J(K.g),K.b=$J(K.b);return K},fromWorkingColorSpace:function(K,U){return this.convert(K,this.workingColorSpace,U)},toWorkingColorSpace:function(K,U){return this.convert(K,U,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getLuminanceCoefficients:function(K,U=this.workingColorSpace){return K.fromArray(this.spaces[U].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,U,Y){return K.copy(this.spaces[U].toXYZ).multiply(this.spaces[Y].fromXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:wZ,fromXYZ:AZ,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:wZ,fromXYZ:AZ,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var W8=dY();function c9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function $J(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var d6;class h${static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let Q;if(J instanceof HTMLCanvasElement)Q=J;else{if(d6===void 0)d6=SJ("canvas");d6.width=J.width,d6.height=J.height;let $=d6.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);Q=d6}if(Q.width>2048||Q.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Q.toDataURL("image/jpeg",0.6);else return Q.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=SJ("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let U=0;U<K.length;U++)K[U]=c9(K[U]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(c9(Q[$]/255)*255);else Q[$]=c9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var uY=0;class c7{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uY++}),this.uuid=L6(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let U=0,Y=Z.length;U<Y;U++)if(Z[U].isDataTexture)K.push(IQ(Z[U].image));else K.push(IQ(Z[U]))}else K=IQ(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function IQ(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return h$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var lY=0;class e8 extends i9{constructor(J=e8.DEFAULT_IMAGE,Q=e8.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,U=1008,Y=1023,N=1009,X=e8.DEFAULT_ANISOTROPY,q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:lY++}),this.uuid=L6(),this.name="",this.source=new c7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=U,this.anisotropy=X,this.format=Y,this.internalFormat=null,this.type=N,this.offset=new V0(0,0),this.repeat=new V0(1,1),this.center=new V0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new e0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=q,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}e8.DEFAULT_IMAGE=null;e8.DEFAULT_MAPPING=300;e8.DEFAULT_ANISOTROPY=1;class R8{constructor(J=0,Q=0,$=0,Z=1){R8.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,U=J.elements;return this.x=U[0]*Q+U[4]*$+U[8]*Z+U[12]*K,this.y=U[1]*Q+U[5]*$+U[9]*Z+U[13]*K,this.z=U[2]*Q+U[6]*$+U[10]*Z+U[14]*K,this.w=U[3]*Q+U[7]*$+U[11]*Z+U[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,U=0.01,Y=0.1,N=J.elements,X=N[0],q=N[4],E=N[8],W=N[1],O=N[5],H=N[9],G=N[2],R=N[6],D=N[10];if(Math.abs(q-W)<0.01&&Math.abs(E-G)<0.01&&Math.abs(H-R)<0.01){if(Math.abs(q+W)<0.1&&Math.abs(E+G)<0.1&&Math.abs(H+R)<0.1&&Math.abs(X+O+D-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let M=(X+1)/2,V=(O+1)/2,z=(D+1)/2,S=(q+W)/4,B=(E+G)/4,C=(H+R)/4;if(M>V&&M>z)if(M<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(M),Z=S/$,K=B/$;else if(V>z)if(V<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(V),$=S/Z,K=C/Z;else if(z<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(z),$=B/K,Z=C/K;return this.set($,Z,K,Q),this}let F=Math.sqrt((R-H)*(R-H)+(E-G)*(E-G)+(W-q)*(W-q));if(Math.abs(F)<0.001)F=1;return this.x=(R-H)/F,this.y=(E-G)/F,this.z=(W-q)/F,this.w=Math.acos((X+O+D-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=J8(this.x,J.x,Q.x),this.y=J8(this.y,J.y,Q.y),this.z=J8(this.z,J.z,Q.z),this.w=J8(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=J8(this.x,J,Q),this.y=J8(this.y,J,Q),this.z=J8(this.z,J,Q),this.w=J8(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(J8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class g$ extends i9{constructor(J=1,Q=1,$={}){super();this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=1,this.scissor=new R8(0,0,J,Q),this.scissorTest=!1,this.viewport=new R8(0,0,J,Q);let Z={width:J,height:Q,depth:1};$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},$);let K=new e8(Z,$.mapping,$.wrapS,$.wrapT,$.magFilter,$.minFilter,$.format,$.type,$.anisotropy,$.colorSpace);K.flipY=!1,K.generateMipmaps=$.generateMipmaps,K.internalFormat=$.internalFormat,this.textures=[];let U=$.count;for(let Y=0;Y<U;Y++)this.textures[Y]=K.clone(),this.textures[Y].isRenderTargetTexture=!0,this.textures[Y].renderTarget=this;this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,K=this.textures.length;Z<K;Z++)this.textures[Z].image.width=J,this.textures[Z].image.height=Q,this.textures[Z].image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let $=0,Z=J.textures.length;$<Z;$++)this.textures[$]=J.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let Q=Object.assign({},J.texture.image);if(this.texture.source=new c7(Q),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class o9 extends g${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class n7 extends e8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class p$ extends e8{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class H9{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,U,Y){let N=$[Z+0],X=$[Z+1],q=$[Z+2],E=$[Z+3],W=K[U+0],O=K[U+1],H=K[U+2],G=K[U+3];if(Y===0){J[Q+0]=N,J[Q+1]=X,J[Q+2]=q,J[Q+3]=E;return}if(Y===1){J[Q+0]=W,J[Q+1]=O,J[Q+2]=H,J[Q+3]=G;return}if(E!==G||N!==W||X!==O||q!==H){let R=1-Y,D=N*W+X*O+q*H+E*G,F=D>=0?1:-1,M=1-D*D;if(M>Number.EPSILON){let z=Math.sqrt(M),S=Math.atan2(z,D*F);R=Math.sin(R*S)/z,Y=Math.sin(Y*S)/z}let V=Y*F;if(N=N*R+W*V,X=X*R+O*V,q=q*R+H*V,E=E*R+G*V,R===1-Y){let z=1/Math.sqrt(N*N+X*X+q*q+E*E);N*=z,X*=z,q*=z,E*=z}}J[Q]=N,J[Q+1]=X,J[Q+2]=q,J[Q+3]=E}static multiplyQuaternionsFlat(J,Q,$,Z,K,U){let Y=$[Z],N=$[Z+1],X=$[Z+2],q=$[Z+3],E=K[U],W=K[U+1],O=K[U+2],H=K[U+3];return J[Q]=Y*H+q*E+N*O-X*W,J[Q+1]=N*H+q*W+X*E-Y*O,J[Q+2]=X*H+q*O+Y*W-N*E,J[Q+3]=q*H-Y*E-N*W-X*O,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:U}=J,Y=Math.cos,N=Math.sin,X=Y($/2),q=Y(Z/2),E=Y(K/2),W=N($/2),O=N(Z/2),H=N(K/2);switch(U){case"XYZ":this._x=W*q*E+X*O*H,this._y=X*O*E-W*q*H,this._z=X*q*H+W*O*E,this._w=X*q*E-W*O*H;break;case"YXZ":this._x=W*q*E+X*O*H,this._y=X*O*E-W*q*H,this._z=X*q*H-W*O*E,this._w=X*q*E+W*O*H;break;case"ZXY":this._x=W*q*E-X*O*H,this._y=X*O*E+W*q*H,this._z=X*q*H+W*O*E,this._w=X*q*E-W*O*H;break;case"ZYX":this._x=W*q*E-X*O*H,this._y=X*O*E+W*q*H,this._z=X*q*H-W*O*E,this._w=X*q*E+W*O*H;break;case"YZX":this._x=W*q*E+X*O*H,this._y=X*O*E+W*q*H,this._z=X*q*H-W*O*E,this._w=X*q*E-W*O*H;break;case"XZY":this._x=W*q*E-X*O*H,this._y=X*O*E-W*q*H,this._z=X*q*H+W*O*E,this._w=X*q*E+W*O*H;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+U)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],U=Q[1],Y=Q[5],N=Q[9],X=Q[2],q=Q[6],E=Q[10],W=$+Y+E;if(W>0){let O=0.5/Math.sqrt(W+1);this._w=0.25/O,this._x=(q-N)*O,this._y=(K-X)*O,this._z=(U-Z)*O}else if($>Y&&$>E){let O=2*Math.sqrt(1+$-Y-E);this._w=(q-N)/O,this._x=0.25*O,this._y=(Z+U)/O,this._z=(K+X)/O}else if(Y>E){let O=2*Math.sqrt(1+Y-$-E);this._w=(K-X)/O,this._x=(Z+U)/O,this._y=0.25*O,this._z=(N+q)/O}else{let O=2*Math.sqrt(1+E-$-Y);this._w=(U-Z)/O,this._x=(K+X)/O,this._y=(N+q)/O,this._z=0.25*O}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<Number.EPSILON)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(J8(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:U}=J,Y=Q._x,N=Q._y,X=Q._z,q=Q._w;return this._x=$*q+U*Y+Z*X-K*N,this._y=Z*q+U*N+K*Y-$*X,this._z=K*q+U*X+$*N-Z*Y,this._w=U*q-$*Y-Z*N-K*X,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let $=this._x,Z=this._y,K=this._z,U=this._w,Y=U*J._w+$*J._x+Z*J._y+K*J._z;if(Y<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,Y=-Y;else this.copy(J);if(Y>=1)return this._w=U,this._x=$,this._y=Z,this._z=K,this;let N=1-Y*Y;if(N<=Number.EPSILON){let O=1-Q;return this._w=O*U+Q*this._w,this._x=O*$+Q*this._x,this._y=O*Z+Q*this._y,this._z=O*K+Q*this._z,this.normalize(),this}let X=Math.sqrt(N),q=Math.atan2(X,Y),E=Math.sin((1-Q)*q)/X,W=Math.sin(Q*q)/X;return this._w=U*E+this._w*W,this._x=$*E+this._x*W,this._y=Z*E+this._y*W,this._z=K*E+this._z*W,this._onChangeCallback(),this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(J=0,Q=0,$=0){P.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(TZ.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(TZ.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,U=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*U,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*U,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*U,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,U=J.y,Y=J.z,N=J.w,X=2*(U*Z-Y*$),q=2*(Y*Q-K*Z),E=2*(K*$-U*Q);return this.x=Q+N*X+U*E-Y*q,this.y=$+N*q+Y*X-K*E,this.z=Z+N*E+K*q-U*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=J8(this.x,J.x,Q.x),this.y=J8(this.y,J.y,Q.y),this.z=J8(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=J8(this.x,J,Q),this.y=J8(this.y,J,Q),this.z=J8(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(J8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,U=Q.x,Y=Q.y,N=Q.z;return this.x=Z*N-K*Y,this.y=K*U-$*N,this.z=$*Y-Z*U,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return LQ.copy(this).projectOnVector(J),this.sub(LQ)}reflect(J){return this.sub(LQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(J8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var LQ=new P,TZ=new H9;class C6{constructor(J=new P(1/0,1/0,1/0),Q=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(_9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(_9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=_9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0)for(let U=0,Y=K.count;U<Y;U++){if(J.isMesh===!0)J.getVertexPosition(U,_9);else _9.fromBufferAttribute(K,U);_9.applyMatrix4(J.matrixWorld),this.expandByPoint(_9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();U7.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();U7.copy($.boundingBox)}U7.applyMatrix4(J.matrixWorld),this.union(U7)}}let Z=J.children;for(let K=0,U=Z.length;K<U;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,_9),_9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(_J),Y7.subVectors(this.max,_J),u6.subVectors(J.a,_J),l6.subVectors(J.b,_J),c6.subVectors(J.c,_J),e9.subVectors(l6,u6),J6.subVectors(c6,l6),F6.subVectors(u6,c6);let Q=[0,-e9.z,e9.y,0,-J6.z,J6.y,0,-F6.z,F6.y,e9.z,0,-e9.x,J6.z,0,-J6.x,F6.z,0,-F6.x,-e9.y,e9.x,0,-J6.y,J6.x,0,-F6.y,F6.x,0];if(!BQ(Q,u6,l6,c6,Y7))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!BQ(Q,u6,l6,c6,Y7))return!1;return N7.crossVectors(e9,J6),Q=[N7.x,N7.y,N7.z],BQ(Q,u6,l6,c6,Y7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,_9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(_9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return p9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),p9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),p9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),p9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),p9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),p9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),p9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),p9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(p9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var p9=[new P,new P,new P,new P,new P,new P,new P,new P],_9=new P,U7=new C6,u6=new P,l6=new P,c6=new P,e9=new P,J6=new P,F6=new P,_J=new P,Y7=new P,N7=new P,R6=new P;function BQ(J,Q,$,Z,K){for(let U=0,Y=J.length-3;U<=Y;U+=3){R6.fromArray(J,U);let N=K.x*Math.abs(R6.x)+K.y*Math.abs(R6.y)+K.z*Math.abs(R6.z),X=Q.dot(R6),q=$.dot(R6),E=Z.dot(R6);if(Math.max(-Math.max(X,q,E),Math.min(X,q,E))>N)return!1}return!0}var cY=new C6,IJ=new P,CQ=new P;class cJ{constructor(J=new P,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else cY.setFromPoints(J).getCenter($);let Z=0;for(let K=0,U=J.length;K<U;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;IJ.subVectors(J,this.center);let Q=IJ.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(IJ,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else CQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(IJ.copy(J.center).add(CQ)),this.expandByPoint(IJ.copy(J.center).sub(CQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var m9=new P,PQ=new P,q7=new P,Q6=new P,wQ=new P,X7=new P,AQ=new P;class nJ{constructor(J=new P,Q=new P(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,m9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=m9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return m9.copy(this.origin).addScaledVector(this.direction,Q),m9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){PQ.copy(J).add(Q).multiplyScalar(0.5),q7.copy(Q).sub(J).normalize(),Q6.copy(this.origin).sub(PQ);let K=J.distanceTo(Q)*0.5,U=-this.direction.dot(q7),Y=Q6.dot(this.direction),N=-Q6.dot(q7),X=Q6.lengthSq(),q=Math.abs(1-U*U),E,W,O,H;if(q>0)if(E=U*N-Y,W=U*Y-N,H=K*q,E>=0)if(W>=-H)if(W<=H){let G=1/q;E*=G,W*=G,O=E*(E+U*W+2*Y)+W*(U*E+W+2*N)+X}else W=K,E=Math.max(0,-(U*W+Y)),O=-E*E+W*(W+2*N)+X;else W=-K,E=Math.max(0,-(U*W+Y)),O=-E*E+W*(W+2*N)+X;else if(W<=-H)E=Math.max(0,-(-U*K+Y)),W=E>0?-K:Math.min(Math.max(-K,-N),K),O=-E*E+W*(W+2*N)+X;else if(W<=H)E=0,W=Math.min(Math.max(-K,-N),K),O=W*(W+2*N)+X;else E=Math.max(0,-(U*K+Y)),W=E>0?K:Math.min(Math.max(-K,-N),K),O=-E*E+W*(W+2*N)+X;else W=U>0?-K:K,E=Math.max(0,-(U*W+Y)),O=-E*E+W*(W+2*N)+X;if($)$.copy(this.origin).addScaledVector(this.direction,E);if(Z)Z.copy(PQ).addScaledVector(q7,W);return O}intersectSphere(J,Q){m9.subVectors(J.center,this.origin);let $=m9.dot(this.direction),Z=m9.dot(m9)-$*$,K=J.radius*J.radius;if(Z>K)return null;let U=Math.sqrt(K-Z),Y=$-U,N=$+U;if(N<0)return null;if(Y<0)return this.at(N,Q);return this.at(Y,Q)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,U,Y,N,X=1/this.direction.x,q=1/this.direction.y,E=1/this.direction.z,W=this.origin;if(X>=0)$=(J.min.x-W.x)*X,Z=(J.max.x-W.x)*X;else $=(J.max.x-W.x)*X,Z=(J.min.x-W.x)*X;if(q>=0)K=(J.min.y-W.y)*q,U=(J.max.y-W.y)*q;else K=(J.max.y-W.y)*q,U=(J.min.y-W.y)*q;if($>U||K>Z)return null;if(K>$||isNaN($))$=K;if(U<Z||isNaN(Z))Z=U;if(E>=0)Y=(J.min.z-W.z)*E,N=(J.max.z-W.z)*E;else Y=(J.max.z-W.z)*E,N=(J.min.z-W.z)*E;if($>N||Y>Z)return null;if(Y>$||$!==$)$=Y;if(N<Z||Z!==Z)Z=N;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,m9)!==null}intersectTriangle(J,Q,$,Z,K){wQ.subVectors(Q,J),X7.subVectors($,J),AQ.crossVectors(wQ,X7);let U=this.direction.dot(AQ),Y;if(U>0){if(Z)return null;Y=1}else if(U<0)Y=-1,U=-U;else return null;Q6.subVectors(this.origin,J);let N=Y*this.direction.dot(X7.crossVectors(Q6,X7));if(N<0)return null;let X=Y*this.direction.dot(wQ.cross(Q6));if(X<0)return null;if(N+X>U)return null;let q=-Y*Q6.dot(AQ);if(q<0)return null;return this.at(q/U,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class H8{constructor(J,Q,$,Z,K,U,Y,N,X,q,E,W,O,H,G,R){if(H8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,U,Y,N,X,q,E,W,O,H,G,R)}set(J,Q,$,Z,K,U,Y,N,X,q,E,W,O,H,G,R){let D=this.elements;return D[0]=J,D[4]=Q,D[8]=$,D[12]=Z,D[1]=K,D[5]=U,D[9]=Y,D[13]=N,D[2]=X,D[6]=q,D[10]=E,D[14]=W,D[3]=O,D[7]=H,D[11]=G,D[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new H8().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,$=J.elements,Z=1/n6.setFromMatrixColumn(J,0).length(),K=1/n6.setFromMatrixColumn(J,1).length(),U=1/n6.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*U,Q[9]=$[9]*U,Q[10]=$[10]*U,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,U=Math.cos($),Y=Math.sin($),N=Math.cos(Z),X=Math.sin(Z),q=Math.cos(K),E=Math.sin(K);if(J.order==="XYZ"){let W=U*q,O=U*E,H=Y*q,G=Y*E;Q[0]=N*q,Q[4]=-N*E,Q[8]=X,Q[1]=O+H*X,Q[5]=W-G*X,Q[9]=-Y*N,Q[2]=G-W*X,Q[6]=H+O*X,Q[10]=U*N}else if(J.order==="YXZ"){let W=N*q,O=N*E,H=X*q,G=X*E;Q[0]=W+G*Y,Q[4]=H*Y-O,Q[8]=U*X,Q[1]=U*E,Q[5]=U*q,Q[9]=-Y,Q[2]=O*Y-H,Q[6]=G+W*Y,Q[10]=U*N}else if(J.order==="ZXY"){let W=N*q,O=N*E,H=X*q,G=X*E;Q[0]=W-G*Y,Q[4]=-U*E,Q[8]=H+O*Y,Q[1]=O+H*Y,Q[5]=U*q,Q[9]=G-W*Y,Q[2]=-U*X,Q[6]=Y,Q[10]=U*N}else if(J.order==="ZYX"){let W=U*q,O=U*E,H=Y*q,G=Y*E;Q[0]=N*q,Q[4]=H*X-O,Q[8]=W*X+G,Q[1]=N*E,Q[5]=G*X+W,Q[9]=O*X-H,Q[2]=-X,Q[6]=Y*N,Q[10]=U*N}else if(J.order==="YZX"){let W=U*N,O=U*X,H=Y*N,G=Y*X;Q[0]=N*q,Q[4]=G-W*E,Q[8]=H*E+O,Q[1]=E,Q[5]=U*q,Q[9]=-Y*q,Q[2]=-X*q,Q[6]=O*E+H,Q[10]=W-G*E}else if(J.order==="XZY"){let W=U*N,O=U*X,H=Y*N,G=Y*X;Q[0]=N*q,Q[4]=-E,Q[8]=X*q,Q[1]=W*E+G,Q[5]=U*q,Q[9]=O*E-H,Q[2]=H*E-O,Q[6]=Y*q,Q[10]=G*E+W}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(nY,J,sY)}lookAt(J,Q,$){let Z=this.elements;if(W9.subVectors(J,Q),W9.lengthSq()===0)W9.z=1;if(W9.normalize(),$6.crossVectors($,W9),$6.lengthSq()===0){if(Math.abs($.z)===1)W9.x+=0.0001;else W9.z+=0.0001;W9.normalize(),$6.crossVectors($,W9)}return $6.normalize(),E7.crossVectors(W9,$6),Z[0]=$6.x,Z[4]=E7.x,Z[8]=W9.x,Z[1]=$6.y,Z[5]=E7.y,Z[9]=W9.y,Z[2]=$6.z,Z[6]=E7.z,Z[10]=W9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,U=$[0],Y=$[4],N=$[8],X=$[12],q=$[1],E=$[5],W=$[9],O=$[13],H=$[2],G=$[6],R=$[10],D=$[14],F=$[3],M=$[7],V=$[11],z=$[15],S=Z[0],B=Z[4],C=Z[8],v=Z[12],k=Z[1],_=Z[5],A=Z[9],y=Z[13],f=Z[2],p=Z[6],n=Z[10],d=Z[14],o=Z[3],l=Z[7],K0=Z[11],Y0=Z[15];return K[0]=U*S+Y*k+N*f+X*o,K[4]=U*B+Y*_+N*p+X*l,K[8]=U*C+Y*A+N*n+X*K0,K[12]=U*v+Y*y+N*d+X*Y0,K[1]=q*S+E*k+W*f+O*o,K[5]=q*B+E*_+W*p+O*l,K[9]=q*C+E*A+W*n+O*K0,K[13]=q*v+E*y+W*d+O*Y0,K[2]=H*S+G*k+R*f+D*o,K[6]=H*B+G*_+R*p+D*l,K[10]=H*C+G*A+R*n+D*K0,K[14]=H*v+G*y+R*d+D*Y0,K[3]=F*S+M*k+V*f+z*o,K[7]=F*B+M*_+V*p+z*l,K[11]=F*C+M*A+V*n+z*K0,K[15]=F*v+M*y+V*d+z*Y0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],U=J[1],Y=J[5],N=J[9],X=J[13],q=J[2],E=J[6],W=J[10],O=J[14],H=J[3],G=J[7],R=J[11],D=J[15];return H*(+K*N*E-Z*X*E-K*Y*W+$*X*W+Z*Y*O-$*N*O)+G*(+Q*N*O-Q*X*W+K*U*W-Z*U*O+Z*X*q-K*N*q)+R*(+Q*X*E-Q*Y*O-K*U*E+$*U*O+K*Y*q-$*X*q)+D*(-Z*Y*q-Q*N*E+Q*Y*W+Z*U*E-$*U*W+$*N*q)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],U=J[4],Y=J[5],N=J[6],X=J[7],q=J[8],E=J[9],W=J[10],O=J[11],H=J[12],G=J[13],R=J[14],D=J[15],F=E*R*X-G*W*X+G*N*O-Y*R*O-E*N*D+Y*W*D,M=H*W*X-q*R*X-H*N*O+U*R*O+q*N*D-U*W*D,V=q*G*X-H*E*X+H*Y*O-U*G*O-q*Y*D+U*E*D,z=H*E*N-q*G*N-H*Y*W+U*G*W+q*Y*R-U*E*R,S=Q*F+$*M+Z*V+K*z;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/S;return J[0]=F*B,J[1]=(G*W*K-E*R*K-G*Z*O+$*R*O+E*Z*D-$*W*D)*B,J[2]=(Y*R*K-G*N*K+G*Z*X-$*R*X-Y*Z*D+$*N*D)*B,J[3]=(E*N*K-Y*W*K-E*Z*X+$*W*X+Y*Z*O-$*N*O)*B,J[4]=M*B,J[5]=(q*R*K-H*W*K+H*Z*O-Q*R*O-q*Z*D+Q*W*D)*B,J[6]=(H*N*K-U*R*K-H*Z*X+Q*R*X+U*Z*D-Q*N*D)*B,J[7]=(U*W*K-q*N*K+q*Z*X-Q*W*X-U*Z*O+Q*N*O)*B,J[8]=V*B,J[9]=(H*E*K-q*G*K-H*$*O+Q*G*O+q*$*D-Q*E*D)*B,J[10]=(U*G*K-H*Y*K+H*$*X-Q*G*X-U*$*D+Q*Y*D)*B,J[11]=(q*Y*K-U*E*K-q*$*X+Q*E*X+U*$*O-Q*Y*O)*B,J[12]=z*B,J[13]=(q*G*Z-H*E*Z+H*$*W-Q*G*W-q*$*R+Q*E*R)*B,J[14]=(H*Y*Z-U*G*Z-H*$*N+Q*G*N+U*$*R-Q*Y*R)*B,J[15]=(U*E*Z-q*Y*Z+q*$*N-Q*E*N-U*$*W+Q*Y*W)*B,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,U=J.x,Y=J.y,N=J.z,X=K*U,q=K*Y;return this.set(X*U+$,X*Y-Z*N,X*N+Z*Y,0,X*Y+Z*N,q*Y+$,q*N-Z*U,0,X*N-Z*Y,q*N+Z*U,K*N*N+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,U){return this.set(1,$,K,0,J,1,U,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,U=Q._y,Y=Q._z,N=Q._w,X=K+K,q=U+U,E=Y+Y,W=K*X,O=K*q,H=K*E,G=U*q,R=U*E,D=Y*E,F=N*X,M=N*q,V=N*E,z=$.x,S=$.y,B=$.z;return Z[0]=(1-(G+D))*z,Z[1]=(O+V)*z,Z[2]=(H-M)*z,Z[3]=0,Z[4]=(O-V)*S,Z[5]=(1-(W+D))*S,Z[6]=(R+F)*S,Z[7]=0,Z[8]=(H+M)*B,Z[9]=(R-F)*B,Z[10]=(1-(W+G))*B,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements,K=n6.set(Z[0],Z[1],Z[2]).length(),U=n6.set(Z[4],Z[5],Z[6]).length(),Y=n6.set(Z[8],Z[9],Z[10]).length();if(this.determinant()<0)K=-K;J.x=Z[12],J.y=Z[13],J.z=Z[14],I9.copy(this);let X=1/K,q=1/U,E=1/Y;return I9.elements[0]*=X,I9.elements[1]*=X,I9.elements[2]*=X,I9.elements[4]*=q,I9.elements[5]*=q,I9.elements[6]*=q,I9.elements[8]*=E,I9.elements[9]*=E,I9.elements[10]*=E,Q.setFromRotationMatrix(I9),$.x=K,$.y=U,$.z=Y,this}makePerspective(J,Q,$,Z,K,U,Y=2000){let N=this.elements,X=2*K/(Q-J),q=2*K/($-Z),E=(Q+J)/(Q-J),W=($+Z)/($-Z),O,H;if(Y===2000)O=-(U+K)/(U-K),H=-2*U*K/(U-K);else if(Y===2001)O=-U/(U-K),H=-U*K/(U-K);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return N[0]=X,N[4]=0,N[8]=E,N[12]=0,N[1]=0,N[5]=q,N[9]=W,N[13]=0,N[2]=0,N[6]=0,N[10]=O,N[14]=H,N[3]=0,N[7]=0,N[11]=-1,N[15]=0,this}makeOrthographic(J,Q,$,Z,K,U,Y=2000){let N=this.elements,X=1/(Q-J),q=1/($-Z),E=1/(U-K),W=(Q+J)*X,O=($+Z)*q,H,G;if(Y===2000)H=(U+K)*E,G=-2*E;else if(Y===2001)H=K*E,G=-1*E;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return N[0]=2*X,N[4]=0,N[8]=0,N[12]=-W,N[1]=0,N[5]=2*q,N[9]=0,N[13]=-O,N[2]=0,N[6]=0,N[10]=G,N[14]=-H,N[3]=0,N[7]=0,N[11]=0,N[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var n6=new P,I9=new H8,nY=new P(0,0,0),sY=new P(1,1,1),$6=new P,E7=new P,W9=new P,SZ=new H8,jZ=new H9;class C9{constructor(J=0,Q=0,$=0,Z=C9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],U=Z[4],Y=Z[8],N=Z[1],X=Z[5],q=Z[9],E=Z[2],W=Z[6],O=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(J8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-q,O),this._z=Math.atan2(-U,K);else this._x=Math.atan2(W,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-J8(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(Y,O),this._z=Math.atan2(N,X);else this._y=Math.atan2(-E,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(J8(W,-1,1)),Math.abs(W)<0.9999999)this._y=Math.atan2(-E,O),this._z=Math.atan2(-U,X);else this._y=0,this._z=Math.atan2(N,K);break;case"ZYX":if(this._y=Math.asin(-J8(E,-1,1)),Math.abs(E)<0.9999999)this._x=Math.atan2(W,O),this._z=Math.atan2(N,K);else this._x=0,this._z=Math.atan2(-U,X);break;case"YZX":if(this._z=Math.asin(J8(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(-q,X),this._y=Math.atan2(-E,K);else this._x=0,this._y=Math.atan2(Y,O);break;case"XZY":if(this._z=Math.asin(-J8(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(W,X),this._y=Math.atan2(Y,K);else this._x=Math.atan2(-q,O),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return SZ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(SZ,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return jZ.setFromEuler(this),this.setFromQuaternion(jZ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}C9.DEFAULT_ORDER="XYZ";class s7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var iY=0,yZ=new P,s6=new H9,d9=new H8,W7=new P,LJ=new P,oY=new P,aY=new H9,vZ=new P(1,0,0),fZ=new P(0,1,0),bZ=new P(0,0,1),xZ={type:"added"},rY={type:"removed"},i6={type:"childadded",child:null},TQ={type:"childremoved",child:null};class j8 extends i9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:iY++}),this.uuid=L6(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=j8.DEFAULT_UP.clone();let J=new P,Q=new C9,$=new H9,Z=new P(1,1,1);function K(){$.setFromEuler(Q,!1)}function U(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(U),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new H8},normalMatrix:{value:new e0}}),this.matrix=new H8,this.matrixWorld=new H8,this.matrixAutoUpdate=j8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=j8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new s7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return s6.setFromAxisAngle(J,Q),this.quaternion.multiply(s6),this}rotateOnWorldAxis(J,Q){return s6.setFromAxisAngle(J,Q),this.quaternion.premultiply(s6),this}rotateX(J){return this.rotateOnAxis(vZ,J)}rotateY(J){return this.rotateOnAxis(fZ,J)}rotateZ(J){return this.rotateOnAxis(bZ,J)}translateOnAxis(J,Q){return yZ.copy(J).applyQuaternion(this.quaternion),this.position.add(yZ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(vZ,J)}translateY(J){return this.translateOnAxis(fZ,J)}translateZ(J){return this.translateOnAxis(bZ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(d9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)W7.copy(J);else W7.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),LJ.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)d9.lookAt(LJ,W7,this.up);else d9.lookAt(W7,LJ,this.up);if(this.quaternion.setFromRotationMatrix(d9),Z)d9.extractRotation(Z.matrixWorld),s6.setFromRotationMatrix(d9),this.quaternion.premultiply(s6.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(xZ),i6.child=J,this.dispatchEvent(i6),i6.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(rY),TQ.child=J,this.dispatchEvent(TQ),TQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),d9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),d9.multiply(J.parent.matrixWorld);return J.applyMatrix4(d9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(xZ),i6.child=J,this.dispatchEvent(i6),i6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let U=this.children[$].getObjectByProperty(J,Q);if(U!==void 0)return U}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,U=Z.length;K<U;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(LJ,J,oY),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(LJ,aY,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let Z=this.children;for(let K=0,U=Z.length;K<U;K++)Z[K].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.castShadow===!0)Z.castShadow=!0;if(this.receiveShadow===!0)Z.receiveShadow=!0;if(this.visible===!1)Z.visible=!1;if(this.frustumCulled===!1)Z.frustumCulled=!1;if(this.renderOrder!==0)Z.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.matrixAutoUpdate===!1)Z.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.visibility=this._visibility,Z.active=this._active,Z.bounds=this._bounds.map((Y)=>({boxInitialized:Y.boxInitialized,boxMin:Y.box.min.toArray(),boxMax:Y.box.max.toArray(),sphereInitialized:Y.sphereInitialized,sphereRadius:Y.sphere.radius,sphereCenter:Y.sphere.center.toArray()})),Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.geometryCount=this._geometryCount,Z.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere={center:Z.boundingSphere.center.toArray(),radius:Z.boundingSphere.radius};if(this.boundingBox!==null)Z.boundingBox={min:Z.boundingBox.min.toArray(),max:Z.boundingBox.max.toArray()}}function K(Y,N){if(Y[N.uuid]===void 0)Y[N.uuid]=N.toJSON(J);return N.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let N=Y.shapes;if(Array.isArray(N))for(let X=0,q=N.length;X<q;X++){let E=N[X];K(J.shapes,E)}else K(J.shapes,N)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let N=0,X=this.material.length;N<X;N++)Y.push(K(J.materials,this.material[N]));Z.material=Y}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let Y=0;Y<this.children.length;Y++)Z.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let Y=0;Y<this.animations.length;Y++){let N=this.animations[Y];Z.animations.push(K(J.animations,N))}}if(Q){let Y=U(J.geometries),N=U(J.materials),X=U(J.textures),q=U(J.images),E=U(J.shapes),W=U(J.skeletons),O=U(J.animations),H=U(J.nodes);if(Y.length>0)$.geometries=Y;if(N.length>0)$.materials=N;if(X.length>0)$.textures=X;if(q.length>0)$.images=q;if(E.length>0)$.shapes=E;if(W.length>0)$.skeletons=W;if(O.length>0)$.animations=O;if(H.length>0)$.nodes=H}return $.object=Z,$;function U(Y){let N=[];for(let X in Y){let q=Y[X];delete q.metadata,N.push(q)}return N}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}}j8.DEFAULT_UP=new P(0,1,0);j8.DEFAULT_MATRIX_AUTO_UPDATE=!0;j8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var L9=new P,u9=new P,SQ=new P,l9=new P,o6=new P,a6=new P,hZ=new P,jQ=new P,yQ=new P,vQ=new P,fQ=new R8,bQ=new R8,xQ=new R8;class G9{constructor(J=new P,Q=new P,$=new P){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),L9.subVectors(J,Q),Z.cross(L9);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){L9.subVectors(Z,Q),u9.subVectors($,Q),SQ.subVectors(J,Q);let U=L9.dot(L9),Y=L9.dot(u9),N=L9.dot(SQ),X=u9.dot(u9),q=u9.dot(SQ),E=U*X-Y*Y;if(E===0)return K.set(0,0,0),null;let W=1/E,O=(X*N-Y*q)*W,H=(U*q-Y*N)*W;return K.set(1-O-H,H,O)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,l9)===null)return!1;return l9.x>=0&&l9.y>=0&&l9.x+l9.y<=1}static getInterpolation(J,Q,$,Z,K,U,Y,N){if(this.getBarycoord(J,Q,$,Z,l9)===null){if(N.x=0,N.y=0,"z"in N)N.z=0;if("w"in N)N.w=0;return null}return N.setScalar(0),N.addScaledVector(K,l9.x),N.addScaledVector(U,l9.y),N.addScaledVector(Y,l9.z),N}static getInterpolatedAttribute(J,Q,$,Z,K,U){return fQ.setScalar(0),bQ.setScalar(0),xQ.setScalar(0),fQ.fromBufferAttribute(J,Q),bQ.fromBufferAttribute(J,$),xQ.fromBufferAttribute(J,Z),U.setScalar(0),U.addScaledVector(fQ,K.x),U.addScaledVector(bQ,K.y),U.addScaledVector(xQ,K.z),U}static isFrontFacing(J,Q,$,Z){return L9.subVectors($,Q),u9.subVectors(J,Q),L9.cross(u9).dot(Z)<0?!0:!1}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return L9.subVectors(this.c,this.b),u9.subVectors(this.a,this.b),L9.cross(u9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return G9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return G9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return G9.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return G9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return G9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,U,Y;o6.subVectors(Z,$),a6.subVectors(K,$),jQ.subVectors(J,$);let N=o6.dot(jQ),X=a6.dot(jQ);if(N<=0&&X<=0)return Q.copy($);yQ.subVectors(J,Z);let q=o6.dot(yQ),E=a6.dot(yQ);if(q>=0&&E<=q)return Q.copy(Z);let W=N*E-q*X;if(W<=0&&N>=0&&q<=0)return U=N/(N-q),Q.copy($).addScaledVector(o6,U);vQ.subVectors(J,K);let O=o6.dot(vQ),H=a6.dot(vQ);if(H>=0&&O<=H)return Q.copy(K);let G=O*X-N*H;if(G<=0&&X>=0&&H<=0)return Y=X/(X-H),Q.copy($).addScaledVector(a6,Y);let R=q*H-O*E;if(R<=0&&E-q>=0&&O-H>=0)return hZ.subVectors(K,Z),Y=(E-q)/(E-q+(O-H)),Q.copy(Z).addScaledVector(hZ,Y);let D=1/(R+G+W);return U=G*D,Y=W*D,Q.copy($).addScaledVector(o6,U).addScaledVector(a6,Y)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var $U={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Z6={h:0,s:0,l:0},O7={h:0,s:0,l:0};function hQ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class N8{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,W8.toWorkingColorSpace(this,Q),this}setRGB(J,Q,$,Z=W8.workingColorSpace){return this.r=J,this.g=Q,this.b=$,W8.toWorkingColorSpace(this,Z),this}setHSL(J,Q,$,Z=W8.workingColorSpace){if(J=f$(J,1),Q=J8(Q,0,1),$=J8($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,U=2*$-K;this.r=hQ(U,K,J+0.3333333333333333),this.g=hQ(U,K,J),this.b=hQ(U,K,J-0.3333333333333333)}return W8.toWorkingColorSpace(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,U=Z[1],Y=Z[2];switch(U){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(K[4]),this.setRGB(Math.min(100,parseInt(K[1],10))/100,Math.min(100,parseInt(K[2],10))/100,Math.min(100,parseInt(K[3],10))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],U=K.length;if(U===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(U===6)return this.setHex(parseInt(K,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=$U[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=c9(J.r),this.g=c9(J.g),this.b=c9(J.b),this}copyLinearToSRGB(J){return this.r=$J(J.r),this.g=$J(J.g),this.b=$J(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return W8.fromWorkingColorSpace(t8.copy(this),J),Math.round(J8(t8.r*255,0,255))*65536+Math.round(J8(t8.g*255,0,255))*256+Math.round(J8(t8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=W8.workingColorSpace){W8.fromWorkingColorSpace(t8.copy(this),Q);let{r:$,g:Z,b:K}=t8,U=Math.max($,Z,K),Y=Math.min($,Z,K),N,X,q=(Y+U)/2;if(Y===U)N=0,X=0;else{let E=U-Y;switch(X=q<=0.5?E/(U+Y):E/(2-U-Y),U){case $:N=(Z-K)/E+(Z<K?6:0);break;case Z:N=(K-$)/E+2;break;case K:N=($-Z)/E+4;break}N/=6}return J.h=N,J.s=X,J.l=q,J}getRGB(J,Q=W8.workingColorSpace){return W8.fromWorkingColorSpace(t8.copy(this),Q),J.r=t8.r,J.g=t8.g,J.b=t8.b,J}getStyle(J="srgb"){W8.fromWorkingColorSpace(t8.copy(this),J);let{r:Q,g:$,b:Z}=t8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(Z6),this.setHSL(Z6.h+J,Z6.s+Q,Z6.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(Z6),J.getHSL(O7);let $=wJ(Z6.h,O7.h,Q),Z=wJ(Z6.s,O7.s,Q),K=wJ(Z6.l,O7.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var t8=new N8;N8.NAMES=$U;var tY=0;class P6 extends i9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:tY++}),this.uuid=L6(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new N8(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.shadowSide!==null)$.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)$.blending=this.blending;if(this.side!==0)$.side=this.side;if(this.vertexColors===!0)$.vertexColors=!0;if(this.opacity<1)$.opacity=this.opacity;if(this.transparent===!0)$.transparent=!0;if(this.blendSrc!==204)$.blendSrc=this.blendSrc;if(this.blendDst!==205)$.blendDst=this.blendDst;if(this.blendEquation!==100)$.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)$.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)$.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)$.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)$.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)$.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)$.depthFunc=this.depthFunc;if(this.depthTest===!1)$.depthTest=this.depthTest;if(this.depthWrite===!1)$.depthWrite=this.depthWrite;if(this.colorWrite===!1)$.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)$.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)$.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)$.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)$.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)$.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)$.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)$.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)$.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)$.rotation=this.rotation;if(this.polygonOffset===!0)$.polygonOffset=!0;if(this.polygonOffsetFactor!==0)$.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)$.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)$.linewidth=this.linewidth;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.dithering===!0)$.dithering=!0;if(this.alphaTest>0)$.alphaTest=this.alphaTest;if(this.alphaHash===!0)$.alphaHash=!0;if(this.alphaToCoverage===!0)$.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)$.premultipliedAlpha=!0;if(this.forceSinglePass===!0)$.forceSinglePass=!0;if(this.wireframe===!0)$.wireframe=!0;if(this.wireframeLinewidth>1)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)$.flatShading=!0;if(this.visible===!1)$.visible=!1;if(this.toneMapped===!1)$.toneMapped=!1;if(this.fog===!1)$.fog=!1;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let U=[];for(let Y in K){let N=K[Y];delete N.metadata,U.push(N)}return U}if(Q){let K=Z(J.textures),U=Z(J.images);if(K.length>0)$.textures=K;if(U.length>0)$.images=U}return $}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=new Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class E6 extends P6{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new N8(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new C9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var f8=new P,H7=new V0;class N9{constructor(J,Q,$=!1){if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)H7.fromBufferAttribute(this,Q),H7.applyMatrix3(J),this.setXY(Q,H7.x,H7.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)f8.fromBufferAttribute(this,Q),f8.applyMatrix3(J),this.setXYZ(Q,f8.x,f8.y,f8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)f8.fromBufferAttribute(this,Q),f8.applyMatrix4(J),this.setXYZ(Q,f8.x,f8.y,f8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)f8.fromBufferAttribute(this,Q),f8.applyNormalMatrix(J),this.setXYZ(Q,f8.x,f8.y,f8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)f8.fromBufferAttribute(this,Q),f8.transformDirection(J),this.setXYZ(Q,f8.x,f8.y,f8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=JJ($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=Q9($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=JJ(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=Q9(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=JJ(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=Q9(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=JJ(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=Q9(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=JJ(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=Q9(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=Q9(Q,this.array),$=Q9($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=Q9(Q,this.array),$=Q9($,this.array),Z=Q9(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=Q9(Q,this.array),$=Q9($,this.array),Z=Q9(Z,this.array),K=Q9(K,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class i7 extends N9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class o7 extends N9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class Y8 extends N9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var eY=0,R9=new H8,gQ=new j8,r6=new P,O9=new C6,BJ=new C6,n8=new P;class g8 extends i9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eY++}),this.uuid=L6(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((x$(J))?o7:i7)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new e0().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return R9.makeRotationFromQuaternion(J),this.applyMatrix4(R9),this}rotateX(J){return R9.makeRotationX(J),this.applyMatrix4(R9),this}rotateY(J){return R9.makeRotationY(J),this.applyMatrix4(R9),this}rotateZ(J){return R9.makeRotationZ(J),this.applyMatrix4(R9),this}translate(J,Q,$){return R9.makeTranslation(J,Q,$),this.applyMatrix4(R9),this}scale(J,Q,$){return R9.makeScale(J,Q,$),this.applyMatrix4(R9),this}lookAt(J){return gQ.lookAt(J),gQ.updateMatrix(),this.applyMatrix4(gQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(r6).negate(),this.translate(r6.x,r6.y,r6.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let U=J[Z];$.push(U.x,U.y,U.z||0)}this.setAttribute("position",new Y8($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new C6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if(O9.setFromBufferAttribute(K),this.morphTargetsRelative)n8.addVectors(this.boundingBox.min,O9.min),this.boundingBox.expandByPoint(n8),n8.addVectors(this.boundingBox.max,O9.max),this.boundingBox.expandByPoint(n8);else this.boundingBox.expandByPoint(O9.min),this.boundingBox.expandByPoint(O9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new cJ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(J){let $=this.boundingSphere.center;if(O9.setFromBufferAttribute(J),Q)for(let K=0,U=Q.length;K<U;K++){let Y=Q[K];if(BJ.setFromBufferAttribute(Y),this.morphTargetsRelative)n8.addVectors(O9.min,BJ.min),O9.expandByPoint(n8),n8.addVectors(O9.max,BJ.max),O9.expandByPoint(n8);else O9.expandByPoint(BJ.min),O9.expandByPoint(BJ.max)}O9.getCenter($);let Z=0;for(let K=0,U=J.count;K<U;K++)n8.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared(n8));if(Q)for(let K=0,U=Q.length;K<U;K++){let Y=Q[K],N=this.morphTargetsRelative;for(let X=0,q=Y.count;X<q;X++){if(n8.fromBufferAttribute(Y,X),N)r6.fromBufferAttribute(J,X),n8.add(r6);Z=Math.max(Z,$.distanceToSquared(n8))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new N9(new Float32Array(4*$.count),4));let U=this.getAttribute("tangent"),Y=[],N=[];for(let C=0;C<$.count;C++)Y[C]=new P,N[C]=new P;let X=new P,q=new P,E=new P,W=new V0,O=new V0,H=new V0,G=new P,R=new P;function D(C,v,k){X.fromBufferAttribute($,C),q.fromBufferAttribute($,v),E.fromBufferAttribute($,k),W.fromBufferAttribute(K,C),O.fromBufferAttribute(K,v),H.fromBufferAttribute(K,k),q.sub(X),E.sub(X),O.sub(W),H.sub(W);let _=1/(O.x*H.y-H.x*O.y);if(!isFinite(_))return;G.copy(q).multiplyScalar(H.y).addScaledVector(E,-O.y).multiplyScalar(_),R.copy(E).multiplyScalar(O.x).addScaledVector(q,-H.x).multiplyScalar(_),Y[C].add(G),Y[v].add(G),Y[k].add(G),N[C].add(R),N[v].add(R),N[k].add(R)}let F=this.groups;if(F.length===0)F=[{start:0,count:J.count}];for(let C=0,v=F.length;C<v;++C){let k=F[C],_=k.start,A=k.count;for(let y=_,f=_+A;y<f;y+=3)D(J.getX(y+0),J.getX(y+1),J.getX(y+2))}let M=new P,V=new P,z=new P,S=new P;function B(C){z.fromBufferAttribute(Z,C),S.copy(z);let v=Y[C];M.copy(v),M.sub(z.multiplyScalar(z.dot(v))).normalize(),V.crossVectors(S,v);let _=V.dot(N[C])<0?-1:1;U.setXYZW(C,M.x,M.y,M.z,_)}for(let C=0,v=F.length;C<v;++C){let k=F[C],_=k.start,A=k.count;for(let y=_,f=_+A;y<f;y+=3)B(J.getX(y+0)),B(J.getX(y+1)),B(J.getX(y+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new N9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let W=0,O=$.count;W<O;W++)$.setXYZ(W,0,0,0);let Z=new P,K=new P,U=new P,Y=new P,N=new P,X=new P,q=new P,E=new P;if(J)for(let W=0,O=J.count;W<O;W+=3){let H=J.getX(W+0),G=J.getX(W+1),R=J.getX(W+2);Z.fromBufferAttribute(Q,H),K.fromBufferAttribute(Q,G),U.fromBufferAttribute(Q,R),q.subVectors(U,K),E.subVectors(Z,K),q.cross(E),Y.fromBufferAttribute($,H),N.fromBufferAttribute($,G),X.fromBufferAttribute($,R),Y.add(q),N.add(q),X.add(q),$.setXYZ(H,Y.x,Y.y,Y.z),$.setXYZ(G,N.x,N.y,N.z),$.setXYZ(R,X.x,X.y,X.z)}else for(let W=0,O=Q.count;W<O;W+=3)Z.fromBufferAttribute(Q,W+0),K.fromBufferAttribute(Q,W+1),U.fromBufferAttribute(Q,W+2),q.subVectors(U,K),E.subVectors(Z,K),q.cross(E),$.setXYZ(W+0,q.x,q.y,q.z),$.setXYZ(W+1,q.x,q.y,q.z),$.setXYZ(W+2,q.x,q.y,q.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)n8.fromBufferAttribute(J,Q),n8.normalize(),J.setXYZ(Q,n8.x,n8.y,n8.z)}toNonIndexed(){function J(Y,N){let{array:X,itemSize:q,normalized:E}=Y,W=new X.constructor(N.length*q),O=0,H=0;for(let G=0,R=N.length;G<R;G++){if(Y.isInterleavedBufferAttribute)O=N[G]*Y.data.stride+Y.offset;else O=N[G]*q;for(let D=0;D<q;D++)W[H++]=X[O++]}return new N9(W,q,E)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new g8,$=this.index.array,Z=this.attributes;for(let Y in Z){let N=Z[Y],X=J(N,$);Q.setAttribute(Y,X)}let K=this.morphAttributes;for(let Y in K){let N=[],X=K[Y];for(let q=0,E=X.length;q<E;q++){let W=X[q],O=J(W,$);N.push(O)}Q.morphAttributes[Y]=N}Q.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;for(let Y=0,N=U.length;Y<N;Y++){let X=U[Y];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let N=this.parameters;for(let X in N)if(N[X]!==void 0)J[X]=N[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let N in $){let X=$[N];J.data.attributes[N]=X.toJSON(J.data)}let Z={},K=!1;for(let N in this.morphAttributes){let X=this.morphAttributes[N],q=[];for(let E=0,W=X.length;E<W;E++){let O=X[E];q.push(O.toJSON(J.data))}if(q.length>0)Z[N]=q,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;if(U.length>0)J.data.groups=JSON.parse(JSON.stringify(U));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere={center:Y.center.toArray(),radius:Y.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone(Q));let Z=J.attributes;for(let X in Z){let q=Z[X];this.setAttribute(X,q.clone(Q))}let K=J.morphAttributes;for(let X in K){let q=[],E=K[X];for(let W=0,O=E.length;W<O;W++)q.push(E[W].clone(Q));this.morphAttributes[X]=q}this.morphTargetsRelative=J.morphTargetsRelative;let U=J.groups;for(let X=0,q=U.length;X<q;X++){let E=U[X];this.addGroup(E.start,E.count,E.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let N=J.boundingSphere;if(N!==null)this.boundingSphere=N.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var gZ=new H8,G6=new nJ,D7=new cJ,pZ=new P,F7=new P,R7=new P,G7=new P,pQ=new P,V7=new P,mZ=new P,k7=new P;class T extends j8{constructor(J=new g8,Q=new E6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,U=Z.length;K<U;K++){let Y=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=K}}}}getVertexPosition(J,Q){let $=this.geometry,Z=$.attributes.position,K=$.morphAttributes.position,U=$.morphTargetsRelative;Q.fromBufferAttribute(Z,J);let Y=this.morphTargetInfluences;if(K&&Y){V7.set(0,0,0);for(let N=0,X=K.length;N<X;N++){let q=Y[N],E=K[N];if(q===0)continue;if(pQ.fromBufferAttribute(E,J),U)V7.addScaledVector(pQ,q);else V7.addScaledVector(pQ.sub(Q),q)}Q.add(V7)}return Q}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(D7.copy($.boundingSphere),D7.applyMatrix4(K),G6.copy(J.ray).recast(J.near),D7.containsPoint(G6.origin)===!1){if(G6.intersectSphere(D7,pZ)===null)return;if(G6.origin.distanceToSquared(pZ)>(J.far-J.near)**2)return}if(gZ.copy(K).invert(),G6.copy(J.ray).applyMatrix4(gZ),$.boundingBox!==null){if(G6.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,G6)}_computeIntersections(J,Q,$){let Z,K=this.geometry,U=this.material,Y=K.index,N=K.attributes.position,X=K.attributes.uv,q=K.attributes.uv1,E=K.attributes.normal,W=K.groups,O=K.drawRange;if(Y!==null)if(Array.isArray(U))for(let H=0,G=W.length;H<G;H++){let R=W[H],D=U[R.materialIndex],F=Math.max(R.start,O.start),M=Math.min(Y.count,Math.min(R.start+R.count,O.start+O.count));for(let V=F,z=M;V<z;V+=3){let S=Y.getX(V),B=Y.getX(V+1),C=Y.getX(V+2);if(Z=M7(this,D,J,$,X,q,E,S,B,C),Z)Z.faceIndex=Math.floor(V/3),Z.face.materialIndex=R.materialIndex,Q.push(Z)}}else{let H=Math.max(0,O.start),G=Math.min(Y.count,O.start+O.count);for(let R=H,D=G;R<D;R+=3){let F=Y.getX(R),M=Y.getX(R+1),V=Y.getX(R+2);if(Z=M7(this,U,J,$,X,q,E,F,M,V),Z)Z.faceIndex=Math.floor(R/3),Q.push(Z)}}else if(N!==void 0)if(Array.isArray(U))for(let H=0,G=W.length;H<G;H++){let R=W[H],D=U[R.materialIndex],F=Math.max(R.start,O.start),M=Math.min(N.count,Math.min(R.start+R.count,O.start+O.count));for(let V=F,z=M;V<z;V+=3){let S=V,B=V+1,C=V+2;if(Z=M7(this,D,J,$,X,q,E,S,B,C),Z)Z.faceIndex=Math.floor(V/3),Z.face.materialIndex=R.materialIndex,Q.push(Z)}}else{let H=Math.max(0,O.start),G=Math.min(N.count,O.start+O.count);for(let R=H,D=G;R<D;R+=3){let F=R,M=R+1,V=R+2;if(Z=M7(this,U,J,$,X,q,E,F,M,V),Z)Z.faceIndex=Math.floor(R/3),Q.push(Z)}}}}function J1(J,Q,$,Z,K,U,Y,N){let X;if(Q.side===1)X=Z.intersectTriangle(Y,U,K,!0,N);else X=Z.intersectTriangle(K,U,Y,Q.side===0,N);if(X===null)return null;k7.copy(N),k7.applyMatrix4(J.matrixWorld);let q=$.ray.origin.distanceTo(k7);if(q<$.near||q>$.far)return null;return{distance:q,point:k7.clone(),object:J}}function M7(J,Q,$,Z,K,U,Y,N,X,q){J.getVertexPosition(N,F7),J.getVertexPosition(X,R7),J.getVertexPosition(q,G7);let E=J1(J,Q,$,Z,F7,R7,G7,mZ);if(E){let W=new P;if(G9.getBarycoord(mZ,F7,R7,G7,W),K)E.uv=G9.getInterpolatedAttribute(K,N,X,q,W,new V0);if(U)E.uv1=G9.getInterpolatedAttribute(U,N,X,q,W,new V0);if(Y){if(E.normal=G9.getInterpolatedAttribute(Y,N,X,q,W,new P),E.normal.dot(Z.direction)>0)E.normal.multiplyScalar(-1)}let O={a:N,b:X,c:q,normal:new P,materialIndex:0};G9.getNormal(F7,R7,G7,O.normal),E.face=O,E.barycoord=W}return E}class c extends g8{constructor(J=1,Q=1,$=1,Z=1,K=1,U=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:U};let Y=this;Z=Math.floor(Z),K=Math.floor(K),U=Math.floor(U);let N=[],X=[],q=[],E=[],W=0,O=0;H("z","y","x",-1,-1,$,Q,J,U,K,0),H("z","y","x",1,-1,$,Q,-J,U,K,1),H("x","z","y",1,1,J,$,Q,Z,U,2),H("x","z","y",1,-1,J,$,-Q,Z,U,3),H("x","y","z",1,-1,J,Q,$,Z,K,4),H("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(N),this.setAttribute("position",new Y8(X,3)),this.setAttribute("normal",new Y8(q,3)),this.setAttribute("uv",new Y8(E,2));function H(G,R,D,F,M,V,z,S,B,C,v){let k=V/B,_=z/C,A=V/2,y=z/2,f=S/2,p=B+1,n=C+1,d=0,o=0,l=new P;for(let K0=0;K0<n;K0++){let Y0=K0*_-y;for(let F0=0;F0<p;F0++){let X0=F0*k-A;l[G]=X0*F,l[R]=Y0*M,l[D]=f,X.push(l.x,l.y,l.z),l[G]=0,l[R]=0,l[D]=S>0?1:-1,q.push(l.x,l.y,l.z),E.push(F0/B),E.push(1-K0/C),d+=1}}for(let K0=0;K0<C;K0++)for(let Y0=0;Y0<B;Y0++){let F0=W+Y0+p*K0,X0=W+Y0+p*(K0+1),u=W+(Y0+1)+p*(K0+1),E0=W+(Y0+1)+p*K0;N.push(F0,X0,E0),N.push(X0,u,E0),o+=6}Y.addGroup(O,o,v),O+=o,W+=d}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new c(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function w6(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(K&&(K.isColor||K.isMatrix3||K.isMatrix4||K.isVector2||K.isVector3||K.isVector4||K.isTexture||K.isQuaternion))if(K.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function J9(J){let Q={};for(let $=0;$<J.length;$++){let Z=w6(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function Q1(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function m$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return W8.workingColorSpace}var ZU={clone:w6,merge:J9},$1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class v9 extends P6{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$1,this.fragmentShader=Z1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=w6(J.uniforms),this.uniformsGroups=Q1(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let U=this.uniforms[Z].value;if(U&&U.isTexture)Q.uniforms[Z]={type:"t",value:U.toJSON(J).uuid};else if(U&&U.isColor)Q.uniforms[Z]={type:"c",value:U.getHex()};else if(U&&U.isVector2)Q.uniforms[Z]={type:"v2",value:U.toArray()};else if(U&&U.isVector3)Q.uniforms[Z]={type:"v3",value:U.toArray()};else if(U&&U.isVector4)Q.uniforms[Z]={type:"v4",value:U.toArray()};else if(U&&U.isMatrix3)Q.uniforms[Z]={type:"m3",value:U.toArray()};else if(U&&U.isMatrix4)Q.uniforms[Z]={type:"m4",value:U.toArray()};else Q.uniforms[Z]={value:U}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}}class a7 extends j8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new H8,this.projectionMatrix=new H8,this.projectionMatrixInverse=new H8,this.coordinateSystem=2000}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var K6=new P,dZ=new V0,uZ=new V0;class s8 extends a7{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=k6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(PJ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return k6*2*Math.atan(Math.tan(PJ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){K6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(K6.x,K6.y).multiplyScalar(-J/K6.z),K6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(K6.x,K6.y).multiplyScalar(-J/K6.z)}getViewSize(J,Q){return this.getViewBounds(J,dZ,uZ),Q.subVectors(uZ,dZ)}setViewOffset(J,Q,$,Z,K,U){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(PJ*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,U=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:N,fullHeight:X}=U;K+=U.offsetX*Z/N,Q-=U.offsetY*$/X,Z*=U.width/N,$*=U.height/X}let Y=this.filmOffset;if(Y!==0)K+=J*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var t6=-90,e6=1;class d$ extends j8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new s8(t6,e6,J,Q);Z.layers=this.layers,this.add(Z);let K=new s8(t6,e6,J,Q);K.layers=this.layers,this.add(K);let U=new s8(t6,e6,J,Q);U.layers=this.layers,this.add(U);let Y=new s8(t6,e6,J,Q);Y.layers=this.layers,this.add(Y);let N=new s8(t6,e6,J,Q);N.layers=this.layers,this.add(N);let X=new s8(t6,e6,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,U,Y,N]=Q;for(let X of Q)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),U.up.set(0,0,1),U.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),N.up.set(0,1,0),N.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),U.up.set(0,0,-1),U.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),N.up.set(0,-1,0),N.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,U,Y,N,X,q]=this.children,E=J.getRenderTarget(),W=J.getActiveCubeFace(),O=J.getActiveMipmapLevel(),H=J.xr.enabled;J.xr.enabled=!1;let G=$.texture.generateMipmaps;$.texture.generateMipmaps=!1,J.setRenderTarget($,0,Z),J.render(Q,K),J.setRenderTarget($,1,Z),J.render(Q,U),J.setRenderTarget($,2,Z),J.render(Q,Y),J.setRenderTarget($,3,Z),J.render(Q,N),J.setRenderTarget($,4,Z),J.render(Q,X),$.texture.generateMipmaps=G,J.setRenderTarget($,5,Z),J.render(Q,q),J.setRenderTarget(E,W,O),J.xr.enabled=H,$.texture.needsPMREMUpdate=!0}}class r7 extends e8{constructor(J,Q,$,Z,K,U,Y,N,X,q){J=J!==void 0?J:[],Q=Q!==void 0?Q:301;super(J,Q,$,Z,K,U,Y,N,X,q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class u$ extends o9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new r7(Z,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Q.generateMipmaps!==void 0?Q.generateMipmaps:!1,this.texture.minFilter=Q.minFilter!==void 0?Q.minFilter:1006}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new c(5,5,5),K=new v9({name:"CubemapFromEquirect",uniforms:w6($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:1,blending:0});K.uniforms.tEquirect.value=Q;let U=new T(Z,K),Y=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new d$(1,10,this).update(J,U),Q.minFilter=Y,U.geometry.dispose(),U.material.dispose(),this}clear(J,Q,$,Z){let K=J.getRenderTarget();for(let U=0;U<6;U++)J.setRenderTarget(this,U),J.clear(Q,$,Z);J.setRenderTarget(K)}}class sJ{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new N8(J),this.density=Q}clone(){return new sJ(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class A6 extends j8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new C9,this.environmentIntensity=1,this.environmentRotation=new C9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var mQ=new P,K1=new P,U1=new e0;class B9{constructor(J=new P(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=mQ.subVectors($,Q).cross(K1.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let $=J.delta(mQ),Z=this.normal.dot($);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/Z;if(K<0||K>1)return null;return Q.copy(J.start).addScaledVector($,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||U1.getNormalMatrix(J),Z=this.coplanarPoint(mQ).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var V6=new cJ,z7=new P;class iJ{constructor(J=new B9,Q=new B9,$=new B9,Z=new B9,K=new B9,U=new B9){this.planes=[J,Q,$,Z,K,U]}set(J,Q,$,Z,K,U){let Y=this.planes;return Y[0].copy(J),Y[1].copy(Q),Y[2].copy($),Y[3].copy(Z),Y[4].copy(K),Y[5].copy(U),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000){let $=this.planes,Z=J.elements,K=Z[0],U=Z[1],Y=Z[2],N=Z[3],X=Z[4],q=Z[5],E=Z[6],W=Z[7],O=Z[8],H=Z[9],G=Z[10],R=Z[11],D=Z[12],F=Z[13],M=Z[14],V=Z[15];if($[0].setComponents(N-K,W-X,R-O,V-D).normalize(),$[1].setComponents(N+K,W+X,R+O,V+D).normalize(),$[2].setComponents(N+U,W+q,R+H,V+F).normalize(),$[3].setComponents(N-U,W-q,R-H,V-F).normalize(),$[4].setComponents(N-Y,W-E,R-G,V-M).normalize(),Q===2000)$[5].setComponents(N+Y,W+E,R+G,V+M).normalize();else if(Q===2001)$[5].setComponents(Y,E,G,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();V6.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();V6.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(V6)}intersectsSprite(J){return V6.center.set(0,0,0),V6.radius=0.7071067811865476,V6.applyMatrix4(J.matrixWorld),this.intersectsSphere(V6)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(z7.x=Z.normal.x>0?J.max.x:J.min.x,z7.y=Z.normal.y>0?J.max.y:J.min.y,z7.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(z7)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class m0 extends j8{constructor(){super();this.isGroup=!0,this.type="Group"}}class t7 extends e8{constructor(J,Q,$,Z,K,U,Y,N,X){super(J,Q,$,Z,K,U,Y,N,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class e7 extends e8{constructor(J,Q,$,Z,K,U,Y,N,X,q=1026){if(q!==1026&&q!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if($===void 0&&q===1026)$=1014;if($===void 0&&q===1027)$=1020;super(null,Z,K,U,Y,N,q,$,X);this.isDepthTexture=!0,this.image={width:J,height:Q},this.magFilter=Y!==void 0?Y:1003,this.minFilter=N!==void 0?N:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class V9{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,Z=this.getPoint(0),K=0;Q.push(0);for(let U=1;U<=J;U++)$=this.getPoint(U/J),K+=$.distanceTo(Z),Q.push(K),Z=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q){let $=this.getLengths(),Z=0,K=$.length,U;if(Q)U=Q;else U=J*$[K-1];let Y=0,N=K-1,X;while(Y<=N)if(Z=Math.floor(Y+(N-Y)/2),X=$[Z]-U,X<0)Y=Z+1;else if(X>0)N=Z-1;else{N=Z;break}if(Z=N,$[Z]===U)return Z/(K-1);let q=$[Z],W=$[Z+1]-q,O=(U-q)/W;return(Z+O)/(K-1)}getTangent(J,Q){let Z=J-0.0001,K=J+0.0001;if(Z<0)Z=0;if(K>1)K=1;let U=this.getPoint(Z),Y=this.getPoint(K),N=Q||(U.isVector2?new V0:new P);return N.copy(Y).sub(U).normalize(),N}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q){let $=new P,Z=[],K=[],U=[],Y=new P,N=new H8;for(let O=0;O<=J;O++){let H=O/J;Z[O]=this.getTangentAt(H,new P)}K[0]=new P,U[0]=new P;let X=Number.MAX_VALUE,q=Math.abs(Z[0].x),E=Math.abs(Z[0].y),W=Math.abs(Z[0].z);if(q<=X)X=q,$.set(1,0,0);if(E<=X)X=E,$.set(0,1,0);if(W<=X)$.set(0,0,1);Y.crossVectors(Z[0],$).normalize(),K[0].crossVectors(Z[0],Y),U[0].crossVectors(Z[0],K[0]);for(let O=1;O<=J;O++){if(K[O]=K[O-1].clone(),U[O]=U[O-1].clone(),Y.crossVectors(Z[O-1],Z[O]),Y.length()>Number.EPSILON){Y.normalize();let H=Math.acos(J8(Z[O-1].dot(Z[O]),-1,1));K[O].applyMatrix4(N.makeRotationAxis(Y,H))}U[O].crossVectors(Z[O],K[O])}if(Q===!0){let O=Math.acos(J8(K[0].dot(K[J]),-1,1));if(O/=J,Z[0].dot(Y.crossVectors(K[0],K[J]))>0)O=-O;for(let H=1;H<=J;H++)K[H].applyMatrix4(N.makeRotationAxis(Z[H],O*H)),U[H].crossVectors(Z[H],K[H])}return{tangents:Z,normals:K,binormals:U}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class oJ extends V9{constructor(J=0,Q=0,$=1,Z=1,K=0,U=Math.PI*2,Y=!1,N=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=Z,this.aStartAngle=K,this.aEndAngle=U,this.aClockwise=Y,this.aRotation=N}getPoint(J,Q=new V0){let $=Q,Z=Math.PI*2,K=this.aEndAngle-this.aStartAngle,U=Math.abs(K)<Number.EPSILON;while(K<0)K+=Z;while(K>Z)K-=Z;if(K<Number.EPSILON)if(U)K=0;else K=Z;if(this.aClockwise===!0&&!U)if(K===Z)K=-Z;else K=K-Z;let Y=this.aStartAngle+J*K,N=this.aX+this.xRadius*Math.cos(Y),X=this.aY+this.yRadius*Math.sin(Y);if(this.aRotation!==0){let q=Math.cos(this.aRotation),E=Math.sin(this.aRotation),W=N-this.aX,O=X-this.aY;N=W*q-O*E+this.aX,X=W*E+O*q+this.aY}return $.set(N,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class l$ extends oJ{constructor(J,Q,$,Z,K,U){super(J,Q,$,$,Z,K,U);this.isArcCurve=!0,this.type="ArcCurve"}}function c$(){let J=0,Q=0,$=0,Z=0;function K(U,Y,N,X){J=U,Q=N,$=-3*U+3*Y-2*N-X,Z=2*U-2*Y+N+X}return{initCatmullRom:function(U,Y,N,X,q){K(Y,N,q*(N-U),q*(X-Y))},initNonuniformCatmullRom:function(U,Y,N,X,q,E,W){let O=(Y-U)/q-(N-U)/(q+E)+(N-Y)/E,H=(N-Y)/E-(X-Y)/(E+W)+(X-N)/W;O*=E,H*=E,K(Y,N,O,H)},calc:function(U){let Y=U*U,N=Y*U;return J+Q*U+$*Y+Z*N}}}var _7=new P,dQ=new c$,uQ=new c$,lQ=new c$;class WJ extends V9{constructor(J=[],Q=!1,$="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=Z}getPoint(J,Q=new P){let $=Q,Z=this.points,K=Z.length,U=(K-(this.closed?0:1))*J,Y=Math.floor(U),N=U-Y;if(this.closed)Y+=Y>0?0:(Math.floor(Math.abs(Y)/K)+1)*K;else if(N===0&&Y===K-1)Y=K-2,N=1;let X,q;if(this.closed||Y>0)X=Z[(Y-1)%K];else _7.subVectors(Z[0],Z[1]).add(Z[0]),X=_7;let E=Z[Y%K],W=Z[(Y+1)%K];if(this.closed||Y+2<K)q=Z[(Y+2)%K];else _7.subVectors(Z[K-1],Z[K-2]).add(Z[K-1]),q=_7;if(this.curveType==="centripetal"||this.curveType==="chordal"){let O=this.curveType==="chordal"?0.5:0.25,H=Math.pow(X.distanceToSquared(E),O),G=Math.pow(E.distanceToSquared(W),O),R=Math.pow(W.distanceToSquared(q),O);if(G<0.0001)G=1;if(H<0.0001)H=G;if(R<0.0001)R=G;dQ.initNonuniformCatmullRom(X.x,E.x,W.x,q.x,H,G,R),uQ.initNonuniformCatmullRom(X.y,E.y,W.y,q.y,H,G,R),lQ.initNonuniformCatmullRom(X.z,E.z,W.z,q.z,H,G,R)}else if(this.curveType==="catmullrom")dQ.initCatmullRom(X.x,E.x,W.x,q.x,this.tension),uQ.initCatmullRom(X.y,E.y,W.y,q.y,this.tension),lQ.initCatmullRom(X.z,E.z,W.z,q.z,this.tension);return $.set(dQ.calc(N),uQ.calc(N),lQ.calc(N)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new P().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function lZ(J,Q,$,Z,K){let U=(Z-Q)*0.5,Y=(K-$)*0.5,N=J*J,X=J*N;return(2*$-2*Z+U+Y)*X+(-3*$+3*Z-2*U-Y)*N+U*J+$}function Y1(J,Q){let $=1-J;return $*$*Q}function N1(J,Q){return 2*(1-J)*J*Q}function q1(J,Q){return J*J*Q}function AJ(J,Q,$,Z){return Y1(J,Q)+N1(J,$)+q1(J,Z)}function X1(J,Q){let $=1-J;return $*$*$*Q}function E1(J,Q){let $=1-J;return 3*$*$*J*Q}function W1(J,Q){return 3*(1-J)*J*J*Q}function O1(J,Q){return J*J*J*Q}function TJ(J,Q,$,Z,K){return X1(J,Q)+E1(J,$)+W1(J,Z)+O1(J,K)}class JQ extends V9{constructor(J=new V0,Q=new V0,$=new V0,Z=new V0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new V0){let $=Q,Z=this.v0,K=this.v1,U=this.v2,Y=this.v3;return $.set(TJ(J,Z.x,K.x,U.x,Y.x),TJ(J,Z.y,K.y,U.y,Y.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class n$ extends V9{constructor(J=new P,Q=new P,$=new P,Z=new P){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new P){let $=Q,Z=this.v0,K=this.v1,U=this.v2,Y=this.v3;return $.set(TJ(J,Z.x,K.x,U.x,Y.x),TJ(J,Z.y,K.y,U.y,Y.y),TJ(J,Z.z,K.z,U.z,Y.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class QQ extends V9{constructor(J=new V0,Q=new V0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new V0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new V0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class s$ extends V9{constructor(J=new P,Q=new P){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new P){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new P){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class $Q extends V9{constructor(J=new V0,Q=new V0,$=new V0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new V0){let $=Q,Z=this.v0,K=this.v1,U=this.v2;return $.set(AJ(J,Z.x,K.x,U.x),AJ(J,Z.y,K.y,U.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class ZQ extends V9{constructor(J=new P,Q=new P,$=new P){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new P){let $=Q,Z=this.v0,K=this.v1,U=this.v2;return $.set(AJ(J,Z.x,K.x,U.x),AJ(J,Z.y,K.y,U.y),AJ(J,Z.z,K.z,U.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class KQ extends V9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new V0){let $=Q,Z=this.points,K=(Z.length-1)*J,U=Math.floor(K),Y=K-U,N=Z[U===0?U:U-1],X=Z[U],q=Z[U>Z.length-2?Z.length-1:U+1],E=Z[U>Z.length-3?Z.length-1:U+2];return $.set(lZ(Y,N.x,X.x,q.x,E.x),lZ(Y,N.y,X.y,q.y,E.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new V0().fromArray(Z))}return this}}var C7=Object.freeze({__proto__:null,ArcCurve:l$,CatmullRomCurve3:WJ,CubicBezierCurve:JQ,CubicBezierCurve3:n$,EllipseCurve:oJ,LineCurve:QQ,LineCurve3:s$,QuadraticBezierCurve:$Q,QuadraticBezierCurve3:ZQ,SplineCurve:KQ});class i$ extends V9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new C7[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),Z=this.getCurveLengths(),K=0;while(K<Z.length){if(Z[K]>=$){let U=Z[K]-$,Y=this.curves[K],N=Y.getLength(),X=N===0?0:1-U/N;return Y.getPointAt(X,Q)}K++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,Z=this.curves.length;$<Z;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let Z=0,K=this.curves;Z<K.length;Z++){let U=K[Z],Y=U.isEllipseCurve?J*2:U.isLineCurve||U.isLineCurve3?1:U.isSplineCurve?J*U.points.length:J,N=U.getPoints(Y);for(let X=0;X<N.length;X++){let q=N[X];if($&&$.equals(q))continue;Q.push(q),$=q}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(new C7[Z.type]().fromJSON(Z))}return this}}class ZJ extends i${constructor(J){super();if(this.type="Path",this.currentPoint=new V0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new QQ(this.currentPoint.clone(),new V0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,Z){let K=new $Q(this.currentPoint.clone(),new V0(J,Q),new V0($,Z));return this.curves.push(K),this.currentPoint.set($,Z),this}bezierCurveTo(J,Q,$,Z,K,U){let Y=new JQ(this.currentPoint.clone(),new V0(J,Q),new V0($,Z),new V0(K,U));return this.curves.push(Y),this.currentPoint.set(K,U),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new KQ(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,Z,K,U){let Y=this.currentPoint.x,N=this.currentPoint.y;return this.absarc(J+Y,Q+N,$,Z,K,U),this}absarc(J,Q,$,Z,K,U){return this.absellipse(J,Q,$,$,Z,K,U),this}ellipse(J,Q,$,Z,K,U,Y,N){let X=this.currentPoint.x,q=this.currentPoint.y;return this.absellipse(J+X,Q+q,$,Z,K,U,Y,N),this}absellipse(J,Q,$,Z,K,U,Y,N){let X=new oJ(J,Q,$,Z,K,U,Y,N);if(this.curves.length>0){let E=X.getPoint(0);if(!E.equals(this.currentPoint))this.lineTo(E.x,E.y)}this.curves.push(X);let q=X.getPoint(1);return this.currentPoint.copy(q),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class f9 extends g8{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let K=[],U=[],Y=[],N=[],X=new P,q=new V0;U.push(0,0,0),Y.push(0,0,1),N.push(0.5,0.5);for(let E=0,W=3;E<=Q;E++,W+=3){let O=$+E/Q*Z;X.x=J*Math.cos(O),X.y=J*Math.sin(O),U.push(X.x,X.y,X.z),Y.push(0,0,1),q.x=(U[W]/J+1)/2,q.y=(U[W+1]/J+1)/2,N.push(q.x,q.y)}for(let E=1;E<=Q;E++)K.push(E,E+1,0);this.setIndex(K),this.setAttribute("position",new Y8(U,3)),this.setAttribute("normal",new Y8(Y,3)),this.setAttribute("uv",new Y8(N,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new f9(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class n0 extends g8{constructor(J=1,Q=1,$=1,Z=32,K=1,U=!1,Y=0,N=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:K,openEnded:U,thetaStart:Y,thetaLength:N};let X=this;Z=Math.floor(Z),K=Math.floor(K);let q=[],E=[],W=[],O=[],H=0,G=[],R=$/2,D=0;if(F(),U===!1){if(J>0)M(!0);if(Q>0)M(!1)}this.setIndex(q),this.setAttribute("position",new Y8(E,3)),this.setAttribute("normal",new Y8(W,3)),this.setAttribute("uv",new Y8(O,2));function F(){let V=new P,z=new P,S=0,B=(Q-J)/$;for(let C=0;C<=K;C++){let v=[],k=C/K,_=k*(Q-J)+J;for(let A=0;A<=Z;A++){let y=A/Z,f=y*N+Y,p=Math.sin(f),n=Math.cos(f);z.x=_*p,z.y=-k*$+R,z.z=_*n,E.push(z.x,z.y,z.z),V.set(p,B,n).normalize(),W.push(V.x,V.y,V.z),O.push(y,1-k),v.push(H++)}G.push(v)}for(let C=0;C<Z;C++)for(let v=0;v<K;v++){let k=G[v][C],_=G[v+1][C],A=G[v+1][C+1],y=G[v][C+1];if(J>0||v!==0)q.push(k,_,y),S+=3;if(Q>0||v!==K-1)q.push(_,A,y),S+=3}X.addGroup(D,S,0),D+=S}function M(V){let z=H,S=new V0,B=new P,C=0,v=V===!0?J:Q,k=V===!0?1:-1;for(let A=1;A<=Z;A++)E.push(0,R*k,0),W.push(0,k,0),O.push(0.5,0.5),H++;let _=H;for(let A=0;A<=Z;A++){let f=A/Z*N+Y,p=Math.cos(f),n=Math.sin(f);B.x=v*n,B.y=R*k,B.z=v*p,E.push(B.x,B.y,B.z),W.push(0,k,0),S.x=p*0.5+0.5,S.y=n*0.5*k+0.5,O.push(S.x,S.y),H++}for(let A=0;A<Z;A++){let y=z+A,f=_+A;if(V===!0)q.push(f,f+1,y);else q.push(f+1,f,y);C+=3}X.addGroup(D,C,V===!0?1:2),D+=C}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new n0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class b8 extends ZJ{constructor(J){super(J);this.uuid=L6(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,Z=this.holes.length;$<Z;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let Z=this.holes[Q];J.holes.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(new ZJ().fromJSON(Z))}return this}}var H1={triangulate:function(J,Q,$=2){let Z=Q&&Q.length,K=Z?Q[0]*$:J.length,U=KU(J,0,K,$,!0),Y=[];if(!U||U.next===U.prev)return Y;let N,X,q,E,W,O,H;if(Z)U=V1(J,Q,U,$);if(J.length>80*$){N=q=J[0],X=E=J[1];for(let G=$;G<K;G+=$){if(W=J[G],O=J[G+1],W<N)N=W;if(O<X)X=O;if(W>q)q=W;if(O>E)E=O}H=Math.max(q-N,E-X),H=H!==0?32767/H:0}return jJ(U,Y,$,N,X,H,0),Y}};function KU(J,Q,$,Z,K){let U,Y;if(K===A1(J,Q,$,Z)>0)for(U=Q;U<$;U+=Z)Y=cZ(U,J[U],J[U+1],Y);else for(U=$-Z;U>=Q;U-=Z)Y=cZ(U,J[U],J[U+1],Y);if(Y&&UQ(Y,Y.next))vJ(Y),Y=Y.next;return Y}function M6(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,Z;do if(Z=!1,!$.steiner&&(UQ($,$.next)||T8($.prev,$,$.next)===0)){if(vJ($),$=Q=$.prev,$===$.next)break;Z=!0}else $=$.next;while(Z||$!==Q);return Q}function jJ(J,Q,$,Z,K,U,Y){if(!J)return;if(!Y&&U)I1(J,Z,K,U);let N=J,X,q;while(J.prev!==J.next){if(X=J.prev,q=J.next,U?F1(J,Z,K,U):D1(J)){Q.push(X.i/$|0),Q.push(J.i/$|0),Q.push(q.i/$|0),vJ(J),J=q.next,N=q.next;continue}if(J=q,J===N){if(!Y)jJ(M6(J),Q,$,Z,K,U,1);else if(Y===1)J=R1(M6(J),Q,$),jJ(J,Q,$,Z,K,U,2);else if(Y===2)G1(J,Q,$,Z,K,U);break}}}function D1(J){let Q=J.prev,$=J,Z=J.next;if(T8(Q,$,Z)>=0)return!1;let K=Q.x,U=$.x,Y=Z.x,N=Q.y,X=$.y,q=Z.y,E=K<U?K<Y?K:Y:U<Y?U:Y,W=N<X?N<q?N:q:X<q?X:q,O=K>U?K>Y?K:Y:U>Y?U:Y,H=N>X?N>q?N:q:X>q?X:q,G=Z.next;while(G!==Q){if(G.x>=E&&G.x<=O&&G.y>=W&&G.y<=H&&QJ(K,N,U,X,Y,q,G.x,G.y)&&T8(G.prev,G,G.next)>=0)return!1;G=G.next}return!0}function F1(J,Q,$,Z){let K=J.prev,U=J,Y=J.next;if(T8(K,U,Y)>=0)return!1;let N=K.x,X=U.x,q=Y.x,E=K.y,W=U.y,O=Y.y,H=N<X?N<q?N:q:X<q?X:q,G=E<W?E<O?E:O:W<O?W:O,R=N>X?N>q?N:q:X>q?X:q,D=E>W?E>O?E:O:W>O?W:O,F=sQ(H,G,Q,$,Z),M=sQ(R,D,Q,$,Z),V=J.prevZ,z=J.nextZ;while(V&&V.z>=F&&z&&z.z<=M){if(V.x>=H&&V.x<=R&&V.y>=G&&V.y<=D&&V!==K&&V!==Y&&QJ(N,E,X,W,q,O,V.x,V.y)&&T8(V.prev,V,V.next)>=0)return!1;if(V=V.prevZ,z.x>=H&&z.x<=R&&z.y>=G&&z.y<=D&&z!==K&&z!==Y&&QJ(N,E,X,W,q,O,z.x,z.y)&&T8(z.prev,z,z.next)>=0)return!1;z=z.nextZ}while(V&&V.z>=F){if(V.x>=H&&V.x<=R&&V.y>=G&&V.y<=D&&V!==K&&V!==Y&&QJ(N,E,X,W,q,O,V.x,V.y)&&T8(V.prev,V,V.next)>=0)return!1;V=V.prevZ}while(z&&z.z<=M){if(z.x>=H&&z.x<=R&&z.y>=G&&z.y<=D&&z!==K&&z!==Y&&QJ(N,E,X,W,q,O,z.x,z.y)&&T8(z.prev,z,z.next)>=0)return!1;z=z.nextZ}return!0}function R1(J,Q,$){let Z=J;do{let K=Z.prev,U=Z.next.next;if(!UQ(K,U)&&UU(K,Z,Z.next,U)&&yJ(K,U)&&yJ(U,K))Q.push(K.i/$|0),Q.push(Z.i/$|0),Q.push(U.i/$|0),vJ(Z),vJ(Z.next),Z=J=U;Z=Z.next}while(Z!==J);return M6(Z)}function G1(J,Q,$,Z,K,U){let Y=J;do{let N=Y.next.next;while(N!==Y.prev){if(Y.i!==N.i&&C1(Y,N)){let X=YU(Y,N);Y=M6(Y,Y.next),X=M6(X,X.next),jJ(Y,Q,$,Z,K,U,0),jJ(X,Q,$,Z,K,U,0);return}N=N.next}Y=Y.next}while(Y!==J)}function V1(J,Q,$,Z){let K=[],U,Y,N,X,q;for(U=0,Y=Q.length;U<Y;U++){if(N=Q[U]*Z,X=U<Y-1?Q[U+1]*Z:J.length,q=KU(J,N,X,Z,!1),q===q.next)q.steiner=!0;K.push(B1(q))}K.sort(k1);for(U=0;U<K.length;U++)$=M1(K[U],$);return $}function k1(J,Q){return J.x-Q.x}function M1(J,Q){let $=z1(J,Q);if(!$)return Q;let Z=YU($,J);return M6(Z,Z.next),M6($,$.next)}function z1(J,Q){let $=Q,Z=-1/0,K,U=J.x,Y=J.y;do{if(Y<=$.y&&Y>=$.next.y&&$.next.y!==$.y){let O=$.x+(Y-$.y)*($.next.x-$.x)/($.next.y-$.y);if(O<=U&&O>Z){if(Z=O,K=$.x<$.next.x?$:$.next,O===U)return K}}$=$.next}while($!==Q);if(!K)return null;let N=K,X=K.x,q=K.y,E=1/0,W;$=K;do{if(U>=$.x&&$.x>=X&&U!==$.x&&QJ(Y<q?U:Z,Y,X,q,Y<q?Z:U,Y,$.x,$.y)){if(W=Math.abs(Y-$.y)/(U-$.x),yJ($,J)&&(W<E||W===E&&($.x>K.x||$.x===K.x&&_1(K,$))))K=$,E=W}$=$.next}while($!==N);return K}function _1(J,Q){return T8(J.prev,J,Q.prev)<0&&T8(Q.next,J,J.next)<0}function I1(J,Q,$,Z){let K=J;do{if(K.z===0)K.z=sQ(K.x,K.y,Q,$,Z);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==J);K.prevZ.nextZ=null,K.prevZ=null,L1(K)}function L1(J){let Q,$,Z,K,U,Y,N,X,q=1;do{$=J,J=null,U=null,Y=0;while($){Y++,Z=$,N=0;for(Q=0;Q<q;Q++)if(N++,Z=Z.nextZ,!Z)break;X=q;while(N>0||X>0&&Z){if(N!==0&&(X===0||!Z||$.z<=Z.z))K=$,$=$.nextZ,N--;else K=Z,Z=Z.nextZ,X--;if(U)U.nextZ=K;else J=K;K.prevZ=U,U=K}$=Z}U.nextZ=null,q*=2}while(Y>1);return J}function sQ(J,Q,$,Z,K){return J=(J-$)*K|0,Q=(Q-Z)*K|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function B1(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function QJ(J,Q,$,Z,K,U,Y,N){return(K-Y)*(Q-N)>=(J-Y)*(U-N)&&(J-Y)*(Z-N)>=($-Y)*(Q-N)&&($-Y)*(U-N)>=(K-Y)*(Z-N)}function C1(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!P1(J,Q)&&(yJ(J,Q)&&yJ(Q,J)&&w1(J,Q)&&(T8(J.prev,J,Q.prev)||T8(J,Q.prev,Q))||UQ(J,Q)&&T8(J.prev,J,J.next)>0&&T8(Q.prev,Q,Q.next)>0)}function T8(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function UQ(J,Q){return J.x===Q.x&&J.y===Q.y}function UU(J,Q,$,Z){let K=L7(T8(J,Q,$)),U=L7(T8(J,Q,Z)),Y=L7(T8($,Z,J)),N=L7(T8($,Z,Q));if(K!==U&&Y!==N)return!0;if(K===0&&I7(J,$,Q))return!0;if(U===0&&I7(J,Z,Q))return!0;if(Y===0&&I7($,J,Z))return!0;if(N===0&&I7($,Q,Z))return!0;return!1}function I7(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function L7(J){return J>0?1:J<0?-1:0}function P1(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&UU($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function yJ(J,Q){return T8(J.prev,J,J.next)<0?T8(J,Q,J.next)>=0&&T8(J,J.prev,Q)>=0:T8(J,Q,J.prev)<0||T8(J,J.next,Q)<0}function w1(J,Q){let $=J,Z=!1,K=(J.x+Q.x)/2,U=(J.y+Q.y)/2;do{if($.y>U!==$.next.y>U&&$.next.y!==$.y&&K<($.next.x-$.x)*(U-$.y)/($.next.y-$.y)+$.x)Z=!Z;$=$.next}while($!==J);return Z}function YU(J,Q){let $=new iQ(J.i,J.x,J.y),Z=new iQ(Q.i,Q.x,Q.y),K=J.next,U=Q.prev;return J.next=Q,Q.prev=J,$.next=K,K.prev=$,Z.next=$,$.prev=Z,U.next=Z,Z.prev=U,Z}function cZ(J,Q,$,Z){let K=new iQ(J,Q,$);if(!Z)K.prev=K,K.next=K;else K.next=Z.next,K.prev=Z,Z.next.prev=K,Z.next=K;return K}function vJ(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function iQ(J,Q,$){this.i=J,this.x=Q,this.y=$,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function A1(J,Q,$,Z){let K=0;for(let U=Q,Y=$-Z;U<$;U+=Z)K+=(J[Y]-J[U])*(J[U+1]+J[Y+1]),Y=U;return K}class n9{static area(J){let Q=J.length,$=0;for(let Z=Q-1,K=0;K<Q;Z=K++)$+=J[Z].x*J[K].y-J[K].x*J[Z].y;return $*0.5}static isClockWise(J){return n9.area(J)<0}static triangulateShape(J,Q){let $=[],Z=[],K=[];nZ(J),sZ($,J);let U=J.length;Q.forEach(nZ);for(let N=0;N<Q.length;N++)Z.push(U),U+=Q[N].length,sZ($,Q[N]);let Y=H1.triangulate($,Z);for(let N=0;N<Y.length;N+=3)K.push(Y.slice(N,N+3));return K}}function nZ(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function sZ(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class k9 extends g8{constructor(J=new b8([new V0(0.5,0.5),new V0(-0.5,0.5),new V0(-0.5,-0.5),new V0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,Z=[],K=[];for(let Y=0,N=J.length;Y<N;Y++){let X=J[Y];U(X)}this.setAttribute("position",new Y8(Z,3)),this.setAttribute("uv",new Y8(K,2)),this.computeVertexNormals();function U(Y){let N=[],X=Q.curveSegments!==void 0?Q.curveSegments:12,q=Q.steps!==void 0?Q.steps:1,E=Q.depth!==void 0?Q.depth:1,W=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,O=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,H=Q.bevelSize!==void 0?Q.bevelSize:O-0.1,G=Q.bevelOffset!==void 0?Q.bevelOffset:0,R=Q.bevelSegments!==void 0?Q.bevelSegments:3,D=Q.extrudePath,F=Q.UVGenerator!==void 0?Q.UVGenerator:T1,M,V=!1,z,S,B,C;if(D)M=D.getSpacedPoints(q),V=!0,W=!1,z=D.computeFrenetFrames(q,!1),S=new P,B=new P,C=new P;if(!W)R=0,O=0,H=0,G=0;let v=Y.extractPoints(X),k=v.shape,_=v.holes;if(!n9.isClockWise(k)){k=k.reverse();for(let a=0,q0=_.length;a<q0;a++){let w=_[a];if(n9.isClockWise(w))_[a]=w.reverse()}}let y=n9.triangulateShape(k,_),f=k;for(let a=0,q0=_.length;a<q0;a++){let w=_[a];k=k.concat(w)}function p(a,q0,w){if(!q0)console.error("THREE.ExtrudeGeometry: vec does not exist");return a.clone().addScaledVector(q0,w)}let n=k.length,d=y.length;function o(a,q0,w){let z0,t,$0,Q0=a.x-q0.x,g0=a.y-q0.y,k0=w.x-a.x,P0=w.y-a.y,j=Q0*Q0+g0*g0,I=Q0*P0-g0*k0;if(Math.abs(I)>Number.EPSILON){let g=Math.sqrt(j),Z0=Math.sqrt(k0*k0+P0*P0),N0=q0.x-g0/g,r=q0.y+Q0/g,y0=w.x-P0/Z0,M0=w.y+k0/Z0,T0=((y0-N0)*P0-(M0-r)*k0)/(Q0*P0-g0*k0);z0=N0+Q0*T0-a.x,t=r+g0*T0-a.y;let u0=z0*z0+t*t;if(u0<=2)return new V0(z0,t);else $0=Math.sqrt(u0/2)}else{let g=!1;if(Q0>Number.EPSILON){if(k0>Number.EPSILON)g=!0}else if(Q0<-Number.EPSILON){if(k0<-Number.EPSILON)g=!0}else if(Math.sign(g0)===Math.sign(P0))g=!0;if(g)z0=-g0,t=Q0,$0=Math.sqrt(j);else z0=Q0,t=g0,$0=Math.sqrt(j/2)}return new V0(z0/$0,t/$0)}let l=[];for(let a=0,q0=f.length,w=q0-1,z0=a+1;a<q0;a++,w++,z0++){if(w===q0)w=0;if(z0===q0)z0=0;l[a]=o(f[a],f[w],f[z0])}let K0=[],Y0,F0=l.concat();for(let a=0,q0=_.length;a<q0;a++){let w=_[a];Y0=[];for(let z0=0,t=w.length,$0=t-1,Q0=z0+1;z0<t;z0++,$0++,Q0++){if($0===t)$0=0;if(Q0===t)Q0=0;Y0[z0]=o(w[z0],w[$0],w[Q0])}K0.push(Y0),F0=F0.concat(Y0)}for(let a=0;a<R;a++){let q0=a/R,w=O*Math.cos(q0*Math.PI/2),z0=H*Math.sin(q0*Math.PI/2)+G;for(let t=0,$0=f.length;t<$0;t++){let Q0=p(f[t],l[t],z0);W0(Q0.x,Q0.y,-w)}for(let t=0,$0=_.length;t<$0;t++){let Q0=_[t];Y0=K0[t];for(let g0=0,k0=Q0.length;g0<k0;g0++){let P0=p(Q0[g0],Y0[g0],z0);W0(P0.x,P0.y,-w)}}}let X0=H+G;for(let a=0;a<n;a++){let q0=W?p(k[a],F0[a],X0):k[a];if(!V)W0(q0.x,q0.y,0);else B.copy(z.normals[0]).multiplyScalar(q0.x),S.copy(z.binormals[0]).multiplyScalar(q0.y),C.copy(M[0]).add(B).add(S),W0(C.x,C.y,C.z)}for(let a=1;a<=q;a++)for(let q0=0;q0<n;q0++){let w=W?p(k[q0],F0[q0],X0):k[q0];if(!V)W0(w.x,w.y,E/q*a);else B.copy(z.normals[a]).multiplyScalar(w.x),S.copy(z.binormals[a]).multiplyScalar(w.y),C.copy(M[a]).add(B).add(S),W0(C.x,C.y,C.z)}for(let a=R-1;a>=0;a--){let q0=a/R,w=O*Math.cos(q0*Math.PI/2),z0=H*Math.sin(q0*Math.PI/2)+G;for(let t=0,$0=f.length;t<$0;t++){let Q0=p(f[t],l[t],z0);W0(Q0.x,Q0.y,E+w)}for(let t=0,$0=_.length;t<$0;t++){let Q0=_[t];Y0=K0[t];for(let g0=0,k0=Q0.length;g0<k0;g0++){let P0=p(Q0[g0],Y0[g0],z0);if(!V)W0(P0.x,P0.y,E+w);else W0(P0.x,P0.y+M[q-1].y,M[q-1].x+w)}}}u(),E0();function u(){let a=Z.length/3;if(W){let q0=0,w=n*q0;for(let z0=0;z0<d;z0++){let t=y[z0];U0(t[2]+w,t[1]+w,t[0]+w)}q0=q+R*2,w=n*q0;for(let z0=0;z0<d;z0++){let t=y[z0];U0(t[0]+w,t[1]+w,t[2]+w)}}else{for(let q0=0;q0<d;q0++){let w=y[q0];U0(w[2],w[1],w[0])}for(let q0=0;q0<d;q0++){let w=y[q0];U0(w[0]+n*q,w[1]+n*q,w[2]+n*q)}}$.addGroup(a,Z.length/3-a,0)}function E0(){let a=Z.length/3,q0=0;_0(f,q0),q0+=f.length;for(let w=0,z0=_.length;w<z0;w++){let t=_[w];_0(t,q0),q0+=t.length}$.addGroup(a,Z.length/3-a,1)}function _0(a,q0){let w=a.length;while(--w>=0){let z0=w,t=w-1;if(t<0)t=a.length-1;for(let $0=0,Q0=q+R*2;$0<Q0;$0++){let g0=n*$0,k0=n*($0+1),P0=q0+z0+g0,j=q0+t+g0,I=q0+t+k0,g=q0+z0+k0;R0(P0,j,I,g)}}}function W0(a,q0,w){N.push(a),N.push(q0),N.push(w)}function U0(a,q0,w){h0(a),h0(q0),h0(w);let z0=Z.length/3,t=F.generateTopUV($,Z,z0-3,z0-2,z0-1);v0(t[0]),v0(t[1]),v0(t[2])}function R0(a,q0,w,z0){h0(a),h0(q0),h0(z0),h0(q0),h0(w),h0(z0);let t=Z.length/3,$0=F.generateSideWallUV($,Z,t-6,t-3,t-2,t-1);v0($0[0]),v0($0[1]),v0($0[3]),v0($0[1]),v0($0[2]),v0($0[3])}function h0(a){Z.push(N[a*3+0]),Z.push(N[a*3+1]),Z.push(N[a*3+2])}function v0(a){K.push(a.x),K.push(a.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return S1(Q,$,J)}static fromJSON(J,Q){let $=[];for(let K=0,U=J.shapes.length;K<U;K++){let Y=Q[J.shapes[K]];$.push(Y)}let Z=J.options.extrudePath;if(Z!==void 0)J.options.extrudePath=new C7[Z.type]().fromJSON(Z);return new k9($,J.options)}}var T1={generateTopUV:function(J,Q,$,Z,K){let U=Q[$*3],Y=Q[$*3+1],N=Q[Z*3],X=Q[Z*3+1],q=Q[K*3],E=Q[K*3+1];return[new V0(U,Y),new V0(N,X),new V0(q,E)]},generateSideWallUV:function(J,Q,$,Z,K,U){let Y=Q[$*3],N=Q[$*3+1],X=Q[$*3+2],q=Q[Z*3],E=Q[Z*3+1],W=Q[Z*3+2],O=Q[K*3],H=Q[K*3+1],G=Q[K*3+2],R=Q[U*3],D=Q[U*3+1],F=Q[U*3+2];if(Math.abs(N-E)<Math.abs(Y-q))return[new V0(Y,1-X),new V0(q,1-W),new V0(O,1-G),new V0(R,1-F)];else return[new V0(N,1-X),new V0(E,1-W),new V0(H,1-G),new V0(D,1-F)]}};function S1(J,Q,$){if($.shapes=[],Array.isArray(J))for(let Z=0,K=J.length;Z<K;Z++){let U=J[Z];$.shapes.push(U.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class D8 extends g8{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,U=Q/2,Y=Math.floor($),N=Math.floor(Z),X=Y+1,q=N+1,E=J/Y,W=Q/N,O=[],H=[],G=[],R=[];for(let D=0;D<q;D++){let F=D*W-U;for(let M=0;M<X;M++){let V=M*E-K;H.push(V,-F,0),G.push(0,0,1),R.push(M/Y),R.push(1-D/N)}}for(let D=0;D<N;D++)for(let F=0;F<Y;F++){let M=F+X*D,V=F+X*(D+1),z=F+1+X*(D+1),S=F+1+X*D;O.push(M,V,S),O.push(V,z,S)}this.setIndex(O),this.setAttribute("position",new Y8(H,3)),this.setAttribute("normal",new Y8(G,3)),this.setAttribute("uv",new Y8(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new D8(J.width,J.height,J.widthSegments,J.heightSegments)}}class D9 extends g8{constructor(J=new b8([new V0(0,0.5),new V0(-0.5,-0.5),new V0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],Z=[],K=[],U=[],Y=0,N=0;if(Array.isArray(J)===!1)X(J);else for(let q=0;q<J.length;q++)X(J[q]),this.addGroup(Y,N,q),Y+=N,N=0;this.setIndex($),this.setAttribute("position",new Y8(Z,3)),this.setAttribute("normal",new Y8(K,3)),this.setAttribute("uv",new Y8(U,2));function X(q){let E=Z.length/3,W=q.extractPoints(Q),O=W.shape,H=W.holes;if(n9.isClockWise(O)===!1)O=O.reverse();for(let R=0,D=H.length;R<D;R++){let F=H[R];if(n9.isClockWise(F)===!0)H[R]=F.reverse()}let G=n9.triangulateShape(O,H);for(let R=0,D=H.length;R<D;R++){let F=H[R];O=O.concat(F)}for(let R=0,D=O.length;R<D;R++){let F=O[R];Z.push(F.x,F.y,0),K.push(0,0,1),U.push(F.x,F.y)}for(let R=0,D=G.length;R<D;R++){let F=G[R],M=F[0]+E,V=F[1]+E,z=F[2]+E;$.push(M,V,z),N+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return j1(Q,J)}static fromJSON(J,Q){let $=[];for(let Z=0,K=J.shapes.length;Z<K;Z++){let U=Q[J.shapes[Z]];$.push(U)}return new D9($,J.curveSegments)}}function j1(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,Z=J.length;$<Z;$++){let K=J[$];Q.shapes.push(K.uuid)}else Q.shapes.push(J.uuid);return Q}class aJ extends g8{constructor(J=1,Q=32,$=16,Z=0,K=Math.PI*2,U=0,Y=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:K,thetaStart:U,thetaLength:Y},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let N=Math.min(U+Y,Math.PI),X=0,q=[],E=new P,W=new P,O=[],H=[],G=[],R=[];for(let D=0;D<=$;D++){let F=[],M=D/$,V=0;if(D===0&&U===0)V=0.5/Q;else if(D===$&&N===Math.PI)V=-0.5/Q;for(let z=0;z<=Q;z++){let S=z/Q;E.x=-J*Math.cos(Z+S*K)*Math.sin(U+M*Y),E.y=J*Math.cos(U+M*Y),E.z=J*Math.sin(Z+S*K)*Math.sin(U+M*Y),H.push(E.x,E.y,E.z),W.copy(E).normalize(),G.push(W.x,W.y,W.z),R.push(S+V,1-M),F.push(X++)}q.push(F)}for(let D=0;D<$;D++)for(let F=0;F<Q;F++){let M=q[D][F+1],V=q[D][F],z=q[D+1][F],S=q[D+1][F+1];if(D!==0||U>0)O.push(M,V,S);if(D!==$-1||N<Math.PI)O.push(V,z,S)}this.setIndex(O),this.setAttribute("position",new Y8(H,3)),this.setAttribute("normal",new Y8(G,3)),this.setAttribute("uv",new Y8(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new aJ(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class P9 extends g8{constructor(J=1,Q=0.4,$=12,Z=48,K=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:K},$=Math.floor($),Z=Math.floor(Z);let U=[],Y=[],N=[],X=[],q=new P,E=new P,W=new P;for(let O=0;O<=$;O++)for(let H=0;H<=Z;H++){let G=H/Z*K,R=O/$*Math.PI*2;E.x=(J+Q*Math.cos(R))*Math.cos(G),E.y=(J+Q*Math.cos(R))*Math.sin(G),E.z=Q*Math.sin(R),Y.push(E.x,E.y,E.z),q.x=J*Math.cos(G),q.y=J*Math.sin(G),W.subVectors(E,q).normalize(),N.push(W.x,W.y,W.z),X.push(H/Z),X.push(O/$)}for(let O=1;O<=$;O++)for(let H=1;H<=Z;H++){let G=(Z+1)*O+H-1,R=(Z+1)*(O-1)+H-1,D=(Z+1)*(O-1)+H,F=(Z+1)*O+H;U.push(G,R,F),U.push(R,D,F)}this.setIndex(U),this.setAttribute("position",new Y8(Y,3)),this.setAttribute("normal",new Y8(N,3)),this.setAttribute("uv",new Y8(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new P9(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class OJ extends g8{constructor(J=new ZQ(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),Q=64,$=1,Z=8,K=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:Z,closed:K};let U=J.computeFrenetFrames(Q,K);this.tangents=U.tangents,this.normals=U.normals,this.binormals=U.binormals;let Y=new P,N=new P,X=new V0,q=new P,E=[],W=[],O=[],H=[];G(),this.setIndex(H),this.setAttribute("position",new Y8(E,3)),this.setAttribute("normal",new Y8(W,3)),this.setAttribute("uv",new Y8(O,2));function G(){for(let M=0;M<Q;M++)R(M);R(K===!1?Q:0),F(),D()}function R(M){q=J.getPointAt(M/Q,q);let V=U.normals[M],z=U.binormals[M];for(let S=0;S<=Z;S++){let B=S/Z*Math.PI*2,C=Math.sin(B),v=-Math.cos(B);N.x=v*V.x+C*z.x,N.y=v*V.y+C*z.y,N.z=v*V.z+C*z.z,N.normalize(),W.push(N.x,N.y,N.z),Y.x=q.x+$*N.x,Y.y=q.y+$*N.y,Y.z=q.z+$*N.z,E.push(Y.x,Y.y,Y.z)}}function D(){for(let M=1;M<=Q;M++)for(let V=1;V<=Z;V++){let z=(Z+1)*(M-1)+(V-1),S=(Z+1)*M+(V-1),B=(Z+1)*M+V,C=(Z+1)*(M-1)+V;H.push(z,S,C),H.push(S,B,C)}}function F(){for(let M=0;M<=Q;M++)for(let V=0;V<=Z;V++)X.x=M/Q,X.y=V/Z,O.push(X.x,X.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new OJ(new C7[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class p0 extends P6{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new N8(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new N8(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new C9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class o$ extends P6{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class a$ extends P6{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function B7(J,Q,$){if(!J||!$&&J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function y1(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class HJ{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let U;Q:{Z:if(!(J<Z)){for(let Y=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===Y)break;if(K=Z,Z=Q[++$],J<Z)break J}U=Q.length;break Q}if(!(J>=K)){let Y=Q[1];if(J<Y)$=2,K=Y;for(let N=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===N)break;if(Z=K,K=Q[--$-1],J>=K)break J}U=$,$=0;break Q}break $}while($<U){let Y=$+U>>>1;if(J<Q[Y])U=Y;else $=Y+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let U=0;U!==Z;++U)Q[U]=$[K+U];return Q}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class r$ extends HJ{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,U=J+1,Y=Z[K],N=Z[U];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,Y=2*Q-$;break;case 2402:K=Z.length-2,Y=Q+Z[K]-Z[K+1];break;default:K=J,Y=$}if(N===void 0)switch(this.getSettings_().endingEnd){case 2401:U=J,N=2*$-Q;break;case 2402:U=1,N=$+Z[1]-Z[0];break;default:U=J-1,N=Q}let X=($-Q)*0.5,q=this.valueSize;this._weightPrev=X/(Q-Y),this._weightNext=X/(N-$),this._offsetPrev=K*q,this._offsetNext=U*q}interpolate_(J,Q,$,Z){let K=this.resultBuffer,U=this.sampleValues,Y=this.valueSize,N=J*Y,X=N-Y,q=this._offsetPrev,E=this._offsetNext,W=this._weightPrev,O=this._weightNext,H=($-Q)/(Z-Q),G=H*H,R=G*H,D=-W*R+2*W*G-W*H,F=(1+W)*R+(-1.5-2*W)*G+(-0.5+W)*H+1,M=(-1-O)*R+(1.5+O)*G+0.5*H,V=O*R-O*G;for(let z=0;z!==Y;++z)K[z]=D*U[q+z]+F*U[X+z]+M*U[N+z]+V*U[E+z];return K}}class t$ extends HJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,U=this.sampleValues,Y=this.valueSize,N=J*Y,X=N-Y,q=($-Q)/(Z-Q),E=1-q;for(let W=0;W!==Y;++W)K[W]=U[X+W]*E+U[N+W]*q;return K}}class e$ extends HJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class w9{constructor(J,Q,$,Z){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=B7(Q,this.TimeBufferType),this.values=B7($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:B7(J.times,Array),values:B7(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new e$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new t$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new r$(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return console.warn("THREE.KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,U=Z-1;while(K!==Z&&$[K]<J)++K;while(U!==-1&&$[U]>Q)--U;if(++U,K!==0||U!==Z){if(K>=U)U=Math.max(U,1),K=U-1;let Y=this.getValueSize();this.times=$.slice(K,U),this.values=this.values.slice(K*Y,U*Y)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let U=null;for(let Y=0;Y!==K;Y++){let N=$[Y];if(typeof N==="number"&&isNaN(N)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,Y,N),J=!1;break}if(U!==null&&U>N){console.error("THREE.KeyframeTrack: Out of order keys.",this,Y,N,U),J=!1;break}U=N}if(Z!==void 0){if(y1(Z))for(let Y=0,N=Z.length;Y!==N;++Y){let X=Z[Y];if(isNaN(X)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,Y,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,U=1;for(let Y=1;Y<K;++Y){let N=!1,X=J[Y],q=J[Y+1];if(X!==q&&(Y!==1||X!==J[0]))if(!Z){let E=Y*$,W=E-$,O=E+$;for(let H=0;H!==$;++H){let G=Q[E+H];if(G!==Q[W+H]||G!==Q[O+H]){N=!0;break}}}else N=!0;if(N){if(Y!==U){J[U]=J[Y];let E=Y*$,W=U*$;for(let O=0;O!==$;++O)Q[W+O]=Q[E+O]}++U}}if(K>0){J[U]=J[K];for(let Y=K*$,N=U*$,X=0;X!==$;++X)Q[N+X]=Q[Y+X];++U}if(U!==J.length)this.times=J.slice(0,U),this.values=Q.slice(0,U*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);return Z.createInterpolant=this.createInterpolant,Z}}w9.prototype.TimeBufferType=Float32Array;w9.prototype.ValueBufferType=Float32Array;w9.prototype.DefaultInterpolation=2301;class T6 extends w9{constructor(J,Q,$){super(J,Q,$)}}T6.prototype.ValueTypeName="bool";T6.prototype.ValueBufferType=Array;T6.prototype.DefaultInterpolation=2300;T6.prototype.InterpolantFactoryMethodLinear=void 0;T6.prototype.InterpolantFactoryMethodSmooth=void 0;class JZ extends w9{}JZ.prototype.ValueTypeName="color";class QZ extends w9{}QZ.prototype.ValueTypeName="number";class $Z extends HJ{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,U=this.sampleValues,Y=this.valueSize,N=($-Q)/(Z-Q),X=J*Y;for(let q=X+Y;X!==q;X+=4)H9.slerpFlat(K,0,U,X-Y,U,X,N);return K}}class YQ extends w9{InterpolantFactoryMethodLinear(J){return new $Z(this.times,this.values,this.getValueSize(),J)}}YQ.prototype.ValueTypeName="quaternion";YQ.prototype.InterpolantFactoryMethodSmooth=void 0;class S6 extends w9{constructor(J,Q,$){super(J,Q,$)}}S6.prototype.ValueTypeName="string";S6.prototype.ValueBufferType=Array;S6.prototype.DefaultInterpolation=2300;S6.prototype.InterpolantFactoryMethodLinear=void 0;S6.prototype.InterpolantFactoryMethodSmooth=void 0;class ZZ extends w9{}ZZ.prototype.ValueTypeName="vector";class KZ{constructor(J,Q,$){let Z=this,K=!1,U=0,Y=0,N=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this.itemStart=function(q){if(Y++,K===!1){if(Z.onStart!==void 0)Z.onStart(q,U,Y)}K=!0},this.itemEnd=function(q){if(U++,Z.onProgress!==void 0)Z.onProgress(q,U,Y);if(U===Y){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(q){if(Z.onError!==void 0)Z.onError(q)},this.resolveURL=function(q){if(N)return N(q);return q},this.setURLModifier=function(q){return N=q,this},this.addHandler=function(q,E){return X.push(q,E),this},this.removeHandler=function(q){let E=X.indexOf(q);if(E!==-1)X.splice(E,2);return this},this.getHandler=function(q){for(let E=0,W=X.length;E<W;E+=2){let O=X[E],H=X[E+1];if(O.global)O.lastIndex=0;if(O.test(q))return H}return null}}}var NU=new KZ;class UZ{constructor(J){this.manager=J!==void 0?J:NU,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}UZ.DEFAULT_MATERIAL_NAME="__DEFAULT";class DJ extends j8{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new N8(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class FJ extends DJ{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(j8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new N8(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var cQ=new H8,iZ=new P,oZ=new P;class NQ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V0(512,512),this.map=null,this.mapPass=null,this.matrix=new H8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new iJ,this._frameExtents=new V0(1,1),this._viewportCount=1,this._viewports=[new R8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,$=this.matrix;iZ.setFromMatrixPosition(J.matrixWorld),Q.position.copy(iZ),oZ.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(oZ),Q.updateMatrixWorld(),cQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cQ),$.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),$.multiply(cQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class qU extends NQ{constructor(){super(new s8(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(J){let Q=this.camera,$=k6*2*J.angle*this.focus,Z=this.mapSize.width/this.mapSize.height,K=J.distance||Q.far;if($!==Q.fov||Z!==Q.aspect||K!==Q.far)Q.fov=$,Q.aspect=Z,Q.far=K,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class M9 extends DJ{constructor(J,Q,$=0,Z=Math.PI/3,K=0,U=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(j8.DEFAULT_UP),this.updateMatrix(),this.target=new j8,this.distance=$,this.angle=Z,this.penumbra=K,this.decay=U,this.map=null,this.shadow=new qU}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var aZ=new H8,CJ=new P,nQ=new P;class XU extends NQ{constructor(){super(new s8(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new V0(4,2),this._viewportCount=6,this._viewports=[new R8(2,1,1,1),new R8(0,1,1,1),new R8(3,1,1,1),new R8(1,1,1,1),new R8(3,0,1,1),new R8(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(J,Q=0){let $=this.camera,Z=this.matrix,K=J.distance||$.far;if(K!==$.far)$.far=K,$.updateProjectionMatrix();CJ.setFromMatrixPosition(J.matrixWorld),$.position.copy(CJ),nQ.copy($.position),nQ.add(this._cubeDirections[Q]),$.up.copy(this._cubeUps[Q]),$.lookAt(nQ),$.updateMatrixWorld(),Z.makeTranslation(-CJ.x,-CJ.y,-CJ.z),aZ.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(aZ)}}class a9 extends DJ{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new XU}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class qQ extends a7{constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,U=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=U,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,U){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,U=$+J,Y=Z+Q,N=Z-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=X*this.view.offsetX,U=K+X*this.view.width,Y-=q*this.view.offsetY,N=Y-q*this.view.height}this.projectionMatrix.makeOrthographic(K,U,Y,N,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class EU extends NQ{constructor(){super(new qQ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class W6 extends DJ{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(j8.DEFAULT_UP),this.updateMatrix(),this.target=new j8,this.shadow=new EU}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class YZ extends s8{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}var NZ="\\[\\]\\.:\\/",v1=new RegExp("["+NZ+"]","g"),qZ="[^"+NZ+"]",f1="[^"+NZ.replace("\\.","")+"]",b1=/((?:WC+[\/:])*)/.source.replace("WC",qZ),x1=/(WCOD+)?/.source.replace("WCOD",f1),h1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qZ),g1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qZ),p1=new RegExp("^"+b1+x1+h1+g1+"$"),m1=["material","materials","bones","map"];class WU{constructor(J,Q,$){let Z=$||F8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class F8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||F8.parseTrackName(Q),this.node=F8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new F8(J,Q,$);else return new F8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(v1,"")}static parseTrackName(J){let Q=p1.exec(J);if(Q===null)throw new Error("PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(m1.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let U=0;U<K.length;U++){let Y=K[U];if(Y.name===Q||Y.uuid===Q)return Y;let N=$(Y.children);if(N)return N}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=F8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if($){let X=Q.objectIndex;switch($){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let q=0;q<J.length;q++)if(J[q].name===X){X=q;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let U=J[Z];if(U===void 0){let X=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+X+"."+Z+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let N=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}N=this.BindingType.ArrayElement,this.resolvedProperty=U,this.propertyIndex=K}else if(U.fromArray!==void 0&&U.toArray!==void 0)N=this.BindingType.HasFromToArray,this.resolvedProperty=U;else if(Array.isArray(U))N=this.BindingType.EntireArray,this.resolvedProperty=U;else this.propertyName=Z;this.getValue=this.GetterByBindingType[N],this.setValue=this.SetterByBindingTypeAndVersioning[N][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}F8.Composite=WU;F8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};F8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};F8.prototype.GetterByBindingType=[F8.prototype._getValue_direct,F8.prototype._getValue_array,F8.prototype._getValue_arrayElement,F8.prototype._getValue_toArray];F8.prototype.SetterByBindingTypeAndVersioning=[[F8.prototype._setValue_direct,F8.prototype._setValue_direct_setNeedsUpdate,F8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[F8.prototype._setValue_array,F8.prototype._setValue_array_setNeedsUpdate,F8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[F8.prototype._setValue_arrayElement,F8.prototype._setValue_arrayElement_setNeedsUpdate,F8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[F8.prototype._setValue_fromArray,F8.prototype._setValue_fromArray_setNeedsUpdate,F8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WW=new Float32Array(1);class rJ{constructor(J=1,Q=0,$=0){return this.radius=J,this.phi=Q,this.theta=$,this}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=J8(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(J8(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class XQ extends i9{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function XZ(J,Q,$,Z){let K=d1(Z);switch($){case 1021:return J*Q;case 1024:return J*Q;case 1025:return J*Q*2;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${$} format.`)}function d1(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));if(typeof window!=="undefined")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="172";function fU(){let J=null,Q=!1,$=null,Z=null;function K(U,Y){$(U,Y),Z=J.requestAnimationFrame(K)}return{start:function(){if(Q===!0)return;if($===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){J.cancelAnimationFrame(Z),Q=!1},setAnimationLoop:function(U){$=U},setContext:function(U){J=U}}}function o1(J){let Q=new WeakMap;function $(N,X){let{array:q,usage:E}=N,W=q.byteLength,O=J.createBuffer();J.bindBuffer(X,O),J.bufferData(X,q,E),N.onUploadCallback();let H;if(q instanceof Float32Array)H=J.FLOAT;else if(q instanceof Uint16Array)if(N.isFloat16BufferAttribute)H=J.HALF_FLOAT;else H=J.UNSIGNED_SHORT;else if(q instanceof Int16Array)H=J.SHORT;else if(q instanceof Uint32Array)H=J.UNSIGNED_INT;else if(q instanceof Int32Array)H=J.INT;else if(q instanceof Int8Array)H=J.BYTE;else if(q instanceof Uint8Array)H=J.UNSIGNED_BYTE;else if(q instanceof Uint8ClampedArray)H=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+q);return{buffer:O,type:H,bytesPerElement:q.BYTES_PER_ELEMENT,version:N.version,size:W}}function Z(N,X,q){let{array:E,updateRanges:W}=X;if(J.bindBuffer(q,N),W.length===0)J.bufferSubData(q,0,E);else{W.sort((H,G)=>H.start-G.start);let O=0;for(let H=1;H<W.length;H++){let G=W[O],R=W[H];if(R.start<=G.start+G.count+1)G.count=Math.max(G.count,R.start+R.count-G.start);else++O,W[O]=R}W.length=O+1;for(let H=0,G=W.length;H<G;H++){let R=W[H];J.bufferSubData(q,R.start*E.BYTES_PER_ELEMENT,E,R.start,R.count)}X.clearUpdateRanges()}X.onUploadCallback()}function K(N){if(N.isInterleavedBufferAttribute)N=N.data;return Q.get(N)}function U(N){if(N.isInterleavedBufferAttribute)N=N.data;let X=Q.get(N);if(X)J.deleteBuffer(X.buffer),Q.delete(N)}function Y(N,X){if(N.isInterleavedBufferAttribute)N=N.data;if(N.isGLBufferAttribute){let E=Q.get(N);if(!E||E.version<N.version)Q.set(N,{buffer:N.buffer,type:N.type,bytesPerElement:N.elementSize,version:N.version});return}let q=Q.get(N);if(q===void 0)Q.set(N,$(N,X));else if(q.version<N.version){if(q.size!==N.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(q.buffer,N,X),q.version=N.version}}return{get:K,remove:U,update:Y}}var a1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r1=`#ifdef USE_ALPHAHASH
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
#endif`,t1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J5=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q5=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$5=`#ifdef USE_AOMAP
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
#endif`,Z5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K5=`#ifdef USE_BATCHING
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
#endif`,U5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N5=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q5=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X5=`#ifdef USE_IRIDESCENCE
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
#endif`,E5=`#ifdef USE_BUMPMAP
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
#endif`,W5=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D5=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F5=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,R5=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,G5=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,V5=`#if defined( USE_COLOR_ALPHA )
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
#endif`,k5=`#define PI 3.141592653589793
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
} // validated`,M5=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,z5=`vec3 transformedNormal = objectNormal;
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
#endif`,_5=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I5=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L5=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B5=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C5="gl_FragColor = linearToOutputTexel( gl_FragColor );",P5=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w5=`#ifdef USE_ENVMAP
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
#endif`,A5=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,T5=`#ifdef USE_ENVMAP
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
#endif`,S5=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j5=`#ifdef USE_ENVMAP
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
#endif`,y5=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v5=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f5=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b5=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x5=`#ifdef USE_GRADIENTMAP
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
}`,h5=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g5=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m5=`uniform bool receiveShadow;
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
#endif`,d5=`#ifdef USE_ENVMAP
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
#endif`,u5=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c5=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s5=`PhysicalMaterial material;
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
#endif`,i5=`struct PhysicalMaterial {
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
}`,o5=`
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
#endif`,a5=`#if defined( RE_IndirectDiffuse )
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
#endif`,r5=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t5=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e5=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JN=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QN=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$N=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ZN=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,KN=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,UN=`#if defined( USE_POINTS_UV )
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
#endif`,YN=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,NN=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qN=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,XN=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,EN=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WN=`#ifdef USE_MORPHTARGETS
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
#endif`,ON=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HN=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,DN=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,FN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GN=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,VN=`#ifdef USE_NORMALMAP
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
#endif`,kN=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,MN=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zN=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_N=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,IN=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,LN=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,BN=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,CN=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PN=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wN=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,AN=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,TN=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,SN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yN=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vN=`float getShadowMask() {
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
}`,fN=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bN=`#ifdef USE_SKINNING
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
#endif`,xN=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hN=`#ifdef USE_SKINNING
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
#endif`,gN=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pN=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mN=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dN=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uN=`#ifdef USE_TRANSMISSION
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
#endif`,lN=`#ifdef USE_TRANSMISSION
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
#endif`,cN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,aN=`uniform sampler2D t2D;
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
}`,rN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tN=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jq=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qq=`#include <common>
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
}`,$q=`#if DEPTH_PACKING == 3200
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
}`,Zq=`#define DISTANCE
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
}`,Kq=`#define DISTANCE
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
}`,Uq=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yq=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nq=`uniform float scale;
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
}`,qq=`uniform vec3 diffuse;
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
}`,Xq=`#include <common>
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
}`,Eq=`uniform vec3 diffuse;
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
}`,Wq=`#define LAMBERT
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
}`,Oq=`#define LAMBERT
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
}`,Hq=`#define MATCAP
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
}`,Dq=`#define MATCAP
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
}`,Fq=`#define NORMAL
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
}`,Rq=`#define NORMAL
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
}`,Gq=`#define PHONG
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
}`,Vq=`#define PHONG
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
}`,kq=`#define STANDARD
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
}`,Mq=`#define STANDARD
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
}`,zq=`#define TOON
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
}`,_q=`#define TOON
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
}`,Iq=`uniform float size;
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
}`,Lq=`uniform vec3 diffuse;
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
}`,Bq=`#include <common>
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
}`,Cq=`uniform vec3 color;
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
}`,Pq=`uniform float rotation;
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
}`,wq=`uniform vec3 diffuse;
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
}`,Q8={alphahash_fragment:a1,alphahash_pars_fragment:r1,alphamap_fragment:t1,alphamap_pars_fragment:e1,alphatest_fragment:J5,alphatest_pars_fragment:Q5,aomap_fragment:$5,aomap_pars_fragment:Z5,batching_pars_vertex:K5,batching_vertex:U5,begin_vertex:Y5,beginnormal_vertex:N5,bsdfs:q5,iridescence_fragment:X5,bumpmap_pars_fragment:E5,clipping_planes_fragment:W5,clipping_planes_pars_fragment:O5,clipping_planes_pars_vertex:H5,clipping_planes_vertex:D5,color_fragment:F5,color_pars_fragment:R5,color_pars_vertex:G5,color_vertex:V5,common:k5,cube_uv_reflection_fragment:M5,defaultnormal_vertex:z5,displacementmap_pars_vertex:_5,displacementmap_vertex:I5,emissivemap_fragment:L5,emissivemap_pars_fragment:B5,colorspace_fragment:C5,colorspace_pars_fragment:P5,envmap_fragment:w5,envmap_common_pars_fragment:A5,envmap_pars_fragment:T5,envmap_pars_vertex:S5,envmap_physical_pars_fragment:d5,envmap_vertex:j5,fog_vertex:y5,fog_pars_vertex:v5,fog_fragment:f5,fog_pars_fragment:b5,gradientmap_pars_fragment:x5,lightmap_pars_fragment:h5,lights_lambert_fragment:g5,lights_lambert_pars_fragment:p5,lights_pars_begin:m5,lights_toon_fragment:u5,lights_toon_pars_fragment:l5,lights_phong_fragment:c5,lights_phong_pars_fragment:n5,lights_physical_fragment:s5,lights_physical_pars_fragment:i5,lights_fragment_begin:o5,lights_fragment_maps:a5,lights_fragment_end:r5,logdepthbuf_fragment:t5,logdepthbuf_pars_fragment:e5,logdepthbuf_pars_vertex:JN,logdepthbuf_vertex:QN,map_fragment:$N,map_pars_fragment:ZN,map_particle_fragment:KN,map_particle_pars_fragment:UN,metalnessmap_fragment:YN,metalnessmap_pars_fragment:NN,morphinstance_vertex:qN,morphcolor_vertex:XN,morphnormal_vertex:EN,morphtarget_pars_vertex:WN,morphtarget_vertex:ON,normal_fragment_begin:HN,normal_fragment_maps:DN,normal_pars_fragment:FN,normal_pars_vertex:RN,normal_vertex:GN,normalmap_pars_fragment:VN,clearcoat_normal_fragment_begin:kN,clearcoat_normal_fragment_maps:MN,clearcoat_pars_fragment:zN,iridescence_pars_fragment:_N,opaque_fragment:IN,packing:LN,premultiplied_alpha_fragment:BN,project_vertex:CN,dithering_fragment:PN,dithering_pars_fragment:wN,roughnessmap_fragment:AN,roughnessmap_pars_fragment:TN,shadowmap_pars_fragment:SN,shadowmap_pars_vertex:jN,shadowmap_vertex:yN,shadowmask_pars_fragment:vN,skinbase_vertex:fN,skinning_pars_vertex:bN,skinning_vertex:xN,skinnormal_vertex:hN,specularmap_fragment:gN,specularmap_pars_fragment:pN,tonemapping_fragment:mN,tonemapping_pars_fragment:dN,transmission_fragment:uN,transmission_pars_fragment:lN,uv_pars_fragment:cN,uv_pars_vertex:nN,uv_vertex:sN,worldpos_vertex:iN,background_vert:oN,background_frag:aN,backgroundCube_vert:rN,backgroundCube_frag:tN,cube_vert:eN,cube_frag:Jq,depth_vert:Qq,depth_frag:$q,distanceRGBA_vert:Zq,distanceRGBA_frag:Kq,equirect_vert:Uq,equirect_frag:Yq,linedashed_vert:Nq,linedashed_frag:qq,meshbasic_vert:Xq,meshbasic_frag:Eq,meshlambert_vert:Wq,meshlambert_frag:Oq,meshmatcap_vert:Hq,meshmatcap_frag:Dq,meshnormal_vert:Fq,meshnormal_frag:Rq,meshphong_vert:Gq,meshphong_frag:Vq,meshphysical_vert:kq,meshphysical_frag:Mq,meshtoon_vert:zq,meshtoon_frag:_q,points_vert:Iq,points_frag:Lq,shadow_vert:Bq,shadow_frag:Cq,sprite_vert:Pq,sprite_frag:wq},S0={common:{diffuse:{value:new N8(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new e0},alphaMap:{value:null},alphaMapTransform:{value:new e0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new e0}},envmap:{envMap:{value:null},envMapRotation:{value:new e0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new e0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new e0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new e0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new e0},normalScale:{value:new V0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new e0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new e0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new e0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new e0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new N8(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new N8(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new e0},alphaTest:{value:0},uvTransform:{value:new e0}},sprite:{diffuse:{value:new N8(16777215)},opacity:{value:1},center:{value:new V0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new e0},alphaMap:{value:null},alphaMapTransform:{value:new e0},alphaTest:{value:0}}},b9={basic:{uniforms:J9([S0.common,S0.specularmap,S0.envmap,S0.aomap,S0.lightmap,S0.fog]),vertexShader:Q8.meshbasic_vert,fragmentShader:Q8.meshbasic_frag},lambert:{uniforms:J9([S0.common,S0.specularmap,S0.envmap,S0.aomap,S0.lightmap,S0.emissivemap,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.fog,S0.lights,{emissive:{value:new N8(0)}}]),vertexShader:Q8.meshlambert_vert,fragmentShader:Q8.meshlambert_frag},phong:{uniforms:J9([S0.common,S0.specularmap,S0.envmap,S0.aomap,S0.lightmap,S0.emissivemap,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.fog,S0.lights,{emissive:{value:new N8(0)},specular:{value:new N8(1118481)},shininess:{value:30}}]),vertexShader:Q8.meshphong_vert,fragmentShader:Q8.meshphong_frag},standard:{uniforms:J9([S0.common,S0.envmap,S0.aomap,S0.lightmap,S0.emissivemap,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.roughnessmap,S0.metalnessmap,S0.fog,S0.lights,{emissive:{value:new N8(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q8.meshphysical_vert,fragmentShader:Q8.meshphysical_frag},toon:{uniforms:J9([S0.common,S0.aomap,S0.lightmap,S0.emissivemap,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.gradientmap,S0.fog,S0.lights,{emissive:{value:new N8(0)}}]),vertexShader:Q8.meshtoon_vert,fragmentShader:Q8.meshtoon_frag},matcap:{uniforms:J9([S0.common,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.fog,{matcap:{value:null}}]),vertexShader:Q8.meshmatcap_vert,fragmentShader:Q8.meshmatcap_frag},points:{uniforms:J9([S0.points,S0.fog]),vertexShader:Q8.points_vert,fragmentShader:Q8.points_frag},dashed:{uniforms:J9([S0.common,S0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q8.linedashed_vert,fragmentShader:Q8.linedashed_frag},depth:{uniforms:J9([S0.common,S0.displacementmap]),vertexShader:Q8.depth_vert,fragmentShader:Q8.depth_frag},normal:{uniforms:J9([S0.common,S0.bumpmap,S0.normalmap,S0.displacementmap,{opacity:{value:1}}]),vertexShader:Q8.meshnormal_vert,fragmentShader:Q8.meshnormal_frag},sprite:{uniforms:J9([S0.sprite,S0.fog]),vertexShader:Q8.sprite_vert,fragmentShader:Q8.sprite_frag},background:{uniforms:{uvTransform:{value:new e0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q8.background_vert,fragmentShader:Q8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new e0}},vertexShader:Q8.backgroundCube_vert,fragmentShader:Q8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q8.cube_vert,fragmentShader:Q8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q8.equirect_vert,fragmentShader:Q8.equirect_frag},distanceRGBA:{uniforms:J9([S0.common,S0.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Q8.distanceRGBA_vert,fragmentShader:Q8.distanceRGBA_frag},shadow:{uniforms:J9([S0.lights,S0.fog,{color:{value:new N8(0)},opacity:{value:1}}]),vertexShader:Q8.shadow_vert,fragmentShader:Q8.shadow_frag}};b9.physical={uniforms:J9([b9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new e0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new e0},clearcoatNormalScale:{value:new V0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new e0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new e0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new e0},sheen:{value:0},sheenColor:{value:new N8(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new e0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new e0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new e0},transmissionSamplerSize:{value:new V0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new e0},attenuationDistance:{value:0},attenuationColor:{value:new N8(0)},specularColor:{value:new N8(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new e0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new e0},anisotropyVector:{value:new V0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new e0}}]),vertexShader:Q8.meshphysical_vert,fragmentShader:Q8.meshphysical_frag};var EQ={r:0,b:0,g:0},j6=new C9,Aq=new H8;function Tq(J,Q,$,Z,K,U,Y){let N=new N8(0),X=U===!0?0:1,q,E,W=null,O=0,H=null;function G(V){let z=V.isScene===!0?V.background:null;if(z&&z.isTexture)z=(V.backgroundBlurriness>0?$:Q).get(z);return z}function R(V){let z=!1,S=G(V);if(S===null)F(N,X);else if(S&&S.isColor)F(S,1),z=!0;let B=J.xr.getEnvironmentBlendMode();if(B==="additive")Z.buffers.color.setClear(0,0,0,1,Y);else if(B==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,Y);if(J.autoClear||z)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function D(V,z){let S=G(z);if(S&&(S.isCubeTexture||S.mapping===xJ)){if(E===void 0)E=new T(new c(1,1,1),new v9({name:"BackgroundCubeMaterial",uniforms:w6(b9.backgroundCube.uniforms),vertexShader:b9.backgroundCube.vertexShader,fragmentShader:b9.backgroundCube.fragmentShader,side:$9,depthTest:!1,depthWrite:!1,fog:!1})),E.geometry.deleteAttribute("normal"),E.geometry.deleteAttribute("uv"),E.onBeforeRender=function(B,C,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(E.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(E);if(j6.copy(z.backgroundRotation),j6.x*=-1,j6.y*=-1,j6.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1)j6.y*=-1,j6.z*=-1;if(E.material.uniforms.envMap.value=S,E.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,E.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,E.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,E.material.uniforms.backgroundRotation.value.setFromMatrix4(Aq.makeRotationFromEuler(j6)),E.material.toneMapped=W8.getTransfer(S.colorSpace)!==L8,W!==S||O!==S.version||H!==J.toneMapping)E.material.needsUpdate=!0,W=S,O=S.version,H=J.toneMapping;E.layers.enableAll(),V.unshift(E,E.geometry,E.material,0,0,null)}else if(S&&S.isTexture){if(q===void 0)q=new T(new D8(2,2),new v9({name:"BackgroundMaterial",uniforms:w6(b9.background.uniforms),vertexShader:b9.background.vertexShader,fragmentShader:b9.background.fragmentShader,side:N6,depthTest:!1,depthWrite:!1,fog:!1})),q.geometry.deleteAttribute("normal"),Object.defineProperty(q.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(q);if(q.material.uniforms.t2D.value=S,q.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,q.material.toneMapped=W8.getTransfer(S.colorSpace)!==L8,S.matrixAutoUpdate===!0)S.updateMatrix();if(q.material.uniforms.uvTransform.value.copy(S.matrix),W!==S||O!==S.version||H!==J.toneMapping)q.material.needsUpdate=!0,W=S,O=S.version,H=J.toneMapping;q.layers.enableAll(),V.unshift(q,q.geometry,q.material,0,0,null)}}function F(V,z){V.getRGB(EQ,m$(J)),Z.buffers.color.setClear(EQ.r,EQ.g,EQ.b,z,Y)}function M(){if(E!==void 0)E.geometry.dispose(),E.material.dispose();if(q!==void 0)q.geometry.dispose(),q.material.dispose()}return{getClearColor:function(){return N},setClearColor:function(V,z=1){N.set(V),X=z,F(N,X)},getClearAlpha:function(){return X},setClearAlpha:function(V){X=V,F(N,X)},render:R,addToRenderList:D,dispose:M}}function Sq(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=O(null),U=K,Y=!1;function N(_,A,y,f,p){let n=!1,d=W(f,y,A);if(U!==d)U=d,q(U.object);if(n=H(_,f,y,p),n)G(_,f,y,p);if(p!==null)Q.update(p,J.ELEMENT_ARRAY_BUFFER);if(n||Y){if(Y=!1,z(_,A,y,f),p!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(p).buffer)}}function X(){return J.createVertexArray()}function q(_){return J.bindVertexArray(_)}function E(_){return J.deleteVertexArray(_)}function W(_,A,y){let f=y.wireframe===!0,p=Z[_.id];if(p===void 0)p={},Z[_.id]=p;let n=p[A.id];if(n===void 0)n={},p[A.id]=n;let d=n[f];if(d===void 0)d=O(X()),n[f]=d;return d}function O(_){let A=[],y=[],f=[];for(let p=0;p<$;p++)A[p]=0,y[p]=0,f[p]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:y,attributeDivisors:f,object:_,attributes:{},index:null}}function H(_,A,y,f){let p=U.attributes,n=A.attributes,d=0,o=y.getAttributes();for(let l in o)if(o[l].location>=0){let Y0=p[l],F0=n[l];if(F0===void 0){if(l==="instanceMatrix"&&_.instanceMatrix)F0=_.instanceMatrix;if(l==="instanceColor"&&_.instanceColor)F0=_.instanceColor}if(Y0===void 0)return!0;if(Y0.attribute!==F0)return!0;if(F0&&Y0.data!==F0.data)return!0;d++}if(U.attributesNum!==d)return!0;if(U.index!==f)return!0;return!1}function G(_,A,y,f){let p={},n=A.attributes,d=0,o=y.getAttributes();for(let l in o)if(o[l].location>=0){let Y0=n[l];if(Y0===void 0){if(l==="instanceMatrix"&&_.instanceMatrix)Y0=_.instanceMatrix;if(l==="instanceColor"&&_.instanceColor)Y0=_.instanceColor}let F0={};if(F0.attribute=Y0,Y0&&Y0.data)F0.data=Y0.data;p[l]=F0,d++}U.attributes=p,U.attributesNum=d,U.index=f}function R(){let _=U.newAttributes;for(let A=0,y=_.length;A<y;A++)_[A]=0}function D(_){F(_,0)}function F(_,A){let{newAttributes:y,enabledAttributes:f,attributeDivisors:p}=U;if(y[_]=1,f[_]===0)J.enableVertexAttribArray(_),f[_]=1;if(p[_]!==A)J.vertexAttribDivisor(_,A),p[_]=A}function M(){let{newAttributes:_,enabledAttributes:A}=U;for(let y=0,f=A.length;y<f;y++)if(A[y]!==_[y])J.disableVertexAttribArray(y),A[y]=0}function V(_,A,y,f,p,n,d){if(d===!0)J.vertexAttribIPointer(_,A,y,p,n);else J.vertexAttribPointer(_,A,y,f,p,n)}function z(_,A,y,f){R();let p=f.attributes,n=y.getAttributes(),d=A.defaultAttributeValues;for(let o in n){let l=n[o];if(l.location>=0){let K0=p[o];if(K0===void 0){if(o==="instanceMatrix"&&_.instanceMatrix)K0=_.instanceMatrix;if(o==="instanceColor"&&_.instanceColor)K0=_.instanceColor}if(K0!==void 0){let{normalized:Y0,itemSize:F0}=K0,X0=Q.get(K0);if(X0===void 0)continue;let{buffer:u,type:E0,bytesPerElement:_0}=X0,W0=E0===J.INT||E0===J.UNSIGNED_INT||K0.gpuType===J$;if(K0.isInterleavedBufferAttribute){let U0=K0.data,R0=U0.stride,h0=K0.offset;if(U0.isInstancedInterleavedBuffer){for(let v0=0;v0<l.locationSize;v0++)F(l.location+v0,U0.meshPerAttribute);if(_.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=U0.meshPerAttribute*U0.count}else for(let v0=0;v0<l.locationSize;v0++)D(l.location+v0);J.bindBuffer(J.ARRAY_BUFFER,u);for(let v0=0;v0<l.locationSize;v0++)V(l.location+v0,F0/l.locationSize,E0,Y0,R0*_0,(h0+F0/l.locationSize*v0)*_0,W0)}else{if(K0.isInstancedBufferAttribute){for(let U0=0;U0<l.locationSize;U0++)F(l.location+U0,K0.meshPerAttribute);if(_.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=K0.meshPerAttribute*K0.count}else for(let U0=0;U0<l.locationSize;U0++)D(l.location+U0);J.bindBuffer(J.ARRAY_BUFFER,u);for(let U0=0;U0<l.locationSize;U0++)V(l.location+U0,F0/l.locationSize,E0,Y0,F0*_0,F0/l.locationSize*U0*_0,W0)}}else if(d!==void 0){let Y0=d[o];if(Y0!==void 0)switch(Y0.length){case 2:J.vertexAttrib2fv(l.location,Y0);break;case 3:J.vertexAttrib3fv(l.location,Y0);break;case 4:J.vertexAttrib4fv(l.location,Y0);break;default:J.vertexAttrib1fv(l.location,Y0)}}}}M()}function S(){v();for(let _ in Z){let A=Z[_];for(let y in A){let f=A[y];for(let p in f)E(f[p].object),delete f[p];delete A[y]}delete Z[_]}}function B(_){if(Z[_.id]===void 0)return;let A=Z[_.id];for(let y in A){let f=A[y];for(let p in f)E(f[p].object),delete f[p];delete A[y]}delete Z[_.id]}function C(_){for(let A in Z){let y=Z[A];if(y[_.id]===void 0)continue;let f=y[_.id];for(let p in f)E(f[p].object),delete f[p];delete y[_.id]}}function v(){if(k(),Y=!0,U===K)return;U=K,q(U.object)}function k(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:N,reset:v,resetDefaultState:k,dispose:S,releaseStatesOfGeometry:B,releaseStatesOfProgram:C,initAttributes:R,enableAttribute:D,disableUnusedAttributes:M}}function jq(J,Q,$){let Z;function K(q){Z=q}function U(q,E){J.drawArrays(Z,q,E),$.update(E,Z,1)}function Y(q,E,W){if(W===0)return;J.drawArraysInstanced(Z,q,E,W),$.update(E,Z,W)}function N(q,E,W){if(W===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,q,0,E,0,W);let H=0;for(let G=0;G<W;G++)H+=E[G];$.update(H,Z,1)}function X(q,E,W,O){if(W===0)return;let H=Q.get("WEBGL_multi_draw");if(H===null)for(let G=0;G<q.length;G++)Y(q[G],E[G],O[G]);else{H.multiDrawArraysInstancedWEBGL(Z,q,0,E,0,O,0,W);let G=0;for(let R=0;R<W;R++)G+=E[R]*O[R];$.update(G,Z,1)}}this.setMode=K,this.render=U,this.renderInstances=Y,this.renderMultiDraw=N,this.renderMultiDrawInstances=X}function yq(J,Q,$,Z){let K;function U(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let C=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function Y(C){if(C!==y9&&Z.convert(C)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function N(C){let v=C===dJ&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(C!==q6&&Z.convert(C)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==X6&&!v)return!1;return!0}function X(C){if(C==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";C="mediump"}if(C==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let q=$.precision!==void 0?$.precision:"highp",E=X(q);if(E!==q)console.warn("THREE.WebGLRenderer:",q,"not supported, using",E,"instead."),q=E;let W=$.logarithmicDepthBuffer===!0,O=$.reverseDepthBuffer===!0&&Q.has("EXT_clip_control"),H=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),G=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_TEXTURE_SIZE),D=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),F=J.getParameter(J.MAX_VERTEX_ATTRIBS),M=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),V=J.getParameter(J.MAX_VARYING_VECTORS),z=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),S=G>0,B=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:U,getMaxPrecision:X,textureFormatReadable:Y,textureTypeReadable:N,precision:q,logarithmicDepthBuffer:W,reverseDepthBuffer:O,maxTextures:H,maxVertexTextures:G,maxTextureSize:R,maxCubemapSize:D,maxAttributes:F,maxVertexUniforms:M,maxVaryings:V,maxFragmentUniforms:z,vertexTextures:S,maxSamples:B}}function vq(J){let Q=this,$=null,Z=0,K=!1,U=!1,Y=new B9,N=new e0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(W,O){let H=W.length!==0||O||Z!==0||K;return K=O,Z=W.length,H},this.beginShadows=function(){U=!0,E(null)},this.endShadows=function(){U=!1},this.setGlobalState=function(W,O){$=E(W,O,0)},this.setState=function(W,O,H){let{clippingPlanes:G,clipIntersection:R,clipShadows:D}=W,F=J.get(W);if(!K||G===null||G.length===0||U&&!D)if(U)E(null);else q();else{let M=U?0:Z,V=M*4,z=F.clippingState||null;X.value=z,z=E(G,O,V,H);for(let S=0;S!==V;++S)z[S]=$[S];F.clippingState=z,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=M}};function q(){if(X.value!==$)X.value=$,X.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function E(W,O,H,G){let R=W!==null?W.length:0,D=null;if(R!==0){if(D=X.value,G!==!0||D===null){let F=H+R*4,M=O.matrixWorldInverse;if(N.getNormalMatrix(M),D===null||D.length<F)D=new Float32Array(F);for(let V=0,z=H;V!==R;++V,z+=4)Y.copy(W[V]).applyMatrix4(M,N),Y.normal.toArray(D,z),D[z+3]=Y.constant}X.value=D,X.needsUpdate=!0}return Q.numPlanes=R,Q.numIntersection=0,D}}function fq(J){let Q=new WeakMap;function $(Y,N){if(N===b7)Y.mapping=UJ;else if(N===x7)Y.mapping=z6;return Y}function Z(Y){if(Y&&Y.isTexture){let N=Y.mapping;if(N===b7||N===x7)if(Q.has(Y)){let X=Q.get(Y).texture;return $(X,Y.mapping)}else{let X=Y.image;if(X&&X.height>0){let q=new u$(X.height);return q.fromEquirectangularTexture(J,Y),Q.set(Y,q),Y.addEventListener("dispose",K),$(q.texture,Y.mapping)}else return null}}return Y}function K(Y){let N=Y.target;N.removeEventListener("dispose",K);let X=Q.get(N);if(X!==void 0)Q.delete(N),X.dispose()}function U(){Q=new WeakMap}return{get:Z,dispose:U}}var GJ=4,OU=[0.125,0.215,0.35,0.446,0.526,0.582],f6=20,EZ=new qQ,HU=new N8,WZ=null,OZ=0,HZ=0,DZ=!1,v6=(1+Math.sqrt(5))/2,RJ=1/v6,DU=[new P(-v6,RJ,0),new P(v6,RJ,0),new P(-RJ,0,v6),new P(RJ,0,v6),new P(0,v6,-RJ),new P(0,v6,RJ),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class J7{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,$=0.1,Z=100){WZ=this._renderer.getRenderTarget(),OZ=this._renderer.getActiveCubeFace(),HZ=this._renderer.getActiveMipmapLevel(),DZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let K=this._allocateTargets();if(K.depthBuffer=!0,this._sceneToCubeUV(J,$,Z,K),Q>0)this._blur(K,0,0,Q);return this._applyPMREM(K),this._cleanup(K),K}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=GU(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=RU(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(WZ,OZ,HZ),this._renderer.xr.enabled=DZ,J.scissorTest=!1,WQ(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===UJ||J.mapping===z6)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);WZ=this._renderer.getRenderTarget(),OZ=this._renderer.getActiveCubeFace(),HZ=this._renderer.getActiveMipmapLevel(),DZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:_6,minFilter:_6,generateMipmaps:!1,type:dJ,format:y9,colorSpace:lJ,depthBuffer:!1},Z=FU(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=FU(J,Q,$);let{_lodMax:K}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bq(K)),this._blurMaterial=xq(K,J,Q)}return Z}_compileMaterial(J){let Q=new T(this._lodPlanes[0],J);this._renderer.compile(Q,EZ)}_sceneToCubeUV(J,Q,$,Z){let Y=new s8(90,1,Q,$),N=[1,-1,1,1,1,1],X=[1,1,1,-1,-1,-1],q=this._renderer,E=q.autoClear,W=q.toneMapping;q.getClearColor(HU),q.toneMapping=s9,q.autoClear=!1;let O=new E6({name:"PMREM.Background",side:$9,depthWrite:!1,depthTest:!1}),H=new T(new c,O),G=!1,R=J.background;if(R){if(R.isColor)O.color.copy(R),J.background=null,G=!0}else O.color.copy(HU),G=!0;for(let D=0;D<6;D++){let F=D%3;if(F===0)Y.up.set(0,N[D],0),Y.lookAt(X[D],0,0);else if(F===1)Y.up.set(0,0,N[D]),Y.lookAt(0,X[D],0);else Y.up.set(0,N[D],0),Y.lookAt(0,0,X[D]);let M=this._cubeSize;if(WQ(Z,F*M,D>2?M:0,M,M),q.setRenderTarget(Z),G)q.render(H,Y);q.render(J,Y)}H.geometry.dispose(),H.material.dispose(),q.toneMapping=W,q.autoClear=E,J.background=R}_textureToCubeUV(J,Q){let $=this._renderer,Z=J.mapping===UJ||J.mapping===z6;if(Z){if(this._cubemapMaterial===null)this._cubemapMaterial=GU();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=RU();let K=Z?this._cubemapMaterial:this._equirectMaterial,U=new T(this._lodPlanes[0],K),Y=K.uniforms;Y.envMap.value=J;let N=this._cubeSize;WQ(Q,0,0,3*N,2*N),$.setRenderTarget(Q),$.render(U,EZ)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let Z=this._lodPlanes.length;for(let K=1;K<Z;K++){let U=Math.sqrt(this._sigmas[K]*this._sigmas[K]-this._sigmas[K-1]*this._sigmas[K-1]),Y=DU[(Z-K-1)%DU.length];this._blur(J,K-1,K,U,Y)}Q.autoClear=$}_blur(J,Q,$,Z,K){let U=this._pingPongRenderTarget;this._halfBlur(J,U,Q,$,Z,"latitudinal",K),this._halfBlur(U,J,$,$,Z,"longitudinal",K)}_halfBlur(J,Q,$,Z,K,U,Y){let N=this._renderer,X=this._blurMaterial;if(U!=="latitudinal"&&U!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let q=3,E=new T(this._lodPlanes[Z],X),W=X.uniforms,O=this._sizeLods[$]-1,H=isFinite(K)?Math.PI/(2*O):2*Math.PI/(2*f6-1),G=K/H,R=isFinite(K)?1+Math.floor(q*G):f6;if(R>f6)console.warn(`sigmaRadians, ${K}, is too large and will clip, as it requested ${R} samples when the maximum is set to ${f6}`);let D=[],F=0;for(let B=0;B<f6;++B){let C=B/G,v=Math.exp(-C*C/2);if(D.push(v),B===0)F+=v;else if(B<R)F+=2*v}for(let B=0;B<D.length;B++)D[B]=D[B]/F;if(W.envMap.value=J.texture,W.samples.value=R,W.weights.value=D,W.latitudinal.value=U==="latitudinal",Y)W.poleAxis.value=Y;let{_lodMax:M}=this;W.dTheta.value=H,W.mipInt.value=M-$;let V=this._sizeLods[Z],z=3*V*(Z>M-GJ?Z-M+GJ:0),S=4*(this._cubeSize-V);WQ(Q,z,S,3*V,2*V),N.setRenderTarget(Q),N.render(E,EZ)}}function bq(J){let Q=[],$=[],Z=[],K=J,U=J-GJ+1+OU.length;for(let Y=0;Y<U;Y++){let N=Math.pow(2,K);$.push(N);let X=1/N;if(Y>J-GJ)X=OU[Y-J+GJ-1];else if(Y===0)X=0;Z.push(X);let q=1/(N-2),E=-q,W=1+q,O=[E,E,W,E,W,W,E,E,W,W,E,W],H=6,G=6,R=3,D=2,F=1,M=new Float32Array(R*G*H),V=new Float32Array(D*G*H),z=new Float32Array(F*G*H);for(let B=0;B<H;B++){let C=B%3*2/3-1,v=B>2?0:-1,k=[C,v,0,C+0.6666666666666666,v,0,C+0.6666666666666666,v+1,0,C,v,0,C+0.6666666666666666,v+1,0,C,v+1,0];M.set(k,R*G*B),V.set(O,D*G*B);let _=[B,B,B,B,B,B];z.set(_,F*G*B)}let S=new g8;if(S.setAttribute("position",new N9(M,R)),S.setAttribute("uv",new N9(V,D)),S.setAttribute("faceIndex",new N9(z,F)),Q.push(S),K>GJ)K--}return{lodPlanes:Q,sizeLods:$,sigmas:Z}}function FU(J,Q,$){let Z=new o9(J,Q,$);return Z.texture.mapping=xJ,Z.texture.name="PMREM.cubeUv",Z.scissorTest=!0,Z}function WQ(J,Q,$,Z,K){J.viewport.set(Q,$,Z,K),J.scissor.set(Q,$,Z,K)}function xq(J,Q,$){let Z=new Float32Array(f6),K=new P(0,1,0);return new v9({name:"SphericalGaussianBlur",defines:{n:f6,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Z},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:K}},vertexShader:GZ(),fragmentShader:`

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
		`,blending:j9,depthTest:!1,depthWrite:!1})}function RU(){return new v9({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:GZ(),fragmentShader:`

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
		`,blending:j9,depthTest:!1,depthWrite:!1})}function GU(){return new v9({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:GZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:j9,depthTest:!1,depthWrite:!1})}function GZ(){return`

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
	`}function hq(J){let Q=new WeakMap,$=null;function Z(N){if(N&&N.isTexture){let X=N.mapping,q=X===b7||X===x7,E=X===UJ||X===z6;if(q||E){let W=Q.get(N),O=W!==void 0?W.texture.pmremVersion:0;if(N.isRenderTargetTexture&&N.pmremVersion!==O){if($===null)$=new J7(J);return W=q?$.fromEquirectangular(N,W):$.fromCubemap(N,W),W.texture.pmremVersion=N.pmremVersion,Q.set(N,W),W.texture}else if(W!==void 0)return W.texture;else{let H=N.image;if(q&&H&&H.height>0||E&&H&&K(H)){if($===null)$=new J7(J);return W=q?$.fromEquirectangular(N):$.fromCubemap(N),W.texture.pmremVersion=N.pmremVersion,Q.set(N,W),N.addEventListener("dispose",U),W.texture}else return null}}}return N}function K(N){let X=0,q=6;for(let E=0;E<q;E++)if(N[E]!==void 0)X++;return X===q}function U(N){let X=N.target;X.removeEventListener("dispose",U);let q=Q.get(X);if(q!==void 0)Q.delete(X),q.dispose()}function Y(){if(Q=new WeakMap,$!==null)$.dispose(),$=null}return{get:Z,dispose:Y}}function gq(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K;switch(Z){case"WEBGL_depth_texture":K=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":K=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":K=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":K=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:K=J.getExtension(Z)}return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)B6("THREE.WebGLRenderer: "+Z+" extension not supported.");return K}}}function pq(J,Q,$,Z){let K={},U=new WeakMap;function Y(W){let O=W.target;if(O.index!==null)Q.remove(O.index);for(let G in O.attributes)Q.remove(O.attributes[G]);O.removeEventListener("dispose",Y),delete K[O.id];let H=U.get(O);if(H)Q.remove(H),U.delete(O);if(Z.releaseStatesOfGeometry(O),O.isInstancedBufferGeometry===!0)delete O._maxInstanceCount;$.memory.geometries--}function N(W,O){if(K[O.id]===!0)return O;return O.addEventListener("dispose",Y),K[O.id]=!0,$.memory.geometries++,O}function X(W){let O=W.attributes;for(let H in O)Q.update(O[H],J.ARRAY_BUFFER)}function q(W){let O=[],H=W.index,G=W.attributes.position,R=0;if(H!==null){let M=H.array;R=H.version;for(let V=0,z=M.length;V<z;V+=3){let S=M[V+0],B=M[V+1],C=M[V+2];O.push(S,B,B,C,C,S)}}else if(G!==void 0){let M=G.array;R=G.version;for(let V=0,z=M.length/3-1;V<z;V+=3){let S=V+0,B=V+1,C=V+2;O.push(S,B,B,C,C,S)}}else return;let D=new((x$(O))?o7:i7)(O,1);D.version=R;let F=U.get(W);if(F)Q.remove(F);U.set(W,D)}function E(W){let O=U.get(W);if(O){let H=W.index;if(H!==null){if(O.version<H.version)q(W)}}else q(W);return U.get(W)}return{get:N,update:X,getWireframeAttribute:E}}function mq(J,Q,$){let Z;function K(O){Z=O}let U,Y;function N(O){U=O.type,Y=O.bytesPerElement}function X(O,H){J.drawElements(Z,H,U,O*Y),$.update(H,Z,1)}function q(O,H,G){if(G===0)return;J.drawElementsInstanced(Z,H,U,O*Y,G),$.update(H,Z,G)}function E(O,H,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,H,0,U,O,0,G);let D=0;for(let F=0;F<G;F++)D+=H[F];$.update(D,Z,1)}function W(O,H,G,R){if(G===0)return;let D=Q.get("WEBGL_multi_draw");if(D===null)for(let F=0;F<O.length;F++)q(O[F]/Y,H[F],R[F]);else{D.multiDrawElementsInstancedWEBGL(Z,H,0,U,O,0,R,0,G);let F=0;for(let M=0;M<G;M++)F+=H[M]*R[M];$.update(F,Z,1)}}this.setMode=K,this.setIndex=N,this.render=X,this.renderInstances=q,this.renderMultiDraw=E,this.renderMultiDrawInstances=W}function dq(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(U,Y,N){switch($.calls++,Y){case J.TRIANGLES:$.triangles+=N*(U/3);break;case J.LINES:$.lines+=N*(U/2);break;case J.LINE_STRIP:$.lines+=N*(U-1);break;case J.LINE_LOOP:$.lines+=N*U;break;case J.POINTS:$.points+=N*U;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",Y);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function uq(J,Q,$){let Z=new WeakMap,K=new R8;function U(Y,N,X){let q=Y.morphTargetInfluences,E=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,W=E!==void 0?E.length:0,O=Z.get(N);if(O===void 0||O.count!==W){let k=function(){C.dispose(),Z.delete(N),N.removeEventListener("dispose",k)};if(O!==void 0)O.texture.dispose();let H=N.morphAttributes.position!==void 0,G=N.morphAttributes.normal!==void 0,R=N.morphAttributes.color!==void 0,D=N.morphAttributes.position||[],F=N.morphAttributes.normal||[],M=N.morphAttributes.color||[],V=0;if(H===!0)V=1;if(G===!0)V=2;if(R===!0)V=3;let z=N.attributes.position.count*V,S=1;if(z>Q.maxTextureSize)S=Math.ceil(z/Q.maxTextureSize),z=Q.maxTextureSize;let B=new Float32Array(z*S*4*W),C=new n7(B,z,S,W);C.type=X6,C.needsUpdate=!0;let v=V*4;for(let _=0;_<W;_++){let A=D[_],y=F[_],f=M[_],p=z*S*4*_;for(let n=0;n<A.count;n++){let d=n*v;if(H===!0)K.fromBufferAttribute(A,n),B[p+d+0]=K.x,B[p+d+1]=K.y,B[p+d+2]=K.z,B[p+d+3]=0;if(G===!0)K.fromBufferAttribute(y,n),B[p+d+4]=K.x,B[p+d+5]=K.y,B[p+d+6]=K.z,B[p+d+7]=0;if(R===!0)K.fromBufferAttribute(f,n),B[p+d+8]=K.x,B[p+d+9]=K.y,B[p+d+10]=K.z,B[p+d+11]=f.itemSize===4?K.w:1}}O={count:W,texture:C,size:new V0(z,S)},Z.set(N,O),N.addEventListener("dispose",k)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",Y.morphTexture,$);else{let H=0;for(let R=0;R<q.length;R++)H+=q[R];let G=N.morphTargetsRelative?1:1-H;X.getUniforms().setValue(J,"morphTargetBaseInfluence",G),X.getUniforms().setValue(J,"morphTargetInfluences",q)}X.getUniforms().setValue(J,"morphTargetsTexture",O.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",O.size)}return{update:U}}function lq(J,Q,$,Z){let K=new WeakMap;function U(X){let q=Z.render.frame,E=X.geometry,W=Q.get(X,E);if(K.get(W)!==q)Q.update(W),K.set(W,q);if(X.isInstancedMesh){if(X.hasEventListener("dispose",N)===!1)X.addEventListener("dispose",N);if(K.get(X)!==q){if($.update(X.instanceMatrix,J.ARRAY_BUFFER),X.instanceColor!==null)$.update(X.instanceColor,J.ARRAY_BUFFER);K.set(X,q)}}if(X.isSkinnedMesh){let O=X.skeleton;if(K.get(O)!==q)O.update(),K.set(O,q)}return W}function Y(){K=new WeakMap}function N(X){let q=X.target;if(q.removeEventListener("dispose",N),$.remove(q.instanceMatrix),q.instanceColor!==null)$.remove(q.instanceColor)}return{update:U,dispose:Y}}var bU=new e8,VU=new e7(1,1),xU=new n7,hU=new p$,gU=new r7,kU=[],MU=[],zU=new Float32Array(16),_U=new Float32Array(9),IU=new Float32Array(4);function VJ(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,U=kU[K];if(U===void 0)U=new Float32Array(K),kU[K]=U;if(Q!==0){Z.toArray(U,0);for(let Y=1,N=0;Y!==Q;++Y)N+=$,J[Y].toArray(U,N)}return U}function p8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function m8(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function DQ(J,Q){let $=MU[Q];if($===void 0)$=new Int32Array(Q),MU[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function cq(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function nq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(p8($,Q))return;J.uniform2fv(this.addr,Q),m8($,Q)}}function sq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(p8($,Q))return;J.uniform3fv(this.addr,Q),m8($,Q)}}function iq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(p8($,Q))return;J.uniform4fv(this.addr,Q),m8($,Q)}}function oq(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(p8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),m8($,Q)}else{if(p8($,Z))return;IU.set(Z),J.uniformMatrix2fv(this.addr,!1,IU),m8($,Z)}}function aq(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(p8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),m8($,Q)}else{if(p8($,Z))return;_U.set(Z),J.uniformMatrix3fv(this.addr,!1,_U),m8($,Z)}}function rq(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(p8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),m8($,Q)}else{if(p8($,Z))return;zU.set(Z),J.uniformMatrix4fv(this.addr,!1,zU),m8($,Z)}}function tq(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function eq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(p8($,Q))return;J.uniform2iv(this.addr,Q),m8($,Q)}}function JX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(p8($,Q))return;J.uniform3iv(this.addr,Q),m8($,Q)}}function QX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(p8($,Q))return;J.uniform4iv(this.addr,Q),m8($,Q)}}function $X(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function ZX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(p8($,Q))return;J.uniform2uiv(this.addr,Q),m8($,Q)}}function KX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(p8($,Q))return;J.uniform3uiv(this.addr,Q),m8($,Q)}}function UX(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(p8($,Q))return;J.uniform4uiv(this.addr,Q),m8($,Q)}}function YX(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let U;if(this.type===J.SAMPLER_2D_SHADOW)VU.compareFunction=y$,U=VU;else U=bU;$.setTexture2D(Q||U,K)}function NX(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||hU,K)}function qX(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTextureCube(Q||gU,K)}function XX(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||xU,K)}function EX(J){switch(J){case 5126:return cq;case 35664:return nq;case 35665:return sq;case 35666:return iq;case 35674:return oq;case 35675:return aq;case 35676:return rq;case 5124:case 35670:return tq;case 35667:case 35671:return eq;case 35668:case 35672:return JX;case 35669:case 35673:return QX;case 5125:return $X;case 36294:return ZX;case 36295:return KX;case 36296:return UX;case 35678:case 36198:case 36298:case 36306:case 35682:return YX;case 35679:case 36299:case 36307:return NX;case 35680:case 36300:case 36308:case 36293:return qX;case 36289:case 36303:case 36311:case 36292:return XX}}function WX(J,Q){J.uniform1fv(this.addr,Q)}function OX(J,Q){let $=VJ(Q,this.size,2);J.uniform2fv(this.addr,$)}function HX(J,Q){let $=VJ(Q,this.size,3);J.uniform3fv(this.addr,$)}function DX(J,Q){let $=VJ(Q,this.size,4);J.uniform4fv(this.addr,$)}function FX(J,Q){let $=VJ(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function RX(J,Q){let $=VJ(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function GX(J,Q){let $=VJ(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function VX(J,Q){J.uniform1iv(this.addr,Q)}function kX(J,Q){J.uniform2iv(this.addr,Q)}function MX(J,Q){J.uniform3iv(this.addr,Q)}function zX(J,Q){J.uniform4iv(this.addr,Q)}function _X(J,Q){J.uniform1uiv(this.addr,Q)}function IX(J,Q){J.uniform2uiv(this.addr,Q)}function LX(J,Q){J.uniform3uiv(this.addr,Q)}function BX(J,Q){J.uniform4uiv(this.addr,Q)}function CX(J,Q,$){let Z=this.cache,K=Q.length,U=DQ($,K);if(!p8(Z,U))J.uniform1iv(this.addr,U),m8(Z,U);for(let Y=0;Y!==K;++Y)$.setTexture2D(Q[Y]||bU,U[Y])}function PX(J,Q,$){let Z=this.cache,K=Q.length,U=DQ($,K);if(!p8(Z,U))J.uniform1iv(this.addr,U),m8(Z,U);for(let Y=0;Y!==K;++Y)$.setTexture3D(Q[Y]||hU,U[Y])}function wX(J,Q,$){let Z=this.cache,K=Q.length,U=DQ($,K);if(!p8(Z,U))J.uniform1iv(this.addr,U),m8(Z,U);for(let Y=0;Y!==K;++Y)$.setTextureCube(Q[Y]||gU,U[Y])}function AX(J,Q,$){let Z=this.cache,K=Q.length,U=DQ($,K);if(!p8(Z,U))J.uniform1iv(this.addr,U),m8(Z,U);for(let Y=0;Y!==K;++Y)$.setTexture2DArray(Q[Y]||xU,U[Y])}function TX(J){switch(J){case 5126:return WX;case 35664:return OX;case 35665:return HX;case 35666:return DX;case 35674:return FX;case 35675:return RX;case 35676:return GX;case 5124:case 35670:return VX;case 35667:case 35671:return kX;case 35668:case 35672:return MX;case 35669:case 35673:return zX;case 5125:return _X;case 36294:return IX;case 36295:return LX;case 36296:return BX;case 35678:case 36198:case 36298:case 36306:case 35682:return CX;case 35679:case 36299:case 36307:return PX;case 35680:case 36300:case 36308:case 36293:return wX;case 36289:case 36303:case 36311:case 36292:return AX}}class pU{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=EX(Q.type)}}class mU{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=TX(Q.type)}}class dU{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,U=Z.length;K!==U;++K){let Y=Z[K];Y.setValue(J,Q[Y.id],$)}}}var FZ=/(\w+)(\])?(\[|\.)?/g;function LU(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function SX(J,Q,$){let Z=J.name,K=Z.length;FZ.lastIndex=0;while(!0){let U=FZ.exec(Z),Y=FZ.lastIndex,N=U[1],X=U[2]==="]",q=U[3];if(X)N=N|0;if(q===void 0||q==="["&&Y+2===K){LU($,q===void 0?new pU(N,J,Q):new mU(N,J,Q));break}else{let W=$.map[N];if(W===void 0)W=new dU(N),LU($,W);$=W}}}class eJ{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let Z=0;Z<$;++Z){let K=J.getActiveUniform(Q,Z),U=J.getUniformLocation(Q,K.name);SX(K,U,this)}}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,U=Q.length;K!==U;++K){let Y=Q[K],N=$[Y.id];if(N.needsUpdate!==!1)Y.setValue(J,N.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let U=J[Z];if(U.id in Q)$.push(U)}return $}}function BU(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var jX=37297,yX=0;function vX(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),U=Math.min(Q+6,$.length);for(let Y=K;Y<U;Y++){let N=Y+1;Z.push(`${N===Q?">":" "} ${N}: ${$[Y]}`)}return Z.join(`
`)}var CU=new e0;function fX(J){W8._getMatrix(CU,W8.workingColorSpace,J);let Q=`mat3( ${CU.elements.map(($)=>$.toFixed(4))} )`;switch(W8.getTransfer(J)){case j$:return[Q,"LinearTransferOETF"];case L8:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function PU(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),K=J.getShaderInfoLog(Q).trim();if(Z&&K==="")return"";let U=/ERROR: 0:(\d+)/.exec(K);if(U){let Y=parseInt(U[1]);return $.toUpperCase()+`

`+K+`

`+vX(J.getShaderSource(Q),Y)}else return K}function bX(J,Q){let $=fX(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}function xX(J,Q){let $;switch(Q){case IK:$="Linear";break;case LK:$="Reinhard";break;case BK:$="Cineon";break;case f7:$="ACESFilmic";break;case PK:$="AgX";break;case wK:$="Neutral";break;case CK:$="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),$="Linear"}return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var OQ=new P;function hX(){W8.getLuminanceCoefficients(OQ);let J=OQ.x.toFixed(4),Q=OQ.y.toFixed(4),$=OQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function gX(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tJ).join(`
`)}function pX(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function mX(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let U=J.getActiveAttrib(Q,K),Y=U.name,N=1;if(U.type===J.FLOAT_MAT2)N=2;if(U.type===J.FLOAT_MAT3)N=3;if(U.type===J.FLOAT_MAT4)N=4;$[Y]={type:U.type,location:J.getAttribLocation(Q,Y),locationSize:N}}return $}function tJ(J){return J!==""}function wU(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function AU(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var dX=/^[ \t]*#include +<([\w\d./]+)>/gm;function RZ(J){return J.replace(dX,lX)}var uX=new Map;function lX(J,Q){let $=Q8[Q];if($===void 0){let Z=uX.get(Q);if(Z!==void 0)$=Q8[Z],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,Z);else throw new Error("Can not resolve #include <"+Q+">")}return RZ($)}var cX=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function TU(J){return J.replace(cX,nX)}function nX(J,Q,$,Z){let K="";for(let U=parseInt(Q);U<parseInt($);U++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+U+" ]").replace(/UNROLLED_LOOP_INDEX/g,U);return K}function SU(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function sX(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===aQ)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===P7)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===S9)Q="SHADOWMAP_TYPE_VSM";return Q}function iX(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case UJ:case z6:Q="ENVMAP_TYPE_CUBE";break;case xJ:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function oX(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case z6:Q="ENVMAP_MODE_REFRACTION";break}return Q}function aX(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case MK:Q="ENVMAP_BLENDING_MULTIPLY";break;case zK:Q="ENVMAP_BLENDING_MIX";break;case _K:Q="ENVMAP_BLENDING_ADD";break}return Q}function rX(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,Z=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:Z,maxMip:$}}function tX(J,Q,$,Z){let K=J.getContext(),U=$.defines,Y=$.vertexShader,N=$.fragmentShader,X=sX($),q=iX($),E=oX($),W=aX($),O=rX($),H=gX($),G=pX(U),R=K.createProgram(),D,F,M=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(D=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G].filter(tJ).join(`
`),D.length>0)D+=`
`;if(F=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G].filter(tJ).join(`
`),F.length>0)F+=`
`}else D=[SU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+E:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(tJ).join(`
`),F=[SU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,G,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+q:"",$.envMap?"#define "+E:"",$.envMap?"#define "+W:"",O?"#define CUBEUV_TEXEL_WIDTH "+O.texelWidth:"",O?"#define CUBEUV_TEXEL_HEIGHT "+O.texelHeight:"",O?"#define CUBEUV_MAX_MIP "+O.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor||$.batchingColor?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",$.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==s9?"#define TONE_MAPPING":"",$.toneMapping!==s9?Q8.tonemapping_pars_fragment:"",$.toneMapping!==s9?xX("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",Q8.colorspace_pars_fragment,bX("linearToOutputTexel",$.outputColorSpace),hX(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(tJ).join(`
`);if(Y=RZ(Y),Y=wU(Y,$),Y=AU(Y,$),N=RZ(N),N=wU(N,$),N=AU(N,$),Y=TU(Y),N=TU(N),$.isRawShaderMaterial!==!0)M=`#version 300 es
`,D=[H,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,F=["#define varying in",$.glslVersion===v$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===v$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let V=M+D+Y,z=M+F+N,S=BU(K,K.VERTEX_SHADER,V),B=BU(K,K.FRAGMENT_SHADER,z);if(K.attachShader(R,S),K.attachShader(R,B),$.index0AttributeName!==void 0)K.bindAttribLocation(R,0,$.index0AttributeName);else if($.morphTargets===!0)K.bindAttribLocation(R,0,"position");K.linkProgram(R);function C(A){if(J.debug.checkShaderErrors){let y=K.getProgramInfoLog(R).trim(),f=K.getShaderInfoLog(S).trim(),p=K.getShaderInfoLog(B).trim(),n=!0,d=!0;if(K.getProgramParameter(R,K.LINK_STATUS)===!1)if(n=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,R,S,B);else{let o=PU(K,S,"vertex"),l=PU(K,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(R,K.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+y+`
`+o+`
`+l)}else if(y!=="")console.warn("THREE.WebGLProgram: Program Info Log:",y);else if(f===""||p==="")d=!1;if(d)A.diagnostics={runnable:n,programLog:y,vertexShader:{log:f,prefix:D},fragmentShader:{log:p,prefix:F}}}K.deleteShader(S),K.deleteShader(B),v=new eJ(K,R),k=mX(K,R)}let v;this.getUniforms=function(){if(v===void 0)C(this);return v};let k;this.getAttributes=function(){if(k===void 0)C(this);return k};let _=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(_===!1)_=K.getProgramParameter(R,jX);return _},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(R),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=yX++,this.cacheKey=Q,this.usedTimes=1,this.program=R,this.vertexShader=S,this.fragmentShader=B,this}var eX=0;class uU{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:$}=J,Z=this._getShaderStage(Q),K=this._getShaderStage($),U=this._getShaderCacheForMaterial(J);if(U.has(Z)===!1)U.add(Z),Z.usedTimes++;if(U.has(K)===!1)U.add(K),K.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new lU(J),Q.set(J,$);return $}}class lU{constructor(J){this.id=eX++,this.code=J,this.usedTimes=0}}function JE(J,Q,$,Z,K,U,Y){let N=new s7,X=new uU,q=new Set,E=[],W=K.logarithmicDepthBuffer,O=K.vertexTextures,H=K.precision,G={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(k){if(q.add(k),k===0)return"uv";return`uv${k}`}function D(k,_,A,y,f){let p=y.fog,n=f.geometry,d=k.isMeshStandardMaterial?y.environment:null,o=(k.isMeshStandardMaterial?$:Q).get(k.envMap||d),l=!!o&&o.mapping===xJ?o.image.height:null,K0=G[k.type];if(k.precision!==null){if(H=K.getMaxPrecision(k.precision),H!==k.precision)console.warn("THREE.WebGLProgram.getParameters:",k.precision,"not supported, using",H,"instead.")}let Y0=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,F0=Y0!==void 0?Y0.length:0,X0=0;if(n.morphAttributes.position!==void 0)X0=1;if(n.morphAttributes.normal!==void 0)X0=2;if(n.morphAttributes.color!==void 0)X0=3;let u,E0,_0,W0;if(K0){let K8=b9[K0];u=K8.vertexShader,E0=K8.fragmentShader}else u=k.vertexShader,E0=k.fragmentShader,X.update(k),_0=X.getVertexShaderID(k),W0=X.getFragmentShaderID(k);let U0=J.getRenderTarget(),R0=J.state.buffers.depth.getReversed(),h0=f.isInstancedMesh===!0,v0=f.isBatchedMesh===!0,a=!!k.map,q0=!!k.matcap,w=!!o,z0=!!k.aoMap,t=!!k.lightMap,$0=!!k.bumpMap,Q0=!!k.normalMap,g0=!!k.displacementMap,k0=!!k.emissiveMap,P0=!!k.metalnessMap,j=!!k.roughnessMap,I=k.anisotropy>0,g=k.clearcoat>0,Z0=k.dispersion>0,N0=k.iridescence>0,r=k.sheen>0,y0=k.transmission>0,M0=I&&!!k.anisotropyMap,T0=g&&!!k.clearcoatMap,u0=g&&!!k.clearcoatNormalMap,D0=g&&!!k.clearcoatRoughnessMap,w0=N0&&!!k.iridescenceMap,t0=N0&&!!k.iridescenceThicknessMap,c0=r&&!!k.sheenColorMap,I0=r&&!!k.sheenRoughnessMap,o0=!!k.specularMap,r0=!!k.specularColorMap,O8=!!k.specularIntensityMap,b=y0&&!!k.transmissionMap,O0=y0&&!!k.thicknessMap,e=!!k.gradientMap,J0=!!k.alphaMap,L0=k.alphaTest>0,B0=!!k.alphaHash,a0=!!k.extensions,V8=s9;if(k.toneMapped){if(U0===null||U0.isXRRenderTarget===!0)V8=J.toneMapping}let P8={shaderID:K0,shaderType:k.type,shaderName:k.name,vertexShader:u,fragmentShader:E0,defines:k.defines,customVertexShaderID:_0,customFragmentShaderID:W0,isRawShaderMaterial:k.isRawShaderMaterial===!0,glslVersion:k.glslVersion,precision:H,batching:v0,batchingColor:v0&&f._colorsTexture!==null,instancing:h0,instancingColor:h0&&f.instanceColor!==null,instancingMorph:h0&&f.morphTexture!==null,supportsVertexTextures:O,outputColorSpace:U0===null?J.outputColorSpace:U0.isXRRenderTarget===!0?U0.texture.colorSpace:lJ,alphaToCoverage:!!k.alphaToCoverage,map:a,matcap:q0,envMap:w,envMapMode:w&&o.mapping,envMapCubeUVHeight:l,aoMap:z0,lightMap:t,bumpMap:$0,normalMap:Q0,displacementMap:O&&g0,emissiveMap:k0,normalMapObjectSpace:Q0&&k.normalMapType===uK,normalMapTangentSpace:Q0&&k.normalMapType===dK,metalnessMap:P0,roughnessMap:j,anisotropy:I,anisotropyMap:M0,clearcoat:g,clearcoatMap:T0,clearcoatNormalMap:u0,clearcoatRoughnessMap:D0,dispersion:Z0,iridescence:N0,iridescenceMap:w0,iridescenceThicknessMap:t0,sheen:r,sheenColorMap:c0,sheenRoughnessMap:I0,specularMap:o0,specularColorMap:r0,specularIntensityMap:O8,transmission:y0,transmissionMap:b,thicknessMap:O0,gradientMap:e,opaque:k.transparent===!1&&k.blending===fJ&&k.alphaToCoverage===!1,alphaMap:J0,alphaTest:L0,alphaHash:B0,combine:k.combine,mapUv:a&&R(k.map.channel),aoMapUv:z0&&R(k.aoMap.channel),lightMapUv:t&&R(k.lightMap.channel),bumpMapUv:$0&&R(k.bumpMap.channel),normalMapUv:Q0&&R(k.normalMap.channel),displacementMapUv:g0&&R(k.displacementMap.channel),emissiveMapUv:k0&&R(k.emissiveMap.channel),metalnessMapUv:P0&&R(k.metalnessMap.channel),roughnessMapUv:j&&R(k.roughnessMap.channel),anisotropyMapUv:M0&&R(k.anisotropyMap.channel),clearcoatMapUv:T0&&R(k.clearcoatMap.channel),clearcoatNormalMapUv:u0&&R(k.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D0&&R(k.clearcoatRoughnessMap.channel),iridescenceMapUv:w0&&R(k.iridescenceMap.channel),iridescenceThicknessMapUv:t0&&R(k.iridescenceThicknessMap.channel),sheenColorMapUv:c0&&R(k.sheenColorMap.channel),sheenRoughnessMapUv:I0&&R(k.sheenRoughnessMap.channel),specularMapUv:o0&&R(k.specularMap.channel),specularColorMapUv:r0&&R(k.specularColorMap.channel),specularIntensityMapUv:O8&&R(k.specularIntensityMap.channel),transmissionMapUv:b&&R(k.transmissionMap.channel),thicknessMapUv:O0&&R(k.thicknessMap.channel),alphaMapUv:J0&&R(k.alphaMap.channel),vertexTangents:!!n.attributes.tangent&&(Q0||I),vertexColors:k.vertexColors,vertexAlphas:k.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,pointsUvs:f.isPoints===!0&&!!n.attributes.uv&&(a||J0),fog:!!p,useFog:k.fog===!0,fogExp2:!!p&&p.isFogExp2,flatShading:k.flatShading===!0,sizeAttenuation:k.sizeAttenuation===!0,logarithmicDepthBuffer:W,reverseDepthBuffer:R0,skinning:f.isSkinnedMesh===!0,morphTargets:n.morphAttributes.position!==void 0,morphNormals:n.morphAttributes.normal!==void 0,morphColors:n.morphAttributes.color!==void 0,morphTargetsCount:F0,morphTextureStride:X0,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:Y.numPlanes,numClipIntersection:Y.numIntersection,dithering:k.dithering,shadowMapEnabled:J.shadowMap.enabled&&A.length>0,shadowMapType:J.shadowMap.type,toneMapping:V8,decodeVideoTexture:a&&k.map.isVideoTexture===!0&&W8.getTransfer(k.map.colorSpace)===L8,decodeVideoTextureEmissive:k0&&k.emissiveMap.isVideoTexture===!0&&W8.getTransfer(k.emissiveMap.colorSpace)===L8,premultipliedAlpha:k.premultipliedAlpha,doubleSided:k.side===h8,flipSided:k.side===$9,useDepthPacking:k.depthPacking>=0,depthPacking:k.depthPacking||0,index0AttributeName:k.index0AttributeName,extensionClipCullDistance:a0&&k.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(a0&&k.extensions.multiDraw===!0||v0)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:k.customProgramCacheKey()};return P8.vertexUv1s=q.has(1),P8.vertexUv2s=q.has(2),P8.vertexUv3s=q.has(3),q.clear(),P8}function F(k){let _=[];if(k.shaderID)_.push(k.shaderID);else _.push(k.customVertexShaderID),_.push(k.customFragmentShaderID);if(k.defines!==void 0)for(let A in k.defines)_.push(A),_.push(k.defines[A]);if(k.isRawShaderMaterial===!1)M(_,k),V(_,k),_.push(J.outputColorSpace);return _.push(k.customProgramCacheKey),_.join()}function M(k,_){k.push(_.precision),k.push(_.outputColorSpace),k.push(_.envMapMode),k.push(_.envMapCubeUVHeight),k.push(_.mapUv),k.push(_.alphaMapUv),k.push(_.lightMapUv),k.push(_.aoMapUv),k.push(_.bumpMapUv),k.push(_.normalMapUv),k.push(_.displacementMapUv),k.push(_.emissiveMapUv),k.push(_.metalnessMapUv),k.push(_.roughnessMapUv),k.push(_.anisotropyMapUv),k.push(_.clearcoatMapUv),k.push(_.clearcoatNormalMapUv),k.push(_.clearcoatRoughnessMapUv),k.push(_.iridescenceMapUv),k.push(_.iridescenceThicknessMapUv),k.push(_.sheenColorMapUv),k.push(_.sheenRoughnessMapUv),k.push(_.specularMapUv),k.push(_.specularColorMapUv),k.push(_.specularIntensityMapUv),k.push(_.transmissionMapUv),k.push(_.thicknessMapUv),k.push(_.combine),k.push(_.fogExp2),k.push(_.sizeAttenuation),k.push(_.morphTargetsCount),k.push(_.morphAttributeCount),k.push(_.numDirLights),k.push(_.numPointLights),k.push(_.numSpotLights),k.push(_.numSpotLightMaps),k.push(_.numHemiLights),k.push(_.numRectAreaLights),k.push(_.numDirLightShadows),k.push(_.numPointLightShadows),k.push(_.numSpotLightShadows),k.push(_.numSpotLightShadowsWithMaps),k.push(_.numLightProbes),k.push(_.shadowMapType),k.push(_.toneMapping),k.push(_.numClippingPlanes),k.push(_.numClipIntersection),k.push(_.depthPacking)}function V(k,_){if(N.disableAll(),_.supportsVertexTextures)N.enable(0);if(_.instancing)N.enable(1);if(_.instancingColor)N.enable(2);if(_.instancingMorph)N.enable(3);if(_.matcap)N.enable(4);if(_.envMap)N.enable(5);if(_.normalMapObjectSpace)N.enable(6);if(_.normalMapTangentSpace)N.enable(7);if(_.clearcoat)N.enable(8);if(_.iridescence)N.enable(9);if(_.alphaTest)N.enable(10);if(_.vertexColors)N.enable(11);if(_.vertexAlphas)N.enable(12);if(_.vertexUv1s)N.enable(13);if(_.vertexUv2s)N.enable(14);if(_.vertexUv3s)N.enable(15);if(_.vertexTangents)N.enable(16);if(_.anisotropy)N.enable(17);if(_.alphaHash)N.enable(18);if(_.batching)N.enable(19);if(_.dispersion)N.enable(20);if(_.batchingColor)N.enable(21);if(k.push(N.mask),N.disableAll(),_.fog)N.enable(0);if(_.useFog)N.enable(1);if(_.flatShading)N.enable(2);if(_.logarithmicDepthBuffer)N.enable(3);if(_.reverseDepthBuffer)N.enable(4);if(_.skinning)N.enable(5);if(_.morphTargets)N.enable(6);if(_.morphNormals)N.enable(7);if(_.morphColors)N.enable(8);if(_.premultipliedAlpha)N.enable(9);if(_.shadowMapEnabled)N.enable(10);if(_.doubleSided)N.enable(11);if(_.flipSided)N.enable(12);if(_.useDepthPacking)N.enable(13);if(_.dithering)N.enable(14);if(_.transmission)N.enable(15);if(_.sheen)N.enable(16);if(_.opaque)N.enable(17);if(_.pointsUvs)N.enable(18);if(_.decodeVideoTexture)N.enable(19);if(_.decodeVideoTextureEmissive)N.enable(20);if(_.alphaToCoverage)N.enable(21);k.push(N.mask)}function z(k){let _=G[k.type],A;if(_){let y=b9[_];A=ZU.clone(y.uniforms)}else A=k.uniforms;return A}function S(k,_){let A;for(let y=0,f=E.length;y<f;y++){let p=E[y];if(p.cacheKey===_){A=p,++A.usedTimes;break}}if(A===void 0)A=new tX(J,_,k,U),E.push(A);return A}function B(k){if(--k.usedTimes===0){let _=E.indexOf(k);E[_]=E[E.length-1],E.pop(),k.destroy()}}function C(k){X.remove(k)}function v(){X.dispose()}return{getParameters:D,getProgramCacheKey:F,getUniforms:z,acquireProgram:S,releaseProgram:B,releaseShaderCache:C,programs:E,dispose:v}}function QE(){let J=new WeakMap;function Q(Y){return J.has(Y)}function $(Y){let N=J.get(Y);if(N===void 0)N={},J.set(Y,N);return N}function Z(Y){J.delete(Y)}function K(Y,N,X){J.get(Y)[N]=X}function U(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:U}}function $E(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function jU(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function yU(){let J=[],Q=0,$=[],Z=[],K=[];function U(){Q=0,$.length=0,Z.length=0,K.length=0}function Y(W,O,H,G,R,D){let F=J[Q];if(F===void 0)F={id:W.id,object:W,geometry:O,material:H,groupOrder:G,renderOrder:W.renderOrder,z:R,group:D},J[Q]=F;else F.id=W.id,F.object=W,F.geometry=O,F.material=H,F.groupOrder=G,F.renderOrder=W.renderOrder,F.z=R,F.group=D;return Q++,F}function N(W,O,H,G,R,D){let F=Y(W,O,H,G,R,D);if(H.transmission>0)Z.push(F);else if(H.transparent===!0)K.push(F);else $.push(F)}function X(W,O,H,G,R,D){let F=Y(W,O,H,G,R,D);if(H.transmission>0)Z.unshift(F);else if(H.transparent===!0)K.unshift(F);else $.unshift(F)}function q(W,O){if($.length>1)$.sort(W||$E);if(Z.length>1)Z.sort(O||jU);if(K.length>1)K.sort(O||jU)}function E(){for(let W=Q,O=J.length;W<O;W++){let H=J[W];if(H.id===null)break;H.id=null,H.object=null,H.geometry=null,H.material=null,H.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:U,push:N,unshift:X,finish:E,sort:q}}function ZE(){let J=new WeakMap;function Q(Z,K){let U=J.get(Z),Y;if(U===void 0)Y=new yU,J.set(Z,[Y]);else if(K>=U.length)Y=new yU,U.push(Y);else Y=U[K];return Y}function $(){J=new WeakMap}return{get:Q,dispose:$}}function KE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={direction:new P,color:new N8};break;case"SpotLight":$={position:new P,direction:new P,color:new N8,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new P,color:new N8,distance:0,decay:0};break;case"HemisphereLight":$={direction:new P,skyColor:new N8,groundColor:new N8};break;case"RectAreaLight":$={color:new N8,position:new P,halfWidth:new P,halfHeight:new P};break}return J[Q.id]=$,$}}}function UE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var YE=0;function NE(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function qE(J){let Q=new KE,$=UE(),Z={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let q=0;q<9;q++)Z.probe.push(new P);let K=new P,U=new H8,Y=new H8;function N(q){let E=0,W=0,O=0;for(let k=0;k<9;k++)Z.probe[k].set(0,0,0);let H=0,G=0,R=0,D=0,F=0,M=0,V=0,z=0,S=0,B=0,C=0;q.sort(NE);for(let k=0,_=q.length;k<_;k++){let A=q[k],y=A.color,f=A.intensity,p=A.distance,n=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)E+=y.r*f,W+=y.g*f,O+=y.b*f;else if(A.isLightProbe){for(let d=0;d<9;d++)Z.probe[d].addScaledVector(A.sh.coefficients[d],f);C++}else if(A.isDirectionalLight){let d=Q.get(A);if(d.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let o=A.shadow,l=$.get(A);l.shadowIntensity=o.intensity,l.shadowBias=o.bias,l.shadowNormalBias=o.normalBias,l.shadowRadius=o.radius,l.shadowMapSize=o.mapSize,Z.directionalShadow[H]=l,Z.directionalShadowMap[H]=n,Z.directionalShadowMatrix[H]=A.shadow.matrix,M++}Z.directional[H]=d,H++}else if(A.isSpotLight){let d=Q.get(A);d.position.setFromMatrixPosition(A.matrixWorld),d.color.copy(y).multiplyScalar(f),d.distance=p,d.coneCos=Math.cos(A.angle),d.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),d.decay=A.decay,Z.spot[R]=d;let o=A.shadow;if(A.map){if(Z.spotLightMap[S]=A.map,S++,o.updateMatrices(A),A.castShadow)B++}if(Z.spotLightMatrix[R]=o.matrix,A.castShadow){let l=$.get(A);l.shadowIntensity=o.intensity,l.shadowBias=o.bias,l.shadowNormalBias=o.normalBias,l.shadowRadius=o.radius,l.shadowMapSize=o.mapSize,Z.spotShadow[R]=l,Z.spotShadowMap[R]=n,z++}R++}else if(A.isRectAreaLight){let d=Q.get(A);d.color.copy(y).multiplyScalar(f),d.halfWidth.set(A.width*0.5,0,0),d.halfHeight.set(0,A.height*0.5,0),Z.rectArea[D]=d,D++}else if(A.isPointLight){let d=Q.get(A);if(d.color.copy(A.color).multiplyScalar(A.intensity),d.distance=A.distance,d.decay=A.decay,A.castShadow){let o=A.shadow,l=$.get(A);l.shadowIntensity=o.intensity,l.shadowBias=o.bias,l.shadowNormalBias=o.normalBias,l.shadowRadius=o.radius,l.shadowMapSize=o.mapSize,l.shadowCameraNear=o.camera.near,l.shadowCameraFar=o.camera.far,Z.pointShadow[G]=l,Z.pointShadowMap[G]=n,Z.pointShadowMatrix[G]=A.shadow.matrix,V++}Z.point[G]=d,G++}else if(A.isHemisphereLight){let d=Q.get(A);d.skyColor.copy(A.color).multiplyScalar(f),d.groundColor.copy(A.groundColor).multiplyScalar(f),Z.hemi[F]=d,F++}}if(D>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=S0.LTC_FLOAT_1,Z.rectAreaLTC2=S0.LTC_FLOAT_2;else Z.rectAreaLTC1=S0.LTC_HALF_1,Z.rectAreaLTC2=S0.LTC_HALF_2;Z.ambient[0]=E,Z.ambient[1]=W,Z.ambient[2]=O;let v=Z.hash;if(v.directionalLength!==H||v.pointLength!==G||v.spotLength!==R||v.rectAreaLength!==D||v.hemiLength!==F||v.numDirectionalShadows!==M||v.numPointShadows!==V||v.numSpotShadows!==z||v.numSpotMaps!==S||v.numLightProbes!==C)Z.directional.length=H,Z.spot.length=R,Z.rectArea.length=D,Z.point.length=G,Z.hemi.length=F,Z.directionalShadow.length=M,Z.directionalShadowMap.length=M,Z.pointShadow.length=V,Z.pointShadowMap.length=V,Z.spotShadow.length=z,Z.spotShadowMap.length=z,Z.directionalShadowMatrix.length=M,Z.pointShadowMatrix.length=V,Z.spotLightMatrix.length=z+S-B,Z.spotLightMap.length=S,Z.numSpotLightShadowsWithMaps=B,Z.numLightProbes=C,v.directionalLength=H,v.pointLength=G,v.spotLength=R,v.rectAreaLength=D,v.hemiLength=F,v.numDirectionalShadows=M,v.numPointShadows=V,v.numSpotShadows=z,v.numSpotMaps=S,v.numLightProbes=C,Z.version=YE++}function X(q,E){let W=0,O=0,H=0,G=0,R=0,D=E.matrixWorldInverse;for(let F=0,M=q.length;F<M;F++){let V=q[F];if(V.isDirectionalLight){let z=Z.directional[W];z.direction.setFromMatrixPosition(V.matrixWorld),K.setFromMatrixPosition(V.target.matrixWorld),z.direction.sub(K),z.direction.transformDirection(D),W++}else if(V.isSpotLight){let z=Z.spot[H];z.position.setFromMatrixPosition(V.matrixWorld),z.position.applyMatrix4(D),z.direction.setFromMatrixPosition(V.matrixWorld),K.setFromMatrixPosition(V.target.matrixWorld),z.direction.sub(K),z.direction.transformDirection(D),H++}else if(V.isRectAreaLight){let z=Z.rectArea[G];z.position.setFromMatrixPosition(V.matrixWorld),z.position.applyMatrix4(D),Y.identity(),U.copy(V.matrixWorld),U.premultiply(D),Y.extractRotation(U),z.halfWidth.set(V.width*0.5,0,0),z.halfHeight.set(0,V.height*0.5,0),z.halfWidth.applyMatrix4(Y),z.halfHeight.applyMatrix4(Y),G++}else if(V.isPointLight){let z=Z.point[O];z.position.setFromMatrixPosition(V.matrixWorld),z.position.applyMatrix4(D),O++}else if(V.isHemisphereLight){let z=Z.hemi[R];z.direction.setFromMatrixPosition(V.matrixWorld),z.direction.transformDirection(D),R++}}}return{setup:N,setupView:X,state:Z}}function vU(J){let Q=new qE(J),$=[],Z=[];function K(E){q.camera=E,$.length=0,Z.length=0}function U(E){$.push(E)}function Y(E){Z.push(E)}function N(){Q.setup($)}function X(E){Q.setupView($,E)}let q={lightsArray:$,shadowsArray:Z,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:K,state:q,setupLights:N,setupLightsView:X,pushLight:U,pushShadow:Y}}function XE(J){let Q=new WeakMap;function $(K,U=0){let Y=Q.get(K),N;if(Y===void 0)N=new vU(J),Q.set(K,[N]);else if(U>=Y.length)N=new vU(J),Y.push(N);else N=Y[U];return N}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var EE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WE=`uniform sampler2D shadow_pass;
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
}`;function OE(J,Q,$){let Z=new iJ,K=new V0,U=new V0,Y=new R8,N=new o$({depthPacking:mK}),X=new a$,q={},E=$.maxTextureSize,W={[N6]:$9,[$9]:N6,[h8]:h8},O=new v9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V0},radius:{value:4}},vertexShader:EE,fragmentShader:WE}),H=O.clone();H.defines.HORIZONTAL_PASS=1;let G=new g8;G.setAttribute("position",new N9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new T(G,O),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=aQ;let F=this.type;this.render=function(B,C,v){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(B.length===0)return;let k=J.getRenderTarget(),_=J.getActiveCubeFace(),A=J.getActiveMipmapLevel(),y=J.state;y.setBlending(j9),y.buffers.color.setClear(1,1,1,1),y.buffers.depth.setTest(!0),y.setScissorTest(!1);let f=F!==S9&&this.type===S9,p=F===S9&&this.type!==S9;for(let n=0,d=B.length;n<d;n++){let o=B[n],l=o.shadow;if(l===void 0){console.warn("THREE.WebGLShadowMap:",o,"has no shadow.");continue}if(l.autoUpdate===!1&&l.needsUpdate===!1)continue;K.copy(l.mapSize);let K0=l.getFrameExtents();if(K.multiply(K0),U.copy(l.mapSize),K.x>E||K.y>E){if(K.x>E)U.x=Math.floor(E/K0.x),K.x=U.x*K0.x,l.mapSize.x=U.x;if(K.y>E)U.y=Math.floor(E/K0.y),K.y=U.y*K0.y,l.mapSize.y=U.y}if(l.map===null||f===!0||p===!0){let F0=this.type!==S9?{minFilter:YJ,magFilter:YJ}:{};if(l.map!==null)l.map.dispose();l.map=new o9(K.x,K.y,F0),l.map.texture.name=o.name+".shadowMap",l.camera.updateProjectionMatrix()}J.setRenderTarget(l.map),J.clear();let Y0=l.getViewportCount();for(let F0=0;F0<Y0;F0++){let X0=l.getViewport(F0);Y.set(U.x*X0.x,U.y*X0.y,U.x*X0.z,U.y*X0.w),y.viewport(Y),l.updateMatrices(o,F0),Z=l.getFrustum(),z(C,v,l.camera,o,this.type)}if(l.isPointLightShadow!==!0&&this.type===S9)M(l,v);l.needsUpdate=!1}F=this.type,D.needsUpdate=!1,J.setRenderTarget(k,_,A)};function M(B,C){let v=Q.update(R);if(O.defines.VSM_SAMPLES!==B.blurSamples)O.defines.VSM_SAMPLES=B.blurSamples,H.defines.VSM_SAMPLES=B.blurSamples,O.needsUpdate=!0,H.needsUpdate=!0;if(B.mapPass===null)B.mapPass=new o9(K.x,K.y);O.uniforms.shadow_pass.value=B.map.texture,O.uniforms.resolution.value=B.mapSize,O.uniforms.radius.value=B.radius,J.setRenderTarget(B.mapPass),J.clear(),J.renderBufferDirect(C,null,v,O,R,null),H.uniforms.shadow_pass.value=B.mapPass.texture,H.uniforms.resolution.value=B.mapSize,H.uniforms.radius.value=B.radius,J.setRenderTarget(B.map),J.clear(),J.renderBufferDirect(C,null,v,H,R,null)}function V(B,C,v,k){let _=null,A=v.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(A!==void 0)_=A;else if(_=v.isPointLight===!0?X:N,J.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let y=_.uuid,f=C.uuid,p=q[y];if(p===void 0)p={},q[y]=p;let n=p[f];if(n===void 0)n=_.clone(),p[f]=n,C.addEventListener("dispose",S);_=n}if(_.visible=C.visible,_.wireframe=C.wireframe,k===S9)_.side=C.shadowSide!==null?C.shadowSide:C.side;else _.side=C.shadowSide!==null?C.shadowSide:W[C.side];if(_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,v.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let y=J.properties.get(_);y.light=v}return _}function z(B,C,v,k,_){if(B.visible===!1)return;if(B.layers.test(C.layers)&&(B.isMesh||B.isLine||B.isPoints)){if((B.castShadow||B.receiveShadow&&_===S9)&&(!B.frustumCulled||Z.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,B.matrixWorld);let f=Q.update(B),p=B.material;if(Array.isArray(p)){let n=f.groups;for(let d=0,o=n.length;d<o;d++){let l=n[d],K0=p[l.materialIndex];if(K0&&K0.visible){let Y0=V(B,K0,k,_);B.onBeforeShadow(J,B,C,v,f,Y0,l),J.renderBufferDirect(v,null,f,Y0,B,l),B.onAfterShadow(J,B,C,v,f,Y0,l)}}}else if(p.visible){let n=V(B,p,k,_);B.onBeforeShadow(J,B,C,v,f,n,null),J.renderBufferDirect(v,null,f,n,B,null),B.onAfterShadow(J,B,C,v,f,n,null)}}}let y=B.children;for(let f=0,p=y.length;f<p;f++)z(y[f],C,v,k,_)}function S(B){B.target.removeEventListener("dispose",S);for(let v in q){let k=q[v],_=B.target.uuid;if(_ in k)k[_].dispose(),delete k[_]}}}var HE={[w7]:A7,[T7]:y7,[S7]:v7,[bJ]:j7,[A7]:w7,[y7]:T7,[v7]:S7,[j7]:bJ};function DE(J,Q){function $(){let b=!1,O0=new R8,e=null,J0=new R8(0,0,0,0);return{setMask:function(L0){if(e!==L0&&!b)J.colorMask(L0,L0,L0,L0),e=L0},setLocked:function(L0){b=L0},setClear:function(L0,B0,a0,V8,P8){if(P8===!0)L0*=V8,B0*=V8,a0*=V8;if(O0.set(L0,B0,a0,V8),J0.equals(O0)===!1)J.clearColor(L0,B0,a0,V8),J0.copy(O0)},reset:function(){b=!1,e=null,J0.set(-1,0,0,0)}}}function Z(){let b=!1,O0=!1,e=null,J0=null,L0=null;return{setReversed:function(B0){if(O0!==B0){let a0=Q.get("EXT_clip_control");if(O0)a0.clipControlEXT(a0.LOWER_LEFT_EXT,a0.ZERO_TO_ONE_EXT);else a0.clipControlEXT(a0.LOWER_LEFT_EXT,a0.NEGATIVE_ONE_TO_ONE_EXT);let V8=L0;L0=null,this.setClear(V8)}O0=B0},getReversed:function(){return O0},setTest:function(B0){if(B0)U0(J.DEPTH_TEST);else R0(J.DEPTH_TEST)},setMask:function(B0){if(e!==B0&&!b)J.depthMask(B0),e=B0},setFunc:function(B0){if(O0)B0=HE[B0];if(J0!==B0){switch(B0){case w7:J.depthFunc(J.NEVER);break;case A7:J.depthFunc(J.ALWAYS);break;case T7:J.depthFunc(J.LESS);break;case bJ:J.depthFunc(J.LEQUAL);break;case S7:J.depthFunc(J.EQUAL);break;case j7:J.depthFunc(J.GEQUAL);break;case y7:J.depthFunc(J.GREATER);break;case v7:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}J0=B0}},setLocked:function(B0){b=B0},setClear:function(B0){if(L0!==B0){if(O0)B0=1-B0;J.clearDepth(B0),L0=B0}},reset:function(){b=!1,e=null,J0=null,L0=null,O0=!1}}}function K(){let b=!1,O0=null,e=null,J0=null,L0=null,B0=null,a0=null,V8=null,P8=null;return{setTest:function(K8){if(!b)if(K8)U0(J.STENCIL_TEST);else R0(J.STENCIL_TEST)},setMask:function(K8){if(O0!==K8&&!b)J.stencilMask(K8),O0=K8},setFunc:function(K8,k8,S8){if(e!==K8||J0!==k8||L0!==S8)J.stencilFunc(K8,k8,S8),e=K8,J0=k8,L0=S8},setOp:function(K8,k8,S8){if(B0!==K8||a0!==k8||V8!==S8)J.stencilOp(K8,k8,S8),B0=K8,a0=k8,V8=S8},setLocked:function(K8){b=K8},setClear:function(K8){if(P8!==K8)J.clearStencil(K8),P8=K8},reset:function(){b=!1,O0=null,e=null,J0=null,L0=null,B0=null,a0=null,V8=null,P8=null}}}let U=new $,Y=new Z,N=new K,X=new WeakMap,q=new WeakMap,E={},W={},O=new WeakMap,H=[],G=null,R=!1,D=null,F=null,M=null,V=null,z=null,S=null,B=null,C=new N8(0,0,0),v=0,k=!1,_=null,A=null,y=null,f=null,p=null,n=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),d=!1,o=0,l=J.getParameter(J.VERSION);if(l.indexOf("WebGL")!==-1)o=parseFloat(/^WebGL (\d)/.exec(l)[1]),d=o>=1;else if(l.indexOf("OpenGL ES")!==-1)o=parseFloat(/^OpenGL ES (\d)/.exec(l)[1]),d=o>=2;let K0=null,Y0={},F0=J.getParameter(J.SCISSOR_BOX),X0=J.getParameter(J.VIEWPORT),u=new R8().fromArray(F0),E0=new R8().fromArray(X0);function _0(b,O0,e,J0){let L0=new Uint8Array(4),B0=J.createTexture();J.bindTexture(b,B0),J.texParameteri(b,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(b,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let a0=0;a0<e;a0++)if(b===J.TEXTURE_3D||b===J.TEXTURE_2D_ARRAY)J.texImage3D(O0,0,J.RGBA,1,1,J0,0,J.RGBA,J.UNSIGNED_BYTE,L0);else J.texImage2D(O0+a0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,L0);return B0}let W0={};W0[J.TEXTURE_2D]=_0(J.TEXTURE_2D,J.TEXTURE_2D,1),W0[J.TEXTURE_CUBE_MAP]=_0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),W0[J.TEXTURE_2D_ARRAY]=_0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),W0[J.TEXTURE_3D]=_0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),U.setClear(0,0,0,1),Y.setClear(1),N.setClear(0),U0(J.DEPTH_TEST),Y.setFunc(bJ),$0(!1),Q0(oQ),U0(J.CULL_FACE),z0(j9);function U0(b){if(E[b]!==!0)J.enable(b),E[b]=!0}function R0(b){if(E[b]!==!1)J.disable(b),E[b]=!1}function h0(b,O0){if(W[b]!==O0){if(J.bindFramebuffer(b,O0),W[b]=O0,b===J.DRAW_FRAMEBUFFER)W[J.FRAMEBUFFER]=O0;if(b===J.FRAMEBUFFER)W[J.DRAW_FRAMEBUFFER]=O0;return!0}return!1}function v0(b,O0){let e=H,J0=!1;if(b){if(e=O.get(O0),e===void 0)e=[],O.set(O0,e);let L0=b.textures;if(e.length!==L0.length||e[0]!==J.COLOR_ATTACHMENT0){for(let B0=0,a0=L0.length;B0<a0;B0++)e[B0]=J.COLOR_ATTACHMENT0+B0;e.length=L0.length,J0=!0}}else if(e[0]!==J.BACK)e[0]=J.BACK,J0=!0;if(J0)J.drawBuffers(e)}function a(b){if(G!==b)return J.useProgram(b),G=b,!0;return!1}let q0={[KJ]:J.FUNC_ADD,[QK]:J.FUNC_SUBTRACT,[$K]:J.FUNC_REVERSE_SUBTRACT};q0[ZK]=J.MIN,q0[KK]=J.MAX;let w={[UK]:J.ZERO,[YK]:J.ONE,[NK]:J.SRC_COLOR,[XK]:J.SRC_ALPHA,[FK]:J.SRC_ALPHA_SATURATE,[HK]:J.DST_COLOR,[WK]:J.DST_ALPHA,[qK]:J.ONE_MINUS_SRC_COLOR,[EK]:J.ONE_MINUS_SRC_ALPHA,[DK]:J.ONE_MINUS_DST_COLOR,[OK]:J.ONE_MINUS_DST_ALPHA,[RK]:J.CONSTANT_COLOR,[GK]:J.ONE_MINUS_CONSTANT_COLOR,[VK]:J.CONSTANT_ALPHA,[kK]:J.ONE_MINUS_CONSTANT_ALPHA};function z0(b,O0,e,J0,L0,B0,a0,V8,P8,K8){if(b===j9){if(R===!0)R0(J.BLEND),R=!1;return}if(R===!1)U0(J.BLEND),R=!0;if(b!==JK){if(b!==D||K8!==k){if(F!==KJ||z!==KJ)J.blendEquation(J.FUNC_ADD),F=KJ,z=KJ;if(K8)switch(b){case fJ:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case rQ:J.blendFunc(J.ONE,J.ONE);break;case tQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case eQ:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}else switch(b){case fJ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case rQ:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case tQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case eQ:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}M=null,V=null,S=null,B=null,C.set(0,0,0),v=0,D=b,k=K8}return}if(L0=L0||O0,B0=B0||e,a0=a0||J0,O0!==F||L0!==z)J.blendEquationSeparate(q0[O0],q0[L0]),F=O0,z=L0;if(e!==M||J0!==V||B0!==S||a0!==B)J.blendFuncSeparate(w[e],w[J0],w[B0],w[a0]),M=e,V=J0,S=B0,B=a0;if(V8.equals(C)===!1||P8!==v)J.blendColor(V8.r,V8.g,V8.b,P8),C.copy(V8),v=P8;D=b,k=!1}function t(b,O0){b.side===h8?R0(J.CULL_FACE):U0(J.CULL_FACE);let e=b.side===$9;if(O0)e=!e;$0(e),b.blending===fJ&&b.transparent===!1?z0(j9):z0(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),Y.setFunc(b.depthFunc),Y.setTest(b.depthTest),Y.setMask(b.depthWrite),U.setMask(b.colorWrite);let J0=b.stencilWrite;if(N.setTest(J0),J0)N.setMask(b.stencilWriteMask),N.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),N.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass);k0(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?U0(J.SAMPLE_ALPHA_TO_COVERAGE):R0(J.SAMPLE_ALPHA_TO_COVERAGE)}function $0(b){if(_!==b){if(b)J.frontFace(J.CW);else J.frontFace(J.CCW);_=b}}function Q0(b){if(b!==tZ){if(U0(J.CULL_FACE),b!==A)if(b===oQ)J.cullFace(J.BACK);else if(b===eZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else R0(J.CULL_FACE);A=b}function g0(b){if(b!==y){if(d)J.lineWidth(b);y=b}}function k0(b,O0,e){if(b){if(U0(J.POLYGON_OFFSET_FILL),f!==O0||p!==e)J.polygonOffset(O0,e),f=O0,p=e}else R0(J.POLYGON_OFFSET_FILL)}function P0(b){if(b)U0(J.SCISSOR_TEST);else R0(J.SCISSOR_TEST)}function j(b){if(b===void 0)b=J.TEXTURE0+n-1;if(K0!==b)J.activeTexture(b),K0=b}function I(b,O0,e){if(e===void 0)if(K0===null)e=J.TEXTURE0+n-1;else e=K0;let J0=Y0[e];if(J0===void 0)J0={type:void 0,texture:void 0},Y0[e]=J0;if(J0.type!==b||J0.texture!==O0){if(K0!==e)J.activeTexture(e),K0=e;J.bindTexture(b,O0||W0[b]),J0.type=b,J0.texture=O0}}function g(){let b=Y0[K0];if(b!==void 0&&b.type!==void 0)J.bindTexture(b.type,null),b.type=void 0,b.texture=void 0}function Z0(){try{J.compressedTexImage2D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function N0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function r(){try{J.texSubImage2D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function y0(){try{J.texSubImage3D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function M0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function T0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function u0(){try{J.texStorage2D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function D0(){try{J.texStorage3D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function w0(){try{J.texImage2D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function t0(){try{J.texImage3D.apply(J,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function c0(b){if(u.equals(b)===!1)J.scissor(b.x,b.y,b.z,b.w),u.copy(b)}function I0(b){if(E0.equals(b)===!1)J.viewport(b.x,b.y,b.z,b.w),E0.copy(b)}function o0(b,O0){let e=q.get(O0);if(e===void 0)e=new WeakMap,q.set(O0,e);let J0=e.get(b);if(J0===void 0)J0=J.getUniformBlockIndex(O0,b.name),e.set(b,J0)}function r0(b,O0){let J0=q.get(O0).get(b);if(X.get(O0)!==J0)J.uniformBlockBinding(O0,J0,b.__bindingPointIndex),X.set(O0,J0)}function O8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),Y.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),E={},K0=null,Y0={},W={},O=new WeakMap,H=[],G=null,R=!1,D=null,F=null,M=null,V=null,z=null,S=null,B=null,C=new N8(0,0,0),v=0,k=!1,_=null,A=null,y=null,f=null,p=null,u.set(0,0,J.canvas.width,J.canvas.height),E0.set(0,0,J.canvas.width,J.canvas.height),U.reset(),Y.reset(),N.reset()}return{buffers:{color:U,depth:Y,stencil:N},enable:U0,disable:R0,bindFramebuffer:h0,drawBuffers:v0,useProgram:a,setBlending:z0,setMaterial:t,setFlipSided:$0,setCullFace:Q0,setLineWidth:g0,setPolygonOffset:k0,setScissorTest:P0,activeTexture:j,bindTexture:I,unbindTexture:g,compressedTexImage2D:Z0,compressedTexImage3D:N0,texImage2D:w0,texImage3D:t0,updateUBOMapping:o0,uniformBlockBinding:r0,texStorage2D:u0,texStorage3D:D0,texSubImage2D:r,texSubImage3D:y0,compressedTexSubImage2D:M0,compressedTexSubImage3D:T0,scissor:c0,viewport:I0,reset:O8}}function FE(J,Q,$,Z,K,U,Y){let N=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),q=new V0,E=new WeakMap,W,O=new WeakMap,H=!1;try{H=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(j){}function G(j,I){return H?new OffscreenCanvas(j,I):SJ("canvas")}function R(j,I,g){let Z0=1,N0=P0(j);if(N0.width>g||N0.height>g)Z0=g/Math.max(N0.width,N0.height);if(Z0<1)if(typeof HTMLImageElement!=="undefined"&&j instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&j instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&j instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&j instanceof VideoFrame){let r=Math.floor(Z0*N0.width),y0=Math.floor(Z0*N0.height);if(W===void 0)W=G(r,y0);let M0=I?G(r,y0):W;return M0.width=r,M0.height=y0,M0.getContext("2d").drawImage(j,0,0,r,y0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N0.width+"x"+N0.height+") to ("+r+"x"+y0+")."),M0}else{if("data"in j)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N0.width+"x"+N0.height+").");return j}return j}function D(j){return j.generateMipmaps}function F(j){J.generateMipmap(j)}function M(j){if(j.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(j.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(j.isWebGLArrayRenderTarget||j.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function V(j,I,g,Z0,N0=!1){if(j!==null){if(J[j]!==void 0)return J[j];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+j+"'")}let r=I;if(I===J.RED){if(g===J.FLOAT)r=J.R32F;if(g===J.HALF_FLOAT)r=J.R16F;if(g===J.UNSIGNED_BYTE)r=J.R8}if(I===J.RED_INTEGER){if(g===J.UNSIGNED_BYTE)r=J.R8UI;if(g===J.UNSIGNED_SHORT)r=J.R16UI;if(g===J.UNSIGNED_INT)r=J.R32UI;if(g===J.BYTE)r=J.R8I;if(g===J.SHORT)r=J.R16I;if(g===J.INT)r=J.R32I}if(I===J.RG){if(g===J.FLOAT)r=J.RG32F;if(g===J.HALF_FLOAT)r=J.RG16F;if(g===J.UNSIGNED_BYTE)r=J.RG8}if(I===J.RG_INTEGER){if(g===J.UNSIGNED_BYTE)r=J.RG8UI;if(g===J.UNSIGNED_SHORT)r=J.RG16UI;if(g===J.UNSIGNED_INT)r=J.RG32UI;if(g===J.BYTE)r=J.RG8I;if(g===J.SHORT)r=J.RG16I;if(g===J.INT)r=J.RG32I}if(I===J.RGB_INTEGER){if(g===J.UNSIGNED_BYTE)r=J.RGB8UI;if(g===J.UNSIGNED_SHORT)r=J.RGB16UI;if(g===J.UNSIGNED_INT)r=J.RGB32UI;if(g===J.BYTE)r=J.RGB8I;if(g===J.SHORT)r=J.RGB16I;if(g===J.INT)r=J.RGB32I}if(I===J.RGBA_INTEGER){if(g===J.UNSIGNED_BYTE)r=J.RGBA8UI;if(g===J.UNSIGNED_SHORT)r=J.RGBA16UI;if(g===J.UNSIGNED_INT)r=J.RGBA32UI;if(g===J.BYTE)r=J.RGBA8I;if(g===J.SHORT)r=J.RGBA16I;if(g===J.INT)r=J.RGBA32I}if(I===J.RGB){if(g===J.UNSIGNED_INT_5_9_9_9_REV)r=J.RGB9_E5}if(I===J.RGBA){let y0=N0?j$:W8.getTransfer(Z0);if(g===J.FLOAT)r=J.RGBA32F;if(g===J.HALF_FLOAT)r=J.RGBA16F;if(g===J.UNSIGNED_BYTE)r=y0===L8?J.SRGB8_ALPHA8:J.RGBA8;if(g===J.UNSIGNED_SHORT_4_4_4_4)r=J.RGBA4;if(g===J.UNSIGNED_SHORT_5_5_5_1)r=J.RGB5_A1}if(r===J.R16F||r===J.R32F||r===J.RG16F||r===J.RG32F||r===J.RGBA16F||r===J.RGBA32F)Q.get("EXT_color_buffer_float");return r}function z(j,I){let g;if(j){if(I===null||I===qJ||I===XJ)g=J.DEPTH24_STENCIL8;else if(I===X6)g=J.DEPTH32F_STENCIL8;else if(I===mJ)g=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(I===null||I===qJ||I===XJ)g=J.DEPTH_COMPONENT24;else if(I===X6)g=J.DEPTH_COMPONENT32F;else if(I===mJ)g=J.DEPTH_COMPONENT16;return g}function S(j,I){if(D(j)===!0||j.isFramebufferTexture&&j.minFilter!==YJ&&j.minFilter!==_6)return Math.log2(Math.max(I.width,I.height))+1;else if(j.mipmaps!==void 0&&j.mipmaps.length>0)return j.mipmaps.length;else if(j.isCompressedTexture&&Array.isArray(j.image))return I.mipmaps.length;else return 1}function B(j){let I=j.target;if(I.removeEventListener("dispose",B),v(I),I.isVideoTexture)E.delete(I)}function C(j){let I=j.target;I.removeEventListener("dispose",C),_(I)}function v(j){let I=Z.get(j);if(I.__webglInit===void 0)return;let g=j.source,Z0=O.get(g);if(Z0){let N0=Z0[I.__cacheKey];if(N0.usedTimes--,N0.usedTimes===0)k(j);if(Object.keys(Z0).length===0)O.delete(g)}Z.remove(j)}function k(j){let I=Z.get(j);J.deleteTexture(I.__webglTexture);let g=j.source,Z0=O.get(g);delete Z0[I.__cacheKey],Y.memory.textures--}function _(j){let I=Z.get(j);if(j.depthTexture)j.depthTexture.dispose(),Z.remove(j.depthTexture);if(j.isWebGLCubeRenderTarget)for(let Z0=0;Z0<6;Z0++){if(Array.isArray(I.__webglFramebuffer[Z0]))for(let N0=0;N0<I.__webglFramebuffer[Z0].length;N0++)J.deleteFramebuffer(I.__webglFramebuffer[Z0][N0]);else J.deleteFramebuffer(I.__webglFramebuffer[Z0]);if(I.__webglDepthbuffer)J.deleteRenderbuffer(I.__webglDepthbuffer[Z0])}else{if(Array.isArray(I.__webglFramebuffer))for(let Z0=0;Z0<I.__webglFramebuffer.length;Z0++)J.deleteFramebuffer(I.__webglFramebuffer[Z0]);else J.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer)J.deleteRenderbuffer(I.__webglDepthbuffer);if(I.__webglMultisampledFramebuffer)J.deleteFramebuffer(I.__webglMultisampledFramebuffer);if(I.__webglColorRenderbuffer){for(let Z0=0;Z0<I.__webglColorRenderbuffer.length;Z0++)if(I.__webglColorRenderbuffer[Z0])J.deleteRenderbuffer(I.__webglColorRenderbuffer[Z0])}if(I.__webglDepthRenderbuffer)J.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let g=j.textures;for(let Z0=0,N0=g.length;Z0<N0;Z0++){let r=Z.get(g[Z0]);if(r.__webglTexture)J.deleteTexture(r.__webglTexture),Y.memory.textures--;Z.remove(g[Z0])}Z.remove(j)}let A=0;function y(){A=0}function f(){let j=A;if(j>=K.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+j+" texture units while this GPU supports only "+K.maxTextures);return A+=1,j}function p(j){let I=[];return I.push(j.wrapS),I.push(j.wrapT),I.push(j.wrapR||0),I.push(j.magFilter),I.push(j.minFilter),I.push(j.anisotropy),I.push(j.internalFormat),I.push(j.format),I.push(j.type),I.push(j.generateMipmaps),I.push(j.premultiplyAlpha),I.push(j.flipY),I.push(j.unpackAlignment),I.push(j.colorSpace),I.join()}function n(j,I){let g=Z.get(j);if(j.isVideoTexture)g0(j);if(j.isRenderTargetTexture===!1&&j.version>0&&g.__version!==j.version){let Z0=j.image;if(Z0===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z0.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{E0(g,j,I);return}}$.bindTexture(J.TEXTURE_2D,g.__webglTexture,J.TEXTURE0+I)}function d(j,I){let g=Z.get(j);if(j.version>0&&g.__version!==j.version){E0(g,j,I);return}$.bindTexture(J.TEXTURE_2D_ARRAY,g.__webglTexture,J.TEXTURE0+I)}function o(j,I){let g=Z.get(j);if(j.version>0&&g.__version!==j.version){E0(g,j,I);return}$.bindTexture(J.TEXTURE_3D,g.__webglTexture,J.TEXTURE0+I)}function l(j,I){let g=Z.get(j);if(j.version>0&&g.__version!==j.version){_0(g,j,I);return}$.bindTexture(J.TEXTURE_CUBE_MAP,g.__webglTexture,J.TEXTURE0+I)}let K0={[hJ]:J.REPEAT,[gJ]:J.CLAMP_TO_EDGE,[AK]:J.MIRRORED_REPEAT},Y0={[YJ]:J.NEAREST,[TK]:J.NEAREST_MIPMAP_NEAREST,[pJ]:J.NEAREST_MIPMAP_LINEAR,[_6]:J.LINEAR,[h7]:J.LINEAR_MIPMAP_NEAREST,[NJ]:J.LINEAR_MIPMAP_LINEAR},F0={[lK]:J.NEVER,[aK]:J.ALWAYS,[cK]:J.LESS,[y$]:J.LEQUAL,[nK]:J.EQUAL,[oK]:J.GEQUAL,[sK]:J.GREATER,[iK]:J.NOTEQUAL};function X0(j,I){if(I.type===X6&&Q.has("OES_texture_float_linear")===!1&&(I.magFilter===_6||I.magFilter===h7||I.magFilter===pJ||I.magFilter===NJ||I.minFilter===_6||I.minFilter===h7||I.minFilter===pJ||I.minFilter===NJ))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(j,J.TEXTURE_WRAP_S,K0[I.wrapS]),J.texParameteri(j,J.TEXTURE_WRAP_T,K0[I.wrapT]),j===J.TEXTURE_3D||j===J.TEXTURE_2D_ARRAY)J.texParameteri(j,J.TEXTURE_WRAP_R,K0[I.wrapR]);if(J.texParameteri(j,J.TEXTURE_MAG_FILTER,Y0[I.magFilter]),J.texParameteri(j,J.TEXTURE_MIN_FILTER,Y0[I.minFilter]),I.compareFunction)J.texParameteri(j,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(j,J.TEXTURE_COMPARE_FUNC,F0[I.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===YJ)return;if(I.minFilter!==pJ&&I.minFilter!==NJ)return;if(I.type===X6&&Q.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||Z.get(I).__currentAnisotropy){let g=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(j,g.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,K.getMaxAnisotropy())),Z.get(I).__currentAnisotropy=I.anisotropy}}}function u(j,I){let g=!1;if(j.__webglInit===void 0)j.__webglInit=!0,I.addEventListener("dispose",B);let Z0=I.source,N0=O.get(Z0);if(N0===void 0)N0={},O.set(Z0,N0);let r=p(I);if(r!==j.__cacheKey){if(N0[r]===void 0)N0[r]={texture:J.createTexture(),usedTimes:0},Y.memory.textures++,g=!0;N0[r].usedTimes++;let y0=N0[j.__cacheKey];if(y0!==void 0){if(N0[j.__cacheKey].usedTimes--,y0.usedTimes===0)k(I)}j.__cacheKey=r,j.__webglTexture=N0[r].texture}return g}function E0(j,I,g){let Z0=J.TEXTURE_2D;if(I.isDataArrayTexture||I.isCompressedArrayTexture)Z0=J.TEXTURE_2D_ARRAY;if(I.isData3DTexture)Z0=J.TEXTURE_3D;let N0=u(j,I),r=I.source;$.bindTexture(Z0,j.__webglTexture,J.TEXTURE0+g);let y0=Z.get(r);if(r.version!==y0.__version||N0===!0){$.activeTexture(J.TEXTURE0+g);let M0=W8.getPrimaries(W8.workingColorSpace),T0=I.colorSpace===I6?null:W8.getPrimaries(I.colorSpace),u0=I.colorSpace===I6||M0===T0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,I.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,I.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,u0);let D0=R(I.image,!1,K.maxTextureSize);D0=k0(I,D0);let w0=U.convert(I.format,I.colorSpace),t0=U.convert(I.type),c0=V(I.internalFormat,w0,t0,I.colorSpace,I.isVideoTexture);X0(Z0,I);let I0,o0=I.mipmaps,r0=I.isVideoTexture!==!0,O8=y0.__version===void 0||N0===!0,b=r.dataReady,O0=S(I,D0);if(I.isDepthTexture){if(c0=z(I.format===uJ,I.type),O8)if(r0)$.texStorage2D(J.TEXTURE_2D,1,c0,D0.width,D0.height);else $.texImage2D(J.TEXTURE_2D,0,c0,D0.width,D0.height,0,w0,t0,null)}else if(I.isDataTexture)if(o0.length>0){if(r0&&O8)$.texStorage2D(J.TEXTURE_2D,O0,c0,o0[0].width,o0[0].height);for(let e=0,J0=o0.length;e<J0;e++)if(I0=o0[e],r0){if(b)$.texSubImage2D(J.TEXTURE_2D,e,0,0,I0.width,I0.height,w0,t0,I0.data)}else $.texImage2D(J.TEXTURE_2D,e,c0,I0.width,I0.height,0,w0,t0,I0.data);I.generateMipmaps=!1}else if(r0){if(O8)$.texStorage2D(J.TEXTURE_2D,O0,c0,D0.width,D0.height);if(b)$.texSubImage2D(J.TEXTURE_2D,0,0,0,D0.width,D0.height,w0,t0,D0.data)}else $.texImage2D(J.TEXTURE_2D,0,c0,D0.width,D0.height,0,w0,t0,D0.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){if(r0&&O8)$.texStorage3D(J.TEXTURE_2D_ARRAY,O0,c0,o0[0].width,o0[0].height,D0.depth);for(let e=0,J0=o0.length;e<J0;e++)if(I0=o0[e],I.format!==y9)if(w0!==null)if(r0){if(b)if(I.layerUpdates.size>0){let L0=XZ(I0.width,I0.height,I.format,I.type);for(let B0 of I.layerUpdates){let a0=I0.data.subarray(B0*L0/I0.data.BYTES_PER_ELEMENT,(B0+1)*L0/I0.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,e,0,0,B0,I0.width,I0.height,1,w0,a0)}I.clearLayerUpdates()}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,e,0,0,0,I0.width,I0.height,D0.depth,w0,I0.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,e,c0,I0.width,I0.height,D0.depth,0,I0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(r0){if(b)$.texSubImage3D(J.TEXTURE_2D_ARRAY,e,0,0,0,I0.width,I0.height,D0.depth,w0,t0,I0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,e,c0,I0.width,I0.height,D0.depth,0,w0,t0,I0.data)}else{if(r0&&O8)$.texStorage2D(J.TEXTURE_2D,O0,c0,o0[0].width,o0[0].height);for(let e=0,J0=o0.length;e<J0;e++)if(I0=o0[e],I.format!==y9)if(w0!==null)if(r0){if(b)$.compressedTexSubImage2D(J.TEXTURE_2D,e,0,0,I0.width,I0.height,w0,I0.data)}else $.compressedTexImage2D(J.TEXTURE_2D,e,c0,I0.width,I0.height,0,I0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(r0){if(b)$.texSubImage2D(J.TEXTURE_2D,e,0,0,I0.width,I0.height,w0,t0,I0.data)}else $.texImage2D(J.TEXTURE_2D,e,c0,I0.width,I0.height,0,w0,t0,I0.data)}else if(I.isDataArrayTexture)if(r0){if(O8)$.texStorage3D(J.TEXTURE_2D_ARRAY,O0,c0,D0.width,D0.height,D0.depth);if(b)if(I.layerUpdates.size>0){let e=XZ(D0.width,D0.height,I.format,I.type);for(let J0 of I.layerUpdates){let L0=D0.data.subarray(J0*e/D0.data.BYTES_PER_ELEMENT,(J0+1)*e/D0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,J0,D0.width,D0.height,1,w0,t0,L0)}I.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,D0.width,D0.height,D0.depth,w0,t0,D0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,c0,D0.width,D0.height,D0.depth,0,w0,t0,D0.data);else if(I.isData3DTexture)if(r0){if(O8)$.texStorage3D(J.TEXTURE_3D,O0,c0,D0.width,D0.height,D0.depth);if(b)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,D0.width,D0.height,D0.depth,w0,t0,D0.data)}else $.texImage3D(J.TEXTURE_3D,0,c0,D0.width,D0.height,D0.depth,0,w0,t0,D0.data);else if(I.isFramebufferTexture){if(O8)if(r0)$.texStorage2D(J.TEXTURE_2D,O0,c0,D0.width,D0.height);else{let{width:e,height:J0}=D0;for(let L0=0;L0<O0;L0++)$.texImage2D(J.TEXTURE_2D,L0,c0,e,J0,0,w0,t0,null),e>>=1,J0>>=1}}else if(o0.length>0){if(r0&&O8){let e=P0(o0[0]);$.texStorage2D(J.TEXTURE_2D,O0,c0,e.width,e.height)}for(let e=0,J0=o0.length;e<J0;e++)if(I0=o0[e],r0){if(b)$.texSubImage2D(J.TEXTURE_2D,e,0,0,w0,t0,I0)}else $.texImage2D(J.TEXTURE_2D,e,c0,w0,t0,I0);I.generateMipmaps=!1}else if(r0){if(O8){let e=P0(D0);$.texStorage2D(J.TEXTURE_2D,O0,c0,e.width,e.height)}if(b)$.texSubImage2D(J.TEXTURE_2D,0,0,0,w0,t0,D0)}else $.texImage2D(J.TEXTURE_2D,0,c0,w0,t0,D0);if(D(I))F(Z0);if(y0.__version=r.version,I.onUpdate)I.onUpdate(I)}j.__version=I.version}function _0(j,I,g){if(I.image.length!==6)return;let Z0=u(j,I),N0=I.source;$.bindTexture(J.TEXTURE_CUBE_MAP,j.__webglTexture,J.TEXTURE0+g);let r=Z.get(N0);if(N0.version!==r.__version||Z0===!0){$.activeTexture(J.TEXTURE0+g);let y0=W8.getPrimaries(W8.workingColorSpace),M0=I.colorSpace===I6?null:W8.getPrimaries(I.colorSpace),T0=I.colorSpace===I6||y0===M0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,I.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,I.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,T0);let u0=I.isCompressedTexture||I.image[0].isCompressedTexture,D0=I.image[0]&&I.image[0].isDataTexture,w0=[];for(let J0=0;J0<6;J0++){if(!u0&&!D0)w0[J0]=R(I.image[J0],!0,K.maxCubemapSize);else w0[J0]=D0?I.image[J0].image:I.image[J0];w0[J0]=k0(I,w0[J0])}let t0=w0[0],c0=U.convert(I.format,I.colorSpace),I0=U.convert(I.type),o0=V(I.internalFormat,c0,I0,I.colorSpace),r0=I.isVideoTexture!==!0,O8=r.__version===void 0||Z0===!0,b=N0.dataReady,O0=S(I,t0);X0(J.TEXTURE_CUBE_MAP,I);let e;if(u0){if(r0&&O8)$.texStorage2D(J.TEXTURE_CUBE_MAP,O0,o0,t0.width,t0.height);for(let J0=0;J0<6;J0++){e=w0[J0].mipmaps;for(let L0=0;L0<e.length;L0++){let B0=e[L0];if(I.format!==y9)if(c0!==null)if(r0){if(b)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,L0,0,0,B0.width,B0.height,c0,B0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,L0,o0,B0.width,B0.height,0,B0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(r0){if(b)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,L0,0,0,B0.width,B0.height,c0,I0,B0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,L0,o0,B0.width,B0.height,0,c0,I0,B0.data)}}}else{if(e=I.mipmaps,r0&&O8){if(e.length>0)O0++;let J0=P0(w0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,O0,o0,J0.width,J0.height)}for(let J0=0;J0<6;J0++)if(D0){if(r0){if(b)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,0,0,0,w0[J0].width,w0[J0].height,c0,I0,w0[J0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,0,o0,w0[J0].width,w0[J0].height,0,c0,I0,w0[J0].data);for(let L0=0;L0<e.length;L0++){let a0=e[L0].image[J0].image;if(r0){if(b)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,L0+1,0,0,a0.width,a0.height,c0,I0,a0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,L0+1,o0,a0.width,a0.height,0,c0,I0,a0.data)}}else{if(r0){if(b)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,0,0,0,c0,I0,w0[J0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,0,o0,c0,I0,w0[J0]);for(let L0=0;L0<e.length;L0++){let B0=e[L0];if(r0){if(b)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,L0+1,0,0,c0,I0,B0.image[J0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,L0+1,o0,c0,I0,B0.image[J0])}}}if(D(I))F(J.TEXTURE_CUBE_MAP);if(r.__version=N0.version,I.onUpdate)I.onUpdate(I)}j.__version=I.version}function W0(j,I,g,Z0,N0,r){let y0=U.convert(g.format,g.colorSpace),M0=U.convert(g.type),T0=V(g.internalFormat,y0,M0,g.colorSpace),u0=Z.get(I),D0=Z.get(g);if(D0.__renderTarget=I,!u0.__hasExternalTextures){let w0=Math.max(1,I.width>>r),t0=Math.max(1,I.height>>r);if(N0===J.TEXTURE_3D||N0===J.TEXTURE_2D_ARRAY)$.texImage3D(N0,r,T0,w0,t0,I.depth,0,y0,M0,null);else $.texImage2D(N0,r,T0,w0,t0,0,y0,M0,null)}if($.bindFramebuffer(J.FRAMEBUFFER,j),Q0(I))N.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Z0,N0,D0.__webglTexture,0,$0(I));else if(N0===J.TEXTURE_2D||N0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&N0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Z0,N0,D0.__webglTexture,r);$.bindFramebuffer(J.FRAMEBUFFER,null)}function U0(j,I,g){if(J.bindRenderbuffer(J.RENDERBUFFER,j),I.depthBuffer){let Z0=I.depthTexture,N0=Z0&&Z0.isDepthTexture?Z0.type:null,r=z(I.stencilBuffer,N0),y0=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,M0=$0(I);if(Q0(I))N.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,M0,r,I.width,I.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,M0,r,I.width,I.height);else J.renderbufferStorage(J.RENDERBUFFER,r,I.width,I.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,y0,J.RENDERBUFFER,j)}else{let Z0=I.textures;for(let N0=0;N0<Z0.length;N0++){let r=Z0[N0],y0=U.convert(r.format,r.colorSpace),M0=U.convert(r.type),T0=V(r.internalFormat,y0,M0,r.colorSpace),u0=$0(I);if(g&&Q0(I)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,u0,T0,I.width,I.height);else if(Q0(I))N.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,u0,T0,I.width,I.height);else J.renderbufferStorage(J.RENDERBUFFER,T0,I.width,I.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function R0(j,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if($.bindFramebuffer(J.FRAMEBUFFER,j),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z0=Z.get(I.depthTexture);if(Z0.__renderTarget=I,!Z0.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0;n(I.depthTexture,0);let N0=Z0.__webglTexture,r=$0(I);if(I.depthTexture.format===g7)if(Q0(I))N.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,N0,0,r);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,N0,0);else if(I.depthTexture.format===uJ)if(Q0(I))N.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,N0,0,r);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,N0,0);else throw new Error("Unknown depthTexture format")}function h0(j){let I=Z.get(j),g=j.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==j.depthTexture){let Z0=j.depthTexture;if(I.__depthDisposeCallback)I.__depthDisposeCallback();if(Z0){let N0=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Z0.removeEventListener("dispose",N0)};Z0.addEventListener("dispose",N0),I.__depthDisposeCallback=N0}I.__boundDepthTexture=Z0}if(j.depthTexture&&!I.__autoAllocateDepthBuffer){if(g)throw new Error("target.depthTexture not supported in Cube render targets");R0(I.__webglFramebuffer,j)}else if(g){I.__webglDepthbuffer=[];for(let Z0=0;Z0<6;Z0++)if($.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer[Z0]),I.__webglDepthbuffer[Z0]===void 0)I.__webglDepthbuffer[Z0]=J.createRenderbuffer(),U0(I.__webglDepthbuffer[Z0],j,!1);else{let N0=j.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,r=I.__webglDepthbuffer[Z0];J.bindRenderbuffer(J.RENDERBUFFER,r),J.framebufferRenderbuffer(J.FRAMEBUFFER,N0,J.RENDERBUFFER,r)}}else if($.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=J.createRenderbuffer(),U0(I.__webglDepthbuffer,j,!1);else{let Z0=j.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,N0=I.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,N0),J.framebufferRenderbuffer(J.FRAMEBUFFER,Z0,J.RENDERBUFFER,N0)}$.bindFramebuffer(J.FRAMEBUFFER,null)}function v0(j,I,g){let Z0=Z.get(j);if(I!==void 0)W0(Z0.__webglFramebuffer,j,j.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(g!==void 0)h0(j)}function a(j){let I=j.texture,g=Z.get(j),Z0=Z.get(I);j.addEventListener("dispose",C);let N0=j.textures,r=j.isWebGLCubeRenderTarget===!0,y0=N0.length>1;if(!y0){if(Z0.__webglTexture===void 0)Z0.__webglTexture=J.createTexture();Z0.__version=I.version,Y.memory.textures++}if(r){g.__webglFramebuffer=[];for(let M0=0;M0<6;M0++)if(I.mipmaps&&I.mipmaps.length>0){g.__webglFramebuffer[M0]=[];for(let T0=0;T0<I.mipmaps.length;T0++)g.__webglFramebuffer[M0][T0]=J.createFramebuffer()}else g.__webglFramebuffer[M0]=J.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){g.__webglFramebuffer=[];for(let M0=0;M0<I.mipmaps.length;M0++)g.__webglFramebuffer[M0]=J.createFramebuffer()}else g.__webglFramebuffer=J.createFramebuffer();if(y0)for(let M0=0,T0=N0.length;M0<T0;M0++){let u0=Z.get(N0[M0]);if(u0.__webglTexture===void 0)u0.__webglTexture=J.createTexture(),Y.memory.textures++}if(j.samples>0&&Q0(j)===!1){g.__webglMultisampledFramebuffer=J.createFramebuffer(),g.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,g.__webglMultisampledFramebuffer);for(let M0=0;M0<N0.length;M0++){let T0=N0[M0];g.__webglColorRenderbuffer[M0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,g.__webglColorRenderbuffer[M0]);let u0=U.convert(T0.format,T0.colorSpace),D0=U.convert(T0.type),w0=V(T0.internalFormat,u0,D0,T0.colorSpace,j.isXRRenderTarget===!0),t0=$0(j);J.renderbufferStorageMultisample(J.RENDERBUFFER,t0,w0,j.width,j.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+M0,J.RENDERBUFFER,g.__webglColorRenderbuffer[M0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),j.depthBuffer)g.__webglDepthRenderbuffer=J.createRenderbuffer(),U0(g.__webglDepthRenderbuffer,j,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(r){$.bindTexture(J.TEXTURE_CUBE_MAP,Z0.__webglTexture),X0(J.TEXTURE_CUBE_MAP,I);for(let M0=0;M0<6;M0++)if(I.mipmaps&&I.mipmaps.length>0)for(let T0=0;T0<I.mipmaps.length;T0++)W0(g.__webglFramebuffer[M0][T0],j,I,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,T0);else W0(g.__webglFramebuffer[M0],j,I,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0);if(D(I))F(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(y0){for(let M0=0,T0=N0.length;M0<T0;M0++){let u0=N0[M0],D0=Z.get(u0);if($.bindTexture(J.TEXTURE_2D,D0.__webglTexture),X0(J.TEXTURE_2D,u0),W0(g.__webglFramebuffer,j,u0,J.COLOR_ATTACHMENT0+M0,J.TEXTURE_2D,0),D(u0))F(J.TEXTURE_2D)}$.unbindTexture()}else{let M0=J.TEXTURE_2D;if(j.isWebGL3DRenderTarget||j.isWebGLArrayRenderTarget)M0=j.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(M0,Z0.__webglTexture),X0(M0,I),I.mipmaps&&I.mipmaps.length>0)for(let T0=0;T0<I.mipmaps.length;T0++)W0(g.__webglFramebuffer[T0],j,I,J.COLOR_ATTACHMENT0,M0,T0);else W0(g.__webglFramebuffer,j,I,J.COLOR_ATTACHMENT0,M0,0);if(D(I))F(M0);$.unbindTexture()}if(j.depthBuffer)h0(j)}function q0(j){let I=j.textures;for(let g=0,Z0=I.length;g<Z0;g++){let N0=I[g];if(D(N0)){let r=M(j),y0=Z.get(N0).__webglTexture;$.bindTexture(r,y0),F(r),$.unbindTexture()}}}let w=[],z0=[];function t(j){if(j.samples>0){if(Q0(j)===!1){let{textures:I,width:g,height:Z0}=j,N0=J.COLOR_BUFFER_BIT,r=j.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,y0=Z.get(j),M0=I.length>1;if(M0)for(let T0=0;T0<I.length;T0++)$.bindFramebuffer(J.FRAMEBUFFER,y0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+T0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,y0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+T0,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,y0.__webglMultisampledFramebuffer),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,y0.__webglFramebuffer);for(let T0=0;T0<I.length;T0++){if(j.resolveDepthBuffer){if(j.depthBuffer)N0|=J.DEPTH_BUFFER_BIT;if(j.stencilBuffer&&j.resolveStencilBuffer)N0|=J.STENCIL_BUFFER_BIT}if(M0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,y0.__webglColorRenderbuffer[T0]);let u0=Z.get(I[T0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,u0,0)}if(J.blitFramebuffer(0,0,g,Z0,0,0,g,Z0,N0,J.NEAREST),X===!0){if(w.length=0,z0.length=0,w.push(J.COLOR_ATTACHMENT0+T0),j.depthBuffer&&j.resolveDepthBuffer===!1)w.push(r),z0.push(r),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,z0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,w)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),M0)for(let T0=0;T0<I.length;T0++){$.bindFramebuffer(J.FRAMEBUFFER,y0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+T0,J.RENDERBUFFER,y0.__webglColorRenderbuffer[T0]);let u0=Z.get(I[T0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,y0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+T0,J.TEXTURE_2D,u0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,y0.__webglMultisampledFramebuffer)}else if(j.depthBuffer&&j.resolveDepthBuffer===!1&&X){let I=j.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[I])}}}function $0(j){return Math.min(K.maxSamples,j.samples)}function Q0(j){let I=Z.get(j);return j.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function g0(j){let I=Y.render.frame;if(E.get(j)!==I)E.set(j,I),j.update()}function k0(j,I){let{colorSpace:g,format:Z0,type:N0}=j;if(j.isCompressedTexture===!0||j.isVideoTexture===!0)return I;if(g!==lJ&&g!==I6)if(W8.getTransfer(g)===L8){if(Z0!==y9||N0!==q6)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",g);return I}function P0(j){if(typeof HTMLImageElement!=="undefined"&&j instanceof HTMLImageElement)q.width=j.naturalWidth||j.width,q.height=j.naturalHeight||j.height;else if(typeof VideoFrame!=="undefined"&&j instanceof VideoFrame)q.width=j.displayWidth,q.height=j.displayHeight;else q.width=j.width,q.height=j.height;return q}this.allocateTextureUnit=f,this.resetTextureUnits=y,this.setTexture2D=n,this.setTexture2DArray=d,this.setTexture3D=o,this.setTextureCube=l,this.rebindTextures=v0,this.setupRenderTarget=a,this.updateRenderTargetMipmap=q0,this.updateMultisampleRenderTarget=t,this.setupDepthRenderbuffer=h0,this.setupFrameBufferTexture=W0,this.useMultisampledRTT=Q0}function RE(J,Q){function $(Z,K=I6){let U,Y=W8.getTransfer(K);if(Z===q6)return J.UNSIGNED_BYTE;if(Z===Q$)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===$$)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===yK)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===SK)return J.BYTE;if(Z===jK)return J.SHORT;if(Z===mJ)return J.UNSIGNED_SHORT;if(Z===J$)return J.INT;if(Z===qJ)return J.UNSIGNED_INT;if(Z===X6)return J.FLOAT;if(Z===dJ)return J.HALF_FLOAT;if(Z===vK)return J.ALPHA;if(Z===fK)return J.RGB;if(Z===y9)return J.RGBA;if(Z===bK)return J.LUMINANCE;if(Z===xK)return J.LUMINANCE_ALPHA;if(Z===g7)return J.DEPTH_COMPONENT;if(Z===uJ)return J.DEPTH_STENCIL;if(Z===hK)return J.RED;if(Z===Z$)return J.RED_INTEGER;if(Z===gK)return J.RG;if(Z===K$)return J.RG_INTEGER;if(Z===U$)return J.RGBA_INTEGER;if(Z===p7||Z===m7||Z===d7||Z===u7)if(Y===L8)if(U=Q.get("WEBGL_compressed_texture_s3tc_srgb"),U!==null){if(Z===p7)return U.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===m7)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===d7)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===u7)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(U=Q.get("WEBGL_compressed_texture_s3tc"),U!==null){if(Z===p7)return U.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===m7)return U.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===d7)return U.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===u7)return U.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===Y$||Z===N$||Z===q$||Z===X$)if(U=Q.get("WEBGL_compressed_texture_pvrtc"),U!==null){if(Z===Y$)return U.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===N$)return U.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===q$)return U.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===X$)return U.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===E$||Z===W$||Z===O$)if(U=Q.get("WEBGL_compressed_texture_etc"),U!==null){if(Z===E$||Z===W$)return Y===L8?U.COMPRESSED_SRGB8_ETC2:U.COMPRESSED_RGB8_ETC2;if(Z===O$)return Y===L8?U.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:U.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(Z===H$||Z===D$||Z===F$||Z===R$||Z===G$||Z===V$||Z===k$||Z===M$||Z===z$||Z===_$||Z===I$||Z===L$||Z===B$||Z===C$)if(U=Q.get("WEBGL_compressed_texture_astc"),U!==null){if(Z===H$)return Y===L8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:U.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===D$)return Y===L8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:U.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===F$)return Y===L8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:U.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===R$)return Y===L8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:U.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===G$)return Y===L8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:U.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===V$)return Y===L8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:U.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===k$)return Y===L8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:U.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===M$)return Y===L8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:U.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===z$)return Y===L8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:U.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===_$)return Y===L8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:U.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===I$)return Y===L8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:U.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===L$)return Y===L8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:U.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===B$)return Y===L8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:U.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===C$)return Y===L8?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:U.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===l7||Z===P$||Z===w$)if(U=Q.get("EXT_texture_compression_bptc"),U!==null){if(Z===l7)return Y===L8?U.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:U.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===P$)return U.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===w$)return U.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===pK||Z===A$||Z===T$||Z===S$)if(U=Q.get("EXT_texture_compression_rgtc"),U!==null){if(Z===l7)return U.COMPRESSED_RED_RGTC1_EXT;if(Z===A$)return U.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===T$)return U.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===S$)return U.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===XJ)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var GE={type:"move"};class HQ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new m0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new m0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new m0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,U=null,Y=this._targetRay,N=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){U=!0;for(let G of J.hand.values()){let R=Q.getJointPose(G,$),D=this._getHandJoint(X,G);if(R!==null)D.matrix.fromArray(R.transform.matrix),D.matrix.decompose(D.position,D.rotation,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=R.radius;D.visible=R!==null}let q=X.joints["index-finger-tip"],E=X.joints["thumb-tip"],W=q.position.distanceTo(E.position),O=0.02,H=0.005;if(X.inputState.pinching&&W>O+H)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&W<=O-H)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(N!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(N.matrix.fromArray(K.transform.matrix),N.matrix.decompose(N.position,N.rotation,N.scale),N.matrixWorldNeedsUpdate=!0,K.linearVelocity)N.hasLinearVelocity=!0,N.linearVelocity.copy(K.linearVelocity);else N.hasLinearVelocity=!1;if(K.angularVelocity)N.hasAngularVelocity=!0,N.angularVelocity.copy(K.angularVelocity);else N.hasAngularVelocity=!1}}if(Y!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(GE)}}}if(Y!==null)Y.visible=Z!==null;if(N!==null)N.visible=K!==null;if(X!==null)X.visible=U!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new m0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var VE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kE=`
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

}`;class cU{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q,$){if(this.texture===null){let Z=new e8,K=J.properties.get(Z);if(K.__webglTexture=Q.texture,Q.depthNear!==$.depthNear||Q.depthFar!==$.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new v9({vertexShader:VE,fragmentShader:kE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new T(new D8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nU extends i9{constructor(J,Q){super();let $=this,Z=null,K=1,U=null,Y="local-floor",N=1,X=null,q=null,E=null,W=null,O=null,H=null,G=new cU,R=Q.getContextAttributes(),D=null,F=null,M=[],V=[],z=new V0,S=null,B=new s8;B.viewport=new R8;let C=new s8;C.viewport=new R8;let v=[B,C],k=new YZ,_=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(u){let E0=M[u];if(E0===void 0)E0=new HQ,M[u]=E0;return E0.getTargetRaySpace()},this.getControllerGrip=function(u){let E0=M[u];if(E0===void 0)E0=new HQ,M[u]=E0;return E0.getGripSpace()},this.getHand=function(u){let E0=M[u];if(E0===void 0)E0=new HQ,M[u]=E0;return E0.getHandSpace()};function y(u){let E0=V.indexOf(u.inputSource);if(E0===-1)return;let _0=M[E0];if(_0!==void 0)_0.update(u.inputSource,u.frame,X||U),_0.dispatchEvent({type:u.type,data:u.inputSource})}function f(){Z.removeEventListener("select",y),Z.removeEventListener("selectstart",y),Z.removeEventListener("selectend",y),Z.removeEventListener("squeeze",y),Z.removeEventListener("squeezestart",y),Z.removeEventListener("squeezeend",y),Z.removeEventListener("end",f),Z.removeEventListener("inputsourceschange",p);for(let u=0;u<M.length;u++){let E0=V[u];if(E0===null)continue;V[u]=null,M[u].disconnect(E0)}_=null,A=null,G.reset(),J.setRenderTarget(D),O=null,W=null,E=null,Z=null,F=null,X0.stop(),$.isPresenting=!1,J.setPixelRatio(S),J.setSize(z.width,z.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(u){if(K=u,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(u){if(Y=u,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||U},this.setReferenceSpace=function(u){X=u},this.getBaseLayer=function(){return W!==null?W:O},this.getBinding=function(){return E},this.getFrame=function(){return H},this.getSession=function(){return Z},this.setSession=async function(u){if(Z=u,Z!==null){if(D=J.getRenderTarget(),Z.addEventListener("select",y),Z.addEventListener("selectstart",y),Z.addEventListener("selectend",y),Z.addEventListener("squeeze",y),Z.addEventListener("squeezestart",y),Z.addEventListener("squeezeend",y),Z.addEventListener("end",f),Z.addEventListener("inputsourceschange",p),R.xrCompatible!==!0)await Q.makeXRCompatible();if(S=J.getPixelRatio(),J.getSize(z),!(Z.enabledFeatures!==void 0&&Z.enabledFeatures.includes("layers"))){let _0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:K};O=new XRWebGLLayer(Z,Q,_0),Z.updateRenderState({baseLayer:O}),J.setPixelRatio(1),J.setSize(O.framebufferWidth,O.framebufferHeight,!1),F=new o9(O.framebufferWidth,O.framebufferHeight,{format:y9,type:q6,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil})}else{let _0=null,W0=null,U0=null;if(R.depth)U0=R.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,_0=R.stencil?uJ:g7,W0=R.stencil?XJ:qJ;let R0={colorFormat:Q.RGBA8,depthFormat:U0,scaleFactor:K};E=new XRWebGLBinding(Z,Q),W=E.createProjectionLayer(R0),Z.updateRenderState({layers:[W]}),J.setPixelRatio(1),J.setSize(W.textureWidth,W.textureHeight,!1),F=new o9(W.textureWidth,W.textureHeight,{format:y9,type:q6,depthTexture:new e7(W.textureWidth,W.textureHeight,W0,void 0,void 0,void 0,void 0,void 0,void 0,_0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:W.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(N),X=null,U=await Z.requestReferenceSpace(Y),X0.setContext(Z),X0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return G.getDepthTexture()};function p(u){for(let E0=0;E0<u.removed.length;E0++){let _0=u.removed[E0],W0=V.indexOf(_0);if(W0>=0)V[W0]=null,M[W0].disconnect(_0)}for(let E0=0;E0<u.added.length;E0++){let _0=u.added[E0],W0=V.indexOf(_0);if(W0===-1){for(let R0=0;R0<M.length;R0++)if(R0>=V.length){V.push(_0),W0=R0;break}else if(V[R0]===null){V[R0]=_0,W0=R0;break}if(W0===-1)break}let U0=M[W0];if(U0)U0.connect(_0)}}let n=new P,d=new P;function o(u,E0,_0){n.setFromMatrixPosition(E0.matrixWorld),d.setFromMatrixPosition(_0.matrixWorld);let W0=n.distanceTo(d),U0=E0.projectionMatrix.elements,R0=_0.projectionMatrix.elements,h0=U0[14]/(U0[10]-1),v0=U0[14]/(U0[10]+1),a=(U0[9]+1)/U0[5],q0=(U0[9]-1)/U0[5],w=(U0[8]-1)/U0[0],z0=(R0[8]+1)/R0[0],t=h0*w,$0=h0*z0,Q0=W0/(-w+z0),g0=Q0*-w;if(E0.matrixWorld.decompose(u.position,u.quaternion,u.scale),u.translateX(g0),u.translateZ(Q0),u.matrixWorld.compose(u.position,u.quaternion,u.scale),u.matrixWorldInverse.copy(u.matrixWorld).invert(),U0[10]===-1)u.projectionMatrix.copy(E0.projectionMatrix),u.projectionMatrixInverse.copy(E0.projectionMatrixInverse);else{let k0=h0+Q0,P0=v0+Q0,j=t-g0,I=$0+(W0-g0),g=a*v0/P0*k0,Z0=q0*v0/P0*k0;u.projectionMatrix.makePerspective(j,I,g,Z0,k0,P0),u.projectionMatrixInverse.copy(u.projectionMatrix).invert()}}function l(u,E0){if(E0===null)u.matrixWorld.copy(u.matrix);else u.matrixWorld.multiplyMatrices(E0.matrixWorld,u.matrix);u.matrixWorldInverse.copy(u.matrixWorld).invert()}this.updateCamera=function(u){if(Z===null)return;let{near:E0,far:_0}=u;if(G.texture!==null){if(G.depthNear>0)E0=G.depthNear;if(G.depthFar>0)_0=G.depthFar}if(k.near=C.near=B.near=E0,k.far=C.far=B.far=_0,_!==k.near||A!==k.far)Z.updateRenderState({depthNear:k.near,depthFar:k.far}),_=k.near,A=k.far;B.layers.mask=u.layers.mask|2,C.layers.mask=u.layers.mask|4,k.layers.mask=B.layers.mask|C.layers.mask;let W0=u.parent,U0=k.cameras;l(k,W0);for(let R0=0;R0<U0.length;R0++)l(U0[R0],W0);if(U0.length===2)o(k,B,C);else k.projectionMatrix.copy(B.projectionMatrix);K0(u,k,W0)};function K0(u,E0,_0){if(_0===null)u.matrix.copy(E0.matrixWorld);else u.matrix.copy(_0.matrixWorld),u.matrix.invert(),u.matrix.multiply(E0.matrixWorld);if(u.matrix.decompose(u.position,u.quaternion,u.scale),u.updateMatrixWorld(!0),u.projectionMatrix.copy(E0.projectionMatrix),u.projectionMatrixInverse.copy(E0.projectionMatrixInverse),u.isPerspectiveCamera)u.fov=k6*2*Math.atan(1/u.projectionMatrix.elements[5]),u.zoom=1}this.getCamera=function(){return k},this.getFoveation=function(){if(W===null&&O===null)return;return N},this.setFoveation=function(u){if(N=u,W!==null)W.fixedFoveation=u;if(O!==null&&O.fixedFoveation!==void 0)O.fixedFoveation=u},this.hasDepthSensing=function(){return G.texture!==null},this.getDepthSensingMesh=function(){return G.getMesh(k)};let Y0=null;function F0(u,E0){if(q=E0.getViewerPose(X||U),H=E0,q!==null){let _0=q.views;if(O!==null)J.setRenderTargetFramebuffer(F,O.framebuffer),J.setRenderTarget(F);let W0=!1;if(_0.length!==k.cameras.length)k.cameras.length=0,W0=!0;for(let R0=0;R0<_0.length;R0++){let h0=_0[R0],v0=null;if(O!==null)v0=O.getViewport(h0);else{let q0=E.getViewSubImage(W,h0);if(v0=q0.viewport,R0===0)J.setRenderTargetTextures(F,q0.colorTexture,W.ignoreDepthValues?void 0:q0.depthStencilTexture),J.setRenderTarget(F)}let a=v[R0];if(a===void 0)a=new s8,a.layers.enable(R0),a.viewport=new R8,v[R0]=a;if(a.matrix.fromArray(h0.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.projectionMatrix.fromArray(h0.projectionMatrix),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.viewport.set(v0.x,v0.y,v0.width,v0.height),R0===0)k.matrix.copy(a.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale);if(W0===!0)k.cameras.push(a)}let U0=Z.enabledFeatures;if(U0&&U0.includes("depth-sensing")){let R0=E.getDepthInformation(_0[0]);if(R0&&R0.isValid&&R0.texture)G.init(J,R0,Z.renderState)}}for(let _0=0;_0<M.length;_0++){let W0=V[_0],U0=M[_0];if(W0!==null&&U0!==void 0)U0.update(W0,E0,X||U)}if(Y0)Y0(u,E0);if(E0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:E0});H=null}let X0=new fU;X0.setAnimationLoop(F0),this.setAnimationLoop=function(u){Y0=u},this.dispose=function(){}}}var y6=new C9,ME=new H8;function zE(J,Q){function $(D,F){if(D.matrixAutoUpdate===!0)D.updateMatrix();F.value.copy(D.matrix)}function Z(D,F){if(F.color.getRGB(D.fogColor.value,m$(J)),F.isFog)D.fogNear.value=F.near,D.fogFar.value=F.far;else if(F.isFogExp2)D.fogDensity.value=F.density}function K(D,F,M,V,z){if(F.isMeshBasicMaterial)U(D,F);else if(F.isMeshLambertMaterial)U(D,F);else if(F.isMeshToonMaterial)U(D,F),W(D,F);else if(F.isMeshPhongMaterial)U(D,F),E(D,F);else if(F.isMeshStandardMaterial){if(U(D,F),O(D,F),F.isMeshPhysicalMaterial)H(D,F,z)}else if(F.isMeshMatcapMaterial)U(D,F),G(D,F);else if(F.isMeshDepthMaterial)U(D,F);else if(F.isMeshDistanceMaterial)U(D,F),R(D,F);else if(F.isMeshNormalMaterial)U(D,F);else if(F.isLineBasicMaterial){if(Y(D,F),F.isLineDashedMaterial)N(D,F)}else if(F.isPointsMaterial)X(D,F,M,V);else if(F.isSpriteMaterial)q(D,F);else if(F.isShadowMaterial)D.color.value.copy(F.color),D.opacity.value=F.opacity;else if(F.isShaderMaterial)F.uniformsNeedUpdate=!1}function U(D,F){if(D.opacity.value=F.opacity,F.color)D.diffuse.value.copy(F.color);if(F.emissive)D.emissive.value.copy(F.emissive).multiplyScalar(F.emissiveIntensity);if(F.map)D.map.value=F.map,$(F.map,D.mapTransform);if(F.alphaMap)D.alphaMap.value=F.alphaMap,$(F.alphaMap,D.alphaMapTransform);if(F.bumpMap){if(D.bumpMap.value=F.bumpMap,$(F.bumpMap,D.bumpMapTransform),D.bumpScale.value=F.bumpScale,F.side===$9)D.bumpScale.value*=-1}if(F.normalMap){if(D.normalMap.value=F.normalMap,$(F.normalMap,D.normalMapTransform),D.normalScale.value.copy(F.normalScale),F.side===$9)D.normalScale.value.negate()}if(F.displacementMap)D.displacementMap.value=F.displacementMap,$(F.displacementMap,D.displacementMapTransform),D.displacementScale.value=F.displacementScale,D.displacementBias.value=F.displacementBias;if(F.emissiveMap)D.emissiveMap.value=F.emissiveMap,$(F.emissiveMap,D.emissiveMapTransform);if(F.specularMap)D.specularMap.value=F.specularMap,$(F.specularMap,D.specularMapTransform);if(F.alphaTest>0)D.alphaTest.value=F.alphaTest;let M=Q.get(F),V=M.envMap,z=M.envMapRotation;if(V){if(D.envMap.value=V,y6.copy(z),y6.x*=-1,y6.y*=-1,y6.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1)y6.y*=-1,y6.z*=-1;D.envMapRotation.value.setFromMatrix4(ME.makeRotationFromEuler(y6)),D.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,D.reflectivity.value=F.reflectivity,D.ior.value=F.ior,D.refractionRatio.value=F.refractionRatio}if(F.lightMap)D.lightMap.value=F.lightMap,D.lightMapIntensity.value=F.lightMapIntensity,$(F.lightMap,D.lightMapTransform);if(F.aoMap)D.aoMap.value=F.aoMap,D.aoMapIntensity.value=F.aoMapIntensity,$(F.aoMap,D.aoMapTransform)}function Y(D,F){if(D.diffuse.value.copy(F.color),D.opacity.value=F.opacity,F.map)D.map.value=F.map,$(F.map,D.mapTransform)}function N(D,F){D.dashSize.value=F.dashSize,D.totalSize.value=F.dashSize+F.gapSize,D.scale.value=F.scale}function X(D,F,M,V){if(D.diffuse.value.copy(F.color),D.opacity.value=F.opacity,D.size.value=F.size*M,D.scale.value=V*0.5,F.map)D.map.value=F.map,$(F.map,D.uvTransform);if(F.alphaMap)D.alphaMap.value=F.alphaMap,$(F.alphaMap,D.alphaMapTransform);if(F.alphaTest>0)D.alphaTest.value=F.alphaTest}function q(D,F){if(D.diffuse.value.copy(F.color),D.opacity.value=F.opacity,D.rotation.value=F.rotation,F.map)D.map.value=F.map,$(F.map,D.mapTransform);if(F.alphaMap)D.alphaMap.value=F.alphaMap,$(F.alphaMap,D.alphaMapTransform);if(F.alphaTest>0)D.alphaTest.value=F.alphaTest}function E(D,F){D.specular.value.copy(F.specular),D.shininess.value=Math.max(F.shininess,0.0001)}function W(D,F){if(F.gradientMap)D.gradientMap.value=F.gradientMap}function O(D,F){if(D.metalness.value=F.metalness,F.metalnessMap)D.metalnessMap.value=F.metalnessMap,$(F.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=F.roughness,F.roughnessMap)D.roughnessMap.value=F.roughnessMap,$(F.roughnessMap,D.roughnessMapTransform);if(F.envMap)D.envMapIntensity.value=F.envMapIntensity}function H(D,F,M){if(D.ior.value=F.ior,F.sheen>0){if(D.sheenColor.value.copy(F.sheenColor).multiplyScalar(F.sheen),D.sheenRoughness.value=F.sheenRoughness,F.sheenColorMap)D.sheenColorMap.value=F.sheenColorMap,$(F.sheenColorMap,D.sheenColorMapTransform);if(F.sheenRoughnessMap)D.sheenRoughnessMap.value=F.sheenRoughnessMap,$(F.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(F.clearcoat>0){if(D.clearcoat.value=F.clearcoat,D.clearcoatRoughness.value=F.clearcoatRoughness,F.clearcoatMap)D.clearcoatMap.value=F.clearcoatMap,$(F.clearcoatMap,D.clearcoatMapTransform);if(F.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=F.clearcoatRoughnessMap,$(F.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(F.clearcoatNormalMap){if(D.clearcoatNormalMap.value=F.clearcoatNormalMap,$(F.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(F.clearcoatNormalScale),F.side===$9)D.clearcoatNormalScale.value.negate()}}if(F.dispersion>0)D.dispersion.value=F.dispersion;if(F.iridescence>0){if(D.iridescence.value=F.iridescence,D.iridescenceIOR.value=F.iridescenceIOR,D.iridescenceThicknessMinimum.value=F.iridescenceThicknessRange[0],D.iridescenceThicknessMaximum.value=F.iridescenceThicknessRange[1],F.iridescenceMap)D.iridescenceMap.value=F.iridescenceMap,$(F.iridescenceMap,D.iridescenceMapTransform);if(F.iridescenceThicknessMap)D.iridescenceThicknessMap.value=F.iridescenceThicknessMap,$(F.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(F.transmission>0){if(D.transmission.value=F.transmission,D.transmissionSamplerMap.value=M.texture,D.transmissionSamplerSize.value.set(M.width,M.height),F.transmissionMap)D.transmissionMap.value=F.transmissionMap,$(F.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=F.thickness,F.thicknessMap)D.thicknessMap.value=F.thicknessMap,$(F.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=F.attenuationDistance,D.attenuationColor.value.copy(F.attenuationColor)}if(F.anisotropy>0){if(D.anisotropyVector.value.set(F.anisotropy*Math.cos(F.anisotropyRotation),F.anisotropy*Math.sin(F.anisotropyRotation)),F.anisotropyMap)D.anisotropyMap.value=F.anisotropyMap,$(F.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=F.specularIntensity,D.specularColor.value.copy(F.specularColor),F.specularColorMap)D.specularColorMap.value=F.specularColorMap,$(F.specularColorMap,D.specularColorMapTransform);if(F.specularIntensityMap)D.specularIntensityMap.value=F.specularIntensityMap,$(F.specularIntensityMap,D.specularIntensityMapTransform)}function G(D,F){if(F.matcap)D.matcap.value=F.matcap}function R(D,F){let M=Q.get(F).light;D.referencePosition.value.setFromMatrixPosition(M.matrixWorld),D.nearDistance.value=M.shadow.camera.near,D.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function _E(J,Q,$,Z){let K={},U={},Y=[],N=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function X(M,V){let z=V.program;Z.uniformBlockBinding(M,z)}function q(M,V){let z=K[M.id];if(z===void 0)G(M),z=E(M),K[M.id]=z,M.addEventListener("dispose",D);let S=V.program;Z.updateUBOMapping(M,S);let B=Q.render.frame;if(U[M.id]!==B)O(M),U[M.id]=B}function E(M){let V=W();M.__bindingPointIndex=V;let z=J.createBuffer(),S=M.__size,B=M.usage;return J.bindBuffer(J.UNIFORM_BUFFER,z),J.bufferData(J.UNIFORM_BUFFER,S,B),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,V,z),z}function W(){for(let M=0;M<N;M++)if(Y.indexOf(M)===-1)return Y.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function O(M){let V=K[M.id],z=M.uniforms,S=M.__cache;J.bindBuffer(J.UNIFORM_BUFFER,V);for(let B=0,C=z.length;B<C;B++){let v=Array.isArray(z[B])?z[B]:[z[B]];for(let k=0,_=v.length;k<_;k++){let A=v[k];if(H(A,B,k,S)===!0){let y=A.__offset,f=Array.isArray(A.value)?A.value:[A.value],p=0;for(let n=0;n<f.length;n++){let d=f[n],o=R(d);if(typeof d==="number"||typeof d==="boolean")A.__data[0]=d,J.bufferSubData(J.UNIFORM_BUFFER,y+p,A.__data);else if(d.isMatrix3)A.__data[0]=d.elements[0],A.__data[1]=d.elements[1],A.__data[2]=d.elements[2],A.__data[3]=0,A.__data[4]=d.elements[3],A.__data[5]=d.elements[4],A.__data[6]=d.elements[5],A.__data[7]=0,A.__data[8]=d.elements[6],A.__data[9]=d.elements[7],A.__data[10]=d.elements[8],A.__data[11]=0;else d.toArray(A.__data,p),p+=o.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,y,A.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function H(M,V,z,S){let B=M.value,C=V+"_"+z;if(S[C]===void 0){if(typeof B==="number"||typeof B==="boolean")S[C]=B;else S[C]=B.clone();return!0}else{let v=S[C];if(typeof B==="number"||typeof B==="boolean"){if(v!==B)return S[C]=B,!0}else if(v.equals(B)===!1)return v.copy(B),!0}return!1}function G(M){let V=M.uniforms,z=0,S=16;for(let C=0,v=V.length;C<v;C++){let k=Array.isArray(V[C])?V[C]:[V[C]];for(let _=0,A=k.length;_<A;_++){let y=k[_],f=Array.isArray(y.value)?y.value:[y.value];for(let p=0,n=f.length;p<n;p++){let d=f[p],o=R(d),l=z%S,K0=l%o.boundary,Y0=l+K0;if(z+=K0,Y0!==0&&S-Y0<o.storage)z+=S-Y0;y.__data=new Float32Array(o.storage/Float32Array.BYTES_PER_ELEMENT),y.__offset=z,z+=o.storage}}}let B=z%S;if(B>0)z+=S-B;return M.__size=z,M.__cache={},this}function R(M){let V={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")V.boundary=4,V.storage=4;else if(M.isVector2)V.boundary=8,V.storage=8;else if(M.isVector3||M.isColor)V.boundary=16,V.storage=12;else if(M.isVector4)V.boundary=16,V.storage=16;else if(M.isMatrix3)V.boundary=48,V.storage=48;else if(M.isMatrix4)V.boundary=64,V.storage=64;else if(M.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M);return V}function D(M){let V=M.target;V.removeEventListener("dispose",D);let z=Y.indexOf(V.__bindingPointIndex);Y.splice(z,1),J.deleteBuffer(K[V.id]),delete K[V.id],delete U[V.id]}function F(){for(let M in K)J.deleteBuffer(K[M]);Y=[],K={},U={}}return{bind:X,update:q,dispose:F}}class VZ{constructor(J={}){let{canvas:Q=tK(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:U=!1,antialias:Y=!1,premultipliedAlpha:N=!0,preserveDrawingBuffer:X=!1,powerPreference:q="default",failIfMajorPerformanceCaveat:E=!1,reverseDepthBuffer:W=!1}=J;this.isWebGLRenderer=!0;let O;if($!==null){if(typeof WebGLRenderingContext!=="undefined"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");O=$.getContextAttributes().alpha}else O=U;let H=new Uint32Array(4),G=new Int32Array(4),R=null,D=null,F=[],M=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=EJ,this.toneMapping=s9,this.toneMappingExposure=1;let V=this,z=!1,S=0,B=0,C=null,v=-1,k=null,_=new R8,A=new R8,y=null,f=new N8(0),p=0,n=Q.width,d=Q.height,o=1,l=null,K0=null,Y0=new R8(0,0,n,d),F0=new R8(0,0,n,d),X0=!1,u=new iJ,E0=!1,_0=!1;this.transmissionResolutionScale=1;let W0=new H8,U0=new H8,R0=new P,h0=new R8,v0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},a=!1;function q0(){return C===null?o:1}let w=$;function z0(L,x){return Q.getContext(L,x)}try{let L={alpha:!0,depth:Z,stencil:K,antialias:Y,premultipliedAlpha:N,preserveDrawingBuffer:X,powerPreference:q,failIfMajorPerformanceCaveat:E};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${rZ}`);if(Q.addEventListener("webglcontextlost",e,!1),Q.addEventListener("webglcontextrestored",J0,!1),Q.addEventListener("webglcontextcreationerror",L0,!1),w===null){if(w=z0("webgl2",L),w===null)if(z0("webgl2"))throw new Error("Error creating WebGL context with your selected attributes.");else throw new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let t,$0,Q0,g0,k0,P0,j,I,g,Z0,N0,r,y0,M0,T0,u0,D0,w0,t0,c0,I0,o0,r0,O8;function b(){if(t=new gq(w),t.init(),o0=new RE(w,t),$0=new yq(w,t,J,o0),Q0=new DE(w,t),$0.reverseDepthBuffer&&W)Q0.buffers.depth.setReversed(!0);g0=new dq(w),k0=new QE,P0=new FE(w,t,Q0,k0,$0,o0,g0),j=new fq(V),I=new hq(V),g=new o1(w),r0=new Sq(w,g),Z0=new pq(w,g,g0,r0),N0=new lq(w,Z0,g,g0),t0=new uq(w,$0,P0),u0=new vq(k0),r=new JE(V,j,I,t,$0,r0,u0),y0=new zE(V,k0),M0=new ZE,T0=new XE(t),w0=new Tq(V,j,I,Q0,N0,O,N),D0=new OE(V,N0,$0),O8=new _E(w,g0,$0,Q0),c0=new jq(w,t,g0),I0=new mq(w,t,g0),g0.programs=r.programs,V.capabilities=$0,V.extensions=t,V.properties=k0,V.renderLists=M0,V.shadowMap=D0,V.state=Q0,V.info=g0}b();let O0=new nU(V,w);this.xr=O0,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let L=t.get("WEBGL_lose_context");if(L)L.loseContext()},this.forceContextRestore=function(){let L=t.get("WEBGL_lose_context");if(L)L.restoreContext()},this.getPixelRatio=function(){return o},this.setPixelRatio=function(L){if(L===void 0)return;o=L,this.setSize(n,d,!1)},this.getSize=function(L){return L.set(n,d)},this.setSize=function(L,x,m=!0){if(O0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(n=L,d=x,Q.width=Math.floor(L*o),Q.height=Math.floor(x*o),m===!0)Q.style.width=L+"px",Q.style.height=x+"px";this.setViewport(0,0,L,x)},this.getDrawingBufferSize=function(L){return L.set(n*o,d*o).floor()},this.setDrawingBufferSize=function(L,x,m){n=L,d=x,o=m,Q.width=Math.floor(L*m),Q.height=Math.floor(x*m),this.setViewport(0,0,L,x)},this.getCurrentViewport=function(L){return L.copy(_)},this.getViewport=function(L){return L.copy(Y0)},this.setViewport=function(L,x,m,s){if(L.isVector4)Y0.set(L.x,L.y,L.z,L.w);else Y0.set(L,x,m,s);Q0.viewport(_.copy(Y0).multiplyScalar(o).round())},this.getScissor=function(L){return L.copy(F0)},this.setScissor=function(L,x,m,s){if(L.isVector4)F0.set(L.x,L.y,L.z,L.w);else F0.set(L,x,m,s);Q0.scissor(A.copy(F0).multiplyScalar(o).round())},this.getScissorTest=function(){return X0},this.setScissorTest=function(L){Q0.setScissorTest(X0=L)},this.setOpaqueSort=function(L){l=L},this.setTransparentSort=function(L){K0=L},this.getClearColor=function(L){return L.copy(w0.getClearColor())},this.setClearColor=function(){w0.setClearColor.apply(w0,arguments)},this.getClearAlpha=function(){return w0.getClearAlpha()},this.setClearAlpha=function(){w0.setClearAlpha.apply(w0,arguments)},this.clear=function(L=!0,x=!0,m=!0){let s=0;if(L){let h=!1;if(C!==null){let H0=C.texture.format;h=H0===U$||H0===K$||H0===Z$}if(h){let H0=C.texture.type,C0=H0===q6||H0===qJ||H0===mJ||H0===XJ||H0===Q$||H0===$$,A0=w0.getClearColor(),j0=w0.getClearAlpha(),s0=A0.r,i0=A0.g,l0=A0.b;if(C0)H[0]=s0,H[1]=i0,H[2]=l0,H[3]=j0,w.clearBufferuiv(w.COLOR,0,H);else G[0]=s0,G[1]=i0,G[2]=l0,G[3]=j0,w.clearBufferiv(w.COLOR,0,G)}else s|=w.COLOR_BUFFER_BIT}if(x)s|=w.DEPTH_BUFFER_BIT;if(m)s|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);w.clear(s)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",e,!1),Q.removeEventListener("webglcontextrestored",J0,!1),Q.removeEventListener("webglcontextcreationerror",L0,!1),w0.dispose(),M0.dispose(),T0.dispose(),k0.dispose(),j.dispose(),I.dispose(),N0.dispose(),r0.dispose(),O8.dispose(),r.dispose(),O0.dispose(),O0.removeEventListener("sessionstart",S8),O0.removeEventListener("sessionend",X9),Z9.stop()};function e(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function J0(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let L=g0.autoReset,x=D0.enabled,m=D0.autoUpdate,s=D0.needsUpdate,h=D0.type;b(),g0.autoReset=L,D0.enabled=x,D0.autoUpdate=m,D0.needsUpdate=s,D0.type=h}function L0(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function B0(L){let x=L.target;x.removeEventListener("dispose",B0),a0(x)}function a0(L){V8(L),k0.remove(L)}function V8(L){let x=k0.get(L).programs;if(x!==void 0){if(x.forEach(function(m){r.releaseProgram(m)}),L.isShaderMaterial)r.releaseShaderCache(L)}}this.renderBufferDirect=function(L,x,m,s,h,H0){if(x===null)x=v0;let C0=h.isMesh&&h.matrixWorld.determinant()<0,A0=q8(L,x,m,s,h);Q0.setMaterial(s,C0);let j0=m.index,s0=1;if(s.wireframe===!0){if(j0=Z0.getWireframeAttribute(m),j0===void 0)return;s0=2}let i0=m.drawRange,l0=m.attributes.position,U8=i0.start*s0,X8=(i0.start+i0.count)*s0;if(H0!==null)U8=Math.max(U8,H0.start*s0),X8=Math.min(X8,(H0.start+H0.count)*s0);if(j0!==null)U8=Math.max(U8,0),X8=Math.min(X8,j0.count);else if(l0!==void 0&&l0!==null)U8=Math.max(U8,0),X8=Math.min(X8,l0.count);let w8=X8-U8;if(w8<0||w8===1/0)return;r0.setup(h,s,A0,m,j0);let f0,d0=c0;if(j0!==null)f0=g.get(j0),d0=I0,d0.setIndex(f0);if(h.isMesh)if(s.wireframe===!0)Q0.setLineWidth(s.wireframeLinewidth*q0()),d0.setMode(w.LINES);else d0.setMode(w.TRIANGLES);else if(h.isLine){let b0=s.linewidth;if(b0===void 0)b0=1;if(Q0.setLineWidth(b0*q0()),h.isLineSegments)d0.setMode(w.LINES);else if(h.isLineLoop)d0.setMode(w.LINE_LOOP);else d0.setMode(w.LINE_STRIP)}else if(h.isPoints)d0.setMode(w.POINTS);else if(h.isSprite)d0.setMode(w.TRIANGLES);if(h.isBatchedMesh)if(h._multiDrawInstances!==null)d0.renderMultiDrawInstances(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount,h._multiDrawInstances);else if(!t.get("WEBGL_multi_draw")){let{_multiDrawStarts:b0,_multiDrawCounts:_8,_multiDrawCount:Z8}=h,i8=j0?g.get(j0).bytesPerElement:1,U9=k0.get(s).currentProgram.getUniforms();for(let I8=0;I8<Z8;I8++)U9.setValue(w,"_gl_DrawID",I8),d0.render(b0[I8]/i8,_8[I8])}else d0.renderMultiDraw(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount);else if(h.isInstancedMesh)d0.renderInstances(U8,w8,h.count);else if(m.isInstancedBufferGeometry){let b0=m._maxInstanceCount!==void 0?m._maxInstanceCount:1/0,_8=Math.min(m.instanceCount,b0);d0.renderInstances(U8,w8,_8)}else d0.render(U8,w8)};function P8(L,x,m){if(L.transparent===!0&&L.side===h8&&L.forceSinglePass===!1)L.side=$9,L.needsUpdate=!0,i(L,x,m),L.side=N6,L.needsUpdate=!0,i(L,x,m),L.side=h8;else i(L,x,m)}this.compile=function(L,x,m=null){if(m===null)m=L;if(D=T0.get(m),D.init(x),M.push(D),m.traverseVisible(function(h){if(h.isLight&&h.layers.test(x.layers)){if(D.pushLight(h),h.castShadow)D.pushShadow(h)}}),L!==m)L.traverseVisible(function(h){if(h.isLight&&h.layers.test(x.layers)){if(D.pushLight(h),h.castShadow)D.pushShadow(h)}});D.setupLights();let s=new Set;return L.traverse(function(h){if(!(h.isMesh||h.isPoints||h.isLine||h.isSprite))return;let H0=h.material;if(H0)if(Array.isArray(H0))for(let C0=0;C0<H0.length;C0++){let A0=H0[C0];P8(A0,m,h),s.add(A0)}else P8(H0,m,h),s.add(H0)}),M.pop(),D=null,s},this.compileAsync=function(L,x,m=null){let s=this.compile(L,x,m);return new Promise((h)=>{function H0(){if(s.forEach(function(C0){if(k0.get(C0).currentProgram.isReady())s.delete(C0)}),s.size===0){h(L);return}setTimeout(H0,10)}if(t.get("KHR_parallel_shader_compile")!==null)H0();else setTimeout(H0,10)})};let K8=null;function k8(L){if(K8)K8(L)}function S8(){Z9.stop()}function X9(){Z9.start()}let Z9=new fU;if(Z9.setAnimationLoop(k8),typeof self!=="undefined")Z9.setContext(self);this.setAnimationLoop=function(L){K8=L,O0.setAnimationLoop(L),L===null?Z9.stop():Z9.start()},O0.addEventListener("sessionstart",S8),O0.addEventListener("sessionend",X9),this.render=function(L,x){if(x!==void 0&&x.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(x.parent===null&&x.matrixWorldAutoUpdate===!0)x.updateMatrixWorld();if(O0.enabled===!0&&O0.isPresenting===!0){if(O0.cameraAutoUpdate===!0)O0.updateCamera(x);x=O0.getCamera()}if(L.isScene===!0)L.onBeforeRender(V,L,x,C);if(D=T0.get(L,M.length),D.init(x),M.push(D),U0.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),u.setFromProjectionMatrix(U0),_0=this.localClippingEnabled,E0=u0.init(this.clippingPlanes,_0),R=M0.get(L,F.length),R.init(),F.push(R),O0.enabled===!0&&O0.isPresenting===!0){let H0=V.xr.getDepthSensingMesh();if(H0!==null)K9(H0,x,-1/0,V.sortObjects)}if(K9(L,x,0,V.sortObjects),R.finish(),V.sortObjects===!0)R.sort(l,K0);if(a=O0.enabled===!1||O0.isPresenting===!1||O0.hasDepthSensing()===!1,a)w0.addToRenderList(R,L);if(this.info.render.frame++,E0===!0)u0.beginShadows();let m=D.state.shadowsArray;if(D0.render(m,L,x),E0===!0)u0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:s,transmissive:h}=R;if(D.setupLights(),x.isArrayCamera){let H0=x.cameras;if(h.length>0)for(let C0=0,A0=H0.length;C0<A0;C0++){let j0=H0[C0];A9(s,h,L,j0)}if(a)w0.render(L);for(let C0=0,A0=H0.length;C0<A0;C0++){let j0=H0[C0];F9(R,L,j0,j0.viewport)}}else{if(h.length>0)A9(s,h,L,x);if(a)w0.render(L);F9(R,L,x)}if(C!==null&&B===0)P0.updateMultisampleRenderTarget(C),P0.updateRenderTargetMipmap(C);if(L.isScene===!0)L.onAfterRender(V,L,x);if(r0.resetDefaultState(),v=-1,k=null,M.pop(),M.length>0){if(D=M[M.length-1],E0===!0)u0.setGlobalState(V.clippingPlanes,D.state.camera)}else D=null;if(F.pop(),F.length>0)R=F[F.length-1];else R=null};function K9(L,x,m,s){if(L.visible===!1)return;if(L.layers.test(x.layers)){if(L.isGroup)m=L.renderOrder;else if(L.isLOD){if(L.autoUpdate===!0)L.update(x)}else if(L.isLight){if(D.pushLight(L),L.castShadow)D.pushShadow(L)}else if(L.isSprite){if(!L.frustumCulled||u.intersectsSprite(L)){if(s)h0.setFromMatrixPosition(L.matrixWorld).applyMatrix4(U0);let C0=N0.update(L),A0=L.material;if(A0.visible)R.push(L,C0,A0,m,h0.z,null)}}else if(L.isMesh||L.isLine||L.isPoints){if(!L.frustumCulled||u.intersectsObject(L)){let C0=N0.update(L),A0=L.material;if(s){if(L.boundingSphere!==void 0){if(L.boundingSphere===null)L.computeBoundingSphere();h0.copy(L.boundingSphere.center)}else{if(C0.boundingSphere===null)C0.computeBoundingSphere();h0.copy(C0.boundingSphere.center)}h0.applyMatrix4(L.matrixWorld).applyMatrix4(U0)}if(Array.isArray(A0)){let j0=C0.groups;for(let s0=0,i0=j0.length;s0<i0;s0++){let l0=j0[s0],U8=A0[l0.materialIndex];if(U8&&U8.visible)R.push(L,C0,U8,m,h0.z,l0)}}else if(A0.visible)R.push(L,C0,A0,m,h0.z,null)}}}let H0=L.children;for(let C0=0,A0=H0.length;C0<A0;C0++)K9(H0[C0],x,m,s)}function F9(L,x,m,s){let{opaque:h,transmissive:H0,transparent:C0}=L;if(D.setupLightsView(m),E0===!0)u0.setGlobalState(V.clippingPlanes,m);if(s)Q0.viewport(_.copy(s));if(h.length>0)u8(h,x,m);if(H0.length>0)u8(H0,x,m);if(C0.length>0)u8(C0,x,m);Q0.buffers.depth.setTest(!0),Q0.buffers.depth.setMask(!0),Q0.buffers.color.setMask(!0),Q0.setPolygonOffset(!1)}function A9(L,x,m,s){if((m.isScene===!0?m.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[s.id]===void 0)D.state.transmissionRenderTarget[s.id]=new o9(1,1,{generateMipmaps:!0,type:t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float")?dJ:q6,minFilter:NJ,samples:4,stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:W8.workingColorSpace});let H0=D.state.transmissionRenderTarget[s.id],C0=s.viewport||_;H0.setSize(C0.z*V.transmissionResolutionScale,C0.w*V.transmissionResolutionScale);let A0=V.getRenderTarget();if(V.setRenderTarget(H0),V.getClearColor(f),p=V.getClearAlpha(),p<1)V.setClearColor(16777215,0.5);if(V.clear(),a)w0.render(m);let j0=V.toneMapping;V.toneMapping=s9;let s0=s.viewport;if(s.viewport!==void 0)s.viewport=void 0;if(D.setupLightsView(s),E0===!0)u0.setGlobalState(V.clippingPlanes,s);if(u8(L,m,s),P0.updateMultisampleRenderTarget(H0),P0.updateRenderTargetMipmap(H0),t.has("WEBGL_multisampled_render_to_texture")===!1){let i0=!1;for(let l0=0,U8=x.length;l0<U8;l0++){let X8=x[l0],w8=X8.object,f0=X8.geometry,d0=X8.material,b0=X8.group;if(d0.side===h8&&w8.layers.test(s.layers)){let _8=d0.side;d0.side=$9,d0.needsUpdate=!0,l8(w8,m,s,f0,d0,b0),d0.side=_8,d0.needsUpdate=!0,i0=!0}}if(i0===!0)P0.updateMultisampleRenderTarget(H0),P0.updateRenderTargetMipmap(H0)}if(V.setRenderTarget(A0),V.setClearColor(f,p),s0!==void 0)s.viewport=s0;V.toneMapping=j0}function u8(L,x,m){let s=x.isScene===!0?x.overrideMaterial:null;for(let h=0,H0=L.length;h<H0;h++){let C0=L[h],A0=C0.object,j0=C0.geometry,s0=s===null?C0.material:s,i0=C0.group;if(A0.layers.test(m.layers))l8(A0,x,m,j0,s0,i0)}}function l8(L,x,m,s,h,H0){if(L.onBeforeRender(V,x,m,s,h,H0),L.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),h.onBeforeRender(V,x,m,s,L,H0),h.transparent===!0&&h.side===h8&&h.forceSinglePass===!1)h.side=$9,h.needsUpdate=!0,V.renderBufferDirect(m,x,s,h,L,H0),h.side=N6,h.needsUpdate=!0,V.renderBufferDirect(m,x,s,h,L,H0),h.side=h8;else V.renderBufferDirect(m,x,s,h,L,H0);L.onAfterRender(V,x,m,s,h,H0)}function i(L,x,m){if(x.isScene!==!0)x=v0;let s=k0.get(L),h=D.state.lights,H0=D.state.shadowsArray,C0=h.state.version,A0=r.getParameters(L,h.state,H0,x,m),j0=r.getProgramCacheKey(A0),s0=s.programs;if(s.environment=L.isMeshStandardMaterial?x.environment:null,s.fog=x.fog,s.envMap=(L.isMeshStandardMaterial?I:j).get(L.envMap||s.environment),s.envMapRotation=s.environment!==null&&L.envMap===null?x.environmentRotation:L.envMapRotation,s0===void 0)L.addEventListener("dispose",B0),s0=new Map,s.programs=s0;let i0=s0.get(j0);if(i0!==void 0){if(s.currentProgram===i0&&s.lightsStateVersion===C0)return x0(L,A0),i0}else A0.uniforms=r.getUniforms(L),L.onBeforeCompile(A0,V),i0=r.acquireProgram(A0,j0),s0.set(j0,i0),s.uniforms=A0.uniforms;let l0=s.uniforms;if(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)l0.clippingPlanes=u0.uniform;if(x0(L,A0),s.needsLights=B8(L),s.lightsStateVersion=C0,s.needsLights)l0.ambientLightColor.value=h.state.ambient,l0.lightProbe.value=h.state.probe,l0.directionalLights.value=h.state.directional,l0.directionalLightShadows.value=h.state.directionalShadow,l0.spotLights.value=h.state.spot,l0.spotLightShadows.value=h.state.spotShadow,l0.rectAreaLights.value=h.state.rectArea,l0.ltc_1.value=h.state.rectAreaLTC1,l0.ltc_2.value=h.state.rectAreaLTC2,l0.pointLights.value=h.state.point,l0.pointLightShadows.value=h.state.pointShadow,l0.hemisphereLights.value=h.state.hemi,l0.directionalShadowMap.value=h.state.directionalShadowMap,l0.directionalShadowMatrix.value=h.state.directionalShadowMatrix,l0.spotShadowMap.value=h.state.spotShadowMap,l0.spotLightMatrix.value=h.state.spotLightMatrix,l0.spotLightMap.value=h.state.spotLightMap,l0.pointShadowMap.value=h.state.pointShadowMap,l0.pointShadowMatrix.value=h.state.pointShadowMatrix;return s.currentProgram=i0,s.uniformsList=null,i0}function G0(L){if(L.uniformsList===null){let x=L.currentProgram.getUniforms();L.uniformsList=eJ.seqWithValue(x.seq,L.uniforms)}return L.uniformsList}function x0(L,x){let m=k0.get(L);m.outputColorSpace=x.outputColorSpace,m.batching=x.batching,m.batchingColor=x.batchingColor,m.instancing=x.instancing,m.instancingColor=x.instancingColor,m.instancingMorph=x.instancingMorph,m.skinning=x.skinning,m.morphTargets=x.morphTargets,m.morphNormals=x.morphNormals,m.morphColors=x.morphColors,m.morphTargetsCount=x.morphTargetsCount,m.numClippingPlanes=x.numClippingPlanes,m.numIntersection=x.numClipIntersection,m.vertexAlphas=x.vertexAlphas,m.vertexTangents=x.vertexTangents,m.toneMapping=x.toneMapping}function q8(L,x,m,s,h){if(x.isScene!==!0)x=v0;P0.resetTextureUnits();let H0=x.fog,C0=s.isMeshStandardMaterial?x.environment:null,A0=C===null?V.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:lJ,j0=(s.isMeshStandardMaterial?I:j).get(s.envMap||C0),s0=s.vertexColors===!0&&!!m.attributes.color&&m.attributes.color.itemSize===4,i0=!!m.attributes.tangent&&(!!s.normalMap||s.anisotropy>0),l0=!!m.morphAttributes.position,U8=!!m.morphAttributes.normal,X8=!!m.morphAttributes.color,w8=s9;if(s.toneMapped){if(C===null||C.isXRRenderTarget===!0)w8=V.toneMapping}let f0=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,d0=f0!==void 0?f0.length:0,b0=k0.get(s),_8=D.state.lights;if(E0===!0){if(_0===!0||L!==k){let M8=L===k&&s.id===v;u0.setState(s,L,M8)}}let Z8=!1;if(s.version===b0.__version){if(b0.needsLights&&b0.lightsStateVersion!==_8.state.version)Z8=!0;else if(b0.outputColorSpace!==A0)Z8=!0;else if(h.isBatchedMesh&&b0.batching===!1)Z8=!0;else if(!h.isBatchedMesh&&b0.batching===!0)Z8=!0;else if(h.isBatchedMesh&&b0.batchingColor===!0&&h.colorTexture===null)Z8=!0;else if(h.isBatchedMesh&&b0.batchingColor===!1&&h.colorTexture!==null)Z8=!0;else if(h.isInstancedMesh&&b0.instancing===!1)Z8=!0;else if(!h.isInstancedMesh&&b0.instancing===!0)Z8=!0;else if(h.isSkinnedMesh&&b0.skinning===!1)Z8=!0;else if(!h.isSkinnedMesh&&b0.skinning===!0)Z8=!0;else if(h.isInstancedMesh&&b0.instancingColor===!0&&h.instanceColor===null)Z8=!0;else if(h.isInstancedMesh&&b0.instancingColor===!1&&h.instanceColor!==null)Z8=!0;else if(h.isInstancedMesh&&b0.instancingMorph===!0&&h.morphTexture===null)Z8=!0;else if(h.isInstancedMesh&&b0.instancingMorph===!1&&h.morphTexture!==null)Z8=!0;else if(b0.envMap!==j0)Z8=!0;else if(s.fog===!0&&b0.fog!==H0)Z8=!0;else if(b0.numClippingPlanes!==void 0&&(b0.numClippingPlanes!==u0.numPlanes||b0.numIntersection!==u0.numIntersection))Z8=!0;else if(b0.vertexAlphas!==s0)Z8=!0;else if(b0.vertexTangents!==i0)Z8=!0;else if(b0.morphTargets!==l0)Z8=!0;else if(b0.morphNormals!==U8)Z8=!0;else if(b0.morphColors!==X8)Z8=!0;else if(b0.toneMapping!==w8)Z8=!0;else if(b0.morphTargetsCount!==d0)Z8=!0}else Z8=!0,b0.__version=s.version;let i8=b0.currentProgram;if(Z8===!0)i8=i(s,x,h);let U9=!1,I8=!1,o8=!1,E8=i8.getUniforms(),v8=b0.uniforms;if(Q0.useProgram(i8.program))U9=!0,I8=!0,o8=!0;if(s.id!==v)v=s.id,I8=!0;if(U9||k!==L){if(Q0.buffers.depth.getReversed())W0.copy(L.projectionMatrix),JU(W0),QU(W0),E8.setValue(w,"projectionMatrix",W0);else E8.setValue(w,"projectionMatrix",L.projectionMatrix);E8.setValue(w,"viewMatrix",L.matrixWorldInverse);let x8=E8.map.cameraPosition;if(x8!==void 0)x8.setValue(w,R0.setFromMatrixPosition(L.matrixWorld));if($0.logarithmicDepthBuffer)E8.setValue(w,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2));if(s.isMeshPhongMaterial||s.isMeshToonMaterial||s.isMeshLambertMaterial||s.isMeshBasicMaterial||s.isMeshStandardMaterial||s.isShaderMaterial)E8.setValue(w,"isOrthographic",L.isOrthographicCamera===!0);if(k!==L)k=L,I8=!0,o8=!0}if(h.isSkinnedMesh){E8.setOptional(w,h,"bindMatrix"),E8.setOptional(w,h,"bindMatrixInverse");let M8=h.skeleton;if(M8){if(M8.boneTexture===null)M8.computeBoneTexture();E8.setValue(w,"boneTexture",M8.boneTexture,P0)}}if(h.isBatchedMesh){if(E8.setOptional(w,h,"batchingTexture"),E8.setValue(w,"batchingTexture",h._matricesTexture,P0),E8.setOptional(w,h,"batchingIdTexture"),E8.setValue(w,"batchingIdTexture",h._indirectTexture,P0),E8.setOptional(w,h,"batchingColorTexture"),h._colorsTexture!==null)E8.setValue(w,"batchingColorTexture",h._colorsTexture,P0)}let A8=m.morphAttributes;if(A8.position!==void 0||A8.normal!==void 0||A8.color!==void 0)t0.update(h,m,i8);if(I8||b0.receiveShadow!==h.receiveShadow)b0.receiveShadow=h.receiveShadow,E8.setValue(w,"receiveShadow",h.receiveShadow);if(s.isMeshGouraudMaterial&&s.envMap!==null)v8.envMap.value=j0,v8.flipEnvMap.value=j0.isCubeTexture&&j0.isRenderTargetTexture===!1?-1:1;if(s.isMeshStandardMaterial&&s.envMap===null&&x.environment!==null)v8.envMapIntensity.value=x.environmentIntensity;if(I8){if(E8.setValue(w,"toneMappingExposure",V.toneMappingExposure),b0.needsLights)$8(v8,o8);if(H0&&s.fog===!0)y0.refreshFogUniforms(v8,H0);y0.refreshMaterialUniforms(v8,s,o,d,D.state.transmissionRenderTarget[L.id]),eJ.upload(w,G0(b0),v8,P0)}if(s.isShaderMaterial&&s.uniformsNeedUpdate===!0)eJ.upload(w,G0(b0),v8,P0),s.uniformsNeedUpdate=!1;if(s.isSpriteMaterial)E8.setValue(w,"center",h.center);if(E8.setValue(w,"modelViewMatrix",h.modelViewMatrix),E8.setValue(w,"normalMatrix",h.normalMatrix),E8.setValue(w,"modelMatrix",h.matrixWorld),s.isShaderMaterial||s.isRawShaderMaterial){let M8=s.uniformsGroups;for(let x8=0,Y9=M8.length;x8<Y9;x8++){let a8=M8[x8];O8.update(a8,i8),O8.bind(a8,i8)}}return i8}function $8(L,x){L.ambientLightColor.needsUpdate=x,L.lightProbe.needsUpdate=x,L.directionalLights.needsUpdate=x,L.directionalLightShadows.needsUpdate=x,L.pointLights.needsUpdate=x,L.pointLightShadows.needsUpdate=x,L.spotLights.needsUpdate=x,L.spotLightShadows.needsUpdate=x,L.rectAreaLights.needsUpdate=x,L.hemisphereLights.needsUpdate=x}function B8(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(L,x,m){k0.get(L.texture).__webglTexture=x,k0.get(L.depthTexture).__webglTexture=m;let s=k0.get(L);if(s.__hasExternalTextures=!0,s.__autoAllocateDepthBuffer=m===void 0,!s.__autoAllocateDepthBuffer){if(t.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),s.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(L,x){let m=k0.get(L);m.__webglFramebuffer=x,m.__useDefaultFramebuffer=x===void 0};let C8=w.createFramebuffer();this.setRenderTarget=function(L,x=0,m=0){C=L,S=x,B=m;let s=!0,h=null,H0=!1,C0=!1;if(L){let j0=k0.get(L);if(j0.__useDefaultFramebuffer!==void 0)Q0.bindFramebuffer(w.FRAMEBUFFER,null),s=!1;else if(j0.__webglFramebuffer===void 0)P0.setupRenderTarget(L);else if(j0.__hasExternalTextures)P0.rebindTextures(L,k0.get(L.texture).__webglTexture,k0.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let l0=L.depthTexture;if(j0.__boundDepthTexture!==l0){if(l0!==null&&k0.has(l0)&&(L.width!==l0.image.width||L.height!==l0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P0.setupDepthRenderbuffer(L)}}let s0=L.texture;if(s0.isData3DTexture||s0.isDataArrayTexture||s0.isCompressedArrayTexture)C0=!0;let i0=k0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget){if(Array.isArray(i0[x]))h=i0[x][m];else h=i0[x];H0=!0}else if(L.samples>0&&P0.useMultisampledRTT(L)===!1)h=k0.get(L).__webglMultisampledFramebuffer;else if(Array.isArray(i0))h=i0[m];else h=i0;_.copy(L.viewport),A.copy(L.scissor),y=L.scissorTest}else _.copy(Y0).multiplyScalar(o).floor(),A.copy(F0).multiplyScalar(o).floor(),y=X0;if(m!==0)h=C8;if(Q0.bindFramebuffer(w.FRAMEBUFFER,h)&&s)Q0.drawBuffers(L,h);if(Q0.viewport(_),Q0.scissor(A),Q0.setScissorTest(y),H0){let j0=k0.get(L.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+x,j0.__webglTexture,m)}else if(C0){let j0=k0.get(L.texture),s0=x;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,j0.__webglTexture,m,s0)}else if(L!==null&&m!==0){let j0=k0.get(L.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,j0.__webglTexture,m)}v=-1},this.readRenderTargetPixels=function(L,x,m,s,h,H0,C0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let A0=k0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&C0!==void 0)A0=A0[C0];if(A0){Q0.bindFramebuffer(w.FRAMEBUFFER,A0);try{let j0=L.texture,s0=j0.format,i0=j0.type;if(!$0.textureFormatReadable(s0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$0.textureTypeReadable(i0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(x>=0&&x<=L.width-s&&(m>=0&&m<=L.height-h))w.readPixels(x,m,s,h,o0.convert(s0),o0.convert(i0),H0)}finally{let j0=C!==null?k0.get(C).__webglFramebuffer:null;Q0.bindFramebuffer(w.FRAMEBUFFER,j0)}}},this.readRenderTargetPixelsAsync=async function(L,x,m,s,h,H0,C0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let A0=k0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&C0!==void 0)A0=A0[C0];if(A0){let j0=L.texture,s0=j0.format,i0=j0.type;if(!$0.textureFormatReadable(s0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$0.textureTypeReadable(i0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(x>=0&&x<=L.width-s&&(m>=0&&m<=L.height-h)){Q0.bindFramebuffer(w.FRAMEBUFFER,A0);let l0=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,l0),w.bufferData(w.PIXEL_PACK_BUFFER,H0.byteLength,w.STREAM_READ),w.readPixels(x,m,s,h,o0.convert(s0),o0.convert(i0),0);let U8=C!==null?k0.get(C).__webglFramebuffer:null;Q0.bindFramebuffer(w.FRAMEBUFFER,U8);let X8=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await eK(w,X8,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,l0),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,H0),w.deleteBuffer(l0),w.deleteSync(X8),H0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,x=null,m=0){if(L.isTexture!==!0)B6("WebGLRenderer: copyFramebufferToTexture function signature has changed."),x=arguments[0]||null,L=arguments[1];let s=Math.pow(2,-m),h=Math.floor(L.image.width*s),H0=Math.floor(L.image.height*s),C0=x!==null?x.x:0,A0=x!==null?x.y:0;P0.setTexture2D(L,0),w.copyTexSubImage2D(w.TEXTURE_2D,m,0,0,C0,A0,h,H0),Q0.unbindTexture()};let c8=w.createFramebuffer(),T9=w.createFramebuffer();if(this.copyTextureToTexture=function(L,x,m=null,s=null,h=0,H0=null){if(L.isTexture!==!0)B6("WebGLRenderer: copyTextureToTexture function signature has changed."),s=arguments[0]||null,L=arguments[1],x=arguments[2],H0=arguments[3]||0,m=null;if(H0===null)if(h!==0)B6("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),H0=h,h=0;else H0=0;let C0,A0,j0,s0,i0,l0,U8,X8,w8,f0=L.isCompressedTexture?L.mipmaps[H0]:L.image;if(m!==null)C0=m.max.x-m.min.x,A0=m.max.y-m.min.y,j0=m.isBox3?m.max.z-m.min.z:1,s0=m.min.x,i0=m.min.y,l0=m.isBox3?m.min.z:0;else{let A8=Math.pow(2,-h);if(C0=Math.floor(f0.width*A8),A0=Math.floor(f0.height*A8),L.isDataArrayTexture)j0=f0.depth;else if(L.isData3DTexture)j0=Math.floor(f0.depth*A8);else j0=1;s0=0,i0=0,l0=0}if(s!==null)U8=s.x,X8=s.y,w8=s.z;else U8=0,X8=0,w8=0;let d0=o0.convert(x.format),b0=o0.convert(x.type),_8;if(x.isData3DTexture)P0.setTexture3D(x,0),_8=w.TEXTURE_3D;else if(x.isDataArrayTexture||x.isCompressedArrayTexture)P0.setTexture2DArray(x,0),_8=w.TEXTURE_2D_ARRAY;else P0.setTexture2D(x,0),_8=w.TEXTURE_2D;w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,x.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,x.unpackAlignment);let Z8=w.getParameter(w.UNPACK_ROW_LENGTH),i8=w.getParameter(w.UNPACK_IMAGE_HEIGHT),U9=w.getParameter(w.UNPACK_SKIP_PIXELS),I8=w.getParameter(w.UNPACK_SKIP_ROWS),o8=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,f0.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,f0.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,s0),w.pixelStorei(w.UNPACK_SKIP_ROWS,i0),w.pixelStorei(w.UNPACK_SKIP_IMAGES,l0);let E8=L.isDataArrayTexture||L.isData3DTexture,v8=x.isDataArrayTexture||x.isData3DTexture;if(L.isDepthTexture){let A8=k0.get(L),M8=k0.get(x),x8=k0.get(A8.__renderTarget),Y9=k0.get(M8.__renderTarget);Q0.bindFramebuffer(w.READ_FRAMEBUFFER,x8.__webglFramebuffer),Q0.bindFramebuffer(w.DRAW_FRAMEBUFFER,Y9.__webglFramebuffer);for(let a8=0;a8<j0;a8++){if(E8)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,k0.get(L).__webglTexture,h,l0+a8),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,k0.get(x).__webglTexture,H0,w8+a8);w.blitFramebuffer(s0,i0,C0,A0,U8,X8,C0,A0,w.DEPTH_BUFFER_BIT,w.NEAREST)}Q0.bindFramebuffer(w.READ_FRAMEBUFFER,null),Q0.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(h!==0||L.isRenderTargetTexture||k0.has(L)){let A8=k0.get(L),M8=k0.get(x);Q0.bindFramebuffer(w.READ_FRAMEBUFFER,c8),Q0.bindFramebuffer(w.DRAW_FRAMEBUFFER,T9);for(let x8=0;x8<j0;x8++){if(E8)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,A8.__webglTexture,h,l0+x8);else w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,A8.__webglTexture,h);if(v8)w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,M8.__webglTexture,H0,w8+x8);else w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,M8.__webglTexture,H0);if(h!==0)w.blitFramebuffer(s0,i0,C0,A0,U8,X8,C0,A0,w.COLOR_BUFFER_BIT,w.NEAREST);else if(v8)w.copyTexSubImage3D(_8,H0,U8,X8,w8+x8,s0,i0,C0,A0);else w.copyTexSubImage2D(_8,H0,U8,X8,s0,i0,C0,A0)}Q0.bindFramebuffer(w.READ_FRAMEBUFFER,null),Q0.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(v8)if(L.isDataTexture||L.isData3DTexture)w.texSubImage3D(_8,H0,U8,X8,w8,C0,A0,j0,d0,b0,f0.data);else if(x.isCompressedArrayTexture)w.compressedTexSubImage3D(_8,H0,U8,X8,w8,C0,A0,j0,d0,f0.data);else w.texSubImage3D(_8,H0,U8,X8,w8,C0,A0,j0,d0,b0,f0);else if(L.isDataTexture)w.texSubImage2D(w.TEXTURE_2D,H0,U8,X8,C0,A0,d0,b0,f0.data);else if(L.isCompressedTexture)w.compressedTexSubImage2D(w.TEXTURE_2D,H0,U8,X8,f0.width,f0.height,d0,f0.data);else w.texSubImage2D(w.TEXTURE_2D,H0,U8,X8,C0,A0,d0,b0,f0);if(w.pixelStorei(w.UNPACK_ROW_LENGTH,Z8),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,i8),w.pixelStorei(w.UNPACK_SKIP_PIXELS,U9),w.pixelStorei(w.UNPACK_SKIP_ROWS,I8),w.pixelStorei(w.UNPACK_SKIP_IMAGES,o8),H0===0&&x.generateMipmaps)w.generateMipmap(_8);Q0.unbindTexture()},this.copyTextureToTexture3D=function(L,x,m=null,s=null,h=0){if(L.isTexture!==!0)B6("WebGLRenderer: copyTextureToTexture3D function signature has changed."),m=arguments[0]||null,s=arguments[1]||null,L=arguments[2],x=arguments[3],h=arguments[4]||0;return B6('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,x,m,s,h)},this.initRenderTarget=function(L){if(k0.get(L).__webglFramebuffer===void 0)P0.setupRenderTarget(L)},this.initTexture=function(L){if(L.isCubeTexture)P0.setTextureCube(L,0);else if(L.isData3DTexture)P0.setTexture3D(L,0);else if(L.isDataArrayTexture||L.isCompressedArrayTexture)P0.setTexture2DArray(L,0);else P0.setTexture2D(L,0);Q0.unbindTexture()},this.resetState=function(){S=0,B=0,C=null,Q0.reset(),r0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorspace=W8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=W8._getUnpackColorSpace()}}var sU={type:"change"},MZ={type:"start"},oU={type:"end"},FQ=new nJ,iU=new B9,IE=Math.cos(70*b$.DEG2RAD),d8=new P,q9=2*Math.PI,z8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},kZ=0.000001;class zZ extends XQ{constructor(J,Q=null){super(J,Q);if(this.state=z8.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:U6.ROTATE,MIDDLE:U6.DOLLY,RIGHT:U6.PAN},this.touches={ONE:Y6.ROTATE,TWO:Y6.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new H9,this._lastTargetPosition=new P,this._quat=new H9().setFromUnitVectors(J.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new rJ,this._sphericalDelta=new rJ,this._scale=1,this._panOffset=new P,this._rotateStart=new V0,this._rotateEnd=new V0,this._rotateDelta=new V0,this._panStart=new V0,this._panEnd=new V0,this._panDelta=new V0,this._dollyStart=new V0,this._dollyEnd=new V0,this._dollyDelta=new V0,this._dollyDirection=new P,this._mouse=new V0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=BE.bind(this),this._onPointerDown=LE.bind(this),this._onPointerUp=CE.bind(this),this._onContextMenu=yE.bind(this),this._onMouseWheel=AE.bind(this),this._onKeyDown=TE.bind(this),this._onTouchStart=SE.bind(this),this._onTouchMove=jE.bind(this),this._onMouseDown=PE.bind(this),this._onMouseMove=wE.bind(this),this._interceptControlDown=vE.bind(this),this._interceptControlUp=fE.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(sU),this.update(),this.state=z8.NONE}update(J=null){let Q=this.object.position;if(d8.copy(Q).sub(this.target),d8.applyQuaternion(this._quat),this._spherical.setFromVector3(d8),this.autoRotate&&this.state===z8.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite($)&&isFinite(Z)){if($<-Math.PI)$+=q9;else if($>Math.PI)$-=q9;if(Z<-Math.PI)Z+=q9;else if(Z>Math.PI)Z-=q9;if($<=Z)this._spherical.theta=Math.max($,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+Z)/2?Math.max($,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let K=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let U=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),K=U!=this._spherical.radius}if(d8.setFromSpherical(this._spherical),d8.applyQuaternion(this._quatInverse),Q.copy(this.target).add(d8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let U=null;if(this.object.isPerspectiveCamera){let Y=d8.length();U=this._clampDistance(Y*this._scale);let N=Y-U;this.object.position.addScaledVector(this._dollyDirection,N),this.object.updateMatrixWorld(),K=!!N}else if(this.object.isOrthographicCamera){let Y=new P(this._mouse.x,this._mouse.y,0);Y.unproject(this.object);let N=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),K=N!==this.object.zoom;let X=new P(this._mouse.x,this._mouse.y,0);X.unproject(this.object),this.object.position.sub(X).add(Y),this.object.updateMatrixWorld(),U=d8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(U!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(U).add(this.object.position);else if(FQ.origin.copy(this.object.position),FQ.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(FQ.direction))<IE)this.object.lookAt(this.target);else iU.setFromNormalAndCoplanarPoint(this.object.up,this.target),FQ.intersectPlane(iU,this.target)}else if(this.object.isOrthographicCamera){let U=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),U!==this.object.zoom)this.object.updateProjectionMatrix(),K=!0}if(this._scale=1,this._performCursorZoom=!1,K||this._lastPosition.distanceToSquared(this.object.position)>kZ||8*(1-this._lastQuaternion.dot(this.object.quaternion))>kZ||this._lastTargetPosition.distanceToSquared(this.target)>kZ)return this.dispatchEvent(sU),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return q9/60*this.autoRotateSpeed*J;else return q9/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){d8.setFromMatrixColumn(Q,0),d8.multiplyScalar(-J),this._panOffset.add(d8)}_panUp(J,Q){if(this.screenSpacePanning===!0)d8.setFromMatrixColumn(Q,1);else d8.setFromMatrixColumn(Q,0),d8.crossVectors(this.object.up,d8);d8.multiplyScalar(J),this._panOffset.add(d8)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;d8.copy(Z).sub(this.target);let K=d8.length();K*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*K/$.clientHeight,this.object.matrix),this._panUp(2*Q*K/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),Z=J-$.left,K=Q-$.top,U=$.width,Y=$.height;this._mouse.x=Z/U*2-1,this._mouse.y=-(K/Y)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientX),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(q9*this._rotateDelta.x/Q.clientHeight),this._rotateUp(q9*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(q9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-q9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(q9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-q9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._rotateStart.set($,Z)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panStart.set($,Z)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyStart.set(0,K)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+$.x),K=0.5*(J.pageY+$.y);this._rotateEnd.set(Z,K)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(q9*this._rotateDelta.x/Q.clientHeight),this._rotateUp(q9*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panEnd.set($,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,K=Math.sqrt($*$+Z*Z);this._dollyEnd.set(0,K),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let U=(J.pageX+Q.x)*0.5,Y=(J.pageY+Q.y)*0.5;this._updateZoomParameters(U,Y)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new V0,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function LE(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J)}function BE(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function CE(J){switch(this._removePointer(J),this._pointers.length){case 0:this.domElement.releasePointerCapture(J.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(oU),this.state=z8.NONE;break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function PE(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case U6.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=z8.DOLLY;break;case U6.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=z8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=z8.ROTATE}break;case U6.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=z8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=z8.PAN}break;default:this.state=z8.NONE}if(this.state!==z8.NONE)this.dispatchEvent(MZ)}function wE(J){switch(this.state){case z8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case z8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case z8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function AE(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==z8.NONE)return;J.preventDefault(),this.dispatchEvent(MZ),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(oU)}function TE(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function SE(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case Y6.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(J),this.state=z8.TOUCH_ROTATE;break;case Y6.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(J),this.state=z8.TOUCH_PAN;break;default:this.state=z8.NONE}break;case 2:switch(this.touches.TWO){case Y6.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=z8.TOUCH_DOLLY_PAN;break;case Y6.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=z8.TOUCH_DOLLY_ROTATE;break;default:this.state=z8.NONE}break;default:this.state=z8.NONE}if(this.state!==z8.NONE)this.dispatchEvent(MZ)}function jE(J){switch(this._trackPointer(J),this.state){case z8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case z8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case z8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case z8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=z8.NONE}}function yE(J){if(this.enabled===!1)return;J.preventDefault()}function vE(J){if(J.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function fE(J){if(J.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class _Z extends A6{constructor(){super();let J=new c;J.deleteAttribute("uv");let Q=new p0({side:$9}),$=new p0,Z=new a9(16777215,900,28,2);Z.position.set(0.418,16.199,0.3),this.add(Z);let K=new T(J,Q);K.position.set(-0.757,13.219,0.717),K.scale.set(31.713,28.305,28.591),this.add(K);let U=new T(J,$);U.position.set(-10.906,2.009,1.846),U.rotation.set(0,-0.195,0),U.scale.set(2.328,7.905,4.651),this.add(U);let Y=new T(J,$);Y.position.set(-5.607,-0.754,-0.758),Y.rotation.set(0,0.994,0),Y.scale.set(1.97,1.534,3.955),this.add(Y);let N=new T(J,$);N.position.set(6.167,0.857,7.803),N.rotation.set(0,0.561,0),N.scale.set(3.927,6.285,3.687),this.add(N);let X=new T(J,$);X.position.set(-2.017,0.018,6.124),X.rotation.set(0,0.333,0),X.scale.set(2.002,4.566,2.064),this.add(X);let q=new T(J,$);q.position.set(2.291,-0.756,-2.621),q.rotation.set(0,-0.286,0),q.scale.set(1.546,1.552,1.496),this.add(q);let E=new T(J,$);E.position.set(-2.193,-0.369,-5.547),E.rotation.set(0,0.516,0),E.scale.set(3.875,3.487,2.986),this.add(E);let W=new T(J,kJ(50));W.position.set(-16.116,14.37,8.208),W.scale.set(0.1,2.428,2.739),this.add(W);let O=new T(J,kJ(50));O.position.set(-16.109,18.021,-8.207),O.scale.set(0.1,2.425,2.751),this.add(O);let H=new T(J,kJ(17));H.position.set(14.904,12.198,-1.832),H.scale.set(0.15,4.265,6.331),this.add(H);let G=new T(J,kJ(43));G.position.set(-0.462,8.89,14.52),G.scale.set(4.38,5.441,0.088),this.add(G);let R=new T(J,kJ(20));R.position.set(3.235,11.486,-12.541),R.scale.set(2.5,2,0.1),this.add(R);let D=new T(J,kJ(100));D.position.set(0,20,0),D.scale.set(1,0.1,1),this.add(D)}dispose(){let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function kJ(J){let Q=new E6;return Q.color.setScalar(J),Q}var aU=new P,bE=new H9,rU=new P;class IZ extends j8{constructor(J=document.createElement("div")){super();this.isCSS3DObject=!0,this.element=J,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(Q){if(Q.element instanceof Q.element.ownerDocument.defaultView.Element&&Q.element.parentNode!==null)Q.element.remove()})})}copy(J,Q){return super.copy(J,Q),this.element=J.element.cloneNode(!0),this}}var x9=new H8,xE=new H8;class LZ{constructor(J={}){let Q=this,$,Z,K,U,Y={camera:{style:""},objects:new WeakMap},N=J.element!==void 0?J.element:document.createElement("div");N.style.overflow="hidden",this.domElement=N;let X=document.createElement("div");X.style.transformOrigin="0 0",X.style.pointerEvents="none",N.appendChild(X);let q=document.createElement("div");q.style.transformStyle="preserve-3d",X.appendChild(q),this.getSize=function(){return{width:$,height:Z}},this.render=function(R,D){let F=D.projectionMatrix.elements[5]*U;if(D.view&&D.view.enabled)X.style.transform=`translate( ${-D.view.offsetX*($/D.view.width)}px, ${-D.view.offsetY*(Z/D.view.height)}px )`,X.style.transform+=`scale( ${D.view.fullWidth/D.view.width}, ${D.view.fullHeight/D.view.height} )`;else X.style.transform="";if(R.matrixWorldAutoUpdate===!0)R.updateMatrixWorld();if(D.parent===null&&D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();let M,V;if(D.isOrthographicCamera)M=-(D.right+D.left)/2,V=(D.top+D.bottom)/2;let z=D.view&&D.view.enabled?D.view.height/D.view.fullHeight:1,S=D.isOrthographicCamera?`scale( ${z} )scale(`+F+")translate("+E(M)+"px,"+E(V)+"px)"+W(D.matrixWorldInverse):`scale( ${z} )translateZ(`+F+"px)"+W(D.matrixWorldInverse),C=(D.isPerspectiveCamera?"perspective("+F+"px) ":"")+S+"translate("+K+"px,"+U+"px)";if(Y.camera.style!==C)q.style.transform=C,Y.camera.style=C;G(R,R,D,S)},this.setSize=function(R,D){$=R,Z=D,K=$/2,U=Z/2,N.style.width=R+"px",N.style.height=D+"px",X.style.width=R+"px",X.style.height=D+"px",q.style.width=R+"px",q.style.height=D+"px"};function E(R){return Math.abs(R)<0.0000000001?0:R}function W(R){let D=R.elements;return"matrix3d("+E(D[0])+","+E(-D[1])+","+E(D[2])+","+E(D[3])+","+E(D[4])+","+E(-D[5])+","+E(D[6])+","+E(D[7])+","+E(D[8])+","+E(-D[9])+","+E(D[10])+","+E(D[11])+","+E(D[12])+","+E(-D[13])+","+E(D[14])+","+E(D[15])+")"}function O(R){let D=R.elements;return"translate(-50%,-50%)"+("matrix3d("+E(D[0])+","+E(D[1])+","+E(D[2])+","+E(D[3])+","+E(-D[4])+","+E(-D[5])+","+E(-D[6])+","+E(-D[7])+","+E(D[8])+","+E(D[9])+","+E(D[10])+","+E(D[11])+","+E(D[12])+","+E(D[13])+","+E(D[14])+","+E(D[15])+")")}function H(R){if(R.isCSS3DObject)R.element.style.display="none";for(let D=0,F=R.children.length;D<F;D++)H(R.children[D])}function G(R,D,F,M){if(R.visible===!1){H(R);return}if(R.isCSS3DObject){let V=R.layers.test(F.layers)===!0,z=R.element;if(z.style.display=V===!0?"":"none",V===!0){R.onBeforeRender(Q,D,F);let S;if(R.isCSS3DSprite){if(x9.copy(F.matrixWorldInverse),x9.transpose(),R.rotation2D!==0)x9.multiply(xE.makeRotationZ(R.rotation2D));R.matrixWorld.decompose(aU,bE,rU),x9.setPosition(aU),x9.scale(rU),x9.elements[3]=0,x9.elements[7]=0,x9.elements[11]=0,x9.elements[15]=1,S=O(x9)}else S=O(R.matrixWorld);let B=Y.objects.get(R);if(B===void 0||B.style!==S){z.style.transform=S;let C={style:S};Y.objects.set(R,C)}if(z.parentNode!==q)q.appendChild(z);R.onAfterRender(Q,D,F)}}for(let V=0,z=R.children.length;V<z;V++)G(R.children[V],D,F,M)}}}function eU(J,Q=!1){let $=J[0].index!==null,Z=new Set(Object.keys(J[0].attributes)),K=new Set(Object.keys(J[0].morphAttributes)),U={},Y={},N=J[0].morphTargetsRelative,X=new g8,q=0;for(let E=0;E<J.length;++E){let W=J[E],O=0;if($!==(W.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let H in W.attributes){if(!Z.has(H))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+'. All geometries must have compatible attributes; make sure "'+H+'" attribute exists among all geometries, or in none of them.'),null;if(U[H]===void 0)U[H]=[];U[H].push(W.attributes[H]),O++}if(O!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". Make sure all geometries have the same number of attributes."),null;if(N!==W.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let H in W.morphAttributes){if(!K.has(H))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+".  .morphAttributes must be consistent throughout all geometries."),null;if(Y[H]===void 0)Y[H]=[];Y[H].push(W.morphAttributes[H])}if(Q){let H;if($)H=W.index.count;else if(W.attributes.position!==void 0)H=W.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". The geometry must have either an index or a position attribute"),null;X.addGroup(q,H,E),q+=H}}if($){let E=0,W=[];for(let O=0;O<J.length;++O){let H=J[O].index;for(let G=0;G<H.count;++G)W.push(H.getX(G)+E);E+=J[O].attributes.position.count}X.setIndex(W)}for(let E in U){let W=tU(U[E]);if(!W)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" attribute."),null;X.setAttribute(E,W)}for(let E in Y){let W=Y[E][0].length;if(W===0)break;X.morphAttributes=X.morphAttributes||{},X.morphAttributes[E]=[];for(let O=0;O<W;++O){let H=[];for(let R=0;R<Y[E].length;++R)H.push(Y[E][R][O]);let G=tU(H);if(!G)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" morphAttribute."),null;X.morphAttributes[E].push(G)}}return X}function tU(J){let Q,$,Z,K=-1,U=0;for(let q=0;q<J.length;++q){let E=J[q];if(Q===void 0)Q=E.array.constructor;if(Q!==E.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=E.itemSize;if($!==E.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(Z===void 0)Z=E.normalized;if(Z!==E.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(K===-1)K=E.gpuType;if(K!==E.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;U+=E.count*$}let Y=new Q(U),N=new N9(Y,$,Z),X=0;for(let q=0;q<J.length;++q){let E=J[q];if(E.isInterleavedBufferAttribute){let W=X/$;for(let O=0,H=E.count;O<H;O++)for(let G=0;G<$;G++){let R=E.getComponent(O,G);N.setComponent(O+W,G,R)}}else Y.set(E.array,X);X+=E.count*$}if(K!==void 0)N.gpuType=K;return N}function b6(J,Q=[]){J.updateMatrixWorld(!0);let $=J.matrixWorld.clone().invert(),Z=new Set;for(let E of Q){if(!E)continue;E.traverse((W)=>Z.add(W))}let K=new Map;J.traverse((E)=>{if(!E.isMesh||Z.has(E))return;if(Array.isArray(E.material))return;if(E.matrixWorld.determinant()<0)return;let W=`${E.material.uuid}|${E.castShadow?1:0}|${E.receiveShadow?1:0}`,O=K.get(W);if(!O)O={material:E.material,castShadow:E.castShadow,receiveShadow:E.receiveShadow,meshes:[]},K.set(W,O);O.meshes.push(E)});let U=new m0;U.name="MergedStaticGeometry",J.add(U);let Y=new Set,N=new H8;for(let E of K.values()){if(E.meshes.length<2)continue;let W=[],O=!0;for(let R of E.meshes){if(!R.geometry||!R.geometry.attributes?.position){O=!1;break}let D=R.geometry.index?R.geometry.toNonIndexed():R.geometry.clone();if(!D.attributes.normal)D.computeVertexNormals();if(!D.attributes.uv)D.setAttribute("uv",new Y8(new Float32Array(D.attributes.position.count*2),2));for(let F of Object.keys(D.attributes))if(F!=="position"&&F!=="normal"&&F!=="uv")D.deleteAttribute(F);D.morphAttributes={},N.multiplyMatrices($,R.matrixWorld),D.applyMatrix4(N),W.push(D)}if(!O||W.length<2){for(let R of W)R.dispose();continue}let H=eU(W,!1);for(let R of W)R.dispose();if(!H)continue;let G=new T(H,E.material);G.castShadow=E.castShadow,G.receiveShadow=E.receiveShadow,U.add(G);for(let R of E.meshes)R.parent?.remove(R),Y.add(R.geometry)}let X=new Set;J.traverse((E)=>{if(E.isMesh&&E.geometry)X.add(E.geometry)});for(let E of Y)if(!X.has(E))E.dispose();function q(E){if(!E.children||E.children.length===0)return;for(let W=E.children.length-1;W>=0;W--){let O=E.children[W];if(q(O),O.isGroup&&O!==U&&!Z.has(O)&&O.children.length===0)E.remove(O)}}q(J),J.updateMatrixWorld(!0),J.traverse((E)=>{if(E.isMesh||E.isGroup)E.matrixAutoUpdate=!1})}var hE=["map","bumpMap","roughnessMap","normalMap","emissiveMap","alphaMap"];function RQ(J){if(!J)return;let Q=new Set,$=new Set,Z=new Set;J.traverse((K)=>{if(K.geometry)Q.add(K.geometry);if(K.material){let U=Array.isArray(K.material)?K.material:[K.material];for(let Y of U){if(!Y)continue;$.add(Y);for(let N of hE)if(Y[N]&&typeof Y[N].dispose==="function")Z.add(Y[N])}}if(K.isLight&&K.shadow&&K.shadow.map)K.shadow.map.dispose(),K.shadow.map=null}),J.parent?.remove(J);for(let K of Z)K.dispose();for(let K of $)K.dispose();for(let K of Q)K.dispose()}function h9(J=1337){let Q=J>>>0;return()=>{return Q=1664525*Q+1013904223>>>0,Q/4294967296}}function y8(J,Q=1,$=1,Z=!0){let K=new t7(J);if(K.wrapS=hJ,K.wrapT=hJ,K.repeat.set(Q,$),K.anisotropy=8,Z)K.colorSpace=EJ;return K.needsUpdate=!0,K}function JY(){let $=document.createElement("canvas");$.width=1024,$.height=512;let Z=$.getContext("2d"),K=document.createElement("canvas");K.width=1024,K.height=512;let U=K.getContext("2d"),Y=h9(4021),N=Z.createLinearGradient(0,0,1024,512);N.addColorStop(0,"#9c5227"),N.addColorStop(0.28,"#be6b35"),N.addColorStop(0.55,"#8e451e"),N.addColorStop(0.82,"#c57239"),N.addColorStop(1,"#984d23"),Z.fillStyle=N,Z.fillRect(0,0,1024,512),U.fillStyle="#4c4c4c",U.fillRect(0,0,1024,512);for(let X=0;X<4;X++){let q=X*512/4,E=128,W=(Y()-0.5)*26;Z.fillStyle=W>0?`rgba(255,180,105,${W/255})`:`rgba(38,14,4,${-W/255})`,Z.fillRect(0,q,1024,128)}for(let X=0;X<512;X+=2){let q=0.005+Y()*0.004,E=2+Y()*6,W=Y()*Math.PI*2,O=Y()>0.42,H=0.05+Y()*0.16;Z.strokeStyle=O?`rgba(42, 16, 6, ${H})`:`rgba(240, 158, 86, ${H*0.85})`,Z.lineWidth=1+Y()*2.2,Z.beginPath();for(let G=0;G<=1024;G+=24){let R=X+Math.sin(G*q+W)*E;if(G===0)Z.moveTo(G,R);else Z.lineTo(G,R)}Z.stroke(),U.strokeStyle=O?"rgba(95,95,95,0.22)":"rgba(55,55,55,0.18)",U.lineWidth=1.5,U.beginPath();for(let G=0;G<=1024;G+=32){let R=X+Math.sin(G*q+W)*E;if(G===0)U.moveTo(G,R);else U.lineTo(G,R)}U.stroke()}for(let X=0;X<7;X++){let q=80+Y()*864,E=40+Y()*432,W=18+Y()*34,O=7+Y()*13,H=Z.createRadialGradient(q,E,1,q,E,W);H.addColorStop(0,"rgba(34, 12, 4, 0.72)"),H.addColorStop(0.55,"rgba(66, 26, 9, 0.35)"),H.addColorStop(1,"rgba(66, 26, 9, 0)"),Z.save(),Z.translate(q,E),Z.scale(1,O/W),Z.fillStyle=H,Z.beginPath(),Z.arc(0,0,W,0,Math.PI*2),Z.fill(),Z.restore()}return{map:y8($,1,1,!0),roughnessMap:y8(K,1,1,!1)}}function GQ(){let $=document.createElement("canvas");$.width=512,$.height=512;let Z=$.getContext("2d"),K=h9(8842),U=Z.createLinearGradient(0,0,512,512);U.addColorStop(0,"#c8b6a2"),U.addColorStop(0.5,"#d5c4b0"),U.addColorStop(1,"#bda893"),Z.fillStyle=U,Z.fillRect(0,0,512,512);for(let X=0;X<240;X++){let q=K()*512,E=0.04+K()*0.1;Z.strokeStyle=K()>0.45?`rgba(115, 92, 70, ${E})`:`rgba(248, 238, 224, ${E})`,Z.lineWidth=0.8+K()*2.5,Z.beginPath(),Z.moveTo(0,q),Z.bezierCurveTo(168.96,q+(K()-0.5)*14,337.92,q+(K()-0.5)*14,512,q+(K()-0.5)*6),Z.stroke()}let Y=Z.getImageData(0,0,512,512),N=Y.data;for(let X=0;X<2800;X++){let q=Math.floor(K()*511),E=Math.floor(K()*511),W=K()>0.5,O=W?255:95,H=W?248:78,G=W?238:62,R=W?0.05:0.06,D=1-R;for(let F=0;F<2;F++)for(let M=0;M<2;M++){let V=((E+F)*512+(q+M))*4;N[V]=N[V]*D+O*R,N[V+1]=N[V+1]*D+H*R,N[V+2]=N[V+2]*D+G*R}}return Z.putImageData(Y,0,0),{map:y8($,2,2,!0)}}function QY(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=document.createElement("canvas");Z.width=512,Z.height=512;let K=Z.getContext("2d"),U=h9(5190);$.fillStyle="#365140",$.fillRect(0,0,512,512);for(let E=0;E<60;E++){let W=U()*512,O=U()*512,H=36+U()*90,G=$.createRadialGradient(W,O,2,W,O,H),R=U()>0.45;G.addColorStop(0,R?"rgba(94, 128, 104, 0.14)":"rgba(20, 34, 26, 0.16)"),G.addColorStop(1,"rgba(42, 64, 51, 0)"),$.fillStyle=G,$.beginPath(),$.arc(W,O,H,0,Math.PI*2),$.fill()}K.fillStyle="#808080",K.fillRect(0,0,512,512);let Y=$.getImageData(0,0,512,512),N=K.getImageData(0,0,512,512),X=Y.data,q=N.data;for(let E=0;E<24000;E++){let W=Math.floor(U()*511),O=Math.floor(U()*511),H=U(),G=H>0.52,R=G?116:16,D=G?148:28,F=G?126:20,M=G?0.12:0.16,V=1-M,z=Math.floor(95+H*75);for(let S=0;S<2;S++)for(let B=0;B<2;B++){let C=((O+S)*512+(W+B))*4;X[C]=X[C]*V+R*M,X[C+1]=X[C+1]*V+D*M,X[C+2]=X[C+2]*V+F*M,q[C]=z,q[C+1]=z,q[C+2]=z}}return $.putImageData(Y,0,0),K.putImageData(N,0,0),{map:y8(Q,4,3,!0),bumpMap:y8(Z,6,4,!1)}}function $Y(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=h9(7712);$.fillStyle="#151916",$.fillRect(0,0,512,512);for(let Y=0;Y<90;Y++){let N=Z()*512,X=Z()*512,q=45+Z()*120,E=Z(),W=E<0.42?"rgba(38, 46, 36, 0.19)":E<0.72?"rgba(48, 36, 28, 0.16)":"rgba(8, 11, 9, 0.24)";for(let O of[-512,0,512])for(let H of[-512,0,512]){let G=N+O,R=X+H;if(G+q<0||G-q>512||R+q<0||R-q>512)continue;let D=$.createRadialGradient(G,R,4,G,R,q);D.addColorStop(0,W),D.addColorStop(1,"rgba(20, 24, 20, 0)"),$.fillStyle=D,$.beginPath(),$.arc(G,R,q,0,Math.PI*2),$.fill()}}let K=$.getImageData(0,0,512,512),U=K.data;for(let Y=0;Y<14000;Y++){let N=Math.floor(Z()*511),X=Math.floor(Z()*511),q=Z()>0.5,E=q?255:0,W=q?255:0,O=q?245:0,H=q?0.022:0.05,G=1-H;for(let R=0;R<2;R++)for(let D=0;D<2;D++){let F=((X+R)*512+(N+D))*4;U[F]=U[F]*G+E*H,U[F+1]=U[F+1]*G+W*H,U[F+2]=U[F+2]*G+O*H}}return $.putImageData(K,0,0),y8(Q,1,1,!0)}function ZY(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d");$.fillStyle="#1a1c1d",$.fillRect(0,0,256,256);let Z=8;for(let K=0;K<256;K+=Z){let U=K/Z%2===0?0:Z/2;for(let Y=0;Y<256;Y+=Z)$.fillStyle="#070809",$.beginPath(),$.arc(Y+U,K,2.3,0,Math.PI*2),$.fill()}return y8(Q,3,2,!0)}function VQ(){let Q=document.createElement("canvas");Q.width=1024,Q.height=1024;let $=Q.getContext("2d"),Z=h9(9921),K=$.createRadialGradient(512,512,40,512,512,512);K.addColorStop(0,"#222526"),K.addColorStop(0.45,"#151718"),K.addColorStop(0.85,"#0d0e10"),K.addColorStop(1,"#090a0b"),$.fillStyle=K,$.fillRect(0,0,1024,1024);for(let U=0;U<90;U++){let Y=Z()*1024,N=Z()*1024,X=40+Z()*140,q=$.createRadialGradient(Y,N,2,Y,N,X);q.addColorStop(0,Z()>0.5?"rgba(54, 58, 56, 0.08)":"rgba(6, 7, 8, 0.12)"),q.addColorStop(1,"rgba(18, 20, 21, 0)"),$.fillStyle=q,$.beginPath(),$.arc(Y,N,X,0,Math.PI*2),$.fill()}return y8(Q,1,1,!0)}function KY(){let $=document.createElement("canvas");$.width=512,$.height=256;let Z=$.getContext("2d");Z.fillStyle="#141618",Z.fillRect(0,0,512,256),Z.strokeStyle="rgba(255,255,255,0.03)",Z.lineWidth=1;for(let K=0;K<512;K+=8)Z.beginPath(),Z.moveTo(K,0),Z.lineTo(K,256),Z.stroke();for(let K=0;K<256;K+=8)Z.beginPath(),Z.moveTo(0,K),Z.lineTo(512,K),Z.stroke();return Z.fillStyle="rgba(210, 214, 218, 0.55)",Z.font="bold 20px sans-serif",Z.textAlign="center",Z.fillText("STUDIO PRO",256,222),Z.fillStyle="rgba(180, 184, 188, 0.35)",Z.font="11px sans-serif",Z.fillText("SOFTBOX 90×60",256,238),y8($,1,1,!0)}function UY(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),Z=128,K=128;$.fillStyle="#111315",$.fillRect(0,0,256,256);let U=$.createRadialGradient(Z,K,104.96,Z,K,125.44);U.addColorStop(0,"#181a1d"),U.addColorStop(0.7,"#262a2e"),U.addColorStop(1,"#0c0d0e"),$.fillStyle=U,$.beginPath(),$.arc(Z,K,125.44,0,Math.PI*2),$.fill(),$.fillStyle="#121417",$.beginPath(),$.arc(Z,K,112.64,0,Math.PI*2),$.fill();let Y=[{x:Z,y:K,tint:"rgba(255, 253, 247, 0.96)"}],N=["rgba(255, 252, 244, 0.95)","rgba(248, 250, 255, 0.95)","rgba(255, 253, 247, 0.96)"];for(let X=0;X<6;X++){let q=X*Math.PI*2/6;Y.push({x:Z+Math.cos(q)*44,y:K+Math.sin(q)*44,tint:N[X%N.length]})}for(let X=0;X<11;X++){let q=X*Math.PI*2/11+0.14;Y.push({x:Z+Math.cos(q)*84,y:K+Math.sin(q)*84,tint:X%3===0?"rgba(255, 252, 244, 0.95)":"rgba(248, 250, 255, 0.95)"})}for(let X of Y){$.fillStyle="#9aa0a6",$.beginPath(),$.arc(X.x,X.y,17,0,Math.PI*2),$.fill(),$.fillStyle="#242629",$.beginPath(),$.arc(X.x,X.y,15,0,Math.PI*2),$.fill();let q=$.createRadialGradient(X.x,X.y,1.5,X.x,X.y,14.5);q.addColorStop(0,"#ffffff"),q.addColorStop(0.32,X.tint),q.addColorStop(0.72,"rgba(148, 150, 154, 0.85)"),q.addColorStop(1,"#242629"),$.fillStyle=q,$.beginPath(),$.arc(X.x,X.y,14.2,0,Math.PI*2),$.fill(),$.strokeStyle="rgba(255, 255, 255, 0.52)",$.lineWidth=1,$.beginPath(),$.arc(X.x,X.y,8.5,0,Math.PI*2),$.stroke()}$.fillStyle="#4f5458";for(let X=0;X<4;X++){let q=Math.PI/4+X*Math.PI/2;$.beginPath(),$.arc(Z+Math.cos(q)*104,K+Math.sin(q)*104,3,0,Math.PI*2),$.fill()}return y8(Q,1,1,!0)}function YY(){let $=document.createElement("canvas");$.width=128,$.height=64;let Z=$.getContext("2d");Z.fillStyle="#f2f4f7",Z.fillRect(0,0,128,64);let K=28,U=32;Z.fillStyle="#2563c9";for(let Y=0;Y<8;Y++){let N=Y*Math.PI/4;Z.save(),Z.translate(K+Math.cos(N)*11,U+Math.sin(N)*11),Z.rotate(N),Z.fillRect(-3,-2.5,6,5),Z.restore()}return Z.beginPath(),Z.arc(K,U,10,0,Math.PI*2),Z.fill(),Z.fillStyle="#f2f4f7",Z.beginPath(),Z.arc(K,U,5,0,Math.PI*2),Z.fill(),Z.fillStyle="#181a1d",Z.font="bold 15px sans-serif",Z.textBaseline="middle",Z.fillText("Free",48,22),Z.font="bold 18px sans-serif",Z.fillText("COLOR",48,42),y8($,1,1,!0)}function NY(){let $=document.createElement("canvas");$.width=1024,$.height=576;let Z=$.getContext("2d"),K=Z.createLinearGradient(0,0,0,576);K.addColorStop(0,"#0a1526"),K.addColorStop(0.55,"#132844"),K.addColorStop(0.84,"#1f3b5c"),K.addColorStop(1,"#2b323b"),Z.fillStyle=K,Z.fillRect(0,0,1024,576);let U=Z.createRadialGradient(512,357.12,24,512,357.12,471.04);U.addColorStop(0,"rgba(130, 178, 224, 0.34)"),U.addColorStop(0.55,"rgba(72, 122, 176, 0.16)"),U.addColorStop(1,"rgba(10, 21, 38, 0)"),Z.fillStyle=U,Z.fillRect(0,0,1024,576);let Y=Z.createRadialGradient(512,552.96,12,512,552.96,389.12);Y.addColorStop(0,"rgba(232, 168, 108, 0.32)"),Y.addColorStop(0.5,"rgba(200, 130, 76, 0.1)"),Y.addColorStop(1,"rgba(200, 130, 76, 0)"),Z.fillStyle=Y,Z.fillRect(0,0,1024,576),Z.fillStyle="rgba(0, 0, 0, 0.14)";for(let W=0;W<576;W+=6)Z.fillRect(0,W,1024,1.5);Z.fillStyle="rgba(0, 0, 0, 0.08)";for(let W=0;W<1024;W+=6)Z.fillRect(W,0,1,576);let N=8,X=5;Z.strokeStyle="rgba(6, 10, 16, 0.42)",Z.lineWidth=2;for(let W=1;W<N;W++){let O=Math.round(W*1024/N);Z.beginPath(),Z.moveTo(O,0),Z.lineTo(O,576),Z.stroke()}for(let W=1;W<X;W++){let O=Math.round(W*576/X);Z.beginPath(),Z.moveTo(0,O),Z.lineTo(1024,O),Z.stroke()}let q=Z.createRadialGradient(512,288,184.32,512,288,634.88);q.addColorStop(0,"rgba(0, 0, 0, 0)"),q.addColorStop(1,"rgba(4, 8, 14, 0.45)"),Z.fillStyle=q,Z.fillRect(0,0,1024,576);let E=y8($,1,1,!0);return E.wrapS=gJ,E.wrapT=gJ,E}function qY(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=document.createElement("canvas");Z.width=512,Z.height=512;let K=Z.getContext("2d"),U=h9(91427);$.fillStyle="#8b867e",$.fillRect(0,0,512,512),K.fillStyle="#808080",K.fillRect(0,0,512,512);for(let E=0;E<64;E++){let W=U()*512,O=U()*512,H=36+U()*96,G=U(),R=G<0.36?"rgba(156, 150, 141, 0.14)":G<0.72?"rgba(120, 115, 107, 0.14)":"rgba(163, 157, 147, 0.12)";for(let D of[-512,0,512])for(let F of[-512,0,512]){let M=W+D,V=O+F;if(M+H<0||M-H>512||V+H<0||V-H>512)continue;let z=$.createRadialGradient(M,V,4,M,V,H);z.addColorStop(0,R),z.addColorStop(1,"rgba(139, 134, 126, 0)"),$.fillStyle=z,$.beginPath(),$.arc(M,V,H,0,Math.PI*2),$.fill()}}let Y=$.getImageData(0,0,512,512),N=K.getImageData(0,0,512,512),X=Y.data,q=N.data;for(let E=0;E<512;E++){let W=E%4===0?-5:E%2===0?3:0;for(let O=0;O<512;O++){let H=(E*512+O)*4,G=O%3===0?-4:2,D=(U()-0.5)*18+W+G;X[H]=Math.max(85,Math.min(182,X[H]+D)),X[H+1]=Math.max(82,Math.min(176,X[H+1]+D*0.98)),X[H+2]=Math.max(76,Math.min(168,X[H+2]+D*0.94));let F=Math.max(60,Math.min(200,Math.round(128+D*2.2)));q[H]=F,q[H+1]=F,q[H+2]=F}}return $.putImageData(Y,0,0),K.putImageData(N,0,0),{map:y8(Q,5,4,!0),bumpMap:y8(Z,8,6,!1)}}function XY(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=document.createElement("canvas");Z.width=512,Z.height=512;let K=Z.getContext("2d"),U=h9(73519);$.fillStyle="#67452a",$.fillRect(0,0,512,512),K.fillStyle="#888888",K.fillRect(0,0,512,512);let Y=12,N=512/Y;for(let X=0;X<Y;X++){let q=X*N,E=(U()-0.5)*34,W=Math.max(82,Math.min(128,Math.round(103+E))),O=Math.max(52,Math.min(90,Math.round(69+E*0.72))),H=Math.max(28,Math.min(60,Math.round(42+E*0.52)));$.fillStyle=`rgb(${W},${O},${H})`,$.fillRect(q,0,N-1.2,512);let G=Math.round(126+(U()-0.5)*20);K.fillStyle=`rgb(${G},${G},${G})`,K.fillRect(q,0,N-1.2,512);for(let D=0;D<16;D++){let F=q+2+U()*(N-5),M=U()>0.42,V=M?0.12+U()*0.16:0.08+U()*0.12;$.strokeStyle=M?`rgba(34, 19, 10, ${V})`:`rgba(164, 118, 72, ${V})`,$.lineWidth=0.7+U()*1.6;let z=(U()-0.5)*7,S=(U()-0.5)*7,B=F+(U()-0.5)*3;$.beginPath(),$.moveTo(F,0),$.bezierCurveTo(F+z,174.08,F+S,348.16,B,512),$.stroke(),K.strokeStyle=M?"rgba(92, 92, 92, 0.38)":"rgba(154, 154, 154, 0.25)",K.lineWidth=0.8+U()*1.1,K.beginPath(),K.moveTo(F,0),K.bezierCurveTo(F+z,174.08,F+S,348.16,B,512),K.stroke()}let R=Math.floor((X*0.37+U()*0.25)%1*512);$.fillStyle="rgba(24, 14, 8, 0.62)",$.fillRect(q,R,N,1.3),K.fillStyle="#383838",K.fillRect(q,R,N,1.5),$.fillStyle="rgba(24, 14, 8, 0.65)",$.fillRect(q+N-1.2,0,1.2,512),K.fillStyle="#303030",K.fillRect(q+N-1.2,0,1.4,512)}return{map:y8(Q,3,3,!0),bumpMap:y8(Z,3,3,!1)}}function EY(){let Q=document.createElement("canvas");Q.width=512,Q.height=512;let $=Q.getContext("2d"),Z=h9(82163);$.fillStyle="#54361f",$.fillRect(0,0,512,512);let K=8,U=512/K;for(let Y=0;Y<K;Y++){let N=Y*U,X=(Z()-0.5)*20,q=Math.max(66,Math.min(104,Math.round(84+X))),E=Math.max(42,Math.min(72,Math.round(54+X*0.72))),W=Math.max(22,Math.min(44,Math.round(31+X*0.5)));$.fillStyle=`rgb(${q},${E},${W})`,$.fillRect(N,0,U,512);for(let O=0;O<18;O++){let H=N+Z()*U,G=Z()>0.44,R=0.08+Z()*0.14;$.strokeStyle=G?`rgba(26, 15, 8, ${R})`:`rgba(138, 96, 58, ${R*0.85})`,$.lineWidth=0.8+Z()*1.6,$.beginPath(),$.moveTo(H,0),$.bezierCurveTo(H+(Z()-0.5)*6,168.96,H+(Z()-0.5)*6,343.04,H+(Z()-0.5)*3,512),$.stroke()}$.fillStyle="rgba(22, 12, 6, 0.25)",$.fillRect(N+U-1,0,1,512)}return y8(Q,2,1,!0)}function WY(){let $=document.createElement("canvas");$.width=256,$.height=512;let Z=$.getContext("2d"),K=h9(91247),U=Z.createLinearGradient(0,0,0,512);U.addColorStop(0,"#0a1326"),U.addColorStop(0.58,"#13213b"),U.addColorStop(0.84,"#1a2b48"),U.addColorStop(1,"#253048"),Z.fillStyle=U,Z.fillRect(0,0,256,512);let Y=Z.createRadialGradient(128,481.28,8,128,481.28,184.32);Y.addColorStop(0,"rgba(130, 148, 184, 0.20)"),Y.addColorStop(1,"rgba(10, 19, 38, 0.0)"),Z.fillStyle=Y,Z.fillRect(0,0,256,512);for(let N=0;N<42;N++){let X=K()*256,q=K()*512*0.58,E=0.5+K()*1.1,W=0.22+K()*0.45;Z.fillStyle=`rgba(220, 232, 255, ${W})`,Z.beginPath(),Z.arc(X,q,E,0,Math.PI*2),Z.fill()}return y8($,1,1,!0)}function OY(){let Q=document.createElement("canvas");Q.width=256,Q.height=256;let $=Q.getContext("2d"),Z=h9(92319);$.fillStyle="#2d3138",$.fillRect(0,0,256,256);for(let K=0;K<256;K+=2){let U=(Z()-0.5)*6,Y=K%4===0?5:-4,N=Math.round(45+Y+U),X=Math.round(49+Y+U),q=Math.round(56+Y+U);$.fillStyle=`rgb(${N},${X},${q})`,$.fillRect(0,K,256,1.5)}for(let K=0;K<256;K+=6){let U=0.04+Z()*0.05;$.fillStyle=Z()>0.5?`rgba(255,255,255,${U})`:`rgba(0,0,0,${U*1.3})`,$.fillRect(K,0,1,256)}return y8(Q,2,4,!0)}function HY(){let $=document.createElement("canvas");$.width=256,$.height=512;let Z=$.getContext("2d"),K=Z.createLinearGradient(0,0,0,512);K.addColorStop(0,"#7c828a"),K.addColorStop(0.28,"#a4a7aa"),K.addColorStop(0.68,"#b4b1aa"),K.addColorStop(0.72,"#867e74"),K.addColorStop(1,"#625b52"),Z.fillStyle=K,Z.fillRect(0,0,256,512),Z.strokeStyle="rgba(55, 58, 64, 0.22)",Z.lineWidth=2,Z.beginPath(),Z.moveTo(0,71.68),Z.lineTo(56.32,128),Z.lineTo(199.68,128),Z.lineTo(256,71.68),Z.stroke(),Z.beginPath(),Z.moveTo(56.32,128),Z.lineTo(56.32,353.28),Z.moveTo(199.68,128),Z.lineTo(199.68,353.28),Z.stroke();let U=Z.createRadialGradient(128,122.88,6,128,143.36,112.64);U.addColorStop(0,"rgba(255, 248, 232, 0.36)"),U.addColorStop(1,"rgba(255, 248, 232, 0.0)"),Z.fillStyle=U,Z.fillRect(0,0,256,368.64),Z.save();let Y=Z.createLinearGradient(0,76.8,230.4,332.8);return Y.addColorStop(0,"rgba(255,255,255,0.0)"),Y.addColorStop(0.45,"rgba(255,255,255,0.14)"),Y.addColorStop(0.55,"rgba(255,255,255,0.06)"),Y.addColorStop(1,"rgba(255,255,255,0.0)"),Z.fillStyle=Y,Z.fillRect(0,0,256,512),Z.restore(),y8($,1,1,!0)}function DY(){let $=document.createElement("canvas");$.width=1024,$.height=576;let Z=$.getContext("2d"),K=Z.createRadialGradient(512,288,40,512,288,634.88);K.addColorStop(0,"#181e28"),K.addColorStop(1,"#0f1319"),Z.fillStyle=K,Z.fillRect(0,0,1024,576);let U=8,Y=5;Z.strokeStyle="rgba(255, 255, 255, 0.055)",Z.lineWidth=1.5;for(let N=1;N<U;N++){let X=N*1024/U;Z.beginPath(),Z.moveTo(X,0),Z.lineTo(X,576),Z.stroke()}for(let N=1;N<Y;N++){let X=N*576/Y;Z.beginPath(),Z.moveTo(0,X),Z.lineTo(1024,X),Z.stroke()}return Z.strokeStyle="rgba(214, 152, 92, 0.55)",Z.lineWidth=2.5,Z.strokeRect(470,212,84,52),Z.fillStyle="rgba(232, 186, 138, 0.85)",Z.beginPath(),Z.moveTo(502,227),Z.lineTo(527,238),Z.lineTo(502,249),Z.closePath(),Z.fill(),Z.fillStyle="rgba(235, 232, 226, 0.88)",Z.font='600 28px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif',Z.textAlign="center",Z.textBaseline="middle",Z.fillText("LED 16:9 · Вставьте ссылку YouTube",512,306),Z.fillStyle="rgba(167, 161, 150, 0.65)",Z.font='400 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif',Z.fillText("Управление в панели справа",512,342),y8($,1,1,!0)}var G8={length:10.8,width:6.5,height:3.6,eaveHeight:2.26,bevelStartZ:-1.72,wallThick:0.16,plinthHeight:0.24,plinthOverhang:0.22};function gE(J){let Q=new m0;Q.name="WorshipHallDiorama",J.add(Q);let $=JY(),Z=GQ(),K=QY(),U=$Y(),Y=ZY(),N=VQ(),X=KY(),q={birch:new p0({map:Z.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new p0({map:Z.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new p0({color:1447961,roughness:0.88,metalness:0.05}),interiorWall:new p0({map:U,color:16777215,roughness:0.92,metalness:0.02}),ceilingDark:new p0({map:U,color:13159878,roughness:0.95,metalness:0.02}),carpet:new p0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.014,color:12046272,roughness:0.93,metalness:0}),stageCarpet:new p0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.012,color:13164240,roughness:0.9,metalness:0}),stepTrim:new p0({color:1316630,roughness:0.65,metalness:0.12}),curtain:new p0({color:855822,roughness:0.96,metalness:0}),pewWood:new p0({map:$.map,roughnessMap:$.roughnessMap,color:16766904,roughness:0.3,metalness:0.06}),pewSeat:new p0({color:2106402,roughness:0.86,metalness:0.02}),pewMetal:new p0({color:1316375,roughness:0.45,metalness:0.65}),aluminum:new p0({color:13685976,roughness:0.28,metalness:0.88}),darkMetal:new p0({color:1974564,roughness:0.42,metalness:0.78}),speakerBox:new p0({color:1382168,roughness:0.72,metalness:0.14}),speakerGrille:new p0({map:Y,color:2040356,roughness:0.58,metalness:0.52}),paCabinet:new p0({color:1250582,roughness:0.68,metalness:0.16}),paGrille:new p0({map:Y,color:1777184,roughness:0.54,metalness:0.55}),softboxHood:new p0({map:X,color:16777215,roughness:0.82,metalness:0.05,side:h8}),softboxPlain:new p0({color:1316376,roughness:0.84,metalness:0.05,side:h8}),softboxDiffuser:new p0({color:16775406,emissive:16773336,emissiveIntensity:2.2,roughness:0.3,side:h8}),ledTube:new p0({color:16777215,emissive:16251903,emissiveIntensity:3.4,roughness:0.15}),crossMetal:new p0({color:2500906,roughness:0.34,metalness:0.78}),crossGlow:new p0({color:13621972,emissive:11058354,emissiveIntensity:0.65,roughness:0.4}),tvBezel:new p0({color:1184533,roughness:0.38,metalness:0.45}),tvScreen:new p0({color:1840145,roughness:0.12,metalness:0.28}),studioFloor:new p0({map:N,color:16777215,roughness:0.9,metalness:0.04})},E=new T(new f9(46,64),q.studioFloor);E.rotation.x=-Math.PI/2,E.position.y=-(G8.plinthHeight+0.08),E.receiveShadow=!0,Q.add(E);let W=pE(Q,q);mE(Q,q),dE(Q,q);let O=uE(Q,q),H=cE(Q,q);nE(Q,q,H),sE(Q,q);let G=iE(Q,q);aE(Q,q),b6(Q,[W]);let R=rE(J,Q,H,G,O);return{root:Q,lights:R,materials:q,softboxParts:H,ceilingParts:G,crossGlowParts:O,leftWallGroup:W}}function pE(J,Q){let{length:$,width:Z,height:K,eaveHeight:U,bevelStartZ:Y,wallThick:N,plinthHeight:X,plinthOverhang:q}=G8,E=$/2,W=Z/2,O=new m0;O.name="DioramaShell",J.add(O);let H=new T(new c($+2*(N+q),X,Z+2*(N+q)),Q.birch);H.position.set(0,-X/2-0.08,0),H.castShadow=!0,H.receiveShadow=!0,O.add(H);let G=new T(new c($+2*N,0.1,Z+2*N),Q.birchDarker);G.position.set(0,-0.05,0),G.castShadow=!0,G.receiveShadow=!0,O.add(G);let R=new T(new D8($,Z),Q.carpet);R.rotation.x=-Math.PI/2,R.position.set(0,0.002,0),R.receiveShadow=!0,O.add(R);let D=new T(new c($+N,0.075,N),Q.birch);D.position.set(-N/2,0.0375,W+N/2),D.castShadow=!0,D.receiveShadow=!0,O.add(D);let F=new T(new c(N,0.075,Z+2*N),Q.birch);F.position.set(E+N/2,0.0375,0),F.castShadow=!0,F.receiveShadow=!0,O.add(F);let M=new b8;M.moveTo(-(W+N),0),M.lineTo(W+N,0),M.lineTo(W+N,U+0.06),M.lineTo(-(Y-0.05),K+N),M.lineTo(-(W+N),K+N),M.closePath();let V=new k9(M,{depth:N,bevelEnabled:!1});V.rotateY(Math.PI/2);let z=new T(V,Q.exteriorShell);z.position.set(-E-N,0,0),z.castShadow=!0,z.receiveShadow=!0,O.add(z);let S=new b8;S.moveTo(-W,0),S.lineTo(W,0),S.lineTo(W,U),S.lineTo(-Y,K),S.lineTo(-W,K),S.closePath();let B=new D9(S);B.rotateY(Math.PI/2);let C=B.attributes.position,v=B.attributes.uv;for(let $0=0;$0<C.count;$0++)v.setXY($0,(C.getZ($0)+W)/Z,C.getY($0)/K);v.needsUpdate=!0;let k=new T(B,Q.interiorWall);k.position.set(-E+0.005,0,0),k.receiveShadow=!0,O.add(k);let _=new T(new c(N+0.008,K+N,0.03),Q.birch);_.position.set(-E-N/2,(K+N)/2,W+N-0.01),_.castShadow=!0,_.receiveShadow=!0,O.add(_);let A=new T(new c(0.03,K+N,N+0.008),Q.birch);A.position.set(-E-0.01,(K+N)/2,W+N/2),A.castShadow=!0,A.receiveShadow=!0,O.add(A);let y=new T(new c($+N,U+0.06,N),Q.exteriorShell);y.position.set(-N/2,(U+0.06)/2,-W-N/2),y.castShadow=!0,y.receiveShadow=!0,O.add(y);let f=new T(new D8($,U),Q.interiorWall);f.position.set(0,U/2,-W+0.004),f.receiveShadow=!0,O.add(f);let p=Y- -W,n=K-U,d=Math.hypot(p,n),o=Math.atan2(n,p),l=(-W+Y)/2,K0=(U+K)/2,Y0=new m0;Y0.position.set(0,K0,l),Y0.rotation.x=-o;let F0=new T(new c($+N,N,d+0.14),Q.exteriorShell);F0.position.set(-N/2,N/2,0),F0.castShadow=!0,F0.receiveShadow=!0,Y0.add(F0);let X0=new T(new D8($,d+0.02),Q.ceilingDark);X0.rotation.x=Math.PI/2,X0.position.set(0,-0.003,0),X0.receiveShadow=!0,Y0.add(X0),O.add(Y0);let u=W+N-Y,E0=(Y+W+N)/2,_0=new T(new c($+N,N,u),Q.exteriorShell);_0.position.set(-N/2,K+N/2,E0-0.028),_0.castShadow=!0,_0.receiveShadow=!0,O.add(_0);let W0=new T(new D8($,W-Y+0.02),Q.ceilingDark);W0.rotation.x=Math.PI/2,W0.position.set(0,K-0.003,(Y+W)/2),W0.receiveShadow=!0,O.add(W0);let U0=new T(new c($+N+0.012,N+0.006,0.036),Q.birch);U0.position.set(-N/2,K+N/2,W+N-0.008),U0.castShadow=!0,U0.receiveShadow=!0,O.add(U0);let R0=new b8;R0.moveTo(-(W+N),K),R0.lineTo(-Y,K),R0.lineTo(W,U),R0.lineTo(W,0),R0.lineTo(W+N,0),R0.lineTo(W+N,U+0.08),R0.lineTo(-(Y-0.06),K+N),R0.lineTo(-(W+N),K+N),R0.closePath();let h0=new k9(R0,{depth:0.032,bevelEnabled:!1});h0.rotateY(Math.PI/2);let v0=new T(h0,Q.birch);v0.position.set(E-0.004,0,0),v0.castShadow=!0,v0.receiveShadow=!0,O.add(v0);let a=new T(new c($+N,0.025,N),Q.birchDarker);a.position.set(-N/2,K+0.004,W+N/2),O.add(a);let q0=new m0;q0.name="SymmetricLeftWall",q0.visible=!1,O.add(q0);let w=new T(new D8($+0.04,U),Q.interiorWall);w.rotation.y=Math.PI,w.position.set(0,U/2,W-0.008),w.castShadow=!1,w.receiveShadow=!0,q0.add(w);let z0=new m0;z0.position.set(0,K0,-l),z0.rotation.x=o;let t=new T(new D8($+0.04,d+0.04),Q.ceilingDark);return t.rotation.x=Math.PI/2,t.position.set(0,-0.003,0),t.castShadow=!1,t.receiveShadow=!0,z0.add(t),q0.add(z0),q0}function mE(J,Q){let{length:$,width:Z}=G8,K=$/2,U=Z/2,Y=new m0;Y.name="CurvedStage",J.add(Y);function N(W,O,H,G,R){let D=new b8,F=40;D.moveTo(-K,-U),D.lineTo(-K,U);for(let B=0;B<=40;B++){let C=B/40,v=U-C*Z,k=v/U,_=W+O*Math.cos(k*(Math.PI/2));D.lineTo(_,v)}D.closePath();let M=new k9(D,{depth:H,bevelEnabled:!1,curveSegments:32});M.rotateX(-Math.PI/2);let V=M.attributes.position,z=M.attributes.uv;for(let B=0;B<V.count;B++)z.setXY(B,(V.getX(B)+K)*0.18,(V.getZ(B)+U)*0.18);z.needsUpdate=!0;let S=new T(M,[R,Q.stepTrim]);return S.position.y=G,S.castShadow=!0,S.receiveShadow=!0,S}let X=N(-2.42,0.42,0.2,0.001,Q.carpet);Y.add(X);let q=N(-2.82,0.4,0.21,0.201,Q.stageCarpet);Y.add(q);function E(W,O,H){let G=[],R=36;for(let M=0;M<=36;M++){let V=M/36,z=-U+V*Z,S=z/U,B=W+O*Math.cos(S*(Math.PI/2))+0.008;G.push(new P(B,H,z))}let D=new WJ(G),F=new T(new OJ(D,44,0.014,8,!1),Q.stepTrim);F.castShadow=!0,Y.add(F)}E(-2.42,0.42,0.198),E(-2.82,0.4,0.408)}function FY(J){let Q=new m0,$=new b8;$.moveTo(0,0),$.lineTo(0.42,0),$.lineTo(0.42,0.11),$.lineTo(0.14,0.34),$.lineTo(0.02,0.32),$.lineTo(0,0.22),$.closePath();let Z=new k9($,{depth:0.62,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});Z.translate(-0.21,0,-0.31);let K=new T(Z,J.speakerBox);K.castShadow=!0,K.receiveShadow=!0,Q.add(K);let U=Math.atan2(0.23000000000000004,0.27999999999999997),Y=Math.hypot(0.27999999999999997,0.23000000000000004),N=new T(new c(Y*0.88,0.014,0.54),J.speakerGrille);N.position.set(0.075,0.228,0),N.rotation.z=-U,N.castShadow=!0,Q.add(N);let X=new c(0.12,0.06,0.018);for(let q of[-1,1]){let E=new T(X,J.darkMetal);E.position.set(-0.02,0.13,q*0.315),Q.add(E)}return Q}function dE(J,Q){let Z=FY(Q);Z.position.set(-3.12,0.412,2.02),Z.rotation.y=Math.PI-0.32,J.add(Z);let K=FY(Q);K.position.set(-3.08,0.412,-1.68),K.rotation.y=Math.PI+0.36,J.add(K)}function uE(J,Q){let $=-G8.length/2,Z=G8.width/2,K=0.41,U=new m0;U.name="StageCurtains";let Y=-Z+0.03,X=Z-0.03-Y,q=44,E=q*4,O=new D8(X,1,E,6),H=O.attributes.position;for(let F0=0;F0<H.count;F0++){let X0=H.getX(F0),u=H.getY(F0)+0.5,E0=-X0,_0=G8.height-0.025;if(E0<G8.bevelStartZ){let h0=(G8.bevelStartZ-E0)/(G8.bevelStartZ- -Z);_0=G8.height-0.025-h0*(G8.height-G8.eaveHeight)}let W0=0.41+u*(_0-0.41),U0=0.048*(0.72+0.28*(1-u)),R0=Math.sin(X0/X*q*Math.PI*2)*U0+Math.sin(X0/X*(q*0.37)*Math.PI*2)*0.012;H.setY(F0,W0),H.setZ(F0,R0)}O.computeVertexNormals();let G=new T(O,Q.curtain);G.rotation.y=Math.PI/2,G.position.set($+0.09,0,0),G.castShadow=!0,G.receiveShadow=!0,U.add(G),J.add(U);let R=new m0;R.position.set($+0.21,2.02,0);let D=new T(new c(0.055,1.32,0.068),Q.crossMetal);D.castShadow=!0,R.add(D);let F=new T(new c(0.055,0.068,0.78),Q.crossMetal);F.position.set(0,0.24,0),F.castShadow=!0,R.add(F);let M=new T(new c(0.018,1.34,0.088),Q.crossGlow);M.position.set(-0.032,0,0),R.add(M);let V=new T(new c(0.018,0.088,0.8),Q.crossGlow);V.position.set(-0.032,0.24,0),R.add(V);for(let F0 of[-0.42,0.24]){let X0=new T(new n0(0.012,0.012,0.16,8),Q.darkMetal);X0.rotation.z=Math.PI/2,X0.position.set(-0.1,F0,0),R.add(X0)}J.add(R);let z=-2.45,S=0,B=3.08,C=new m0;C.name="CeilingSuspendedTV",C.position.set(z,B,S);let v=G8.height-B,k=new T(new c(0.24,0.024,0.24),Q.darkMetal);k.position.set(-0.08,v-0.014,0),C.add(k);let _=new n0(0.008,0.008,0.018,8);for(let F0 of[-0.08,0.08])for(let X0 of[-0.08,0.08]){let u=new T(_,Q.aluminum);u.position.set(-0.08+F0,v-0.026,X0),C.add(u)}let A=v*0.55,y=v-A+0.04,f=new T(new n0(0.026,0.026,A,14),Q.darkMetal);f.position.set(-0.08,v-A/2,0),f.castShadow=!0,C.add(f);let p=new T(new n0(0.034,0.034,0.05,14),Q.aluminum);p.position.set(-0.08,v-A,0),C.add(p);let n=new T(new n0(0.02,0.02,y,14),Q.darkMetal);n.position.set(-0.08,y/2-0.02,0),n.castShadow=!0,C.add(n);let d=new m0;d.rotation.z=-0.09,C.add(d);let o=new T(new c(0.07,0.16,0.14),Q.darkMetal);o.position.set(-0.055,0,0),d.add(o);let l=new T(new c(0.025,0.06,0.58),Q.darkMetal);l.position.set(-0.035,0,0),d.add(l);for(let F0 of[-0.24,0.24]){let X0=new T(new c(0.022,0.42,0.035),Q.darkMetal);X0.position.set(-0.025,0,F0),d.add(X0)}let K0=new T(new c(0.048,0.78,1.36),Q.tvBezel);K0.castShadow=!0,K0.receiveShadow=!0,d.add(K0);let Y0=new T(new D8(1.31,0.73),Q.tvScreen);return Y0.rotation.y=Math.PI/2,Y0.position.set(0.026,0,0),d.add(Y0),J.add(C),{glowMeshes:[M,V],crossPosition:R.position.clone()}}function lE(J,Q=0.018){let $=new m0;$.name="HalfCouplerClamp";let Z=Q+0.017,K=0.046,U=new T(new P9(Q+0.009,0.011,10,22),J.aluminum);U.scale.set(1,1,1.85),U.castShadow=!0,$.add(U);let Y=new T(new c(0.026,0.024,K),J.aluminum);Y.position.set(-Z-0.004,0,0),$.add(Y);let N=new T(new n0(0.0055,0.0055,K+0.01,8),J.darkMetal);N.rotation.x=Math.PI/2,N.position.set(-Z-0.008,0,0),$.add(N);let X=new T(new c(0.032,0.028,K*0.85),J.aluminum);X.position.set(Z+0.006,0.004,0),$.add(X);let q=new T(new n0(0.0055,0.0055,0.075,8),J.aluminum);q.rotation.z=Math.PI/2,q.position.set(Z+0.026,0.006,0),$.add(q);let E=new T(new n0(0.013,0.013,0.02,12),J.darkMetal);E.rotation.z=Math.PI/2,E.position.set(Z+0.056,0.006,0),$.add(E);let W=new T(new c(0.014,0.068,0.018),J.darkMetal);W.position.set(Z+0.062,0.006,0),W.rotation.x=0.35,$.add(W);let O=new T(new c(0.034,0.026,0.042),J.aluminum);O.position.set(0,-Z-0.004,0),$.add(O);let H=0.11,G=new T(new n0(0.0095,0.0095,H,12),J.aluminum);G.position.set(0,-Z-0.014-H/2,0),G.castShadow=!0,$.add(G);let R=new T(new n0(0.013,0.013,0.012,12),J.darkMetal);return R.position.set(0,-Z-0.022,0),$.add(R),{group:$,pinTipY:-Z-0.014-H}}function RY(J,Q,$,Z,K){let U=J/2,Y=Q/2,N=$/2,X=Z/2,q=-K/2,E=K/2,W=[],O=[];function H(C,v,k,_,A=!1){if(W.push(...C,...v,...k,...C,...k,..._),A)O.push(1,0,0,0,0,1,1,0,0,1,1,1);else O.push(0,0,1,0,1,1,0,0,1,1,0,1)}let G=[-U,Y,q],R=[U,Y,q],D=[U,-Y,q],F=[-U,-Y,q],M=[-N,X,E],V=[N,X,E],z=[N,-X,E],S=[-N,-X,E];H(G,R,V,M),H(F,G,M,S),H(R,D,z,V),H(z,S,F,D,!1);let B=new g8;return B.setAttribute("position",new Y8(W,3)),B.setAttribute("uv",new Y8(O,2)),B.addGroup(0,18,0),B.addGroup(18,6,1),B.computeVertexNormals(),B}function cE(J,Q){let $=new m0;$.name="LightingTruss",J.add($);let Z=-0.42,K=3.36,U=-1.68,Y=1.68,N=Y-U,X=(U+Y)/2,q=0.125,E=0.018,W=new n0(E,E,N,10);W.rotateX(Math.PI/2);let O=[[-q,-q],[q,-q],[-q,q],[q,q]];for(let[v,k]of O){let _=new T(W,Q.aluminum);_.position.set(Z+v,K+k,X),_.castShadow=!0,$.add(_)}let H=new P(0,1,0);function G(v,k,_=0.009){let A=new P().subVectors(k,v),y=A.length(),f=new T(new n0(_,_,y,6),Q.aluminum);f.position.copy(v).add(k).multiplyScalar(0.5),f.quaternion.setFromUnitVectors(H,A.normalize()),$.add(f)}let R=15,D=N/R;for(let v=0;v<=R;v++){let k=U+v*D;if(v===0||v===R||v%2===0){let _=new P(Z-q,K-q,k),A=new P(Z+q,K-q,k),y=new P(Z+q,K+q,k),f=new P(Z-q,K+q,k);G(_,A,0.011),G(A,y,0.011),G(y,f,0.011),G(f,_,0.011)}if(v<R){let _=k+D,A=v%2===0;G(new P(Z+q,K+(A?-q:q),k),new P(Z+q,K+(A?q:-q),_)),G(new P(Z-q,K+(A?q:-q),k),new P(Z-q,K+(A?-q:q),_)),G(new P(Z+(A?-q:q),K+q,k),new P(Z+(A?q:-q),K+q,_)),G(new P(Z+(A?q:-q),K-q,k),new P(Z+(A?-q:q),K-q,_))}}let F=[-1.46,0,1.46];for(let v of F){let k=G8.height-(K+q),_=new T(new n0(0.014,0.014,k,8),Q.darkMetal);_.position.set(Z,K+q+k/2,v),$.add(_);let A=new T(new c(0.18,0.025,0.18),Q.darkMetal);A.position.set(Z,G8.height-0.014,v),$.add(A)}let M=RY(0.24,0.22,0.94,0.48,0.44),V=[Q.softboxPlain,Q.softboxHood],z=new P(-4.05,1.32,0),S=[],B=[];function C(v,k=1){let _=Z+k*q,A=K-q,y=new m0;y.position.set(_,A,v),$.add(y);let{group:f,pinTipY:p}=lE(Q,E);if(k<0)f.rotation.y=Math.PI;y.add(f);let n=A+p-0.16,d=new P(_,n,v),o=new P().subVectors(z,d),l=Math.hypot(o.x,o.z),K0=Math.atan2(o.x,o.z),Y0=Math.atan2(-o.y,l),F0=new m0;F0.position.set(0,p,0),F0.rotation.y=K0,y.add(F0);let X0=new T(new n0(0.019,0.022,0.072,14),Q.darkMetal);X0.position.set(0,0.018,0),F0.add(X0);let u=new T(new n0(0.005,0.005,0.045,8),Q.aluminum);u.rotation.z=Math.PI/2,u.position.set(0.024,0.022,0),F0.add(u);let E0=new T(new c(0.012,0.036,0.014),Q.darkMetal);E0.position.set(0.046,0.022,0),F0.add(E0);let _0=new T(new c(0.31,0.026,0.034),Q.darkMetal);_0.position.set(0,-0.022,0),_0.castShadow=!0,F0.add(_0);for(let $0 of[-1,1]){let Q0=new T(new c(0.024,0.165,0.034),Q.darkMetal);Q0.position.set($0*0.145,-0.095,0),Q0.castShadow=!0,F0.add(Q0);let g0=new T(new n0(0.024,0.024,0.02,14),Q.aluminum);if(g0.rotation.z=Math.PI/2,g0.position.set($0*0.164,-0.16,0),F0.add(g0),$0===1){let k0=new T(new c(0.014,0.068,0.018),Q.darkMetal);k0.position.set(0.18,-0.175,-0.018),k0.rotation.x=0.5,F0.add(k0)}}let W0=new m0;W0.position.set(0,-0.16,0),W0.rotation.x=Y0,F0.add(W0);let U0=new T(new n0(0.11,0.118,0.28,18),Q.darkMetal);U0.rotation.x=Math.PI/2,U0.position.set(0,0,-0.02),U0.castShadow=!0,W0.add(U0);let R0=new T(new n0(0.125,0.125,0.04,18),Q.aluminum);R0.rotation.x=Math.PI/2,R0.position.set(0,0,0.11),W0.add(R0);let h0=new T(new n0(0.082,0.102,0.055,16),Q.aluminum);h0.rotation.x=Math.PI/2,h0.position.set(0,0,-0.175),W0.add(h0);let v0=new T(new P9(0.052,0.008,8,16,Math.PI),Q.darkMetal);v0.position.set(0,0.095,-0.11),v0.rotation.y=Math.PI/2,W0.add(v0);let a=new T(M,V);a.position.set(0,0,0.34),a.castShadow=!0,W0.add(a);let q0=new T(new D8(0.88,0.43),Q.softboxDiffuser);q0.position.set(0,0,0.545),W0.add(q0),S.push(q0);let w=new WJ([new P(-k*q*0.2,2*q,0.08),new P(0.06*k,q,0.11),new P(0.08*k,-0.06,0.05),new P(0,p-0.03,0)]),z0=new T(new OJ(w,18,0.0038,6,!1),Q.aluminum);y.add(z0);let t=o.clone().normalize();B.push(d.clone().addScaledVector(t,0.56))}return C(1.32,1),C(-1.32,-1),{diffuserMeshes:S,lampPositions:B,stageAimCenter:z}}function nE(J,Q,$){let Z=new m0;Z.name="WallMountedSquareSoftbox",J.add(Z);let K=G8.width/2,U=G8.bevelStartZ- -K,Y=G8.height-G8.eaveHeight,N=Math.atan2(Y,U),X=0.78,q=2.45,E=-K+X*U,W=G8.eaveHeight+X*Y,O=-Math.cos(N),H=Math.sin(N),G=0.14,R=new m0;R.position.set(q,W,E),R.rotation.x=-N,Z.add(R);let D=new T(new c(0.16,0.016,0.26),Q.darkMetal);D.position.set(0,-0.01,0),D.castShadow=!0,D.receiveShadow=!0,R.add(D);let F=new n0(0.007,0.007,0.014,6);for(let Q0 of[-0.055,0.055])for(let g0 of[-0.095,0.095]){let k0=new T(F,Q.aluminum);k0.position.set(Q0,-0.02,g0),R.add(k0)}let M=new T(new c(0.036,G,0.036),Q.darkMetal);M.position.set(0,-0.01-G/2,0),M.castShadow=!0,R.add(M);let V=new P(0,-0.012,0.095),z=new P(0,-0.1,0),S=new P().subVectors(z,V),B=new T(new c(0.024,S.length(),0.024),Q.darkMetal);B.position.copy(V).add(z).multiplyScalar(0.5),B.quaternion.setFromUnitVectors(new P(0,1,0),S.clone().normalize()),B.castShadow=!0,R.add(B);let C=W+O*G,v=E+H*G,k=new T(new c(0.044,0.044,0.044),Q.darkMetal);k.position.set(q,C,v),Z.add(k);let _=0.065,A=C-0.022,y=A-_,f=new T(new n0(0.0095,0.0095,_,12),Q.aluminum);f.position.set(q,A-_/2,v),f.castShadow=!0,Z.add(f);let p=new T(new n0(0.013,0.013,0.012,12),Q.darkMetal);p.position.set(q,A-0.016,v),Z.add(p);let n=v,d=y-0.14,o=new P(q,d,n),l=new P(-1.05,1.1,0.15),K0=new P().subVectors(l,o),Y0=Math.hypot(K0.x,K0.z),F0=Math.atan2(K0.x,K0.z),X0=Math.atan2(-K0.y,Y0),u=new m0;u.position.set(q,y,n),u.rotation.y=F0,Z.add(u);let E0=new T(new n0(0.019,0.022,0.072,14),Q.darkMetal);E0.position.set(0,0.018,0),u.add(E0);let _0=new T(new n0(0.005,0.005,0.045,8),Q.aluminum);_0.rotation.z=Math.PI/2,_0.position.set(0.024,0.022,0),u.add(_0);let W0=new T(new c(0.012,0.036,0.014),Q.darkMetal);W0.position.set(0.046,0.022,0),u.add(W0);let U0=new T(new c(0.31,0.026,0.034),Q.darkMetal);U0.position.set(0,-0.022,0),U0.castShadow=!0,u.add(U0);for(let Q0 of[-1,1]){let g0=new T(new c(0.024,0.145,0.034),Q.darkMetal);g0.position.set(Q0*0.145,-0.088,0),g0.castShadow=!0,u.add(g0);let k0=new T(new n0(0.024,0.024,0.02,14),Q.aluminum);if(k0.rotation.z=Math.PI/2,k0.position.set(Q0*0.164,-0.14,0),u.add(k0),Q0===1){let P0=new T(new c(0.014,0.068,0.018),Q.darkMetal);P0.position.set(0.18,-0.155,-0.018),P0.rotation.x=0.5,u.add(P0)}}let R0=new m0;R0.position.set(0,-0.14,0),R0.rotation.x=X0,u.add(R0);let h0=new T(new n0(0.11,0.118,0.28,18),Q.darkMetal);h0.rotation.x=Math.PI/2,h0.position.set(0,0,-0.02),h0.castShadow=!0,R0.add(h0);let v0=new T(new n0(0.125,0.125,0.04,18),Q.aluminum);v0.rotation.x=Math.PI/2,v0.position.set(0,0,0.11),R0.add(v0);let a=new T(new n0(0.082,0.102,0.055,16),Q.aluminum);a.rotation.x=Math.PI/2,a.position.set(0,0,-0.175),R0.add(a);let q0=new T(new P9(0.052,0.008,8,16,Math.PI),Q.darkMetal);q0.position.set(0,0.095,-0.11),q0.rotation.y=Math.PI/2,R0.add(q0);let w=RY(0.22,0.22,0.62,0.62,0.42),z0=new T(w,[Q.softboxPlain,Q.softboxHood]);z0.position.set(0,0,0.33),z0.castShadow=!0,R0.add(z0);let t=new T(new D8(0.57,0.57),Q.softboxDiffuser);t.position.set(0,0,0.525),R0.add(t),$.diffuserMeshes.push(t);let $0=K0.clone().normalize();$.wallSpotInfo={pos:o.clone().addScaledVector($0,0.54),target:new P(-1.05,0.55,0.15)}}function sE(J,Q){let $=new m0;$.name="SuspendedPASpeakers",J.add($);let Z=new b8;Z.moveTo(-0.17,-0.13),Z.lineTo(0.17,-0.175),Z.lineTo(0.17,0.175),Z.lineTo(-0.17,0.13),Z.closePath();let K=0.56,U=new k9(Z,{depth:K,bevelEnabled:!0,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});U.translate(0,0,-K/2);function Y(){let q=new m0,E=G8.height-3.28,W=0.23,O=Math.max(0.05,E-0.23-0.015),H=new T(new n0(0.017,0.017,O,10),Q.darkMetal);H.position.set(0,0.23+O/2,0),q.add(H);let G=new T(new c(0.16,0.022,0.16),Q.darkMetal);G.position.set(0,E-0.014,0),q.add(G);let R=new T(new c(0.032,0.022,K+0.09),Q.darkMetal);R.position.set(0,0.23,0),q.add(R);for(let V of[-1,1]){let z=new T(new c(0.032,0.25,0.02),Q.darkMetal);z.position.set(0,0.10500000000000001,V*(K/2+0.038)),q.add(z);let S=new T(new n0(0.015,0.015,0.028,10),Q.darkMetal);S.rotation.x=Math.PI/2,S.position.set(0,0,V*(K/2+0.032)),q.add(S)}let D=new m0;D.rotation.z=-0.22,q.add(D);let F=new T(U,Q.paCabinet);F.castShadow=!0,F.receiveShadow=!0,D.add(F);let M=new T(new c(0.014,0.325,K-0.025),Q.paGrille);return M.position.set(0.18,0,0),D.add(M),q}let N=Y();N.position.set(-2.45,3.28,1.38),N.rotation.y=-0.16,$.add(N);let X=Y();X.position.set(-2.45,3.28,-1.38),X.rotation.y=0.16,$.add(X)}function iE(J,Q){let $=new m0;$.name="CeilingLEDs",J.add($);let Z=[],K=[{x:-3.95,z:0,len:1.15},{x:-1.45,z:0,len:1.05},{x:1.45,z:0,len:1.18},{x:3.75,z:0,len:1.18}];for(let U of K){let Y=new m0;Y.position.set(U.x,G8.height-0.032,U.z);let N=new T(new c(U.len+0.08,0.028,0.09),Q.darkMetal);N.position.y=0.014,Y.add(N);let X=new T(new c(U.len,0.028,0.068),Q.ledTube);X.position.y=-0.008,Y.add(X),Z.push(X);for(let q of[-1,1]){let E=new T(new c(0.03,0.04,0.094),Q.aluminum);E.position.set(q*(U.len/2+0.02),0.004,0),Y.add(E)}$.add(Y)}return{tubeMeshes:Z,fixturePositions:K}}function oE(J,Q=0){let $=new m0,Z=2.28,K=0.45,U=0.42,Y=0.032,N=new T(new c(0.42,0.055,2.28),J.pewSeat);N.position.set(0,0.45,0),N.castShadow=!0,N.receiveShadow=!0,$.add(N);let X=new T(new c(0.39,0.016,2.25),J.pewSeat);X.position.set(0,0.481,0),$.add(X);let q=-0.17,E=new m0;E.position.set(0.245,0.72,0),E.rotation.z=q;let W=J.pewWood,O=new c(0.036,0.165,2.2399999999999998),H=new c(0.036,0.155,2.2399999999999998);for(let M of[O,H]){let V=M.attributes.uv;for(let z=0;z<V.count;z++)V.setXY(z,V.getX(z)+Q*0.17,V.getY(z)+Q*0.23);V.needsUpdate=!0}let G=new T(O,W);G.position.set(0,0.095,0),G.castShadow=!0,G.receiveShadow=!0,E.add(G);let R=new T(H,W);R.position.set(0,-0.085,0),R.castShadow=!0,R.receiveShadow=!0,E.add(R);for(let M of[-1.1219999999999999,1.1219999999999999]){let V=new T(new c(0.044,0.44,0.03),J.pewMetal);V.position.set(0.004,-0.02,M),V.castShadow=!0,E.add(V)}$.add(E);let D=[-1.0799999999999998,0,1.0799999999999998];for(let M of D){let V=new T(new c(0.032,0.45,0.032),J.pewMetal);V.position.set(-0.16999999999999998,0.225,M),V.castShadow=!0,$.add(V);let z=new T(new c(0.032,0.47000000000000003,0.032),J.pewMetal);z.position.set(0.19,0.225,M),z.rotation.z=-0.08,z.castShadow=!0,$.add(z);let S=new T(new c(0.39999999999999997,0.032,0.032),J.pewMetal);S.position.set(0.01,0.41200000000000003,M),$.add(S);let B=new T(new c(0.39999999999999997,0.022,0.022),J.pewMetal);B.position.set(0.01,0.14,M),$.add(B)}let F=new T(new c(0.024,0.024,2.1599999999999997),J.pewMetal);return F.position.set(0.04,0.14,0),$.add(F),$}function aE(J,Q){let $=new m0;$.name="SeatingPews",J.add($);let Z=5,K=0.5,U=0.96,Y=[1.58,-1.58],N=0;for(let X=0;X<Z;X++){let q=K+X*U;for(let E=0;E<Y.length;E++){let W=oE(Q,N++);W.position.set(q,0.002,Y[E]),$.add(W)}}}function rE(J,Q,$,Z,K){let U=new FJ(14477024,1975840,0.42);Q.add(U);let Y=new W6(16774374,1.35);Y.position.set(9.5,11.5,10.5),Y.castShadow=!0,Y.shadow.mapSize.set(2048,2048),Y.shadow.camera.near=2,Y.shadow.camera.far=34,Y.shadow.camera.left=-9.5,Y.shadow.camera.right=9.5,Y.shadow.camera.top=9.5,Y.shadow.camera.bottom=-9.5,Y.shadow.bias=-0.0004,Y.shadow.normalBias=0.025,Q.add(Y);let N=new W6(13359332,0.36);N.position.set(-8,6.5,-9),Q.add(N);let X=[],q=$.stageAimCenter||new P(-4.05,1,0);if($.lampPositions.forEach((H)=>{let G=new M9(16773596,44,16,Math.PI/3.1,0.65,1.45);G.position.copy(H),G.target.position.set(q.x,0.72,q.z),G.castShadow=!0,G.shadow.mapSize.set(1024,1024),G.shadow.bias=-0.0006,G.shadow.normalBias=0.02,G.userData.baseIntensity=44,Q.add(G),Q.add(G.target),X.push(G)}),$.wallSpotInfo){let H=new M9(16773596,38,16,Math.PI/3.1,0.65,1.45);H.position.copy($.wallSpotInfo.pos),H.target.position.copy($.wallSpotInfo.target),H.castShadow=!0,H.shadow.mapSize.set(1024,1024),H.shadow.bias=-0.0006,H.shadow.normalBias=0.02,H.userData.baseIntensity=38,Q.add(H),Q.add(H.target),X.push(H)}let E=[],W=[{x:-3.95,y:G8.height-0.22,z:0,intensity:9},{x:-1.45,y:G8.height-0.22,z:0,intensity:11.5},{x:1.45,y:G8.height-0.22,z:0,intensity:12.5},{x:3.75,y:G8.height-0.22,z:0,intensity:11.5}];for(let H of W){let G=new a9(16185596,H.intensity,13.5,1.6);G.position.set(H.x,H.y,H.z),G.userData.baseIntensity=H.intensity,Q.add(G),E.push(G)}let O=new a9(14477536,2.8,3.6,1.8);return O.position.set(K.crossPosition.x+0.35,K.crossPosition.y+0.15,K.crossPosition.z),Q.add(O),{hemiLight:U,studioKey:Y,studioRim:N,softboxLights:X,ceilingLights:E,crossLight:O}}var GY={id:"hall-1",name:"Камерный зал",shortName:"Зал 1",subtitle:"Архитектурный разрез · масштаб 1:1",meta:"10.8×6.5×3.6 м · сцена, ферма, скамьи",badge:"01",iconType:"chamber",hasWindows:!1,hasLedScreen:!1,fogDensity:0.022,controls:{minDistance:1.6,maxDistance:28},defaultPreset:"hero",cameraPresets:{hero:{label:"3D-модель",pos:new P(12.2,2.55,11.9),target:new P(-0.2,1.32,-0.25),fov:33},cam1:{label:"Камера 1",pos:new P(4.85,1.86,0),target:new P(-3.4,1.82,0),fov:38},cam2:{label:"Камера 2",pos:new P(2.45,1.98,-2.94),target:new P(-3.65,1.78,0.12),fov:45},cam3:{label:"Камера 3",pos:new P(2.8,1.88,2.55),target:new P(-4.1,1.65,0),fov:35},cam4:{label:"Камера 4",pos:new P(-0.65,3.02,0),target:new P(-4.3,1.45,0),fov:50}},animationShots:[{id:"crane_left",label:"Кран слева",duration:7,type:"crane",fromPos:[2.4,1.3,2.55],toPos:[0.8,2.75,2.05],arcOffset:[0.25,0.25,0.2],fromTarget:[-3.6,1.55,-0.25],toTarget:[-4.05,1.55,0.1],fromFov:40,toFov:38},{id:"truss_front",label:"Ферма",duration:4.5,type:"static",fromPos:[-0.65,3.02,0],toPos:[-0.65,3.02,0],fromTarget:[-4.3,1.45,0],toTarget:[-4.3,1.45,0],fromFov:50,toFov:50},{id:"dolly_rear",label:"Тележка сзади",duration:7,type:"dolly",fromPos:[4.85,1.86,-1.75],toPos:[4.85,1.86,1.75],fromTarget:[-3.5,1.65,0.25],toTarget:[-3.5,1.65,-0.25],fromFov:40,toFov:40},{id:"crane_right",label:"Кран справа (дальний)",duration:7.5,type:"crane",fromPos:[4.1,1.25,-2.75],toPos:[2.25,2.85,-1.75],arcOffset:[0.3,0.25,-0.25],fromTarget:[-3.6,1.5,0.25],toTarget:[-4.05,1.55,-0.15],fromFov:43,toFov:39}],build(J){let Q=gE(J),{root:$,lights:Z,materials:K,leftWallGroup:U}=Q;return{root:$,lights:Z,materials:K,applyState({lightMode:Y="both"}){let N=Y==="both"||Y==="stage",X=Y==="both"||Y==="house",q=1.08,E=0.34,W=0.44,O=1.38,H=0.38,G=1,R=1,D=1;if(Y==="stage")q=0.98,E=0.18,W=0.18,O=0.52,H=0.24,G=1.45,R=0,D=1.8;else if(Y==="house")q=1.14,E=0.45,W=0.62,O=1.45,H=0.44,G=0,R=1.35,D=0;return Z.hemiLight.intensity=W,Z.studioKey.intensity=O,Z.studioRim.intensity=H,Z.softboxLights.forEach((F)=>{let M=F.userData.baseIntensity||44;F.visible=N,F.intensity=N?M*G:0}),K.softboxDiffuser.emissiveIntensity=N?2.2*G:0.04,Z.ceilingLights.forEach((F)=>{F.visible=X,F.intensity=X?F.userData.baseIntensity*R:0}),K.ledTube.emissiveIntensity=X?3.4*Math.max(0.45,R):0.06,Z.crossLight.visible=N,Z.crossLight.intensity=N?2.8*D:0,K.crossGlow.emissiveIntensity=N?0.9*D:0,{exposure:q,envIntensity:E}},updateVisibility(Y){if(U)U.visible=Y.z<G8.width/2-0.02&&Y.x<G8.length/2+0.15&&Y.y<G8.height+0.1},dispose(){RQ($)}}}};var z9={length:19.2,width:9,backstageEndX:-3.4,prosceniumFrontX:-2.85,stageApronEndX:-0.85,auditoriumHeight:5.2,backstageHeight:6.7,stageHeight:1.05,wallThick:0.36,plinthHeight:0.32,plinthOverhang:0.32};function $7(J,Q,$,Z){let K=Z/2,U=new ZJ;return U.moveTo(J-K,Q),U.lineTo(J-K,$),U.lineTo(J+K,$),U.lineTo(J+K,Q),U.closePath(),U}function x6(J,Q,$,Z,K){let U=J.attributes.position,Y=J.attributes.uv;for(let N=0;N<U.count;N++)Y.setXY(N,(U.getX(N)-Q)/$,(U.getY(N)-Z)/K);Y.needsUpdate=!0}function VY(J,Q,$,Z,K=28,U=!1){let Y=Z-$,N=(Q*Q+Y*Y)/(2*Y),X=Z-N;for(let q=0;q<=K;q++){let E=U?1-q/K:q/K,W=-Q+E*(2*Q),O=X+Math.sqrt(Math.max(0,N*N-W*W));J.lineTo(W,O)}}function tE(){let J=new m0;J.name="AuditoriumHallDiorama";let Q=GQ(),$=VQ(),Z=qY(),K=XY(),U=EY(),Y=UY(),N=YY(),X=NY(),q=DY(),E=WY(),W=OY(),O=HY(),H={birch:new p0({map:Q.map,color:14470072,roughness:0.72,metalness:0.02}),birchDarker:new p0({map:Q.map,color:12758938,roughness:0.78,metalness:0.02}),exteriorShell:new p0({color:1447961,roughness:0.88,metalness:0.05}),interiorWhite:new p0({color:16053489,roughness:0.92,metalness:0,shadowSide:h8}),auditoriumCarpet:new p0({map:Z.map,bumpMap:Z.bumpMap,bumpScale:0.012,color:15921130,roughness:0.94,metalness:0}),stageWalnut:new p0({map:K.map,bumpMap:K.bumpMap,bumpScale:0.006,color:16777215,roughness:0.58,metalness:0.04}),stageFasciaWood:new p0({map:U,color:15919326,roughness:0.54,metalness:0.03}),stageEdgeTrim:new p0({color:4533016,roughness:0.42,metalness:0.06}),windowFrame:new p0({color:5979944,roughness:0.72,metalness:0.04}),creamDoor:new p0({map:Q.map,color:10912608,roughness:0.64,metalness:0.03}),doorRail:new p0({color:8019007,roughness:0.58,metalness:0.03}),doorFrameDark:new p0({color:2106408,roughness:0.36,metalness:0.68}),doorGlass:new p0({color:14215922,roughness:0.06,metalness:0.18,transparent:!0,opacity:0.34,depthWrite:!1,envMapIntensity:1.8}),doorVestibule:new p0({map:O,color:14080478,emissive:7042176,emissiveIntensity:0.28,roughness:0.78}),windowLight:new p0({color:16775402,emissive:16773076,emissiveIntensity:2.35,roughness:0.2,side:h8}),windowNight:new p0({map:E,emissiveMap:E,color:16777215,emissive:9417960,emissiveIntensity:0.95,roughness:0.2,side:h8}),blindCassette:new p0({color:15395558,roughness:0.45,metalness:0.18}),blindFabric:new p0({map:W,color:16777215,roughness:0.92,metalness:0,side:h8}),darkMetal:new p0({color:1777185,roughness:0.46,metalness:0.72}),aluminum:new p0({color:13685976,roughness:0.28,metalness:0.88}),par64Lens:new p0({color:16774104,emissive:16768936,emissiveIntensity:2.2,roughness:0.18,metalness:0.1}),freeColorFace:new p0({map:Y,emissiveMap:Y,color:16777215,emissive:16776696,emissiveIntensity:1.45,roughness:0.24,metalness:0.25}),freeColorBadge:new p0({map:N,color:16777215,roughness:0.45,metalness:0.05}),ledScreenOffMat:new p0({map:X,color:1448222,emissive:0,emissiveIntensity:0,roughness:0.84,metalness:0.06}),ledScreenStandbyMat:new p0({map:q,emissiveMap:q,color:16777215,emissive:16777215,emissiveIntensity:0.85,roughness:0.7,metalness:0.02}),ledScreenHoleMat:new E6({color:0,opacity:0,transparent:!1,blending:j9,fog:!1,toneMapped:!1,side:N6}),downlightTrim:new p0({color:15790316,roughness:0.42,metalness:0.12}),houseLightLens:new p0({color:16775920,emissive:16773332,emissiveIntensity:2.1,roughness:0.2}),studioFloor:new p0({map:$,color:16777215,roughness:0.9,metalness:0.04})},G=new T(new f9(65,64),H.studioFloor);G.rotation.x=-Math.PI/2,G.position.y=-(z9.plinthHeight+0.1),G.receiveShadow=!0,J.add(G);let{leftWallGroup:R,rearWallGroup:D,roofGroup:F,ceilingAttachments:M,rightDynamicWindows:V,leftDynamicWindows:z,windowPanes:S,blinds:B}=eE(J,H);JW(J,H);let C=QW(M,H),v=KW(M,H),k=UW(J,H,v);b6(F,[]),b6(R,[z]),b6(D,[]),b6(J,[R,D,F,V,k.displayMesh]);let _=YW(J,C,v,k);return{root:J,lights:_,materials:H,leftWallGroup:R,rearWallGroup:D,roofGroup:F,windowPanes:S,blinds:B,ledMeta:k}}function eE(J,Q){let{length:$,width:Z,backstageEndX:K,prosceniumFrontX:U,auditoriumHeight:Y,backstageHeight:N,stageHeight:X,wallThick:q,plinthHeight:E,plinthOverhang:W}=z9,O=$/2,H=Z/2,G=new m0;G.name="Hall2Shell",J.add(G);let R=new T(new c($+2*(q+W),E,Z+2*(q+W)),Q.birch);R.position.set(0,-E/2-0.1,0),R.castShadow=!0,R.receiveShadow=!0,G.add(R);let D=new T(new c($+2*q,0.12,Z+2*q),Q.birchDarker);D.position.set(0,-0.06,0),D.castShadow=!0,D.receiveShadow=!0,G.add(D);let F=O-U,M=new T(new D8(F,Z),Q.auditoriumCarpet);M.rotation.x=-Math.PI/2,M.position.set((U+O)/2,0.003,0),M.receiveShadow=!0,G.add(M);let V=new T(new c($+q,0.09,q),Q.birch);V.position.set(-q/2,0.045,H+q/2),V.castShadow=!0,V.receiveShadow=!0,G.add(V);let z=new T(new c(q,0.09,Z+2*q),Q.birch);z.position.set(O+q/2,0.045,0),z.castShadow=!0,z.receiveShadow=!0,G.add(z);let S=new T(new c(q,N+q,Z+2*q),Q.exteriorShell);S.position.set(-O-q/2,(N+q)/2,0),S.castShadow=!0,S.receiveShadow=!0,G.add(S);let B=new T(new D8(Z,N-X),Q.interiorWhite);B.rotation.y=Math.PI/2,B.position.set(-O+0.006,X+(N-X)/2,0),B.receiveShadow=!0,G.add(B);let C=new T(new c(q+0.01,N+q,0.04),Q.birch);C.position.set(-O-q/2,(N+q)/2,H+q-0.015),C.castShadow=!0,C.receiveShadow=!0,G.add(C);let v=new T(new c(0.04,N+q,q+0.01),Q.birch);v.position.set(-O-0.015,(N+q)/2,H+q/2),v.castShadow=!0,v.receiveShadow=!0,G.add(v);let k=[-8.25,-6.5,-4.75],_=[-1.05,4.5,6.25,8],A=[...k,..._],y=0.98,f=2.05,p=4.2,n=0.8,d=2.9,o=d-n,l=(n+d)/2,K0=2.95,Y0=new b8;Y0.moveTo(-O-q,0),Y0.lineTo(n,0),Y0.lineTo(n,K0),Y0.lineTo(d,K0),Y0.lineTo(d,0),Y0.lineTo(O,0),Y0.lineTo(O,Y+q),Y0.lineTo(U,Y+q),Y0.lineTo(U,N+q),Y0.lineTo(-O-q,N+q),Y0.closePath();for(let f0 of A)Y0.holes.push($7(f0,f,p,y));let F0=new k9(Y0,{depth:q,bevelEnabled:!1}),X0=new T(F0,Q.exteriorShell);X0.position.set(0,0,-H-q),X0.castShadow=!0,X0.receiveShadow=!0,G.add(X0);let u=new b8;u.moveTo(-O,X),u.lineTo(K,X),u.lineTo(K,N),u.lineTo(-O,N),u.closePath();for(let f0 of k)u.holes.push($7(f0,f,p,y));let E0=new D9(u);x6(E0,-O,K- -O,X,N-X);let _0=new T(E0,Q.interiorWhite);_0.position.set(0,0,-H+0.006),_0.receiveShadow=!0,G.add(_0);let W0=new b8;W0.moveTo(U,0),W0.lineTo(n,0),W0.lineTo(n,K0),W0.lineTo(d,K0),W0.lineTo(d,0),W0.lineTo(O,0),W0.lineTo(O,Y),W0.lineTo(U,Y),W0.closePath();for(let f0 of _)W0.holes.push($7(f0,f,p,y));let U0=new D9(W0);x6(U0,U,F,0,Y);let R0=new T(U0,Q.interiorWhite);R0.position.set(0,0,-H+0.006),R0.receiveShadow=!0,G.add(R0);let h0=new m0;h0.name="Hall2RightDynamicWindows",G.add(h0);let v0=[],a=[];function q0(f0,d0,b0,_8,Z8){let i8=p-f,U9=(f+p)/2,I8=q-0.02,o8=_8+Z8*(I8/2),E8=new T(new c(y+0.02,0.04,I8),Q.interiorWhite);E8.position.set(b0,f+0.015,o8),E8.receiveShadow=!0,f0.add(E8);let v8=new T(new c(y+0.02,0.04,I8),Q.interiorWhite);v8.position.set(b0,p-0.015,o8),f0.add(v8);for(let m6 of[-1,1]){let t9=new T(new c(0.04,i8,I8),Q.interiorWhite);t9.position.set(b0+m6*(y/2-0.015),U9,o8),t9.receiveShadow=!0,f0.add(t9)}let A8=_8+Z8*(q-0.1),M8=0.055,x8=new T(new c(y,M8,0.07),Q.windowFrame);x8.position.set(b0,p-M8/2,A8),f0.add(x8);let Y9=new T(new c(y,M8,0.07),Q.windowFrame);Y9.position.set(b0,f+M8/2,A8),f0.add(Y9);for(let m6 of[-1,1]){let t9=new T(new c(M8,i8,0.07),Q.windowFrame);t9.position.set(b0+m6*(y/2-M8/2),U9,A8),f0.add(t9)}let a8=3.55,E9=new T(new c(y-0.08,0.05,0.06),Q.windowFrame);E9.position.set(b0,a8,A8),f0.add(E9);let h6=a8-f,g6=new T(new c(0.045,h6,0.055),Q.windowFrame);g6.position.set(b0,f+h6/2,A8),f0.add(g6);let MJ=new T(new c(y-0.08,0.032,0.045),Q.windowFrame);MJ.position.set(b0,2.8,A8),f0.add(MJ);let H6=new T(new D8(y-0.02,i8-0.02),Q.windowLight);if(H6.position.set(b0,U9,_8+Z8*(q-0.03)),Z8>0)H6.rotation.y=Math.PI;d0.add(H6),v0.push(H6);let p6=_8+Z8*0.135,Z7=new T(new c(y-0.04,0.075,0.072),Q.blindCassette);Z7.position.set(b0,p-0.055,p6),f0.add(Z7);let K7=i8-0.115,kQ=f+0.03+K7/2,g9=new T(new D8(y-0.055,K7),Q.blindFabric);g9.position.set(b0,kQ,p6-Z8*0.008),g9.castShadow=!0,g9.receiveShadow=!0,g9.visible=!1,d0.add(g9);let zJ=p-0.105,MQ=f+0.042,D6=new T(new c(y-0.05,0.024,0.022),Q.aluminum);D6.position.set(b0,zJ,p6-Z8*0.012),d0.add(D6),a.push({fabricMesh:g9,bottomBar:D6,openBarY:zJ,closedBarY:MQ})}for(let f0 of A)q0(G,h0,f0,-H,-1);function w(f0,d0,b0){let _8=new m0,Z8=0.055,i8=0.09,U9=new T(new c(f0,0.055,0.09),Q.doorFrameDark);U9.position.set(0,d0-0.0275,0),U9.castShadow=!0,_8.add(U9);for(let Y9 of[-1,1]){let a8=new T(new c(0.055,d0,0.09),Q.doorFrameDark);a8.position.set(Y9*(f0/2-0.0275),d0/2,0),a8.castShadow=!0,_8.add(a8)}let I8=(f0-0.11-0.012)/2,o8=d0-0.055-0.01,E8=0.052,v8=0.042,A8=0.075,M8=0.14,x8=0.036;for(let Y9 of[-1,1]){let a8=Y9*(I8/2+0.004),E9=new m0;E9.position.set(a8,0,0.005),_8.add(E9);let h6=new T(new c(E8,o8,0.052),Q.doorFrameDark);h6.position.set(Y9*(I8/2-E8/2),o8/2,0),h6.castShadow=!0,E9.add(h6);let g6=new T(new c(v8,o8,0.052),Q.doorFrameDark);g6.position.set(-Y9*(I8/2-v8/2),o8/2,0),g6.castShadow=!0,E9.add(g6);let MJ=new T(new c(I8,A8,0.052),Q.doorFrameDark);MJ.position.set(0,o8-A8/2,0),E9.add(MJ);let H6=new T(new c(I8,M8,0.052),Q.doorFrameDark);H6.position.set(0,M8/2,0),E9.add(H6);let p6=new T(new c(I8-0.04,x8,0.046),Q.doorFrameDark);p6.position.set(0,b0,0),E9.add(p6);let Z7=I8-E8-v8+0.01,K7=o8-A8-M8+0.01,kQ=M8+(o8-A8-M8)/2,g9=new T(new D8(Z7,K7),Q.doorGlass);g9.position.set(Y9*(v8-E8)/2,kQ,0.004),E9.add(g9);let zJ=-Y9*(I8/2-0.085),MQ=0.85,D6=1.25,m6=new T(new n0(0.014,0.014,MQ,12),Q.aluminum);m6.position.set(zJ,D6,0.055),E9.add(m6);for(let t9 of[D6-0.31,D6+0.31]){let zQ=new T(new n0(0.009,0.009,0.052,8),Q.aluminum);zQ.rotation.x=Math.PI/2,zQ.position.set(zJ,t9,0.032),E9.add(zQ)}}return _8}let z0=q-0.08;for(let f0 of[n+0.015,d-0.015]){let d0=new T(new c(0.03,K0,z0),Q.interiorWhite);d0.position.set(f0,K0/2,-H-z0/2),d0.receiveShadow=!0,G.add(d0)}let t=new T(new c(o,0.03,z0),Q.interiorWhite);t.position.set(l,K0-0.015,-H-z0/2),G.add(t);let $0=new T(new c(o+0.12,K0+0.06,0.08),Q.exteriorShell);$0.position.set(l,K0/2,-H-q+0.042),$0.castShadow=!0,$0.receiveShadow=!0,G.add($0);let Q0=new T(new D8(o-0.04,K0-0.04),Q.doorVestibule);Q0.position.set(l,K0/2,-H-0.285),G.add(Q0);let g0=w(o,K0,2.32);g0.position.set(l,0,-H-0.2),G.add(g0);let k0=U-K,P0=2.95,j=4.02,I=4.58,g=new b8;g.moveTo(-H,X),g.lineTo(-P0,X),g.lineTo(-P0,j),VY(g,P0,j,I,28,!1),g.lineTo(P0,X),g.lineTo(H,X),g.lineTo(H,N),g.lineTo(-H,N),g.closePath();let Z0=new k9(g,{depth:k0,bevelEnabled:!1});Z0.rotateY(Math.PI/2);let N0=Z0.attributes.position,r=Z0.attributes.uv;for(let f0=0;f0<N0.count;f0++)r.setXY(f0,(N0.getZ(f0)+H)/Z,(N0.getY(f0)-X)/(N-X));r.needsUpdate=!0;let y0=new T(Z0,Q.interiorWhite);y0.position.set(K,0,0),y0.castShadow=!0,y0.receiveShadow=!0,G.add(y0);let M0=new b8;M0.moveTo(-H,X),M0.lineTo(-P0,X),M0.lineTo(-P0,j),VY(M0,P0,j,I,28,!1),M0.lineTo(P0,X),M0.lineTo(H,X),M0.lineTo(H,Y),M0.lineTo(-H,Y),M0.closePath();let T0=new D9(M0);x6(T0,-H,Z,X,Y-X),T0.rotateY(Math.PI/2);let u0=new T(T0,Q.interiorWhite);u0.position.set(U+0.006,0,0),u0.receiveShadow=!0,G.add(u0);let D0=new D9(g);x6(D0,-H,Z,X,N-X),D0.rotateY(-Math.PI/2);let w0=new T(D0,Q.interiorWhite);w0.position.set(K-0.006,0,0),w0.receiveShadow=!0,G.add(w0);let t0=new T(new c(0.04,N+q-Y,Z+2*q),Q.exteriorShell);t0.position.set(U-0.016,Y+(N+q-Y)/2,0),t0.castShadow=!0,t0.receiveShadow=!0,G.add(t0);let c0=new T(new c(k0,N-X+q,q),Q.birch);c0.position.set((K+U)/2,X+(N-X+q)/2,H+q/2),c0.castShadow=!0,c0.receiveShadow=!0,G.add(c0);let I0=new m0;I0.name="Hall2RoofCutaway",G.add(I0);let o0=new m0;o0.name="Hall2CeilingAttachments",I0.add(o0);let r0=U-(-O-q),O8=new T(new c(r0,q,Z+2*q),Q.exteriorShell);O8.position.set((-O-q+U)/2,N+q/2,0),O8.castShadow=!0,O8.receiveShadow=!0,I0.add(O8);let b=K- -O,O0=new T(new D8(b,Z),Q.interiorWhite);O0.rotation.x=Math.PI/2,O0.position.set((-O+K)/2,N-0.005,0),O0.receiveShadow=!0,I0.add(O0);let e=new T(new c(F,q,Z+2*q),Q.exteriorShell);e.position.set((U+O)/2,Y+q/2,0),e.castShadow=!0,e.receiveShadow=!0,I0.add(e);let J0=new T(new D8(F,Z),Q.interiorWhite);J0.rotation.x=Math.PI/2,J0.position.set((U+O)/2,Y-0.005,0),J0.receiveShadow=!0,I0.add(J0);let L0=new T(new c(r0+0.012,q+0.008,0.04),Q.birch);L0.position.set((-O-q+U)/2,N+q/2,H+q-0.014),L0.castShadow=!0,L0.receiveShadow=!0,I0.add(L0);let B0=new T(new c(0.04,N-Y+q+0.008,0.04),Q.birch);B0.position.set(U-0.014,Y+(N-Y+q)/2,H+q-0.014),B0.castShadow=!0,B0.receiveShadow=!0,I0.add(B0);let a0=new T(new c(F+0.012,q+0.008,0.04),Q.birch);a0.position.set((U+O)/2,Y+q/2,H+q-0.014),a0.castShadow=!0,a0.receiveShadow=!0,I0.add(a0);let V8=new T(new c(F,0.03,q),Q.birchDarker);V8.position.set((U+O)/2,Y+0.005,H+q/2),I0.add(V8);let P8=new T(new c(0.04,q+0.008,Z+2*q+0.012),Q.birch);P8.position.set(O-0.012,Y+q/2,0),P8.castShadow=!0,P8.receiveShadow=!0,I0.add(P8);let K8=new T(new c(0.04,Y+q,q+0.008),Q.birch);K8.position.set(O-0.012,(Y+q)/2,-H-q/2),K8.castShadow=!0,K8.receiveShadow=!0,G.add(K8);let k8=new m0;k8.name="Hall2SymmetricLeftWall",k8.visible=!1,G.add(k8);let S8=new b8;S8.moveTo(-K,X),S8.lineTo(O,X),S8.lineTo(O,N),S8.lineTo(-K,N),S8.closePath();for(let f0 of k)S8.holes.push($7(-f0,f,p,y));let X9=new D9(S8);x6(X9,-K,O- -K,X,N-X),X9.rotateY(Math.PI);let Z9=new T(X9,Q.interiorWhite);Z9.position.set(0,0,H-0.008),Z9.castShadow=!0,Z9.receiveShadow=!0,k8.add(Z9);let K9=1.3,F9=2.4,A9=(K9+F9)/2,u8=2.25,l8=new b8;l8.moveTo(-O,0),l8.lineTo(-F9,0),l8.lineTo(-F9,u8),l8.lineTo(-K9,u8),l8.lineTo(-K9,0),l8.lineTo(-U,0),l8.lineTo(-U,Y),l8.lineTo(-O,Y),l8.closePath();for(let f0 of _)l8.holes.push($7(-f0,f,p,y));let i=new D9(l8);x6(i,-O,F,0,Y),i.rotateY(Math.PI);let G0=new T(i,Q.interiorWhite);G0.position.set(0,0,H-0.008),G0.castShadow=!0,G0.receiveShadow=!0,k8.add(G0);let x0=new m0;x0.name="Hall2LeftDynamicWindows",k8.add(x0);for(let f0 of A)q0(k8,x0,f0,H-0.008,1);for(let f0 of[K9,F9]){let d0=new T(new c(0.04,u8,0.2),Q.interiorWhite);d0.position.set(f0,u8/2,H+0.08),d0.castShadow=!0,k8.add(d0)}let q8=new T(new c(F9-K9+0.04,0.04,0.2),Q.interiorWhite);q8.position.set(A9,u8,H+0.08),q8.castShadow=!0,k8.add(q8);let $8=H+0.1,B8=new T(new c(1.1,0.06,0.08),Q.windowFrame);B8.position.set(A9,u8-0.03,$8),B8.castShadow=!0,k8.add(B8);for(let f0 of[K9+0.04,F9-0.04]){let d0=new T(new c(0.06,u8-0.03,0.08),Q.windowFrame);d0.position.set(f0,(u8-0.03)/2,$8),d0.castShadow=!0,k8.add(d0)}let C8=new T(new c(F9-K9+0.28,u8+0.45,0.08),Q.exteriorShell);C8.position.set(A9,(u8+0.4)/2,H+0.16),C8.castShadow=!0,k8.add(C8);let c8=0.96,T9=u8-0.06,L=new T(new c(c8,T9,0.05),Q.creamDoor);L.position.set(A9,T9/2,$8),L.castShadow=!0,L.receiveShadow=!0,k8.add(L);for(let f0 of[0.5,1.24,1.88]){let d0=new T(new c(c8-0.14,0.08,0.024),Q.doorRail);d0.position.set(A9,f0,$8-0.028),k8.add(d0)}let x=new T(new c(0.022,0.2,0.04),Q.darkMetal);x.position.set(K9+0.19,1.04,$8-0.04),k8.add(x);let m=new m0;m.name="Hall2SymmetricRearWall",m.visible=!1,G.add(m);let s=-0.85,h=0.65,H0=(s+h)/2,C0=h-s,A0=2.75,j0=new b8;j0.moveTo(-H,0),j0.lineTo(s,0),j0.lineTo(s,A0),j0.lineTo(h,A0),j0.lineTo(h,0),j0.lineTo(H,0),j0.lineTo(H,Y),j0.lineTo(-H,Y),j0.closePath();let s0=new D9(j0);x6(s0,-H,Z,0,Y),s0.rotateY(-Math.PI/2);let i0=new T(s0,Q.interiorWhite);i0.position.set(O-0.008,0,0),i0.castShadow=!0,i0.receiveShadow=!0,m.add(i0);for(let f0 of[s,h]){let d0=new T(new c(0.18,A0,0.04),Q.interiorWhite);d0.position.set(O+0.08,A0/2,f0),d0.castShadow=!0,m.add(d0)}let l0=new T(new c(0.18,0.04,C0+0.04),Q.interiorWhite);l0.position.set(O+0.08,A0,H0),l0.castShadow=!0,m.add(l0);let U8=new T(new D8(C0-0.04,A0-0.04),Q.doorVestibule);U8.rotation.y=-Math.PI/2,U8.position.set(O+0.165,A0/2,H0),m.add(U8);let X8=new T(new c(0.08,A0+0.8,C0+0.4),Q.exteriorShell);X8.position.set(O+0.22,(A0+0.72)/2,H0),X8.castShadow=!0,m.add(X8);let w8=w(C0,A0,2.18);return w8.rotation.y=-Math.PI/2,w8.position.set(O+0.115,0,H0),m.add(w8),{leftWallGroup:k8,rearWallGroup:m,roofGroup:I0,ceilingAttachments:o0,rightDynamicWindows:h0,leftDynamicWindows:x0,windowPanes:v0,blinds:a}}function JW(J,Q){let{length:$,width:Z,prosceniumFrontX:K,stageApronEndX:U,stageHeight:Y,wallThick:N}=z9,X=$/2,q=Z/2,E=new m0;E.name="Hall2Stage",J.add(E);let W=K- -X,O=new T(new c(W,Y,Z),Q.exteriorShell);O.position.set((-X+K)/2,Y/2,0),O.castShadow=!0,O.receiveShadow=!0,E.add(O);let H=new T(new D8(W,Z),Q.stageWalnut);H.rotation.x=-Math.PI/2,H.position.set((-X+K)/2,Y+0.003,0),H.receiveShadow=!0,E.add(H);function G(y,f,p,n,d){let o=new D8(y,f);o.rotateX(-Math.PI/2);let l=o.attributes.position,K0=o.attributes.uv;for(let F0=0;F0<l.count;F0++){let X0=p+l.getX(F0),u=n+l.getZ(F0);K0.setXY(F0,(X0+X)/W,(u+q)/Z)}K0.needsUpdate=!0;let Y0=new T(o,Q.stageWalnut);return Y0.position.set(p,d+0.003,n),Y0.receiveShadow=!0,Y0}let R=new T(new c(W,Y,N),Q.birchDarker);R.position.set((-X+K)/2,Y/2,q+N/2),R.castShadow=!0,R.receiveShadow=!0,E.add(R);let D=U-K,F=6.04,M=(K+U)/2,V=new T(new c(D,Y,F),Q.stageFasciaWood);V.position.set(M,Y/2,0),V.castShadow=!0,V.receiveShadow=!0,E.add(V),E.add(G(D,F,M,0,Y));let z=new T(new c(0.055,0.042,F+0.05),Q.stageEdgeTrim);z.position.set(U+0.014,Y-0.016,0),z.castShadow=!0,z.receiveShadow=!0,E.add(z);for(let y of[-1,1]){let f=new T(new c(D+0.02,0.042,0.042),Q.stageEdgeTrim);f.position.set(M,Y-0.016,y*(F/2+0.008)),f.castShadow=!0,f.receiveShadow=!0,E.add(f)}let S=new T(new c(0.028,0.095,F+0.02),Q.stageEdgeTrim);S.position.set(U+0.014,0.0475,0),S.receiveShadow=!0,E.add(S);let B=new T(new c(0.02,0.065,F),Q.stageEdgeTrim);B.position.set(U+0.01,Y-0.072,0),B.receiveShadow=!0,E.add(B);let C=Y-0.18;for(let y of[-2.97,-1.5,0,1.5,2.97]){let f=new T(new c(0.022,C,0.075),Q.stageEdgeTrim);f.position.set(U+0.011,0.095+C/2,y),f.castShadow=!0,f.receiveShadow=!0,E.add(f)}let v=6,k=Y/v,_=0.28,A=q-3.02;for(let y of[-1,1]){let f=y*(3.02+A/2);for(let p=0;p<v;p++){let n=(p+1)*k,d=U-p*_,o=d-K,l=new T(new c(o,n,A),Q.stageFasciaWood);l.position.set(K+o/2,n/2,f),l.castShadow=!0,l.receiveShadow=!0,E.add(l),E.add(G(o,A,K+o/2,f,n));let K0=new T(new c(0.036,0.028,A+0.012),Q.stageEdgeTrim);K0.position.set(d+0.006,n-0.011,f),K0.castShadow=!0,K0.receiveShadow=!0,E.add(K0)}}}function QW(J,Q){let{auditoriumHeight:$,backstageHeight:Z}=z9,K=new m0;K.name="Hall2CeilingFixtures",J.add(K);let U=new n0(0.135,0.142,0.014,18),Y=new n0(0.096,0.104,0.018,16),N=new f9(0.092,16);function X(R,D,F){let M=new T(U,Q.downlightTrim);M.position.set(R,D-0.009,F),K.add(M);let V=new T(Y,Q.darkMetal);V.position.set(R,D-0.012,F),K.add(V);let z=new T(N,Q.houseLightLens);z.rotation.x=Math.PI/2,z.position.set(R,D-0.022,F),K.add(z)}let q=[-0.65,3.65,7.85],E=[-2.85,0,2.85],W=[];for(let R of q)for(let D of E)X(R,$,D),W.push({x:R,y:$-0.04,z:D});let O=[-7.6,-4.6],H=[0],G=[];for(let R of O)for(let D of H)X(R,Z,D),G.push({x:R,y:Z-0.04,z:D});return{audDownlights:W,bsDownlights:G}}function kY(J,Q=0.018){let $=new m0,Z=Q+0.016,K=new T(new P9(Q+0.008,0.01,8,18),J.aluminum);K.scale.set(1,1,1.75),$.add(K);let U=new T(new c(0.026,0.024,0.036),J.aluminum);U.position.set(Z+0.004,0.004,0),$.add(U);let Y=new T(new c(0.014,0.056,0.016),J.darkMetal);Y.position.set(Z+0.028,0.004,0),Y.rotation.x=0.35,$.add(Y);let N=0.075,X=new T(new n0(0.009,0.009,N,10),J.aluminum);return X.position.set(0,-Z-N/2,0),$.add(X),{group:$,pinTipY:-Z-N}}function MY(J,Q,$,Z,K,U,Y=18){let N=new m0;J.add(N);let X=-Z/2,q=0.13,E=0.018,W=new n0(E,E,Z,10);W.rotateX(Math.PI/2);for(let[F,M]of[[-q,-q],[q,-q],[-q,q],[q,q]]){let V=new T(W,U.aluminum);V.position.set(Q+F,$+M,0),V.castShadow=!0,N.add(V)}let O=new P(0,1,0);function H(F,M,V=0.009){let z=new P().subVectors(M,F),S=z.length(),B=new T(new n0(V,V,S,6),U.aluminum);B.position.copy(F).add(M).multiplyScalar(0.5),B.quaternion.setFromUnitVectors(O,z.normalize()),N.add(B)}let G=Z/Y;for(let F=0;F<=Y;F++){let M=X+F*G;if(F===0||F===Y||F%2===0){let V=new P(Q-q,$-q,M),z=new P(Q+q,$-q,M),S=new P(Q+q,$+q,M),B=new P(Q-q,$+q,M);H(V,z,0.011),H(z,S,0.011),H(S,B,0.011),H(B,V,0.011)}if(F<Y){let V=M+G,z=F%2===0;H(new P(Q+q,$+(z?-q:q),M),new P(Q+q,$+(z?q:-q),V)),H(new P(Q-q,$+(z?q:-q),M),new P(Q-q,$+(z?-q:q),V)),H(new P(Q+(z?-q:q),$+q,M),new P(Q+(z?q:-q),$+q,V)),H(new P(Q+(z?q:-q),$-q,M),new P(Q+(z?-q:q),$-q,V))}}let R=Math.max(0.08,K-($+q)),D=Math.min(Z*0.42,Z/2-0.35);for(let F of[-D,0,D]){let M=new T(new n0(0.015,0.015,R,8),U.darkMetal);M.position.set(Q,$+q+R/2,F),N.add(M);let V=new T(new c(0.18,0.025,0.18),U.darkMetal);V.position.set(Q,K-0.014,F),N.add(V)}return{group:N,halfBox:q,chordRadius:E}}function $W(J){let Q=new m0,$=new T(new n0(0.082,0.082,0.32,18),J.darkMetal);$.rotation.x=Math.PI/2,$.position.set(0,0,0.035),$.castShadow=!0,Q.add($);let Z=new T(new n0(0.088,0.088,0.04,18),J.darkMetal);Z.rotation.x=Math.PI/2,Z.position.set(0,0,-0.085),Q.add(Z);let K=new T(new aJ(0.082,16,10,0,Math.PI*2,0,Math.PI/2),J.darkMetal);K.rotation.x=-Math.PI/2,K.position.set(0,0,-0.125),K.castShadow=!0,Q.add(K);let U=new T(new P9(0.081,0.007,8,20),J.darkMetal);U.position.set(0,0,0.195),Q.add(U);let Y=new T(new f9(0.073,16),J.par64Lens);Y.position.set(0,0,0.182),Q.add(Y);let N=0.202,X=0.195,q=0.018;for(let E of[-1,1]){let W=new T(new c(X,q,0.006),J.darkMetal);W.position.set(0,E*(X/2-q/2),N),Q.add(W);let O=new T(new c(q,X,0.006),J.darkMetal);O.position.set(E*(X/2-q/2),0,N),Q.add(O);let H=new T(new c(0.028,0.014,0.018),J.aluminum);H.position.set(0,E*(X/2+0.004),N-0.004),Q.add(H)}return Q}function ZW(J){let Q=new m0,$=new T(new n0(0.12,0.118,0.125,18),J.darkMetal);$.rotation.x=Math.PI/2,$.position.set(0,0,0),$.castShadow=!0,Q.add($);for(let N=0;N<12;N++){let X=N*Math.PI*2/12,q=new T(new c(0.012,0.016,0.11),J.darkMetal);q.position.set(Math.cos(X)*0.122,Math.sin(X)*0.122,-0.004),q.rotation.z=X,Q.add(q)}let Z=new T(new n0(0.116,0.095,0.04,16),J.darkMetal);Z.rotation.x=Math.PI/2,Z.position.set(0,0,-0.08),Z.castShadow=!0,Q.add(Z);let K=new D8(0.078,0.04);for(let N of[-1,1]){let X=new T(K,J.freeColorBadge);X.position.set(N*0.128,0.018,0.004),X.rotation.y=N>0?Math.PI/2:-Math.PI/2,Q.add(X)}let U=new T(new P9(0.116,0.01,8,22),J.darkMetal);U.position.set(0,0,0.062),Q.add(U);let Y=new T(new f9(0.11,20),J.freeColorFace);return Y.position.set(0,0,0.065),Q.add(Y),Q}function KW(J,Q){let $=new m0;$.name="Hall2TrussesAndLights",J.add($);let Z=2.35,K=4.58,U=MY($,Z,K,6.4,z9.auditoriumHeight,Q,18),Y=[-2.4,-0.8,0.8,2.4],N=Z-U.halfBox,X=K-U.halfBox;for(let D of Y){let F=new m0;F.position.set(N,X,D),$.add(F);let{group:M,pinTipY:V}=kY(Q,U.chordRadius);M.rotation.y=Math.PI,F.add(M);let z=-0.145,S=new P(N,X+V+z,D),B=new P(-2.4,2.15,D*0.72),C=new P().subVectors(B,S),v=Math.hypot(C.x,C.z),k=new m0;k.position.set(0,V,0),k.rotation.y=Math.atan2(C.x,C.z),F.add(k);let _=new T(new c(0.228,0.018,0.024),Q.darkMetal);_.position.set(0,-0.011,0),k.add(_);for(let y of[-1,1]){let f=new T(new c(0.018,0.145,0.024),Q.darkMetal);f.position.set(y*0.105,-0.078,0),k.add(f);let p=new T(new n0(0.021,0.021,0.022,10),Q.darkMetal);p.rotation.z=Math.PI/2,p.position.set(y*0.122,z,0),k.add(p)}let A=$W(Q);A.position.set(0,z,0),A.rotation.x=Math.atan2(-C.y,v),k.add(A)}let q=-6.1,E=4.62,W=MY($,q,E,6,z9.backstageHeight,Q,18),O=[-2.5,-1.5,-0.5,0.5,1.5,2.5],H=q+W.halfBox,G=E-W.halfBox;for(let D of O){let F=new m0;F.position.set(H,G,D),$.add(F);let{group:M,pinTipY:V}=kY(Q,W.chordRadius);F.add(M);let z=-0.175,S=new P(H,G+V+z,D),B=new P(-2.2,1.85,D*0.85),C=new P().subVectors(B,S),v=Math.hypot(C.x,C.z),k=new m0;k.position.set(0,V,0),k.rotation.y=Math.atan2(C.x,C.z),F.add(k);let _=new T(new c(0.325,0.02,0.026),Q.darkMetal);_.position.set(0,-0.012,0),k.add(_);let A=new T(new c(0.3,0.018,0.024),Q.darkMetal);A.position.set(0,-0.036,-0.058),A.rotation.x=0.25,k.add(A);for(let f of[-1,1]){let p=new T(new c(0.018,0.175,0.026),Q.darkMetal);p.position.set(f*0.154,-0.095,0),k.add(p);let n=new T(new c(0.016,0.155,0.024),Q.darkMetal);n.position.set(f*0.142,-0.105,-0.028),n.rotation.x=-0.3,k.add(n);let d=new T(new n0(0.028,0.028,0.026,10),Q.darkMetal);d.rotation.z=Math.PI/2,d.position.set(f*0.172,z,0),k.add(d)}let y=ZW(Q);y.position.set(0,z,0),y.rotation.x=Math.atan2(-C.y,v),k.add(y)}function R(D,F,M){let V=new m0;V.position.set(D,F,0);let z=new T(new c(0.06,0.08,0.06),Q.darkMetal);z.position.set(0,0.09,0),V.add(z);let S=new T(new c(0.11,0.085,0.09),Q.darkMetal);V.add(S);let B=new T(new n0(0.028,0.032,0.055,14),Q.darkMetal);B.rotation.z=Math.PI/2,B.position.set(M*0.075,0,0),V.add(B),$.add(V)}return R(Z-0.11,K-0.22,-1),R(q+0.11,E-0.22,1),{frontTrussX:Z,frontTrussY:K,backTrussX:q,backTrussY:E}}function UW(J,Q,$){let Z=new m0;Z.name="Hall2LedScreen16x9",J.add(Z);let K=z9.stageHeight,U=$.backTrussX,Y=4.8,N=2.7,X=K+0.032,q=X+N/2,E=new T(new c(0.11,N+0.06,Y+0.06),Q.darkMetal);E.position.set(U,q,0),E.castShadow=!0,E.receiveShadow=!0,Z.add(E);let W=new T(new D8(Y,N),Q.ledScreenOffMat);W.name="Hall2LedDisplayFace",W.rotation.y=Math.PI/2,W.position.set(U+0.058,q,0),Z.add(W);let O=U-0.062;for(let F=0;F<=8;F++){let M=-Y/2+F*Y/8,V=new T(new c(0.025,N,0.024),Q.exteriorShell);V.position.set(O,q,M),Z.add(V)}for(let F=0;F<=5;F++){let M=X+F*N/5,V=new T(new c(0.025,0.024,Y),Q.exteriorShell);V.position.set(O,M,0),Z.add(V)}let H=new T(new c(0.09,0.42,0.64),Q.exteriorShell);H.position.set(U-0.1,X+0.55,0),Z.add(H);let G=U-0.17,D=X+N-0.22-K;for(let F of[-1.85,0,1.85]){let M=new T(new c(0.065,D,0.065),Q.darkMetal);M.position.set(G,K+D/2,F),M.castShadow=!0,Z.add(M);let V=new T(new c(0.62,0.045,0.12),Q.darkMetal);V.position.set(U-0.35,K+0.0225,F),V.castShadow=!0,Z.add(V);for(let v of[K+0.55,K+2.15]){let k=new T(new c(0.11,0.04,0.04),Q.darkMetal);k.position.set(U-0.115,v,F),k.castShadow=!0,Z.add(k)}let z=new P(G,K+1.05,F),S=new P(U-0.61,K+0.04,F),B=new P().subVectors(S,z),C=new T(new c(0.036,B.length(),0.036),Q.darkMetal);C.position.copy(z).add(S).multiplyScalar(0.5),C.quaternion.setFromUnitVectors(new P(0,1,0),B.clone().normalize()),C.castShadow=!0,Z.add(C)}return{screenX:U,screenCenterY:q,screenW:Y,screenH:N,displayMesh:W}}function YW(J,Q,$,Z){let K=new FJ(15659246,3682860,0.48);J.add(K);let U=new W6(16775148,1.25);U.position.set(16,19,17.5),U.castShadow=!0,U.shadow.mapSize.set(2048,2048),U.shadow.camera.near=2,U.shadow.camera.far=56,U.shadow.camera.left=-14,U.shadow.camera.right=14,U.shadow.camera.top=14,U.shadow.camera.bottom=-14,U.shadow.bias=-0.0005,U.shadow.normalBias=0.03,J.add(U);let Y=new W6(13688038,0.4);Y.position.set(-14,11,-15),J.add(Y);let N=[],X=new M9(16773852,115,24,Math.PI/2.5,0.58,1.3);X.position.set(-6.5,4.35,-5.45),X.target.position.set(-6.5,1.05,1.2),X.castShadow=!0,X.shadow.mapSize.set(1024,1024),X.shadow.camera.near=0.8,X.shadow.bias=-0.0006,X.shadow.normalBias=0.025,X.userData={baseIntensity:115,dayColor:16773852,nightColor:8167112,nightMult:0.09},J.add(X),J.add(X.target),N.push(X);let q=new M9(16773852,135,26,Math.PI/2.45,0.5,1.3);q.position.set(3.5,4.7,-6.8),q.target.position.set(3.5,0,1.5),q.castShadow=!0,q.shadow.mapSize.set(1024,1024),q.shadow.camera.near=1,q.shadow.bias=-0.0012,q.shadow.normalBias=0.022,q.userData={baseIntensity:135,dayColor:16773852,nightColor:8167112,nightMult:0.09},J.add(q),J.add(q.target),N.push(q);let E=[];for(let G of Q.audDownlights){let R=new M9(16773596,18,11.5,Math.PI/2.65,0.78,1.55);R.position.set(G.x,G.y,G.z),R.target.position.set(G.x,0,G.z),R.castShadow=!1,R.userData.baseIntensity=18,J.add(R),J.add(R.target),E.push(R)}for(let G of Q.bsDownlights){let R=new M9(16773596,24,12.5,Math.PI/2.65,0.78,1.55);R.position.set(G.x,G.y,G.z),R.target.position.set(G.x,z9.stageHeight,G.z),R.castShadow=!1,R.userData.baseIntensity=24,J.add(R),J.add(R.target),E.push(R)}let W=[];for(let G of[-1.45,1.45]){let R=new M9(16770750,58,16,Math.PI/7.5,0.52,1.45);R.position.set(2.15,4.28,G),R.target.position.set(-2.5,1.55,G*0.65),R.castShadow=!0,R.shadow.mapSize.set(1024,1024),R.shadow.bias=-0.0006,R.shadow.normalBias=0.025,R.userData.baseIntensity=58,J.add(R),J.add(R.target),W.push(R)}let O=[];for(let G of[-1.5,1.5]){let R=new M9(16776952,52,8.8,Math.PI/5.1,0.82,1.45);R.position.set($.backTrussX+0.25,$.backTrussY-0.3,G),R.target.position.set(-3.6,1.05,G*0.45),R.castShadow=!0,R.shadow.mapSize.set(1024,1024),R.shadow.camera.near=1.2,R.shadow.camera.far=10,R.shadow.bias=-0.0005,R.shadow.normalBias=0.025,R.userData.baseIntensity=52,J.add(R),J.add(R.target),O.push(R)}let H=new a9(13687012,7.5,8.5,1.65);return H.position.set(Z.screenX+1.85,Z.screenCenterY-0.65,0),H.visible=!1,J.add(H),{hemiLight:K,studioKey:U,studioRim:Y,daylightLights:N,houseLights:E,frontParLights:W,backLedLights:O,ledScreenLight:H}}var zY={id:"hall-2",name:"Актовый зал",shortName:"Зал 2",subtitle:"Архитектурный разрез · по видеообзору",meta:"19.2×9.0×6.7 м · арка, фермы, LED-экран",badge:"02",iconType:"auditorium",hasWindows:!0,hasLedScreen:!0,fogDensity:0.012,controls:{minDistance:2.2,maxDistance:52},defaultPreset:"hero",cameraPresets:{hero:{label:"3D-модель",pos:new P(22,5.1,21.5),target:new P(0.8,2.35,-0.35),fov:34},cam1:{label:"Камера 1",pos:new P(7.8,2.05,0),target:new P(-5.5,2.45,0),fov:45},cam2:{label:"Камера 2",pos:new P(3.4,2.05,0),target:new P(-5.6,2.45,0),fov:42},cam3:{label:"Камера 3",pos:new P(4.6,2.1,3.35),target:new P(-4.5,2.3,-0.45),fov:44},cam4:{label:"Камера 4",pos:new P(4.6,2.1,-3.35),target:new P(-4.5,2.3,0.45),fov:44},cam5:{label:"Камера 5",pos:new P(2.05,4.3,0),target:new P(-5.6,2.2,0),fov:50},cam6:{label:"Камера 6",pos:new P(-5.78,4.34,0),target:new P(8.2,1.45,0),fov:58}},animationShots:[{id:"crane_left",label:"Кран слева",duration:7.5,type:"crane",fromPos:[2.6,1.55,3.45],toPos:[0.9,3.55,2.55],arcOffset:[0.35,0.35,0.35],fromTarget:[-4.2,2.25,-0.35],toTarget:[-4.8,2.35,0.15],fromFov:44,toFov:42},{id:"truss_front",label:"Передняя ферма",duration:4.5,type:"static",fromPos:[2.05,4.3,0],toPos:[2.05,4.3,0],fromTarget:[-5.6,2.2,0],toTarget:[-5.6,2.2,0],fromFov:50,toFov:50},{id:"dolly_rear",label:"Тележка сзади",duration:7.5,type:"dolly",fromPos:[7.95,1.95,-2.55],toPos:[7.95,1.95,2.55],fromTarget:[-4.8,2.35,0.35],toTarget:[-4.8,2.35,-0.35],fromFov:45,toFov:45},{id:"truss_back",label:"Задняя ферма",duration:4.5,type:"static",fromPos:[-5.78,4.34,0],toPos:[-5.78,4.34,0],fromTarget:[8.2,1.45,0],toTarget:[8.2,1.45,0],fromFov:58,toFov:58},{id:"crane_right",label:"Кран справа (дальний)",duration:8.5,type:"crane",fromPos:[6.45,1.35,-3.65],toPos:[3.65,4.2,-2.15],arcOffset:[0.45,0.45,-0.45],fromTarget:[-4.4,2.25,0.45],toTarget:[-5,2.35,-0.2],fromFov:46,toFov:42}],build(){let J=tE(),{root:Q,lights:$,materials:Z,leftWallGroup:K,rearWallGroup:U,roofGroup:Y,windowPanes:N,blinds:X,ledMeta:q}=J,E=null;return{root:Q,lights:$,materials:Z,ledMeta:q,applyState({lightMode:W="both",envMode:O="day_open",screenEnabled:H=!1,screenHasVideo:G=!1}){let R=W==="both"||W==="stage",D=W==="both"||W==="house",F=O==="day_blackout",M=O==="night",V=1,z=0.34,S=0.48,B=1.25,C=0.4,v=0.92,k=0.72,_=0.85;if(W==="both")if(O==="day_open")V=1,z=0.34,S=0.48,B=1.25,C=0.4,v=0.92,k=0.72,_=0.85;else if(F)V=0.96,z=0.2,S=0.22,B=0.65,C=0.28,v=1.05,k=0.95,_=1.2;else V=0.96,z=0.2,S=0.22,B=0.55,C=0.3,v=1.05,k=0.95,_=1.25;else if(W==="stage")if(v=0,O==="day_open")V=0.96,z=0.22,S=0.26,B=0.75,C=0.25,k=1.25,_=1.65;else if(F)V=0.94,z=0.08,S=0.08,B=0.14,C=0.12,k=1.35,_=1.85;else V=0.94,z=0.08,S=0.09,B=0.12,C=0.14,k=1.35,_=1.9;else if(k=0,_=0,O==="day_open")V=1.02,z=0.38,S=0.52,B=1.3,C=0.42,v=1.15;else if(F)V=1,z=0.22,S=0.22,B=0.62,C=0.26,v=1.25;else V=1,z=0.22,S=0.22,B=0.52,C=0.28,v=1.25;if($.hemiLight.intensity=S,$.studioKey.intensity=B,$.studioRim.intensity=C,$.houseLights.forEach((A)=>{A.visible=D,A.intensity=D?A.userData.baseIntensity*v:0}),Z.houseLightLens.emissiveIntensity=D?2.15:0.05,$.frontParLights.forEach((A)=>{A.visible=R,A.intensity=R?A.userData.baseIntensity*k:0}),Z.par64Lens.emissiveIntensity=R?2.2*Math.max(0.55,k):0.04,$.backLedLights.forEach((A)=>{A.visible=R,A.intensity=R?A.userData.baseIntensity*_:0}),Z.freeColorFace.emissiveIntensity=R?1.45*Math.max(0.55,_):0.05,E!==M){let A=M?Z.windowNight:Z.windowLight;for(let y of N)y.material=A;E=M}Z.windowLight.emissiveIntensity=F?0.15:2.35;for(let A of X)A.fabricMesh.visible=F,A.bottomBar.position.y=F?A.closedBarY:A.openBarY,A.bottomBar.updateMatrix();if($.daylightLights.forEach((A)=>{if(F)A.visible=!1,A.intensity=0;else if(M)A.visible=!0,A.color.setHex(A.userData.nightColor),A.intensity=A.userData.baseIntensity*A.userData.nightMult;else A.visible=!0,A.color.setHex(A.userData.dayColor),A.intensity=A.userData.baseIntensity*0.9}),M)Z.doorVestibule.color.setHex(4937320),Z.doorVestibule.emissiveIntensity=0.1;else if(F)Z.doorVestibule.color.setHex(8159884),Z.doorVestibule.emissiveIntensity=0.14;else Z.doorVestibule.color.setHex(14080478),Z.doorVestibule.emissiveIntensity=0.28;if(!H)q.displayMesh.material=Z.ledScreenOffMat,$.ledScreenLight.visible=!1,$.ledScreenLight.intensity=0;else if(!G)q.displayMesh.material=Z.ledScreenStandbyMat,$.ledScreenLight.visible=!0,$.ledScreenLight.intensity=3.5;else q.displayMesh.material=Z.ledScreenHoleMat,$.ledScreenLight.visible=!0,$.ledScreenLight.intensity=7.5;return{exposure:V,envIntensity:z}},updateVisibility(W){let O=z9.length/2,H=z9.width/2;if(K)K.visible=W.z<H-0.05&&W.x<O+0.25&&W.y<z9.backstageHeight+0.05;if(U)U.visible=W.x<O-0.15&&W.z<H-0.05&&W.z>-H+0.05&&W.y<z9.auditoriumHeight+0.05;if(Y)Y.visible=W.y<10.5},dispose(){RQ(Q)}}}};var O6=[GY,zY];function _Y(J){return O6.find((Q)=>Q.id===J)||O6[0]}var r9=100,NW=380;function qW(J){if(J==="auditorium")return`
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
  `}function BZ(J){let Q=document.getElementById("error-banner"),$=document.getElementById("loading-overlay");if($)$.classList.add("is-hidden");if(Q)Q.textContent=J,Q.classList.remove("hidden")}function XW(J){if(!J)return 0;if(/^\d+$/.test(J))return parseInt(J,10);let Q=0,$=J.match(/(\d+)h/i),Z=J.match(/(\d+)m/i),K=J.match(/(\d+)s/i);if($)Q+=parseInt($[1],10)*3600;if(Z)Q+=parseInt(Z[1],10)*60;if(K)Q+=parseInt(K[1],10);return Q}function IY(J){let Q=(J||"").trim();if(!Q)return null;if(/^[A-Za-z0-9_-]{11}$/.test(Q))return{videoId:Q,startSeconds:0};let $;try{$=new URL(Q.startsWith("http://")||Q.startsWith("https://")?Q:`https://${Q}`)}catch{return null}let Z=$.hostname.replace(/^www\./i,"").toLowerCase(),K=XW($.searchParams.get("t")||$.searchParams.get("start")),U="";if(Z==="youtu.be")U=$.pathname.split("/").filter(Boolean)[0]||"";else if(Z==="youtube.com"||Z==="m.youtube.com"||Z==="music.youtube.com"||Z==="youtube-nocookie.com")if($.pathname==="/watch")U=$.searchParams.get("v")||"";else{let Y=$.pathname.split("/").filter(Boolean);if(Y.length>=2&&["embed","live","shorts","v"].includes(Y[0]))U=Y[1]}if(!/^[A-Za-z0-9_-]{11}$/.test(U))return null;return{videoId:U,startSeconds:K}}function LY(J){return 1-Math.pow(1-J,3)}function EW(J){return-(Math.cos(Math.PI*J)-1)/2}function BY(){let J=document.getElementById("scene-canvas"),Q=document.getElementById("css3d-layer"),$=document.getElementById("camera-cut-veil");if(!J){BZ("Не удалось найти элемент canvas для отображения 3D-сцены.");return}let Z;try{Z=new VZ({canvas:J,antialias:!0,powerPreference:"high-performance",alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!1})}catch(i){BZ(`Ваш браузер не поддерживает WebGL: ${i?.message||i}`);return}Z.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Z.setSize(window.innerWidth,window.innerHeight),Z.setClearColor(723981,1),Z.outputColorSpace=EJ,Z.toneMapping=f7,Z.shadowMap.enabled=!0,Z.shadowMap.type=P7,Z.shadowMap.autoUpdate=!1,Z.shadowMap.needsUpdate=!0;let K=new A6;K.background=null,K.fog=new sJ(723981,0.022);let U=new A6,Y=new s8(33,window.innerWidth/window.innerHeight,0.1*r9,180*r9),N=Q?new LZ({element:Q}):null;if(N)N.setSize(window.innerWidth,window.innerHeight);let X=new J7(Z),q=X.fromScene(new _Z,0.04).texture;K.environment=q,X.dispose();let E=new s8(33,window.innerWidth/window.innerHeight,0.1,180),W=new zZ(E,J);W.enableDamping=!0,W.dampingFactor=0.08,W.rotateSpeed=0.72,W.zoomSpeed=0.85,W.panSpeed=0.7,W.maxPolarAngle=Math.PI*0.495,W.autoRotate=!1;let O=document.getElementById("hall-title"),H=document.getElementById("hall-subtitle"),G=document.getElementById("hall-count-label"),R=document.getElementById("hall-menu-count"),D=document.getElementById("btn-hall-menu"),F=document.getElementById("hall-menu"),M=document.getElementById("hall-menu-list"),V=document.getElementById("hall-switcher"),z=document.getElementById("camera-preset-grid"),S=document.querySelectorAll("[data-light-mode]"),B=document.getElementById("section-windows"),C=document.querySelectorAll("[data-env-mode]"),v=document.getElementById("section-led-screen"),k=document.querySelectorAll("[data-screen-power]"),_=document.getElementById("screen-controls"),A=document.getElementById("led-url-form"),y=document.getElementById("led-youtube-url"),f=document.getElementById("led-playback-row"),p=document.getElementById("btn-led-playpause"),n=document.getElementById("btn-led-mute"),d=document.getElementById("led-url-status"),o=document.getElementById("anim-status-pill"),l=document.getElementById("anim-status-text"),K0=document.getElementById("btn-reset"),Y0=document.getElementById("btn-toggle-panel"),F0=document.getElementById("control-panel"),X0=null,u=null,E0="hero",_0="both",W0="day_open",U0=!1,R0=null,h0=0,v0=!0,a=!0,q0=null,w=null,z0=null,t=null,$0={active:!1,frozen:!1,shotIndex:0,shotStartTime:0,fadeStartTime:-1},Q0=null,g0=!1,k0=0,P0=0,j=!1,I=14,g=new P,Z0=new P,N0=new P,r=new P;function y0(i=2){if(k0=Math.max(k0,i),Q0===null)Q0=requestAnimationFrame(l8)}function M0(i){if(!F||!D)return;F.classList.toggle("is-closed",!i),D.setAttribute("aria-expanded",String(i))}function T0(i){if($)$.style.opacity=i>0.004?i.toFixed(3):"0"}function u0(i,G0=""){if(!d)return;d.textContent=i,d.classList.toggle("is-error",G0==="error"),d.classList.toggle("is-ok",G0==="ok")}function D0(){if(w){try{w.src="about:blank"}catch{}w=null}if(q0)U.remove(q0),q0=null}function w0(){if(!q0)return;let i=u?.ledMeta,G0=Boolean(U0&&R0&&i)&&E.position.x>i.screenX+0.05;q0.visible=G0}function t0(){let i=u?.ledMeta;if(!N||!i||!U0||!R0){D0();return}let G0=h0>0?`&start=${h0}`:"",x0=`https://www.youtube.com/embed/${R0}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${R0}&enablejsapi=1${G0}`;if(q0&&w&&w.dataset.embedUrl===x0){w0();return}D0();let q8=document.createElement("div");q8.style.width="960px",q8.style.height="540px",q8.style.background="#05070a",q8.style.overflow="hidden",q8.style.pointerEvents="none";let $8=document.createElement("iframe");$8.style.width="960px",$8.style.height="540px",$8.style.border="0",$8.style.display="block",$8.style.pointerEvents="none",$8.dataset.embedUrl=x0,$8.src=x0,$8.setAttribute("title","LED Screen YouTube Video"),$8.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),$8.setAttribute("allow","accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"),$8.setAttribute("allowfullscreen",""),q8.appendChild($8);let B8=new IZ(q8);B8.position.set((i.screenX+0.058)*r9,i.screenCenterY*r9,0),B8.rotation.y=Math.PI/2;let C8=i.screenW*r9/960,c8=i.screenH*r9/540;B8.scale.set(C8,c8,1),U.add(B8),q0=B8,w=$8,v0=!0,a=!0,I0(),w0()}function c0(i){if(!w||!w.contentWindow)return;try{w.contentWindow.postMessage(JSON.stringify({event:"command",func:i,args:[]}),"*")}catch{}}function I0(){if(p)p.textContent=v0?"Пауза":"Пуск",p.classList.toggle("active",!v0);if(n)n.textContent=a?"Звук: Выкл":"Звук: Вкл",n.classList.toggle("active",!a)}function o0(){if(k.forEach((i)=>{let G0=i.getAttribute("data-screen-power")==="on";i.classList.toggle("active",G0===U0)}),_)_.classList.toggle("is-hidden",!U0);if(f)f.classList.toggle("is-hidden",!(U0&&R0));I0()}function r0(){S.forEach((i)=>{i.classList.toggle("active",i.getAttribute("data-light-mode")===_0)})}function O8(){C.forEach((i)=>{i.classList.toggle("active",i.getAttribute("data-env-mode")===W0)})}function b(){if(!X0||!u)return;let i=Boolean(U0&&R0&&X0.hasLedScreen),G0=u.applyState({lightMode:_0,envMode:W0,screenEnabled:Boolean(U0&&X0.hasLedScreen),screenHasVideo:i});if(G0)Z.toneMappingExposure=G0.exposure,K.environmentIntensity=G0.envIntensity;t0(),o0(),Z.shadowMap.needsUpdate=!0,y0(3)}function O0(){if(!z)return;if(z.querySelectorAll("[data-camera]").forEach((i)=>{let G0=!$0.active&&i.getAttribute("data-camera")===E0;i.classList.toggle("active",G0)}),z0)z0.classList.toggle("active",$0.active),z0.setAttribute("aria-pressed",String($0.active))}function e(){if(!o||!l)return;let i=X0?.animationShots||[];if(!$0.active||i.length===0){o.classList.add("is-hidden");return}let G0=i[$0.shotIndex%i.length];l.textContent=`${G0.label} (${$0.shotIndex%i.length+1}/${i.length})`,o.classList.remove("is-hidden")}function J0({clearVeil:i=!0}={}){if(!$0.active)return;if($0.active=!1,$0.frozen=!1,$0.fadeStartTime=-1,i)T0(0);e(),O0()}function L0(i){let G0=X0?.animationShots;if(!G0||G0.length===0){J0();return}let x0=G0[$0.shotIndex%G0.length],q8=Math.max(1000,(x0.duration||6)*1000),$8=i-$0.shotStartTime;if($8>=q8)$0.shotIndex=($0.shotIndex+1)%G0.length,$0.shotStartTime=i,$0.fadeStartTime=i,x0=G0[$0.shotIndex],$8=0,e();let B8=Math.max(1000,(x0.duration||6)*1000),C8=Math.min(1,Math.max(0,$8/B8)),c8=x0.type==="static"?0:EW(C8);if(N0.set(x0.fromPos[0],x0.fromPos[1],x0.fromPos[2]),r.set(x0.toPos[0],x0.toPos[1],x0.toPos[2]),E.position.lerpVectors(N0,r,c8),x0.arcOffset){let m=Math.sin(Math.PI*C8);E.position.x+=x0.arcOffset[0]*m,E.position.y+=x0.arcOffset[1]*m,E.position.z+=x0.arcOffset[2]*m}N0.set(x0.fromTarget[0],x0.fromTarget[1],x0.fromTarget[2]),r.set(x0.toTarget[0],x0.toTarget[1],x0.toTarget[2]),W.target.lerpVectors(N0,r,c8);let T9=x0.fromFov+(x0.toFov-x0.fromFov)*c8;if(Math.abs(T9-E.fov)>0.0001)E.fov=T9,E.updateProjectionMatrix();let L=0;if($0.fadeStartTime>=0){let m=(i-$0.fadeStartTime)/NW;if(m<1)L=Math.max(L,(1-LY(Math.max(0,m)))*0.85);else $0.fadeStartTime=-1}let x=B8-$8;if(x<180){let m=1-Math.max(0,x)/180;L=Math.max(L,m*0.85)}T0(L)}function B0(i=0,G0=null,x0=!1){let q8=X0?.animationShots;if(!q8||q8.length===0)return;t=null,$0.active=!0,$0.frozen=Boolean(x0),$0.shotIndex=(i%q8.length+q8.length)%q8.length;let $8=performance.now();if(G0!==null&&Number.isFinite(G0)){let B8=q8[$0.shotIndex],C8=Math.min(0.95,Math.max(0,G0));$0.shotStartTime=$8-C8*B8.duration*1000,$0.fadeStartTime=-1,L0($8),T0(0)}else $0.shotStartTime=$8,$0.fadeStartTime=$8,L0($8);e(),O0(),y0(4)}function a0(i){if(!X0)return;let G0=X0.cameraPresets[i]||X0.cameraPresets[X0.defaultPreset];if(!G0)return;if(t=null,E0=X0.cameraPresets[i]?i:X0.defaultPreset,E.position.copy(G0.pos),W.target.copy(G0.target),E.fov=G0.fov??33,E.updateProjectionMatrix(),W.update(),u)u.updateVisibility(E.position);w0(),O0(),y0(3)}function V8(i){if(!X0)return;let G0=X0.cameraPresets[i];if(!G0)return;J0(),E0=i,O0(),t={startTime:performance.now(),duration:750,fromPos:E.position.clone(),toPos:G0.pos.clone(),fromTarget:W.target.clone(),toTarget:G0.target.clone(),fromFov:E.fov,toFov:G0.fov??33},y0(4)}function P8(){if(G)G.textContent=`Залы · ${O6.length}`;if(R)R.textContent=String(O6.length);if(!M)return;M.innerHTML="";for(let i of O6){let G0=document.createElement("button");G0.type="button",G0.className="hall-option",G0.setAttribute("role","menuitemradio"),G0.setAttribute("data-hall-id",i.id),G0.innerHTML=`
        <span class="hall-option-icon">${qW(i.iconType)}</span>
        <span class="hall-option-body">
          <span class="hall-option-title-row">
            <span class="hall-option-badge">${i.badge}</span>
            <span class="hall-option-name">${i.name}</span>
          </span>
          <span class="hall-option-meta">${i.meta}</span>
        </span>
        <span class="hall-option-check" aria-hidden="true">✓</span>
      `,G0.addEventListener("click",()=>{if(M0(!1),!X0||X0.id!==i.id)S8(i.id,{updateUrl:!0})}),M.appendChild(G0)}}function K8(i){if(!z||!X0)return;z.innerHTML="",z0=null,Object.entries(X0.cameraPresets).forEach(([x0,q8],$8)=>{let B8=document.createElement("button");if(B8.type="button",B8.className=!$0.active&&x0===i?"chip active":"chip",B8.setAttribute("data-camera",x0),B8.textContent=q8.label,B8.addEventListener("click",()=>{V8(x0)}),z.appendChild(B8),$8===0&&X0.animationShots?.length){let C8=document.createElement("button");C8.type="button",C8.id="btn-animation",C8.className=$0.active?"chip chip-anim active":"chip chip-anim",C8.setAttribute("aria-pressed",String($0.active)),C8.textContent="Анимация",C8.addEventListener("click",()=>{if($0.active)J0(),y0(2);else B0(0)}),z.appendChild(C8),z0=C8}})}function k8(i){if(i==="worship")return"stage";if(i==="inspect")return"house";if(i==="studio")return"both";return null}function S8(i,{camKey:G0=null,lightKey:x0=null,envKey:q8=null,updateUrl:$8=!1}={}){let B8=_Y(i);if(t=null,J0(),D0(),u)u.dispose(),u=null;if(X0=B8,u=X0.build(K),K.add(u.root),K.fog.density=X0.fogDensity??0.02,W.minDistance=X0.controls?.minDistance??1.6,W.maxDistance=X0.controls?.maxDistance??32,O)O.textContent=X0.name;if(H)H.textContent=X0.subtitle;if(document.title=`${X0.name} — 3D-макет`,M)M.querySelectorAll("[data-hall-id]").forEach((c8)=>{let T9=c8.getAttribute("data-hall-id")===X0.id;c8.classList.toggle("active",T9),c8.setAttribute("aria-checked",String(T9))});if(B)B.classList.toggle("is-hidden",!X0.hasWindows);if(v)v.classList.toggle("is-hidden",!X0.hasLedScreen);if(U0=!1,R0=null,h0=0,v0=!0,a=!0,y)y.value="";u0("");let C8=G0&&X0.cameraPresets[G0]?G0:X0.defaultPreset;if(E0=C8,_0=x0&&["both","stage","house"].includes(x0)?x0:"both",W0=q8&&["day_open","day_blackout","night"].includes(q8)?q8:"day_open",K8(C8),r0(),O8(),b(),a0(C8),$8){let c8=new URL(window.location.href);c8.searchParams.set("hall",X0.id),c8.searchParams.delete("cam"),window.history.replaceState({},"",c8.toString())}}window.__HALL_STATS__=()=>({hallId:X0?X0.id:null,calls:Z.info.render.calls,triangles:Z.info.render.triangles,geometries:Z.info.memory.geometries,textures:Z.info.memory.textures,programs:Z.info.programs?Z.info.programs.length:0,pixelRatio:Z.getPixelRatio(),hasCss3dIframe:Boolean(w),iframeSrc:w?w.src:null,iframeVisible:Boolean(q0?.visible)}),window.__LIST_HALLS__=()=>O6.map((i)=>({id:i.id,name:i.name,shortName:i.shortName})),window.__SWITCH_HALL__=(i,G0={})=>S8(i,{updateUrl:!1,...G0}),window.__SET_CAMERA__=(i,G0,x0=35)=>{if(J0(),t=null,E.position.set(i[0],i[1],i[2]),W.target.set(G0[0],G0[1],G0[2]),E.fov=x0,E.updateProjectionMatrix(),W.update(),u)u.updateVisibility(E.position);w0(),y0(3)},window.__SET_LIGHT_MODE__=(i)=>{if(!["both","stage","house"].includes(i))return;_0=i,r0(),b()},window.__SET_ENV_MODE__=(i)=>{if(!["day_open","day_blackout","night"].includes(i))return;W0=i,O8(),b()},window.__SET_SCREEN__=(i,G0="")=>{if(U0=Boolean(i),!U0)R0=null,h0=0,u0("");else if(G0){let x0=IY(G0);if(x0){if(R0=x0.videoId,h0=x0.startSeconds,y)y.value=G0;u0(`Видео подключено: ${x0.videoId}`,"ok")}else u0("Некорректная ссылка YouTube","error")}b()},window.__SET_ANIMATION__=(i,G0=0,x0=0.5,q8=!1)=>{if(!i){J0(),y0(2);return}B0(G0,x0,q8)},window.__GET_CAM_POS__=()=>E.position.toArray(),P8();let X9=new URLSearchParams(window.location.search),Z9=X9.get("hall")||O6[0].id,K9=X9.get("cam"),F9=X9.get("light")||k8(X9.get("mood")),A9=X9.get("env");if(S8(Z9,{camKey:K9,lightKey:F9,envKey:A9,updateUrl:!1}),X9.get("clean")==="1")for(let i of["hud-header","control-panel","hud-footer"]){let G0=document.getElementById(i);if(G0)G0.style.display="none"}if(D)D.addEventListener("click",(i)=>{i.stopPropagation();let G0=F?.classList.contains("is-closed");M0(Boolean(G0))});if(document.addEventListener("click",(i)=>{if(!V||!F||F.classList.contains("is-closed"))return;if(!V.contains(i.target))M0(!1)}),document.addEventListener("keydown",(i)=>{if(i.key==="Escape")M0(!1)}),W.addEventListener("start",()=>{t=null,J0(),g0=!0,y0(1)}),W.addEventListener("end",()=>{g0=!1,y0(1)}),W.addEventListener("change",()=>{y0(2)}),J.addEventListener("pointermove",()=>{if(g0)y0(1)},{passive:!0}),J.addEventListener("wheel",()=>y0(1),{passive:!0}),S.forEach((i)=>{i.addEventListener("click",()=>{let G0=i.getAttribute("data-light-mode");if(!G0)return;_0=G0,r0(),b()})}),C.forEach((i)=>{i.addEventListener("click",()=>{let G0=i.getAttribute("data-env-mode");if(!G0)return;W0=G0,O8(),b()})}),k.forEach((i)=>{i.addEventListener("click",()=>{let G0=i.getAttribute("data-screen-power")==="on";if(U0===G0)return;if(U0=G0,!U0)u0("");b()})}),A)A.addEventListener("submit",(i)=>{i.preventDefault();let G0=y?.value||"",x0=IY(G0);if(!x0){u0("Вставьте корректную ссылку YouTube или 11-символьный ID.","error");return}U0=!0,R0=x0.videoId,h0=x0.startSeconds,u0(`Воспроизводится: ${x0.videoId}`,"ok"),b()});if(p)p.addEventListener("click",()=>{if(!w)return;v0=!v0,c0(v0?"playVideo":"pauseVideo"),I0()});if(n)n.addEventListener("click",()=>{if(!w)return;a=!a,c0(a?"mute":"unMute"),I0()});if(K0)K0.addEventListener("click",()=>{if(!X0)return;V8(X0.defaultPreset)});if(Y0&&F0)Y0.addEventListener("click",()=>{let i=F0.classList.toggle("is-collapsed");Y0.setAttribute("aria-expanded",String(!i))});J.addEventListener("webglcontextlost",(i)=>{if(i.preventDefault(),Q0!==null)cancelAnimationFrame(Q0),Q0=null;BZ("Контекст WebGL был потерян. Попробуйте обновить страницу.")});function u8(){let{innerWidth:i,innerHeight:G0}=window;if(E.aspect=i/G0,E.updateProjectionMatrix(),Z.setSize(i,G0),N)N.setSize(i,G0);y0(2)}window.addEventListener("resize",u8);function l8(i){if(Q0=null,j&&i-P0<I){Q0=requestAnimationFrame(l8);return}if(P0=i,$0.active){if(!$0.frozen)L0(i)}else if(t){let x0=Math.min(1,(i-t.startTime)/t.duration),q8=LY(x0);E.position.lerpVectors(t.fromPos,t.toPos,q8),W.target.lerpVectors(t.fromTarget,t.toTarget,q8);let $8=t.fromFov+(t.toFov-t.fromFov)*q8;if(Math.abs($8-E.fov)>0.0001)E.fov=$8,E.updateProjectionMatrix();if(x0>=1)t=null}if(g.copy(E.position),Z0.copy(W.target),!$0.active)W.update();else E.lookAt(W.target),E.updateMatrixWorld();if(u)u.updateVisibility(E.position);if(w0(),Z.render(K,E),N&&q0)Y.position.copy(E.position).multiplyScalar(r9),Y.quaternion.copy(E.quaternion),Y.fov=E.fov,Y.aspect=E.aspect,Y.near=E.near*r9,Y.far=E.far*r9,Y.updateProjectionMatrix(),N.render(U,Y);if(!j){j=!0;let x0=document.getElementById("loading-overlay");if(x0)x0.classList.add("is-hidden")}let G0=!$0.active&&(g.distanceToSquared(E.position)>0.0000001||Z0.distanceToSquared(W.target)>0.0000001);if(k0>0)k0-=1;if($0.active&&!$0.frozen||t||G0||k0>0)Q0=requestAnimationFrame(l8)}y0(2)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",BY);else BY();
